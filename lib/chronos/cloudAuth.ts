import { createHash, createVerify } from 'node:crypto';
import { NextRequest } from 'next/server';
import { cloudPool, initializeStore, namespace } from './cloudStore';
import config from '../../chronos-vault-module/firebase-applet-config.json';

const FIREBASE_CERTS_URL = 'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';
let cachedCerts: { certs: Record<string, string>; expiresAt: number } | null = null;

async function getFirebasePublicCerts(): Promise<Record<string, string>> {
  if (cachedCerts && Date.now() < cachedCerts.expiresAt) return cachedCerts.certs;
  const res = await fetch(FIREBASE_CERTS_URL, { cache: 'no-store' });
  if (!res.ok) throw new Error('certs_fetch_failed');
  const certs = (await res.json()) as Record<string, string>;
  const cc = res.headers.get('cache-control') || '';
  const maxAgeMatch = /max-age=(\d+)/.exec(cc);
  const ttlMs = maxAgeMatch ? Math.max(60, Number(maxAgeMatch[1])) * 1000 : 3600_000;
  cachedCerts = { certs, expiresAt: Date.now() + ttlMs };
  return certs;
}

function decodeBase64UrlJson<T>(segment: string): T {
  const normalized = segment.replace(/-/g, '+').replace(/_/g, '/');
  const padded = normalized + '='.repeat((4 - (normalized.length % 4)) % 4);
  return JSON.parse(Buffer.from(padded, 'base64').toString('utf8')) as T;
}

async function verifyFirebaseIdToken(
  idToken: string,
  projectId: string
): Promise<{ uid: string; email?: string; email_verified?: boolean }> {
  const parts = idToken.split('.');
  if (parts.length !== 3) throw new Error('malformed_jwt');
  const [headerB64, payloadB64, sigB64] = parts;
  const header = decodeBase64UrlJson<{ alg?: string; kid?: string }>(headerB64);
  if (header.alg !== 'RS256' || !header.kid) throw new Error('invalid_header');

  const certs = await getFirebasePublicCerts();
  const cert = certs[header.kid];
  if (!cert) throw new Error('unknown_kid');

  const normalizedSig = sigB64.replace(/-/g, '+').replace(/_/g, '/');
  const paddedSig = normalizedSig + '='.repeat((4 - (normalizedSig.length % 4)) % 4);
  const signature = Buffer.from(paddedSig, 'base64');

  const verifier = createVerify('RSA-SHA256');
  verifier.update(`${headerB64}.${payloadB64}`);
  verifier.end();
  if (!verifier.verify(cert, signature)) throw new Error('invalid_signature');

  const payload = decodeBase64UrlJson<{
    exp?: number;
    iat?: number;
    auth_time?: number;
    aud?: string;
    iss?: string;
    sub?: string;
    email?: string;
    email_verified?: boolean;
  }>(payloadB64);

  const now = Math.floor(Date.now() / 1000);
  if (typeof payload.exp !== 'number' || payload.exp <= now) throw new Error('expired');
  if (typeof payload.iat !== 'number' || payload.iat > now + 60) throw new Error('invalid_iat');
  if (typeof payload.auth_time === 'number' && payload.auth_time > now + 60) throw new Error('invalid_auth_time');
  if (payload.aud !== projectId) throw new Error('invalid_aud');
  if (payload.iss !== `https://securetoken.google.com/${projectId}`) throw new Error('invalid_iss');
  if (typeof payload.sub !== 'string' || !payload.sub || payload.sub.length > 128) throw new Error('invalid_sub');

  return {
    uid: payload.sub,
    email: typeof payload.email === 'string' ? payload.email.trim().toLowerCase() : undefined,
    email_verified: payload.email_verified,
  };
}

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
export async function cloudIdentity(req: NextRequest): Promise<{ owner: string; sandbox: boolean; email?: string }> {
  if (req.method !== 'GET') assertSameOrigin(req);
  const bearer = req.headers.get('authorization');
  if (bearer?.startsWith('Bearer ')) {
    try {
      const token = await verifyFirebaseIdToken(bearer.slice(7), config.projectId);
      if (!token.email_verified) throw new Error('unverified');
      return { owner: `firebase:${token.uid}`, sandbox: false, email: token.email };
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
