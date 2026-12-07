import { denyUnauthorized } from '@/lib/authGuard';

function isBlockedHost(hostname: string): boolean {
  const h = hostname.toLowerCase().replace(/^\[|\]$/g, '');
  return (
    h === 'localhost' ||
    h === '0.0.0.0' ||
    h === '::1' ||
    h.endsWith('.local') ||
    h.endsWith('.internal') ||
    h.startsWith('127.') ||
    h.startsWith('10.') ||
    h.startsWith('169.254.') ||
    h.startsWith('192.168.') ||
    /^172\.(1[6-9]|2\d|3[01])\./.test(h) ||
    /^f[cd][0-9a-f]{2}:/i.test(h) ||
    /^fe80:/i.test(h)
  );
}
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const denied = await denyUnauthorized('ADMIN');
  if (denied) return denied;
  try {
    const body = await req.json();
    let rawUrl = String(body.url || '').trim();
    if (!rawUrl) {
      return NextResponse.json({ error: 'Podaj adres URL strony lub obrazu.' }, { status: 400 });
    }
    if (!/^https?:\/\//i.test(rawUrl)) {
      const isLocal = /^(localhost|127\.0\.0\.1|10\.|192\.168\.)/i.test(rawUrl);
      rawUrl = `${isLocal ? 'http' : 'https'}://${rawUrl}`;
    }

    const parsed = new URL(rawUrl);
    if (!['http:', 'https:'].includes(parsed.protocol) || isBlockedHost(parsed.hostname)) {
      return NextResponse.json({ error: 'Niedozwolony adres docelowy.' }, { status: 400 });
    }

    const upstream = await fetch(parsed.toString(), {
      redirect: 'follow',
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
        Accept: 'text/html,application/xhtml+xml,image/avif,image/webp,image/*,*/*;q=0.8',
      },
    });
    if (!upstream.ok) {
      return NextResponse.json(
        { error: `Strona odrzuciła połączenie (HTTP ${upstream.status}).` },
        { status: upstream.status }
      );
    }

    const ctype = (upstream.headers.get('content-type') || '').toLowerCase();
    if (ctype.startsWith('image/')) {
      return NextResponse.json({
        ok: true,
        hostname: parsed.hostname,
        pageTitle: parsed.pathname.split('/').pop() || parsed.hostname,
        images: [parsed.toString()],
      });
    }

    const html = await upstream.text();
    const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
    const pageTitle = titleMatch ? titleMatch[1].trim().slice(0, 60) : parsed.hostname;

    const found = new Set<string>();
    const addCandidate = (candidate: string) => {
      const cleaned = candidate.replace(/\\u002F/g, '/').replace(/&amp;/g, '&').trim();
      if (!cleaned || cleaned.startsWith('data:')) return;
      try {
        let abs = new URL(cleaned, parsed.toString()).toString();
        if (abs.includes('/_next/image') && abs.includes('url=')) {
          const inner = new URL(abs).searchParams.get('url');
          if (inner) abs = new URL(inner, parsed.toString()).toString();
        }
        const lower = abs.toLowerCase();
        if (
          lower.includes('favicon') ||
          lower.includes('sprite') ||
          lower.endsWith('.svg') ||
          lower.includes('1x1')
        ) {
          return;
        }
        found.add(abs.replace(/https:\/\/i\.pinimg\.com\/(?:236x|474x|564x|736x)\//i, "https://i.pinimg.com/originals/"));
      } catch {}
    };

    const imgRegex = /(?:src|data-src|content)=["']([^"']+\.(?:jpe?g|png|webp|avif)(?:\?[^"']*)?)["']/gi;
    let m: RegExpExecArray | null;
    while ((m = imgRegex.exec(html)) !== null) addCandidate(m[1]);

    const bgRegex = /url\(["']?([^"')]+\.(?:jpe?g|png|webp|avif)(?:\?[^"')]*)?)["']?\)/gi;
    while ((m = bgRegex.exec(html)) !== null) addCandidate(m[1]);

    const srcsetRegex = /srcset=["']([^"']+)["']/gi;
    while ((m = srcsetRegex.exec(html)) !== null) {
      const parts = m[1].split(',').map((s) => s.trim().split(/\s+/)[0]);
      if (parts.length > 0) addCandidate(parts[parts.length - 1]);
    }

    const cdnRegex =
      /https:\/\/(?:i\.pinimg\.com\/(?:originals|736x|564x)\/[^"'\s\\]+|lh3\.googleusercontent\.com\/(?:pw\/)?[^"'\s\\]+|images\.unsplash\.com\/photo-[^"'\s\\]+)/gi;
    while ((m = cdnRegex.exec(html)) !== null) addCandidate(m[0]);

    const images = Array.from(found).slice(0, 24);
    return NextResponse.json({
      ok: true,
      hostname: parsed.hostname,
      pageTitle,
      images,
    });
  } catch {
    return NextResponse.json({ error: 'Nie udało się przeanalizować strony URL.' }, { status: 500 });
  }
}
