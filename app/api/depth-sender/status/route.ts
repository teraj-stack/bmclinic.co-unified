import { NextRequest, NextResponse } from 'next/server';
import { denyUnauthorized } from '@/lib/authGuard';
import { getDepthSenderHub } from '@/lib/depthSenderHub';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET() {
  const denied = await denyUnauthorized(['ADMIN', 'DOCTOR']);
  if (denied) return denied;
  const hub = getDepthSenderHub();
  return NextResponse.json(hub.getStatus(), { headers: { 'Cache-Control': 'no-store' } });
}

export async function POST(req: NextRequest) {
  const denied = await denyUnauthorized(['ADMIN', 'DOCTOR']);
  if (denied) return denied;
  try {
    const body = await req.json();
    const hub = getDepthSenderHub();
    const action = String(body?.action || '');

    if (action === 'start') {
      const port = Number(body?.port || 9876);
      const res = await hub.startServer(port);
      return NextResponse.json({ ...res, status: hub.getStatus() });
    }

    if (action === 'stop') {
      const res = hub.stopServer();
      return NextResponse.json({ ...res, status: hub.getStatus() });
    }

    if (action === 'simulate_scan') {
      const meta = hub.generateSimulatedFaceSession(
        typeof body?.patientTag === 'string' && body.patientTag.trim()
          ? body.patientTag.trim()
          : 'Próba diagnostyczna 3D (Twarz TrueDepth)'
      );
      return NextResponse.json({ ok: true, session: meta, status: hub.getStatus() });
    }

    if (action === 'delete_session' && typeof body?.sessionId === 'string') {
      const ok = hub.deleteSession(body.sessionId);
      return NextResponse.json({ ok, status: hub.getStatus() });
    }

    return NextResponse.json({ error: 'Nieznana akcja DepthSender.' }, { status: 400 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Błąd obsługi DepthSender API.' },
      { status: 500 }
    );
  }
}
