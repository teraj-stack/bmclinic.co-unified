import { NextRequest, NextResponse } from 'next/server';
import { denyUnauthorized } from '@/lib/authGuard';
import {
  extractDepthGridBinary,
  extractPackedPointCloudBinary,
  extractPointCloudFromBuffers,
  getDepthSenderHub,
  renderBgraToPng,
  renderDepthFloat32ToPng,
} from '@/lib/depthSenderHub';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET(req: NextRequest) {
  const denied = await denyUnauthorized(['ADMIN', 'DOCTOR']);
  if (denied) return denied;
  const { searchParams } = new URL(req.url);
  const sessionId = searchParams.get('session') || 'live';
  const frameIndex = Number(searchParams.get('frame') || 0);
  const kind = searchParams.get('kind') || 'depth';
  const step = Math.max(1, Math.min(12, Number(searchParams.get('step') || 1)));
  const supersample = Math.max(1, Math.min(2, Number(searchParams.get('supersample') || 2)));

  const hub = getDepthSenderHub();

  if (kind === 'mesh_bin') {
    const mesh = hub.getLatestMesh();
    if (!mesh || mesh.vertexCount === 0) {
      return NextResponse.json({ error: 'Brak aktywnej siatki 3D ARKit.' }, { status: 404 });
    }
    return new NextResponse(new Uint8Array(mesh.payload), {
      headers: {
        'Content-Type': 'application/octet-stream',
        'Cache-Control': 'no-store',
        'X-Session-Id': mesh.sessionId,
        'X-Vertex-Count': String(mesh.vertexCount),
        'X-Triangle-Count': String(mesh.triangleCount),
        'X-Received-At': String(mesh.receivedAt),
      },
    });
  }

  const snap = hub.loadSessionFrame(sessionId, frameIndex);
  if (!snap) {
    return NextResponse.json({ error: 'Brak klatki dla wskazanej sesji.' }, { status: 404 });
  }

  if (kind === 'grid_bin') {
    const bin = extractDepthGridBinary(
      snap.depthBuf,
      snap.depthW,
      snap.depthH,
      snap.rgbBuf.length > 0 ? snap.rgbBuf : null,
      snap.rgbW,
      snap.rgbH
    );
    return new NextResponse(new Uint8Array(bin), {
      headers: {
        'Content-Type': 'application/octet-stream',
        'Cache-Control': 'no-store',
        'X-Session-Id': snap.sessionId,
        'X-Frame-Index': String(snap.frameIndex),
      },
    });
  }

  if (kind === 'pointcloud_bin') {
    const bin = extractPackedPointCloudBinary(
      snap.depthBuf,
      snap.depthW,
      snap.depthH,
      snap.rgbBuf.length > 0 ? snap.rgbBuf : null,
      snap.rgbW,
      snap.rgbH,
      supersample
    );
    return new NextResponse(new Uint8Array(bin), {
      headers: {
        'Content-Type': 'application/octet-stream',
        'Cache-Control': 'no-store',
        'X-Session-Id': snap.sessionId,
        'X-Frame-Index': String(snap.frameIndex),
      },
    });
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
