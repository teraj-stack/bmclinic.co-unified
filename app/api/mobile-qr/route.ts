import { NextRequest, NextResponse } from 'next/server';
import os from 'node:os';
import QRCode from 'qrcode';

export const dynamic = 'force-dynamic';

function getLanIPv4(): string | null {
  const nets = os.networkInterfaces();
  for (const name of Object.keys(nets)) {
    const entries = nets[name] || [];
    for (const net of entries) {
      if (net && net.family === 'IPv4' && !net.internal) {
        return net.address;
      }
    }
  }
  return null;
}

export async function GET(req: NextRequest) {
  const pathParam = req.nextUrl.searchParams.get('path') || '/';
  const safePath = pathParam.startsWith('/') ? pathParam : `/${pathParam}`;
  const lanIp = getLanIPv4();
  const hostHeader = req.headers.get('host') || 'localhost:3000';
  const portMatch = hostHeader.match(/:(\d+)$/);
  const port = portMatch ? portMatch[1] : '3000';
  const origin = lanIp ? `http://${lanIp}:${port}` : `http://${hostHeader}`;
  const targetUrl = `${origin}${safePath}`;

  const svg = await QRCode.toString(targetUrl, {
    type: 'svg',
    width: 196,
    margin: 1,
    color: {
      dark: '#0f172a',
      light: '#ffffff',
    },
  });

  return NextResponse.json({ url: targetUrl, lanIp, port, svg });
}
