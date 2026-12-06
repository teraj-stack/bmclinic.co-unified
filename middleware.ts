import { NextRequest, NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';
import { inspectSuperagentRules } from '@/lib/superagentEdgeGuard';

const AUTH_SECRET = process.env.NEXTAUTH_SECRET;
const PATIENT_COOKIE_NAME = 'bm_patient_session';

function getPatientSecret(): string {
  return (
    process.env.NEXTAUTH_SECRET ||
    process.env.PATIENT_SESSION_SECRET ||
    'bm-clinic-local-patient-session-secret'
  );
}

function base64UrlToUint8Array(b64u: string): Uint8Array {
  const pad = '='.repeat((4 - (b64u.length % 4)) % 4);
  const b64 = (b64u + pad).replace(/-/g, '+').replace(/_/g, '/');
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function hasValidPatientCookie(req: NextRequest): Promise<boolean> {
  const raw = req.cookies.get(PATIENT_COOKIE_NAME)?.value;
  if (!raw || !raw.includes('.')) return false;
  const [payload, sig] = raw.split('.');
  if (!payload || !sig) return false;
  try {
    const enc = new TextEncoder();
    const key = await crypto.subtle.importKey(
      'raw',
      enc.encode(getPatientSecret()),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['verify']
    );
    return await crypto.subtle.verify(
      'HMAC',
      key,
      base64UrlToUint8Array(sig) as BufferSource,
      enc.encode(payload)
    );
  } catch {
    return false;
  }
}

export async function middleware(req: NextRequest) {
  const pathname = req.nextUrl.pathname;

  if (!pathname.startsWith('/api/superagent/')) {
    let inspectTarget = pathname + req.nextUrl.search;
    try {
      inspectTarget = decodeURIComponent(inspectTarget);
    } catch {}
    const edgeGuard = inspectSuperagentRules(inspectTarget);
    if (edgeGuard.classification === 'block') {
      return NextResponse.json(
        {
          error: 'Żądanie zablokowane przez Superagent System Guard.',
          classification: edgeGuard.classification,
          violation_types: edgeGuard.violation_types,
          cwe_codes: edgeGuard.cwe_codes,
        },
        {
          status: 403,
          headers: { 'X-Superagent-Guard': 'blocked' },
        }
      );
    }
  }

  // 100% Native apps consolidated directly inside bmclinic.co-unified (zero external port dependencies!)
  const nativePublicApps: Record<string, string> = {
    '/vault': '/vault/index.html',
    '/vault/': '/vault/index.html',
    '/chronos-vault': '/vault/index.html',
    '/chronos-vault/': '/vault/index.html',
    '/admin/chronos': '/vault/index.html',
    '/lekarz/chronos': '/vault/index.html',
    '/myskincode': '/myskincode-ai/index.html',
    '/myskincode/': '/myskincode-ai/index.html',
    '/myskincode-tool': '/myskincode-ai/index.html',
    '/myskincode-tool/': '/myskincode-ai/index.html',
    '/msc': '/myskincode-ai/index.html',
    '/msc/': '/myskincode-ai/index.html',
    '/lumadepth': '/lumadepth/index.html',
    '/lumadepth/': '/lumadepth/index.html',
    '/spatial-3d': '/spatial-3d/index.html',
    '/spatial-3d/': '/spatial-3d/index.html',
    '/parallax-3d': '/parallax-3d/index.html',
    '/parallax-3d/': '/parallax-3d/index.html',
    '/cml-wilanow': '/cml-wilanow/index.html',
    '/cml-wilanow/': '/cml-wilanow/index.html',
    '/ruta': '/ruta/index.html',
    '/ruta/': '/ruta/index.html',
    '/bioelektryczna': '/bioelektryczna/index.html',
    '/bioelektryczna/': '/bioelektryczna/index.html',
    '/aether': '/aether/index.html',
    '/aether/': '/aether/index.html',
    '/holding': '/holding/index.html',
    '/holding/': '/holding/index.html',
  };
  if (nativePublicApps[pathname]) {
    return NextResponse.rewrite(new URL(nativePublicApps[pathname] + req.nextUrl.search, req.url));
  }

  // Gwarancja braku 404 dla podstron edukacyjnych Strefy Pacjenta (/mcml/*, /dla-pacjenta/*, /leczenie/*)
  if (
    pathname === '/mcml' ||
    (pathname.startsWith('/mcml/') && !/\.[a-z0-9]{2,6}$/i.test(pathname))
  ) {
    return NextResponse.rewrite(new URL('/mcml/index.html', req.url));
  }
  if (pathname.startsWith('/dla-pacjenta/') || pathname.startsWith('/leczenie/')) {
    const q = req.nextUrl.search ? req.nextUrl.search : '?strefa=pacjent';
    return NextResponse.redirect(new URL('/mcml' + pathname + q, req.url));
  }

  const isAdminPath = pathname === '/admin' || pathname.startsWith('/admin/');
  const isDoctorPath = pathname === '/lekarz' || pathname.startsWith('/lekarz/');
  const isPatientPath = pathname === '/pacjent' || pathname.startsWith('/pacjent/');

  if (isAdminPath || isDoctorPath || isPatientPath) {
    const token = await getToken({ req, secret: AUTH_SECRET });

    if (isAdminPath && token?.role !== 'ADMIN') {
      return NextResponse.redirect(new URL('/logowanie', req.url));
    }
    if (isDoctorPath && !['DOCTOR', 'ADMIN'].includes(token?.role as string)) {
      return NextResponse.redirect(new URL('/logowanie', req.url));
    }
    if (isPatientPath) {
      const patientCookieOk = token ? true : await hasValidPatientCookie(req);
      if (!patientCookieOk) {
        return NextResponse.redirect(new URL('/strefa-pacjenta', req.url));
      }
    }
  }

  const res = NextResponse.next();
  res.headers.set('X-Superagent-Guard', 'active; edge+node; native-monorepo');
  return res;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
