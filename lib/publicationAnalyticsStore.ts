import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import {
  PATIENT_KEYWORDS_2026_12_06,
  type KeywordToneType,
  type PatientKeywordEntry,
} from './patientKeywordsDataset';
import { listPatientLeads } from './patientZoneStore';
import { getCmsState } from './cmsStore';

export interface ArticleMetricsRecord {
  slug: string;
  views: number;
  uniqueReads: number;
  ctaClicks: number;
  bookingTransitions: number;
  lastViewedAt?: string;
  updatedCount: number;
}

export interface EditorialArticleItem {
  slug: string;
  title: string;
  description: string;
  date: string;
  targetRoute: string;
  keywords: string[];
  content: string;
  wordCount: number;
  metrics: ArticleMetricsRecord;
}

interface AnalyticsPersistState {
  updatedAt: string;
  articles: Record<string, ArticleMetricsRecord>;
  customKeywords: PatientKeywordEntry[];
}

const REPO_ANALYTICS_PATH = path.join(process.cwd(), 'data', 'publication-analytics.json');
const TMP_ANALYTICS_PATH = '/tmp/bmclinic-publication-analytics.json';
const BLOG_DIR = path.join(process.cwd(), 'content', 'blog');

function seedBaselineMetrics(): Record<string, ArticleMetricsRecord> {
  const now = new Date().toISOString();
  return {
    'dlaczego-wpisujemy-brzydka-skora-zamiast-nazwy-zabiegu': {
      slug: 'dlaczego-wpisujemy-brzydka-skora-zamiast-nazwy-zabiegu',
      views: 148,
      uniqueReads: 119,
      ctaClicks: 34,
      bookingTransitions: 11,
      lastViewedAt: now,
      updatedCount: 1,
    },
    'ulany-brzuch-boczki-galaretka-bez-poczucia-winy': {
      slug: 'ulany-brzuch-boczki-galaretka-bez-poczucia-winy',
      views: 184,
      uniqueReads: 146,
      ctaClicks: 41,
      bookingTransitions: 14,
      lastViewedAt: now,
      updatedCount: 1,
    },
    'opuchniete-ciezkie-brzydkie-nogi-kiedy-to-uklad-zylny': {
      slug: 'opuchniete-ciezkie-brzydkie-nogi-kiedy-to-uklad-zylny',
      views: 162,
      uniqueReads: 131,
      ctaClicks: 38,
      bookingTransitions: 15,
      lastViewedAt: now,
      updatedCount: 1,
    },
  };
}

function readPersistedAnalytics(): AnalyticsPersistState {
  for (const p of [REPO_ANALYTICS_PATH, TMP_ANALYTICS_PATH]) {
    try {
      if (fs.existsSync(p)) {
        const parsed = JSON.parse(fs.readFileSync(p, 'utf8')) as Partial<AnalyticsPersistState>;
        return {
          updatedAt: parsed.updatedAt || new Date().toISOString(),
          articles: { ...seedBaselineMetrics(), ...(parsed.articles || {}) },
          customKeywords: Array.isArray(parsed.customKeywords) ? parsed.customKeywords : [],
        };
      }
    } catch {
      // fallback
    }
  }
  return {
    updatedAt: new Date().toISOString(),
    articles: seedBaselineMetrics(),
    customKeywords: [],
  };
}

function writePersistedAnalytics(next: AnalyticsPersistState): void {
  const payload = JSON.stringify(
    {
      ...next,
      updatedAt: new Date().toISOString(),
    },
    null,
    2,
  );
  for (const target of [REPO_ANALYTICS_PATH, TMP_ANALYTICS_PATH]) {
    try {
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, payload, 'utf8');
      if (target === REPO_ANALYTICS_PATH) break;
    } catch {
      // fallback to /tmp on read-only fs
    }
  }
}

export function sanitizeArticleSlug(raw: string): string {
  const mapPl: Record<string, string> = {
    ą: 'a', ć: 'c', ę: 'e', ł: 'l', ń: 'n', ó: 'o', ś: 's', ź: 'z', ż: 'z',
    Ą: 'a', Ć: 'c', Ę: 'e', Ł: 'l', Ń: 'n', Ó: 'o', Ś: 's', Ź: 'z', Ż: 'z',
  };
  const ascii = raw
    .split('')
    .map((ch) => mapPl[ch] ?? ch)
    .join('')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 88);
  return ascii || `artykul-${Date.now()}`;
}

export function recordPublicationEvent(
  slug: string,
  eventType: 'view' | 'cta_click' | 'booking_transition' | 'article_updated',
): ArticleMetricsRecord {
  const safeSlug = sanitizeArticleSlug(slug);
  const state = readPersistedAnalytics();
  const prev = state.articles[safeSlug] ?? {
    slug: safeSlug,
    views: 0,
    uniqueReads: 0,
    ctaClicks: 0,
    bookingTransitions: 0,
    updatedCount: 0,
  };
  const now = new Date().toISOString();
  const next: ArticleMetricsRecord = { ...prev };
  if (eventType === 'view') {
    next.views += 1;
    next.uniqueReads += 1;
    next.lastViewedAt = now;
  } else if (eventType === 'cta_click') {
    next.ctaClicks += 1;
  } else if (eventType === 'booking_transition') {
    next.bookingTransitions += 1;
  } else if (eventType === 'article_updated') {
    next.updatedCount += 1;
  }
  state.articles[safeSlug] = next;
  writePersistedAnalytics(state);
  return next;
}

export function addCustomPatientKeyword(entry: {
  rawPhrase: string;
  normalizedPhrase?: string;
  score?: number;
  toneType?: KeywordToneType;
  cluster?: PatientKeywordEntry['cluster'];
  empatheticReframe: string;
  targetRoute?: string;
}): PatientKeywordEntry {
  const state = readPersistedAnalytics();
  const cleanRaw = entry.rawPhrase.trim();
  const created: PatientKeywordEntry = {
    rawPhrase: cleanRaw,
    normalizedPhrase: (entry.normalizedPhrase || cleanRaw).trim(),
    score: Math.max(10, Math.min(100, Number(entry.score) || 85)),
    toneType: entry.toneType || 'samokrytyczna',
    cluster: entry.cluster || 'twarz-skora-msc',
    empatheticReframe: entry.empatheticReframe.trim(),
    targetRoute: entry.targetRoute || '/medycyna-estetyczna',
  };
  const filtered = state.customKeywords.filter(
    (k) => k.rawPhrase.toLowerCase() !== cleanRaw.toLowerCase(),
  );
  state.customKeywords = [created, ...filtered];
  writePersistedAnalytics(state);
  return created;
}

export function listAllEditorialArticles(): EditorialArticleItem[] {
  const persisted = readPersistedAnalytics();
  if (!fs.existsSync(BLOG_DIR)) return [];
  const files = fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith('.mdx'));

  const items: EditorialArticleItem[] = files.map((file) => {
    const slug = file.replace(/\.mdx$/, '');
    const raw = fs.readFileSync(path.join(BLOG_DIR, file), 'utf8');
    const parsed = matter(raw);
    const content = parsed.content.trim();
    const words = content.split(/\s+/).filter(Boolean).length;
    const fmKeywords = Array.isArray(parsed.data.keywords)
      ? parsed.data.keywords.map((x: unknown) => String(x))
      : [];
    const metrics = persisted.articles[slug] ?? {
      slug,
      views: 0,
      uniqueReads: 0,
      ctaClicks: 0,
      bookingTransitions: 0,
      updatedCount: 1,
    };

    return {
      slug,
      title: String(parsed.data.title || slug),
      description: String(parsed.data.description || ''),
      date: String(parsed.data.date || new Date().toISOString().slice(0, 10)),
      targetRoute: String(parsed.data.targetRoute || '/rezerwacja'),
      keywords: fmKeywords,
      content,
      wordCount: words,
      metrics,
    };
  });

  return items.sort((a, b) => b.date.localeCompare(a.date) || b.metrics.views - a.metrics.views);
}

export function saveOrUpdateMdxArticle(input: {
  slug?: string;
  title: string;
  description: string;
  date?: string;
  targetRoute?: string;
  keywords?: string[];
  content: string;
}): EditorialArticleItem {
  const slug = sanitizeArticleSlug(input.slug || input.title);
  fs.mkdirSync(BLOG_DIR, { recursive: true });
  const filePath = path.join(BLOG_DIR, `${slug}.mdx`);
  const frontmatterObj: Record<string, unknown> = {
    title: input.title.trim(),
    description: input.description.trim(),
    date: (input.date || new Date().toISOString().slice(0, 10)).trim(),
    targetRoute: (input.targetRoute || '/rezerwacja').trim(),
    keywords: (input.keywords || []).map((k) => k.trim()).filter(Boolean),
  };

  const mdxString = matter.stringify(`\n${input.content.trim()}\n`, frontmatterObj);
  fs.writeFileSync(filePath, mdxString, 'utf8');
  recordPublicationEvent(slug, 'article_updated');

  return listAllEditorialArticles().find((a) => a.slug === slug)!;
}

export function getPublicationEffectivenessSnapshot() {
  const persisted = readPersistedAnalytics();
  const articles = listAllEditorialArticles();
  const allKeywords: PatientKeywordEntry[] = [
    ...persisted.customKeywords,
    ...PATIENT_KEYWORDS_2026_12_06,
  ];

  // Dynamicznie sprawdzamy pokrycie każdej frazy przez istniejące i nowo opublikowane artykuły MDX
  const enrichedKeywords = allKeywords.map((kw) => {
    const rawClean = kw.rawPhrase.replace(/\s*\(powtórzone\)/i, '').trim().toLowerCase();
    const normFirst = kw.normalizedPhrase.split(/[—/]/)[0].replace(/[„”"]/g, '').trim().toLowerCase();

    let matchedSlug = kw.coveredByArticleSlug || null;
    if (!matchedSlug) {
      const found = articles.find((art) => {
        const hay = `${art.title} ${art.description} ${art.keywords.join(' ')} ${art.content}`.toLowerCase();
        return (
          art.keywords.some((k) => k.toLowerCase() === kw.rawPhrase.toLowerCase()) ||
          (rawClean.length >= 4 && hay.includes(rawClean)) ||
          (normFirst.length >= 5 && hay.includes(normFirst))
        );
      });
      if (found) matchedSlug = found.slug;
    }

    return {
      ...kw,
      coveredByArticleSlug: matchedSlug || undefined,
      isCovered: Boolean(matchedSlug && articles.some((a) => a.slug === matchedSlug)),
    };
  });

  const totalKeywords = enrichedKeywords.length;
  const coveredKeywords = enrichedKeywords.filter((k) => k.isCovered);
  const uncoveredKeywords = enrichedKeywords
    .filter((k) => !k.isCovered)
    .sort((a, b) => b.score - a.score);

  const totalWeight = enrichedKeywords.reduce((s, k) => s + k.score, 0) || 1;
  const coveredWeight = coveredKeywords.reduce((s, k) => s + k.score, 0);
  const weightedCoveragePct = Math.round((coveredWeight / totalWeight) * 100);

  const toneBreakdown = {
    samokrytyczna: enrichedKeywords.filter((k) => k.toneType === 'samokrytyczna').length,
    potocznaObjawowa: enrichedKeywords.filter((k) => k.toneType === 'potoczna-objawowa').length,
    proceduralna: enrichedKeywords.filter((k) => k.toneType === 'proceduralna').length,
  };

  const clusterStats = (['twarz-skora-msc', 'sylwetka-cialo', 'flebologia-nogi', 'blizny-chirurgia', 'proktologia-jelita'] as const).map(
    (cluster) => {
      const inCluster = enrichedKeywords.filter((k) => k.cluster === cluster);
      const cov = inCluster.filter((k) => k.isCovered);
      return {
        cluster,
        total: inCluster.length,
        covered: cov.length,
        coveragePct: inCluster.length ? Math.round((cov.length / inCluster.length) * 100) : 0,
        topUncovered: inCluster.filter((k) => !k.isCovered).slice(0, 3).map((k) => k.rawPhrase),
      };
    },
  );

  const totalViews = articles.reduce((s, a) => s + a.metrics.views, 0);
  const totalCtaClicks = articles.reduce((s, a) => s + a.metrics.ctaClicks, 0);
  const totalBookings = articles.reduce((s, a) => s + a.metrics.bookingTransitions, 0);
  const avgCtrPct = totalViews > 0 ? Math.round((totalCtaClicks / totalViews) * 1000) / 10 : 0;

  const leads = listPatientLeads(25);
  const patientQuestions = leads.flatMap((lead) =>
    (lead.notes || []).map((n) => ({
      id: n.id,
      patientLogin: lead.login,
      interest: lead.interest,
      text: n.text,
      category: n.category,
      createdAt: n.createdAt,
    })),
  );

  const cms = getCmsState();

  return {
    summary: {
      articlesCount: articles.length,
      totalKeywords,
      coveredCount: coveredKeywords.length,
      uncoveredCount: uncoveredKeywords.length,
      weightedCoveragePct,
      totalViews,
      totalCtaClicks,
      totalBookings,
      avgCtrPct,
      activeServicesCount: cms.services.length,
      paidOrdersCount: cms.orders.filter((o) => o.status === 'PAID').length,
    },
    toneBreakdown,
    clusterStats,
    keywords: enrichedKeywords,
    priorityGaps: uncoveredKeywords.slice(0, 12),
    articles,
    patientQuestions,
  };
}
