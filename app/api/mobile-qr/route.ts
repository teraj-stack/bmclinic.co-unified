import { NextRequest, NextResponse } from 'next/server';
import os from 'node:os';
import QRCode from 'qrcode';

export const dynamic = 'force-dynamic';

function isPrivateLan(ip: string): boolean {
  if (ip.startsWith('192.168.') || ip.startsWith('10.')) return true;
  const m = ip.match(/^172\.(\d+)\./);
  return Boolean(m && Number(m[1]) >= 16 && Number(m[1]) <= 31);
}

// Wybiera adres Wi-Fi/Ethernet widoczny dla telefonu; pomija VPN/tunele (utun*, 100.64/10, link-local).
function getLanIPv4(): string | null {
  const nets = os.networkInterfaces();
  const candidates: { name: string; address: string }[] = [];
  for (const name of Object.keys(nets)) {
    if (/^(utun|tun|tap|ppp|ipsec|awdl|llw|bridge|vmnet|docker|veth)/i.test(name)) continue;
    for (const net of nets[name] || []) {
      if (net && net.family === 'IPv4' && !net.internal && !net.address.startsWith('169.254.')) {
        candidates.push({ name, address: net.address });
      }
    }
  }
  const preferred =
    candidates.find((c) => /^en\d+$/.test(c.name) && isPrivateLan(c.address)) ||
    candidates.find((c) => isPrivateLan(c.address)) ||
    candidates[0];
  return preferred ? preferred.address : null;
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
