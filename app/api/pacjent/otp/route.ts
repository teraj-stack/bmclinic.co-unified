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
      const challenge = createOtpChallenge({ phone, accountScope, interest });
      recordFunnelEvent({
        step: 'sms_sent',
        mode: 'sms_otp',
        accountScope,
        meta: `SMS WebOTP do ${phone.slice(-4)}`,
      });

      const host = req.headers.get('host') || 'www.bmclinic.co';
      const webOtpSmsPayload = `Twój kod dostępu BM Clinic: ${challenge.code}\n\n@${host.split(':')[0]} #${challenge.code}`;

      let smsDispatchedExternally = false;
      const smsWebhook = process.env.SMS_WEBHOOK_URL?.trim();
      if (smsWebhook) {
        try {
          const hookRes = await fetch(smsWebhook, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ phone, code: challenge.code, message: webOtpSmsPayload }),
          });
          smsDispatchedExternally = hookRes.ok;
        } catch {
          smsDispatchedExternally = false;
        }
      }

      return NextResponse.json({
        ok: true,
        challengeId: challenge.id,
        expiresAt: challenge.expiresAt,
        smsDispatchedExternally,
        // Expose demoCode cleanly when real SMS gateway webhook is unconfigured so 1-click flow works locally
        demoCode: smsDispatchedExternally ? undefined : challenge.code,
        webOtpFormat: `@${host.split(':')[0]} #${challenge.code}`,
      });
    }

    // Verify 6-digit SMS code (WebOTP / manual)
    const code = String(body?.code ?? '').trim();
    const verified = verifyOtpChallenge(phone, code);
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
