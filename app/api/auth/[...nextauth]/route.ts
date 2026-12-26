import { NextRequest, NextResponse } from 'next/server';
import NextAuth from 'next-auth';
import { authOptions } from '@/lib/authOptions';

const nextAuthHandler = NextAuth(authOptions);

// Credentials providers in NextAuth v4 only accept POST on /callback/<provider>;
// intercept stray GET requests (bots, browser prefetch, stale links) so they never trigger HTTP 500.
const POST_ONLY_CALLBACKS = new Set([
  '/api/auth/callback/credentials',
  '/api/auth/callback/firebase-google',
]);

export async function GET(req: NextRequest, context: { params: Promise<{ nextauth: string[] }> }) {
  if (POST_ONLY_CALLBACKS.has(req.nextUrl.pathname)) {
    return NextResponse.redirect(new URL('/logowanie', req.url), { status: 302 });
  }
  return nextAuthHandler(req, context);
}

export { nextAuthHandler as POST };
