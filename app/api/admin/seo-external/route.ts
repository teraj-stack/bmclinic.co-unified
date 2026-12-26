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

import { fetchGoogleSearchConsole } from '@/lib/gscAnalytics';
import { getZnanyLekarzAnalyticsSummary } from '@/lib/znanyLekarzStore';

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
  const rawDays = Number(req.nextUrl.searchParams.get('days') || '28');
  const days = Number.isFinite(rawDays) && [7, 14, 28, 90].includes(rawDays) ? rawDays : 28;

  const [pageSpeed, googleSearchConsole, znanyLekarz, ...suggestLists] = await Promise.all([
    fetchPageSpeedInsights(targetUrl),
    fetchGoogleSearchConsole({ days }),
    getZnanyLekarzAnalyticsSummary(days),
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
    days,
    pageSpeed,
    googleSuggest: {
      source: 'Google Autocomplete / Suggest API (PL — live)',
      totalFetched: allSuggestions.length,
      coveredInBlogCount: coveredGoogleSuggestions,
      coveragePct: allSuggestions.length > 0 ? Math.round((coveredGoogleSuggestions / allSuggestions.length) * 100) : 0,
      groups: liveSuggestions,
    },
    googleSearchConsole,
    gsc: googleSearchConsole,
    znanyLekarz,
    diagnostics: {
      gscServiceAccountConfigured: Boolean(
        process.env.GSC_SERVICE_ACCOUNT_JSON?.trim() || process.env.GSC_ACCESS_TOKEN?.trim()
      ),
      gscSiteUrl: process.env.GSC_SITE_URL?.trim() || 'https://www.bmclinic.co/',
      emailServerConfigured: Boolean(process.env.EMAIL_SERVER?.trim()),
      cronSecretConfigured: Boolean(process.env.CRON_SECRET?.trim()),
      googleAdsConfigured: Boolean(process.env.NEXT_PUBLIC_GOOGLE_ADS_ID?.trim()),
    },
  });
}
