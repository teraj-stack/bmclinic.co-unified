import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getOrCreatePatientByEmail } from '@/lib/patients';
import {
  getPatientSession,
  PATIENT_COOKIE_NAME,
  signPatientSession,
  type PatientSessionUser,
} from '@/lib/patientSession';

export async function GET() {
  const user = await getPatientSession();
  return NextResponse.json({ authenticated: Boolean(user), patient: user });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = String(body?.email || '').trim().toLowerCase();
    const name = String(body?.name || '').trim();
    const phone = String(body?.phone || '').trim();
    const mode = body?.mode === 'login' ? 'login' : 'register';

    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { error: 'Podaj poprawny adres e-mail.' },
        { status: 400 }
      );
    }
    if (mode === 'register' && name.length < 2) {
      return NextResponse.json(
        { error: 'Podaj imię lub imię i nazwisko (minimum 2 znaki).' },
        { status: 400 }
      );
    }

    let id = `pat-${email.replace(/[^a-z0-9]/g, '-')}`;
    const resolvedName = name || email.split('@')[0];
    let resolvedPhone = phone;

    if (process.env.DATABASE_URL) {
      try {
        const patient = await getOrCreatePatientByEmail(email, resolvedName);
        if (phone || name) {
          await prisma.patient.update({
            where: { id: patient.id },
            data: { ...(phone ? { phone } : {}) },
          });
          if (name) {
            await prisma.user.update({
              where: { id: patient.userId },
              data: { name },
            });
          }
        }
        id = patient.userId;
        resolvedPhone = phone || patient.phone || '';
      } catch {
        // Offline / local fallback without Postgres continues seamlessly via signed cookie
      }
    }

    const sessionUser: PatientSessionUser = {
      id,
      name: resolvedName,
      email,
      phone: resolvedPhone,
      role: 'PATIENT',
    };

    const res = NextResponse.json({ ok: true, patient: sessionUser });
    res.cookies.set(PATIENT_COOKIE_NAME, signPatientSession(sessionUser), {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 30,
    });
    return res;
  } catch {
    return NextResponse.json(
      { error: 'Nie udało się zapisać danych kontaktowych pacjenta.' },
      { status: 500 }
    );
  }
}
