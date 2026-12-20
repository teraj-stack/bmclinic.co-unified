import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getOrCreatePatientByEmail } from '@/lib/patients';
import {
  getPatientSession,
  PATIENT_COOKIE_NAME,
  signPatientSession,
  type PatientSessionUser,
} from '@/lib/patientSession';
import {
  ensurePatientAccountForSession,
  findPatientAccount,
  looksLikeEmail,
  looksLikePhone,
  touchPatientLogin,
  upsertPatientAccount,
  type PatientZoneAccount,
} from '@/lib/patientZoneStore';
import { assertSuperagentSafePayload } from '@/lib/superagentEngine';
import { recordFunnelEvent, type AccountScope } from '@/lib/patientAutomationStore';
import { dispatchWelcomeEmail } from '@/lib/patientEmailTemplates';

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

function attachPatientCookie(res: NextResponse, user: PatientSessionUser): NextResponse {
  res.cookies.set(PATIENT_COOKIE_NAME, signPatientSession(user), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 30,
  });
  return res;
}

export async function GET() {
  const user = await getPatientSession();
  if (!user) {
    return NextResponse.json({ authenticated: false, patient: null, account: null });
  }
  const account = ensurePatientAccountForSession(user);
  return NextResponse.json({ authenticated: true, patient: user, account });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const mode = body?.mode === 'login' ? 'login' : 'register';

    if (mode === 'login') {
      const identifier = String(
        body?.identifier ?? body?.login ?? body?.email ?? body?.phone ?? ''
      ).trim();

      if (identifier.length < 2) {
        return NextResponse.json(
          { error: 'Wpisz swój login/pseudonim, telefon lub e-mail.' },
          { status: 400 }
        );
      }

      const safety = assertSuperagentSafePayload({ identifier });
      if (!safety.allowed) {
        return NextResponse.json(
          { error: safety.verdict.reasoning, cwe_codes: safety.verdict.cwe_codes },
          { status: 403 }
        );
      }

      const found = findPatientAccount(identifier);
      if (found) {
        const touched = touchPatientLogin(found.id) ?? found;
        const sessionUser = buildSessionUser(touched);
        const res = NextResponse.json({ ok: true, patient: sessionUser, account: touched });
        return attachPatientCookie(res, sessionUser);
      }

      if (process.env.DATABASE_URL && looksLikeEmail(identifier)) {
        try {
          const email = identifier.toLowerCase();
          const patient = await getOrCreatePatientByEmail(email, email.split('@')[0]);
          const acc = upsertPatientAccount({
            login: email.split('@')[0],
            email,
            phone: patient.phone || '',
          });
          const sessionUser = buildSessionUser(acc);
          const res = NextResponse.json({ ok: true, patient: sessionUser, account: acc });
          return attachPatientCookie(res, sessionUser);
        } catch {
          // Fall through to not found response
        }
      }

      return NextResponse.json(
        {
          error:
            'Nie znaleziono takiego loginu ani kontaktu. Przejdź na zakładkę „Szybki start (login + kontakt)” — założenie dostępu trwa 10 sekund.',
          notFound: true,
        },
        { status: 404 }
      );
    }

    // Registration / quick forum-style access
    const login = String(body?.login ?? body?.name ?? '').trim();
    const contactRaw = String(body?.contact ?? '').trim();
    let email = String(body?.email ?? '').trim().toLowerCase();
    let phone = String(body?.phone ?? '').trim();
    const interest = String(body?.interest ?? 'ogolne').trim() || 'ogolne';
    const accountScope: AccountScope = body?.accountScope === 'shop' ? 'shop' : 'patient';

    if (contactRaw) {
      if (looksLikeEmail(contactRaw) && !email) {
        email = contactRaw.toLowerCase();
      } else if (looksLikePhone(contactRaw) && !phone) {
        phone = contactRaw;
      } else if (!email && !phone) {
        return NextResponse.json(
          { error: 'Wpisz poprawny numer telefonu (min. 7 cyfr) lub adres e-mail do kontaktu.' },
          { status: 400 }
        );
      }
    }

    if (login.length < 2 || login.length > 60) {
      return NextResponse.json(
        { error: 'Podaj dowolny login lub pseudonim (od 2 do 60 znaków).' },
        { status: 400 }
      );
    }

    if (!email && !phone) {
      return NextResponse.json(
        { error: 'Zostaw telefon lub adres e-mail do kontaktu, aby odblokować materiały.' },
        { status: 400 }
      );
    }

    if (email && !looksLikeEmail(email)) {
      return NextResponse.json(
        { error: 'Podany adres e-mail ma niepoprawny format.' },
        { status: 400 }
      );
    }

    if (phone && !looksLikePhone(phone)) {
      return NextResponse.json(
        { error: 'Podaj poprawny numer telefonu (minimum 7 cyfr).' },
        { status: 400 }
      );
    }

    const safety = assertSuperagentSafePayload({ login, email, phone, interest });
    if (!safety.allowed) {
      return NextResponse.json(
        { error: safety.verdict.reasoning, cwe_codes: safety.verdict.cwe_codes },
        { status: 403 }
      );
    }

    const account = upsertPatientAccount({ login, email, phone, interest });

    // Optional Postgres sync only when DATABASE_URL and an email are available
    if (process.env.DATABASE_URL && email) {
      try {
        const patient = await getOrCreatePatientByEmail(email, login);
        if (phone || login) {
          await prisma.patient.update({
            where: { id: patient.id },
            data: { ...(phone ? { phone } : {}) },
          });
          await prisma.user.update({
            where: { id: patient.userId },
            data: { name: login },
          });
        }
      } catch {
        // Lightweight JSON store already saved the account cleanly
      }
    }

    const sessionUser = buildSessionUser(account);
    recordFunnelEvent({ step: 'registered', mode: 'quick_start', accountScope, meta: account.id });
    let welcomeEmail = null;
    if (account.email) {
      welcomeEmail = await dispatchWelcomeEmail({
        to: account.email,
        recipientName: account.login,
        accountScope,
        interest: account.interest,
      });
    }
    const res = NextResponse.json({ ok: true, patient: sessionUser, account, accountScope, welcomeEmail });
    return attachPatientCookie(res, sessionUser);
  } catch {
    return NextResponse.json(
      { error: 'Nie udało się zapisać dostępu do Strefy Pacjenta.' },
      { status: 500 }
    );
  }
}
