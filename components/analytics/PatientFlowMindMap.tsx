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

type AnchorSide = 'left' | 'right' | 'top' | 'bottom';

interface MindNodeDef {
  id: FlowStageKey;
  label: string;
  shortLabel: string;
  role: string;
  x: number;
  y: number;
  isStart?: boolean;
  routes: Array<{ href: string; label: string }>;
  uxHint: string;
}

interface MindEdgeDef {
  id: string;
  from: FlowStageKey;
  to: FlowStageKey;
  fromAnchor: AnchorSide;
  toAnchor: AnchorSide;
  bidirectional?: boolean;
  label: string;
  category: 'lp_sklep' | 'sklep_strefa' | 'strefa_cennik' | 'core';
  priorityHighlight?: boolean;
  curveBendY?: number;
  labelOffsetX?: number;
  labelOffsetY?: number;
  description: string;
}

const NODE_W = 192;
const NODE_H = 110;
const HALF_W = NODE_W / 2;
const HALF_H = NODE_H / 2;

const FLOW_NODES: MindNodeDef[] = [
  {
    id: 'landing_pages',
    label: 'Landing Pages (START)',
    shortLabel: 'Landing Pages',
    role: 'START · WEJŚCIE 1',
    x: 130,
    y: 120,
    isStart: true,
    routes: [
      { href: '/lp', label: '/lp (Hub 4 LP)' },
      { href: '/lp/proktologia', label: '/lp/proktologia' },
      { href: '/lp/flebologia', label: '/lp/flebologia' },
      { href: '/lp/chirurgia-ogolna', label: '/lp/chirurgia-ogolna' },
      { href: '/lp/medycyna-estetyczna', label: '/lp/medycyna-estetyczna' },
      { href: '/proktologia/dla-kierowcow', label: '/proktologia/dla-kierowcow' },
    ],
    uxHint: 'Punkt startowy przepływu (ruch z reklam Google Ads i SEO). Kieruje pacjentów do Sklepu CML (konsultacje/zestawy) lub do Bloga po pogłębioną wiedzę.',
  },
  {
    id: 'blog',
    label: 'Blog & Artykuły Pacjenckie',
    shortLabel: 'Blog & Artykuły',
    role: 'WEJŚCIE 2 · BLOG',
    x: 130,
    y: 345,
    routes: [
      { href: '/blog', label: '/blog (Artykuły)' },
      { href: '/wiedza', label: '/wiedza' },
      { href: '/proktologia', label: '/proktologia' },
      { href: '/flebologia', label: '/flebologia' },
      { href: '/chirurgia', label: '/chirurgia' },
      { href: '/medycyna-estetyczna', label: '/medycyna-estetyczna' },
      { href: '/diagnostyka-skory-warszawa', label: '/diagnostyka-skory-warszawa' },
    ],
    uxHint: 'Logiczny przepływ z Bloga prowadzi bezpośrednio do Strefy Pacjenta (przygotowanie, gojenie, dokumenty), a nie bezpośrednio do cennika.',
  },
  {
    id: 'sklep',
    label: 'Sklep CML & Koszyk',
    shortLabel: 'Sklep CML',
    role: 'ETAP 2A · SKLEP',
    x: 470,
    y: 120,
    routes: [
      { href: '/sklep', label: '/sklep (Katalog CML)' },
      { href: '/sklep/koszyk', label: '/sklep/koszyk' },
      { href: '/sklep/podsumowanie', label: '/sklep/podsumowanie' },
      { href: '/magazyn', label: '/magazyn' },
    ],
    uxHint: 'Przejścia LP ↔ Sklep (pakiety i zestawy pooperacyjne) oraz Sklep ↔ Strefa Pacjenta. Z Cennika pacjenci również wracają do koszyka (/sklep/koszyk).',
  },
  {
    id: 'strefa_pacjenta',
    label: 'Strefa Pacjenta & Gojenie',
    shortLabel: 'Strefa Pacjenta',
    role: 'ETAP 2B · OPIEKA',
    x: 470,
    y: 345,
    routes: [
      { href: '/strefa-pacjenta', label: '/strefa-pacjenta' },
      { href: '/pacjent', label: '/pacjent' },
      { href: '/prowadzenie-gojenia', label: '/prowadzenie-gojenia' },
      { href: '/akceleracja-gojenia', label: '/akceleracja-gojenia' },
      { href: '/dokumenty-przed-zabiegiem', label: '/dokumenty-przed-zabiegiem' },
    ],
    uxHint: 'Centralny węzeł zaufania: łączy Blog → Strefa Pacjenta oraz Sklep ↔ Strefa Pacjenta, a dalej prowadzi do Cennika (26 usług) lub bezpośrednio do Rezerwacji.',
  },
  {
    id: 'cennik',
    label: 'Cennik (26 usług)',
    shortLabel: 'Cenniki',
    role: 'ETAP 3 · KOSZT',
    x: 785,
    y: 232,
    routes: [{ href: '/cennik', label: '/cennik (26 pozycji)' }],
    uxHint: 'Punkt weryfikacji ceny: pacjenci wchodzą ze Strefy Pacjenta, a wychodzą do Rezerwacji (/rezerwacja, /e-wizyty) lub do Sklepu/Koszyka (/sklep/koszyk).',
  },
  {
    id: 'rezerwacja',
    label: 'Rezerwacja & ZnanyLekarz',
    shortLabel: 'Rezerwacja / Wizyta',
    role: 'ETAP 4 · KONWERSJA',
    x: 1030,
    y: 232,
    routes: [
      { href: '/rezerwacja', label: '/rezerwacja' },
      { href: '/konsultacja', label: '/konsultacja' },
      { href: '/e-wizyty', label: '/e-wizyty' },
      { href: '/teleporady', label: '/teleporady' },
      { href: '/kontakt', label: '/kontakt' },
    ],
    uxHint: 'Cel końcowy przepływu: umówienie wizyty (ZnanyLekarz / formularz / e-wizyta / telefon).',
  },
];

const FLOW_EDGES: MindEdgeDef[] = [
  {
    id: 'edge-lp-sklep',
    from: 'landing_pages',
    to: 'sklep',
    fromAnchor: 'right',
    toAnchor: 'left',
    bidirectional: true,
    label: 'LP ↔ Sklep',
    category: 'lp_sklep',
    priorityHighlight: true,
    labelOffsetY: -18,
    description: 'Przejścia pomiędzy Landing Page (start przepływu) a Sklepem CML i koszykiem zabiegowym.',
  },
  {
    id: 'edge-lp-blog',
    from: 'landing_pages',
    to: 'blog',
    fromAnchor: 'bottom',
    toAnchor: 'top',
    label: 'LP → Blog',
    category: 'core',
    labelOffsetX: -52,
    description: 'Pacjenci z Landing Page przechodzący na Blog po szczegółowe wyjaśnienie zabiegu przed decyzją.',
  },
  {
    id: 'edge-blog-strefa',
    from: 'blog',
    to: 'strefa_pacjenta',
    fromAnchor: 'right',
    toAnchor: 'left',
    label: 'Blog → Strefa Pacjenta',
    category: 'core',
    priorityHighlight: true,
    labelOffsetY: 18,
    description: 'Realny przepływ z artykułów Bloga (/blog/[slug] → /strefa-pacjenta): przygotowanie do zabiegu i protokół gojenia.',
  },
  {
    id: 'edge-sklep-strefa',
    from: 'sklep',
    to: 'strefa_pacjenta',
    fromAnchor: 'bottom',
    toAnchor: 'top',
    bidirectional: true,
    label: 'Sklep ↔ Strefa',
    category: 'sklep_strefa',
    priorityHighlight: true,
    labelOffsetX: 64,
    description: 'Przejścia pomiędzy Sklepem (zestawy pooperacyjne i konsultacje) a Strefą Pacjenta i prowadzeniem gojenia.',
  },
  {
    id: 'edge-strefa-cennik',
    from: 'strefa_pacjenta',
    to: 'cennik',
    fromAnchor: 'right',
    toAnchor: 'left',
    bidirectional: true,
    label: 'Strefa ↔ Cennik',
    category: 'strefa_cennik',
    priorityHighlight: true,
    curveBendY: 22,
    labelOffsetY: 20,
    description: 'Przejścia pomiędzy Strefą Pacjenta (przygotowanie, dokumenty, gojenie) a Cennikiem 26 usług.',
  },
  {
    id: 'edge-cennik-sklep',
    from: 'cennik',
    to: 'sklep',
    fromAnchor: 'left',
    toAnchor: 'right',
    label: 'Cennik → Sklep/Koszyk',
    category: 'lp_sklep',
    curveBendY: -22,
    labelOffsetY: -20,
    description: 'Realny link z /cennik do /sklep/koszyk (przedpłata konsultacji lub pakietu zabiegowego).',
  },
  {
    id: 'edge-cennik-rez',
    from: 'cennik',
    to: 'rezerwacja',
    fromAnchor: 'right',
    toAnchor: 'left',
    label: 'Cennik → Rezerwacja',
    category: 'core',
    priorityHighlight: true,
    labelOffsetY: -20,
    description: 'Konwersja z Cennika bezpośrednio do kalendarza Rezerwacji / e-wizyt / ZnanyLekarz.',
  },
  {
    id: 'edge-strefa-rez',
    from: 'strefa_pacjenta',
    to: 'rezerwacja',
    fromAnchor: 'bottom',
    toAnchor: 'bottom',
    label: 'Strefa → Rezerwacja',
    category: 'core',
    curveBendY: 66,
    labelOffsetY: 46,
    description: 'Realny link ze Strefy Pacjenta bezpośrednio do rezerwacji wizyty kontrolnej lub konsultacji.',
  },
];

function getAnchorPoint(node: MindNodeDef, side: AnchorSide, pad = 9): { x: number; y: number } {
  switch (side) {
    case 'right':
      return { x: node.x + HALF_W + pad, y: node.y };
    case 'left':
      return { x: node.x - HALF_W - pad, y: node.y };
    case 'top':
      return { x: node.x, y: node.y - HALF_H - pad };
    case 'bottom':
      return { x: node.x, y: node.y + HALF_H + pad };
  }
}

function buildEdgePath(from: MindNodeDef, to: MindNodeDef, edge: MindEdgeDef): { path: string; midX: number; midY: number } {
  const p1 = getAnchorPoint(from, edge.fromAnchor, 8);
  const p2 = getAnchorPoint(to, edge.toAnchor, 10);
  const bendY = edge.curveBendY ?? 0;

  let path: string;
  if (edge.fromAnchor === 'bottom' && edge.toAnchor === 'bottom') {
    const controlY = Math.max(p1.y, p2.y) + Math.max(55, bendY);
    path = `M ${p1.x} ${p1.y} C ${p1.x + 60} ${controlY}, ${p2.x - 60} ${controlY}, ${p2.x} ${p2.y}`;
  } else if (edge.fromAnchor === 'bottom' && edge.toAnchor === 'top') {
    const midY = (p1.y + p2.y) / 2;
    path = `M ${p1.x} ${p1.y} C ${p1.x} ${midY}, ${p2.x} ${midY}, ${p2.x} ${p2.y}`;
  } else {
    const dx = p2.x - p1.x;
    const c1x = p1.x + dx * 0.42;
    const c2x = p2.x - dx * 0.42;
    path = `M ${p1.x} ${p1.y} C ${c1x} ${p1.y + bendY}, ${c2x} ${p2.y + bendY}, ${p2.x} ${p2.y}`;
  }

  return {
    path,
    midX: (p1.x + p2.x) / 2 + (edge.labelOffsetX ?? 0),
    midY: (p1.y + p2.y) / 2 + (edge.labelOffsetY ?? 0),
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
      // keep true-0 baseline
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
  const sklepToStrefa = getEdgeCount(FLOW_EDGES[3]);
  const strefaToCennik = getEdgeCount(FLOW_EDGES[4]);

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
            Realne przepływy: Landing Pages → Sklep / Blog → Strefa Pacjenta → Cennik → Rezerwacja
          </h2>
          <p className="mt-1 text-xs text-slate-300">
            Start od Landing Pages i Bloga (z Bloga logiczne przejście do Strefy Pacjenta, bez nielogicznego skoku do Cennika). Wyraźne strzałki wskazują kierunek przepływu, a wskaźniki na węzłach pokazują rezygnacje i utratę uwagi.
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
            <span className="h-2.5 w-2.5 rounded-full bg-[#e7c667]" /> Kierunek przepływu (strzałki + animowane punkty)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" /> Ryzyko rezygnacji / spadku uwagi
          </span>
        </div>
      </div>

      {/* Interactive SVG Flow MindMap */}
      <div className="shop-alu-card overflow-x-auto rounded-2xl p-3 sm:p-4">
        <svg viewBox="0 0 1160 495" className="min-w-[880px] w-full h-auto">
          <defs>
            <filter id="mmTealShadow" x="-16%" y="-18%" width="132%" height="150%">
              <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#021216" floodOpacity="0.72" />
            </filter>
            <linearGradient id="mmBgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#072228" />
              <stop offset="50%" stopColor="#0B3037" />
              <stop offset="100%" stopColor="#0f3f4c" />
            </linearGradient>
            <linearGradient id="mmGoldEdge" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#5ec2ce" />
              <stop offset="50%" stopColor="#b9f0f6" />
              <stop offset="100%" stopColor="#7cd4dd" />
            </linearGradient>
            <linearGradient id="mmNodeBg" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0B3037" />
              <stop offset="100%" stopColor="#134E5E" />
            </linearGradient>
            <linearGradient id="mmStartBg" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#134E5E" />
              <stop offset="100%" stopColor="#0B3037" />
            </linearGradient>
            <marker id="mmArrowGoldEnd" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="9" markerHeight="9" orient="auto">
              <path d="M 1 1.5 L 11 6 L 1 10.5 L 3.2 6 Z" fill="#b9f0f6" />
            </marker>
            <marker id="mmArrowGoldStart" viewBox="0 0 12 12" refX="2" refY="6" markerWidth="9" markerHeight="9" orient="auto">
              <path d="M 11 1.5 L 1 6 L 11 10.5 L 8.8 6 Z" fill="#7cd4dd" />
            </marker>
            <marker id="mmArrowSilverEnd" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="8" markerHeight="8" orient="auto">
              <path d="M 1 1.5 L 11 6 L 1 10.5 L 3.2 6 Z" fill="#8abec6" />
            </marker>
          </defs>

          <rect x="4" y="4" width="1152" height="487" rx="22" fill="url(#mmBgGrad)" stroke="rgba(165,225,232,0.28)" />

          {/* Stage lane headers */}
          <text x="130" y="34" textAnchor="middle" fill="#e7c667" fontSize="10.5" fontWeight="700" letterSpacing="1.6">
            ETAP 1 · START (LP &amp; BLOG)
          </text>
          <text x="470" y="34" textAnchor="middle" fill="#94a3b8" fontSize="10.5" fontWeight="600" letterSpacing="1.6">
            ETAP 2 · SKLEP &amp; STREFA PACJENTA
          </text>
          <text x="785" y="34" textAnchor="middle" fill="#94a3b8" fontSize="10.5" fontWeight="600" letterSpacing="1.6">
            ETAP 3 · CENNIK (26 USŁUG)
          </text>
          <text x="1030" y="34" textAnchor="middle" fill="#e7c667" fontSize="10.5" fontWeight="700" letterSpacing="1.6">
            ETAP 4 · REZERWACJA
          </text>

          {/* Subtle vertical lane dividers */}
          <line x1="295" y1="48" x2="295" y2="472" stroke="rgba(212,175,55,0.08)" strokeDasharray="4 6" />
          <line x1="630" y1="48" x2="630" y2="472" stroke="rgba(212,175,55,0.08)" strokeDasharray="4 6" />
          <line x1="905" y1="48" x2="905" y2="472" stroke="rgba(212,175,55,0.08)" strokeDasharray="4 6" />

          {/* Flow MindMap Nodes (rendered first, edges connect to outer borders with clear arrowheads) */}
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
              : isSelected || node.isStart
                ? 'rgba(195,242,248,0.72)'
                : 'rgba(165,225,232,0.38)';

            return (
              <g
                key={node.id}
                transform={`translate(${node.x - HALF_W}, ${node.y - HALF_H})`}
                onClick={() => {
                  setSelectedNodeId(node.id);
                  setSelectedEdgeId(null);
                }}
                className="cursor-pointer"
              >
                <rect
                  x="0"
                  y="0"
                  width={NODE_W}
                  height={NODE_H}
                  rx="36"
                  fill={node.isStart ? 'url(#mmStartBg)' : 'url(#mmNodeBg)'}
                  stroke={borderStroke}
                  strokeWidth={isSelected || isRisk || node.isStart ? 1.8 : 1.1}
                  filter="url(#mmTealShadow)"
                />
                <line x1="34" y1="1.5" x2={NODE_W - 34} y2="1.5" stroke="rgba(210,245,250,0.24)" strokeWidth="1" />

                <text x="20" y="22" fill="#9ad8e0" fontSize="8" fontWeight="600" letterSpacing="1.6">
                  {node.role}
                </text>

                <circle
                  cx={NODE_W - 16}
                  cy="17"
                  r="4.5"
                  fill={isRisk ? '#fb7185' : visits > 0 ? '#34d399' : '#64748b'}
                />

                <text x="20" y="41" fill="#e8f8fa" fontSize="12" fontWeight="600" letterSpacing="0.6">
                  {node.shortLabel}
                </text>

                <text x="20" y="58" fill="#b4dce2" fontSize="9.5">
                  Wejścia: {visits} · Skupienie: {avgAtt}s
                </text>

                <rect x="20" y="68" width={NODE_W - 40} height="5" rx="2.5" fill="rgba(255,255,255,0.10)" />
                <rect
                  x="20"
                  y="68"
                  width={Math.max(visits > 0 ? 8 : 0, Math.round((avgScroll / 100) * (NODE_W - 40)))}
                  height="5"
                  rx="2.5"
                  fill={isRisk ? '#fb7185' : '#7cd4dd'}
                />

                <text x="20" y="89" fill={isRisk ? '#fda4af' : '#8ec4cc'} fontSize="8.8">
                  {isRisk
                    ? `⚠ Rezygnacja ${dropPct}% · Scroll ${avgScroll}%`
                    : `Rezygnacje: ${dropPct}% · Scroll: ${avgScroll}%`}
                </text>
                <text x="20" y="101" fill="#669da6" fontSize="7.8">
                  {node.routes.length} aktywnych tras na serwerze
                </text>
              </g>
            );
          })}

          {/* Flow Transition Edges with clearly visible arrowheads & animated direction dots */}
          {FLOW_EDGES.map((edge, idx) => {
            const fromNode = nodeById.get(edge.from)!;
            const toNode = nodeById.get(edge.to)!;
            const { path, midX, midY } = buildEdgePath(fromNode, toNode, edge);
            const counts = getEdgeCount(edge);
            const isHighlighted =
              selectedEdgeId === edge.id ||
              (filter === 'all' && edge.priorityHighlight) ||
              (filter !== 'all' && filter !== 'dropoffs' && edge.category === filter);
            const isDimmed =
              (filter !== 'all' && filter !== 'dropoffs' && edge.category !== filter) ||
              filter === 'dropoffs';
            const pathDomId = `mm-flow-path-${edge.id}`;

            return (
              <g
                key={edge.id}
                onClick={() => {
                  setSelectedEdgeId(edge.id);
                  setSelectedNodeId(null);
                }}
                className="cursor-pointer"
                opacity={isDimmed ? 0.2 : 1}
              >
                <path
                  id={pathDomId}
                  d={path}
                  fill="none"
                  stroke={isHighlighted ? 'url(#mmGoldEdge)' : '#94a3b8'}
                  strokeWidth={isHighlighted ? 2.8 : 1.9}
                  markerEnd={isHighlighted ? 'url(#mmArrowGoldEnd)' : 'url(#mmArrowSilverEnd)'}
                  markerStart={edge.bidirectional && isHighlighted ? 'url(#mmArrowGoldStart)' : undefined}
                />
                {/* Animated directional pulse traveling along the exact flow direction */}
                {!isDimmed && (
                  <circle r={isHighlighted ? '3.4' : '2.4'} fill={isHighlighted ? '#c7f4f9' : '#8abec6'}>
                    <animateMotion dur={`${3.2 + (idx % 3) * 0.6}s`} repeatCount="indefinite">
                      <mpath href={`#${pathDomId}`} />
                    </animateMotion>
                  </circle>
                )}
                {/* Wide transparent hit target */}
                <path d={path} fill="none" stroke="transparent" strokeWidth="18" />

                {/* Interactive label pill */}
                <g transform={`translate(${midX}, ${midY})`}>
                  <rect
                    x="-70"
                    y="-12"
                    width="140"
                    height="24"
                    rx="12"
                    fill={isHighlighted ? 'url(#mmNodeBg)' : '#09272d'}
                    stroke={isHighlighted ? 'rgba(165,225,232,0.58)' : 'rgba(165,225,232,0.28)'}
                    strokeWidth={selectedEdgeId === edge.id ? 2 : 1.1}
                  />
                  <text
                    x="0"
                    y="3.5"
                    textAnchor="middle"
                    fill={isHighlighted ? '#e6f8fa' : '#b4dce2'}
                    fontSize="9.5"
                    fontWeight="700"
                  >
                    {edge.label} · {counts.total}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Interactive Inspector Panel */}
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
