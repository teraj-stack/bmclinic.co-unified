import crypto from 'crypto';
import { cookies } from 'next/headers';
import { getServerSession } from 'next-auth';
import { authOptions } from './authOptions';

export const PATIENT_COOKIE_NAME = 'bm_patient_session';

export interface PatientSessionUser {
  id: string;
  login: string;
  name: string;
  email: string;
  phone: string;
  role: 'PATIENT';
}

function getSecret(): string | null {
  const configured = process.env.NEXTAUTH_SECRET || process.env.PATIENT_SESSION_SECRET;
  if (configured) return configured;
  if (process.env.NODE_ENV === 'production') return null;
  return 'bm-clinic-local-patient-session-secret';
}

export function signPatientSession(user: PatientSessionUser): string {
  const secret = getSecret();
  if (!secret) {
    throw new Error('Brak skonfigurowanego sekretu sesji (NEXTAUTH_SECRET / PATIENT_SESSION_SECRET).');
  }
  const payload = Buffer.from(JSON.stringify(user), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

export function verifyPatientSessionToken(raw: string | undefined): PatientSessionUser | null {
  if (!raw || !raw.includes('.')) return null;
  const [payload, sig] = raw.split('.');
  if (!payload || !sig) return null;
  const secret = getSecret();
  if (!secret) return null;
  const expected = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!parsed || typeof parsed !== 'object') return null;

    const login = String(parsed.login || parsed.name || parsed.email || parsed.phone || '').trim();
    const email = String(parsed.email || '').trim();
    const phone = String(parsed.phone || '').trim();
    if (!login && !email && !phone) return null;

    return {
      id: String(parsed.id || `pat-${login || email || phone}`),
      login: login || email || phone,
      name: String(parsed.name || login || ''),
      email,
      phone,
      role: 'PATIENT',
    };
  } catch {
    return null;
  }
}

export async function getPatientSession(): Promise<PatientSessionUser | null> {
  const store = await cookies();
  const token = store.get(PATIENT_COOKIE_NAME)?.value;
  const cookieUser = verifyPatientSessionToken(token);
  if (cookieUser) return cookieUser;

  try {
    const nextAuthSession = await getServerSession(authOptions);
    if (nextAuthSession?.user?.email && nextAuthSession.user.role === 'PATIENT') {
      const email = nextAuthSession.user.email;
      const name = nextAuthSession.user.name || email.split('@')[0];
      return {
        id: nextAuthSession.user.id || `pat-${email}`,
        login: name,
        name,
        email,
        phone: '',
        role: 'PATIENT',
      };
    }
  } catch {
    // Ignore when auth server env is incomplete
  }
  return null;
}
