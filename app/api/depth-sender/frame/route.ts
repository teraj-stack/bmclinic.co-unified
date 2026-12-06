import { NextRequest, NextResponse } from 'next/server';
import {
  extractPointCloudFromBuffers,
  getDepthSenderHub,
  renderBgraToPng,
  renderDepthFloat32ToPng,
} from '@/lib/depthSenderHub';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const sessionId = searchParams.get('session') || 'live';
  const frameIndex = Number(searchParams.get('frame') || 0);
  const kind = searchParams.get('kind') || 'depth';
  const step = Math.max(2, Math.min(12, Number(searchParams.get('step') || 4)));

  const hub = getDepthSenderHub();
  const snap = hub.loadSessionFrame(sessionId, frameIndex);
  if (!snap) {
    return NextResponse.json({ error: 'Brak klatki dla wskazanej sesji.' }, { status: 404 });
  }

  if (kind === 'pointcloud') {
    const cloud = extractPointCloudFromBuffers(
      snap.depthBuf,
      snap.depthW,
      snap.depthH,
      snap.rgbBuf.length > 0 ? snap.rgbBuf : null,
      snap.rgbW,
      snap.rgbH,
      step
    );
    return NextResponse.json({
      sessionId: snap.sessionId,
      frameIndex: snap.frameIndex,
      ...cloud,
    });
  }

  if (kind === 'rgb') {
    const png = await renderBgraToPng(snap.rgbBuf, snap.rgbW, snap.rgbH);
    return new NextResponse(new Uint8Array(png), {
      headers: {
        'Content-Type': 'image/png',
        'Cache-Control': 'no-store',
      },
    });
  }

  const png = await renderDepthFloat32ToPng(snap.depthBuf, snap.depthW, snap.depthH);
  return new NextResponse(new Uint8Array(png), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'no-store',
    },
  });
}
