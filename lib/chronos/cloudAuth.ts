import { createHash } from 'node:crypto';
import { getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { NextRequest } from 'next/server';
import { cloudPool, initializeStore, namespace } from './cloudStore';
import config from '../../chronos-vault-module/firebase-applet-config.json';

export class CloudError extends Error {
  constructor(public status: number, message: string) { super(message); }
}
export function sandboxEnabled() {
  return process.env.VERCEL_ENV === 'preview' && process.env.CHRONOS_SANDBOX === 'true';
}
export function hashToken(token: string) { return createHash('sha256').update(token).digest('hex'); }
export function assertSameOrigin(req: NextRequest) {
  const origin = req.headers.get('origin');
  if (!origin || new URL(origin).host !== req.headers.get('host')) throw new CloudError(403, 'Niedozwolone źródło żądania.');
}
export async function cloudIdentity(req: NextRequest) {
  if (req.method !== 'GET') assertSameOrigin(req);
  const bearer = req.headers.get('authorization');
  if (bearer?.startsWith('Bearer ')) {
    try {
      const app = getApps().find(app => app.name === 'chronos-verifier') || initializeApp({ projectId: config.projectId }, 'chronos-verifier');
      const token = await getAuth(app).verifyIdToken(bearer.slice(7));
      if (!token.email_verified) throw new Error('unverified');
      return { owner: `firebase:${token.uid}`, sandbox: false };
    } catch { throw new CloudError(401, 'Zaloguj się ponownie przez Google (zweryfikowane konto).'); }
  }
  if (sandboxEnabled()) {
    const token = req.cookies.get('chronos_sandbox')?.value;
    if (token && /^[a-f0-9]{64}$/.test(token)) {
      await initializeStore();
      const result = await cloudPool().query('SELECT owner_id FROM chronos_sandbox_sessions_v1 WHERE token_hash=$1 AND namespace=$2 AND expires_at>now()', [hashToken(token), namespace()]);
      if (result.rows[0]) return { owner: result.rows[0].owner_id as string, sandbox: true };
    }
  }
  throw new CloudError(401, 'Zaloguj się przez Google lub otwórz piaskownicę testową.');
}
export async function jsonBody(req: NextRequest) {
  const reader = req.body?.getReader();
  if (!reader) throw new CloudError(400, 'Brak danych JSON.');
  const chunks: Uint8Array[] = [];
  let total = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    total += value.length;
    if (total > 3_000_000) { await reader.cancel(); throw new CloudError(413, 'Maksymalny rozmiar danych to 3 MB.'); }
    chunks.push(value);
  }
  try { return JSON.parse(Buffer.concat(chunks).toString('utf8')) as unknown; }
  catch { throw new CloudError(400, 'Niepoprawny JSON.'); }
}
