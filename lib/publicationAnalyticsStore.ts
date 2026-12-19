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

export interface EditorialReadabilityMetrics {
  readabilityScore: number;
  readabilityLabel: string;
  avgWordsPerSentence: number;
  complexWordPct: number;
  aeoReadinessScore: number;
  h2Count: number;
  hasBulletList: boolean;
  hasFaqOrQuestions: boolean;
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
  readability: EditorialReadabilityMetrics;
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

function countPolishSyllables(word: string): number {
  const clean = word.toLowerCase().replace(/[^a-ząćęłńóśźż]/g, '');
  if (!clean) return 0;
  const normalized = clean.replace(/i(?=[aąeęoóuy])/g, '');
  const vowels = normalized.match(/[aąeęioóuy]/g);
  return Math.max(1, vowels ? vowels.length : 1);
}

export function analyzePolishReadabilityAndAeo(input: {
  slug: string;
  title: string;
  description: string;
  targetRoute: string;
  content: string;
}): EditorialReadabilityMetrics {
  const md = String(input.content || '');
  const h2Count = (md.match(/^#{2,3}\s+/gm) || []).length;
  const hasBulletList = /^(\s*[-*+]\s+|\s*\d+\.\s+)/m.test(md);
  const hasFaqOrQuestions =
    /(?:faq|najczęstsze pytania|pytania pacjent)/i.test(md) ||
    (md.match(/^#{2,3}[^\n]*\?/gm) || []).length >= 2;

  const plain = md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/[*_`>~|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const sentences = plain
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter((s) => s.split(/\s+/).filter(Boolean).length >= 3);

  const words = plain
    .split(/\s+/)
    .map((w) => w.replace(/^[^a-zA-ZąćęłńóśźżĄĆĘŁŃÓŚŹŻ0-9]+|[^a-zA-ZąćęłńóśźżĄĆĘŁŃÓŚŹŻ0-9]+$/g, ''))
    .filter((w) => /[a-zA-ZąćęłńóśźżĄĆĘŁŃÓŚŹŻ]/.test(w));

  const wordCount = words.length;
  const sentenceCount = Math.max(1, sentences.length);
  const avgWordsPerSentence = Math.round((wordCount / sentenceCount) * 10) / 10;

  // Polski indeks mglistości FOG-PL: słowa trudne to wyrazy 4+ sylabowe
  const complexWords = words.filter((w) => countPolishSyllables(w) >= 4).length;
  const complexWordPct = wordCount > 0 ? Math.round((complexWords / wordCount) * 1000) / 10 : 0;

  const fogPl = 0.4 * (avgWordsPerSentence + complexWordPct);
  let rawReadability = 112 - fogPl * 3.2;
  if (hasBulletList) rawReadability += 4;
  if (h2Count >= 3) rawReadability += 4;
  const readabilityScore = wordCount === 0 ? 0 : Math.max(10, Math.min(100, Math.round(rawReadability)));

  const readabilityLabel =
    readabilityScore >= 75
      ? 'Bardzo przystępny (język pacjenta)'
      : readabilityScore >= 58
        ? 'Przystępny (dobry tekst medyczny)'
        : readabilityScore >= 42
          ? 'Średnio trudny (skróć zdania)'
          : 'Trudny / akademicki (wymaga uproszczenia)';

  // Struktura SEO + AEO (0–100) wg wytycznych Semrush dla Google + AI Search
  let aeo = 0;
  const titleLen = input.title.trim().length;
  if (titleLen >= 25 && titleLen <= 72) aeo += 15;
  else if (titleLen >= 12) aeo += 8;

  const descLen = input.description.trim().length;
  if (descLen >= 100 && descLen <= 175) aeo += 15;
  else if (descLen >= 50) aeo += 8;

  if (h2Count >= 4) aeo += 20;
  else if (h2Count >= 2) aeo += 12;

  if (hasBulletList) aeo += 15;
  if (hasFaqOrQuestions) aeo += 15;

  if (wordCount >= 550) aeo += 10;
  else if (wordCount >= 300) aeo += 5;

  if (input.targetRoute && input.targetRoute.startsWith('/')) aeo += 5;
  if (input.slug.length > 0 && input.slug.length <= 68) aeo += 5;

  return {
    readabilityScore,
    readabilityLabel,
    avgWordsPerSentence,
    complexWordPct,
    aeoReadinessScore: Math.min(100, aeo),
    h2Count,
    hasBulletList,
    hasFaqOrQuestions,
  };
}

function readPersistedAnalytics(): AnalyticsPersistState {
  for (const p of [REPO_ANALYTICS_PATH, TMP_ANALYTICS_PATH]) {
    try {
      if (fs.existsSync(p)) {
        const parsed = JSON.parse(fs.readFileSync(p, 'utf8')) as Partial<AnalyticsPersistState>;
        return {
          updatedAt: parsed.updatedAt || new Date().toISOString(),
          articles: { ...(parsed.articles || {}) },
          customKeywords: Array.isArray(parsed.customKeywords) ? parsed.customKeywords : [],
        };
      }
    } catch {
      // fallback
    }
  }
  return {
    updatedAt: new Date().toISOString(),
    articles: {},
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

    const titleStr = String(parsed.data.title || slug);
    const descStr = String(parsed.data.description || '');
    const targetRouteStr = String(parsed.data.targetRoute || '/rezerwacja');
    const readability = analyzePolishReadabilityAndAeo({
      slug,
      title: titleStr,
      description: descStr,
      targetRoute: targetRouteStr,
      content,
    });

    return {
      slug,
      title: titleStr,
      description: descStr,
      date: String(parsed.data.date || new Date().toISOString().slice(0, 10)),
      targetRoute: targetRouteStr,
      keywords: fmKeywords,
      content,
      wordCount: words,
      readability,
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
  const STOP_WORDS = new Set([
    'oraz', 'albo', 'jaki', 'jakie', 'kiedy', 'gdzie', 'czym', 'tego', 'ktory', 'ktore',
    'jest', 'przy', 'przez', 'przed', 'warszawa', 'warszawie', 'zabieg', 'zabiegu', 'zabiegi',
    'leczenie', 'usuwanie', 'skory', 'skóra', 'skóry', 'bólu', 'bolu', 'bez', 'jak',
  ]);
  const extractStemTokens = (phrase: string): string[] =>
    phrase
      .toLowerCase()
      .replace(/[^a-ząćęłńóśźż0-9\s]+/g, ' ')
      .split(/\s+/)
      .filter((t) => t.length >= 4 && !STOP_WORDS.has(t))
      .map((t) => (t.length >= 7 ? t.slice(0, 6) : t.slice(0, 5)));

  const enrichedKeywords = allKeywords.map((kw) => {
    const rawClean = kw.rawPhrase.replace(/\s*\(powtórzone\)/i, '').trim().toLowerCase();
    const normFirst = kw.normalizedPhrase.split(/[—/]/)[0].replace(/[„”"]/g, '').trim().toLowerCase();
    const stemTokens = extractStemTokens(rawClean);

    let matchedSlug = kw.coveredByArticleSlug || null;
    if (matchedSlug && !articles.some((a) => a.slug === matchedSlug)) {
      matchedSlug = null;
    }
    if (!matchedSlug) {
      const found = articles.find((art) => {
        const hay = `${art.title} ${art.description} ${art.keywords.join(' ')} ${art.content}`.toLowerCase();
        if (art.keywords.some((k) => k.toLowerCase() === kw.rawPhrase.toLowerCase())) return true;
        if (rawClean.length >= 4 && hay.includes(rawClean)) return true;
        if (normFirst.length >= 5 && hay.includes(normFirst)) return true;
        if (stemTokens.length >= 2) {
          const hits = stemTokens.filter((st) => hay.includes(st)).length;
          return hits >= Math.ceil(stemTokens.length * 0.72);
        }
        return false;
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

  const avgReadabilityScore =
    articles.length > 0
      ? Math.round(articles.reduce((s, a) => s + a.readability.readabilityScore, 0) / articles.length)
      : 0;
  const avgWordsPerSentence =
    articles.length > 0
      ? Math.round((articles.reduce((s, a) => s + a.readability.avgWordsPerSentence, 0) / articles.length) * 10) / 10
      : 0;
  const avgComplexWordPct =
    articles.length > 0
      ? Math.round((articles.reduce((s, a) => s + a.readability.complexWordPct, 0) / articles.length) * 10) / 10
      : 0;
  const avgAeoReadinessScore =
    articles.length > 0
      ? Math.round(articles.reduce((s, a) => s + a.readability.aeoReadinessScore, 0) / articles.length)
      : 0;
  const totalWordsAllArticles = articles.reduce((s, a) => s + a.wordCount, 0);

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
      avgReadabilityScore,
      avgWordsPerSentence,
      avgComplexWordPct,
      avgAeoReadinessScore,
      totalWordsAllArticles,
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
