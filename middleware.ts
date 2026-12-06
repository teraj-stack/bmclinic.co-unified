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


function resolveStudioRedirect(req: NextRequest, pathname: string): string | null {
  const exactMap: Record<string, string> = {
    '/design-studio': '/design-studio',
    '/desingstudio': '/design-studio',
    '/aether': '/aether/',
    '/spatial-3d': '/spatial-3d/',
    '/parallax-3d': '/parallax-3d/',
    '/cml-wilanow': '/cml-wilanow/',
    '/ruta': '/ruta/',
    '/taskkill': '/taskkill/?map=scalenie-3016',
    '/vault': '/vault/',
    '/admin/chronos': '/vault/',
    '/lekarz/chronos': '/vault/',
    '/holding': '/holding',
    '/lumadepth': '/lumadepth',
    '/estetyka/aplikacja-bioelektryczna.html': '/bioelektryczna/index.html',
    '/bioelektryczna': '/bioelektryczna/index.html',
  };
  let targetPath = exactMap[pathname];
  if (!targetPath) {
    const prefixes = ['/aether/', '/spatial-3d/', '/parallax-3d/', '/cml-wilanow/', '/ruta/', '/taskkill/', '/vault/', '/holding/', '/lumadepth/'];
    const matched = prefixes.find((p) => pathname.startsWith(p));
    if (matched) targetPath = pathname + req.nextUrl.search;
  }
  if (!targetPath) return null;

  const incomingHostHeader = req.headers.get('host') || 'localhost:3000';
  const hostname = incomingHostHeader.split(':')[0] || 'localhost';
  const configuredStudio = process.env.NEXT_PUBLIC_STUDIO_URL;
  const studioOrigin =
    configuredStudio && hostname === 'localhost'
      ? configuredStudio.replace(/\/+$/, '')
      : `http://${hostname}:3022`;
  return `${studioOrigin}${targetPath}`;
}

export async function middleware(req: NextRequest) {
  const pathname = req.nextUrl.pathname;

  // Global Superagent Edge inspection on URL/query (skip Superagent's own test endpoint)
  if (!pathname.startsWith('/api/superagent/')) {
    let inspectTarget = pathname + req.nextUrl.search;
    try {
      inspectTarget = decodeURIComponent(inspectTarget);
    } catch {
      // Keep raw string if malformed
    }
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

  const studioRedirectUrl = resolveStudioRedirect(req, pathname);
  if (studioRedirectUrl) {
    return NextResponse.redirect(studioRedirectUrl, 307);
  }

  const isAdminPath = pathname === '/admin' || pathname.startsWith('/admin/');
  const isDoctorPath = pathname === '/lekarz' || pathname.startsWith('/lekarz/');
  const isPatientPath = pathname === '/pacjent' || pathname.startsWith('/pacjent/');

  if (isAdminPath || isDoctorPath || isPatientPath) {
    const token = await getToken({ req, secret: AUTH_SECRET });

    if (isAdminPath && token?.role !== 'ADMIN') {
      return NextResponse.redirect(new URL('/logowanie', req.url));
    }
    if (
      isDoctorPath &&
      !['DOCTOR', 'ADMIN'].includes(token?.role as string)
    ) {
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
  if (process.env.NODE_ENV !== "production" && req.cookies.get("bm_cache_v6")?.value !== "1") {
    res.headers.set("Clear-Site-Data", "\"cache\"");
    res.cookies.set("bm_cache_v6", "1", { path: "/", maxAge: 86400 });
  }
  res.headers.set('X-Superagent-Guard', 'active; edge+node');
  return res;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
