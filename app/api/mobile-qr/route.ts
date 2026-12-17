import { NextRequest, NextResponse } from 'next/server';
import dns from 'node:dns/promises';
import fs from 'node:fs';
import os from 'node:os';
import QRCode from 'qrcode';

export const dynamic = 'force-dynamic';

async function isHostResolvable(originUrl: string): Promise<boolean> {
  try {
    const host = new URL(originUrl).hostname;
    await dns.lookup(host);
    return true;
  } catch {
    return false;
  }
}

function readCloudflareTunnel3000(): string | null {
  try {
    const log = fs.readFileSync('/tmp/bm-cloudflare-tunnels/tunnel-3000.log', 'utf8');
    const matches = log.match(/https:\/\/[-a-z0-9]+\.trycloudflare\.com/g);
    if (matches && matches.length > 0) {
      return matches[matches.length - 1];
    }
  } catch {}
  try {
    const raw = fs.readFileSync(
      '/Users/krzysztofjarzyna/Documents/scratch/bmclinic-studio-vault/taskkill-assets/tunnels.json',
      'utf8'
    );
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed['3000'] === 'string' && parsed['3000'].startsWith('https://')) {
      return parsed['3000'].replace(/\/+$/, '');
    }
  } catch {}
  return null;
}

function isPrivateLan(ip: string): boolean {
  if (ip.startsWith('192.168.') || ip.startsWith('10.')) return true;
  const m = ip.match(/^172\.(\d+)\./);
  return Boolean(m && Number(m[1]) >= 16 && Number(m[1]) <= 31);
}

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
  const pathParam = req.nextUrl.searchParams.get('path') || '/skaner';
  const safePath = pathParam.startsWith('/') ? pathParam : `/${pathParam}`;
  const hostHeader = (req.headers.get('x-forwarded-host') || req.headers.get('host') || 'localhost:3000').split(',')[0].trim();
  const protoHeader = (req.headers.get('x-forwarded-proto') || '').split(',')[0].trim();

  const isPublicHost =
    process.env.VERCEL === '1' ||
    hostHeader.includes('bmclinic.co') ||
    hostHeader.includes('vercel.app') ||
    hostHeader.endsWith('.trycloudflare.com');

  const rawTunnelOrigin = isPublicHost ? null : readCloudflareTunnel3000();
  const tunnelHealthy = rawTunnelOrigin ? await isHostResolvable(rawTunnelOrigin) : false;
  const tunnelOrigin = tunnelHealthy ? rawTunnelOrigin : null;
  const lanIp = isPublicHost ? null : getLanIPv4();
  const portMatch = hostHeader.match(/:(\d+)$/);
  const port = portMatch ? portMatch[1] : '3000';

  const origin = isPublicHost
    ? `${protoHeader || 'https'}://${hostHeader}`
    : tunnelOrigin
      ? tunnelOrigin
      : lanIp
        ? `http://${lanIp}:${port}`
        : `http://${hostHeader}`;

  const targetUrl = `${origin}${safePath}`;
  const lanUrl = lanIp ? `http://${lanIp}:${port}${safePath}` : null;

  const svg = await QRCode.toString(targetUrl, {
    type: 'svg',
    width: 220,
    margin: 1,
    color: {
      dark: '#0f172a',
      light: '#ffffff',
    },
  });

  return NextResponse.json({
    ok: true,
    url: targetUrl,
    mobileUrl: targetUrl,
    tunnelUrl: tunnelOrigin ? `${tunnelOrigin}${safePath}` : null,
    tunnelHealthy,
    lanUrl,
    lanIp,
    port,
    isPublicHost,
    svg,
  });
}
