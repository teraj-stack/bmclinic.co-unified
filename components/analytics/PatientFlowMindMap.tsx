'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  Compass,
  Eye,
  GitBranch,
  LogOut,
  MousePointerClick,
  RefreshCw,
  ShoppingBag,
  Sparkles,
  UserCheck,
  Wallet,
} from 'lucide-react';
import type { FlowStageKey } from '@/lib/engagementTelemetryStore';

interface StageStatRow {
  stage: FlowStageKey;
  visits: number;
  clicks: number;
  ctaClicks: number;
  exits: number;
  dropOffRatePct: number;
  ctrPct: number;
  avgAttentionSec: number;
  avgScrollPct: number;
  attentionLossRisk: boolean;
  topIgnoredSections: Array<{ section: string; count: number }>;
  activePaths: Array<{
    path: string;
    visits: number;
    dropOffRatePct: number;
    avgAttentionSec: number;
  }>;
}

interface StageTransitionRow {
  from: FlowStageKey;
  to: FlowStageKey;
  count: number;
}

interface MindMapTelemetryPayload {
  updatedAt?: string;
  summary?: {
    totalVisits: number;
    totalClicks: number;
    totalCtaClicks: number;
    overallPathCtrPct: number;
    avgDwellSec: number;
    avgAttentionSec: number;
    avgScrollPct: number;
    totalExits: number;
    avgExitSec: number;
    dropOffRatePct: number;
  };
  stageStats?: StageStatRow[];
  stageTransitions?: StageTransitionRow[];
  topIgnoredSections?: Array<{ section: string; count: number }>;
}

type FilterMode =
  | 'all'
  | 'lp_sklep'
  | 'sklep_strefa'
  | 'strefa_cennik'
  | 'dropoffs';

interface MindNodeDef {
  id: FlowStageKey;
  label: string;
  shortLabel: string;
  role: string;
  x: number;
  y: number;
  routes: Array<{ href: string; label: string }>;
  uxHint: string;
}

interface MindEdgeDef {
  id: string;
  from: FlowStageKey;
  to: FlowStageKey;
  bidirectional?: boolean;
  label: string;
  category: 'lp_sklep' | 'sklep_strefa' | 'strefa_cennik' | 'core';
  priorityHighlight?: boolean;
  description: string;
}

const FLOW_NODES: MindNodeDef[] = [
  {
    id: 'home',
    label: 'Strona Główna & Klinika',
    shortLabel: 'Start / Klinika',
    role: 'Wejście markowe',
    x: 115,
    y: 120,
    routes: [
      { href: '/', label: '/ (Strona główna)' },
      { href: '/bmclinics', label: '/bmclinics' },
      { href: '/klinika', label: '/klinika' },
    ],
    uxHint: 'Pierwszy ekran marki — sprawdź, czy pacjenci przechodzą dalej do specjalizacji, LP lub cennika zamiast zamykać kartę.',
  },
  {
    id: 'landing_pages',
    label: 'Landing Pages (4 + Kierowcy)',
    shortLabel: 'Landing Pages',
    role: 'Ruch z reklam & SEO',
    x: 115,
    y: 315,
    routes: [
      { href: '/lp', label: '/lp (Hub 4 LP)' },
      { href: '/lp/proktologia', label: '/lp/proktologia' },
      { href: '/lp/flebologia', label: '/lp/flebologia' },
      { href: '/lp/chirurgia-ogolna', label: '/lp/chirurgia-ogolna' },
      { href: '/lp/medycyna-estetyczna', label: '/lp/medycyna-estetyczna' },
      { href: '/proktologia/dla-kierowcow', label: '/proktologia/dla-kierowcow' },
    ],
    uxHint: 'Kluczowe przejście: Landing Page ↔ Sklep oraz Landing Page → Rezerwacja. Wysoka rezygnacja poniżej 20s oznacza niedopasowanie nagłówka lub utratę uwagi.',
  },
  {
    id: 'specjalizacje',
    label: 'Specjalizacje, Blog & Wiedza',
    shortLabel: 'Specjalizacje & Blog',
    role: 'Edukacja & AEO',
    x: 410,
    y: 105,
    routes: [
      { href: '/proktologia', label: '/proktologia' },
      { href: '/flebologia', label: '/flebologia' },
      { href: '/chirurgia', label: '/chirurgia' },
      { href: '/medycyna-estetyczna', label: '/medycyna-estetyczna' },
      { href: '/blog', label: '/blog' },
      { href: '/wiedza', label: '/wiedza' },
      { href: '/diagnostyka-skory-warszawa', label: '/diagnostyka-skory-warszawa' },
    ],
    uxHint: 'Artykuły pacjenckie (hemoroidy LHP, przetoka okołoodbytnicza, mikrobiom) budują zaufanie przed przejściem do cennika i rezerwacji.',
  },
  {
    id: 'sklep',
    label: 'Sklep CML & Koszyk',
    shortLabel: 'Sklep CML',
    role: 'Pakiety & Preparaty',
    x: 410,
    y: 315,
    routes: [
      { href: '/sklep', label: '/sklep (Katalog CML)' },
      { href: '/sklep/koszyk', label: '/sklep/koszyk' },
      { href: '/sklep/podsumowanie', label: '/sklep/podsumowanie' },
      { href: '/magazyn', label: '/magazyn' },
    ],
    uxHint: 'Monitoruje przejścia z Landing Pages do Sklepu oraz ze Sklepu do Strefy Pacjenta (zestawy pooperacyjne i konsultacje przedpłacone).',
  },
  {
    id: 'strefa_pacjenta',
    label: 'Strefa Pacjenta & Gojenie',
    shortLabel: 'Strefa Pacjenta',
    role: 'Przygotowanie & Opieka',
    x: 705,
    y: 315,
    routes: [
      { href: '/strefa-pacjenta', label: '/strefa-pacjenta' },
      { href: '/pacjent', label: '/pacjent' },
      { href: '/prowadzenie-gojenia', label: '/prowadzenie-gojenia' },
      { href: '/akceleracja-gojenia', label: '/akceleracja-gojenia' },
      { href: '/dokumenty-przed-zabiegiem', label: '/dokumenty-przed-zabiegiem' },
    ],
    uxHint: 'Most pomiędzy Sklepem a Cennikiem — tutaj pacjent sprawdza gojenie, przygotowanie i dokumenty przed decyzją o wizycie.',
  },
  {
    id: 'cennik',
    label: 'Cennik (26 usług)',
    shortLabel: 'Cenniki',
    role: 'Weryfikacja kosztu',
    x: 705,
    y: 105,
    routes: [{ href: '/cennik', label: '/cennik (26 pozycji)' }],
    uxHint: 'Krytyczny punkt decyzyjny: jeśli pacjenci rezygnują na /cennik, warto doprecyzować opis tego, co zawiera cena konsultacji lub zabiegu.',
  },
  {
    id: 'rezerwacja',
    label: 'Rezerwacja & ZnanyLekarz',
    shortLabel: 'Rezerwacja / Kontakt',
    role: 'Konwersja wizyty',
    x: 965,
    y: 210,
    routes: [
      { href: '/rezerwacja', label: '/rezerwacja' },
      { href: '/konsultacja', label: '/konsultacja' },
      { href: '/e-wizyty', label: '/e-wizyty' },
      { href: '/teleporady', label: '/teleporady' },
      { href: '/kontakt', label: '/kontakt' },
    ],
    uxHint: 'Cel końcowy przepływu (rezerwacja wizyty, formularz lub kliknięcie telefonu / ZnanyLekarz).',
  },
];

const FLOW_EDGES: MindEdgeDef[] = [
  {
    id: 'edge-lp-sklep',
    from: 'landing_pages',
    to: 'sklep',
    bidirectional: true,
    label: 'LP ↔ Sklep',
    category: 'lp_sklep',
    priorityHighlight: true,
    description: 'Przejścia pomiędzy Landing Page (Proktologia, Flebologia, Chirurgia, Estetyka) a Sklepem CML i koszykiem.',
  },
  {
    id: 'edge-sklep-strefa',
    from: 'sklep',
    to: 'strefa_pacjenta',
    bidirectional: true,
    label: 'Sklep ↔ Strefa Pacjenta',
    category: 'sklep_strefa',
    priorityHighlight: true,
    description: 'Przejścia pomiędzy Sklepem (zestawy pooperacyjne i konsultacje) a Strefą Pacjenta i prowadzeniem gojenia.',
  },
  {
    id: 'edge-strefa-cennik',
    from: 'strefa_pacjenta',
    to: 'cennik',
    bidirectional: true,
    label: 'Strefa Pacjenta ↔ Cennik',
    category: 'strefa_cennik',
    priorityHighlight: true,
    description: 'Przejścia pomiędzy Strefą Pacjenta (przygotowanie, dokumenty, gojenie) a Cennikiem 26 usług.',
  },
  {
    id: 'edge-home-spec',
    from: 'home',
    to: 'specjalizacje',
    label: 'Start → Specjalizacje',
    category: 'core',
    description: 'Ruch ze strony głównej do kart specjalizacji i artykułów pacjenckich.',
  },
  {
    id: 'edge-home-lp',
    from: 'home',
    to: 'landing_pages',
    label: 'Start → LP',
    category: 'core',
    description: 'Przejście z ekranu głównego do dedykowanych stron docelowych.',
  },
  {
    id: 'edge-lp-spec',
    from: 'landing_pages',
    to: 'specjalizacje',
    label: 'LP → Wiedza / Blog',
    category: 'core',
    description: 'Pacjenci z kampanii poszukujący głębszych informacji medycznych.',
  },
  {
    id: 'edge-spec-cennik',
    from: 'specjalizacje',
    to: 'cennik',
    label: 'Specjalizacje → Cennik',
    category: 'core',
    description: 'Przejście po lekturze artykułu lub opisu zabiegu do weryfikacji cen.',
  },
  {
    id: 'edge-cennik-rez',
    from: 'cennik',
    to: 'rezerwacja',
    label: 'Cennik → Rezerwacja',
    category: 'core',
    description: 'Konwersja z Cennika bezpośrednio do kalendarza rezerwacji / ZnanyLekarz.',
  },
  {
    id: 'edge-strefa-rez',
    from: 'strefa_pacjenta',
    to: 'rezerwacja',
    label: 'Strefa → Rezerwacja',
    category: 'core',
    description: 'Przejście ze Strefy Pacjenta do rezerwacji konsultacji lub e-wizyty.',
  },
];

function computeCurve(from: MindNodeDef, to: MindNodeDef): { path: string; midX: number; midY: number } {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const cx1 = from.x + dx * 0.45;
  const cy1 = from.y + dy * 0.12;
  const cx2 = from.x + dx * 0.55;
  const cy2 = to.y - dy * 0.12;
  return {
    path: `M ${from.x} ${from.y} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${to.x} ${to.y}`,
    midX: (from.x + to.x) / 2,
    midY: (from.y + to.y) / 2 - (Math.abs(dy) < 20 ? 16 : 0),
  };
}

export default function PatientFlowMindMap({ compact = false }: { compact?: boolean }) {
  const [telemetry, setTelemetry] = useState<MindMapTelemetryPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<FilterMode>('all');
  const [selectedNodeId, setSelectedNodeId] = useState<FlowStageKey | null>('landing_pages');
  const [selectedEdgeId, setSelectedEdgeId] = useState<string | null>(null);

  const loadTelemetry = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/analytics/engagement?scope=mindmap', { cache: 'no-store' });
      if (res.ok) {
        const data = (await res.json()) as MindMapTelemetryPayload;
        setTelemetry(data);
      }
    } catch {
      // keep zero baseline
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadTelemetry();
  }, [loadTelemetry]);

  const stageMap = useMemo(() => {
    const map = new Map<FlowStageKey, StageStatRow>();
    for (const row of telemetry?.stageStats ?? []) {
      map.set(row.stage, row);
    }
    return map;
  }, [telemetry]);

  const getEdgeCount = useCallback(
    (edge: MindEdgeDef): { forward: number; backward: number; total: number } => {
      const list = telemetry?.stageTransitions ?? [];
      const forward = list.find((t) => t.from === edge.from && t.to === edge.to)?.count ?? 0;
      const backward = edge.bidirectional
        ? list.find((t) => t.from === edge.to && t.to === edge.from)?.count ?? 0
        : 0;
      return { forward, backward, total: forward + backward };
    },
    [telemetry]
  );

  const nodeById = useMemo(() => new Map(FLOW_NODES.map((n) => [n.id, n])), []);

  const selectedNode = selectedNodeId ? nodeById.get(selectedNodeId) ?? null : null;
  const selectedNodeStats = selectedNodeId ? stageMap.get(selectedNodeId) ?? null : null;
  const selectedEdge = selectedEdgeId ? FLOW_EDGES.find((e) => e.id === selectedEdgeId) ?? null : null;

  const summary = telemetry?.summary ?? {
    totalVisits: 0,
    totalClicks: 0,
    totalCtaClicks: 0,
    overallPathCtrPct: 0,
    avgDwellSec: 0,
    avgAttentionSec: 0,
    avgScrollPct: 0,
    totalExits: 0,
    avgExitSec: 0,
    dropOffRatePct: 0,
  };

  const lpToSklep = getEdgeCount(FLOW_EDGES[0]);
  const sklepToStrefa = getEdgeCount(FLOW_EDGES[1]);
  const strefaToCennik = getEdgeCount(FLOW_EDGES[2]);

  return (
    <section className={`shop-stage-bg rounded-3xl ${compact ? 'p-4 sm:p-5' : 'p-5 sm:p-6'} text-[#f1f3f5] space-y-5`}>
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#d4af37]/20 pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3 py-0.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#e7c667]">
              <GitBranch className="h-3.5 w-3.5" />
              Mapa Myśli Przepływów · Telemetria Ruchu Na Żywo
            </span>
            <span className="shop-alu-inset rounded-full px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
              {summary.totalVisits > 0
                ? `● Aktywny ruch: ${summary.totalVisits} wejść`
                : '● Stan startowy: 0 wejść (przed indeksacją)'}
            </span>
          </div>
          <h2 className="mt-2 font-[family-name:var(--font-fraunces)] text-xl font-semibold text-white">
            Realne przepływy na stronie BM Clinic: LP ↔ Sklep ↔ Strefa Pacjenta ↔ Cennik
          </h2>
          <p className="mt-1 text-xs text-slate-300">
            Wyłącznie aktywne gałęzie obecne na serwerze (usunięto nieistniejące ścieżki). Kliknij dowolny węzeł lub strzałkę przepływu, aby zobaczyć przejścia, głębokość scrollu, czas skupienia i miejsca rezygnacji pacjentów.
          </p>
        </div>

        <button
          type="button"
          disabled={loading}
          onClick={() => void loadTelemetry()}
          className="shop-alu-btn inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition disabled:opacity-50"
        >
          <RefreshCw className={`h-3.5 w-3.5 text-[#e7c667] ${loading ? 'animate-spin' : ''}`} />
          Odśwież telemetrię
        </button>
      </div>

      {/* 4 Key Transition & Drop-off Quick Cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <button
          type="button"
          onClick={() => {
            setFilter(filter === 'lp_sklep' ? 'all' : 'lp_sklep');
            setSelectedEdgeId('edge-lp-sklep');
            setSelectedNodeId(null);
          }}
          className={`shop-alu-card rounded-2xl p-3.5 text-left transition cursor-pointer ${
            filter === 'lp_sklep' ? 'ring-1 ring-[#e7c667]' : ''
          }`}
        >
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.12em] text-[#e7c667]">
            <span className="flex items-center gap-1.5 font-semibold">
              <ShoppingBag className="h-3.5 w-3.5" /> LP ↔ Sklep
            </span>
            <ArrowRight className="h-3.5 w-3.5" />
          </div>
          <p className="mt-1.5 text-2xl font-bold text-white">{lpToSklep.total}</p>
          <p className="mt-0.5 text-[11px] text-slate-400">
            LP→Sklep: {lpToSklep.forward} · Sklep→LP: {lpToSklep.backward}
          </p>
        </button>

        <button
          type="button"
          onClick={() => {
            setFilter(filter === 'sklep_strefa' ? 'all' : 'sklep_strefa');
            setSelectedEdgeId('edge-sklep-strefa');
            setSelectedNodeId(null);
          }}
          className={`shop-alu-card rounded-2xl p-3.5 text-left transition cursor-pointer ${
            filter === 'sklep_strefa' ? 'ring-1 ring-[#e7c667]' : ''
          }`}
        >
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.12em] text-[#e7c667]">
            <span className="flex items-center gap-1.5 font-semibold">
              <UserCheck className="h-3.5 w-3.5" /> Sklep ↔ Strefa Pacjenta
            </span>
            <ArrowRight className="h-3.5 w-3.5" />
          </div>
          <p className="mt-1.5 text-2xl font-bold text-white">{sklepToStrefa.total}</p>
          <p className="mt-0.5 text-[11px] text-slate-400">
            Sklep→Strefa: {sklepToStrefa.forward} · Strefa→Sklep: {sklepToStrefa.backward}
          </p>
        </button>

        <button
          type="button"
          onClick={() => {
            setFilter(filter === 'strefa_cennik' ? 'all' : 'strefa_cennik');
            setSelectedEdgeId('edge-strefa-cennik');
            setSelectedNodeId(null);
          }}
          className={`shop-alu-card rounded-2xl p-3.5 text-left transition cursor-pointer ${
            filter === 'strefa_cennik' ? 'ring-1 ring-[#e7c667]' : ''
          }`}
        >
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.12em] text-[#e7c667]">
            <span className="flex items-center gap-1.5 font-semibold">
              <Wallet className="h-3.5 w-3.5" /> Strefa Pacjenta ↔ Cennik
            </span>
            <ArrowRight className="h-3.5 w-3.5" />
          </div>
          <p className="mt-1.5 text-2xl font-bold text-white">{strefaToCennik.total}</p>
          <p className="mt-0.5 text-[11px] text-slate-400">
            Strefa→Cennik: {strefaToCennik.forward} · Cennik→Strefa: {strefaToCennik.backward}
          </p>
        </button>

        <button
          type="button"
          onClick={() => setFilter(filter === 'dropoffs' ? 'all' : 'dropoffs')}
          className={`shop-alu-card rounded-2xl p-3.5 text-left transition cursor-pointer ${
            filter === 'dropoffs' ? 'ring-1 ring-rose-400' : ''
          }`}
        >
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.12em] text-rose-300">
            <span className="flex items-center gap-1.5 font-semibold">
              <LogOut className="h-3.5 w-3.5" /> Rezygnacje &amp; Uwaga
            </span>
            <AlertTriangle className="h-3.5 w-3.5" />
          </div>
          <p className="mt-1.5 text-2xl font-bold text-white">
            {summary.dropOffRatePct}%{' '}
            <span className="text-xs font-normal text-slate-400">({summary.totalExits} wyjść)</span>
          </p>
          <p className="mt-0.5 text-[11px] text-slate-400">
            Śr. skupienie: {summary.avgAttentionSec}s · Scroll: {summary.avgScrollPct}%
          </p>
        </button>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="shop-alu-inset inline-flex flex-wrap rounded-xl p-1 text-xs font-semibold">
          {(
            [
              ['all', 'Wszystkie przepływy'],
              ['lp_sklep', 'LP ↔ Sklep'],
              ['sklep_strefa', 'Sklep ↔ Strefa Pacjenta'],
              ['strefa_cennik', 'Strefa ↔ Cennik'],
              ['dropoffs', 'Punkty rezygnacji i utraty uwagi'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`rounded-lg px-3 py-1.5 transition cursor-pointer ${
                filter === key
                  ? key === 'dropoffs'
                    ? 'bg-rose-500/25 text-rose-200 border border-rose-400/40'
                    : 'shop-gold-cta text-[#14120d]'
                  : 'text-slate-400 hover:text-[#e7c667]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#e7c667]" /> Kluczowe przejście (LP/Sklep/Strefa/Cennik)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" /> Wysokie ryzyko rezygnacji / spadku uwagi
          </span>
        </div>
      </div>

      {/* Interactive SVG Flow MindMap */}
      <div className="shop-alu-card overflow-x-auto rounded-2xl p-3 sm:p-4">
        <svg viewBox="0 0 1100 430" className="min-w-[820px] w-full h-auto">
          <defs>
            <linearGradient id="mmBgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#060910" />
              <stop offset="50%" stopColor="#03050a" />
              <stop offset="100%" stopColor="#0a0e17" />
            </linearGradient>
            <linearGradient id="mmGoldEdge" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#c89f37" />
              <stop offset="50%" stopColor="#f3dc92" />
              <stop offset="100%" stopColor="#e7c667" />
            </linearGradient>
            <linearGradient id="mmNodeBg" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0d111a" />
              <stop offset="100%" stopColor="#04060b" />
            </linearGradient>
            <marker id="mmArrowGold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#e7c667" />
            </marker>
            <marker id="mmArrowMuted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b" />
            </marker>
          </defs>

          <rect x="4" y="4" width="1092" height="422" rx="18" fill="url(#mmBgGrad)" stroke="rgba(212,175,55,0.18)" />

          {/* Subtle stage lane captions */}
          <text x="115" y="34" textAnchor="middle" fill="#94a3b8" fontSize="10" letterSpacing="1.6">
            ETAP 1 · WEJŚCIE &amp; LP
          </text>
          <text x="410" y="34" textAnchor="middle" fill="#94a3b8" fontSize="10" letterSpacing="1.6">
            ETAP 2 · WIEDZA &amp; SKLEP
          </text>
          <text x="705" y="34" textAnchor="middle" fill="#94a3b8" fontSize="10" letterSpacing="1.6">
            ETAP 3 · STREFA &amp; CENNIK
          </text>
          <text x="965" y="34" textAnchor="middle" fill="#e7c667" fontSize="10" letterSpacing="1.6">
            ETAP 4 · REZERWACJA
          </text>

          {/* Flow transition edges */}
          {FLOW_EDGES.map((edge) => {
            const fromNode = nodeById.get(edge.from)!;
            const toNode = nodeById.get(edge.to)!;
            const { path, midX, midY } = computeCurve(fromNode, toNode);
            const counts = getEdgeCount(edge);
            const isHighlighted =
              selectedEdgeId === edge.id ||
              (filter === 'all' && edge.priorityHighlight) ||
              (filter !== 'all' && filter !== 'dropoffs' && edge.category === filter);
            const isDimmed =
              (filter !== 'all' && filter !== 'dropoffs' && edge.category !== filter) ||
              filter === 'dropoffs';

            return (
              <g
                key={edge.id}
                onClick={() => {
                  setSelectedEdgeId(edge.id);
                  setSelectedNodeId(null);
                }}
                className="cursor-pointer"
                opacity={isDimmed ? 0.22 : 1}
              >
                <path
                  d={path}
                  fill="none"
                  stroke={isHighlighted ? 'url(#mmGoldEdge)' : 'rgba(148,163,184,0.38)'}
                  strokeWidth={isHighlighted ? 3 : 1.7}
                  strokeDasharray={counts.total > 0 ? undefined : '6 5'}
                  markerEnd={isHighlighted ? 'url(#mmArrowGold)' : 'url(#mmArrowMuted)'}
                  markerStart={
                    edge.bidirectional
                      ? isHighlighted
                        ? 'url(#mmArrowGold)'
                        : 'url(#mmArrowMuted)'
                      : undefined
                  }
                />
                <path d={path} fill="none" stroke="transparent" strokeWidth="18" />

                <g transform={`translate(${midX}, ${midY})`}>
                  <rect
                    x="-62"
                    y="-12"
                    width="124"
                    height="24"
                    rx="12"
                    fill={isHighlighted ? '#120f07' : '#080b12'}
                    stroke={isHighlighted ? '#e7c667' : 'rgba(148,163,184,0.32)'}
                    strokeWidth={selectedEdgeId === edge.id ? 1.8 : 1}
                  />
                  <text
                    x="0"
                    y="4"
                    textAnchor="middle"
                    fill={isHighlighted ? '#f3dc92' : '#cbd5e1'}
                    fontSize="9.5"
                    fontWeight="600"
                  >
                    {edge.label} · {counts.total}
                  </text>
                </g>
              </g>
            );
          })}

          {/* Flow MindMap Nodes */}
          {FLOW_NODES.map((node) => {
            const st = stageMap.get(node.id);
            const visits = st?.visits ?? 0;
            const dropPct = st?.dropOffRatePct ?? 0;
            const avgAtt = st?.avgAttentionSec ?? 0;
            const avgScroll = st?.avgScrollPct ?? 0;
            const isRisk = Boolean(st?.attentionLossRisk);
            const isSelected = selectedNodeId === node.id;
            const borderStroke = isRisk
              ? '#fb7185'
              : isSelected
                ? '#f3dc92'
                : 'rgba(212,175,55,0.42)';

            return (
              <g
                key={node.id}
                transform={`translate(${node.x - 92}, ${node.y - 54})`}
                onClick={() => {
                  setSelectedNodeId(node.id);
                  setSelectedEdgeId(null);
                }}
                className="cursor-pointer"
              >
                <rect
                  x="0"
                  y="0"
                  width="184"
                  height="108"
                  rx="16"
                  fill="url(#mmNodeBg)"
                  stroke={borderStroke}
                  strokeWidth={isSelected || isRisk ? 2 : 1.2}
                />
                <line x1="16" y1="1.5" x2="168" y2="1.5" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />

                <text x="12" y="20" fill="#e7c667" fontSize="8.5" fontWeight="700" letterSpacing="0.8">
                  {node.role.toUpperCase()}
                </text>

                <circle
                  cx="168"
                  cy="17"
                  r="4.5"
                  fill={isRisk ? '#fb7185' : visits > 0 ? '#34d399' : '#64748b'}
                />

                <text x="12" y="38" fill="#f8fafc" fontSize="12" fontWeight="700">
                  {node.shortLabel}
                </text>

                <text x="12" y="56" fill="#cbd5e1" fontSize="9.5">
                  Wejścia: {visits} · Skupienie: {avgAtt}s
                </text>

                <rect x="12" y="66" width="160" height="5" rx="2.5" fill="rgba(255,255,255,0.08)" />
                <rect
                  x="12"
                  y="66"
                  width={Math.max(visits > 0 ? 8 : 0, Math.round((avgScroll / 100) * 160))}
                  height="5"
                  rx="2.5"
                  fill={isRisk ? '#fb7185' : '#e7c667'}
                />

                <text x="12" y="88" fill={isRisk ? '#fda4af' : '#94a3b8'} fontSize="9">
                  {isRisk
                    ? `⚠ Rezygnacja ${dropPct}% · Scroll ${avgScroll}%`
                    : `Rezygnacje: ${dropPct}% · Scroll: ${avgScroll}%`}
                </text>
                <text x="12" y="100" fill="#64748b" fontSize="8">
                  {node.routes.length} aktywnych tras na serwerze
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Interactive Inspector Panel (Node or Transition) */}
      <div className="shop-alu-card rounded-2xl p-4 sm:p-5">
        {selectedEdge ? (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#e7c667]" />
                <h3 className="text-sm font-semibold text-white">
                  Przejście na mapie myśli: {selectedEdge.label}
                </h3>
              </div>
              <span className="shop-alu-inset rounded-full px-3 py-1 font-mono text-xs text-[#e7c667]">
                Łącznie przejść: {getEdgeCount(selectedEdge).total}
              </span>
            </div>
            <p className="text-xs text-slate-300">{selectedEdge.description}</p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="shop-alu-inset rounded-xl p-3 text-xs">
                <p className="text-[11px] uppercase tracking-[0.12em] text-slate-400">
                  Kierunek główny ({nodeById.get(selectedEdge.from)?.shortLabel} → {nodeById.get(selectedEdge.to)?.shortLabel})
                </p>
                <p className="mt-1 text-xl font-bold text-[#e7c667]">{getEdgeCount(selectedEdge).forward}</p>
              </div>
              {selectedEdge.bidirectional && (
                <div className="shop-alu-inset rounded-xl p-3 text-xs">
                  <p className="text-[11px] uppercase tracking-[0.12em] text-slate-400">
                    Kierunek powrotny ({nodeById.get(selectedEdge.to)?.shortLabel} → {nodeById.get(selectedEdge.from)?.shortLabel})
                  </p>
                  <p className="mt-1 text-xl font-bold text-slate-100">{getEdgeCount(selectedEdge).backward}</p>
                </div>
              )}
            </div>
          </div>
        ) : selectedNode ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#e7c667]">
                  Inspektor gałęzi · {selectedNode.role}
                </p>
                <h3 className="mt-0.5 text-base font-semibold text-white">{selectedNode.label}</h3>
                <p className="mt-1 text-xs text-slate-300">{selectedNode.uxHint}</p>
              </div>
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="shop-alu-inset inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5">
                  <Eye className="h-3.5 w-3.5 text-[#e7c667]" />
                  Skupienie: <strong className="text-white">{selectedNodeStats?.avgAttentionSec ?? 0}s</strong>
                </span>
                <span className="shop-alu-inset inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5">
                  <MousePointerClick className="h-3.5 w-3.5 text-[#e7c667]" />
                  CTR CTA: <strong className="text-white">{selectedNodeStats?.ctrPct ?? 0}%</strong>
                </span>
                <span className="shop-alu-inset inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5">
                  <LogOut className="h-3.5 w-3.5 text-rose-300" />
                  Rezygnacje: <strong className="text-rose-200">{selectedNodeStats?.dropOffRatePct ?? 0}%</strong>
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
              <div className="shop-alu-inset rounded-xl p-3.5 space-y-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                  Aktywne podstrony tej gałęzi na serwerze ({selectedNode.routes.length})
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedNode.routes.map((r) => (
                    <Link
                      key={r.href}
                      href={r.href}
                      className="shop-alu-btn inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition"
                    >
                      <Compass className="h-3 w-3 text-[#e7c667]" />
                      {r.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="shop-alu-inset rounded-xl p-3.5 space-y-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                  Gdzie pacjenci tracą zainteresowanie (pomijane sekcje &amp; wyjścia)
                </p>
                {selectedNodeStats?.topIgnoredSections && selectedNodeStats.topIgnoredSections.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {selectedNodeStats.topIgnoredSections.map((sec) => (
                      <span
                        key={sec.section}
                        className="rounded-lg border border-rose-400/30 bg-rose-500/10 px-2.5 py-1 text-xs text-rose-200"
                      >
                        {sec.section} · pominięto {sec.count}×
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-400">
                    Brak zarejestrowanych porzuceń sekcji (0 — dane wypełnią się automatycznie po starcie realnego ruchu z telemetrii).
                  </p>
                )}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
