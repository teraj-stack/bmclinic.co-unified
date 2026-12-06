import { NextRequest, NextResponse } from 'next/server';

async function fetchBestCandidate(rawUrl: string): Promise<Response | null> {
  const headers = {
    'User-Agent':
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
    Accept: 'image/avif,image/webp,image/apng,image/*,*/*;q=0.9',
  };

  const candidates: string[] = [];
  // Automatic Pinterest thumbnail -> full /originals/ resolution upgrade!
  const pinMatch = rawUrl.match(/^https?:\/\/i\.pinimg\.com\/(?:236x|474x|564x|736x|1200x)\/(.+?)\.(jpg|jpeg|png|webp)(\?.*)?$/i);
  if (pinMatch) {
    const basePath = pinMatch[1];
    const origExt = pinMatch[2].toLowerCase();
    for (const ext of [origExt, 'jpg', 'png', 'webp']) {
      const u = `https://i.pinimg.com/originals/${basePath}.${ext}`;
      if (!candidates.includes(u)) candidates.push(u);
    }
    candidates.push(`https://i.pinimg.com/736x/${basePath}.${origExt}`);
  }

  // Automatic Google Photos =w... -> =s2560 full-HD upgrade!
  if (rawUrl.includes('googleusercontent.com/') && /=w\d+/i.test(rawUrl)) {
    candidates.push(rawUrl.replace(/=w\d+(-h\d+)?(-[a-z-]+)?/i, '=s2560'));
  }

  candidates.push(rawUrl);

  for (const url of candidates) {
    try {
      const parsed = new URL(url);
      const res = await fetch(parsed.toString(), {
        redirect: 'follow',
        headers: { ...headers, Referer: `${parsed.origin}/` },
      });
      if (res.ok && (res.headers.get('content-type') || '').startsWith('image/')) {
        return res;
      }
    } catch {}
  }
  return null;
}

export async function GET(req: NextRequest) {
  const rawUrl = req.nextUrl.searchParams.get('url');
  if (!rawUrl) {
    return NextResponse.json({ error: 'Brak parametru url' }, { status: 400 });
  }
  try {
    const normalized = /^https?:\/\//i.test(rawUrl.trim()) ? rawUrl.trim() : `https://${rawUrl.trim()}`;
    const parsed = new URL(normalized);
    if (!['http:', 'https:'].includes(parsed.protocol)) {
      return NextResponse.json({ error: 'Niedozwolony protokół' }, { status: 400 });
    }
    const upstream = await fetchBestCandidate(parsed.toString());
    if (!upstream) {
      return NextResponse.json({ error: 'Błąd pobierania obrazu' }, { status: 502 });
    }
    const contentType = upstream.headers.get('content-type') || 'image/jpeg';
    const buf = await upstream.arrayBuffer();
    return new NextResponse(buf, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'public, max-age=3600',
      },
    });
  } catch {
    return NextResponse.json({ error: 'Nie udało się pobrać obrazu zdalnego' }, { status: 502 });
  }
}
