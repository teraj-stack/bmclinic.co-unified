import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { recordUrlScan } from '@/lib/holdingSecurity';
import { denyUnauthorized } from '@/lib/authGuard';

export const dynamic = 'force-dynamic';

function hasValidWebhookSecret(req: NextRequest): boolean {
  const configured =
    process.env.SECURITY_WEBHOOK_SECRET?.trim() || process.env.CRON_SECRET?.trim();
  if (!configured) return false;
  const rawHeader =
    req.headers.get('x-webhook-secret') ||
    (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  if (!rawHeader) return false;
  const a = crypto.createHash('sha256').update(rawHeader, 'utf8').digest();
  const b = crypto.createHash('sha256').update(configured, 'utf8').digest();
  return crypto.timingSafeEqual(a, b);
}

export async function POST(req: NextRequest) {
  if (!hasValidWebhookSecret(req)) {
    const denied = await denyUnauthorized('ADMIN');
    if (denied) return denied;
  }

  const payload = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  recordUrlScan({
    scanId: String(payload.scanId || `wh_${Date.now()}`).slice(0, 80),
    url: String(payload.url || 'webhook').slice(0, 500),
    scannedAt: new Date().toISOString(),
    status: String(payload.status || 'clean').slice(0, 32),
    source: 'webhook',
  });
  return NextResponse.json({ ok: true, receivedAt: new Date().toISOString() });
}
