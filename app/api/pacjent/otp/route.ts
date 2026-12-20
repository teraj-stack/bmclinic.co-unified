import { NextRequest, NextResponse } from 'next/server';
import {
  looksLikeEmail,
  looksLikePhone,
  upsertPatientAccount,
  type PatientZoneAccount,
} from '@/lib/patientZoneStore';
import {
  createOtpChallenge,
  recordFunnelEvent,
  verifyOtpChallenge,
  type AccountScope,
} from '@/lib/patientAutomationStore';
import { dispatchWelcomeEmail } from '@/lib/patientEmailTemplates';
import { PATIENT_COOKIE_NAME, signPatientSession, type PatientSessionUser } from '@/lib/patientSession';
import { assertSuperagentSafePayload } from '@/lib/superagentEngine';
import { dispatchSmsOtp, getConfiguredSmsProvider, normalizePhoneForSms } from '@/lib/smsGateway';

export async function GET() {
  const provider = getConfiguredSmsProvider();
  return NextResponse.json({
    ok: true,
    configured: provider !== 'none',
    provider,
  });
}

function buildSessionUser(acc: PatientZoneAccount): PatientSessionUser {
  return {
    id: acc.id,
    login: acc.login,
    name: acc.login,
    email: acc.email,
    phone: acc.phone,
    role: 'PATIENT',
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const action = body?.action === 'verify' ? 'verify' : 'send';
    const phone = String(body?.phone ?? '').trim();
    const email = String(body?.email ?? '').trim().toLowerCase();
    const login = String(body?.login ?? '').trim();
    const interest = String(body?.interest ?? 'ogolne').trim() || 'ogolne';
    const accountScope: AccountScope = body?.accountScope === 'shop' ? 'shop' : 'patient';

    const safety = assertSuperagentSafePayload({ phone, email, login, interest });
    if (!safety.allowed) {
      return NextResponse.json(
        { error: safety.verdict.reasoning, cwe_codes: safety.verdict.cwe_codes },
        { status: 403 },
      );
    }

    if (!looksLikePhone(phone)) {
      return NextResponse.json(
        { error: 'Podaj poprawny numer telefonu komórkowego (min. 7 cyfr).' },
        { status: 400 },
      );
    }

    if (action === 'send') {
      const normalized = normalizePhoneForSms(phone);
      const canonicalPhone = normalized?.e164 || phone;
      const challenge = createOtpChallenge({ phone: canonicalPhone, accountScope, interest });
      recordFunnelEvent({
        step: 'sms_sent',
        mode: 'sms_otp',
        accountScope,
        meta: `SMS WebOTP do ${canonicalPhone.slice(-4)}`,
      });

      const host = req.headers.get('host') || 'www.bmclinic.co';
      const webOtpSmsPayload = `Twój kod dostępu BM Clinic: ${challenge.code}\n\n@${host.split(':')[0]} #${challenge.code}`;

      const provider = getConfiguredSmsProvider();
      const isProduction = process.env.NODE_ENV === 'production';

      if (provider !== 'none') {
        const dispatch = await dispatchSmsOtp(canonicalPhone, challenge.code, webOtpSmsPayload);
        if (!dispatch.sent) {
          return NextResponse.json(
            {
              error:
                dispatch.error ||
                'Nie udało się wysłać wiadomości SMS. Spróbuj ponownie za chwilę lub zadzwoń do rejestracji: +48 510 432 361.',
              provider: dispatch.provider,
            },
            { status: 502 },
          );
        }

        return NextResponse.json({
          ok: true,
          challengeId: challenge.id,
          expiresAt: challenge.expiresAt,
          smsDispatchedExternally: true,
          provider: dispatch.provider,
        });
      }

      if (isProduction) {
        return NextResponse.json(
          {
            error:
              'Bramka SMS nie została jeszcze aktywowana na koncie (brak tokenu SMSAPI_TOKEN w ustawieniach Vercela). Skontaktuj się z rejestracją: +48 510 432 361.',
            provider: 'none',
          },
          { status: 503 },
        );
      }

      return NextResponse.json({
        ok: true,
        challengeId: challenge.id,
        expiresAt: challenge.expiresAt,
        smsDispatchedExternally: false,
        provider: 'none',
        // Wyłącznie w trybie lokalnego dewelopmentu (NODE_ENV !== 'production')
        demoCode: challenge.code,
        webOtpFormat: `@${host.split(':')[0]} #${challenge.code}`,
      });
    }

    // Verify 6-digit SMS code (WebOTP / manual)
    const normalizedVerify = normalizePhoneForSms(phone);
    const verifyPhone = normalizedVerify?.e164 || phone;
    const code = String(body?.code ?? '').trim();
    const verified = verifyOtpChallenge(verifyPhone, code) || verifyOtpChallenge(phone, code);
    if (!verified) {
      return NextResponse.json(
        { error: 'Kod SMS jest nieprawidłowy lub wygasł. Wyślij nowy kod jednym kliknięciem.' },
        { status: 400 },
      );
    }

    if (email && !looksLikeEmail(email)) {
      return NextResponse.json({ error: 'Podany adres e-mail ma niepoprawny format.' }, { status: 400 });
    }

    const derivedLogin = login.length >= 2 ? login : `Pacjent-${phone.replace(/\D/g, '').slice(-4)}`;
    const account = upsertPatientAccount({
      login: derivedLogin,
      phone,
      email: email || undefined,
      interest: verified.interest || interest,
    });

    recordFunnelEvent({
      step: 'sms_verified',
      mode: 'sms_otp',
      accountScope,
      meta: `Zweryfikowano 1-klik SMS (${account.id})`,
    });

    let welcomeEmail = null;
    if (account.email) {
      welcomeEmail = await dispatchWelcomeEmail({
        to: account.email,
        recipientName: account.login,
        accountScope,
        interest: account.interest,
      });
    }

    const sessionUser = buildSessionUser(account);
    const res = NextResponse.json({
      ok: true,
      patient: sessionUser,
      account,
      accountScope,
      welcomeEmail: welcomeEmail
        ? { subject: welcomeEmail.subject, status: welcomeEmail.status }
        : null,
    });

    res.cookies.set(PATIENT_COOKIE_NAME, signPatientSession(sessionUser), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 30,
    });
    return res;
  } catch {
    return NextResponse.json(
      { error: 'Nie udało się przetworzyć weryfikacji SMS.' },
      { status: 500 },
    );
  }
}
