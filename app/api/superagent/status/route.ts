import { denyUnauthorized } from '@/lib/authGuard';
import { NextResponse } from 'next/server';
import { getSuperagentStatus } from '@/lib/superagentEngine';

export async function GET() {
  const denied = await denyUnauthorized('ADMIN');
  if (denied) return denied;

  return NextResponse.json(await getSuperagentStatus());
}
