import { NextRequest, NextResponse } from 'next/server';
import {
  appendCampaignEvent,
  getCampaignSummary,
  type CampaignSpecialty,
  type CampaignStep,
} from '@/lib/campaignTracker';
import { assertSuperagentSafePayload } from '@/lib/superagentEngine';

const VALID_SPECIALTIES = new Set<CampaignSpecialty>([
  'proktologia',
  'flebologia',
  'chirurgia',
  'estetyka',
]);
const VALID_STEPS = new Set<CampaignStep>([
  'lp_view',
  'trigger_click',
  'buy_consultation',
  'book_consultation',
  'phone_click',
  'callback_lead',
]);

export async function GET() {
  return NextResponse.json({ ok: true, ...getCampaignSummary() });
}

export async function POST(req: NextRequest) {
  try {
    const raw = await req.text();
    const body = raw ? JSON.parse(raw) : {};
    const specialty = body?.specialty as CampaignSpecialty;
    const step = body?.step as CampaignStep;

    if (!VALID_SPECIALTIES.has(specialty) || !VALID_STEPS.has(step)) {
      return NextResponse.json({ error: 'Nieprawidłowa specjalizacja lub etap kampanii.' }, { status: 400 });
    }

    const safety = assertSuperagentSafePayload({
      utmSource: body?.utmSource,
      utmCampaign: body?.utmCampaign,
      utmContent: body?.utmContent,
      triggerId: body?.triggerId,
      gclid: body?.gclid,
    });
    if (!safety.allowed) {
      return NextResponse.json({ error: safety.verdict.reasoning }, { status: 403 });
    }

    const event = appendCampaignEvent({
      specialty,
      step,
      utmSource: body?.utmSource,
      utmCampaign: body?.utmCampaign,
      utmContent: body?.utmContent,
      triggerId: body?.triggerId,
      gclid: body?.gclid,
      valuePln: typeof body?.valuePln === 'number' ? body.valuePln : undefined,
    });

    return NextResponse.json({ ok: true, eventId: event.id, dbFile: `data/campaign-${specialty}.jsonl` });
  } catch {
    return NextResponse.json({ error: 'Nie udało się zapisać zdarzenia kampanii.' }, { status: 400 });
  }
}
