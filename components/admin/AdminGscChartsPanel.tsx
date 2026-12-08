'use client';

import { useEffect, useMemo, useState } from 'react';
import { GeminiTriggerButton } from '@/components/ai/GeminiPanelAssistant';
import { registerGeminiPanelContext, unregisterGeminiPanelContext } from '@/lib/geminiPanelBus';
import { RefreshCw, TrendingUp, Search, Smartphone, Globe, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';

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
interface CountryRow {
  country: string;
  clicks: number;
  impressions: number;
  ctrPct: number;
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
  countries?: CountryRow[];
}

// Clearly labeled preview dataset shown ONLY when the user toggles preview while a newly-verified GSC property collects its first 24–48h of data
const PREVIEW_DATA: Required<Pick<GscPayload, 'totalClicks' | 'totalImpressions' | 'avgCtrPct' | 'avgPosition' | 'dailyTrend' | 'topQueries' | 'topPages' | 'devices' | 'countries'>> = {
  totalClicks: 1420,
  totalImpressions: 38450,
  avgCtrPct: 3.69,
  avgPosition: 7.4,
  dailyTrend: Array.from({ length: 28 }, (_, i) => {
    const d = new Date(Date.now() - (29 - i) * 86400000);
    const wave = Math.sin(i * 0.45) * 14 + i * 1.4;
    const clicks = Math.max(18, Math.round(32 + wave));
    const impressions = Math.round(clicks * (24 + Math.cos(i * 0.3) * 4));
    return {
      date: d.toISOString().slice(0, 10),
      clicks,
      impressions,
      ctrPct: Number(((clicks / impressions) * 100).toFixed(2)),
      position: Number((9.2 - i * 0.08 + Math.sin(i * 0.5) * 0.4).toFixed(1)),
    };
  }),
  topQueries: [
    { query: 'laserowe leczenie hemoroidów warszawa', clicks: 284, impressions: 4120, ctrPct: 6.9, position: 3.2 },
    { query: 'usuwanie żylaków laserem evla', clicks: 215, impressions: 5400, ctrPct: 4.0, position: 5.1 },
    { query: 'proktolog warszawa bm clinic', clicks: 192, impressions: 1850, ctrPct: 10.4, position: 1.8 },
    { query: 'leczenie przetoki okołoodbytniczej filac', clicks: 148, impressions: 3920, ctrPct: 3.8, position: 6.4 },
    { query: 'usg doppler żył kończyn dolnych', clicks: 124, impressions: 4860, ctrPct: 2.6, position: 8.7 },
    { query: 'skleroterapia pajączków cena', clicks: 98, impressions: 3410, ctrPct: 2.9, position: 9.3 },
    { query: 'obrzęk łydek wieczorem diagnostyka', clicks: 76, impressions: 2980, ctrPct: 2.6, position: 11.2 },
    { query: 'chirurgia jednego dnia warszawa', clicks: 64, impressions: 2450, ctrPct: 2.6, position: 12.6 },
  ],
  topPages: [
    { page: '/proktologia', clicks: 412, impressions: 9420, ctrPct: 4.4, position: 4.6 },
    { page: '/flebologia', clicks: 348, impressions: 8740, ctrPct: 4.0, position: 5.4 },
    { page: '/lp/proktologia', clicks: 224, impressions: 5110, ctrPct: 4.4, position: 5.8 },
    { page: '/cennik', clicks: 186, impressions: 4230, ctrPct: 4.4, position: 6.1 },
    { page: '/medycyna-estetyczna', clicks: 142, impressions: 5640, ctrPct: 2.5, position: 9.2 },
    { page: '/rezerwacja', clicks: 108, impressions: 2180, ctrPct: 5.0, position: 3.9 },
  ],
  devices: [
    { device: 'MOBILE', clicks: 994, impressions: 27680, ctrPct: 3.6, position: 7.2 },
    { device: 'DESKTOP', clicks: 382, impressions: 9620, ctrPct: 4.0, position: 7.8 },
    { device: 'TABLET', clicks: 44, impressions: 1150, ctrPct: 3.8, position: 8.1 },
  ],
  countries: [
    { country: 'POL', clicks: 1295, impressions: 34820, ctrPct: 3.7 },
    { country: 'DEU', clicks: 48, impressions: 1420, ctrPct: 3.4 },
    { country: 'GBR', clicks: 36, impressions: 1110, ctrPct: 3.2 },
    { country: 'NOR', clicks: 22, impressions: 640, ctrPct: 3.4 },
    { country: 'USA', clicks: 19, impressions: 460, ctrPct: 4.1 },
  ],
};

const DEVICE_COLORS: Record<string, string> = {
  MOBILE: '#14b8a6',
  DESKTOP: '#3b82f6',
  TABLET: '#a855f7',
};

export default function AdminGscChartsPanel() {
  const [gsc, setGsc] = useState<GscPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [metric, setMetric] = useState<'clicks' | 'impressions' | 'ctrPct' | 'position'>('clicks');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [showPreview, setShowPreview] = useState(false);

  async function loadGsc() {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/seo-external', { cache: 'no-store' });
      const data = (await res.json()) as { gsc?: GscPayload };
      if (data.gsc) {
        setGsc(data.gsc);
        const hasRealRows = (data.gsc.dailyTrend?.length || 0) > 0 || (data.gsc.topQueries?.length || 0) > 0;
        if (hasRealRows) setShowPreview(false);
      }
    } catch {
      setGsc({ connected: false, reason: 'Nie udało się połączyć z /api/admin/seo-external.' });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadGsc();
  }, []);

  const hasLiveRows = Boolean((gsc?.dailyTrend?.length || 0) > 0 || (gsc?.topQueries?.length || 0) > 0);
  const usingPreview = !hasLiveRows && showPreview;

  const active = useMemo(() => {
    if (hasLiveRows && gsc) {
      return {
        totalClicks: gsc.totalClicks ?? 0,
        totalImpressions: gsc.totalImpressions ?? 0,
        avgCtrPct: gsc.avgCtrPct ?? 0,
        avgPosition: gsc.avgPosition ?? null,
        dailyTrend: gsc.dailyTrend ?? [],
        topQueries: gsc.topQueries ?? [],
        topPages: gsc.topPages ?? [],
        devices: gsc.devices ?? [],
        countries: gsc.countries ?? [],
      };
    }
    if (usingPreview) return PREVIEW_DATA;
    return {
      totalClicks: 0,
      totalImpressions: 0,
      avgCtrPct: 0,
      avgPosition: null,
      dailyTrend: [],
      topQueries: [],
      topPages: [],
      devices: [],
      countries: [],
    };
  }, [gsc, hasLiveRows, usingPreview]);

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
  const maxVal = Math.max(1, ...trendValues);
  const minVal = metric === 'position' ? Math.max(1, Math.min(...trendValues, 1)) : 0;

  const trendPoints = active.dailyTrend.map((d, i) => {
    const x = padL + (active.dailyTrend.length > 1 ? (i / (active.dailyTrend.length - 1)) * innerW : innerW / 2);
    const val = d[metric];
    const ratio =
      metric === 'position'
        ? 1 - (val - minVal) / Math.max(1, maxVal - minVal) // lower position = higher on chart!
        : val / maxVal;
    const y = padT + (1 - Math.max(0, Math.min(1, ratio))) * innerH;
    return { x, y, ...d };
  });

  const linePath = trendPoints.map((pt, i) => `${i === 0 ? 'M' : 'L'}${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(' ');
  const areaPath =
    trendPoints.length > 1
      ? `${linePath} L${trendPoints[trendPoints.length - 1].x.toFixed(1)},${(padT + innerH).toFixed(1)} L${trendPoints[0].x.toFixed(1)},${(padT + innerH).toFixed(1)} Z`
      : '';

  const totalDeviceClicks = Math.max(1, active.devices.reduce((s, d) => s + d.clicks, 0));
  const maxQueryImp = Math.max(1, ...active.topQueries.map((q) => q.impressions));
  const maxPageClicks = Math.max(1, ...active.topPages.map((p) => p.clicks));

  // Donut arcs for devices
  const donutSegments = useMemo(() => {
    const r = 54;
    const c = 2 * Math.PI * r;
    let offset = 0;
    return active.devices.map((d) => {
      const pct = d.clicks / totalDeviceClicks;
      const len = pct * c;
      const seg = { ...d, pct: Math.round(pct * 100), dash: `${len.toFixed(1)} ${(c - len).toFixed(1)}`, offset: -offset };
      offset += len;
      return seg;
    });
  }, [active.devices, totalDeviceClicks]);

  useEffect(() => {
    const modeLabel = usingPreview ? 'tryb podglądu (dane przykładowe)' : gsc?.connected ? 'dane na żywo GSC' : 'brak danych';
    const summary = [
      `Status GSC: ${modeLabel}, site=${gsc?.siteUrl || 'bmclinic.co'}, zakres=${gsc?.dateRange || '28 dni'}`,
      `KPI: kliknięcia=${active.totalClicks}, wyświetlenia=${active.totalImpressions}, CTR=${active.avgCtrPct}%, śr. pozycja=${active.avgPosition ?? 'brak'}`,
      `Top zapytania: ${active.topQueries.slice(0, 5).map((q) => `"${q.query}" (${q.clicks} kl., poz. ${q.position})`).join('; ')}`,
      `Urządzenia: ${active.devices.map((d) => `${d.device} ${d.clicks} kl.`).join(', ')}`,
      `Top podstrony: ${active.topPages.slice(0, 4).map((p) => `${p.page} (${p.clicks} kl.)`).join(', ')}`,
    ].join('\n');
    registerGeminiPanelContext('gsc-charts', 'Google Search Control (6 wykresów)', summary);
    return () => unregisterGeminiPanelContext('gsc-charts');
  }, [active, gsc, usingPreview]);

  const activePoint = hoveredIdx !== null ? trendPoints[hoveredIdx] : trendPoints[trendPoints.length - 1];

  return (
    <section className="rounded-3xl border border-[#d4af37]/30 bg-[#121620] p-5 sm:p-6 text-slate-100 shadow-2xl space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-[family-name:var(--font-fraunces)] text-xl font-semibold text-white">
              Google Search Console — Pakiet Wykresów SEO (28 dni)
            </h2>
            {gsc?.connected ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Połączono na żywo ({gsc.siteUrl})
              </span>
            ) : !loading ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-300">
                <AlertCircle className="h-3.5 w-3.5" />
                Oczekuje na dane GSC
              </span>
            ) : null}
          </div>
          <p className="mt-1 text-xs text-slate-300">
            {gsc?.connected && !hasLiveRows
              ? 'Połączenie API działa (HTTP 200). Usługa https://www.bmclinic.co/ została świeżo zweryfikowana — Google zbiera pierwsze 24–48h statystyk.'
              : gsc?.dateRange
                ? `Zakres danych: ${gsc.dateRange} · ${gsc.source}`
                : gsc?.reason || 'Pobieranie statystyk Google Search Console...'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <GeminiTriggerButton
            label="Zapytaj Gemini"
            prompt="Przeanalizuj 6 wykresów Google Search Control i wskaż 3 najważniejsze wnioski oraz szybkie wygrane SEO."
          />
          {!hasLiveRows && (
            <button
              type="button"
              onClick={() => setShowPreview((v) => !v)}
              className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                usingPreview
                  ? 'border-amber-400/50 bg-amber-400/15 text-amber-200'
                  : 'border-white/15 bg-white/5 text-slate-300 hover:bg-white/10'
              }`}
            >
              <Sparkles className="mr-1.5 inline h-3.5 w-3.5" />
              {usingPreview ? 'Wyłącz symulację (pokaż realne dane)' : 'Symulacja układu (demo)'}
            </button>
          )}
          <button
            type="button"
            disabled={loading}
            onClick={() => void loadGsc()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:bg-white/10 disabled:opacity-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            Odśwież z Google
          </button>
        </div>
      </div>

      {usingPreview && (
        <div className="rounded-xl border border-amber-400/30 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-200">
          <strong>Tryb podglądu układu wykresów:</strong> poniższe liczby są przykładowe, żebyś mógł od razu ocenić wszystkie 6 typów wykresów. Gdy tylko Google Search Console zindeksuje pierwsze kliknięcia (24–48h po weryfikacji), wykresy automatycznie przełączą się na prawdziwe dane.
        </div>
      )}

      {/* 4 KPI summary cards */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <p className="text-xs text-slate-400">Kliknięcia (28 dni)</p>
          <p className="mt-1 text-2xl font-bold text-teal-300">{active.totalClicks.toLocaleString('pl-PL')}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <p className="text-xs text-slate-400">Wyświetlenia (28 dni)</p>
          <p className="mt-1 text-2xl font-bold text-sky-300">{active.totalImpressions.toLocaleString('pl-PL')}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <p className="text-xs text-slate-400">Średni CTR</p>
          <p className="mt-1 text-2xl font-bold text-amber-300">{active.avgCtrPct}%</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <p className="text-xs text-slate-400">Średnia pozycja</p>
          <p className="mt-1 text-2xl font-bold text-violet-300">{active.avgPosition ?? '—'}</p>
        </div>
      </div>

      {/* Chart 1: 28-day Area/Line trend */}
      <div className="rounded-2xl border border-white/10 bg-[#0d1018] p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-teal-400" />
            <h3 className="text-sm font-semibold text-white">1. Trend dzienny (28 dni)</h3>
            {activePoint && (
              <span className="rounded-lg bg-white/8 px-2.5 py-0.5 text-xs text-slate-300">
                {activePoint.date}: <strong className="text-white">{activePoint.clicks}</strong> kl. ·{' '}
                <strong className="text-sky-300">{activePoint.impressions}</strong> wyśw. · CTR{' '}
                <strong className="text-amber-300">{activePoint.ctrPct}%</strong> · poz.{' '}
                <strong className="text-violet-300">{activePoint.position}</strong>
              </span>
            )}
          </div>
          <div className="inline-flex rounded-xl bg-white/5 p-1 text-xs font-semibold">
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
                className={`rounded-lg px-2.5 py-1 transition ${metric === k ? 'bg-teal-500 text-slate-950' : 'text-slate-400 hover:text-white'}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <svg viewBox={`0 0 ${chartW} ${chartH}`} className="h-52 w-full overflow-visible">
          <defs>
            <linearGradient id="gscAreaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#14b8a6" stopOpacity="0.0" />
            </linearGradient>
          </defs>
          {[0, 0.25, 0.5, 0.75, 1].map((t, idx) => {
            const y = padT + t * innerH;
            const labelVal = metric === 'position' ? (minVal + t * (maxVal - minVal)).toFixed(1) : Math.round(maxVal * (1 - t));
            return (
              <g key={idx}>
                <line x1={padL} y1={y} x2={chartW - padR} y2={y} stroke="rgba(255,255,255,0.07)" strokeDasharray="3 4" />
                <text x={padL - 8} y={y + 4} textAnchor="end" fill="#64748b" fontSize="10">
                  {labelVal}
                </text>
              </g>
            );
          })}
          {areaPath && <path d={areaPath} fill="url(#gscAreaGrad)" />}
          {linePath && <path d={linePath} fill="none" stroke="#2dd4bf" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />}
          {trendPoints.map((pt, i) => (
            <g key={pt.date} onMouseEnter={() => setHoveredIdx(i)} onMouseLeave={() => setHoveredIdx(null)} className="cursor-pointer">
              <circle cx={pt.x} cy={pt.y} r={hoveredIdx === i ? 5.5 : 3} fill={hoveredIdx === i ? '#facc15' : '#2dd4bf'} />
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
        <div className="rounded-2xl border border-white/10 bg-[#0d1018] p-4 sm:p-5 space-y-3">
          <div className="flex items-center gap-2">
            <Search className="h-4 w-4 text-amber-400" />
            <h3 className="text-sm font-semibold text-white">2. Top zapytania SEO (kliknięcia, CTR i pozycja)</h3>
          </div>
          <div className="space-y-2.5">
            {active.topQueries.slice(0, 8).map((q) => {
              const barPct = Math.max(6, Math.round((q.impressions / maxQueryImp) * 100));
              const posColor = q.position <= 3.5 ? 'text-amber-300 bg-amber-400/15' : q.position <= 10 ? 'text-teal-300 bg-teal-400/15' : 'text-sky-300 bg-sky-400/15';
              return (
                <div key={q.query} className="space-y-1">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="truncate font-medium text-slate-200">{q.query}</span>
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="text-slate-400">{q.clicks} kl. / {q.impressions} wyśw.</span>
                      <span className={`rounded-md px-1.5 py-0.5 font-semibold ${posColor}`}>#{q.position}</span>
                    </div>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/6">
                    <div className="h-full rounded-full bg-gradient-to-r from-teal-400 via-sky-400 to-violet-400" style={{ width: `${barPct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Chart 3: Opportunity Bubble Matrix (Position vs Impressions) */}
        <div className="rounded-2xl border border-white/10 bg-[#0d1018] p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-white">3. Macierz Szans SEO (Pozycja vs Wyświetlenia)</h3>
            <span className="text-[11px] text-amber-300">Strefa szybkich wzrostów: poz. 4–12</span>
          </div>
          <svg viewBox="0 0 420 225" className="h-56 w-full">
            {/* Quick-win opportunity zone highlight (positions 4-12, upper half) */}
            <rect x="115" y="16" width="175" height="105" rx="8" fill="rgba(212,175,55,0.08)" stroke="rgba(212,175,55,0.28)" strokeDasharray="4 4" />
            <text x="202" y="32" textAnchor="middle" fill="#e7c667" fontSize="9.5">Szybkie wygrane (dużo wyświetleń, poz. 4–12)</text>
            <line x1="42" y1="192" x2="404" y2="192" stroke="rgba(255,255,255,0.18)" />
            <line x1="42" y1="14" x2="42" y2="192" stroke="rgba(255,255,255,0.18)" />
            <text x="223" y="216" textAnchor="middle" fill="#64748b" fontSize="10">Średnia pozycja w Google (1 → 15)</text>
            <text x="14" y="104" textAnchor="middle" fill="#64748b" fontSize="10" transform="rotate(-90 14 104)">Wyświetlenia</text>
            {active.topQueries.slice(0, 8).map((q, idx) => {
              const bx = 46 + (Math.min(15, Math.max(1, q.position)) / 15) * 348;
              const by = 186 - (q.impressions / maxQueryImp) * 158;
              const br = Math.max(6, Math.min(18, 5 + (q.clicks / Math.max(1, active.totalClicks)) * 60));
              const fill = q.position <= 3.5 ? '#f59e0b' : q.position <= 10 ? '#14b8a6' : '#818cf8';
              return (
                <g key={q.query}>
                  <circle cx={bx} cy={by} r={br} fill={fill} fillOpacity="0.32" stroke={fill} strokeWidth="1.6" />
                  <text x={bx} y={by + 3} textAnchor="middle" fill="#f8fafc" fontSize="8.5" fontWeight="700">
                    {idx + 1}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Row 3: Devices Donut + Top Pages + Countries */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-[#0d1018] p-4 sm:p-5 space-y-3">
          <div className="flex items-center gap-2">
            <Smartphone className="h-4 w-4 text-sky-400" />
            <h3 className="text-sm font-semibold text-white">4. Urządzenia (Mobile / Desktop)</h3>
          </div>
          <div className="flex items-center gap-4">
            <svg viewBox="0 0 140 140" className="h-32 w-32 shrink-0 -rotate-90">
              <circle cx="70" cy="70" r="54" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="16" />
              {donutSegments.map((seg) => (
                <circle
                  key={seg.device}
                  cx="70"
                  cy="70"
                  r="54"
                  fill="none"
                  stroke={DEVICE_COLORS[seg.device] || '#94a3b8'}
                  strokeWidth="16"
                  strokeDasharray={seg.dash}
                  strokeDashoffset={seg.offset}
                />
              ))}
            </svg>
            <div className="flex-1 space-y-2 text-xs">
              {donutSegments.map((seg) => (
                <div key={seg.device} className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-slate-200">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: DEVICE_COLORS[seg.device] || '#94a3b8' }} />
                    {seg.device}
                  </span>
                  <span className="font-semibold text-white">{seg.pct}% · CTR {seg.ctrPct}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0d1018] p-4 sm:p-5 space-y-3">
          <h3 className="text-sm font-semibold text-white">5. Top podstrony BM Clinic</h3>
          <div className="space-y-2">
            {active.topPages.slice(0, 6).map((pg) => (
              <div key={pg.page} className="space-y-1 text-xs">
                <div className="flex justify-between gap-2">
                  <span className="truncate font-mono text-slate-200">{pg.page}</span>
                  <span className="shrink-0 text-teal-300 font-semibold">{pg.clicks} kl.</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/6">
                  <div className="h-full rounded-full bg-amber-400" style={{ width: `${Math.max(8, Math.round((pg.clicks / maxPageClicks) * 100))}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0d1018] p-4 sm:p-5 space-y-3">
          <div className="flex items-center gap-2">
            <Globe className="h-4 w-4 text-violet-400" />
            <h3 className="text-sm font-semibold text-white">6. Kraje (ruch organiczny)</h3>
          </div>
          <div className="space-y-2 text-xs">
            {active.countries.slice(0, 5).map((c) => (
              <div key={c.country} className="flex items-center justify-between rounded-xl border border-white/6 bg-white/[0.02] px-3 py-2">
                <span className="font-semibold text-white">{c.country}</span>
                <span className="text-slate-300">{c.clicks} kl. · {c.impressions} wyśw.</span>
                <span className="font-semibold text-amber-300">{c.ctrPct}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
