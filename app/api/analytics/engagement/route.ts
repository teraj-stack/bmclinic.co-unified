import { NextRequest, NextResponse } from 'next/server';
import { denyUnauthorized } from '@/lib/authGuard';
import {
  getEngagementReportSnapshot,
  recordEngagementEvent,
  type EngagementEventInput,
} from '@/lib/engagementTelemetryStore';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const scope = req.nextUrl.searchParams.get('scope');
  const snapshot = getEngagementReportSnapshot();
  // Public aggregated stage flow stats (no PII) for /mapa-strony mindmap visualization
  if (scope === 'mindmap') {
    return NextResponse.json({
      updatedAt: snapshot.updatedAt,
      summary: snapshot.summary,
      stageStats: snapshot.stageStats,
      stageTransitions: snapshot.stageTransitions,
      topIgnoredSections: snapshot.topIgnoredSections,
    });
  }
  const denied = await denyUnauthorized(['ADMIN', 'DOCTOR']);
  if (denied) return denied;
  return NextResponse.json(snapshot);
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<EngagementEventInput>;
    if (!body || typeof body.path !== 'string' || !body.path.trim()) {
      return NextResponse.json({ error: 'Wymagane pole path.' }, { status: 400 });
    }
    const result = recordEngagementEvent({
      path: body.path,
      fromPath: body.fromPath,
      device: body.device,
      dwellSec: body.dwellSec,
      attentionSec: body.attentionSec,
      maxScrollPct: body.maxScrollPct,
      clicks: body.clicks,
      ctaClicks: body.ctaClicks,
      ignoredSections: body.ignoredSections,
      exitAfterSec: body.exitAfterSec,
    });
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: 'Nieprawidłowy format JSON.' }, { status: 400 });
  }
}
