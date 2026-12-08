import { denyUnauthorized } from '@/lib/authGuard';
import { NextRequest } from 'next/server';
import { serveTaskkillSection } from '@/lib/taskkillSharedStore';

export async function GET(req: NextRequest) {
  const denied = await denyUnauthorized('ADMIN');
  if (denied) return denied;

  return serveTaskkillSection(req, 'tasks');
}

export const POST = GET;
