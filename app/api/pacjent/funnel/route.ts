import { NextRequest, NextResponse } from 'next/server';
import {
  getAutomationSummary,
  recordFunnelEvent,
  type AccountScope,
  type FunnelStep,
} from '@/lib/patientAutomationStore';

const ALLOWED_STEPS = new Set<FunnelStep>([
  'view_portal',
  'start_phone',
  'sms_sent',
  'sms_verified',
  'registered',
  'abandoned',
]);

export async function GET() {
  return NextResponse.json({ ok: true, summary: getAutomationSummary() });
}

export async function POST(req: NextRequest) {
  try {
    const raw = await req.text();
    const body = raw ? JSON.parse(raw) : {};
    const step = body?.step as FunnelStep;
    if (!ALLOWED_STEPS.has(step)) {
      return NextResponse.json({ error: 'Nieznany etap lejka.' }, { status: 400 });
    }
    const accountScope: AccountScope = body?.accountScope === 'shop' ? 'shop' : 'patient';
    const ev = recordFunnelEvent({
      step,
      mode: String(body?.mode || 'portal'),
      accountScope,
      meta: body?.meta ? String(body.meta) : undefined,
    });
    return NextResponse.json({ ok: true, eventId: ev.id });
  } catch {
    return NextResponse.json({ error: 'Błąd zapisu zdarzenia.' }, { status: 400 });
  }
}
