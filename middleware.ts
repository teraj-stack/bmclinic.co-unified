import { NextRequest, NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';
import { inspectSuperagentRules } from '@/lib/superagentEdgeGuard';

const AUTH_SECRET = process.env.NEXTAUTH_SECRET;
const PATIENT_COOKIE_NAME = 'bm_patient_session';

const CLOUDFLARE_STUDIO_3022 =
  process.env.STUDIO_VAULT_ORIGIN ||
  'https://incorporated-attractions-describes-helicopter.trycloudflare.com';
const CLOUDFLARE_MSC_3030 =
  process.env.MYSKINCODE_ORIGIN ||
  'https://watt-apollo-micro-cheap.trycloudflare.com';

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
  const incomingHost = (req.headers.get('host') || 'localhost:3000').split(':')[0] || 'localhost';
  const isRemote =
    incomingHost.endsWith('.trycloudflare.com') ||
    incomingHost.endsWith('.vercel.app') ||
    incomingHost.endsWith('bmclinic.net') ||
    (incomingHost !== 'localhost' && incomingHost !== '127.0.0.1');

  if (!pathname.startsWith('/api/superagent/') && !pathname.startsWith('/__l5e/')) {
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

  // Native static apps consolidated directly inside bmclinic.co-unified/public (100% single-localhost & Vercel-native!)
  const nativePublicApps: Record<string, string> = {
    '/lumadepth': '/lumadepth/index.html',
    '/lumadepth/': '/lumadepth/index.html',
    '/spatial-3d': '/spatial-3d/index.html',
    '/spatial-3d/': '/spatial-3d/index.html',
    '/aether': '/aether/index.html',
    '/aether/': '/aether/index.html',
    '/holding': '/holding/index.html',
    '/holding/': '/holding/index.html',
  };
  if (nativePublicApps[pathname]) {
    return NextResponse.rewrite(new URL(nativePublicApps[pathname] + req.nextUrl.search, req.url));
  }

  // Transparent single-origin proxy on localhost:3000 for MySkinCode CDSS (:3030)
  if (
    pathname === '/myskincode-tool' ||
    pathname.startsWith('/myskincode-tool/') ||
    pathname === '/msc' ||
    pathname.startsWith('/msc/') ||
    pathname.startsWith('/__l5e/')
  ) {
    const mscOrigin = isRemote ? CLOUDFLARE_MSC_3030 : 'http://127.0.0.1:3030';
    return NextResponse.rewrite(new URL(`${mscOrigin}${pathname}${req.nextUrl.search}`));
  }

  // Transparent single-origin proxy on localhost:3000 for Chronos Vault & Taskkill Mindmap (:3022)
  const vaultExact: Record<string, string> = {
    '/vault': '/vault/index.html',
    '/vault/': '/vault/index.html',
    '/admin/chronos': '/vault/index.html',
    '/lekarz/chronos': '/vault/index.html',
    '/taskkill': '/taskkill/index.html?map=scalenie-3016',
    '/taskkill/': '/taskkill/index.html?map=scalenie-3016',
  };
  if (vaultExact[pathname]) {
    const studioOrigin = isRemote ? CLOUDFLARE_STUDIO_3022 : 'http://127.0.0.1:3022';
    const target = vaultExact[pathname];
    const sep = target.includes('?') ? (req.nextUrl.search ? '&' + req.nextUrl.search.slice(1) : '') : req.nextUrl.search;
    return NextResponse.rewrite(new URL(`${studioOrigin}${target}${sep}`));
  }

  if (
    pathname.startsWith('/vault/') ||
    pathname.startsWith('/taskkill/') ||
    pathname.startsWith('/api/tasks') ||
    pathname.startsWith('/api/mindmaps') ||
    pathname.startsWith('/api/layout') ||
    pathname.startsWith('/api/chronos')
  ) {
    const studioOrigin = isRemote ? CLOUDFLARE_STUDIO_3022 : 'http://127.0.0.1:3022';
    return NextResponse.rewrite(new URL(`${studioOrigin}${pathname}${req.nextUrl.search}`));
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
  res.headers.set('X-Superagent-Guard', 'active; edge+node; unified-localhost');
  return res;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
