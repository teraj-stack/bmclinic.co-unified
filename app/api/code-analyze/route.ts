import { denyUnauthorized } from '@/lib/authGuard';
import { NextResponse } from 'next/server';
import { getCodeAnalyzePayload } from '@/lib/holdingSecurity';

export const dynamic = 'force-dynamic';

export async function GET() {
  const denied = await denyUnauthorized('ADMIN');
  if (denied) return denied;

  return NextResponse.json(getCodeAnalyzePayload());
}
