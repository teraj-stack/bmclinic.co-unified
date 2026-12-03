import crypto from 'crypto';
import { cookies } from 'next/headers';
import { getServerSession } from 'next-auth';
import { authOptions } from './authOptions';

export const PATIENT_COOKIE_NAME = 'bm_patient_session';

export interface PatientSessionUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'PATIENT';
}

function getSecret(): string {
  return (
    process.env.NEXTAUTH_SECRET ||
    process.env.PATIENT_SESSION_SECRET ||
    'bm-clinic-local-patient-session-secret'
  );
}

export function signPatientSession(user: PatientSessionUser): string {
  const payload = Buffer.from(JSON.stringify(user), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', getSecret()).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

export function verifyPatientSessionToken(raw: string | undefined): PatientSessionUser | null {
  if (!raw || !raw.includes('.')) return null;
  const [payload, sig] = raw.split('.');
  if (!payload || !sig) return null;
  const expected = crypto.createHmac('sha256', getSecret()).update(payload).digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!parsed || typeof parsed.email !== 'string') return null;
    return {
      id: String(parsed.id || `pat-${parsed.email}`),
      name: String(parsed.name || ''),
      email: String(parsed.email),
      phone: String(parsed.phone || ''),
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
      return {
        id: nextAuthSession.user.id || `pat-${nextAuthSession.user.email}`,
        name: nextAuthSession.user.name || '',
        email: nextAuthSession.user.email,
        phone: '',
        role: 'PATIENT',
      };
    }
  } catch {
    // Ignore when auth server env is incomplete
  }
  return null;
}
