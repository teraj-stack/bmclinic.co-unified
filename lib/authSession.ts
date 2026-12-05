import { decode } from 'next-auth/jwt';
import type { JWTDecodeParams } from 'next-auth/jwt';

export const sessionVersion = process.env.BM_SESSION_VERSION || 'bm-auth-v2';

export async function decodeCurrentSession(params: JWTDecodeParams) {
  if (!process.env.NEXTAUTH_SECRET) return null;
  const token = await decode(params);
  return token?.sessionVersion === sessionVersion && token.userId ? token : null;
}
