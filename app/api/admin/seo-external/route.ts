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

async function fetchSemrushDomainRanks() {
  const key = process.env.SEMRUSH_API_KEY;
  if (!key) {
    return {
      connected: false,
      reason: 'Brak klucza SEMRUSH_API_KEY w zmiennych środowiskowych Vercel (nie podajemy danych z powietrza).',
    };
  }
  try {
    const url = `https://api.semrush.com/?type=domain_ranks&key=${encodeURIComponent(key)}&export_columns=Db,Dn,Rk,Or,Ot,Oc,Ad,At,Ac&domain=bmclinic.co&database=pl`;
    const res = await fetch(url, { signal: AbortSignal.timeout(8000), cache: 'no-store' });
    const text = (await res.text()).trim();
    if (!res.ok || text.startsWith('ERROR')) {
      return { connected: false, reason: text || `Semrush HTTP ${res.status}` };
    }
    const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
    if (lines.length < 2) {
      return { connected: true, domain: 'bmclinic.co', database: 'pl', organicKeywords: 0, organicTraffic: 0, rank: null };
    }
    const headers = lines[0].split(';');
    const values = lines[1].split(';');
    const row: Record<string, string> = {};
    headers.forEach((h, i) => { row[h] = values[i] || ''; });
    return {
      connected: true,
      source: 'Semrush API (live, database=pl)',
      domain: row['Domain'] || 'bmclinic.co',
      rank: Number(row['Rank'] || 0) || null,
      organicKeywords: Number(row['Organic Keywords'] || 0),
      organicTraffic: Number(row['Organic Traffic'] || 0),
      organicCostUsd: Number(row['Organic Cost'] || 0),
    };
  } catch (err) {
    return { connected: false, reason: err instanceof Error ? err.message : 'Błąd połączenia z Semrush API' };
  }
}

export async function GET(req: NextRequest) {
  const denied = await denyUnauthorized(['ADMIN', 'DOCTOR']);
  if (denied) return denied;

  const rawPath = req.nextUrl.searchParams.get('path') || '/blog';
  const safePath = rawPath.startsWith('/') ? rawPath : '/blog';
  const targetUrl = `https://www.bmclinic.co${safePath}`;

  const [pageSpeed, semrush, ...suggestLists] = await Promise.all([
    fetchPageSpeedInsights(targetUrl),
    fetchSemrushDomainRanks(),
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

  const gscConnected = Boolean(process.env.GSC_SERVICE_ACCOUNT_JSON || process.env.GSC_ACCESS_TOKEN);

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
    semrush,
    googleSearchConsole: {
      connected: gscConnected,
      reason: gscConnected
        ? 'Skonfigurowano poświadczenia GSC.'
        : 'Brak klucza GSC_SERVICE_ACCOUNT_JSON — podłącz konto Google Search Console dla bmclinic.co, aby pobierać realne wyświetlenia, kliknięcia i pozycje z Google.',
    },
  });
}
