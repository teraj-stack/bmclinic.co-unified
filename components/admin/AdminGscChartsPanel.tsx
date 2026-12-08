'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { RefreshCw, TrendingUp, Search, Smartphone, PieChart, MapPin, CheckCircle2, AlertCircle, Bell, CalendarCheck2 } from 'lucide-react';
import { GeminiTriggerButton } from '@/components/ai/GeminiPanelAssistant';
import { openGeminiAssistant, registerGeminiPanelContext, subscribeGeminiAction, unregisterGeminiPanelContext } from '@/lib/geminiPanelBus';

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

interface GscPayload {
  connected: boolean;
  source?: string;
  siteUrl?: string;
  dateRange?: string;
  reason?: string;
  totalClicks?: number;
  totalImpressions?: number;
  avgCtrPct?: number;
  avgPosition?: number | null;
  dailyTrend?: DailyPoint[];
  topQueries?: QueryRow[];
  topPages?: PageRow[];
  devices?: DeviceRow[];
  devicesBySpecialty?: SpecialtyDevicesGroup[];
  warsawDistricts?: WarsawDistrictRow[];
  warsawSuburbs?: WarsawDistrictRow[];
}

const DEVICE_COLORS: Record<string, string> = {
  MOBILE: '#e7c667',
  DESKTOP: '#94a3b8',
  TABLET: '#a98221',
};

const PAGE_PIE_COLORS = ['#e7c667', '#c89f37', '#94a3b8', '#8b6d29', '#cbd5e1', '#64748b'];

const LAST_SEEN_KEY = 'bm_gsc_last_seen_traffic_v1';
const EXCLUDED_QUERIES_KEY = 'bm_gsc_excluded_queries_v1';

function buildZeroDailyTrend(): DailyPoint[] {
  return Array.from({ length: 28 }, (_, i) => {
    const d = new Date(Date.now() - (27 - i) * 86400000);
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
  const [zlSummary, setZlSummary] = useState<ZnanyLekarzSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [metric, setMetric] = useState<'clicks' | 'impressions' | 'ctrPct' | 'position'>('clicks');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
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

  const loadGsc = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/seo-external', { cache: 'no-store' });
      const data = (await res.json()) as {
        gsc?: GscPayload;
        googleSearchConsole?: GscPayload;
        znanyLekarz?: ZnanyLekarzSummary;
      };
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
  }, []);

  useEffect(() => {
    void loadGsc();
  }, [loadGsc]);

  useEffect(() => {
    return subscribeGeminiAction((action) => {
      if (action.type === 'gsc:setMetric') setMetric(action.metric);
      else if (action.type === 'gsc:refresh') void loadGsc();
      else if (action.type === 'gsc:excludeQuery') {
        const q = action.query.trim().toLowerCase();
        if (q) {
          setExcludedQueries((prev) => {
            const next = prev.includes(q) ? prev : [...prev, q];
            try { window.localStorage.setItem(EXCLUDED_QUERIES_KEY, JSON.stringify(next)); } catch {}
            return next;
          });
        }
      } else if (action.type === 'gsc:includeQuery') {
        const q = action.query.trim().toLowerCase();
        setExcludedQueries((prev) => {
          const next = prev.filter((item) => item !== q);
          try { window.localStorage.setItem(EXCLUDED_QUERIES_KEY, JSON.stringify(next)); } catch {}
          return next;
        });
      } else if (action.type === 'gsc:clearExclusions') {
        persistExcluded([]);
      }
    });
  }, [loadGsc, persistExcluded]);

  const zeroTrend = useMemo(() => buildZeroDailyTrend(), []);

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
  }, [gsc, zeroTrend]);

  const hasLiveRows = Boolean(
    (gsc?.dailyTrend?.length || 0) > 0 ||
      (gsc?.topQueries?.length || 0) > 0 ||
      (gsc?.totalClicks || 0) > 0 ||
      (gsc?.totalImpressions || 0) > 0
  );

  // Build SVG polyline & area paths for the 28-day trend chart
  const chartW = 680;
  const chartH = 210;
  const padL = 44;
  const padR = 16;
  const padT = 18;
  const padB = 28;
  const innerW = chartW - padL - padR;
  const innerH = chartH - padT - padB;

  const trendValues = active.dailyTrend.map((d) => d[metric]);
  const rawMax = Math.max(0, ...trendValues);
  const maxVal = rawMax > 0 ? rawMax : 1;
  const minVal = metric === 'position' && rawMax > 0 ? Math.max(1, Math.min(...trendValues.filter((v) => v > 0), 1)) : 0;

  const trendPoints = active.dailyTrend.map((d, i) => {
    const x = padL + (active.dailyTrend.length > 1 ? (i / (active.dailyTrend.length - 1)) * innerW : innerW / 2);
    const val = d[metric];
    const ratio =
      rawMax === 0
        ? 0
        : metric === 'position'
          ? 1 - (val - minVal) / Math.max(1, maxVal - minVal)
          : val / maxVal;
    const y = padT + (1 - Math.max(0, Math.min(1, ratio))) * innerH;
    return { x, y, ...d };
  });

  const linePath = trendPoints.map((pt, i) => `${i === 0 ? 'M' : 'L'}${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(' ');
  const areaPath =
    trendPoints.length > 1 && rawMax > 0
      ? `${linePath} L${trendPoints[trendPoints.length - 1].x.toFixed(1)},${(padT + innerH).toFixed(1)} L${trendPoints[0].x.toFixed(1)},${(padT + innerH).toFixed(1)} Z`
      : '';

  const totalDeviceClicks = active.devices.reduce((s, d) => s + d.clicks, 0);
  const maxQueryImp = Math.max(1, ...active.topQueries.map((q) => q.impressions));
  const maxPageClicks = Math.max(1, ...active.topPages.map((p) => p.clicks));

  const donutSegments = useMemo(() => {
    const r = 54;
    const c = 2 * Math.PI * r;
    let offset = 0;
    return active.devices.map((d) => {
      const pct = totalDeviceClicks > 0 ? d.clicks / totalDeviceClicks : 0;
      const len = pct * c;
      const seg = { ...d, pct: Math.round(pct * 100), dash: `${len.toFixed(1)} ${(c - len).toFixed(1)}`, offset: -offset };
      offset += len;
      return seg;
    });
  }, [active.devices, totalDeviceClicks]);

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
        ? `Top zapytania: ${active.topQueries.slice(0, 5).map((q) => `"${q.query}" (${q.clicks} kl., ${q.impressions} wyśw., poz. ${q.position})`).join('; ')}`
        : 'Top zapytania: 0',
      `Urządzenia wg 4 podspecjalizacji: ${active.devicesBySpecialty.map((sp) => `${sp.label} (${sp.devices.map((d) => `${d.device} ${d.clicks}kl/${d.impressions}wyśw`).join(', ')})`).join(' | ')}`,
      active.topPages.length > 0
        ? `Top podstrony: ${active.topPages.slice(0, 4).map((p) => `${p.page} (${p.clicks} kl.)`).join(', ')}`
        : 'Top podstrony: 0',
      `Dzielnice Warszawy: ${active.warsawDistricts.map((d) => `${d.district} (${d.clicks}kl/${d.impressions}wyśw)`).join(', ')}`,
    ].join('\n');
    registerGeminiPanelContext('gsc-charts', 'Google Search Control (dane realne)', summary);
    return () => unregisterGeminiPanelContext('gsc-charts');
  }, [active, gsc, hasLiveRows]);

  const activePoint = hoveredIdx !== null ? trendPoints[hoveredIdx] : trendPoints[trendPoints.length - 1];

  return (
    <section className="shop-stage-bg rounded-3xl p-5 sm:p-6 text-[#f1f3f5] space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-[family-name:var(--font-fraunces)] text-xl font-semibold text-white">
              Google Search Control — Realne Wykresy SEO (28 dni)
            </h2>
            {gsc?.connected ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Połączono na żywo ({gsc.siteUrl})
              </span>
            ) : !loading ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-300">
                <AlertCircle className="h-3.5 w-3.5" />
                Oczekuje na połączenie GSC
              </span>
            ) : null}
          </div>
          <p className="mt-1 text-xs text-slate-300">
            {gsc?.connected && !hasLiveRows
              ? 'Połączenie API działa (HTTP 200). Realny stan teraz: 0 odsłon i 0 kliknięć — wbudowany Gemini poinformuje Cię automatycznie, gdy Google zindeksuje pierwszy ruch.'
              : gsc?.dateRange
                ? `Zakres danych: ${gsc.dateRange} · ${gsc.source}`
                : gsc?.reason || 'Pobieranie realnych statystyk Google Search Console...'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <GeminiTriggerButton
            label="Raport Gemini (ruch i indeksowanie)"
            prompt="Podaj zwięzły raport ze stanu Google Search Control dla bmclinic.co: ile jest teraz realnych odsłon i kliknięć oraz jaki jest status indeksowania."
          />
          <button
            type="button"
            disabled={loading}
            onClick={() => void loadGsc()}
            className="shop-alu-btn inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition disabled:opacity-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            Odśwież z Google
          </button>
        </div>
      </div>

      {geminiAlertNote ? (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-4 py-2.5 text-xs text-emerald-200">
          <Bell className="h-4 w-4 shrink-0" />
          <span>{geminiAlertNote}</span>
        </div>
      ) : (
        <div className="shop-alu-inset flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs text-slate-200">
          <Bell className="h-4 w-4 shrink-0 text-[#e7c667]" />
          <span>
            <strong>Monitoring Gemini aktywny:</strong> wszystkie poniższe wskaźniki pokazują wyłącznie prawdziwe dane z Google Search Console (aktualnie {active.totalImpressions} wyświetleń i {active.totalClicks} kliknięć). Gdy pojawią się pierwsze realne wejścia, Gemini automatycznie wyświetli i odczyta powiadomienie.
          </span>
        </div>
      )}

      {/* 4 KPI summary cards (100% real values — 0 when no traffic yet) */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="shop-alu-card rounded-2xl p-4">
          <p className="text-[11px] uppercase tracking-[0.14em] text-slate-400">Kliknięcia (28 dni)</p>
          <p className="mt-1.5 text-2xl font-bold text-[#e7c667]">{active.totalClicks.toLocaleString('pl-PL')}</p>
        </div>
        <div className="shop-alu-card rounded-2xl p-4">
          <p className="text-[11px] uppercase tracking-[0.14em] text-slate-400">Wyświetlenia (28 dni)</p>
          <p className="mt-1.5 text-2xl font-bold text-slate-100">{active.totalImpressions.toLocaleString('pl-PL')}</p>
        </div>
        <div className="shop-alu-card rounded-2xl p-4">
          <p className="text-[11px] uppercase tracking-[0.14em] text-slate-400">Średni CTR</p>
          <p className="mt-1.5 text-2xl font-bold text-[#e7c667]">{active.avgCtrPct}%</p>
        </div>
        <div className="shop-alu-card rounded-2xl p-4">
          <p className="text-[11px] uppercase tracking-[0.14em] text-slate-400">Średnia pozycja</p>
          <p className="mt-1.5 text-2xl font-bold text-slate-200">{active.avgPosition}</p>
        </div>
      </div>

      {/* Chart 1: 28-day Area/Line trend */}
      <div className="shop-alu-card rounded-2xl p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-[#e7c667]" />
            <h3 className="text-sm font-semibold text-white">1. Trend dzienny (28 dni)</h3>
            {activePoint && (
              <span className="shop-alu-inset rounded-lg px-2.5 py-0.5 text-xs text-slate-300">
                {activePoint.date}: <strong className="text-white">{activePoint.clicks}</strong> kl. ·{' '}
                <strong className="text-slate-100">{activePoint.impressions}</strong> wyśw. · CTR{' '}
                <strong className="text-[#e7c667]">{activePoint.ctrPct}%</strong> · poz.{' '}
                <strong className="text-slate-200">{activePoint.position}</strong>
              </span>
            )}
          </div>
          <div className="shop-alu-inset inline-flex rounded-xl p-1 text-xs font-semibold">
            {(
              [
                ['clicks', 'Kliknięcia'],
                ['impressions', 'Wyświetlenia'],
                ['ctrPct', 'CTR %'],
                ['position', 'Pozycja'],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setMetric(k)}
                className={`rounded-lg px-2.5 py-1 transition ${metric === k ? 'shop-gold-cta text-[#14120d]' : 'text-slate-400 hover:text-[#f0cf7b]'}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <svg viewBox={`0 0 ${chartW} ${chartH}`} className="h-52 w-full overflow-visible">
          <defs>
            <linearGradient id="gscPanelBg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#080b12" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#05070c" stopOpacity="0.98" />
              <stop offset="100%" stopColor="#0d111a" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="gscAreaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#e7c667" stopOpacity="0.42" />
              <stop offset="55%" stopColor="#c89f37" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#05080e" stopOpacity="0.0" />
            </linearGradient>
            <linearGradient id="gscLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#c89f37" />
              <stop offset="50%" stopColor="#e7c667" />
              <stop offset="100%" stopColor="#f3dc92" />
            </linearGradient>
          </defs>
          <rect x={padL} y={padT} width={innerW} height={innerH} rx="10" fill="url(#gscPanelBg)" stroke="rgba(212,175,55,0.16)" />
          {[0, 0.25, 0.5, 0.75, 1].map((t, idx) => {
            const y = padT + t * innerH;
            const labelVal =
              rawMax === 0
                ? t === 1
                  ? '0'
                  : ''
                : metric === 'position'
                  ? (minVal + t * (maxVal - minVal)).toFixed(1)
                  : Math.round(maxVal * (1 - t));
            return (
              <g key={idx}>
                <line x1={padL} y1={y} x2={chartW - padR} y2={y} stroke="rgba(212,175,55,0.10)" strokeDasharray="3 4" />
                <text x={padL - 8} y={y + 4} textAnchor="end" fill="#64748b" fontSize="10">
                  {labelVal}
                </text>
              </g>
            );
          })}
          {areaPath && <path d={areaPath} fill="url(#gscAreaGrad)" />}
          {linePath && <path d={linePath} fill="none" stroke="url(#gscLineGrad)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />}
          {trendPoints.map((pt, i) => (
            <g key={pt.date} onMouseEnter={() => setHoveredIdx(i)} onMouseLeave={() => setHoveredIdx(null)} className="cursor-pointer">
              <circle cx={pt.x} cy={pt.y} r={hoveredIdx === i ? 5.5 : 3} fill={hoveredIdx === i ? '#f8e49c' : '#e7c667'} />
              <circle cx={pt.x} cy={pt.y} r="12" fill="transparent" />
              {i % 6 === 0 && (
                <text x={pt.x} y={chartH - 6} textAnchor="middle" fill="#64748b" fontSize="10">
                  {pt.date.slice(5)}
                </text>
              )}
            </g>
          ))}
        </svg>
      </div>

      {/* Row 2: Top Queries Bar Chart + SEO Opportunity Scatter Matrix */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="shop-alu-card rounded-2xl p-4 sm:p-5 space-y-3">
          <div className="flex items-center gap-2">
            <Search className="h-4 w-4 text-[#e7c667]" />
            <h3 className="text-sm font-semibold text-white">2. Top zapytania SEO (kliknięcia, CTR i pozycja)</h3>
          </div>
          {active.topQueries.length === 0 ? (
            <div className="shop-alu-inset flex h-44 flex-col items-center justify-center rounded-xl text-center text-xs text-slate-400">
              <p className="text-lg font-bold text-slate-200">0</p>
              <p className="mt-1">Brak zarejestrowanych zapytań w Google Search Console</p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {active.topQueries.slice(0, 8).map((q) => {
                const barPct = Math.max(6, Math.round((q.impressions / maxQueryImp) * 100));
                const posColor = q.position <= 3.5 ? 'text-[#e7c667] bg-[#d4af37]/15 border border-[#d4af37]/30' : q.position <= 10 ? 'text-slate-100 bg-white/10 border border-white/15' : 'text-slate-300 bg-white/5 border border-white/10';
                return (
                  <div key={q.query} className="space-y-1">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="truncate font-medium text-slate-200">{q.query}</span>
                      <div className="flex shrink-0 items-center gap-2">
                        <span className="text-slate-400">{q.clicks} kl. / {q.impressions} wyśw.</span>
                        <span className={`rounded-md px-1.5 py-0.5 font-semibold ${posColor}`}>#{q.position}</span>
                      </div>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full border border-[#d4af37]/15 bg-[#05080e]">
                      <div className="h-full rounded-full bg-gradient-to-r from-[#a98221] via-[#e7c667] to-[#cbd5e1]" style={{ width: `${barPct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Chart 3: Opportunity Bubble Matrix (Position vs Impressions) */}
        <div className="shop-alu-card rounded-2xl p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-white">3. Macierz Szans SEO (Pozycja vs Wyświetlenia)</h3>
            <span className="text-[11px] text-[#e7c667]">Strefa szybkich wzrostów: poz. 4–12</span>
          </div>
          <svg viewBox="0 0 420 225" className="h-56 w-full">
            <defs>
              <linearGradient id="gscMatrixBg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#070a11" />
                <stop offset="100%" stopColor="#03050a" />
              </linearGradient>
            </defs>
            <rect x="42" y="14" width="362" height="178" rx="10" fill="url(#gscMatrixBg)" stroke="rgba(212,175,55,0.18)" />
            <rect x="115" y="16" width="175" height="105" rx="8" fill="rgba(212,175,55,0.10)" stroke="rgba(212,175,55,0.34)" strokeDasharray="4 4" />
            <text x="202" y="32" textAnchor="middle" fill="#e7c667" fontSize="9.5">Szybkie wygrane (dużo wyświetleń, poz. 4–12)</text>
            <line x1="42" y1="192" x2="404" y2="192" stroke="rgba(255,255,255,0.18)" />
            <line x1="42" y1="14" x2="42" y2="192" stroke="rgba(255,255,255,0.18)" />
            <text x="223" y="216" textAnchor="middle" fill="#64748b" fontSize="10">Średnia pozycja w Google (1 → 15)</text>
            <text x="14" y="104" textAnchor="middle" fill="#64748b" fontSize="10" transform="rotate(-90 14 104)">Wyświetlenia</text>
            {active.topQueries.length === 0 ? (
              <text x="223" y="120" textAnchor="middle" fill="#94a3b8" fontSize="12">
                0 punktów danych (oczekiwanie na pierwsze zapytania GSC)
              </text>
            ) : (
              active.topQueries.slice(0, 8).map((q, idx) => {
                const bx = 46 + (Math.min(15, Math.max(1, q.position)) / 15) * 348;
                const by = 186 - (q.impressions / maxQueryImp) * 158;
                const br = Math.max(6, Math.min(18, 5 + (q.clicks / Math.max(1, active.totalClicks)) * 60));
                const fill = q.position <= 3.5 ? '#e7c667' : q.position <= 10 ? '#c89f37' : '#94a3b8';
                return (
                  <g key={q.query}>
                    <circle cx={bx} cy={by} r={br} fill={fill} fillOpacity="0.32" stroke={fill} strokeWidth="1.6" />
                    <text x={bx} y={by + 3} textAnchor="middle" fill="#f8fafc" fontSize="8.5" fontWeight="700">
                      {idx + 1}
                    </text>
                  </g>
                );
              })
            )}
          </svg>
        </div>
      </div>

      {/* Chart 4: 4 separate Device Donut Charts — 1 per sub-specialty */}
      <div className="shop-alu-card rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Smartphone className="h-4 w-4 text-[#e7c667]" />
            <h3 className="text-sm font-semibold text-white">
              4. Urządzenia wg podspecjalizacji (Mobile / Desktop / Tablet)
            </h3>
          </div>
          <span className="text-[11px] text-slate-400">
            4 osobne wykresy do planowania materiałów pacjentek · Raport 07:00 → kontakt@bmclinic.co, milenka@bmclinic.co
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {active.devicesBySpecialty.map((sp) => {
            const spTotal = sp.devices.reduce((s, d) => s + d.clicks, 0);
            const r = 42;
            const c = 2 * Math.PI * r;
            let offset = 0;
            const segs = sp.devices.map((d) => {
              const pct = spTotal > 0 ? d.clicks / spTotal : 0;
              const len = pct * c;
              const seg = {
                ...d,
                pct: Math.round(pct * 100),
                dash: `${len.toFixed(1)} ${(c - len).toFixed(1)}`,
                offset: -offset,
              };
              offset += len;
              return seg;
            });

            return (
              <div
                key={sp.key}
                className="shop-alu-inset rounded-xl p-3.5 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-white">{sp.label}</p>
                  <span className="font-mono text-[11px] text-slate-400">
                    {sp.totalClicks} kl. · {sp.totalImpressions} wyśw.
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <svg viewBox="0 0 112 112" className="h-24 w-24 shrink-0 -rotate-90">
                    <circle
                      cx="56"
                      cy="56"
                      r={r}
                      fill="none"
                      stroke="rgba(212,175,55,0.12)"
                      strokeWidth="12"
                    />
                    {segs.map((seg) => (
                      <circle
                        key={seg.device}
                        cx="56"
                        cy="56"
                        r={r}
                        fill="none"
                        stroke={DEVICE_COLORS[seg.device] || '#94a3b8'}
                        strokeWidth="12"
                        strokeDasharray={seg.dash}
                        strokeDashoffset={seg.offset}
                      />
                    ))}
                  </svg>

                  <div className="flex-1 space-y-1.5 text-[11px]">
                    {segs.map((seg) => (
                      <div key={seg.device} className="flex items-center justify-between gap-1.5">
                        <span className="flex items-center gap-1.5 text-slate-200">
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ background: DEVICE_COLORS[seg.device] || '#94a3b8' }}
                          />
                          {seg.device}
                        </span>
                        <span className="font-semibold text-white">
                          {seg.clicks} ({seg.pct}%)
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Chart 5: Top podstrony BM Clinic — Wykres kołowy */}
      <div className="shop-alu-card rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <PieChart className="h-4 w-4 text-[#e7c667]" />
            <h3 className="text-sm font-semibold text-white">5. Top podstrony BM Clinic (wykres kołowy)</h3>
          </div>
          <span className="text-[11px] text-slate-400">Udział kliknięć wg podstron serwisu</span>
        </div>

        {active.topPages.length === 0 ? (
          <div className="shop-alu-inset flex flex-col sm:flex-row items-center gap-6 rounded-xl p-5">
            <svg viewBox="0 0 140 140" className="h-32 w-32 shrink-0 -rotate-90">
              <circle cx="70" cy="70" r="48" fill="none" stroke="rgba(212,175,55,0.14)" strokeWidth="28" />
              <text
                x="70"
                y="75"
                textAnchor="middle"
                fill="#94a3b8"
                fontSize="16"
                fontWeight="700"
                transform="rotate(90 70 70)"
              >
                0
              </text>
            </svg>
            <div className="text-xs text-slate-400">
              <p className="font-semibold text-slate-200">0 kliknięć podstron w Google Search Console</p>
              <p className="mt-1">
                Gdy pojawią się pierwsze wejścia z wyszukiwarki, wykres kołowy automatycznie pokaże procentowy udział podstron (np. /proktologia, /flebologia, /chirurgia, /medycyna-estetyczna).
              </p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row items-center gap-6">
            {(() => {
              const pages = active.topPages.slice(0, 6);
              const total = Math.max(1, pages.reduce((s, pg) => s + pg.clicks, 0));
              const r = 48;
              const c = 2 * Math.PI * r;
              let offset = 0;
              const pieSegs = pages.map((pg, idx) => {
                const pct = pg.clicks / total;
                const len = pct * c;
                const seg = {
                  ...pg,
                  color: PAGE_PIE_COLORS[idx % PAGE_PIE_COLORS.length],
                  pct: Math.round(pct * 100),
                  dash: `${len.toFixed(1)} ${(c - len).toFixed(1)}`,
                  offset: -offset,
                };
                offset += len;
                return seg;
              });

              return (
                <>
                  <svg viewBox="0 0 140 140" className="h-36 w-36 shrink-0 -rotate-90">
                    <circle cx="70" cy="70" r={r} fill="none" stroke="rgba(212,175,55,0.12)" strokeWidth="28" />
                    {pieSegs.map((seg) => (
                      <circle
                        key={seg.page}
                        cx="70"
                        cy="70"
                        r={r}
                        fill="none"
                        stroke={seg.color}
                        strokeWidth="28"
                        strokeDasharray={seg.dash}
                        strokeDashoffset={seg.offset}
                      />
                    ))}
                  </svg>
                  <div className="grid w-full flex-1 grid-cols-1 gap-2 sm:grid-cols-2 text-xs">
                    {pieSegs.map((seg) => (
                      <div
                        key={seg.page}
                        className="shop-alu-inset flex items-center justify-between gap-2 rounded-xl px-3 py-2"
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: seg.color }} />
                          <span className="truncate font-mono text-slate-200">{seg.page}</span>
                        </span>
                        <span className="shrink-0 font-semibold text-white">
                          {seg.clicks} kl. ({seg.pct}%)
                        </span>
                      </div>
                    ))}
                  </div>
                </>
              );
            })()}
          </div>
        )}
      </div>
      {/* Chart 6: Dzielnice Warszawy (lokalne planowanie gabinetów) */}
      <div className="shop-alu-card rounded-2xl p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-[#e7c667]" />
            <h3 className="text-sm font-semibold text-white">
              6. Dzielnice Warszawy (zainteresowanie lokalne)
            </h3>
          </div>
          <span className="text-[11px] text-slate-400">
            Zliczane z lokalnych zapytań i podstron w Google Search Console (pomoc przy planowaniu miejsc przyjęć)
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4 text-xs">
          {active.warsawDistricts.map((d) => (
            <div
              key={d.district}
              className="shop-alu-inset flex items-center justify-between gap-2 rounded-xl px-3 py-2.5"
            >
              <span className="truncate font-medium text-slate-200">{d.district}</span>
              <span className="shrink-0 font-mono text-slate-300">
                <strong className="text-[#e7c667]">{d.clicks}</strong> kl. · {d.impressions} wyśw.
              </span>
            </div>
          ))}
        </div>

        <div className="mt-4 border-t border-[#d4af37]/20 pt-3">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#e7c667]">
              Pod Warszawą (klastry do ~20 km wokół Warszawy)
            </h4>
            <span className="text-[11px] text-slate-400">
              Planowanie godzin przyjęć (tydzień / miesiąc) i konsolidacja pacjentów
            </span>
          </div>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4 text-xs">
            {active.warsawSuburbs.map((d) => (
              <div
                key={d.district}
                className="shop-alu-inset flex items-center justify-between gap-2 rounded-xl px-3 py-2.5"
              >
                <span className="truncate font-medium text-slate-200">{d.district}</span>
                <span className="shrink-0 font-mono text-slate-300">
                  <strong className="text-slate-100">{d.clicks}</strong> kl. · {d.impressions} wyśw.
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Chart 7: Wizyty ZnanyLekarz.pl ↔ Google Search Control */}
      <div className="shop-alu-card rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <CalendarCheck2 className="h-4 w-4 text-[#e7c667]" />
            <h3 className="text-sm font-semibold text-white">
              7. Rezerwacje ZnanyLekarz.pl ↔ Google Search Control
            </h3>
          </div>
          <Link
            href="/admin/znanylekarz"
            className="shop-alu-btn inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-[11px] font-semibold transition"
          >
            Konfiguracja ZnanyLekarz (ID i webhooki) ↗
          </Link>
        </div>

        <div className="flex flex-wrap gap-2 text-[11px]">
          <span className={`rounded-full border px-2.5 py-0.5 font-mono ${zlSummary?.facilityIdConfigured ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-200' : 'border-amber-400/35 bg-amber-500/10 text-amber-200'}`}>
            Facility ID: {zlSummary?.facilityIdConfigured ? 'skonfigurowany ✓' : 'do uzupełnienia'}
          </span>
          <span className={`rounded-full border px-2.5 py-0.5 font-mono ${zlSummary?.doctorIdConfigured ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-200' : 'border-amber-400/35 bg-amber-500/10 text-amber-200'}`}>
            Doctor ID: {zlSummary?.doctorIdConfigured ? 'skonfigurowany ✓' : 'do uzupełnienia'}
          </span>
          <span className={`rounded-full border px-2.5 py-0.5 font-mono ${zlSummary?.webhookSecretConfigured ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-200' : 'border-amber-400/35 bg-amber-500/10 text-amber-200'}`}>
            Sekret webhooka: {zlSummary?.webhookSecretConfigured ? 'ustawiony ✓' : 'brak w Vercel'}
          </span>
          <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-slate-300">
            Baza: {zlSummary?.storageBackend === 'postgres' ? 'PostgreSQL ✓' : 'fallback JSON'}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 text-xs">
          <div className="shop-alu-inset rounded-xl px-3 py-2.5">
            <div className="text-[11px] text-slate-400">Potwierdzone (28 dni)</div>
            <div className="mt-1 text-lg font-bold text-[#e7c667]">{zlSummary?.last28dConfirmed ?? 0}</div>
          </div>
          <div className="shop-alu-inset rounded-xl px-3 py-2.5">
            <div className="text-[11px] text-slate-400">Potwierdzone (7 dni)</div>
            <div className="mt-1 text-lg font-bold text-slate-100">{zlSummary?.last7dConfirmed ?? 0}</div>
          </div>
          <div className="shop-alu-inset rounded-xl px-3 py-2.5">
            <div className="text-[11px] text-slate-400">Przesunięte / Odwołane</div>
            <div className="mt-1 text-lg font-bold text-slate-200">
              {zlSummary?.movedCount ?? 0} / {zlSummary?.cancelledCount ?? 0}
            </div>
          </div>
          <div className="shop-alu-inset rounded-xl px-3 py-2.5">
            <div className="text-[11px] text-slate-400">Konwersja GSC → Wizyta</div>
            <div className="mt-1 text-lg font-bold text-[#e7c667]">
              {active.totalClicks > 0 && zlSummary
                ? `${((zlSummary.last28dConfirmed / active.totalClicks) * 100).toFixed(1)}%`
                : '0.0%'}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5 text-xs">
          {(zlSummary?.bySpecialty ?? [
            { key: 'proktologia', label: 'Proktologia', confirmed: 0, total: 0 },
            { key: 'flebologia', label: 'Flebologia', confirmed: 0, total: 0 },
            { key: 'chirurgia', label: 'Chirurgia ogólna', confirmed: 0, total: 0 },
            { key: 'estetyka', label: 'Medycyna estetyczna', confirmed: 0, total: 0 },
            { key: 'inne', label: 'Pozostałe konsultacje', confirmed: 0, total: 0 },
          ]).map((sp) => (
            <div
              key={sp.key}
              className="shop-alu-inset flex items-center justify-between gap-2 rounded-xl px-3 py-2"
            >
              <span className="truncate font-medium text-slate-200">{sp.label}</span>
              <span className="shrink-0 font-mono text-[#e7c667] font-semibold">{sp.confirmed}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
