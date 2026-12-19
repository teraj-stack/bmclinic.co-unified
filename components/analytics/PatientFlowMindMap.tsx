'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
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
  | 'dropoffs'
  | PatientRouteId;

type PatientRouteId =
  | 'route_fast_buy'
  | 'route_education'
  | 'route_care'
  | 'route_pricing'
  | 'route_booking';

interface PatientRouteMeta {
  id: PatientRouteId;
  label: string;
  shortLabel: string;
  color: string;
  glow: string;
  pillBg: string;
  pillBorder: string;
  patientPerspective: string;
}

const PATIENT_ROUTES: Record<PatientRouteId, PatientRouteMeta> = {
  route_fast_buy: {
    id: 'route_fast_buy',
    label: 'Szlak 1: Szybki zakup i konsultacja',
    shortLabel: 'Szybki zakup (LP ↔ Sklep)',
    color: '#00e5ff',
    glow: 'rgba(0, 229, 255, 0.55)',
    pillBg: 'rgba(0, 229, 255, 0.14)',
    pillBorder: 'rgba(0, 229, 255, 0.65)',
    patientPerspective: 'Pacjent zdecydowany: przechodzi z Landing Page lub Cennika prosto do Sklepu/Koszyka po konsultację albo pakiet.',
  },
  route_education: {
    id: 'route_education',
    label: 'Szlak 2: Edukacja i zaufanie',
    shortLabel: 'Edukacja (LP → Blog → Strefa)',
    color: '#3b82f6',
    glow: 'rgba(59, 130, 246, 0.55)',
    pillBg: 'rgba(59, 130, 246, 0.16)',
    pillBorder: 'rgba(59, 130, 246, 0.65)',
    patientPerspective: 'Pacjent szukający wiedzy: czyta artykuły na Blogu o objawach i metodach, a następnie wchodzi do Strefy Pacjenta.',
  },
  route_care: {
    id: 'route_care',
    label: 'Szlak 3: Opieka, przygotowanie i gojenie',
    shortLabel: 'Opieka i gojenie (Sklep ↔ Strefa → Wizyta)',
    color: '#a855f7',
    glow: 'rgba(168, 85, 247, 0.55)',
    pillBg: 'rgba(168, 85, 247, 0.16)',
    pillBorder: 'rgba(168, 85, 247, 0.65)',
    patientPerspective: 'Pacjent w trakcie procesu: sprawdza dokumenty przed zabiegiem, zestawy pozabiegowe, dziennik gojenia i umawia kontrolę.',
  },
  route_pricing: {
    id: 'route_pricing',
    label: 'Szlak 4: Weryfikacja kosztów',
    shortLabel: 'Weryfikacja cen (Strefa ↔ Cennik)',
    color: '#ec4899',
    glow: 'rgba(236, 72, 153, 0.55)',
    pillBg: 'rgba(236, 72, 153, 0.16)',
    pillBorder: 'rgba(236, 72, 153, 0.65)',
    patientPerspective: 'Pacjent porównujący zakres i cenę: weryfikuje 26 usług w Cenniku po zapoznaniu się ze Strefą Pacjenta.',
  },
  route_booking: {
    id: 'route_booking',
    label: 'Szlak 5: Finałowa rezerwacja wizyty',
    shortLabel: 'Rezerwacja (Cennik → Wizyta)',
    color: '#ff2a5f',
    glow: 'rgba(255, 42, 95, 0.6)',
    pillBg: 'rgba(255, 42, 95, 0.16)',
    pillBorder: 'rgba(255, 42, 95, 0.65)',
    patientPerspective: 'Pacjent gotowy do zapisu: po akceptacji ceny wybiera termin w kalendarzu kliniki, e-wizytę lub ZnanyLekarz.',
  },
};

const PATIENT_ROUTE_LIST: PatientRouteMeta[] = Object.values(PATIENT_ROUTES);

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
  routeId: PatientRouteId;
  priorityHighlight?: boolean;
  curveBendY?: number;
  labelOffsetX?: number;
  labelOffsetY?: number;
  description: string;
}

const NODE_W = 190;
const NODE_H = 110;
const HALF_W = NODE_W / 2;
const HALF_H = NODE_H / 2;

const FLOW_NODES: MindNodeDef[] = [
  {
    id: 'landing_pages',
    label: 'Landing Pages (START)',
    shortLabel: 'Landing Pages',
    role: 'START · WEJŚCIE 1',
    x: 118,
    y: 122,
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
    x: 118,
    y: 360,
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
    x: 472,
    y: 122,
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
    x: 472,
    y: 360,
    routes: [
      { href: '/strefa-pacjenta', label: '/strefa-pacjenta' },
      { href: '/pacjent', label: '/pacjent' },
      { href: '/prowadzenie-gojenia', label: '/prowadzenie-gojenia' },
      { href: '/dokumenty-przed-zabiegiem', label: '/dokumenty-przed-zabiegiem' },
    ],
    uxHint: 'Centralny węzeł zaufania: łączy Blog → Strefa Pacjenta oraz Sklep ↔ Strefa Pacjenta, a dalej prowadzi do Cennika (26 usług) lub bezpośrednio do Rezerwacji.',
  },
  {
    id: 'cennik',
    label: 'Cennik (26 usług)',
    shortLabel: 'Cenniki',
    role: 'ETAP 3 · KOSZT',
    x: 826,
    y: 241,
    routes: [{ href: '/cennik', label: '/cennik (26 pozycji)' }],
    uxHint: 'Punkt weryfikacji ceny: pacjenci wchodzą ze Strefy Pacjenta, a wychodzą do Rezerwacji (/rezerwacja, /e-wizyty) lub do Sklepu/Koszyka (/sklep/koszyk).',
  },
  {
    id: 'rezerwacja',
    label: 'Rezerwacja & ZnanyLekarz',
    shortLabel: 'Rezerwacja / Wizyta',
    role: 'ETAP 4 · KONWERSJA',
    x: 1164,
    y: 241,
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
    routeId: 'route_fast_buy',
    priorityHighlight: true,
    labelOffsetY: -22,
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
    routeId: 'route_education',
    labelOffsetX: 68,
    description: 'Pacjenci z Landing Page przechodzący na Blog po szczegółowe wyjaśnienie zabiegu przed decyzją.',
  },
  {
    id: 'edge-blog-strefa',
    from: 'blog',
    to: 'strefa_pacjenta',
    fromAnchor: 'right',
    toAnchor: 'left',
    label: 'Blog → Strefa',
    category: 'core',
    routeId: 'route_education',
    priorityHighlight: true,
    labelOffsetY: 22,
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
    routeId: 'route_care',
    priorityHighlight: true,
    labelOffsetX: 74,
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
    routeId: 'route_pricing',
    priorityHighlight: true,
    curveBendY: 22,
    labelOffsetY: 26,
    description: 'Przejścia pomiędzy Strefą Pacjenta (przygotowanie, dokumenty, gojenie) a Cennikiem 26 usług.',
  },
  {
    id: 'edge-cennik-sklep',
    from: 'cennik',
    to: 'sklep',
    fromAnchor: 'left',
    toAnchor: 'right',
    label: 'Cennik → Koszyk',
    category: 'lp_sklep',
    routeId: 'route_fast_buy',
    curveBendY: -22,
    labelOffsetY: -26,
    description: 'Realny link z /cennik do /sklep/koszyk (przedpłata konsultacji lub pakietu zabiegowego).',
  },
  {
    id: 'edge-cennik-rez',
    from: 'cennik',
    to: 'rezerwacja',
    fromAnchor: 'right',
    toAnchor: 'left',
    label: 'Cennik → Wizyta',
    category: 'core',
    routeId: 'route_booking',
    priorityHighlight: true,
    labelOffsetY: -24,
    description: 'Konwersja z Cennika bezpośrednio do kalendarza Rezerwacji / e-wizyt / ZnanyLekarz.',
  },
  {
    id: 'edge-strefa-rez',
    from: 'strefa_pacjenta',
    to: 'rezerwacja',
    fromAnchor: 'bottom',
    toAnchor: 'bottom',
    label: 'Strefa → Wizyta',
    category: 'core',
    routeId: 'route_care',
    curveBendY: 64,
    labelOffsetY: 50,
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

type FlowAnnotMode = 'inspect' | 'draw' | 'pin';
type FlowPinKind = 'dropoff' | 'attention' | 'flow' | 'note';

interface FlowStroke {
  id: string;
  color: string;
  points: Array<[number, number]>;
}

interface FlowPinNote {
  id: string;
  x: number;
  y: number;
  kind: FlowPinKind;
  text: string;
}

const FLOW_ANNOT_STORAGE_KEY = 'bm_patient_flow_annotations_v1';

const FLOW_PIN_META: Record<FlowPinKind, { label: string; bg: string; border: string; text: string }> = {
  dropoff: { label: '🚨 Rezygnacja', bg: '#fff1f2', border: '#fb7185', text: '#881337' },
  attention: { label: '⚠️ Utrata uwagi', bg: '#fffbeb', border: '#fbbf24', text: '#78350f' },
  flow: { label: '🔁 Przepływ', bg: '#ecfdf5', border: '#34d399', text: '#065f46' },
  note: { label: '💡 Uwaga', bg: '#f5f3ff', border: '#a78bfa', text: '#4c1d95' },
};

function strokePointsToPath(pts: Array<[number, number]>): string {
  if (pts.length < 2) return '';
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1];
    const cur = pts[i];
    const mx = ((prev[0] + cur[0]) / 2).toFixed(1);
    const my = ((prev[1] + cur[1]) / 2).toFixed(1);
    d += ` Q ${prev[0].toFixed(1)} ${prev[1].toFixed(1)}, ${mx} ${my}`;
  }
  const last = pts[pts.length - 1];
  return `${d} L ${last[0].toFixed(1)} ${last[1].toFixed(1)}`;
}

export default function PatientFlowMindMap({ compact = false }: { compact?: boolean }) {
  const [telemetry, setTelemetry] = useState<MindMapTelemetryPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<FilterMode>('all');
  const [selectedNodeId, setSelectedNodeId] = useState<FlowStageKey | null>('landing_pages');
  const [selectedEdgeId, setSelectedEdgeId] = useState<string | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [annotMode, setAnnotMode] = useState<FlowAnnotMode>('inspect');
  const [penColor, setPenColor] = useState<string>('#fb7185');
  const [strokes, setStrokes] = useState<FlowStroke[]>([]);
  const [draftStroke, setDraftStroke] = useState<FlowStroke | null>(null);
  const [pins, setPins] = useState<FlowPinNote[]>([]);
  const [editingPinId, setEditingPinId] = useState<string | null>(null);
  const [manualWeakStages, setManualWeakStages] = useState<FlowStageKey[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(FLOW_ANNOT_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as {
          strokes?: FlowStroke[];
          pins?: FlowPinNote[];
          manualWeakStages?: FlowStageKey[];
        };
        if (Array.isArray(parsed.strokes)) setStrokes(parsed.strokes);
        if (Array.isArray(parsed.pins)) setPins(parsed.pins);
        if (Array.isArray(parsed.manualWeakStages)) setManualWeakStages(parsed.manualWeakStages);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const persistAnnotations = useCallback(
    (nextStrokes: FlowStroke[], nextPins: FlowPinNote[], nextWeak: FlowStageKey[]) => {
      try {
        localStorage.setItem(
          FLOW_ANNOT_STORAGE_KEY,
          JSON.stringify({ strokes: nextStrokes, pins: nextPins, manualWeakStages: nextWeak })
        );
      } catch {
        // ignore storage errors
      }
    },
    []
  );

  const getSvgCoords = useCallback((clientX: number, clientY: number): [number, number] | null => {
    const svg = svgRef.current;
    if (!svg) return null;
    const rect = svg.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    const x = ((clientX - rect.left) / rect.width) * 1280;
    const y = ((clientY - rect.top) / rect.height) * 510;
    return [Math.max(10, Math.min(1270, x)), Math.max(10, Math.min(500, y))];
  }, []);

  const toggleManualWeakStage = useCallback(
    (stage: FlowStageKey) => {
      setManualWeakStages((prev) => {
        const next = prev.includes(stage) ? prev.filter((s) => s !== stage) : [...prev, stage];
        persistAnnotations(strokes, pins, next);
        return next;
      });
    },
    [persistAnnotations, pins, strokes]
  );

  const handleSvgPointerDown = useCallback(
    (e: React.PointerEvent<SVGSVGElement>) => {
      if (annotMode === 'inspect') return;
      const pt = getSvgCoords(e.clientX, e.clientY);
      if (!pt) return;
      if (annotMode === 'draw') {
        e.currentTarget.setPointerCapture(e.pointerId);
        setDraftStroke({ id: `fs_${Date.now()}`, color: penColor, points: [pt] });
      } else if (annotMode === 'pin') {
        const newPin: FlowPinNote = {
          id: `fp_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
          x: pt[0],
          y: pt[1],
          kind: 'dropoff',
          text: '',
        };
        const nextPins = [...pins, newPin];
        setPins(nextPins);
        setEditingPinId(newPin.id);
        persistAnnotations(strokes, nextPins, manualWeakStages);
      }
    },
    [annotMode, getSvgCoords, manualWeakStages, penColor, persistAnnotations, pins, strokes]
  );

  const handleSvgPointerMove = useCallback(
    (e: React.PointerEvent<SVGSVGElement>) => {
      if (!draftStroke || annotMode !== 'draw') return;
      const pt = getSvgCoords(e.clientX, e.clientY);
      if (!pt) return;
      setDraftStroke((prev) => {
        if (!prev) return null;
        const last = prev.points[prev.points.length - 1];
        if (last && Math.hypot(pt[0] - last[0], pt[1] - last[1]) < 4) return prev;
        return { ...prev, points: [...prev.points, pt] };
      });
    },
    [annotMode, draftStroke, getSvgCoords]
  );

  const handleSvgPointerUp = useCallback(() => {
    if (!draftStroke) return;
    if (draftStroke.points.length >= 2) {
      const nextStrokes = [...strokes, draftStroke];
      setStrokes(nextStrokes);
      persistAnnotations(nextStrokes, pins, manualWeakStages);
    }
    setDraftStroke(null);
  }, [draftStroke, manualWeakStages, persistAnnotations, pins, strokes]);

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
    <section className={`gsc-neon-stage rounded-3xl ${compact ? 'p-4 sm:p-5' : 'p-5 sm:p-6'} text-[#f8fafc] space-y-5`}>
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-cyan-400/15 pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-cyan-500/12 px-3 py-0.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#67e8f9]">
              <GitBranch className="h-3.5 w-3.5 text-[#00e5ff]" />
              Synteza Przepływów Pacjenta · Telemetria Na Żywo
            </span>
            <span className="gsc-neon-inset rounded-full px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
              {summary.totalVisits > 0
                ? `● Aktywny ruch: ${summary.totalVisits} wejść`
                : '● Stan startowy: 0 wejść (przed indeksacją)'}
            </span>
          </div>
          <h2 className="mt-2 font-[family-name:var(--font-fraunces)] text-xl font-semibold text-white">
            Ścieżki pacjenta: Landing Pages &amp; Blog → Sklep / Strefa Pacjenta → Cennik → Rezerwacja
          </h2>
          <p className="mt-1 text-xs text-slate-300">
            Wizualizacja pokazuje dokładny przebieg wizyty na stronie od wejścia po zapis. Kolorowe strumienie oznaczają 5 scenariuszy pacjenta, a wskaźniki na węzłach alarmują o rezygnacjach.
          </p>
        </div>

        <button
          type="button"
          disabled={loading}
          onClick={() => void loadTelemetry()}
          className="gsc-neon-btn inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition disabled:opacity-50 cursor-pointer"
        >
          <RefreshCw className={`h-3.5 w-3.5 text-[#00e5ff] ${loading ? 'animate-spin' : ''}`} />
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
          className={`gsc-neon-card rounded-2xl p-4 text-left transition cursor-pointer ${
            filter === 'lp_sklep' ? 'ring-1 ring-[#00e5ff]' : ''
          }`}
        >
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.12em] text-[#00e5ff]">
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
          className={`gsc-neon-card rounded-2xl p-4 text-left transition cursor-pointer ${
            filter === 'sklep_strefa' ? 'ring-1 ring-[#a855f7]' : ''
          }`}
        >
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.12em] text-[#c084fc]">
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
          className={`gsc-neon-card rounded-2xl p-4 text-left transition cursor-pointer ${
            filter === 'strefa_cennik' ? 'ring-1 ring-[#ec4899]' : ''
          }`}
        >
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.12em] text-[#f472b6]">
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
          className={`gsc-neon-card rounded-2xl p-4 text-left transition cursor-pointer ${
            filter === 'dropoffs' ? 'ring-1 ring-[#ff2a5f]' : ''
          }`}
        >
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.12em] text-[#ff5c8a]">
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
        <div className="gsc-neon-inset inline-flex flex-wrap rounded-xl p-1 text-xs font-semibold">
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
                    ? 'bg-pink-500/25 text-pink-100 border border-pink-400/50'
                    : 'gsc-neon-cta text-white'
                  : 'text-slate-400 hover:text-cyan-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff2a5f] shadow-[0_0_8px_#ff2a5f]" /> Ryzyko rezygnacji / spadku uwagi
          </span>
        </div>
      </div>

      {/* Color-Coded Patient Information Flow Routes Legend & Filter */}
      <div className="gsc-neon-inset space-y-2.5 rounded-2xl px-3.5 py-3 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-bold uppercase tracking-wider text-[#67e8f9] text-[11px]">
            Szlaki przepływu informacji z punktu widzenia pacjenta (kliknij szlak, aby wyizolować):
          </span>
          {filter.startsWith('route_') && (
            <button
              type="button"
              onClick={() => setFilter('all')}
              className="rounded-full border border-cyan-400/40 px-2.5 py-0.5 text-[11px] text-cyan-200 hover:border-cyan-300 cursor-pointer"
            >
              Pokaż wszystkie szlaki
            </button>
          )}
        </div>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
          {PATIENT_ROUTE_LIST.map((route) => {
            const active = filter === route.id;
            return (
              <button
                key={route.id}
                type="button"
                onClick={() => setFilter(active ? 'all' : route.id)}
                className="flex flex-col items-start gap-1 rounded-xl border px-3 py-2 text-left transition cursor-pointer"
                style={{
                  background: active ? route.pillBg : 'rgba(6, 12, 30, 0.72)',
                  borderColor: active ? route.color : 'rgba(56, 189, 248, 0.2)',
                  boxShadow: active ? `0 0 16px ${route.glow}` : undefined,
                }}
              >
                <span className="inline-flex items-center gap-2 font-bold text-slate-100 text-[11px]">
                  <span
                    className="h-3 w-3 shrink-0 rounded-full ring-2 ring-white/25"
                    style={{ backgroundColor: route.color, boxShadow: `0 0 8px ${route.color}` }}
                  />
                  {route.shortLabel}
                </span>
                <span className="text-[10.5px] leading-snug text-slate-300">
                  {route.patientPerspective}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Flow Circling & Drop-off Audit Toolbar */}
      <div className="gsc-neon-inset flex flex-wrap items-center gap-2 rounded-2xl px-3.5 py-2.5 text-xs">
        <span className="font-bold uppercase tracking-wider text-[#67e8f9] text-[11px]">
          Narzędzia zaznaczania przepływów i rezygnacji:
        </span>
        <button
          type="button"
          onClick={() => setAnnotMode('inspect')}
          className={`rounded-full px-3 py-1 font-semibold transition cursor-pointer ${
            annotMode === 'inspect'
              ? 'bg-sky-500 text-slate-950 shadow'
              : 'bg-slate-800/80 text-slate-200 hover:bg-slate-700'
          }`}
        >
          ✋ Inspektor
        </button>
        <button
          type="button"
          onClick={() => setAnnotMode((m) => (m === 'draw' ? 'inspect' : 'draw'))}
          className={`rounded-full px-3 py-1 font-semibold transition cursor-pointer ${
            annotMode === 'draw'
              ? 'bg-rose-500 text-white shadow-[0_0_16px_rgba(244,63,94,0.6)]'
              : 'bg-slate-800/80 text-slate-200 hover:bg-slate-700'
          }`}
        >
          ✏️ Zakreśl słaby przepływ
        </button>
        <div className="inline-flex items-center gap-1.5 px-1" title="Kolor zakreślacza">
          {[
            { hex: '#fb7185', title: '🔴 Rezygnacja / Drop-off' },
            { hex: '#fbbf24', title: '🟠 Utrata zainteresowania' },
            { hex: '#34d399', title: '🟢 Dobry przepływ' },
          ].map((c) => (
            <button
              key={c.hex}
              type="button"
              title={c.title}
              onClick={() => {
                setPenColor(c.hex);
                setAnnotMode('draw');
              }}
              className={`h-5 w-5 rounded-full border-2 transition-transform cursor-pointer ${
                penColor === c.hex ? 'scale-120 border-white ring-2 ring-white/40' : 'border-white/50'
              }`}
              style={{ background: c.hex }}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => setAnnotMode((m) => (m === 'pin' ? 'inspect' : 'pin'))}
          className={`rounded-full px-3 py-1 font-semibold transition cursor-pointer ${
            annotMode === 'pin'
              ? 'bg-violet-500 text-white shadow-[0_0_16px_rgba(139,92,246,0.6)]'
              : 'bg-slate-800/80 text-slate-200 hover:bg-slate-700'
          }`}
        >
          📌 Postaw notatkę-chmurkę
        </button>
        <button
          type="button"
          onClick={() => {
            if (!strokes.length) return;
            const next = strokes.slice(0, -1);
            setStrokes(next);
            persistAnnotations(next, pins, manualWeakStages);
          }}
          className="rounded-full bg-slate-800/80 px-2.5 py-1 font-semibold text-slate-200 hover:bg-slate-700 cursor-pointer"
        >
          ↩️ Cofnij kreskę
        </button>
        <button
          type="button"
          onClick={() => {
            setStrokes([]);
            setPins([]);
            setEditingPinId(null);
            persistAnnotations([], [], manualWeakStages);
          }}
          className="rounded-full bg-slate-800/80 px-2.5 py-1 font-semibold text-slate-200 hover:bg-rose-600/80 cursor-pointer"
        >
          🧹 Wyczyść ({strokes.length + pins.length})
        </button>
        <span className="ml-auto font-mono text-[11px] text-slate-400">
          {annotMode === 'draw'
            ? 'Rysuj myszką / palcem po mapie, aby zakreślić słabe punkty'
            : annotMode === 'pin'
              ? 'Kliknij w dowolnym miejscu mapy, aby przypiąć notatkę'
              : `Słabe punkty: ${manualWeakStages.length} · Notatki: ${pins.length}`}
        </span>
      </div>

      {/* Interactive SVG Flow MindMap (Image 3 Luminous Convergence Aesthetic) */}
      <div className="gsc-neon-card overflow-x-auto rounded-2xl p-3 sm:p-4">
        <div className="relative min-w-[880px]">
        <svg
          ref={svgRef}
          viewBox="0 0 1280 510"
          onPointerDown={handleSvgPointerDown}
          onPointerMove={handleSvgPointerMove}
          onPointerUp={handleSvgPointerUp}
          onPointerCancel={handleSvgPointerUp}
          className={`w-full h-auto select-none ${
            annotMode === 'draw' ? 'cursor-crosshair touch-none' : annotMode === 'pin' ? 'cursor-copy' : ''
          }`}
        >
          <defs>
            <filter id="mmTealShadow" x="-16%" y="-18%" width="132%" height="150%">
              <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#020512" floodOpacity="0.82" />
            </filter>
            <linearGradient id="mmBgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#040818" />
              <stop offset="52%" stopColor="#07112b" />
              <stop offset="100%" stopColor="#130826" />
            </linearGradient>
            <radialGradient id="mmCenterHalo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#00e5ff" stopOpacity="0.18" />
              <stop offset="48%" stopColor="#a855f7" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#040818" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="mmNodeBg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0b1738" />
              <stop offset="100%" stopColor="#050b1f" />
            </linearGradient>
            <linearGradient id="mmStartBg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0e224d" />
              <stop offset="100%" stopColor="#061028" />
            </linearGradient>
            <linearGradient id="mmScrollGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00e5ff" />
              <stop offset="100%" stopColor="#ec4899" />
            </linearGradient>
            {PATIENT_ROUTE_LIST.map((route) => (
              <React.Fragment key={route.id}>
                <marker id={`mmArrowEnd-${route.id}`} viewBox="0 0 12 12" refX="10" refY="6" markerWidth="9" markerHeight="9" orient="auto">
                  <path d="M 1 1.5 L 11 6 L 1 10.5 L 3.2 6 Z" fill={route.color} />
                </marker>
                <marker id={`mmArrowStart-${route.id}`} viewBox="0 0 12 12" refX="2" refY="6" markerWidth="9" markerHeight="9" orient="auto">
                  <path d="M 11 1.5 L 1 6 L 11 10.5 L 8.8 6 Z" fill={route.color} />
                </marker>
              </React.Fragment>
            ))}
          </defs>

          <rect x="4" y="4" width="1272" height="502" rx="22" fill="url(#mmBgGrad)" stroke="rgba(56,189,248,0.28)" />
          {/* Image 3 Central Luminous Convergence Aura */}
          <ellipse cx="640" cy="248" rx="370" ry="190" fill="url(#mmCenterHalo)" />

          {/* Stage lane headers */}
          <text x="118" y="34" textAnchor="middle" fill="#00e5ff" fontSize="10.5" fontWeight="700" letterSpacing="1.6">
            ETAP 1 · START (LP &amp; BLOG)
          </text>
          <text x="472" y="34" textAnchor="middle" fill="#93c5fd" fontSize="10.5" fontWeight="700" letterSpacing="1.6">
            ETAP 2 · SKLEP &amp; STREFA PACJENTA
          </text>
          <text x="826" y="34" textAnchor="middle" fill="#f472b6" fontSize="10.5" fontWeight="700" letterSpacing="1.6">
            ETAP 3 · CENNIK (26 USŁUG)
          </text>
          <text x="1164" y="34" textAnchor="middle" fill="#ff2a5f" fontSize="10.5" fontWeight="700" letterSpacing="1.6">
            ETAP 4 · REZERWACJA
          </text>

          {/* Subtle vertical lane dividers */}
          <line x1="295" y1="48" x2="295" y2="486" stroke="rgba(56,189,248,0.14)" strokeDasharray="4 6" />
          <line x1="650" y1="48" x2="650" y2="486" stroke="rgba(168,85,247,0.16)" strokeDasharray="4 6" />
          <line x1="995" y1="48" x2="995" y2="486" stroke="rgba(236,72,153,0.16)" strokeDasharray="4 6" />

          {/* Flow MindMap Nodes (crisp high-contrast glass cards) */}
          {FLOW_NODES.map((node) => {
            const st = stageMap.get(node.id);
            const visits = st?.visits ?? 0;
            const dropPct = st?.dropOffRatePct ?? 0;
            const avgAtt = st?.avgAttentionSec ?? 0;
            const avgScroll = st?.avgScrollPct ?? 0;
            const isManualWeak = manualWeakStages.includes(node.id);
            const isRisk = Boolean(st?.attentionLossRisk) || isManualWeak;
            const isSelected = selectedNodeId === node.id;
            const borderStroke = isRisk
              ? '#ff2a5f'
              : isSelected
                ? '#00e5ff'
                : node.isStart
                  ? 'rgba(0,229,255,0.62)'
                  : 'rgba(96,165,250,0.42)';

            return (
              <g
                key={node.id}
                transform={`translate(${node.x - HALF_W}, ${node.y - HALF_H})`}
                onClick={() => {
                  if (annotMode !== 'inspect') return;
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
                  rx="18"
                  fill={node.isStart ? 'url(#mmStartBg)' : 'url(#mmNodeBg)'}
                  stroke={borderStroke}
                  strokeWidth={isSelected || isRisk || node.isStart ? 2 : 1.3}
                  filter="url(#mmTealShadow)"
                />
                <line x1="18" y1="1.5" x2={NODE_W - 18} y2="1.5" stroke="rgba(224,242,254,0.34)" strokeWidth="1.2" />

                <text x="16" y="21" fill="#67e8f9" fontSize="8.2" fontWeight="700" letterSpacing="1.3">
                  {node.role}
                </text>

                <circle
                  cx={NODE_W - 16}
                  cy="17"
                  r="4.5"
                  fill={isRisk ? '#ff2a5f' : visits > 0 ? '#00e5ff' : '#475569'}
                />

                <text x="16" y="42" fill="#ffffff" fontSize="13" fontWeight="700">
                  {node.shortLabel}
                </text>

                <text x="16" y="59" fill="#cbd5e1" fontSize="9.8" fontWeight="500">
                  Wejścia: {visits} · Skupienie: {avgAtt}s
                </text>

                <rect x="16" y="69" width={NODE_W - 32} height="5.5" rx="2.75" fill="rgba(148,163,184,0.16)" />
                <rect
                  x="16"
                  y="69"
                  width={Math.max(visits > 0 ? 8 : 0, Math.round((avgScroll / 100) * (NODE_W - 32)))}
                  height="5.5"
                  rx="2.75"
                  fill={isRisk ? '#ff2a5f' : 'url(#mmScrollGrad)'}
                />

                <text x="16" y="90" fill={isRisk ? '#fda4af' : '#94a3b8'} fontSize="9">
                  {isRisk
                    ? `⚠ Rezygnacja ${dropPct}% · Scroll ${avgScroll}%`
                    : `Rezygnacje: ${dropPct}% · Scroll: ${avgScroll}%`}
                </text>
                <text x="16" y="102" fill="#64748b" fontSize="8">
                  {node.routes.length} aktywnych tras
                </text>
              </g>
            );
          })}

          {/* Flow Transition Edges with multi-layered Image 3 luminous fibers & directional pulses */}
          {FLOW_EDGES.map((edge, idx) => {
            const fromNode = nodeById.get(edge.from)!;
            const toNode = nodeById.get(edge.to)!;
            const { path, midX, midY } = buildEdgePath(fromNode, toNode, edge);
            const counts = getEdgeCount(edge);
            const routeMeta = PATIENT_ROUTES[edge.routeId];
            const isRouteFilter = filter.startsWith('route_');
            const matchesFilter = isRouteFilter
              ? edge.routeId === filter
              : filter === 'all' || (filter !== 'dropoffs' && edge.category === filter);
            const isHighlighted =
              selectedEdgeId === edge.id ||
              (isRouteFilter && edge.routeId === filter) ||
              (filter === 'all' && edge.priorityHighlight) ||
              (!isRouteFilter && filter !== 'all' && filter !== 'dropoffs' && edge.category === filter);
            const isDimmed = filter === 'dropoffs' || !matchesFilter;
            const pathDomId = `mm-flow-path-${edge.id}`;

            return (
              <g
                key={edge.id}
                onClick={() => {
                  setSelectedEdgeId(edge.id);
                  setSelectedNodeId(null);
                }}
                className="cursor-pointer"
                opacity={isDimmed ? 0.14 : 1}
              >
                {/* Wide soft luminous neural aura */}
                <path
                  d={path}
                  fill="none"
                  stroke={routeMeta.color}
                  strokeWidth={isHighlighted ? 8.5 : 5.5}
                  strokeOpacity={isHighlighted ? 0.22 : 0.12}
                  strokeLinecap="round"
                />
                <path
                  id={pathDomId}
                  d={path}
                  fill="none"
                  stroke={routeMeta.color}
                  strokeWidth={isHighlighted ? 3.2 : 2.3}
                  strokeLinecap="round"
                  markerEnd={`url(#mmArrowEnd-${edge.routeId})`}
                  markerStart={edge.bidirectional ? `url(#mmArrowStart-${edge.routeId})` : undefined}
                  style={{ filter: isHighlighted ? `drop-shadow(0 0 7px ${routeMeta.glow})` : undefined }}
                />
                {/* Animated directional pulse traveling along the exact flow direction */}
                {!isDimmed && (
                  <circle r={isHighlighted ? '4.2' : '3'} fill="#ffffff" stroke={routeMeta.color} strokeWidth="1.6">
                    <animateMotion dur={`${3.2 + (idx % 3) * 0.6}s`} repeatCount="indefinite">
                      <mpath href={`#${pathDomId}`} />
                    </animateMotion>
                  </circle>
                )}
                {/* Wide transparent hit target */}
                <path d={path} fill="none" stroke="transparent" strokeWidth="18" />

                {/* Interactive high-contrast label pill */}
                <g transform={`translate(${midX}, ${midY})`}>
                  <rect
                    x="-66"
                    y="-12"
                    width="132"
                    height="24"
                    rx="12"
                    fill="#050b1d"
                    stroke={routeMeta.color}
                    strokeWidth={selectedEdgeId === edge.id || (isRouteFilter && matchesFilter) ? 2.1 : 1.3}
                  />
                  <circle cx="-54" cy="0" r="3.4" fill={routeMeta.color} />
                  <text
                    x="4"
                    y="3.6"
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="9.4"
                    fontWeight="700"
                  >
                    {edge.label} · {counts.total}
                  </text>
                </g>
              </g>
            );
          })}
          {/* User Freehand Circling Strokes (Drop-offs / Flows) */}
          {[...strokes, ...(draftStroke ? [draftStroke] : [])].map((st) => (
            <path
              key={st.id}
              d={strokePointsToPath(st.points)}
              fill="none"
              stroke={st.color}
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeOpacity="0.92"
              style={{ filter: `drop-shadow(0 0 6px ${st.color})`, pointerEvents: 'none' }}
            />
          ))}
        </svg>

        {/* Interactive 3D Speech-Bubble Drop-off Notes Overlay */}
        {pins.map((pin) => {
          const meta = FLOW_PIN_META[pin.kind];
          const isEditing = editingPinId === pin.id;
          return (
            <div
              key={pin.id}
              style={{
                left: `${(pin.x / 1280) * 100}%`,
                top: `${(pin.y / 510) * 100}%`,
                background: meta.bg,
                borderColor: meta.border,
                color: meta.text,
              }}
              className="absolute z-20 -translate-x-1/2 -translate-y-full w-56 rounded-[18px_18px_18px_5px] border-2 px-3 py-2 shadow-[0_14px_30px_rgba(0,0,0,0.55)] transition-transform duration-200 hover:-translate-y-[104%] hover:scale-[1.02]"
            >
              <div className="flex items-center justify-between gap-1 text-[10px] font-extrabold mb-1">
                <button
                  type="button"
                  onClick={() => {
                    const order: FlowPinKind[] = ['dropoff', 'attention', 'flow', 'note'];
                    const nextKind = order[(order.indexOf(pin.kind) + 1) % order.length];
                    const nextPins = pins.map((p) => (p.id === pin.id ? { ...p, kind: nextKind } : p));
                    setPins(nextPins);
                    persistAnnotations(strokes, nextPins, manualWeakStages);
                  }}
                  className="rounded-full bg-black/10 px-2 py-0.5 cursor-pointer"
                  title="Kliknij, aby zmienić kategorię notatki"
                >
                  {meta.label}
                </button>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setEditingPinId(isEditing ? null : pin.id)}
                    className="rounded-full bg-black/10 px-1.5 py-0.5 cursor-pointer"
                    title="Edytuj notatkę"
                  >
                    ✎
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const nextPins = pins.filter((p) => p.id !== pin.id);
                      setPins(nextPins);
                      if (editingPinId === pin.id) setEditingPinId(null);
                      persistAnnotations(strokes, nextPins, manualWeakStages);
                    }}
                    className="rounded-full bg-rose-500/20 px-1.5 py-0.5 cursor-pointer"
                    title="Usuń notatkę"
                  >
                    ✕
                  </button>
                </div>
              </div>
              {isEditing ? (
                <div className="space-y-1.5">
                  <textarea
                    value={pin.text}
                    autoFocus
                    rows={2}
                    placeholder="Opisz gdzie pacjent rezygnuje..."
                    onChange={(e) => {
                      const val = e.target.value;
                      setPins((prev) => prev.map((p) => (p.id === pin.id ? { ...p, text: val } : p)));
                    }}
                    className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1 text-[11px] font-semibold text-slate-900 focus:outline-none"
                  />
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingPinId(null);
                        persistAnnotations(strokes, pins, manualWeakStages);
                      }}
                      className="rounded-full bg-violet-700 px-2.5 py-0.5 text-[10px] font-bold text-white cursor-pointer"
                    >
                      Zapisz
                    </button>
                  </div>
                </div>
              ) : (
                <p className="text-[11px] font-semibold leading-snug">
                  {pin.text || 'Kliknij ✎, aby dodać komentarz do tego miejsca...'}
                </p>
              )}
            </div>
          );
        })}
        </div>
      </div>

      {/* Interactive Inspector Panel */}
      <div className="gsc-neon-card rounded-2xl p-4 sm:p-5">
        {selectedEdge ? (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#00e5ff]" />
                <h3 className="text-sm font-semibold text-white">
                  Przejście na mapie przepływów: {selectedEdge.label}
                </h3>
              </div>
              <span className="gsc-neon-inset rounded-full px-3 py-1 font-mono text-xs text-[#00e5ff]">
                Łącznie przejść: {getEdgeCount(selectedEdge).total}
              </span>
            </div>
            <p className="text-xs text-slate-300">{selectedEdge.description}</p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="gsc-neon-inset rounded-xl p-3 text-xs">
                <p className="text-[11px] uppercase tracking-[0.12em] text-slate-400">
                  Kierunek główny ({nodeById.get(selectedEdge.from)?.shortLabel} → {nodeById.get(selectedEdge.to)?.shortLabel})
                </p>
                <p className="mt-1 text-xl font-bold text-[#00e5ff]">{getEdgeCount(selectedEdge).forward}</p>
              </div>
              {selectedEdge.bidirectional && (
                <div className="gsc-neon-inset rounded-xl p-3 text-xs">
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
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#00e5ff]">
                  Inspektor gałęzi · {selectedNode.role}
                </p>
                <h3 className="mt-0.5 text-base font-semibold text-white">{selectedNode.label}</h3>
                <p className="mt-1 text-xs text-slate-300">{selectedNode.uxHint}</p>
              </div>
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="gsc-neon-inset inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5">
                  <Eye className="h-3.5 w-3.5 text-[#00e5ff]" />
                  Skupienie: <strong className="text-white">{selectedNodeStats?.avgAttentionSec ?? 0}s</strong>
                </span>
                <span className="gsc-neon-inset inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5">
                  <MousePointerClick className="h-3.5 w-3.5 text-[#ec4899]" />
                  CTR CTA: <strong className="text-white">{selectedNodeStats?.ctrPct ?? 0}%</strong>
                </span>
                <span className="gsc-neon-inset inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5">
                  <LogOut className="h-3.5 w-3.5 text-[#ff5c8a]" />
                  Rezygnacje: <strong className="text-pink-200">{selectedNodeStats?.dropOffRatePct ?? 0}%</strong>
                </span>
                <button
                  type="button"
                  onClick={() => toggleManualWeakStage(selectedNode.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-bold transition cursor-pointer ${
                    manualWeakStages.includes(selectedNode.id)
                      ? 'bg-[#ff2a5f] text-white shadow-[0_0_16px_rgba(255,42,95,0.55)]'
                      : 'border border-pink-400/40 bg-pink-500/15 text-pink-200 hover:bg-pink-500/30'
                  }`}
                >
                  <AlertTriangle className="h-3.5 w-3.5" />
                  {manualWeakStages.includes(selectedNode.id)
                    ? 'Słaby punkt: OZNACZONY ✓'
                    : 'Oznacz jako słaby punkt (rezygnacja)'}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
              <div className="gsc-neon-inset rounded-xl p-3.5 space-y-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                  Aktywne podstrony tej gałęzi na serwerze ({selectedNode.routes.length})
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedNode.routes.map((r) => (
                    <Link
                      key={r.href}
                      href={r.href}
                      className="gsc-neon-btn inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition"
                    >
                      <Compass className="h-3 w-3 text-[#00e5ff]" />
                      {r.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="gsc-neon-inset rounded-xl p-3.5 space-y-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                  Gdzie pacjenci tracą zainteresowanie (pomijane sekcje &amp; wyjścia)
                </p>
                {selectedNodeStats?.topIgnoredSections && selectedNodeStats.topIgnoredSections.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {selectedNodeStats.topIgnoredSections.map((sec) => (
                      <span
                        key={sec.section}
                        className="rounded-lg border border-pink-400/35 bg-pink-500/12 px-2.5 py-1 text-xs text-pink-200"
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
