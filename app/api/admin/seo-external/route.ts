import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { denyUnauthorized } from '@/lib/authGuard';
import { getPublicationEffectivenessSnapshot } from '@/lib/publicationAnalyticsStore';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 45;

const SEED_QUERIES = [
  'hemoroidy leczenie',
  'żylaki nóg obrzęk',
  'przetoka okołoodbytnicza',
  'laser frakcyjny skóra',
  'obrzęk łydek wieczorem',
];

function b64url(input: Buffer | string): string {
  return Buffer.from(input)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

async function getGscAccessTokenFromServiceAccount(rawJson: string): Promise<{ token?: string; isAuthorizedUser?: boolean; error?: string }> {
  try {
    const parsed = JSON.parse(rawJson) as {
      type?: string;
      client_id?: string;
      client_secret?: string;
      refresh_token?: string;
      client_email?: string;
      private_key?: string;
      token_uri?: string;
    };

    // Support Google OAuth authorized_user credentials (refresh_token flow for Google Workspace owner accounts)
    if (parsed.type === 'authorized_user' || (parsed.client_id && parsed.client_secret && parsed.refresh_token)) {
      const res = await fetch(parsed.token_uri || 'https://oauth2.googleapis.com/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          grant_type: 'refresh_token',
          client_id: parsed.client_id || '',
          client_secret: parsed.client_secret || '',
          refresh_token: parsed.refresh_token || '',
        }),
        signal: AbortSignal.timeout(8000),
        cache: 'no-store',
      });
      const data = (await res.json()) as { access_token?: string; error_description?: string; error?: string };
      if (!res.ok || !data.access_token) {
        return { error: data.error_description || data.error || `Google OAuth Refresh HTTP ${res.status}` };
      }
      return { token: data.access_token, isAuthorizedUser: true };
    }

    if (!parsed.client_email || !parsed.private_key) {
      return { error: 'Nieprawidłowy JSON poświadczeń Google (brak refresh_token lub client_email/private_key).' };
    }
    const now = Math.floor(Date.now() / 1000);
    const header = b64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
    const payload = b64url(
      JSON.stringify({
        iss: parsed.client_email,
        scope: 'https://www.googleapis.com/auth/webmasters.readonly',
        aud: parsed.token_uri || 'https://oauth2.googleapis.com/token',
        iat: now,
        exp: now + 3600,
      }),
    );
    const signingInput = `${header}.${payload}`;
    const signature = crypto.sign('RSA-SHA256', Buffer.from(signingInput), parsed.private_key);
    const assertion = `${signingInput}.${b64url(signature)}`;

    const res = await fetch(parsed.token_uri || 'https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
        assertion,
      }),
      signal: AbortSignal.timeout(8000),
      cache: 'no-store',
    });
    const data = (await res.json()) as { access_token?: string; error_description?: string; error?: string };
    if (!res.ok || !data.access_token) {
      return { error: data.error_description || data.error || `Google OAuth HTTP ${res.status}` };
    }
    return { token: data.access_token };
  } catch (err) {
    return { error: err instanceof Error ? err.message : 'Błąd autoryzacji konta serwisowego Google.' };
  }
}

async function fetchGoogleSearchConsole() {
  const saJson = process.env.GSC_SERVICE_ACCOUNT_JSON?.trim();
  const staticToken = process.env.GSC_ACCESS_TOKEN?.trim();
  if (!saJson && !staticToken) {
    return {
      connected: false,
      reason: 'Dodaj zmienną GSC_SERVICE_ACCOUNT_JSON w Vercel i przypisz client_email w Google Search Console dla bmclinic.co.',
    };
  }

  let accessToken = staticToken;
  let useQuotaHeader = false;
  if (!accessToken && saJson) {
    const auth = await getGscAccessTokenFromServiceAccount(saJson);
    if (!auth.token) {
      return { connected: false, reason: auth.error || 'Nie udało się uzyskać tokenu OAuth2 Google.' };
    }
    accessToken = auth.token;
    useQuotaHeader = Boolean(auth.isAuthorizedUser);
  }

  const endDate = new Date(); // dataState: 'all' zwraca też najświeższe niepełne dni z GSC
  const startDate = new Date(endDate.getTime() - 86400000 * 28);
  const fmt = (d: Date) => d.toISOString().slice(0, 10);

  const configuredSite = process.env.GSC_SITE_URL?.trim();
  const candidateSites = configuredSite
    ? [configuredSite]
    : ['sc-domain:bmclinic.co', 'https://www.bmclinic.co/', 'https://bmclinic.co/'];

  type GscRow = { keys?: string[]; clicks?: number; impressions?: number; ctr?: number; position?: number };
  const quotaProject = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || process.env.FIREBASE_PROJECT_ID || '';
  const authHeaders: Record<string, string> = {
    Authorization: `Bearer ${accessToken}`,
    'Content-Type': 'application/json',
    ...(useQuotaHeader && quotaProject ? { 'X-Goog-User-Project': quotaProject } : {}),
  };

  async function queryDim(endpoint: string, dim: string, rowLimit: number): Promise<GscRow[]> {
    const r = await fetch(endpoint, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({
        startDate: fmt(startDate),
        endDate: fmt(endDate),
        dimensions: [dim],
        rowLimit,
        dataState: 'all',
      }),
      signal: AbortSignal.timeout(10000),
      cache: 'no-store',
    });
    if (!r.ok) return [];
    const j = (await r.json()) as { rows?: GscRow[] };
    return j.rows || [];
  }

  let lastErr = 'Brak dostępu do usługi bmclinic.co w Google Search Console.';
  for (const siteUrl of candidateSites) {
    try {
      const endpoint = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(siteUrl)}/searchAnalytics/query`;
      const probe = await fetch(endpoint, {
        method: 'POST',
        headers: authHeaders,
        body: JSON.stringify({
          startDate: fmt(startDate),
          endDate: fmt(endDate),
          dimensions: ['query'],
          rowLimit: 15,
          dataState: 'all',
        }),
        signal: AbortSignal.timeout(10000),
        cache: 'no-store',
      });

      if (!probe.ok) {
        const errText = await probe.text().catch(() => '');
        lastErr = `GSC (${siteUrl}) HTTP ${probe.status}: ${errText.slice(0, 140)}`;
        continue;
      }

      const qJson = (await probe.json()) as { rows?: GscRow[] };
      const queryRows = qJson.rows || [];

      const [dateRows, pageRows, deviceRows, countryRows] = await Promise.all([
        queryDim(endpoint, 'date', 31),
        queryDim(endpoint, 'page', 12),
        queryDim(endpoint, 'device', 5),
        queryDim(endpoint, 'country', 8),
      ]);

      const aggSource = dateRows.length > 0 ? dateRows : queryRows;
      const totalClicks = Math.round(aggSource.reduce((sum, r) => sum + (r.clicks || 0), 0));
      const totalImpressions = Math.round(aggSource.reduce((sum, r) => sum + (r.impressions || 0), 0));
      const avgCtrPct = totalImpressions > 0 ? Number(((totalClicks / totalImpressions) * 100).toFixed(2)) : 0;
      const avgPosition =
        aggSource.length > 0
          ? Number((aggSource.reduce((sum, r) => sum + (r.position || 0), 0) / aggSource.length).toFixed(1))
          : null;

      return {
        connected: true,
        source: `Google Search Console API (live · 28 dni · ${siteUrl})`,
        siteUrl,
        dateRange: `${fmt(startDate)} – ${fmt(endDate)}`,
        totalClicks,
        totalImpressions,
        avgCtrPct,
        avgPosition,
        dailyTrend: dateRows.map((r) => ({
          date: r.keys?.[0] || '',
          clicks: Math.round(r.clicks || 0),
          impressions: Math.round(r.impressions || 0),
          ctrPct: Number(((r.ctr || 0) * 100).toFixed(2)),
          position: Number((r.position || 0).toFixed(1)),
        })),
        topQueries: queryRows.slice(0, 15).map((r) => ({
          query: r.keys?.[0] || '',
          clicks: Math.round(r.clicks || 0),
          impressions: Math.round(r.impressions || 0),
          ctrPct: Number(((r.ctr || 0) * 100).toFixed(1)),
          position: Number((r.position || 0).toFixed(1)),
        })),
        topPages: pageRows.slice(0, 10).map((r) => ({
          page: (r.keys?.[0] || '').replace(/^https?:\/\/(www\.)?bmclinic\.co/, '') || '/',
          clicks: Math.round(r.clicks || 0),
          impressions: Math.round(r.impressions || 0),
          ctrPct: Number(((r.ctr || 0) * 100).toFixed(1)),
          position: Number((r.position || 0).toFixed(1)),
        })),
        devices: deviceRows.map((r) => ({
          device: r.keys?.[0] || 'OTHER',
          clicks: Math.round(r.clicks || 0),
          impressions: Math.round(r.impressions || 0),
          ctrPct: Number(((r.ctr || 0) * 100).toFixed(1)),
          position: Number((r.position || 0).toFixed(1)),
        })),
        countries: countryRows.slice(0, 6).map((r) => ({
          country: (r.keys?.[0] || '').toUpperCase(),
          clicks: Math.round(r.clicks || 0),
          impressions: Math.round(r.impressions || 0),
          ctrPct: Number(((r.ctr || 0) * 100).toFixed(1)),
        })),
      };
    } catch (err) {
      lastErr = err instanceof Error ? err.message : 'Błąd zapytania GSC';
    }
  }

  return { connected: false, reason: lastErr };
}

async function fetchGoogleSuggest(query: string): Promise<string[]> {
  try {
    const url = `https://suggestqueries.google.com/complete/search?client=firefox&hl=pl&gl=pl&q=${encodeURIComponent(query)}`;
    const res = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (BMClinic-SEO-Audit)' },
      signal: AbortSignal.timeout(5000),
      cache: 'no-store',
    });
    if (!res.ok) return [];
    const data = (await res.json()) as unknown[];
    return Array.isArray(data[1]) ? data[1].map(String).slice(0, 8) : [];
  } catch {
    return [];
  }
}

async function fetchPageSpeedInsights(targetUrl: string) {
  const apiKey = process.env.GOOGLE_PAGESPEED_API_KEY || process.env.GOOGLE_API_KEY || '';
  const keyParam = apiKey ? `&key=${encodeURIComponent(apiKey)}` : '';
  const endpoint = `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(targetUrl)}&strategy=mobile&category=seo&category=performance&category=accessibility&category=best-practices${keyParam}`;
  try {
    const res = await fetch(endpoint, { signal: AbortSignal.timeout(25000), cache: 'no-store' });
    if (!res.ok) {
      return { ok: false, error: `Google PageSpeed zwrócił HTTP ${res.status}`, targetUrl };
    }
    const json = (await res.json()) as {
      lighthouseResult?: {
        fetchTime?: string;
        categories?: Record<string, { score?: number | null }>;
        audits?: Record<string, { displayValue?: string; numericValue?: number; score?: number | null; title?: string }>;
      };
    };
    const cats = json.lighthouseResult?.categories || {};
    const audits = json.lighthouseResult?.audits || {};
    const pct = (key: string) =>
      typeof cats[key]?.score === 'number' ? Math.round((cats[key].score as number) * 100) : null;

    const failedSeoAudits = Object.entries(audits)
      .filter(([id, a]) =>
        ['meta-description', 'document-title', 'crawlable-anchors', 'is-crawlable', 'robots-txt', 'canonical', 'hreflang', 'structured-data', 'image-alt', 'link-text'].includes(id) &&
        typeof a.score === 'number' &&
        a.score < 1,
      )
      .map(([, a]) => a.title || 'Audyt SEO');

    return {
      ok: true,
      source: 'Google PageSpeed Insights API v5 (Lighthouse Mobile — dane zewnętrzne live)',
      targetUrl,
      fetchedAt: json.lighthouseResult?.fetchTime || new Date().toISOString(),
      scores: {
        seo: pct('seo'),
        performance: pct('performance'),
        accessibility: pct('accessibility'),
        bestPractices: pct('best-practices'),
      },
      cwv: {
        lcp: audits['largest-contentful-paint']?.displayValue || null,
        cls: audits['cumulative-layout-shift']?.displayValue || null,
        fcp: audits['first-contentful-paint']?.displayValue || null,
        tbt: audits['total-blocking-time']?.displayValue || null,
      },
      failedSeoAudits,
    };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Timeout Google PageSpeed Insights',
      targetUrl,
    };
  }
}

export async function GET(req: NextRequest) {
  const denied = await denyUnauthorized(['ADMIN', 'DOCTOR']);
  if (denied) return denied;

  const rawPath = req.nextUrl.searchParams.get('path') || '/blog';
  const safePath = rawPath.startsWith('/') ? rawPath : '/blog';
  const targetUrl = `https://www.bmclinic.co${safePath}`;

  const [pageSpeed, googleSearchConsole, ...suggestLists] = await Promise.all([
    fetchPageSpeedInsights(targetUrl),
    fetchGoogleSearchConsole(),
    ...SEED_QUERIES.map((q) => fetchGoogleSuggest(q)),
  ]);

  const snapshot = getPublicationEffectivenessSnapshot();
  const corpus = snapshot.articles
    .map((a) => `${a.title} ${a.description} ${a.content} ${a.keywords.join(' ')}`.toLowerCase())
    .join('\n');

  const liveSuggestions = SEED_QUERIES.map((seed, idx) => {
    const items = suggestLists[idx] || [];
    return {
      seed,
      suggestions: items.map((phrase) => {
        const tokens = phrase.toLowerCase().split(/\s+/).filter((t) => t.length >= 4);
        const hits = tokens.filter((t) => corpus.includes(t)).length;
        const covered = tokens.length > 0 && hits >= Math.max(1, Math.ceil(tokens.length * 0.6));
        return { phrase, covered };
      }),
    };
  });

  const allSuggestions = liveSuggestions.flatMap((g) => g.suggestions);
  const coveredGoogleSuggestions = allSuggestions.filter((s) => s.covered).length;

  return NextResponse.json({
    ok: true,
    checkedAt: new Date().toISOString(),
    pageSpeed,
    googleSuggest: {
      source: 'Google Autocomplete / Suggest API (PL — live)',
      totalFetched: allSuggestions.length,
      coveredInBlogCount: coveredGoogleSuggestions,
      coveragePct: allSuggestions.length > 0 ? Math.round((coveredGoogleSuggestions / allSuggestions.length) * 100) : 0,
      groups: liveSuggestions,
    },
    googleSearchConsole,
  });
}
