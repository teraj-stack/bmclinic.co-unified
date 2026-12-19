'use client';

import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import type { EditorialArticleItem } from '@/lib/publicationAnalyticsStore';
import type { KeywordToneType, PatientKeywordEntry } from '@/lib/patientKeywordsDataset';

const SeoGalaxyWebGL3D = dynamic(
  () => import('@/components/admin/SeoGalaxyWebGL3D'),
  {
    ssr: false,
    loading: () => (
      <div className="gsc-neon-card flex h-[420px] items-center justify-center rounded-3xl text-xs font-mono text-cyan-200/80">
        Inicjalizacja Galaktyki 53 Fraz SEO/AEO 3D WebGL2...
      </div>
    ),
  }
);

type EnrichedKeyword = PatientKeywordEntry & { isCovered: boolean };

interface SnapshotData {
  summary: {
    articlesCount: number;
    totalKeywords: number;
    coveredCount: number;
    uncoveredCount: number;
    weightedCoveragePct: number;
    avgReadabilityScore: number;
    avgWordsPerSentence: number;
    avgComplexWordPct: number;
    avgAeoReadinessScore: number;
    totalWordsAllArticles: number;
    totalViews: number;
    totalCtaClicks: number;
    totalBookings: number;
    avgCtrPct: number;
    activeServicesCount: number;
    paidOrdersCount: number;
  };
  toneBreakdown: {
    samokrytyczna: number;
    potocznaObjawowa: number;
    proceduralna: number;
  };
  clusterStats: Array<{
    cluster: PatientKeywordEntry['cluster'];
    total: number;
    covered: number;
    coveragePct: number;
    topUncovered: string[];
  }>;
  keywords: EnrichedKeyword[];
  priorityGaps: EnrichedKeyword[];
  articles: EditorialArticleItem[];
  patientQuestions: Array<{
    id: string;
    patientLogin: string;
    interest: string;
    text: string;
    category: string;
    createdAt: string;
  }>;
}

interface EngineInfo {
  geminiConfigured: boolean;
  ollamaAvailable: boolean;
  ollamaModels: string[];
  notebookWorkspaceBridge: boolean;
}

const CLUSTER_LABELS: Record<PatientKeywordEntry['cluster'], string> = {
  'twarz-skora-msc': 'Twarz & Skóra (MySkinCode)',
  'sylwetka-cialo': 'Sylwetka & Ciało (RenaSculpt)',
  'flebologia-nogi': 'Flebologia & Nogi (Doppler)',
  'blizny-chirurgia': 'Blizny & Chirurgia',
  'proktologia-jelita': 'Proktologia & Mikrobiom Jelitowy',
};

const TARGET_ROUTES = [
  { value: '/diagnostyka-skory-warszawa', label: 'Diagnostyka skóry / MySkinCode (/diagnostyka-skory-warszawa)' },
  { value: '/medycyna-estetyczna', label: 'Medycyna estetyczna (/medycyna-estetyczna)' },
  { value: '/renasculpt', label: 'Modelowanie sylwetki RenaSculpt (/renasculpt)' },
  { value: '/uslugi/zylaki-naczynka', label: 'Flebologia — żylaki i naczynka (/uslugi/zylaki-naczynka)' },
  { value: '/uslugi/chirurgia-ogolna', label: 'Chirurgia ogólna i blizny (/uslugi/chirurgia-ogolna)' },
  { value: '/uslugi/proktologia', label: 'Proktologia laserowa (/uslugi/proktologia)' },
  { value: '/rezerwacja', label: 'Bezpośrednia rezerwacja wizyty (/rezerwacja)' },
];

export function AdminEffectivenessAndArticlesClient({
  initialSnapshot,
  initialEngines,
}: {
  initialSnapshot: SnapshotData;
  initialEngines: EngineInfo;
}) {
  const [snapshot, setSnapshot] = useState<SnapshotData>(initialSnapshot);
  const [engines] = useState<EngineInfo>(initialEngines);

  // Filtry bazy fraz
  const [kwSearch, setKwSearch] = useState('');
  const [clusterFilter, setClusterFilter] = useState<string>('all');
  const [onlyUncovered, setOnlyUncovered] = useState<boolean>(false);

  // Wybrane frazy do rozmowy i artykułu
  const [selectedPhrases, setSelectedPhrases] = useState<string[]>(() =>
    initialSnapshot.priorityGaps.slice(0, 3).map((g) => g.rawPhrase),
  );

  // Konwersacyjny czat Lekarz <-> AI
  const [engineChoice, setEngineChoice] = useState<'auto' | 'gemini' | 'ollama'>('auto');
  const [workspaceNotes, setWorkspaceNotes] = useState('');
  const [showWorkspaceBridge, setShowWorkspaceBridge] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatBusy, setChatBusy] = useState(false);
  const [publishBusy, setPublishBusy] = useState(false);
  const [lastPublishedUrl, setLastPublishedUrl] = useState<string | null>(null);
  const [optimizingSlug, setOptimizingSlug] = useState<string | null>(null);
  const [externalBusy, setExternalBusy] = useState(false);
  const [externalAuditPath, setExternalAuditPath] = useState<string>('/blog');
  const [externalSeoData, setExternalSeoData] = useState<{
    checkedAt: string;
    pageSpeed: {
      ok: boolean;
      source?: string;
      targetUrl: string;
      error?: string;
      scores?: { seo: number | null; performance: number | null; accessibility: number | null; bestPractices: number | null };
      cwv?: { lcp: string | null; cls: string | null; fcp: string | null; tbt: string | null };
      failedSeoAudits?: string[];
    };
    googleSuggest: {
      source: string;
      totalFetched: number;
      coveredInBlogCount: number;
      coveragePct: number;
      groups: Array<{ seed: string; suggestions: Array<{ phrase: string; covered: boolean }> }>;
    };
    googleSearchConsole: {
      connected: boolean;
      reason?: string;
      source?: string;
      dateRange?: string;
      totalClicks?: number;
      totalImpressions?: number;
      avgCtrPct?: number;
      avgPosition?: number | null;
      topQueries?: Array<{ query: string; clicks: number; impressions: number; ctrPct: number; position: number }>;
    };
  } | null>(null);

  const runExternalSeoAudit = async () => {
    setExternalBusy(true);
    setStatusBanner(null);
    try {
      const res = await fetch(`/api/admin/seo-external?path=${encodeURIComponent(externalAuditPath)}`);
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || 'Błąd pobierania danych zewnętrznych Google.');
      setExternalSeoData(data);
    } catch (err) {
      setStatusBanner({ tone: 'err', text: (err as Error).message || 'Nie udało się pobrać danych zewnętrznych.' });
    } finally {
      setExternalBusy(false);
    }
  };

  const handleOptimizeArticleWithGemini = async (art: EditorialArticleItem) => {
    setOptimizingSlug(art.slug);
    setStatusBanner(null);
    try {
      const res = await fetch('/api/admin/articles-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'optimize_article', slug: art.slug, autoSave: false }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || 'Błąd optymalizacji Gemini Flash.');
      setDraftSlug(data.draft.slug);
      setDraftTitle(data.draft.title);
      setDraftDescription(data.draft.description);
      setDraftTargetRoute(data.draft.targetRoute);
      setDraftKeywordsText((data.draft.keywords || []).join(', '));
      setDraftContent(data.draft.content);
      setStatusBanner({
        tone: 'ok',
        text: `Gemini 2.5 Flash zoptymalizował „${art.title}”: Czytelność ${data.before.readabilityScore} → ${data.after.readabilityScore}/100, AEO/SEO ${data.before.aeoReadinessScore} → ${data.after.aeoReadinessScore}/100. Wersja robocza wczytana do edytora poniżej.`,
      });
    } catch (err) {
      setStatusBanner({ tone: 'err', text: (err as Error).message || 'Nie udało się zoptymalizować artykułu.' });
    } finally {
      setOptimizingSlug(null);
    }
  };
  const [statusBanner, setStatusBanner] = useState<{ tone: 'ok' | 'err'; text: string } | null>(null);

  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; text: string; provider?: string }>>([
    {
      role: 'assistant',
      provider: engines.geminiConfigured
        ? 'Gemini + Lokalny Asystent BM Clinic'
        : engines.ollamaAvailable
          ? `Lokalny Model Kliniczny (${engines.ollamaModels[0] || 'Ollama'})`
          : 'Asystent Redakcyjny BM Clinic',
      text: 'Jestem gotowy do rozmowy i pracy nad publikacjami. Zaznacz po lewej frazy wyszukiwane przez pacjentki (np. niepokryte jeszcze hasła o wysokim potencjale jak „blizny”, „stare szyje”, „duże brody” lub wczytaj istniejący artykuł do aktualizacji) i napisz własnymi słowami lekarskimi, jaki kąt medyczny rozwijamy.',
    },
  ]);

  // Wersja robocza artykułu MDX
  const [draftSlug, setDraftSlug] = useState('');
  const [draftTitle, setDraftTitle] = useState('');
  const [draftDescription, setDraftDescription] = useState('');
  const [draftTargetRoute, setDraftTargetRoute] = useState('/medycyna-estetyczna');
  const [draftKeywordsText, setDraftKeywordsText] = useState('');
  const [draftContent, setDraftContent] = useState('');

  // Dodawanie nowej frazy z gabinetu
  const [newPhraseOpen, setNewPhraseOpen] = useState(false);
  const [newRawPhrase, setNewRawPhrase] = useState('');
  const [newReframe, setNewReframe] = useState('');
  const [newCluster, setNewCluster] = useState<PatientKeywordEntry['cluster']>('twarz-skora-msc');
  const [newTone, setNewTone] = useState<KeywordToneType>('samokrytyczna');

  const filteredKeywords = useMemo(() => {
    const q = kwSearch.trim().toLowerCase();
    return snapshot.keywords.filter((k) => {
      if (clusterFilter !== 'all' && k.cluster !== clusterFilter) return false;
      if (onlyUncovered && k.isCovered) return false;
      if (
        q &&
        !`${k.rawPhrase} ${k.normalizedPhrase} ${k.empatheticReframe}`.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [snapshot.keywords, kwSearch, clusterFilter, onlyUncovered]);

  const togglePhrase = (rawPhrase: string) => {
    setSelectedPhrases((prev) =>
      prev.includes(rawPhrase) ? prev.filter((x) => x !== rawPhrase) : [...prev, rawPhrase],
    );
  };

  const loadArticleIntoStudio = (art: EditorialArticleItem) => {
    setDraftSlug(art.slug);
    setDraftTitle(art.title);
    setDraftDescription(art.description);
    setDraftTargetRoute(art.targetRoute || '/medycyna-estetyczna');
    setDraftKeywordsText(art.keywords.join(', '));
    setDraftContent(art.content);
    setLastPublishedUrl(`/blog/${art.slug}`);

    const matched = snapshot.keywords
      .filter((k) => k.coveredByArticleSlug === art.slug)
      .map((k) => k.rawPhrase);
    if (matched.length) setSelectedPhrases(matched.slice(0, 6));

    setMessages((prev) => [
      ...prev,
      {
        role: 'assistant',
        text: `Wczytałem opublikowany artykuł „${art.title}” (/blog/${art.slug}). Napisz w czacie, co dopytują pacjentki w gabinecie lub zaznacz dodatkowe słowa kluczowe — zaktualizuję treść z zachowaniem empatycznego tonu.`,
      },
    ]);
  };

  const sendChatInstruction = async (presetPrompt?: string) => {
    const promptText = (presetPrompt ?? chatInput).trim();
    if (!promptText && selectedPhrases.length === 0) return;

    const effectiveMessage =
      promptText ||
      `Przygotuj empatyczny artykuł lekarski dla fraz: ${selectedPhrases.join(', ')}.`;

    const nextHistory = [...messages, { role: 'user' as const, text: effectiveMessage }];
    setMessages(nextHistory);
    if (!presetPrompt) setChatInput('');
    setChatBusy(true);
    setStatusBanner(null);

    try {
      const res = await fetch('/api/admin/articles-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'chat_draft',
          message: effectiveMessage,
          engine: engineChoice,
          workspaceNotes,
          selectedPhrases,
          history: nextHistory.map((m) => ({ role: m.role, text: m.text })),
          currentDraft: {
            slug: draftSlug,
            title: draftTitle,
            description: draftDescription,
            targetRoute: draftTargetRoute,
            keywords: draftKeywordsText
              .split(',')
              .map((s) => s.trim())
              .filter(Boolean),
            content: draftContent,
          },
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Błąd komunikacji z modelem językowym.');
      }

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          provider: data.providerUsed,
          text: data.assistantReply,
        },
      ]);

      if (data.draft) {
        setDraftSlug(data.draft.slug || '');
        setDraftTitle(data.draft.title || '');
        setDraftDescription(data.draft.description || '');
        setDraftTargetRoute(data.draft.targetRoute || '/medycyna-estetyczna');
        setDraftKeywordsText(
          Array.isArray(data.draft.keywords) ? data.draft.keywords.join(', ') : '',
        );
        setDraftContent(data.draft.content || '');
      }
    } catch (err) {
      setStatusBanner({
        tone: 'err',
        text: (err as Error).message || 'Nie udało się wygenerować odpowiedzi AI.',
      });
    } finally {
      setChatBusy(false);
    }
  };

  const handlePublishArticle = async () => {
    if (!draftTitle.trim() || !draftContent.trim()) {
      setStatusBanner({
        tone: 'err',
        text: 'Najpierw wygeneruj lub wpisz tytuł i treść artykułu.',
      });
      return;
    }
    setPublishBusy(true);
    setStatusBanner(null);
    try {
      const keywordsArr = Array.from(
        new Set([
          ...draftKeywordsText
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean),
          ...selectedPhrases,
        ]),
      );
      const res = await fetch('/api/admin/articles-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'publish',
          slug: draftSlug,
          title: draftTitle,
          description: draftDescription,
          targetRoute: draftTargetRoute,
          keywords: keywordsArr,
          content: draftContent,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Nie udało się zapisać publikacji.');
      }
      if (data.snapshot) setSnapshot(data.snapshot);
      setDraftSlug(data.article.slug);
      setLastPublishedUrl(data.publicUrl);
      setStatusBanner({
        tone: 'ok',
        text: `Opublikowano i zindeksowano na żywo: ${data.publicUrl} — wskaźniki pokrycia słów kluczowych zostały zaktualizowane.`,
      });
    } catch (err) {
      setStatusBanner({
        tone: 'err',
        text: (err as Error).message || 'Błąd publikacji artykułu.',
      });
    } finally {
      setPublishBusy(false);
    }
  };

  const handleAddCustomKeyword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRawPhrase.trim() || !newReframe.trim()) return;
    try {
      const res = await fetch('/api/admin/articles-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'add_keyword',
          rawPhrase: newRawPhrase,
          empatheticReframe: newReframe,
          cluster: newCluster,
          toneType: newTone,
          score: 88,
        }),
      });
      const data = await res.json();
      if (res.ok && data.snapshot) {
        setSnapshot(data.snapshot);
        setSelectedPhrases((prev) => Array.from(new Set([newRawPhrase.trim(), ...prev])));
        setNewRawPhrase('');
        setNewReframe('');
        setNewPhraseOpen(false);
        setStatusBanner({
          tone: 'ok',
          text: `Dodano nową frazę pacjentek z gabinetu: „${data.keyword.rawPhrase}”.`,
        });
      }
    } catch {
      setStatusBanner({ tone: 'err', text: 'Nie udało się zapisać nowej frazy.' });
    }
  };

  const exportNotebookPack = () => {
    const lines = [
      '# Pakiet Źródłowy BM Clinic — NotebookLM / Google Workspace',
      `Wygenerowano: ${new Date().toLocaleString('pl-PL')}`,
      '',
      '## Założenie kliniczno-komunikacyjne (dr Jan Bujok)',
      'Pacjentki oceniające krytycznie własny wygląd wpisują w wyszukiwarkę określenia samokrytyczne znacznie częściej niż medyczne nazwy procedur. Artykuły mają już na etapie wyszukiwania zdejmować poczucie winy i tłumaczyć fizjologię.',
      '',
      '## Siatka Fraz Pacjentek i Empatycznych Przeformułowań',
      ...snapshot.keywords.map(
        (k) =>
          `- **${k.rawPhrase}** (waga ${k.score}, ton: ${k.toneType}, status: ${k.isCovered ? `pokryte w /blog/${k.coveredByArticleSlug}` : 'LUKA DO NAPISANIA'}) — ${k.empatheticReframe}`,
      ),
      '',
      '## Aktualnie Opublikowane Artykuły',
      ...snapshot.articles.map(
        (a) =>
          `### ${a.title} (/blog/${a.slug})\nOdsłony: ${a.metrics.views} · Kliknięcia zabiegowe: ${a.metrics.ctaClicks} · Rezerwacje: ${a.metrics.bookingTransitions}\n\n${a.content}\n`,
      ),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bmclinic-notebooklm-workspace-${new Date().toISOString().slice(0, 10)}.md`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="space-y-8">
      {/* Nagłówek */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-300/90">
            Panel Admina · Analityka Efektywności &amp; Redakcja Medyczna AI
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-semibold">
            Skuteczność Publikacji, Frazy Pacjentek i Konwersacyjny Generator Artykułów
          </h1>
          <p className="mt-1.5 max-w-3xl text-sm opacity-75">
            Monitoruj pokrycie samokrytycznych zapytań pacjentek, czytelność i przejścia do rezerwacji,
            oraz rozmawiaj z modelem językowym (Gemini / Lokalny Ollama / NotebookLM &amp; Google Workspace),
            aby na bieżąco publikować i aktualizować artykuły zgodnie z pytaniami z gabinetu.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={exportNotebookPack}
            className="metal-chrome-edge rounded-xl bg-white/5 px-3.5 py-2 text-xs font-medium hover:bg-white/10"
          >
            📓 Eksportuj bazę do NotebookLM / Workspace (.md)
          </button>
          <Link
            href="/blog"
            className="btn-gold rounded-xl px-4 py-2 text-xs font-semibold text-black"
          >
            Zobacz opublikowany Blog (/blog) ↗
          </Link>
        </div>
      </div>

      {statusBanner && (
        <div
          className={`rounded-2xl border p-4 text-sm flex flex-wrap items-center justify-between gap-3 ${
            statusBanner.tone === 'ok'
              ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-100'
              : 'border-rose-400/50 bg-rose-500/15 text-rose-100'
          }`}
        >
          <span>{statusBanner.text}</span>
          {lastPublishedUrl && statusBanner.tone === 'ok' && (
            <Link
              href={lastPublishedUrl}
              target="_blank"
              className="rounded-lg bg-emerald-400 px-3 py-1.5 text-xs font-bold text-black"
            >
              Otwórz artykuł ↗
            </Link>
          )}
        </div>
      )}

      {/* 1. KARTY KPI — RZECZYWISTE METRYKI (ZERO DANYCH DEMO) */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div className="glass-card p-4">
          <p className="text-xs opacity-70">Czytelność i prostota języka (0–100)</p>
          <p className="mt-1.5 text-2xl font-bold text-emerald-300">
            {snapshot.summary.avgReadabilityScore}{' '}
            <span className="text-sm font-normal opacity-70">/ 100</span>
          </p>
          <p className="mt-1 text-[11px] opacity-70">
            Śr. {snapshot.summary.avgWordsPerSentence} słów/zdanie · {snapshot.summary.avgComplexWordPct}% trudnych słów (FOG-PL)
          </p>
        </div>
        <div className="glass-card p-4">
          <p className="text-xs opacity-70">Gotowość AEO / Struktura SEO (0–100)</p>
          <p className="mt-1.5 text-2xl font-bold text-amber-300">
            {snapshot.summary.avgAeoReadinessScore}{' '}
            <span className="text-sm font-normal opacity-70">/ 100</span>
          </p>
          <p className="mt-1 text-[11px] opacity-70">
            Nagłówki H2/H3, meta, listy, FAQ i CTA ({snapshot.summary.articlesCount} art. MDX)
          </p>
        </div>
        <div className="glass-card p-4">
          <p className="text-xs opacity-70">Pokrycie słownika fraz gabinetowych</p>
          <p className="mt-1.5 text-2xl font-bold text-sky-300">
            {snapshot.summary.coveredCount} / {snapshot.summary.totalKeywords}{' '}
            <span className="text-sm font-normal opacity-75">({snapshot.summary.weightedCoveragePct}%)</span>
          </p>
          <p className="mt-1 text-[11px] opacity-70">
            Własna lista pytań z gabinetu (nie jest to udział w całym Google)
          </p>
        </div>
        <div className="glass-card p-4">
          <p className="text-xs opacity-70">Zarejestrowane odsłony (/blog)</p>
          <p className="mt-1.5 text-2xl font-bold">{snapshot.summary.totalViews}</p>
          <p className="mt-1 text-[11px] opacity-70">
            Rzeczywisty licznik lokalny (bez sztucznych liczb startowych)
          </p>
        </div>
        <div className="glass-card p-4">
          <p className="text-xs opacity-70">Kliknięcia CTA i rezerwacje z treści</p>
          <p className="mt-1.5 text-2xl font-bold">
            {snapshot.summary.totalCtaClicks}{' '}
            <span className="text-sm font-normal opacity-70">/ {snapshot.summary.totalBookings} rez.</span>
          </p>
          <p className="mt-1 text-[11px] opacity-70">
            CTR lokalny: {snapshot.summary.avgCtrPct}% · pełny ruch organiczny w GSC/Semrush
          </p>
        </div>
      </section>

      <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-[11px] opacity-80 leading-relaxed">
        <strong>Metodologia pomiaru (Semrush SEO/AEO + polski indeks czytelności FOG-PL):</strong>{' '}
        <strong>Czytelność (0–100)</strong> liczy rzeczywistą prostotę języka każdego artykułu (długość zdań + odsetek trudnych słów 4+ sylabowych, cel: ≥60).{' '}
        <strong>Gotowość AEO (0–100)</strong> sprawdza strukturę ważną dla Google i silników AI (tytuł, opis meta, nagłówki H2/H3, listy, pytania FAQ, głębia ≥550 słów, CTA).{' '}
        <strong>Pokrycie fraz</strong> dotyczy wyłącznie naszej lokalnej listy {snapshot.summary.totalKeywords} zapytań pacjentów — rzeczywisty udział w rynku wyszukiwań sprawdza się w Google Search Console / Semrush.
      </div>

      {/* Etap 1B: Interaktywna Galaktyka 3D 53 Fraz SEO/AEO i 5 Klastrów (WebGL2) */}
      <SeoGalaxyWebGL3D
        keywords={snapshot.keywords}
        clusterStats={snapshot.clusterStats}
        onSelectGapPhrase={(phrase) => {
          setSelectedPhrases((prev) => Array.from(new Set([phrase, ...prev])));
          setStatusBanner({
            tone: 'ok',
            text: `Wybrano z Galaktyki 3D frazę do generatora AI: „${phrase}”.`,
          });
        }}
      />

      {/* 1B. KARTA ZEWNĘTRZNEGO AUDYTU LIVE (GOOGLE PAGESPEED + GOOGLE SUGGEST + STATUS SEMRUSH/GSC) */}
      <section className="glass-card p-5 space-y-4 border border-sky-400/25">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-200">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Dane zewnętrzne LIVE (Google)
              </span>
              {externalSeoData?.checkedAt && (
                <span className="text-[11px] opacity-65">
                  Ostatni odczyt: {new Date(externalSeoData.checkedAt).toLocaleTimeString('pl-PL')}
                </span>
              )}
            </div>
            <h2 className="mt-1 text-lg font-semibold">
              Weryfikacja na żywo: Google PageSpeed Insights (Lighthouse) &amp; Google Suggest PL
            </h2>
            <p className="text-xs opacity-75">
              Pobiera realne wyniki techniczne SEO, Core Web Vitals i żywe podpowiedzi pacjentów bezpośrednio z serwerów Google — bez danych szacunkowych.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <select
              value={externalAuditPath}
              onChange={(e) => setExternalAuditPath(e.target.value)}
              aria-label="Ścieżka do audytu Google PageSpeed"
              className="rounded-xl border border-white/15 bg-black/30 px-3 py-2 text-xs text-white"
            >
              <option value="/blog">www.bmclinic.co/blog</option>
              <option value="/">www.bmclinic.co/ (główna)</option>
              <option value="/medycyna-estetyczna">www.bmclinic.co/medycyna-estetyczna</option>
              <option value="/proktologia">www.bmclinic.co/proktologia</option>
              <option value="/flebologia">www.bmclinic.co/flebologia</option>
              <option value="/chirurgia">www.bmclinic.co/chirurgia</option>
            </select>
            <button
              type="button"
              disabled={externalBusy}
              onClick={() => void runExternalSeoAudit()}
              className="rounded-xl bg-sky-500 hover:bg-sky-400 disabled:opacity-50 px-4 py-2 text-xs font-bold text-slate-950 transition cursor-pointer whitespace-nowrap"
            >
              {externalBusy ? 'Łączę z Google (10–25 s)…' : 'Pobierz audyt na żywo →'}
            </button>
          </div>
        </div>

        {!externalSeoData ? (
          <div className="grid gap-3 md:grid-cols-3 text-xs">
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
              <p className="font-semibold text-emerald-300">Google PageSpeed Insights v5</p>
              <p className="mt-1 text-[11px] opacity-75">Darmowe, bez klucza — mierzy na żywo SEO, LCP, CLS i błędy Lighthouse Mobile dla wybranej podstrony.</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
              <p className="font-semibold text-emerald-300">Google Suggest PL</p>
              <p className="mt-1 text-[11px] opacity-75">Darmowe, bez klucza — sprawdza żywe autouzupełnienia pacjentów w Google Polska względem artykułów bloga.</p>
            </div>
            <div className="rounded-xl border border-sky-400/25 bg-sky-500/10 p-3">
              <p className="font-semibold text-sky-200">Google Search Console (28 dni)</p>
              <p className="mt-1 text-[11px] opacity-80">Darmowe, oficjalne dane Google — po dodaniu <code className="font-mono">GSC_SERVICE_ACCOUNT_JSON</code> w Vercel pobiera kliknięcia, wyświetlenia, CTR i top frazy.</p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid gap-4 lg:grid-cols-2">
              {/* Google PageSpeed Insights v5 */}
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-sky-300">
                      {externalSeoData.pageSpeed.source || 'Google PageSpeed Insights v5'}
                    </p>
                    <p className="text-[11px] opacity-65 font-mono truncate">
                      {externalSeoData.pageSpeed.targetUrl}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                      externalSeoData.pageSpeed.ok
                        ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/40'
                        : 'bg-rose-500/20 text-rose-200 border border-rose-400/40'
                    }`}
                  >
                    {externalSeoData.pageSpeed.ok ? 'LIVE OK' : 'BŁĄD / LIMIT'}
                  </span>
                </div>

                {externalSeoData.pageSpeed.ok && externalSeoData.pageSpeed.scores ? (
                  <>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {(
                        [
                          ['SEO', externalSeoData.pageSpeed.scores.seo],
                          ['Performance', externalSeoData.pageSpeed.scores.performance],
                          ['Accessibility', externalSeoData.pageSpeed.scores.accessibility],
                          ['Best Practices', externalSeoData.pageSpeed.scores.bestPractices],
                        ] as const
                      ).map(([label, val]) => (
                        <div key={label} className="rounded-lg border border-white/10 bg-black/25 p-2.5 text-center">
                          <div className="text-[10px] uppercase tracking-wider opacity-70">{label}</div>
                          <div
                            className={`mt-1 text-xl font-bold font-mono ${
                              val === null
                                ? 'text-slate-400'
                                : val >= 90
                                  ? 'text-emerald-300'
                                  : val >= 50
                                    ? 'text-amber-300'
                                    : 'text-rose-300'
                            }`}
                          >
                            {val !== null ? `${val}` : '—'}
                          </div>
                        </div>
                      ))}
                    </div>

                    {externalSeoData.pageSpeed.cwv && (
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                        <div className="rounded-lg bg-black/20 px-2.5 py-1.5 border border-white/5">
                          <span className="opacity-65">LCP: </span>
                          <strong className="font-mono">{externalSeoData.pageSpeed.cwv.lcp || '—'}</strong>
                        </div>
                        <div className="rounded-lg bg-black/20 px-2.5 py-1.5 border border-white/5">
                          <span className="opacity-65">CLS: </span>
                          <strong className="font-mono">{externalSeoData.pageSpeed.cwv.cls || '—'}</strong>
                        </div>
                        <div className="rounded-lg bg-black/20 px-2.5 py-1.5 border border-white/5">
                          <span className="opacity-65">FCP: </span>
                          <strong className="font-mono">{externalSeoData.pageSpeed.cwv.fcp || '—'}</strong>
                        </div>
                        <div className="rounded-lg bg-black/20 px-2.5 py-1.5 border border-white/5">
                          <span className="opacity-65">TBT: </span>
                          <strong className="font-mono">{externalSeoData.pageSpeed.cwv.tbt || '—'}</strong>
                        </div>
                      </div>
                    )}

                    {externalSeoData.pageSpeed.failedSeoAudits && externalSeoData.pageSpeed.failedSeoAudits.length > 0 ? (
                      <div className="rounded-lg border border-amber-400/30 bg-amber-500/10 p-2.5 text-[11px] text-amber-100">
                        <strong>Uwagi SEO z Lighthouse:</strong>{' '}
                        {externalSeoData.pageSpeed.failedSeoAudits.join(' · ')}
                      </div>
                    ) : (
                      <div className="rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-3 py-2 text-[11px] text-emerald-200">
                        ✓ Wszystkie kluczowe audyty techniczne SEO w Google Lighthouse zaliczone.
                      </div>
                    )}
                  </>
                ) : (
                  <p className="text-xs text-rose-200">
                    {externalSeoData.pageSpeed.error || 'Nie udało się odczytać wyników Google PageSpeed Insights.'}
                  </p>
                )}
              </div>

              {/* Google Suggest PL Live */}
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-emerald-300">
                      {externalSeoData.googleSuggest.source}
                    </p>
                    <p className="text-[11px] opacity-70">
                      Pokrycie żywych zapytań pacjentów z Google:{ ' '}
                      <strong>
                        {externalSeoData.googleSuggest.coveredInBlogCount} / {externalSeoData.googleSuggest.totalFetched} ({externalSeoData.googleSuggest.coveragePct}%)
                      </strong>
                    </p>
                  </div>
                </div>

                <div className="max-h-48 overflow-y-auto space-y-2 pr-1">
                  {externalSeoData.googleSuggest.groups.map((grp) => (
                    <div key={grp.seed} className="rounded-lg border border-white/10 bg-black/20 p-2.5 space-y-1.5">
                      <div className="text-[11px] font-semibold text-white/90">
                        Zapytanie bazowe: „{grp.seed}”
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {grp.suggestions.length === 0 ? (
                          <span className="text-[11px] opacity-55">Brak podpowiedzi</span>
                        ) : (
                          grp.suggestions.map((sug) => (
                            <button
                              key={sug.phrase}
                              type="button"
                              onClick={() => {
                                if (!selectedPhrases.includes(sug.phrase)) {
                                  setSelectedPhrases((prev) => [...prev, sug.phrase]);
                                }
                              }}
                              title={sug.covered ? 'Pokryte w artykułach bloga' : 'Kliknij, aby dodać lukę do fraz dla AI'}
                              className={`rounded-md px-2 py-0.5 text-[10px] font-medium border transition cursor-pointer ${
                                sug.covered
                                  ? 'border-emerald-400/35 bg-emerald-500/15 text-emerald-200'
                                  : 'border-amber-400/40 bg-amber-500/15 text-amber-100 hover:bg-amber-500/25'
                              }`}
                            >
                              {sug.covered ? '✓ ' : '+ '}
                              {sug.phrase}
                            </button>
                          ))
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Google Search Console Live Analytics (28 dni) */}
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 space-y-3 text-xs">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-sky-300">
                    {externalSeoData.googleSearchConsole.source || 'Google Search Console (bmclinic.co)'}
                  </p>
                  {externalSeoData.googleSearchConsole.dateRange && (
                    <p className="text-[11px] opacity-65 font-mono">
                      Okres: {externalSeoData.googleSearchConsole.dateRange}
                    </p>
                  )}
                </div>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                    externalSeoData.googleSearchConsole.connected
                      ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/40'
                      : 'bg-amber-500/20 text-amber-200 border border-amber-400/40'
                  }`}
                >
                  {externalSeoData.googleSearchConsole.connected ? 'GSC LIVE OK' : 'WYMAGA GSC_SERVICE_ACCOUNT_JSON'}
                </span>
              </div>

              {externalSeoData.googleSearchConsole.connected ? (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    <div className="rounded-lg border border-white/10 bg-black/25 p-2.5 text-center">
                      <div className="text-[10px] uppercase opacity-70">Kliknięcia (28 dni)</div>
                      <div className="mt-1 text-lg font-bold font-mono text-emerald-300">
                        {externalSeoData.googleSearchConsole.totalClicks ?? 0}
                      </div>
                    </div>
                    <div className="rounded-lg border border-white/10 bg-black/25 p-2.5 text-center">
                      <div className="text-[10px] uppercase opacity-70">Wyświetlenia</div>
                      <div className="mt-1 text-lg font-bold font-mono text-sky-300">
                        {externalSeoData.googleSearchConsole.totalImpressions ?? 0}
                      </div>
                    </div>
                    <div className="rounded-lg border border-white/10 bg-black/25 p-2.5 text-center">
                      <div className="text-[10px] uppercase opacity-70">Średni CTR</div>
                      <div className="mt-1 text-lg font-bold font-mono">
                        {externalSeoData.googleSearchConsole.avgCtrPct ?? 0}%
                      </div>
                    </div>
                    <div className="rounded-lg border border-white/10 bg-black/25 p-2.5 text-center">
                      <div className="text-[10px] uppercase opacity-70">Śr. pozycja</div>
                      <div className="mt-1 text-lg font-bold font-mono text-amber-300">
                        {externalSeoData.googleSearchConsole.avgPosition ?? '—'}
                      </div>
                    </div>
                  </div>

                  {externalSeoData.googleSearchConsole.topQueries && externalSeoData.googleSearchConsole.topQueries.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {externalSeoData.googleSearchConsole.topQueries.map((q) => (
                        <button
                          key={q.query}
                          type="button"
                          onClick={() => {
                            if (!selectedPhrases.includes(q.query)) {
                              setSelectedPhrases((prev) => [...prev, q.query]);
                            }
                          }}
                          className="rounded-lg border border-sky-400/30 bg-sky-500/10 hover:bg-sky-500/20 px-2.5 py-1 text-[11px] text-sky-100 cursor-pointer"
                          title="Kliknij, aby dodać prawdziwą frazę z Google Search Console do generatora AI"
                        >
                          <strong>{q.query}</strong> · {q.clicks} klik. / {q.impressions} wyśw. (poz. {q.position})
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-[11px] opacity-80">{externalSeoData.googleSearchConsole.reason}</p>
              )}
            </div>
          </div>
        )}
      </section>

            {/* 2. POKRYCIE W 4 KLASTRACH KLINICZNYCH + LUKI O NAJWYŻSZYM PRIORYTECIE */}
      <section className="grid gap-5 lg:grid-cols-2">
        <div className="glass-card p-5 space-y-4">
          <div>
            <h2 className="text-lg font-semibold">Efektywność pokrycia wg klastrów medycznych</h2>
            <p className="text-xs opacity-70">
               Kliknij niepokryte hasła w klastrze, aby jednym ruchem załadować je do rozmowy z AI.
            </p>
          </div>
          <div className="space-y-3">
            {snapshot.clusterStats.map((cs) => (
              <div key={cs.cluster} className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold">{CLUSTER_LABELS[cs.cluster]}</span>
                  <span>
                    <strong>{cs.covered}/{cs.total}</strong> fraz ({cs.coveragePct}%)
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-emerald-400 transition-all"
                    style={{ width: `${cs.coveragePct}%` }}
                  />
                </div>
                {cs.topUncovered.length > 0 && (
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px]">
                    <span className="opacity-75">
                      Najważniejsze luki: <strong>{cs.topUncovered.join(', ')}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedPhrases(cs.topUncovered);
                        void sendChatInstruction(
                          `Przygotuj empatyczny artykuł lekarski odpowiadający na niepokryte dotąd frazy z klastra ${CLUSTER_LABELS[cs.cluster]}: ${cs.topUncovered.join(', ')}. Wyjaśnij pacjentce fizjologię i zdejmij z niej samokrytykę już w pierwszym akapicie.`,
                        );
                      }}
                      className="rounded-lg border border-amber-300/40 bg-amber-400/15 px-2.5 py-1 font-semibold text-amber-200 hover:bg-amber-400/25"
                    >
                      + Wygeneruj artykuł dla luk →
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Tabela efektywności opublikowanych artykułów */}
        <div className="glass-card p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-semibold">Opublikowane artykuły i ich konwersja</h2>
              <p className="text-xs opacity-70">
                Wczytaj dowolny artykuł, aby dopisać nowe wątki lub słowa kluczowe w rozmowie z AI.
              </p>
            </div>
          </div>
          <div className="space-y-2.5 max-h-[340px] overflow-y-auto pr-1">
            {snapshot.articles.map((art) => {
              const ctr =
                art.metrics.views > 0
                  ? ((art.metrics.ctaClicks / art.metrics.views) * 100).toFixed(1)
                  : '0.0';
              return (
                <div
                  key={art.slug}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5 space-y-2"
                >
                  <div className="flex items-start justify-between gap-3">
                    <Link
                      href={`/blog/${art.slug}`}
                      target="_blank"
                      className="text-sm font-semibold hover:underline leading-snug"
                    >
                      {art.title} ↗
                    </Link>
                    <span className="shrink-0 rounded-full bg-white/10 px-2 py-0.5 text-[10px]">
                      {art.date}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] opacity-80">
                    <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                      <span>
                        Czytelność:{' '}
                        <strong
                          className={
                            art.readability.readabilityScore >= 60
                              ? 'text-emerald-300'
                              : 'text-amber-300'
                          }
                        >
                          {art.readability.readabilityScore}/100
                        </strong>{' '}
                        ({art.readability.avgWordsPerSentence} sł./zd.)
                      </span>
                      <span>
                        · AEO/SEO: <strong className="text-sky-300">{art.readability.aeoReadinessScore}/100</strong>
                      </span>
                      <span>
                        · Słowa: <strong>{art.wordCount}</strong>
                      </span>
                      <span>
                        · Odsłony: <strong>{art.metrics.views}</strong> · CTA: <strong>{art.metrics.ctaClicks}</strong> ({ctr}%) · Rez.: <strong>{art.metrics.bookingTransitions}</strong>
                      </span>
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        disabled={optimizingSlug === art.slug}
                        onClick={() => void handleOptimizeArticleWithGemini(art)}
                        className="rounded-lg border border-amber-400/45 bg-amber-500/20 px-2.5 py-1 font-semibold text-amber-200 hover:bg-amber-500/30 disabled:opacity-50"
                      >
                        {optimizingSlug === art.slug ? 'Optymalizuję…' : '✨ Ulepsz (Gemini Flash)'}
                      </button>
                      <button
                        type="button"
                        onClick={() => loadArticleIntoStudio(art)}
                        className="rounded-lg border border-sky-400/40 bg-sky-500/15 px-2.5 py-1 font-semibold text-sky-200 hover:bg-sky-500/25"
                      >
                        Edytuj
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. STUDIO KONWERSACYJNE LEKARZ <-> AI + SŁOWNIK FRAZ PACJENTEK */}
      <section className="grid gap-6 lg:grid-cols-[370px_1fr]">
        {/* Lewa kolumna: Baza 44+ fraz pacjentek + dodawanie zapytań z gabinetu */}
        <div className="glass-card p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-semibold">Słownik fraz pacjentek ({snapshot.keywords.length})</h2>
              <p className="text-[11px] opacity-70">
                Zaznacz frazy, które model ma wpleść i empatycznie rozbroić w artykule.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setNewPhraseOpen((v) => !v)}
              className="rounded-lg border border-white/20 bg-white/5 px-2.5 py-1 text-xs font-semibold hover:bg-white/10"
            >
              {newPhraseOpen ? 'Zamknij' : '+ Nowa fraza'}
            </button>
          </div>

          {newPhraseOpen && (
            <form onSubmit={handleAddCustomKeyword} className="rounded-xl border border-amber-400/35 bg-amber-500/10 p-3 space-y-2.5 text-xs">
              <p className="font-semibold text-amber-200">Dodaj pytanie / frazę zaobserwowaną w gabinecie</p>
              <input
                type="text"
                value={newRawPhrase}
                onChange={(e) => setNewRawPhrase(e.target.value)}
                placeholder="np. zapadnięte skronie / smutna buzia"
                className="w-full rounded-lg border border-white/20 bg-black/40 px-2.5 py-1.5 text-xs"
                required
              />
              <textarea
                rows={2}
                value={newReframe}
                onChange={(e) => setNewReframe(e.target.value)}
                placeholder="Empatyczne przeformułowanie lekarskie (co to oznacza biologicznie?)"
                className="w-full rounded-lg border border-white/20 bg-black/40 px-2.5 py-1.5 text-xs"
                required
              />
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={newCluster}
                  onChange={(e) => setNewCluster(e.target.value as PatientKeywordEntry['cluster'])}
                  className="rounded-lg border border-white/20 bg-black/60 px-2 py-1 text-xs"
                >
                  <option value="twarz-skora-msc">Twarz &amp; Skóra</option>
                  <option value="sylwetka-cialo">Sylwetka &amp; Ciało</option>
                  <option value="flebologia-nogi">Flebologia &amp; Nogi</option>
                  <option value="blizny-chirurgia">Blizny &amp; Chirurgia</option>
                  <option value="proktologia-jelita">Proktologia &amp; Mikrobiom Jelitowy</option>
                </select>
                <select
                  value={newTone}
                  onChange={(e) => setNewTone(e.target.value as KeywordToneType)}
                  className="rounded-lg border border-white/20 bg-black/60 px-2 py-1 text-xs"
                >
                  <option value="samokrytyczna">Samokrytyczna</option>
                  <option value="potoczna-objawowa">Potoczna objawowa</option>
                  <option value="proceduralna">Proceduralna</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-amber-400 py-1.5 font-semibold text-black"
              >
                Zapisz frazę w bazie
              </button>
            </form>
          )}

          <div className="space-y-2">
            <input
              type="search"
              value={kwSearch}
              onChange={(e) => setKwSearch(e.target.value)}
              placeholder="Szukaj frazy (np. szyje, brzuch, blizny, oczy)…"
              className="w-full rounded-xl border border-white/15 bg-black/30 px-3 py-2 text-xs"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <select
                value={clusterFilter}
                onChange={(e) => setClusterFilter(e.target.value)}
                className="rounded-lg border border-white/15 bg-black/50 px-2.5 py-1 text-xs"
              >
                <option value="all">Wszystkie klastry</option>
                <option value="twarz-skora-msc">Twarz &amp; Skóra</option>
                <option value="sylwetka-cialo">Sylwetka &amp; Ciało</option>
                <option value="flebologia-nogi">Flebologia &amp; Nogi</option>
                <option value="blizny-chirurgia">Blizny &amp; Chirurgia</option>
                  <option value="proktologia-jelita">Proktologia &amp; Mikrobiom Jelitowy</option>
              </select>
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyUncovered}
                  onChange={(e) => setOnlyUncovered(e.target.checked)}
                />
                <span>Tylko luki ({snapshot.summary.uncoveredCount})</span>
              </label>
            </div>
          </div>

          <div className="max-h-[520px] space-y-1.5 overflow-y-auto pr-1">
            {filteredKeywords.map((kw) => {
              const checked = selectedPhrases.includes(kw.rawPhrase);
              return (
                <button
                  key={kw.rawPhrase}
                  type="button"
                  onClick={() => togglePhrase(kw.rawPhrase)}
                  className={`w-full rounded-xl border p-2.5 text-left text-xs transition ${
                    checked
                      ? 'border-amber-400/70 bg-amber-400/15'
                      : 'border-white/10 bg-white/[0.02] hover:bg-white/[0.06]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold">
                      {checked ? '✓ ' : ''}„{kw.rawPhrase}”
                    </span>
                    <span className="flex items-center gap-1">
                      <span
                        className={`rounded-full px-1.5 py-0.5 text-[9px] font-semibold ${
                          kw.toneType === 'samokrytyczna'
                            ? 'bg-rose-500/25 text-rose-200'
                            : kw.toneType === 'potoczna-objawowa'
                              ? 'bg-sky-500/25 text-sky-200'
                              : 'bg-white/15 text-white/80'
                        }`}
                      >
                        {kw.toneType}
                      </span>
                      <span className="font-mono text-[10px] opacity-75">{kw.score}</span>
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] opacity-75 line-clamp-2">{kw.empatheticReframe}</p>
                  <div className="mt-1 flex items-center justify-between text-[10px] opacity-65">
                    <span>{kw.targetRoute}</span>
                    <span className={kw.isCovered ? 'text-emerald-300' : 'text-amber-300'}>
                      {kw.isCovered ? '✓ pokryta artykułem' : '○ brak własnego artykułu'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Prawa kolumna: Rozmowa z Modelem Językowym + Podgląd i Publikacja Artykułu MDX */}
        <div className="space-y-5">
          {/* Czat Lekarski z AI */}
          <div className="glass-card p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold">
                  Rozmowa z modelem językowym (aktualizacja i tworzenie artykułów)
                </h2>
                <p className="text-xs opacity-70">
                  Wybrane frazy ({selectedPhrases.length}):{' '}
                  <strong>{selectedPhrases.join(', ') || 'brak — zaznacz z listy po lewej'}</strong>
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={engineChoice}
                  onChange={(e) => setEngineChoice(e.target.value as 'auto' | 'gemini' | 'ollama')}
                  className="rounded-lg border border-white/20 bg-black/60 px-2.5 py-1.5 text-xs"
                >
                  <option value="auto">
                    Silnik: Auto ({engines.geminiConfigured ? 'Gemini 2.5' : engines.ollamaAvailable ? 'Lokalny Ollama' : 'Kompozytor Kliniczny'})
                  </option>
                  <option value="gemini">
                    Google Gemini 2.5 Flash {engines.geminiConfigured ? '(aktywny)' : '(wymaga GEMINI_API_KEY)'}
                  </option>
                  <option value="ollama">
                    Lokalny Ollama ({engines.ollamaAvailable ? engines.ollamaModels[0] || 'online' : 'offline'})
                  </option>
                </select>
                <button
                  type="button"
                  onClick={() => setShowWorkspaceBridge((v) => !v)}
                  className="rounded-lg border border-white/20 bg-white/5 px-2.5 py-1.5 text-xs hover:bg-white/10"
                >
                  {showWorkspaceBridge ? 'Ukryj kontekst NotebookLM / Workspace' : '+ Kontekst NotebookLM / Workspace'}
                </button>
              </div>
            </div>

            {showWorkspaceBridge && (
              <div className="rounded-xl border border-sky-400/35 bg-sky-500/10 p-3 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-sky-200">
                    Notatki z Google NotebookLM / Google Workspace Docs (włączane bezpośrednio do rozmowy)
                  </span>
                  <button
                    type="button"
                    onClick={exportNotebookPack}
                    className="underline text-sky-200 hover:text-white"
                  >
                    Pobierz aktualny wsad do NotebookLM (.md)
                  </button>
                </div>
                <textarea
                  rows={3}
                  value={workspaceNotes}
                  onChange={(e) => setWorkspaceNotes(e.target.value)}
                  placeholder="Wklej wnioski z NotebookLM, Google Docs lub notatki z dzisiejszych konsultacji lekarskich…"
                  className="w-full rounded-lg border border-white/20 bg-black/40 p-2.5 text-xs"
                />
              </div>
            )}

            {/* Historia rozmowy */}
            <div className="max-h-64 space-y-2.5 overflow-y-auto rounded-xl border border-white/10 bg-black/30 p-3.5 text-xs">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`rounded-xl p-3 ${
                    m.role === 'user'
                      ? 'ml-8 border border-amber-400/30 bg-amber-400/10'
                      : 'mr-8 border border-white/10 bg-white/[0.04]'
                  }`}
                >
                  <div className="mb-1 flex items-center justify-between text-[10px] opacity-65">
                    <span className="font-semibold uppercase">
                      {m.role === 'user' ? 'Zalecenie lekarskie (dr Jan Bujok)' : 'Asystent Redakcyjny AI'}
                    </span>
                    {m.provider && <span>{m.provider}</span>}
                  </div>
                  <p className="leading-relaxed whitespace-pre-line">{m.text}</p>
                </div>
              ))}
              {chatBusy && (
                <p className="animate-pulse text-xs text-amber-300">
                  Model analizuje wybrane frazy i redaguje artykuł…
                </p>
              )}
            </div>

            {/* Szybkie polecenia lekarskie */}
            <div className="flex flex-wrap gap-1.5 text-[11px]">
              {[
                'Napisz nowy artykuł dla zaznaczonych fraz — zacznij od zdjęcia poczucia winy i wyjaśnij anatomię.',
                'Zaktualizuj obecny artykuł o najczęstsze pytania pacjentek z gabinetu i spokojne wskazówki przed wizytą.',
                'Dodaj akapit łączący te objawy z obiektywną diagnostyką MySkinCode / badaniem USG Doppler.',
              ].map((quick) => (
                <button
                  key={quick}
                  type="button"
                  disabled={chatBusy}
                  onClick={() => void sendChatInstruction(quick)}
                  className="rounded-full border border-white/15 bg-white/5 px-3 py-1 hover:bg-white/10 disabled:opacity-50"
                >
                  ✨ {quick}
                </button>
              ))}
            </div>

            {/* Pole wpisywania wiadomości do AI */}
            <div className="flex gap-2">
              <textarea
                rows={2}
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
                    e.preventDefault();
                    void sendChatInstruction();
                  }
                }}
                placeholder="Napisz zalecenie dla modelu (np. „Pacjentki pytają o starą szyję i podwójny podbródek — wyjaśnij rolę mięśnia szerokiego szyi i opisz RF mikroigłową oraz HIFU”)…"
                className="flex-1 rounded-xl border border-white/20 bg-black/40 px-3 py-2 text-sm"
              />
              <button
                type="button"
                disabled={chatBusy}
                onClick={() => void sendChatInstruction()}
                className="btn-gold shrink-0 rounded-xl px-5 py-2 text-xs font-bold text-black disabled:opacity-50"
              >
                {chatBusy ? 'Redaguję…' : 'Wyślij do AI'}
              </button>
            </div>
          </div>

          {/* Edytor Wersji Roboczej MDX + 1-Klik Publikacja na /blog */}
          <div className="glass-card p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold">Edytor publikacji MDX (/blog/[slug])</h2>
                <p className="text-xs opacity-70">
                  Sprawdź lub dopracuj wygenerowaną treść i opublikuj bezpośrednio w Strefie Pacjenta.
                </p>
              </div>
              <button
                type="button"
                disabled={publishBusy || !draftTitle.trim() || !draftContent.trim()}
                onClick={() => void handlePublishArticle()}
                className="btn-gold rounded-xl px-5 py-2.5 text-xs font-bold text-black disabled:opacity-45"
              >
                {publishBusy ? 'Publikuję…' : '🚀 Opublikuj / Zaktualizuj na stronie (/blog)'}
              </button>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs opacity-75 mb-1">Tytuł artykułu</label>
                <input
                  type="text"
                  value={draftTitle}
                  onChange={(e) => setDraftTitle(e.target.value)}
                  placeholder="Empatyczny tytuł odpowiadający na zapytanie pacjentki"
                  className="w-full rounded-xl border border-white/15 bg-black/35 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs opacity-75 mb-1">Slug URL (/blog/...)</label>
                <input
                  type="text"
                  value={draftSlug}
                  onChange={(e) => setDraftSlug(e.target.value)}
                  placeholder="automatyczny-z-tytulu"
                  className="w-full rounded-xl border border-white/15 bg-black/35 px-3 py-2 font-mono text-xs"
                />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs opacity-75 mb-1">Docelowa ścieżka kliniczna (CTA pod artykułem)</label>
                <select
                  value={draftTargetRoute}
                  onChange={(e) => setDraftTargetRoute(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-black/60 px-3 py-2 text-xs"
                >
                  {TARGET_ROUTES.map((r) => (
                    <option key={r.value} value={r.value}>
                      {r.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs opacity-75 mb-1">Przypisane frazy kluczowe (oddzielone przecinkiem)</label>
                <input
                  type="text"
                  value={draftKeywordsText}
                  onChange={(e) => setDraftKeywordsText(e.target.value)}
                  placeholder="np. stare szyje, duże brody, wiotka skóra"
                  className="w-full rounded-xl border border-white/15 bg-black/35 px-3 py-2 text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs opacity-75 mb-1">Opis meta (SEO / AEO / karta na liście bloga)</label>
              <textarea
                rows={2}
                value={draftDescription}
                onChange={(e) => setDraftDescription(e.target.value)}
                placeholder="Krótkie, empatyczne streszczenie widoczne w Google i na liście artykułów…"
                className="w-full rounded-xl border border-white/15 bg-black/35 px-3 py-2 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs opacity-75 mb-1">Treść artykułu (Markdown / MDX)</label>
              <textarea
                rows={13}
                value={draftContent}
                onChange={(e) => setDraftContent(e.target.value)}
                placeholder="Treść artykułu wygenerowana w rozmowie z modelem językowym pojawi się tutaj…"
                className="w-full rounded-xl border border-white/15 bg-black/35 p-3 font-mono text-xs leading-relaxed"
              />
            </div>
          </div>

          {/* Pytania zostawione przez pacjentów w Strefie Pacjenta */}
          {snapshot.patientQuestions.length > 0 && (
            <div className="glass-card p-5 space-y-3">
              <h3 className="text-base font-semibold">
                Pytania pacjentów zapisane bezpośrednio w Strefie Pacjenta ({snapshot.patientQuestions.length})
              </h3>
              <div className="space-y-2">
                {snapshot.patientQuestions.slice(0, 6).map((q) => (
                  <div
                    key={q.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-3 text-xs"
                  >
                    <div>
                      <span className="font-semibold">{q.patientLogin}:</span> „{q.text}”
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        void sendChatInstruction(
                          `Pacjent w Strefie Pacjenta zadał pytanie: „${q.text}”. Rozwiń ten temat w empatycznym artykule lekarskim.`,
                        )
                      }
                      className="rounded-lg border border-white/20 px-2.5 py-1 text-[11px] hover:bg-white/10"
                    >
                      Użyj jako temat artykułu →
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
