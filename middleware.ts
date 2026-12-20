import { NextRequest, NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';
import { inspectSuperagentRules } from '@/lib/superagentEdgeGuard';

const AUTH_SECRET = process.env.NEXTAUTH_SECRET;
const PATIENT_COOKIE_NAME = 'bm_patient_session';

function getPatientSecret(): string | null {
  const configured = process.env.NEXTAUTH_SECRET || process.env.PATIENT_SESSION_SECRET;
  if (configured) return configured;
  if (process.env.NODE_ENV === 'production') return null;
  return 'bm-clinic-local-patient-session-secret';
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
  const secret = getPatientSecret();
  if (!secret) return false;
  try {
    const enc = new TextEncoder();
    const key = await crypto.subtle.importKey(
      'raw',
      enc.encode(secret),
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


const CANONICAL_ORIGIN = 'https://www.bmclinic.co';

const THEMED_DOMAIN_REDIRECTS: Record<string, string> = {
  // 1. Marka BM Clinic / BM Beauty -> Strona główna
  'bmbeauty.com.pl': '/',
  'bmbeauty.info': '/',
  'bmc.lv': '/',
  'bmclinic.eu': '/',
  'bmclinic.net': '/',
  'bmclinics.com.pl': '/',
  'bmclinics.eu': '/',
  'bmclinics.pl': '/',
  // 2. Proktologia / MCML -> Landing Proktologia
  'prokto.pl': '/lp/proktologia',
  'mcml.pl': '/lp/proktologia',
  'mcml.com.pl': '/lp/proktologia',
  // 3. Flebologia / Veno -> Landing Flebologia
  'flebolog.biz.pl': '/lp/flebologia',
  'flebolog.de': '/lp/flebologia',
  'flebolog.net.pl': '/lp/flebologia',
  'veno.biz.pl': '/lp/flebologia',
  'veno.com.pl': '/lp/flebologia',
  'veno.net.pl': '/lp/flebologia',
  // 4. Medycyna Estetyczna / Skin / GlamClinic -> Landing Medycyna Estetyczna
  'glamclinic.com.pl': '/lp/medycyna-estetyczna',
  'glamclinic.net': '/lp/medycyna-estetyczna',
  'glamclinic.pl': '/lp/medycyna-estetyczna',
  'skinbeauty.pl': '/lp/medycyna-estetyczna',
  'skincare.edu.pl': '/lp/medycyna-estetyczna',
  'skincare.info.pl': '/lp/medycyna-estetyczna',
  'skincare.org.pl': '/lp/medycyna-estetyczna',
  'skinclinic.biz': '/lp/medycyna-estetyczna',
  'skinclinic.net.pl': '/lp/medycyna-estetyczna',
};

function resolveThemedDomainRedirect(req: NextRequest): NextResponse | null {
  const rawHost = (req.headers.get('host') || req.nextUrl.hostname || '').split(':')[0].toLowerCase().replace(/^www\./, '');
  const targetPath = THEMED_DOMAIN_REDIRECTS[rawHost];
  if (!targetPath) return null;
  const search = req.nextUrl.search || '';
  return NextResponse.redirect(new URL(targetPath + search, CANONICAL_ORIGIN), 308);
}

function isLocalAdminDevRequest(req: NextRequest): boolean {
  if (process.env.NODE_ENV !== 'development' || Boolean(process.env.VERCEL)) {
    return false;
  }
  if (process.env.LOCAL_ADMIN_DEV_MODE !== '1') {
    return false;
  }
  const host = (req.headers.get('host') || req.nextUrl.hostname || '').split(':')[0].toLowerCase();
  return host === 'localhost' || host === '127.0.0.1';
}

export async function middleware(req: NextRequest) {
  const themedRedirect = resolveThemedDomainRedirect(req);
  if (themedRedirect) return themedRedirect;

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

  const isAdminPath = pathname === '/admin' || pathname.startsWith('/admin/');
  const isDoctorPath = pathname === '/lekarz' || pathname.startsWith('/lekarz/');
  const isPatientPath = pathname === '/pacjent' || pathname.startsWith('/pacjent/');

  if (isAdminPath || isDoctorPath || isPatientPath) {
    const localAdminDev = isLocalAdminDevRequest(req);
    const token = localAdminDev ? null : await getToken({ req, secret: AUTH_SECRET });

    if (isAdminPath && !localAdminDev && token?.role !== 'ADMIN') {
      return NextResponse.redirect(new URL('/logowanie', req.url));
    }
    if (isDoctorPath && !localAdminDev && !['DOCTOR', 'ADMIN'].includes(token?.role as string)) {
      return NextResponse.redirect(new URL('/logowanie', req.url));
    }
    if (isPatientPath) {
      const patientCookieOk = token || localAdminDev ? true : await hasValidPatientCookie(req);
      if (!patientCookieOk) {
        return NextResponse.redirect(new URL('/strefa-pacjenta', req.url));
      }
    }
  }

  // 100% Native apps consolidated directly inside bmclinic.co-unified (zero external port dependencies!)
  // Uwaga bezpieczeństwa: sprawdzenie ról dla /admin/* i /lekarz/* wykonuje się POWYŻEJ, przed przepisaniem ścieżek.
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
    '/parallax-okno': '/parallax-okno/index.html',
    '/parallax-okno/': '/parallax-okno/index.html',
    '/cml-wilanow': '/cml-wilanow/index.html',
    '/cml-wilanow/': '/cml-wilanow/index.html',
    '/ruta': '/ruta/index.html',
    '/ruta/': '/ruta/index.html',
    '/aether': '/aether/index.html',
    '/aether/': '/aether/index.html',
  };
  if (pathname === '/bioelektryczna' || pathname === '/bioelektryczna/') {
    return NextResponse.rewrite(new URL('/bioelektryczna/index.html' + req.nextUrl.search, req.url));
  }
  if (pathname === '/sentinel-shield' || pathname === '/sentinel-shield/') {
    return NextResponse.rewrite(new URL('/sentinel-shield/index.html' + req.nextUrl.search, req.url));
  }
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

  const res = NextResponse.next();
  res.headers.set('X-Superagent-Guard', 'active; edge+node; native-monorepo');
  return res;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
