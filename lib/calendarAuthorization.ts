import { createHmac, timingSafeEqual } from 'node:crypto';
import type { Session } from 'next-auth';
import { getDoctorByUserId } from './doctors';
import { AUTH_SECRET } from './authOptions';

export const CALENDAR_STATE_COOKIE = 'bm_calendar_state';
export const CALENDAR_STATE_MAX_AGE = 600;

export async function canConnectCalendar(user: Session['user'], doctorId: string) {
  if (user.role === 'ADMIN') return true;
  if (user.role !== 'DOCTOR' || !process.env.DATABASE_URL) return false;
  const doctor = await getDoctorByUserId(user.id).catch(() => null);
  return doctor?.id === doctorId;
}

export function signCalendarState(nonce: string, userId: string, doctorId: string) {
  if (!AUTH_SECRET) throw new Error('Brak konfiguracji OAuth.');
  const payload = Buffer.from(JSON.stringify({
    nonce, userId, doctorId, expiresAt: Date.now() + CALENDAR_STATE_MAX_AGE * 1000,
  })).toString('base64url');
  const signature = createHmac('sha256', AUTH_SECRET).update(payload).digest('base64url');
  return `${payload}.${signature}`;
}

export function readCalendarState(raw: string | undefined, nonce: string, userId: string): string | null {
  if (!raw || !AUTH_SECRET) return null;
  const [payload, signature, extra] = raw.split('.');
  if (!payload || !signature || extra !== undefined) return null;
  const expected = createHmac('sha256', AUTH_SECRET).update(payload).digest('base64url');
  if (signature.length !== expected.length) return null;
  const actualBytes = Buffer.from(signature);
  const expectedBytes = Buffer.from(expected);
  if (actualBytes.length !== expectedBytes.length || !timingSafeEqual(actualBytes, expectedBytes)) return null;

  try {
    const state = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (state.nonce !== nonce || state.userId !== userId
      || !Number.isFinite(state.expiresAt) || state.expiresAt <= Date.now()) return null;
    return typeof state.doctorId === 'string' ? state.doctorId : null;
  } catch {
    return null;
  }
}
