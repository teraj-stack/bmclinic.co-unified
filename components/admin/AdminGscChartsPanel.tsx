'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import {
  RefreshCw,
  TrendingUp,
  Search,
  Smartphone,
  PieChart,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Bell,
  CalendarCheck2,
  BarChart3,
  Activity,
  Box,
} from 'lucide-react';
import { GeminiTriggerButton } from '@/components/ai/GeminiPanelAssistant';
import GscIsometric3DChart from '@/components/admin/GscIsometric3DChart';
import {
  openGeminiAssistant,
  registerGeminiPanelContext,
  subscribeGeminiAction,
  unregisterGeminiPanelContext,
} from '@/lib/geminiPanelBus';

const GscRealtimeWebGL3DStage = dynamic(
  () => import('@/components/admin/GscRealtimeWebGL3DStage'),
  {
    ssr: false,
    loading: () => (
      <div className="gsc-neon-card flex h-[480px] w-full items-center justify-center rounded-3xl p-6 text-xs font-mono text-cyan-200/80">
        Inicjalizacja sceny WebGL2 (Three.js + GLSL Shaders)...
      </div>
    ),
  }
);

interface DailyPoint {
  date: string;
  clicks: number;
  impressions: number;
  ctrPct: number;
  position: number;
}
interface QueryRow {
  query: string;
  clicks: number;
  impressions: number;
  ctrPct: number;
  position: number;
}
interface PageRow {
  page: string;
  clicks: number;
  impressions: number;
  ctrPct: number;
  position: number;
}
interface DeviceRow {
  device: string;
  clicks: number;
  impressions: number;
  ctrPct: number;
  position: number;
}
interface WarsawDistrictRow {
  district: string;
  clicks: number;
  impressions: number;
  ctrPct: number;
}

interface SpecialtyDevicesGroup {
  key: 'proktologia' | 'flebologia' | 'chirurgia' | 'estetyka';
  label: string;
  totalClicks: number;
  totalImpressions: number;
  devices: DeviceRow[];
}

interface ZnanyLekarzSpecialtyCount {
  key: 'proktologia' | 'flebologia' | 'chirurgia' | 'estetyka' | 'inne';
  label: string;
  confirmed: number;
  total: number;
}

interface ZnanyLekarzSummary {
  enabled: boolean;
  storageBackend: 'postgres' | 'file_fallback';
  facilityIdConfigured: boolean;
  doctorIdConfigured: boolean;
  webhookSecretConfigured: boolean;
  apiTokenConfigured: boolean;
  readyForProductionSync: boolean;
  totalVisits: number;
  confirmedCount: number;
  movedCount: number;
  cancelledCount: number;
  last28dConfirmed: number;
  last7dConfirmed: number;
  bySpecialty: ZnanyLekarzSpecialtyCount[];
  lastReceivedAt: string | null;
}

interface GscLast7dSummary {
  clicks: number;
  impressions: number;
  ctrPct: number;
  avgPosition: number | null;
  dateRange: string;
}

interface GscDiagnostics {
  gscServiceAccountConfigured: boolean;
  gscSiteUrl: string;
  emailServerConfigured: boolean;
  cronSecretConfigured: boolean;
  googleAdsConfigured: boolean;
}

interface GscPayload {
  connected: boolean;
  days?: number;
  source?: string;
  siteUrl?: string;
  dateRange?: string;
  reason?: string;
  totalClicks?: number;
  totalImpressions?: number;
  avgCtrPct?: number;
  avgPosition?: number | null;
  last7d?: GscLast7dSummary;
  dailyTrend?: DailyPoint[];
  topQueries?: QueryRow[];
  topPages?: PageRow[];
  devices?: DeviceRow[];
  devicesBySpecialty?: SpecialtyDevicesGroup[];
  warsawDistricts?: WarsawDistrictRow[];
  warsawSuburbs?: WarsawDistrictRow[];
}

// Exact Image 1 Neon Spectrum palette: Electric Cyan -> Electric Cobalt -> Violet -> Hot Magenta -> Neon Crimson
const DEVICE_COLORS: Record<string, string> = {
  MOBILE: '#00e5ff',
  DESKTOP: '#ec4899',
  TABLET: '#3b82f6',
};

const PAGE_PIE_COLORS = ['#00e5ff', '#3b82f6', '#8b5cf6', '#ec4899', '#ff1e56', '#38bdf8'];

const SPECTRUM_STOPS: Array<[number, number, number]> = [
  [0, 229, 255],   // #00e5ff Electric Ice Cyan
  [37, 99, 235],   // #2563eb Electric Cobalt
  [124, 58, 237],  // #7c3aed Luminous Violet
  [236, 72, 153],  // #ec4899 Hot Neon Magenta
  [255, 30, 86],   // #ff1e56 Neon Crimson
];

function spectrumColorAt(t: number): string {
  const clamped = Math.max(0, Math.min(1, t));
  const scaled = clamped * (SPECTRUM_STOPS.length - 1);
  const idx = Math.min(SPECTRUM_STOPS.length - 2, Math.floor(scaled));
  const localT = scaled - idx;
  const [r1, g1, b1] = SPECTRUM_STOPS[idx];
  const [r2, g2, b2] = SPECTRUM_STOPS[idx + 1];
  const r = Math.round(r1 + (r2 - r1) * localT);
  const g = Math.round(g1 + (g2 - g1) * localT);
  const b = Math.round(b1 + (b2 - b1) * localT);
  return `rgb(${r}, ${g}, ${b})`;
}

function buildSmoothCurvePath(
  pts: Array<{ x: number; y: number }>,
  minY?: number,
  maxY?: number
): string {
  if (pts.length === 0) return '';
  if (pts.length === 1) return `M${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)}`;
  const clampY = (v: number) => {
    let r = v;
    if (typeof minY === 'number') r = Math.max(minY, r);
    if (typeof maxY === 'number') r = Math.min(maxY, r);
    return r;
  };
  let d = `M${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = clampY(p1.y + (p2.y - p0.y) / 6);
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = clampY(p2.y - (p3.y - p1.y) / 6);
    d += ` C${cp1x.toFixed(1)},${cp1y.toFixed(1)} ${cp2x.toFixed(1)},${cp2y.toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)}`;
  }
  return d;
}

function buildSparklineGeometry(
  values: number[],
  w = 114,
  h = 34
): { line: string; area: string; endX: number; endY: number } {
  const baseY = h - 3;
  if (values.length < 2) {
    const line = `M0,${baseY} L${w},${baseY}`;
    return { line, area: `${line} L${w},${h} L0,${h} Z`, endX: w, endY: baseY };
  }
  const max = Math.max(...values, 0);
  if (max <= 0) {
    const line = `M0,${baseY - 1} L${w},${baseY - 1}`;
    return { line, area: `${line} L${w},${h} L0,${h} Z`, endX: w, endY: baseY - 1 };
  }
  const pts = values.map((v, i) => ({
    x: (i / (values.length - 1)) * w,
    y: baseY - (Math.max(0, v) / max) * (h - 8),
  }));
  const line = buildSmoothCurvePath(pts, 3, baseY);
  const last = pts[pts.length - 1];
  const area = `${line} L${last.x.toFixed(1)},${h} L0,${h} Z`;
  return { line, area, endX: last.x, endY: last.y };
}

const LAST_SEEN_KEY = 'bm_gsc_last_seen_traffic_v1';
const EXCLUDED_QUERIES_KEY = 'bm_gsc_excluded_queries_v1';

function buildZeroDailyTrend(days = 28): DailyPoint[] {
  return Array.from({ length: days }, (_, i) => {
    const d = new Date(Date.now() - (days - 1 - i) * 86400000);
    return {
      date: d.toISOString().slice(0, 10),
      clicks: 0,
      impressions: 0,
      ctrPct: 0,
      position: 0,
    };
  });
}

export default function AdminGscChartsPanel() {
  const [gsc, setGsc] = useState<GscPayload | null>(null);
  const [diagnostics, setDiagnostics] = useState<GscDiagnostics | null>(null);
  const [days, setDays] = useState<7 | 28>(28);
  const [zlSummary, setZlSummary] = useState<ZnanyLekarzSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [metric, setMetric] = useState<'clicks' | 'impressions' | 'ctrPct' | 'position'>('impressions');
  const [trendMode, setTrendMode] = useState<'spectrum' | 'area'>('spectrum');
  const [stage3dMode, setStage3dMode] = useState<'webgl' | 'iso' | 'both'>('webgl');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [hoveredBubbleIdx, setHoveredBubbleIdx] = useState<number | null>(null);
  const [excludedQueries, setExcludedQueries] = useState<string[]>([]);
  const [geminiAlertNote, setGeminiAlertNote] = useState<string | null>(null);
  const notifiedRef = useRef(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(EXCLUDED_QUERIES_KEY);
      if (saved) {
        const arr = JSON.parse(saved);
        if (Array.isArray(arr)) setExcludedQueries(arr.map(String));
      }
    } catch {
      // Ignore storage error
    }
  }, []);

  const persistExcluded = useCallback((next: string[]) => {
    setExcludedQueries(next);
    try {
      window.localStorage.setItem(EXCLUDED_QUERIES_KEY, JSON.stringify(next));
    } catch {
      // Ignore
    }
  }, []);

  const loadGsc = useCallback(async (selectedDays: 7 | 28 = days) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/seo-external?days=${selectedDays}`, { cache: 'no-store' });
      if (!res.ok) {
        setGsc({
          connected: false,
          reason: `Błąd odpowiedzi /api/admin/seo-external (HTTP ${res.status}). Sprawdź sesję administratora.`,
        });
        return;
      }
      const data = (await res.json()) as {
        gsc?: GscPayload;
        googleSearchConsole?: GscPayload;
        znanyLekarz?: ZnanyLekarzSummary;
        diagnostics?: GscDiagnostics;
      };
      if (data.diagnostics) {
        setDiagnostics(data.diagnostics);
      }
      const liveGsc = data.googleSearchConsole ?? data.gsc;
      if (data.znanyLekarz) {
        setZlSummary(data.znanyLekarz);
      }
      if (liveGsc) {
        setGsc(liveGsc);

        const realClicks = liveGsc.totalClicks ?? 0;
        const realImps = liveGsc.totalImpressions ?? 0;
        const totalSignal = realClicks + realImps;

        if (typeof window !== 'undefined' && liveGsc.connected && !notifiedRef.current) {
          const prev = Number(window.localStorage.getItem(LAST_SEEN_KEY) || '0');
          if (totalSignal > 0 && totalSignal > prev) {
            notifiedRef.current = true;
            window.localStorage.setItem(LAST_SEEN_KEY, String(totalSignal));
            setGeminiAlertNote(
              `Gemini wykrył nowy ruch w Google Search Console: ${realClicks} kliknięć i ${realImps} wyświetleń.`
            );
            openGeminiAssistant({
              autoSend: true,
              prompt: `Poinformuj mnie zwięźle o nowo wykrytym realnym ruchu w Google Search Console dla bmclinic.co: ${realClicks} kliknięć, ${realImps} wyświetleń, CTR ${liveGsc.avgCtrPct ?? 0}%.`,
            });
          }
        }
      }
    } catch {
      setGsc({ connected: false, reason: 'Nie udało się połączyć z /api/admin/seo-external.' });
    } finally {
      setLoading(false);
    }
  }, [days]);

  useEffect(() => {
    void loadGsc(days);
  }, [loadGsc, days]);

  useEffect(() => {
    return subscribeGeminiAction((action) => {
      if (action.type === 'gsc:setMetric') setMetric(action.metric);
      else if (action.type === 'gsc:refresh') void loadGsc();
      else if (action.type === 'gsc:excludeQuery') {
        const q = action.query.trim().toLowerCase();
        if (q) {
          setExcludedQueries((prev) => {
            const next = prev.includes(q) ? prev : [...prev, q];
            try {
              window.localStorage.setItem(EXCLUDED_QUERIES_KEY, JSON.stringify(next));
            } catch {}
            return next;
          });
        }
      } else if (action.type === 'gsc:includeQuery') {
        const q = action.query.trim().toLowerCase();
        setExcludedQueries((prev) => {
          const next = prev.filter((item) => item !== q);
          try {
            window.localStorage.setItem(EXCLUDED_QUERIES_KEY, JSON.stringify(next));
          } catch {}
          return next;
        });
      } else if (action.type === 'gsc:clearExclusions') {
        persistExcluded([]);
      }
    });
  }, [loadGsc, persistExcluded]);

  const zeroTrend = useMemo(() => buildZeroDailyTrend(days), [days]);

  const active = useMemo(() => {
    const liveDaily = gsc?.dailyTrend ?? [];
    const liveDevices = gsc?.devices ?? [];
    return {
      totalClicks: gsc?.totalClicks ?? 0,
      totalImpressions: gsc?.totalImpressions ?? 0,
      avgCtrPct: gsc?.avgCtrPct ?? 0,
      avgPosition: gsc?.avgPosition ?? 0,
      dailyTrend: liveDaily.length > 0 ? liveDaily : zeroTrend,
      topQueries: (gsc?.topQueries ?? []).filter(
        (q) => !excludedQueries.some((ex) => q.query.toLowerCase().includes(ex))
      ),
      topPages: gsc?.topPages ?? [],
      warsawDistricts:
        gsc?.warsawDistricts && gsc.warsawDistricts.length > 0
          ? gsc.warsawDistricts
          : [
              { district: 'Praga-Północ (Targowa 44)', clicks: 0, impressions: 0, ctrPct: 0 },
              { district: 'Praga-Południe (Saska Kępa / Grochów / Gocław)', clicks: 0, impressions: 0, ctrPct: 0 },
              { district: 'Bródno / Targówek', clicks: 0, impressions: 0, ctrPct: 0 },
              { district: 'Białołęka', clicks: 0, impressions: 0, ctrPct: 0 },
              { district: 'Śródmieście', clicks: 0, impressions: 0, ctrPct: 0 },
              { district: 'Mokotów', clicks: 0, impressions: 0, ctrPct: 0 },
              { district: 'Wola', clicks: 0, impressions: 0, ctrPct: 0 },
              { district: 'Ursynów', clicks: 0, impressions: 0, ctrPct: 0 },
              { district: 'Wilanów', clicks: 0, impressions: 0, ctrPct: 0 },
              { district: 'Bemowo', clicks: 0, impressions: 0, ctrPct: 0 },
              { district: 'Żoliborz / Bielany', clicks: 0, impressions: 0, ctrPct: 0 },
              { district: 'Ochota / Włochy / Ursus', clicks: 0, impressions: 0, ctrPct: 0 },
              { district: 'Wawer / Rembertów / Wesoła', clicks: 0, impressions: 0, ctrPct: 0 },
            ],
      warsawSuburbs:
        gsc?.warsawSuburbs && gsc.warsawSuburbs.length > 0
          ? gsc.warsawSuburbs
          : [
              { district: 'Marki / Ząbki / Zielonka', clicks: 0, impressions: 0, ctrPct: 0 },
              { district: 'Legionowo / Jabłonna / Nieporęt', clicks: 0, impressions: 0, ctrPct: 0 },
              { district: 'Łomianki / Izabelin / Stare Babice', clicks: 0, impressions: 0, ctrPct: 0 },
              { district: 'Pruszków / Piastów / Ożarów Maz.', clicks: 0, impressions: 0, ctrPct: 0 },
              { district: 'Raszyn / Michałowice / Janki', clicks: 0, impressions: 0, ctrPct: 0 },
              { district: 'Piaseczno / Konstancin / Józefosław', clicks: 0, impressions: 0, ctrPct: 0 },
              { district: 'Otwock / Józefów / Sulejówek', clicks: 0, impressions: 0, ctrPct: 0 },
            ],
      devices:
        liveDevices.length > 0
          ? liveDevices
          : [
              { device: 'MOBILE', clicks: 0, impressions: 0, ctrPct: 0, position: 0 },
              { device: 'DESKTOP', clicks: 0, impressions: 0, ctrPct: 0, position: 0 },
              { device: 'TABLET', clicks: 0, impressions: 0, ctrPct: 0, position: 0 },
            ],
      devicesBySpecialty:
        gsc?.devicesBySpecialty && gsc.devicesBySpecialty.length === 4
          ? gsc.devicesBySpecialty
          : [
              {
                key: 'proktologia' as const,
                label: 'Proktologia',
                totalClicks: 0,
                totalImpressions: 0,
                devices: [
                  { device: 'MOBILE', clicks: 0, impressions: 0, ctrPct: 0, position: 0 },
                  { device: 'DESKTOP', clicks: 0, impressions: 0, ctrPct: 0, position: 0 },
                  { device: 'TABLET', clicks: 0, impressions: 0, ctrPct: 0, position: 0 },
                ],
              },
              {
                key: 'flebologia' as const,
                label: 'Flebologia',
                totalClicks: 0,
                totalImpressions: 0,
                devices: [
                  { device: 'MOBILE', clicks: 0, impressions: 0, ctrPct: 0, position: 0 },
                  { device: 'DESKTOP', clicks: 0, impressions: 0, ctrPct: 0, position: 0 },
                  { device: 'TABLET', clicks: 0, impressions: 0, ctrPct: 0, position: 0 },
                ],
              },
              {
                key: 'chirurgia' as const,
                label: 'Chirurgia ogólna',
                totalClicks: 0,
                totalImpressions: 0,
                devices: [
                  { device: 'MOBILE', clicks: 0, impressions: 0, ctrPct: 0, position: 0 },
                  { device: 'DESKTOP', clicks: 0, impressions: 0, ctrPct: 0, position: 0 },
                  { device: 'TABLET', clicks: 0, impressions: 0, ctrPct: 0, position: 0 },
                ],
              },
              {
                key: 'estetyka' as const,
                label: 'Medycyna estetyczna',
                totalClicks: 0,
                totalImpressions: 0,
                devices: [
                  { device: 'MOBILE', clicks: 0, impressions: 0, ctrPct: 0, position: 0 },
                  { device: 'DESKTOP', clicks: 0, impressions: 0, ctrPct: 0, position: 0 },
                  { device: 'TABLET', clicks: 0, impressions: 0, ctrPct: 0, position: 0 },
                ],
              },
            ],
    };
  }, [gsc, zeroTrend, excludedQueries]);

  const hasLiveRows = Boolean(
    (gsc?.dailyTrend?.length || 0) > 0 ||
      (gsc?.topQueries?.length || 0) > 0 ||
      (gsc?.totalClicks || 0) > 0 ||
      (gsc?.totalImpressions || 0) > 0
  );

  // Build SVG coordinates for the 28-day Spectrum Histogram + Smooth Curve
  const chartW = 760;
  const chartH = 264;
  const padL = 48;
  const padR = 18;
  const padT = 20;
  const padB = 42;
  const innerW = chartW - padL - padR;
  const innerH = chartH - padT - padB;
  const baselineY = padT + innerH;

  const trendValues = active.dailyTrend.map((d) => d[metric]);
  const rawMax = Math.max(0, ...trendValues);
  const maxVal = rawMax > 0 ? rawMax : 1;
  const minVal =
    metric === 'position' && rawMax > 0
      ? Math.max(1, Math.min(...trendValues.filter((v) => v > 0), 1))
      : 0;

  const barStep = innerW / Math.max(1, active.dailyTrend.length);
  const barW = Math.max(8, Math.min(18, barStep * 0.62));

  const trendPoints = active.dailyTrend.map((d, i) => {
    const t = active.dailyTrend.length > 1 ? i / (active.dailyTrend.length - 1) : 0.5;
    const x = padL + barStep * i + barStep / 2;
    const val = d[metric];
    const ratio =
      rawMax === 0
        ? 0
        : metric === 'position'
          ? val <= 0
            ? 0
            : 1 - (val - minVal) / Math.max(1, maxVal - minVal)
          : val / maxVal;
    const clampedRatio = Math.max(0, Math.min(1, ratio));
    const barH = clampedRatio * (innerH - 8);
    const y = baselineY - barH;
    return {
      x,
      y,
      barH,
      color: spectrumColorAt(t),
      ...d,
    };
  });

  const smoothLinePath = buildSmoothCurvePath(trendPoints, padT + 2, baselineY);
  const areaPath =
    trendPoints.length > 1 && rawMax > 0
      ? `${smoothLinePath} L${trendPoints[trendPoints.length - 1].x.toFixed(1)},${baselineY.toFixed(1)} L${trendPoints[0].x.toFixed(1)},${baselineY.toFixed(1)} Z`
      : '';

  const maxQueryImp = Math.max(1, ...active.topQueries.map((q) => q.impressions));
  const maxDistrictSignal = Math.max(
    1,
    ...active.warsawDistricts.map((d) => d.impressions + d.clicks * 5),
    ...active.warsawSuburbs.map((d) => d.impressions + d.clicks * 5)
  );

  // Mini 3D gradient sparklines for KPI cards
  const sparkClicks = useMemo(
    () => buildSparklineGeometry(active.dailyTrend.map((d) => d.clicks)),
    [active.dailyTrend]
  );
  const sparkImps = useMemo(
    () => buildSparklineGeometry(active.dailyTrend.map((d) => d.impressions)),
    [active.dailyTrend]
  );
  const sparkCtr = useMemo(
    () => buildSparklineGeometry(active.dailyTrend.map((d) => d.ctrPct)),
    [active.dailyTrend]
  );
  const sparkPos = useMemo(
    () =>
      buildSparklineGeometry(
        active.dailyTrend.map((d) => (d.position > 0 ? Math.max(1, 30 - d.position) : 0))
      ),
    [active.dailyTrend]
  );

  useEffect(() => {
    const statusLabel = gsc?.connected
      ? hasLiveRows
        ? 'dane na żywo GSC'
        : 'połączono na żywo (0 odsłon i 0 kliknięć — oczekiwanie na indeksowanie 24-48h)'
      : gsc?.reason || 'brak połączenia GSC';
    const summary = [
      `Status GSC: ${statusLabel}, site=${gsc?.siteUrl || 'https://www.bmclinic.co/'}, zakres=${gsc?.dateRange || 'ostatnie 28 dni'}`,
      `REALNE KPI: kliknięcia=${active.totalClicks}, wyświetlenia=${active.totalImpressions}, CTR=${active.avgCtrPct}%, śr. pozycja=${active.avgPosition}`,
      active.topQueries.length > 0
        ? `Top zapytania: ${active.topQueries
            .slice(0, 5)
            .map((q) => `"${q.query}" (${q.clicks} kl., ${q.impressions} wyśw., poz. ${q.position})`)
            .join('; ')}`
        : 'Top zapytania: 0',
      `Urządzenia wg 4 podspecjalizacji: ${active.devicesBySpecialty
        .map(
          (sp) =>
            `${sp.label} (${sp.devices.map((d) => `${d.device} ${d.clicks}kl/${d.impressions}wyśw`).join(', ')})`
        )
        .join(' | ')}`,
      active.topPages.length > 0
        ? `Top podstrony: ${active.topPages.slice(0, 4).map((p) => `${p.page} (${p.clicks} kl.)`).join(', ')}`
        : 'Top podstrony: 0',
      `Dzielnice Warszawy: ${active.warsawDistricts.map((d) => `${d.district} (${d.clicks}kl/${d.impressions}wyśw)`).join(', ')}`,
    ].join('\n');
    registerGeminiPanelContext('gsc-charts', 'Google Search Control (dane realne)', summary);
    return () => unregisterGeminiPanelContext('gsc-charts');
  }, [active, gsc, hasLiveRows]);

  const activePoint =
    hoveredIdx !== null ? trendPoints[hoveredIdx] : trendPoints[trendPoints.length - 1];
  const hoveredBubble =
    hoveredBubbleIdx !== null ? active.topQueries.slice(0, 10)[hoveredBubbleIdx] ?? null : null;

  return (
    <section className="gsc-neon-stage rounded-3xl p-5 sm:p-6 text-[#f8fafc] space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-cyan-400/15 pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="font-[family-name:var(--font-fraunces)] text-xl font-semibold tracking-tight text-white">
              Google Search Control — Wykresy Spektrum SEO ({days} dni)
            </h2>
            {gsc?.connected ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-cyan-500/15 px-3 py-1 text-xs font-semibold text-cyan-200 shadow-[0_0_16px_rgba(0,229,255,0.22)]">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#00e5ff]" />
                Połączono na żywo ({gsc.siteUrl})
              </span>
            ) : !loading ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-pink-500/40 bg-pink-500/15 px-3 py-1 text-xs font-semibold text-pink-200">
                <AlertCircle className="h-3.5 w-3.5 text-[#ff1e56]" />
                Oczekuje na połączenie GSC
              </span>
            ) : null}
          </div>
          <p className="mt-1.5 text-xs text-slate-300">
            {gsc?.connected && !hasLiveRows
              ? 'Połączenie API działa (HTTP 200). Realny stan teraz: 0 odsłon i 0 kliknięć — wbudowany Gemini poinformuje Cię automatycznie, gdy Google zindeksuje pierwszy ruch.'
              : gsc?.dateRange
                ? `Zakres danych: ${gsc.dateRange} · ${gsc.source}`
                : gsc?.reason || 'Pobieranie realnych statystyk Google Search Console...'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-cyan-400/25 bg-slate-950/70 p-0.5">
            {([7, 28] as const).map((opt) => (
              <button
                key={opt}
                type="button"
                disabled={loading}
                onClick={() => setDays(opt)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  days === opt
                    ? 'bg-cyan-500/25 text-cyan-100 shadow-[0_0_12px_rgba(0,229,255,0.25)]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {opt} dni
              </button>
            ))}
          </div>
          <GeminiTriggerButton
            label="Raport Gemini (ruch i indeksowanie)"
            prompt="Podaj zwięzły raport ze stanu Google Search Control dla bmclinic.co: ile jest teraz realnych odsłon i kliknięć oraz jaki jest status indeksowania."
          />
          <button
            type="button"
            disabled={loading}
            onClick={() => void loadGsc(days)}
            className="gsc-neon-btn inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 text-[#00e5ff] ${loading ? 'animate-spin' : ''}`} />
            Odśwież z Google
          </button>
        </div>
      </div>

      {/* SMTP / Cron Diagnostic Notice when EMAIL_SERVER is missing */}
      {diagnostics && !diagnostics.emailServerConfigured ? (
        <div className="flex items-start gap-2.5 rounded-2xl border border-amber-400/40 bg-amber-500/10 px-4 py-3 text-xs text-amber-100">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
          <span>
            <strong className="text-amber-200">Poranny raport e-mail (07:00) wstrzymany:</strong> brak zmiennej{' '}
            <code className="rounded bg-black/40 px-1.5 py-0.5 text-amber-200">EMAIL_SERVER</code> (SMTP) w Vercel.
            Cron generuje podgląd bez błędu 503, a po dodaniu <code className="rounded bg-black/40 px-1.5 py-0.5 text-amber-200">EMAIL_SERVER</code> wysyłka ruszy automatycznie.
          </span>
        </div>
      ) : null}

      {/* Live Status Strip */}
      {geminiAlertNote ? (
        <div className="flex items-center gap-2.5 rounded-2xl border border-cyan-400/45 bg-cyan-500/12 px-4 py-3 text-xs text-cyan-100 shadow-[0_0_24px_rgba(0,229,255,0.16)]">
          <Bell className="h-4 w-4 shrink-0 text-[#00e5ff]" />
          <span>{geminiAlertNote}</span>
        </div>
      ) : (
        <div className="gsc-neon-inset flex items-center gap-2.5 rounded-2xl px-4 py-3 text-xs text-slate-200">
          <Bell className="h-4 w-4 shrink-0 text-[#00e5ff]" />
          <span>
            <strong className="text-white">Monitoring na żywo ({days} dni):</strong> wszystkie wskaźniki poniżej pokazują wyłącznie realne dane z Google Search Console (aktualnie{' '}
            <strong className="text-[#00e5ff]">{active.totalClicks} kliknięć</strong> i{' '}
            <strong className="text-[#f472b6]">{active.totalImpressions} wyświetleń</strong>
            {days === 28 && gsc?.last7d
              ? ` · ostatnie 7 dni: ${gsc.last7d.clicks} kl. / ${gsc.last7d.impressions} wyśw.`
              : ''}
            ).
          </span>
        </div>
      )}

      {/* 4 High-Contrast Hero KPI Cards (Image 1 neon accents + Image 2 clean typography & sparklines) */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: `Kliknięcia (${days} dni)`,
            val: active.totalClicks.toLocaleString('pl-PL'),
            sub: days === 28 && gsc?.last7d ? `Ostatnie 7 dni: ${gsc.last7d.clicks}` : 'Wejścia z Google',
            accent: '#00e5ff',
            spark: sparkClicks,
            gradId: 'kpiSparkClicks',
          },
          {
            label: `Wyświetlenia (${days} dni)`,
            val: active.totalImpressions.toLocaleString('pl-PL'),
            sub: days === 28 && gsc?.last7d ? `Ostatnie 7 dni: ${gsc.last7d.impressions}` : 'Widoczność w wynikach',
            accent: '#3b82f6',
            spark: sparkImps,
            gradId: 'kpiSparkImps',
          },
          {
            label: 'Średni CTR',
            val: `${active.avgCtrPct}%`,
            sub: 'Skuteczność tytułów',
            accent: '#ec4899',
            spark: sparkCtr,
            gradId: 'kpiSparkCtr',
          },
          {
            label: 'Średnia pozycja',
            val: active.avgPosition > 0 ? `#${active.avgPosition}` : '0',
            sub: 'Im niższa, tym lepiej',
            accent: '#ff1e56',
            spark: sparkPos,
            gradId: 'kpiSparkPos',
          },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="gsc-neon-card relative overflow-hidden rounded-2xl p-4 sm:p-5"
          >
            <div
              className="absolute inset-x-0 top-0 h-[2px]"
              style={{
                background: `linear-gradient(90deg, ${kpi.accent}, rgba(255,255,255,0.12))`,
              }}
            />
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-slate-300">{kpi.label}</p>
                <p className="mt-2 text-3xl font-bold tracking-tight text-white tabular-nums">
                  {kpi.val}
                </p>
                <p className="mt-1 text-[11px] text-slate-400">{kpi.sub}</p>
              </div>
              <svg viewBox="0 0 114 34" className="mt-1.5 h-10 w-28 shrink-0 overflow-visible">
                <defs>
                  <linearGradient id={`${kpi.gradId}-fill`} x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor={kpi.accent} stopOpacity="0.46" />
                    <stop offset="60%" stopColor={kpi.accent} stopOpacity="0.12" />
                    <stop offset="100%" stopColor={kpi.accent} stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id={`${kpi.gradId}-stroke`} x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor={kpi.accent} stopOpacity="0.72" />
                    <stop offset="60%" stopColor={kpi.accent} stopOpacity="1" />
                    <stop offset="100%" stopColor="#ffffff" stopOpacity="0.95" />
                  </linearGradient>
                </defs>
                {/* 3D Vertical Gradient Curtain */}
                <path d={kpi.spark.area} fill={`url(#${kpi.gradId}-fill)`} />
                {/* 3D Floating Drop Shadow */}
                <path
                  d={kpi.spark.line}
                  transform="translate(0, 3.2)"
                  fill="none"
                  stroke="#020512"
                  strokeWidth="3.2"
                  strokeOpacity="0.75"
                  strokeLinecap="round"
                />
                {/* Sculpted Neon Tube Stroke */}
                <path
                  d={kpi.spark.line}
                  fill="none"
                  stroke={`url(#${kpi.gradId}-stroke)`}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  style={{ filter: `drop-shadow(0 0 7px ${kpi.accent})` }}
                />
                {/* Top White Glass Specular Filament */}
                <path
                  d={kpi.spark.line}
                  transform="translate(0, -0.7)"
                  fill="none"
                  stroke="#ffffff"
                  strokeOpacity="0.55"
                  strokeWidth="0.85"
                  strokeLinecap="round"
                />
                {/* Luminous End-Cap Sphere */}
                <circle
                  cx={kpi.spark.endX}
                  cy={kpi.spark.endY}
                  r="3.2"
                  fill="#ffffff"
                  stroke={kpi.accent}
                  strokeWidth="1.6"
                  style={{ filter: `drop-shadow(0 0 6px ${kpi.accent})` }}
                />
              </svg>
            </div>
          </div>
        ))}
      </div>

      {/* 3D Visualization Mode Switcher: Real-Time WebGL2 Three.js + GLSL vs Isometric 2.5D Cockpit */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-200">
            <Box className="h-4 w-4 text-[#00e5ff]" />
            <span>Tryb wizualizacji 3D Google Search Control</span>
          </div>
          <div className="gsc-neon-inset inline-flex rounded-xl p-1 text-xs font-semibold">
            {(
              [
                { id: 'webgl', label: 'Scena 3D WebGL2 (Three.js + GLSL)' },
                { id: 'iso', label: 'Kokpit 2.5D SVG' },
                { id: 'both', label: 'Oba widoki' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                data-bm-no-3d="1"
                onClick={() => setStage3dMode(opt.id)}
                className={`rounded-lg px-3 py-1.5 transition cursor-pointer ${
                  stage3dMode === opt.id
                    ? 'gsc-neon-cta text-white'
                    : 'text-slate-400 hover:text-cyan-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {(stage3dMode === 'webgl' || stage3dMode === 'both') && (
          <GscRealtimeWebGL3DStage
            dailyTrend={active.dailyTrend}
            topQueries={active.topQueries}
            devicesBySpecialty={active.devicesBySpecialty}
            totalClicks={active.totalClicks}
            totalImpressions={active.totalImpressions}
            avgCtrPct={active.avgCtrPct}
            avgPosition={active.avgPosition}
            confirmedVisits28d={zlSummary?.last28dConfirmed ?? 0}
          />
        )}

        {(stage3dMode === 'iso' || stage3dMode === 'both') && (
          <GscIsometric3DChart
            dailyTrend={active.dailyTrend}
            topQueries={active.topQueries}
            devicesBySpecialty={active.devicesBySpecialty}
            totalClicks={active.totalClicks}
            totalImpressions={active.totalImpressions}
            avgCtrPct={active.avgCtrPct}
            avgPosition={active.avgPosition}
            confirmedVisits28d={zlSummary?.last28dConfirmed ?? 0}
          />
        )}
      </div>

      {/* Chart 1: 28-Day Neon Spectrum Histogram + Trend Curve (Signature Image 1 Chart) */}
      <div className="gsc-neon-card rounded-2xl p-4 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <TrendingUp className="h-4 w-4 text-[#00e5ff]" />
              <h3 className="text-base font-semibold text-white">
                1. Trend dzienny (28 dni) — Spektrum Ruchu
              </h3>
            </div>
            {activePoint && (
              <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl border border-cyan-400/20 bg-[#040817]/90 px-3 py-1 text-xs text-slate-300">
                <span className="font-mono font-semibold text-white">{activePoint.date}</span>
                <span>
                  Kliknięcia: <strong className="text-[#00e5ff]">{activePoint.clicks}</strong>
                </span>
                <span>
                  Wyświetlenia: <strong className="text-[#60a5fa]">{activePoint.impressions}</strong>
                </span>
                <span>
                  CTR: <strong className="text-[#f472b6]">{activePoint.ctrPct}%</strong>
                </span>
                <span>
                  Pozycja: <strong className="text-white">{activePoint.position || '—'}</strong>
                </span>
              </div>
            )}
          </div>

          <div className="relative z-20 flex flex-wrap items-center gap-2">
            {/* Visual mode switch: Spectrum 3D Bars vs Smooth Area */}
            <div className="gsc-neon-inset inline-flex rounded-xl p-1 text-xs font-semibold">
              <button
                type="button"
                data-bm-no-3d="1"
                aria-pressed={trendMode === 'spectrum'}
                onClick={() => setTrendMode('spectrum')}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 transition cursor-pointer ${
                  trendMode === 'spectrum'
                    ? 'gsc-neon-cta text-white'
                    : 'text-slate-400 hover:text-cyan-200'
                }`}
              >
                <BarChart3 className="h-3.5 w-3.5 pointer-events-none" />
                Spektrum
              </button>
              <button
                type="button"
                data-bm-no-3d="1"
                aria-pressed={trendMode === 'area'}
                onClick={() => setTrendMode('area')}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 transition cursor-pointer ${
                  trendMode === 'area'
                    ? 'gsc-neon-cta text-white'
                    : 'text-slate-400 hover:text-pink-200'
                }`}
              >
                <Activity className="h-3.5 w-3.5 pointer-events-none" />
                Obszar
              </button>
            </div>

            {/* Metric Selector */}
            <div className="gsc-neon-inset inline-flex rounded-xl p-1 text-xs font-semibold">
              {(
                [
                  ['impressions', 'Wyświetlenia'],
                  ['clicks', 'Kliknięcia'],
                  ['ctrPct', 'CTR %'],
                  ['position', 'Pozycja'],
                ] as const
              ).map(([k, label]) => (
                <button
                  key={k}
                  type="button"
                  data-bm-no-3d="1"
                  aria-pressed={metric === k}
                  onClick={() => setMetric(k)}
                  className={`rounded-lg px-2.5 py-1.5 transition cursor-pointer ${
                    metric === k
                      ? 'gsc-neon-cta text-white'
                      : 'text-slate-400 hover:text-cyan-200'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <svg viewBox={`0 0 ${chartW} ${chartH}`} className="h-64 w-full overflow-visible">
          <defs>
            <linearGradient id="gscSpectrumPanelBg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#050c20" />
              <stop offset="48%" stopColor="#040714" />
              <stop offset="100%" stopColor="#140823" />
            </linearGradient>
            {/* Ambient 3D Stage Floor Spotlights (Cyan left + Magenta right) */}
            <radialGradient id="gscFloorCyanGlow" cx="22%" cy="94%" r="48%">
              <stop offset="0%" stopColor="#00e5ff" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#00e5ff" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="gscFloorPinkGlow" cx="80%" cy="94%" r="48%">
              <stop offset="0%" stopColor="#ff1e56" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#ff1e56" stopOpacity="0" />
            </radialGradient>
            {/* Primary 3D Neon Tube Spectrum Gradient */}
            <linearGradient id="gscSpectrumLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00e5ff" />
              <stop offset="32%" stopColor="#3b82f6" />
              <stop offset="66%" stopColor="#ec4899" />
              <stop offset="100%" stopColor="#ff1e56" />
            </linearGradient>
            {/* Back Depth Parallax Ribbon Gradient */}
            <linearGradient id="gscLineBackDepthGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.48" />
              <stop offset="50%" stopColor="#7c3aed" stopOpacity="0.52" />
              <stop offset="100%" stopColor="#db2777" stopOpacity="0.48" />
            </linearGradient>
            {/* Bi-Directional 3D Area Fill: Horizontal Spectrum + Vertical Gloss-to-Shadow Mask */}
            <linearGradient id="gsc3dAreaFadeMaskGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
              <stop offset="32%" stopColor="#ffffff" stopOpacity="0.52" />
              <stop offset="72%" stopColor="#ffffff" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.0" />
            </linearGradient>
            <mask id="gsc3dAreaFadeMask">
              <rect x={padL} y={padT} width={innerW} height={innerH} fill="url(#gsc3dAreaFadeMaskGrad)" />
            </mask>
            <linearGradient id="gscFloorDeckGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.24" />
              <stop offset="45%" stopColor="#ec4899" stopOpacity="0.10" />
              <stop offset="100%" stopColor="#040714" stopOpacity="0" />
            </linearGradient>
            <filter id="gscNeonGlow" x="-20%" y="-25%" width="140%" height="150%">
              <feGaussianBlur stdDeviation="3.4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="gscCurveShadow" x="-10%" y="-15%" width="120%" height="150%">
              <feGaussianBlur stdDeviation="4.5" />
            </filter>
            <radialGradient id="gsc3dOrbSpecular" cx="35%" cy="30%" r="68%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="45%" stopColor="#67e8f9" />
              <stop offset="100%" stopColor="#ec4899" />
            </radialGradient>
          </defs>

          {/* 3D Backlit Stage Chamber Box */}
          <rect
            x={padL}
            y={padT}
            width={innerW}
            height={innerH + 14}
            rx="14"
            fill="url(#gscSpectrumPanelBg)"
            stroke="rgba(56,189,248,0.26)"
          />
          <rect x={padL} y={padT} width={innerW} height={innerH + 14} rx="14" fill="url(#gscFloorCyanGlow)" />
          <rect x={padL} y={padT} width={innerW} height={innerH + 14} rx="14" fill="url(#gscFloorPinkGlow)" />
          {/* Reflective 3D Horizon Floor Strip */}
          <rect
            x={padL + 1}
            y={baselineY}
            width={innerW - 2}
            height={13}
            rx="4"
            fill="url(#gscFloorDeckGrad)"
          />

          {/* Horizontal Gridlines & Sharp Y-Axis Labels */}
          {[0, 0.25, 0.5, 0.75, 1].map((t, idx) => {
            const y = padT + t * innerH;
            const labelVal =
              rawMax === 0
                ? t === 1
                  ? '0'
                  : ''
                : metric === 'position'
                  ? (minVal + t * (maxVal - minVal)).toFixed(1)
                  : metric === 'ctrPct'
                    ? `${(maxVal * (1 - t)).toFixed(1)}%`
                    : Math.round(maxVal * (1 - t)).toString();
            return (
              <g key={idx}>
                <line
                  x1={padL + 1}
                  y1={y}
                  x2={chartW - padR - 1}
                  y2={y}
                  stroke={t === 1 ? 'rgba(56,189,248,0.42)' : 'rgba(148,163,184,0.14)'}
                  strokeDasharray={t === 1 ? undefined : '3 5'}
                />
                <text
                  x={padL - 10}
                  y={y + 4}
                  textAnchor="end"
                  fill="#94a3b8"
                  fontSize="11"
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                >
                  {labelVal}
                </text>
              </g>
            );
          })}

          {/* Bi-Directional 3D Volumetric Area Curtain (rich in Obszar mode, subtle atmospheric wash in Spektrum mode) */}
          {areaPath && (
            <g opacity={trendMode === 'area' ? 0.88 : 0.26}>
              {/* Rear parallax depth fill (offset +5, -5 for sculpted 3D extrusion) */}
              {trendMode === 'area' && (
                <path
                  d={areaPath}
                  transform="translate(5, -5)"
                  fill="url(#gscLineBackDepthGrad)"
                  mask="url(#gsc3dAreaFadeMask)"
                  opacity="0.48"
                />
              )}
              {/* Front spectrum-swept glowing curtain */}
              <path
                d={areaPath}
                fill="url(#gscSpectrumLineGrad)"
                mask="url(#gsc3dAreaFadeMask)"
              />
            </g>
          )}

          {/* Mode A: Spectrum 3D Bars (Image 1 exact cyan -> blue -> violet -> magenta -> crimson sweep) */}
          {trendMode === 'spectrum' &&
            trendPoints.map((pt, i) => {
              const isHov = hoveredIdx === i;
              const h = pt.barH > 0 ? Math.max(4, pt.barH) : 2;
              const bx = pt.x - barW / 2;
              const by = baselineY - h;
              const reflH = pt.barH > 0 ? Math.min(12, Math.max(4, h * 0.14)) : 0;
              return (
                <g key={`bar-${pt.date}`}>
                  {/* Subtle floor neon reflection */}
                  {reflH > 0 && (
                    <rect
                      x={bx}
                      y={baselineY + 1}
                      width={barW}
                      height={reflH}
                      rx="2"
                      fill={pt.color}
                      fillOpacity={isHov ? 0.36 : 0.18}
                    />
                  )}
                  {/* Main spectrum column */}
                  <rect
                    x={bx}
                    y={by}
                    width={barW}
                    height={h}
                    rx="3.5"
                    fill={pt.color}
                    fillOpacity={pt.barH > 0 ? (isHov ? 0.98 : 0.78) : 0.22}
                    style={{
                      filter: isHov && pt.barH > 0 ? `drop-shadow(0 0 10px ${pt.color})` : undefined,
                    }}
                  />
                  {/* Crisp luminous top cap */}
                  {pt.barH > 0 && (
                    <rect
                      x={bx}
                      y={by}
                      width={barW}
                      height={3}
                      rx="1.5"
                      fill="#ffffff"
                      fillOpacity={isHov ? 0.96 : 0.68}
                    />
                  )}
                </g>
              );
            })}

          {/* 4-Layer Sculpted 3D Tubular Neon Line Curve (Shadow -> Parallax Back Ribbon -> Volumetric Bloom -> Neon Tube -> White Specular Highlight) */}
          {smoothLinePath && (
            <g>
              {/* Layer 1: Soft dark cast drop-shadow floating beneath the curve */}
              <path
                d={smoothLinePath}
                transform="translate(0, 7)"
                fill="none"
                stroke="#01030a"
                strokeWidth={trendMode === 'area' ? 7 : 5}
                strokeOpacity="0.82"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#gscCurveShadow)"
              />
              {/* Layer 2: 3D Parallax Rear Depth Ribbon */}
              <path
                d={smoothLinePath}
                transform="translate(4.5, -5.5)"
                fill="none"
                stroke="url(#gscLineBackDepthGrad)"
                strokeWidth={trendMode === 'area' ? 2.4 : 1.5}
                strokeOpacity={trendMode === 'area' ? 0.65 : 0.32}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Layer 3: Wide volumetric neon aura */}
              <path
                d={smoothLinePath}
                fill="none"
                stroke="url(#gscSpectrumLineGrad)"
                strokeWidth={trendMode === 'area' ? 9.5 : 6.5}
                strokeOpacity={trendMode === 'area' ? 0.28 : 0.18}
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#gscNeonGlow)"
              />
              {/* Layer 4: Primary sculpted 3D neon tube */}
              <path
                d={smoothLinePath}
                fill="none"
                stroke="url(#gscSpectrumLineGrad)"
                strokeWidth={trendMode === 'area' ? 3.8 : 2.8}
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#gscNeonGlow)"
              />
              {/* Layer 5: Crisp top specular glass highlight wire */}
              <path
                d={smoothLinePath}
                transform="translate(0, -1.1)"
                fill="none"
                stroke="#ffffff"
                strokeWidth={trendMode === 'area' ? 1.15 : 0.85}
                strokeOpacity={trendMode === 'area' ? 0.78 : 0.56}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          )}

          {/* Hover Vertical Crosshair + 3D Glass Data Orbs + X-Axis Dates */}
          {trendPoints.map((pt, i) => {
            const isHov = hoveredIdx === i;
            return (
              <g
                key={pt.date}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="cursor-pointer"
              >
                {isHov && (
                  <line
                    x1={pt.x}
                    y1={padT + 2}
                    x2={pt.x}
                    y2={baselineY}
                    stroke="#e2e8f0"
                    strokeOpacity="0.52"
                    strokeDasharray="3 3"
                  />
                )}
                {(isHov || trendMode === 'area' || pt.barH > 0) && (
                  <g>
                    {isHov && (
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={11}
                        fill={pt.color}
                        fillOpacity="0.28"
                      />
                    )}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isHov ? 6.2 : trendMode === 'area' ? 3.8 : 2.8}
                      fill={isHov ? 'url(#gsc3dOrbSpecular)' : pt.color}
                      stroke={isHov ? '#ffffff' : '#040714'}
                      strokeWidth={isHov ? 2 : 1.1}
                    />
                  </g>
                )}
                {/* Wide invisible hover column */}
                <rect
                  x={pt.x - barStep / 2}
                  y={padT}
                  width={barStep}
                  height={innerH + 14}
                  fill="transparent"
                />
                {(i % 5 === 0 || i === trendPoints.length - 1) && (
                  <text
                    x={pt.x}
                    y={chartH - 8}
                    textAnchor="middle"
                    fill={isHov ? '#ffffff' : '#94a3b8'}
                    fontSize="10.5"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                  >
                    {pt.date.slice(5)}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Row 2: Top Queries Spectrum Bars + Interactive SEO Opportunity Radar */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="gsc-neon-card rounded-2xl p-4 sm:p-5 space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Search className="h-4 w-4 text-[#00e5ff]" />
              <h3 className="text-sm font-semibold text-white">
                2. Top zapytania SEO (kliknięcia, CTR i pozycja)
              </h3>
            </div>
            <span className="text-[11px] font-mono text-slate-400">
              {active.topQueries.length} fraz
            </span>
          </div>

          {active.topQueries.length === 0 ? (
            <div className="gsc-neon-inset flex h-48 flex-col items-center justify-center rounded-xl text-center text-xs text-slate-400">
              <p className="text-2xl font-bold text-slate-200">0</p>
              <p className="mt-1">Brak zarejestrowanych zapytań w Google Search Console</p>
            </div>
          ) : (
            <div className="space-y-3">
              {active.topQueries.slice(0, 8).map((q, idx) => {
                const barPct = Math.max(8, Math.round((q.impressions / maxQueryImp) * 100));
                const posClass =
                  q.position <= 3.5
                    ? 'text-[#00e5ff] bg-cyan-500/15 border-cyan-400/40'
                    : q.position <= 10
                      ? 'text-blue-200 bg-blue-500/15 border-blue-400/40'
                      : 'text-pink-200 bg-pink-500/15 border-pink-400/40';
                return (
                  <div key={q.query} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="flex min-w-0 items-center gap-2">
                        <span className="font-mono text-[11px] text-slate-400">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="truncate font-semibold text-slate-100">{q.query}</span>
                      </span>
                      <div className="flex shrink-0 items-center gap-2 font-mono text-[11px]">
                        <span className="text-[#00e5ff] font-semibold">{q.clicks} kl.</span>
                        <span className="text-slate-300">{q.impressions} wyśw.</span>
                        <span className={`rounded-md border px-1.5 py-0.5 font-bold ${posClass}`}>
                          #{q.position}
                        </span>
                      </div>
                    </div>
                    <div
                      className="h-3 w-full overflow-hidden rounded-full border border-cyan-400/20 p-[2px]"
                      style={{
                        background: 'linear-gradient(180deg, #020512 0%, #0a142d 100%)',
                        boxShadow:
                          'inset 0 2px 5px rgba(0,0,0,0.86), 0 1px 0 rgba(224,242,254,0.08)',
                      }}
                    >
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${barPct}%`,
                          background:
                            'linear-gradient(180deg, rgba(255,255,255,0.44) 0%, rgba(255,255,255,0.08) 44%, rgba(0,0,0,0.28) 100%), linear-gradient(90deg, #00e5ff 0%, #3b82f6 42%, #ec4899 82%, #ff1e56 100%)',
                          boxShadow:
                            'inset 0 1px 1.5px rgba(255,255,255,0.72), 0 0 14px rgba(0,229,255,0.42), 0 2px 6px rgba(0,0,0,0.65)',
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Chart 3: Interactive Opportunity Bubble Matrix (Position vs Impressions) */}
        <div className="gsc-neon-card rounded-2xl p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-white">
              3. Macierz Szans SEO (Pozycja vs Wyświetlenia)
            </h3>
            <span className="rounded-full border border-cyan-400/35 bg-cyan-500/10 px-2.5 py-0.5 text-[11px] font-medium text-[#67e8f9]">
              Strefa wzrostów: poz. 4–12
            </span>
          </div>

          <svg viewBox="0 0 420 228" className="h-56 w-full">
            <defs>
              <linearGradient id="gscMatrixNeonBg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#050b1d" />
                <stop offset="55%" stopColor="#080e24" />
                <stop offset="100%" stopColor="#120722" />
              </linearGradient>
              <radialGradient id="gscBubble3DCyan" cx="32%" cy="28%" r="68%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
                <stop offset="32%" stopColor="#67e8f9" stopOpacity="0.86" />
                <stop offset="72%" stopColor="#00b4d8" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#033b59" stopOpacity="0.92" />
              </radialGradient>
              <radialGradient id="gscBubble3DBlue" cx="32%" cy="28%" r="68%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
                <stop offset="32%" stopColor="#93c5fd" stopOpacity="0.86" />
                <stop offset="72%" stopColor="#2563eb" stopOpacity="0.74" />
                <stop offset="100%" stopColor="#172554" stopOpacity="0.92" />
              </radialGradient>
              <radialGradient id="gscBubble3DMagenta" cx="32%" cy="28%" r="68%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
                <stop offset="32%" stopColor="#f9a8d4" stopOpacity="0.86" />
                <stop offset="72%" stopColor="#db2777" stopOpacity="0.76" />
                <stop offset="100%" stopColor="#500724" stopOpacity="0.94" />
              </radialGradient>
            </defs>
            <rect
              x="44"
              y="12"
              width="362"
              height="180"
              rx="12"
              fill="url(#gscMatrixNeonBg)"
              stroke="rgba(56,189,248,0.22)"
            />
            {/* Target Quick-Wins Zone (Pos 4-12) */}
            <rect
              x="116"
              y="18"
              width="178"
              height="112"
              rx="10"
              fill="rgba(0,229,255,0.08)"
              stroke="rgba(0,229,255,0.42)"
              strokeDasharray="4 4"
            />
            <rect
              x="128"
              y="22"
              width="154"
              height="17"
              rx="8.5"
              fill="rgba(4,8,20,0.86)"
              stroke="rgba(0,229,255,0.3)"
            />
            <text x="205" y="33.5" textAnchor="middle" fill="#67e8f9" fontSize="9.2" fontWeight="700">
              Szybkie wygrane (poz. 4–12)
            </text>

            {/* Axes */}
            <line x1="44" y1="192" x2="406" y2="192" stroke="rgba(148,163,184,0.28)" />
            <line x1="44" y1="12" x2="44" y2="192" stroke="rgba(148,163,184,0.28)" />
            <text x="225" y="216" textAnchor="middle" fill="#94a3b8" fontSize="10.5">
              Średnia pozycja w Google (1 → 15)
            </text>
            <text
              x="16"
              y="104"
              textAnchor="middle"
              fill="#94a3b8"
              fontSize="10.5"
              transform="rotate(-90 16 104)"
            >
              Wyświetlenia
            </text>

            {active.topQueries.length === 0 ? (
              <text x="225" y="122" textAnchor="middle" fill="#94a3b8" fontSize="12">
                0 punktów danych (oczekiwanie na pierwsze zapytania GSC)
              </text>
            ) : (
              active.topQueries.slice(0, 10).map((q, idx) => {
                const bx = 56 + (Math.min(15, Math.max(1, q.position)) / 15) * 334;
                const by = 180 - (q.impressions / maxQueryImp) * 124;
                const br = Math.max(
                  8,
                  Math.min(18, 7 + (q.impressions / maxQueryImp) * 10)
                );
                const col =
                  q.position <= 3.5 ? '#00e5ff' : q.position <= 10 ? '#3b82f6' : '#ec4899';
                const sphereFill =
                  q.position <= 3.5
                    ? 'url(#gscBubble3DCyan)'
                    : q.position <= 10
                      ? 'url(#gscBubble3DBlue)'
                      : 'url(#gscBubble3DMagenta)';
                const isHov = hoveredBubbleIdx === idx;
                const rad = isHov ? br + 3 : br;
                return (
                  <g
                    key={q.query}
                    onMouseEnter={() => setHoveredBubbleIdx(idx)}
                    onMouseLeave={() => setHoveredBubbleIdx(null)}
                    className="cursor-pointer"
                  >
                    {/* Grounded 3D Cast Shadow beneath glass sphere */}
                    <ellipse
                      cx={bx}
                      cy={by + rad + 4}
                      rx={rad * 0.85}
                      ry={3.2}
                      fill="#01030b"
                      fillOpacity="0.72"
                    />
                    {/* 3D Illuminated Glass Sphere */}
                    <circle
                      cx={bx}
                      cy={by}
                      r={rad}
                      fill={sphereFill}
                      fillOpacity={isHov ? 0.96 : 0.84}
                      stroke={isHov ? '#ffffff' : col}
                      strokeWidth={isHov ? 2.2 : 1.4}
                      style={{ filter: `drop-shadow(0 4px 10px ${col}99)` }}
                    />
                    {/* Crisp Top-Left Specular Glint */}
                    <ellipse
                      cx={bx - rad * 0.3}
                      cy={by - rad * 0.34}
                      rx={rad * 0.28}
                      ry={rad * 0.16}
                      transform={`rotate(-28 ${bx - rad * 0.3} ${by - rad * 0.34})`}
                      fill="#ffffff"
                      fillOpacity="0.58"
                    />
                    <text
                      x={bx}
                      y={by + 3.5}
                      textAnchor="middle"
                      fill="#ffffff"
                      fontSize="9.5"
                      fontWeight="800"
                      style={{ textShadow: '0 1px 3px rgba(0,0,0,0.85)' }}
                    >
                      {idx + 1}
                    </text>
                  </g>
                );
              })
            )}
          </svg>

          {/* Interactive Hovered Bubble Readout */}
          <div className="gsc-neon-inset rounded-xl px-3.5 py-2 text-xs text-slate-300">
            {hoveredBubble ? (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-white">„{hoveredBubble.query}”</span>
                <span className="font-mono text-[11px]">
                  <strong className="text-[#00e5ff]">{hoveredBubble.clicks} kl.</strong> ·{' '}
                  <strong className="text-blue-300">{hoveredBubble.impressions} wyśw.</strong> ·{' '}
                  CTR {hoveredBubble.ctrPct}% ·{' '}
                  <strong className="text-pink-300">poz. #{hoveredBubble.position}</strong>
                </span>
              </div>
            ) : (
              <span className="text-[11px] text-slate-400">
                Najedź na dowolny numer na wykresie, aby podejrzeć dokładną frazę i jej potencjał.
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Chart 4: 4 Sub-Specialty Concentric Neon Device Rings (Image 1 top-right rings) */}
      <div className="gsc-neon-card rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Smartphone className="h-4 w-4 text-[#00e5ff]" />
            <h3 className="text-sm font-semibold text-white">
              4. Urządzenia wg podspecjalizacji (Mobile · Desktop · Tablet)
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#00e5ff] shadow-[0_0_8px_#00e5ff]" />
              Mobile
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ec4899] shadow-[0_0_8px_#ec4899]" />
              Desktop
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#3b82f6] shadow-[0_0_8px_#3b82f6]" />
              Tablet
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {active.devicesBySpecialty.map((sp) => {
            const spClicks = sp.devices.reduce((s, d) => s + d.clicks, 0);
            const spImps = sp.devices.reduce((s, d) => s + d.impressions, 0);
            const useImpressions = spClicks === 0 && spImps > 0;
            const spTotal = useImpressions ? spImps : spClicks;
            const r = 42;
            const c = 2 * Math.PI * r;
            let offset = 0;
            const segs = sp.devices.map((d) => {
              const val = useImpressions ? d.impressions : d.clicks;
              const pct = spTotal > 0 ? val / spTotal : 0;
              const len = pct * c;
              const seg = {
                ...d,
                val,
                pct: Math.round(pct * 100),
                dash: `${len.toFixed(1)} ${(c - len).toFixed(1)}`,
                offset: -offset,
              };
              offset += len;
              return seg;
            });
            const topSeg = [...segs].sort((a, b) => b.pct - a.pct)[0];

            return (
              <div key={sp.key} className="gsc-neon-inset rounded-2xl p-4 space-y-3">
                <div className="space-y-0.5">
                  <p className="truncate text-sm font-semibold text-white">{sp.label}</p>
                  <p className="font-mono text-[11px] text-slate-400">
                    {sp.totalClicks} kl. · {sp.totalImpressions} wyśw.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <svg viewBox="0 0 120 120" className="h-24 w-24 shrink-0 overflow-visible">
                    <defs>
                      <linearGradient id={`devGrad-${sp.key}-MOBILE`} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#cffafe" />
                        <stop offset="42%" stopColor="#00e5ff" />
                        <stop offset="100%" stopColor="#0284c7" />
                      </linearGradient>
                      <linearGradient id={`devGrad-${sp.key}-DESKTOP`} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#fbcfe8" />
                        <stop offset="45%" stopColor="#ec4899" />
                        <stop offset="100%" stopColor="#9d174d" />
                      </linearGradient>
                      <linearGradient id={`devGrad-${sp.key}-TABLET`} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#bfdbfe" />
                        <stop offset="45%" stopColor="#3b82f6" />
                        <stop offset="100%" stopColor="#312e81" />
                      </linearGradient>
                      <radialGradient id={`devHub-${sp.key}`} cx="35%" cy="25%" r="75%">
                        <stop offset="0%" stopColor="#172554" stopOpacity="0.92" />
                        <stop offset="65%" stopColor="#060c1f" stopOpacity="0.98" />
                        <stop offset="100%" stopColor="#020512" stopOpacity="1" />
                      </radialGradient>
                      <linearGradient id={`devSheen-${sp.key}`} x1="15%" y1="0%" x2="85%" y2="100%">
                        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.52" />
                        <stop offset="45%" stopColor="#ffffff" stopOpacity="0.06" />
                        <stop offset="100%" stopColor="#000000" stopOpacity="0.28" />
                      </linearGradient>
                    </defs>
                    {/* Floating 3D Cast Shadow Ring underneath donut */}
                    <circle
                      cx="60"
                      cy="65"
                      r={r}
                      fill="none"
                      stroke="#01030c"
                      strokeOpacity="0.82"
                      strokeWidth="13"
                      style={{ filter: 'blur(3.2px)' }}
                    />
                    {/* Calibrated outer hair-ring (Image 1 neon dial detail) */}
                    <circle
                      cx="60"
                      cy="60"
                      r="55"
                      fill="none"
                      stroke="rgba(56,189,248,0.28)"
                      strokeWidth="1"
                      strokeDasharray="2 5"
                    />
                    {/* Recessed 3D Dark Glass Inner Hub */}
                    <circle
                      cx="60"
                      cy="60"
                      r="34.5"
                      fill={`url(#devHub-${sp.key})`}
                      stroke="rgba(125,211,252,0.24)"
                      strokeWidth="1"
                    />
                    <g transform="rotate(-90 60 60)">
                      {/* Sculpted Dark Trough Track */}
                      <circle
                        cx="60"
                        cy="60"
                        r={r}
                        fill="none"
                        stroke="rgba(2,6,20,0.88)"
                        strokeWidth="13"
                      />
                      <circle
                        cx="60"
                        cy="60"
                        r={r}
                        fill="none"
                        stroke="rgba(148,163,184,0.16)"
                        strokeWidth="11"
                      />
                      {segs.map((seg) =>
                        seg.pct > 0 ? (
                          <circle
                            key={seg.device}
                            cx="60"
                            cy="60"
                            r={r}
                            fill="none"
                            stroke={`url(#devGrad-${sp.key}-${seg.device})`}
                            strokeWidth="11.5"
                            strokeDasharray={seg.dash}
                            strokeDashoffset={seg.offset}
                            style={{
                              filter: `drop-shadow(0 3px 7px ${DEVICE_COLORS[seg.device] || '#3b82f6'}aa)`,
                            }}
                          />
                        ) : null
                      )}
                    </g>
                    {/* Overhead 3D Glass Bevel Specular Highlight Rim */}
                    <circle
                      cx="60"
                      cy="60"
                      r={r + 4.4}
                      fill="none"
                      stroke={`url(#devSheen-${sp.key})`}
                      strokeWidth="1.4"
                      pointerEvents="none"
                    />
                    <text
                      x="60"
                      y="58"
                      textAnchor="middle"
                      fill="#ffffff"
                      fontSize="17"
                      fontWeight="700"
                      fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    >
                      {spTotal > 0 ? `${topSeg?.pct ?? 0}%` : '0%'}
                    </text>
                    <text
                      x="60"
                      y="73"
                      textAnchor="middle"
                      fill="#94a3b8"
                      fontSize="8.5"
                      fontWeight="600"
                    >
                      {spTotal > 0 ? (useImpressions ? 'WYŚW.' : topSeg?.device) : 'BRAK DANYCH'}
                    </text>
                  </svg>

                  <div className="min-w-0 flex-1 space-y-2 text-[11.5px]">
                    {segs.map((seg) => (
                      <div key={seg.device} className="space-y-1">
                        <div className="flex items-center justify-between gap-1.5 whitespace-nowrap">
                          <span className="flex items-center gap-1.5 font-medium text-slate-200">
                            <span
                              className="h-2.5 w-2.5 shrink-0 rounded-full"
                              style={{
                                background: `radial-gradient(circle at 32% 30%, #ffffff 0%, ${DEVICE_COLORS[seg.device] || '#3b82f6'} 60%, #091026 100%)`,
                                boxShadow: `0 0 8px ${DEVICE_COLORS[seg.device] || '#3b82f6'}`,
                              }}
                            />
                            {seg.device === 'MOBILE'
                              ? 'Mobile'
                              : seg.device === 'DESKTOP'
                                ? 'Desktop'
                                : 'Tablet'}
                          </span>
                          <span className="font-mono font-semibold text-white tabular-nums">
                            {seg.val} ({seg.pct}%)
                          </span>
                        </div>
                        <div
                          className="h-2 w-full overflow-hidden rounded-full p-[1.5px]"
                          style={{
                            background: 'linear-gradient(180deg, #020512 0%, #0a142d 100%)',
                            boxShadow: 'inset 0 1.5px 4px rgba(0,0,0,0.84)',
                          }}
                        >
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${seg.pct}%`,
                              background: `linear-gradient(180deg, rgba(255,255,255,0.46) 0%, rgba(255,255,255,0.06) 45%, rgba(0,0,0,0.28) 100%), ${DEVICE_COLORS[seg.device] || '#3b82f6'}`,
                              boxShadow:
                                seg.pct > 0
                                  ? `0 0 10px ${DEVICE_COLORS[seg.device] || '#3b82f6'}88`
                                  : 'none',
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Chart 5: Top Subpages Neon Concentric Ring + Breakdown */}
      <div className="gsc-neon-card rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <PieChart className="h-4 w-4 text-[#ec4899]" />
            <h3 className="text-sm font-semibold text-white">
              5. Top podstrony BM Clinic (udział ruchu)
            </h3>
          </div>
          <span className="text-[11px] text-slate-400">
            Rozkład wejść i wyświetleń wg podstron serwisu
          </span>
        </div>

        {active.topPages.length === 0 ? (
          <div className="gsc-neon-inset flex flex-col sm:flex-row items-center gap-6 rounded-2xl p-5">
            <svg viewBox="0 0 140 140" className="h-32 w-32 shrink-0">
              <circle
                cx="70"
                cy="70"
                r="60"
                fill="none"
                stroke="rgba(56,189,248,0.2)"
                strokeWidth="1"
                strokeDasharray="2 5"
              />
              <circle
                cx="70"
                cy="70"
                r="46"
                fill="none"
                stroke="rgba(148,163,184,0.14)"
                strokeWidth="20"
              />
              <text
                x="70"
                y="76"
                textAnchor="middle"
                fill="#94a3b8"
                fontSize="20"
                fontWeight="700"
              >
                0
              </text>
            </svg>
            <div className="text-xs text-slate-300">
              <p className="font-semibold text-white">0 podstron z ruchem w Google Search Console</p>
              <p className="mt-1 text-slate-400">
                Gdy pojawią się pierwsze wejścia z wyszukiwarki, wykres automatycznie pokaże procentowy udział podstron (np. /proktologia, /flebologia, /chirurgia, /medycyna-estetyczna).
              </p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row items-center gap-6">
            {(() => {
              const pages = active.topPages.slice(0, 6);
              const totalClicks = pages.reduce((s, pg) => s + pg.clicks, 0);
              const totalImps = pages.reduce((s, pg) => s + pg.impressions, 0);
              const byImpressions = totalClicks === 0 && totalImps > 0;
              const total = Math.max(1, byImpressions ? totalImps : totalClicks);
              const r = 48;
              const c = 2 * Math.PI * r;
              let offset = 0;
              const pieSegs = pages.map((pg, idx) => {
                const val = byImpressions ? pg.impressions : pg.clicks;
                const pct = val / total;
                const len = pct * c;
                const seg = {
                  ...pg,
                  val,
                  color: PAGE_PIE_COLORS[idx % PAGE_PIE_COLORS.length],
                  pct: Math.round(pct * 100),
                  dash: `${len.toFixed(1)} ${(c - len).toFixed(1)}`,
                  offset: -offset,
                };
                offset += len;
                return seg;
              });

              const PAGE_PIE_3D_GRADS: Array<[string, string, string]> = [
                ['#cffafe', '#00e5ff', '#0284c7'],
                ['#bfdbfe', '#3b82f6', '#1d4ed8'],
                ['#ddd6fe', '#8b5cf6', '#5b21b6'],
                ['#fbcfe8', '#ec4899', '#9d174d'],
                ['#fecdd3', '#ff1e56', '#9f1239'],
                ['#bae6fd', '#38bdf8', '#0369a1'],
              ];

              return (
                <>
                  <svg viewBox="0 0 156 156" className="h-44 w-44 shrink-0 overflow-visible">
                    <defs>
                      {PAGE_PIE_3D_GRADS.map(([hi, mid, lo], gIdx) => (
                        <linearGradient
                          key={`pgGrad-${gIdx}`}
                          id={`gscPagePie3D-${gIdx}`}
                          x1="0%"
                          y1="0%"
                          x2="100%"
                          y2="100%"
                        >
                          <stop offset="0%" stopColor={hi} />
                          <stop offset="46%" stopColor={mid} />
                          <stop offset="100%" stopColor={lo} />
                        </linearGradient>
                      ))}
                      <radialGradient id="gscPageHub3D" cx="34%" cy="26%" r="74%">
                        <stop offset="0%" stopColor="#1e295b" stopOpacity="0.95" />
                        <stop offset="62%" stopColor="#070d24" stopOpacity="0.98" />
                        <stop offset="100%" stopColor="#020512" stopOpacity="1" />
                      </radialGradient>
                      <linearGradient id="gscPageSheen3D" x1="12%" y1="0%" x2="88%" y2="100%">
                        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.58" />
                        <stop offset="42%" stopColor="#ffffff" stopOpacity="0.08" />
                        <stop offset="100%" stopColor="#000000" stopOpacity="0.32" />
                      </linearGradient>
                    </defs>
                    {/* Grounded 3D Cast Shadow beneath donut */}
                    <circle
                      cx="78"
                      cy="84"
                      r={r}
                      fill="none"
                      stroke="#01030b"
                      strokeOpacity="0.86"
                      strokeWidth="25"
                      style={{ filter: 'blur(4.5px)' }}
                    />
                    {/* Outer luminous dial tick ring */}
                    <circle
                      cx="78"
                      cy="78"
                      r="68"
                      fill="none"
                      stroke="rgba(56,189,248,0.28)"
                      strokeWidth="1.2"
                      strokeDasharray="3 5"
                    />
                    {/* Sculpted Dark Glass Center Hub */}
                    <circle
                      cx="78"
                      cy="78"
                      r="36"
                      fill="url(#gscPageHub3D)"
                      stroke="rgba(125,211,252,0.28)"
                      strokeWidth="1.2"
                    />
                    <g transform="rotate(-90 78 78)">
                      {/* Deep Recessed Channel Track */}
                      <circle
                        cx="78"
                        cy="78"
                        r={r}
                        fill="none"
                        stroke="rgba(2,6,18,0.9)"
                        strokeWidth="24"
                      />
                      <circle
                        cx="78"
                        cy="78"
                        r={r}
                        fill="none"
                        stroke="rgba(148,163,184,0.14)"
                        strokeWidth="22"
                      />
                      {pieSegs.map((seg, idx) => (
                        <circle
                          key={seg.page}
                          cx="78"
                          cy="78"
                          r={r}
                          fill="none"
                          stroke={`url(#gscPagePie3D-${idx % PAGE_PIE_3D_GRADS.length})`}
                          strokeWidth="22"
                          strokeDasharray={seg.dash}
                          strokeDashoffset={seg.offset}
                          style={{ filter: `drop-shadow(0 4px 10px ${seg.color}aa)` }}
                        />
                      ))}
                    </g>
                    {/* Glossy 3D Outer & Inner Glass Specular Bevel Rings */}
                    <circle
                      cx="78"
                      cy="78"
                      r={r + 9.8}
                      fill="none"
                      stroke="url(#gscPageSheen3D)"
                      strokeWidth="1.8"
                      pointerEvents="none"
                    />
                    <circle
                      cx="78"
                      cy="78"
                      r={r - 10}
                      fill="none"
                      stroke="rgba(255,255,255,0.18)"
                      strokeWidth="1"
                      pointerEvents="none"
                    />
                    <text
                      x="78"
                      y="76"
                      textAnchor="middle"
                      fill="#ffffff"
                      fontSize="21"
                      fontWeight="800"
                      fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    >
                      {byImpressions ? totalImps : totalClicks}
                    </text>
                    <text x="78" y="92" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontWeight="600">
                      {byImpressions ? 'WYŚWIETLEŃ' : 'KLIKNIĘĆ'}
                    </text>
                  </svg>

                  <div className="grid w-full flex-1 grid-cols-1 gap-2.5 sm:grid-cols-2 text-xs">
                    {pieSegs.map((seg) => (
                      <div
                        key={seg.page}
                        className="gsc-neon-inset rounded-xl px-3.5 py-2.5 space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="flex min-w-0 items-center gap-2">
                            <span
                              className="h-2.5 w-2.5 shrink-0 rounded-full"
                              style={{
                                background: seg.color,
                                boxShadow: `0 0 8px ${seg.color}`,
                              }}
                            />
                            <span className="truncate font-mono text-slate-100">{seg.page}</span>
                          </span>
                          <span className="shrink-0 font-mono font-bold text-white">
                            {seg.pct}%
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[11px] text-slate-400">
                          <span>
                            {seg.clicks} kl. · {seg.impressions} wyśw.
                          </span>
                          <span className="font-mono text-slate-300">poz. #{seg.position}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              );
            })()}
          </div>
        )}
      </div>

      {/* Chart 6: Warsaw Districts & Suburbs with Proportional Neon Micro-Bars */}
      <div className="gsc-neon-card rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-[#00e5ff]" />
            <h3 className="text-sm font-semibold text-white">
              6. Dzielnice Warszawy (zainteresowanie lokalne)
            </h3>
          </div>
          <span className="text-[11px] text-slate-400">
            Zliczane z lokalnych zapytań i podstron w Google Search Console
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3 text-xs">
          {active.warsawDistricts.map((d) => {
            const sig = d.impressions + d.clicks * 5;
            const pct = sig > 0 ? Math.max(8, Math.round((sig / maxDistrictSignal) * 100)) : 0;
            return (
              <div
                key={d.district}
                className="gsc-neon-inset relative overflow-hidden rounded-xl px-3.5 py-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate font-medium text-slate-100">{d.district}</span>
                  <span className="shrink-0 font-mono text-slate-300">
                    <strong className={d.clicks > 0 ? 'text-[#00e5ff]' : 'text-slate-200'}>
                      {d.clicks}
                    </strong>{' '}
                    kl. · {d.impressions} wyśw.
                  </span>
                </div>
                {pct > 0 && (
                  <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/8">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${pct}%`,
                        background: 'linear-gradient(90deg, #00e5ff, #ec4899)',
                      }}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-4 border-t border-cyan-400/15 pt-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-xs font-semibold text-[#67e8f9]">
              Pod Warszawą (klastry do ~20 km wokół Warszawy)
            </h4>
            <span className="text-[11px] text-slate-400">
              Planowanie godzin przyjęć i konsolidacja pacjentów
            </span>
          </div>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3 text-xs">
            {active.warsawSuburbs.map((d) => {
              const sig = d.impressions + d.clicks * 5;
              const pct = sig > 0 ? Math.max(8, Math.round((sig / maxDistrictSignal) * 100)) : 0;
              return (
                <div
                  key={d.district}
                  className="gsc-neon-inset relative overflow-hidden rounded-xl px-3.5 py-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate font-medium text-slate-100">{d.district}</span>
                    <span className="shrink-0 font-mono text-slate-300">
                      <strong className={d.clicks > 0 ? 'text-[#f472b6]' : 'text-slate-200'}>
                        {d.clicks}
                      </strong>{' '}
                      kl. · {d.impressions} wyśw.
                    </span>
                  </div>
                  {pct > 0 && (
                    <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/8">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${pct}%`,
                          background: 'linear-gradient(90deg, #3b82f6, #ff1e56)',
                        }}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Chart 7: ZnanyLekarz.pl <-> Google Search Control */}
      <div className="gsc-neon-card rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <CalendarCheck2 className="h-4 w-4 text-[#ec4899]" />
            <h3 className="text-sm font-semibold text-white">
              7. Rezerwacje ZnanyLekarz.pl ↔ Google Search Control
            </h3>
          </div>
          <Link
            href="/admin/znanylekarz"
            className="gsc-neon-btn inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition"
          >
            Konfiguracja ZnanyLekarz (ID i webhooki) ↗
          </Link>
        </div>

        <div className="flex flex-wrap gap-2 text-[11px]">
          <span
            className={`rounded-full border px-2.5 py-0.5 font-mono ${
              zlSummary?.facilityIdConfigured
                ? 'border-cyan-400/40 bg-cyan-500/12 text-cyan-200'
                : 'border-pink-400/35 bg-pink-500/10 text-pink-200'
            }`}
          >
            Facility ID: {zlSummary?.facilityIdConfigured ? 'skonfigurowany ✓' : 'do uzupełnienia'}
          </span>
          <span
            className={`rounded-full border px-2.5 py-0.5 font-mono ${
              zlSummary?.doctorIdConfigured
                ? 'border-cyan-400/40 bg-cyan-500/12 text-cyan-200'
                : 'border-pink-400/35 bg-pink-500/10 text-pink-200'
            }`}
          >
            Doctor ID: {zlSummary?.doctorIdConfigured ? 'skonfigurowany ✓' : 'do uzupełnienia'}
          </span>
          <span
            className={`rounded-full border px-2.5 py-0.5 font-mono ${
              zlSummary?.webhookSecretConfigured
                ? 'border-cyan-400/40 bg-cyan-500/12 text-cyan-200'
                : 'border-pink-400/35 bg-pink-500/10 text-pink-200'
            }`}
          >
            Sekret webhooka: {zlSummary?.webhookSecretConfigured ? 'ustawiony ✓' : 'brak w Vercel'}
          </span>
          <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-slate-300">
            Baza: {zlSummary?.storageBackend === 'postgres' ? 'PostgreSQL ✓' : 'fallback JSON'}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 text-xs">
          <div className="gsc-neon-inset rounded-xl px-3.5 py-3">
            <div className="text-[11px] text-slate-400">Potwierdzone (28 dni)</div>
            <div className="mt-1 text-xl font-bold text-[#00e5ff]">
              {zlSummary?.last28dConfirmed ?? 0}
            </div>
          </div>
          <div className="gsc-neon-inset rounded-xl px-3.5 py-3">
            <div className="text-[11px] text-slate-400">Potwierdzone (7 dni)</div>
            <div className="mt-1 text-xl font-bold text-white">
              {zlSummary?.last7dConfirmed ?? 0}
            </div>
          </div>
          <div className="gsc-neon-inset rounded-xl px-3.5 py-3">
            <div className="text-[11px] text-slate-400">Przesunięte / Odwołane</div>
            <div className="mt-1 text-xl font-bold text-slate-200">
              {zlSummary?.movedCount ?? 0} / {zlSummary?.cancelledCount ?? 0}
            </div>
          </div>
          <div className="gsc-neon-inset rounded-xl px-3.5 py-3">
            <div className="text-[11px] text-slate-400">Konwersja GSC → Wizyta</div>
            <div className="mt-1 text-xl font-bold text-[#ec4899]">
              {active.totalClicks > 0 && zlSummary
                ? `${((zlSummary.last28dConfirmed / active.totalClicks) * 100).toFixed(1)}%`
                : '0.0%'}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5 text-xs">
          {(
            zlSummary?.bySpecialty ?? [
              { key: 'proktologia', label: 'Proktologia', confirmed: 0, total: 0 },
              { key: 'flebologia', label: 'Flebologia', confirmed: 0, total: 0 },
              { key: 'chirurgia', label: 'Chirurgia ogólna', confirmed: 0, total: 0 },
              { key: 'estetyka', label: 'Medycyna estetyczna', confirmed: 0, total: 0 },
              { key: 'inne', label: 'Pozostałe konsultacje', confirmed: 0, total: 0 },
            ]
          ).map((sp) => (
            <div
              key={sp.key}
              className="gsc-neon-inset flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5"
            >
              <span className="truncate font-medium text-slate-100">{sp.label}</span>
              <span className="shrink-0 font-mono text-[#00e5ff] font-bold">{sp.confirmed}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
