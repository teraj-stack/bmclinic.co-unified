'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Activity,
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Edit3,
  Eye,
  Maximize2,
  Printer,
  RotateCcw,
  Share2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  DEEP_STATUS_META,
  DOPPLER_PRESETS,
  STATUS_META,
  VEIN_SEGMENTS,
  countLimbFindings,
  createDefaultReport,
  decodeDopplerReport,
  encodeDopplerReport,
  getVeinFinding,
  type DeepVeinStatus,
  type DopplerPreset,
  type DopplerReportState,
  type LegView,
  type LimbSide,
  type VeinFinding,
  type VeinId,
  type VeinStatus,
} from '@/lib/dopplerVeinMapData';

interface Props {
  variant?: 'subpage' | 'standalone';
}

const STATUS_ORDER: VeinStatus[] = ['prawidlowa', 'graniczna', 'niewydolna', 'po-zabiegu'];

export default function DopplerVeinMapApp({ variant = 'subpage' }: Props) {
  const [report, setReport] = useState<DopplerReportState>(() => {
    const base = createDefaultReport();
    // Na start w trybie demonstracyjnym pokazujemy czytelny przykład (GSV + SFJ + Boyd w PKD),
    // dzięki czemu od razu widać, jak wygląda mapa dla pacjenta i lekarza.
    const demo = DOPPLER_PRESETS[1];
    base.PKD.veins = demo.build();
    base.summaryNote = demo.note;
    return base;
  });
  const [mode, setMode] = useState<'editor' | 'patient'>('editor');
  const [limb, setLimb] = useState<LimbSide>('PKD');
  const [view, setView] = useState<LegView>('anterior');
  const [selectedId, setSelectedId] = useState<VeinId>('gsv_udo');
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedText, setCopiedText] = useState(false);
  const [loadedFromLink, setLoadedFromLink] = useState(false);

  // Odczyt udostępnionego wyniku z hasha URL (#r=...) — nigdy nie trafia na serwer
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const hash = window.location.hash || '';
    const match = hash.match(/r=([A-Za-z0-9_-]+)/);
    if (!match) return;
    const decoded = decodeDopplerReport(match[1]);
    if (!decoded) return;
    setReport(decoded);
    setMode('patient');
    setLoadedFromLink(true);
    // Ustaw kończynę i widok na pierwsze znalezione odchylenie
    for (const side of ['PKD', 'LKD'] as const) {
      const hit = VEIN_SEGMENTS.find((seg) => {
        const st = decoded[side].veins[seg.id]?.status;
        return st === 'niewydolna' || st === 'graniczna';
      });
      if (hit) {
        setLimb(side);
        setView(hit.view);
        setSelectedId(hit.id);
        break;
      }
    }
  }, []);

  const currentLimbData = report[limb];
  const visibleSegments = useMemo(
    () => VEIN_SEGMENTS.filter((seg) => seg.view === view),
    [view]
  );
  const selectedSegment =
    VEIN_SEGMENTS.find((seg) => seg.id === selectedId) ?? visibleSegments[0];
  const selectedFinding = getVeinFinding(currentLimbData, selectedSegment.id);

  const pkdCounts = useMemo(() => countLimbFindings(report.PKD), [report.PKD]);
  const lkdCounts = useMemo(() => countLimbFindings(report.LKD), [report.LKD]);

  const viewCounts = useMemo(() => {
    const countFor = (v: LegView) =>
      VEIN_SEGMENTS.filter((s) => s.view === v).reduce(
        (acc, s) => {
          const st = currentLimbData.veins[s.id]?.status;
          if (st === 'niewydolna') acc.bad += 1;
          else if (st === 'graniczna') acc.warn += 1;
          return acc;
        },
        { bad: 0, warn: 0 }
      );
    return { anterior: countFor('anterior'), posterior: countFor('posterior') };
  }, [currentLimbData]);

  const allAbnormalFindings = useMemo(() => {
    const rows: Array<{
      side: LimbSide;
      segment: (typeof VEIN_SEGMENTS)[number];
      finding: VeinFinding;
    }> = [];
    for (const side of ['PKD', 'LKD'] as const) {
      for (const seg of VEIN_SEGMENTS) {
        const f = report[side].veins[seg.id];
        if (f && f.status !== 'prawidlowa') {
          rows.push({ side, segment: seg, finding: f });
        }
      }
    }
    return rows;
  }, [report]);

  const updateVeinFinding = (id: VeinId, patch: Partial<VeinFinding>) => {
    setReport((prev) => {
      const prevFinding = prev[limb].veins[id] ?? { status: 'prawidlowa' as VeinStatus };
      const nextFinding: VeinFinding = { ...prevFinding, ...patch };
      return {
        ...prev,
        [limb]: {
          ...prev[limb],
          veins: {
            ...prev[limb].veins,
            [id]: nextFinding,
          },
        },
      };
    });
  };

  const updateDeepVein = (key: 'deepCFV' | 'deepFV' | 'deepPOPV', value: DeepVeinStatus) => {
    setReport((prev) => ({
      ...prev,
      [limb]: {
        ...prev[limb],
        [key]: value,
      },
    }));
  };

  const applyPreset = (preset: DopplerPreset) => {
    setReport((prev) => ({
      ...prev,
      PKD: { ...prev.PKD, deepCFV: 'drozna', deepFV: 'drozna', deepPOPV: 'drozna', veins: preset.limb === 'PKD' ? preset.build() : {} },
      LKD: { ...prev.LKD, deepCFV: 'drozna', deepFV: 'drozna', deepPOPV: 'drozna', veins: preset.limb === 'LKD' ? preset.build() : {} },
      summaryNote: preset.note,
    }));
    setLimb(preset.limb);
    setView(preset.view);
    setSelectedId(preset.focusVein);
    setLoadedFromLink(false);
  };

  const handleResetAll = () => {
    const empty = createDefaultReport();
    setReport(empty);
    setLoadedFromLink(false);
    if (typeof window !== 'undefined' && window.location.hash.includes('r=')) {
      window.history.replaceState(null, '', window.location.pathname);
    }
  };

  const handleSwitchView = (nextView: LegView) => {
    setView(nextView);
    const inNext = VEIN_SEGMENTS.find((s) => s.view === nextView && s.id === selectedId);
    if (!inNext) {
      const first = VEIN_SEGMENTS.find((s) => s.view === nextView);
      if (first) setSelectedId(first.id);
    }
  };

  const handleJumpToFinding = (side: LimbSide, id: VeinId) => {
    const seg = VEIN_SEGMENTS.find((s) => s.id === id);
    if (!seg) return;
    setLimb(side);
    setView(seg.view);
    setSelectedId(seg.id);
  };

  const handleCopyShareLink = async () => {
    if (typeof window === 'undefined') return;
    const encoded = encodeDopplerReport(report);
    const url = `${window.location.origin}/flebologia/wynik-usg-doppler#r=${encoded}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2600);
    } catch {
      window.prompt('Skopiuj link do wyniku dla pacjenta:', url);
    }
  };

  const handleCopyTextSummary = async () => {
    const lines: string[] = [
      'INTERAKTYWNY OPIS BADANIA USG DUPLEX DOPPLER ŻYŁ KOŃCZYN DOLNYCH — BM Clinic',
      `Data badania: ${report.examDate || '—'}`,
      `Lekarz wykonujący: ${report.doctorName || 'lek. Jan Bujok'}`,
    ];
    if (report.patientLabel.trim()) {
      lines.push(`Pacjent (kod/inicjały): ${report.patientLabel.trim()}`);
    }
    for (const side of ['PKD', 'LKD'] as const) {
      const l = report[side];
      lines.push('');
      lines.push(side === 'PKD' ? '=== PRAWA KOŃCZYNA DOLNA (PKD) ===' : '=== LEWA KOŃCZYNA DOLNA (LKD) ===');
      lines.push(
        `Żyły głębokie: CFV — ${DEEP_STATUS_META[l.deepCFV].label}; FV — ${DEEP_STATUS_META[l.deepFV].label}; POPV — ${DEEP_STATUS_META[l.deepPOPV].label}.`
      );
      const changed = VEIN_SEGMENTS.filter((s) => l.veins[s.id] && l.veins[s.id]!.status !== 'prawidlowa');
      if (changed.length === 0) {
        lines.push('Układ powierzchowny i perforatory: główne pnie (GSV, AASV, SSV) oraz perforatory wydolne, bez refluksu.');
      } else {
        for (const seg of changed) {
          const f = l.veins[seg.id]!;
          const details = [
            STATUS_META[f.status].label,
            f.diameterMm ? `średnica ${f.diameterMm} mm` : '',
            f.refluxSec ? `refluks ${f.refluxSec} s` : '',
            f.note ? f.note : '',
          ]
            .filter(Boolean)
            .join(', ');
          lines.push(`• ${seg.name} (${seg.shortCode}): ${details}`);
        }
      }
    }
    if (report.summaryNote.trim()) {
      lines.push('');
      lines.push(`Wnioski i zalecenia: ${report.summaryNote.trim()}`);
    }
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 2400);
    } catch {}
  };

  const isMirrored = limb === 'LKD';
  const imgSrc =
    view === 'anterior'
      ? '/assets/flebologia-doppler-leg-anterior.webp'
      : '/assets/flebologia-doppler-leg-posterior.webp';

  const orientationCaption =
    view === 'anterior'
      ? limb === 'PKD'
        ? 'PKD · Widok przednio-przyśrodkowy (strona wewnętrzna uda/łydki po prawej)'
        : 'LKD · Widok przednio-przyśrodkowy (strona wewnętrzna uda/łydki po lewej)'
      : limb === 'PKD'
        ? 'PKD · Widok tylny (strona wewnętrzna po lewej, kostka boczna po prawej)'
        : 'LKD · Widok tylny (strona wewnętrzna po prawej, kostka boczna po lewej)';

  return (
    <div
      className={`relative overflow-hidden rounded-[30px] border border-white/85 p-5 sm:p-8 text-[#141835] shadow-[0_24px_64px_-18px_rgba(67,56,202,0.24)] ${
        variant === 'standalone' ? '' : ''
      }`}
      style={{
        background:
          'linear-gradient(135deg, #dfe9ff 0%, #e7e1ff 42%, #f4e6f8 78%, #e2eeff 100%)',
      }}
    >
      {/* Górny pasek nagłówka i przełącznik Tryb lekarza / Tryb pacjenta */}
      <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-white/95 bg-white/70 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#4338ca] shadow-sm backdrop-blur-md">
            <Activity className="h-3.5 w-3.5" />
            USG Duplex Doppler · Interaktywna mapa żył 3D
          </div>
          {variant === 'standalone' ? (
            <h1 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-semibold text-[#111530] leading-tight">
              {mode === 'patient'
                ? 'Twój interaktywny wynik badania USG Doppler'
                : 'Model opisu badania USG Doppler kończyn dolnych'}
            </h1>
          ) : (
            <h3 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-semibold text-[#111530] leading-tight">
              {mode === 'patient'
                ? 'Twój interaktywny wynik badania USG Doppler'
                : 'Model opisu badania USG Doppler kończyn dolnych'}
            </h3>
          )}
          <p className="text-xs sm:text-sm text-[#3c4369] leading-relaxed">
            {mode === 'patient'
              ? 'Kliknij dowolną żyłę lub perforator na szklanym modelu nogi, aby zobaczyć zrozumiałe wyjaśnienie stanu naczynia.'
              : 'Zaznacz wydolność żyły odpiszczelowej (GSV), odstrzałkowej (SSV), AASV i perforatorów, a następnie wygeneruj link z czytelnym widokiem dla pacjenta.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setMode('editor')}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition cursor-pointer ${
              mode === 'editor'
                ? 'bg-gradient-to-r from-[#5b21b6] via-[#4f46e5] to-[#2563eb] text-white shadow-[0_10px_24px_-6px_rgba(79,70,229,0.6),inset_0_1.5px_2px_rgba(255,255,255,0.6)]'
                : 'border border-white/95 bg-white/75 text-[#262b4d] shadow-sm hover:bg-white'
            }`}
          >
            <Edit3 className="h-3.5 w-3.5" />
            <span>Tryb lekarza</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('patient')}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition cursor-pointer ${
              mode === 'patient'
                ? 'bg-gradient-to-r from-[#5b21b6] via-[#4f46e5] to-[#2563eb] text-white shadow-[0_10px_24px_-6px_rgba(79,70,229,0.6),inset_0_1.5px_2px_rgba(255,255,255,0.6)]'
                : 'border border-white/95 bg-white/75 text-[#262b4d] shadow-sm hover:bg-white'
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            <span>Widok pacjenta</span>
          </button>
          {variant === 'subpage' && (
            <Link
              href="/flebologia/wynik-usg-doppler"
              className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200/90 bg-white/85 px-3.5 py-2 text-xs font-bold text-[#3730a3] shadow-sm hover:bg-white transition"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span>Pełny ekran</span>
            </Link>
          )}
        </div>
      </div>

      {loadedFromLink && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-indigo-200/90 bg-white/80 px-4 py-2.5 text-xs text-[#1e1b4b] shadow-sm backdrop-blur-md">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
            <span>
              Wczytano indywidualną mapę badania
              {report.examDate ? ` z dnia ${report.examDate}` : ''}
              {report.patientLabel ? ` · ${report.patientLabel}` : ''}. Wynik jest zapisany wyłącznie w Twoim linku.
            </span>
          </div>
        </div>
      )}

      {/* Pasek gotowych wzorców klinicznych (tylko w trybie lekarza) */}
      {mode === 'editor' && (
        <div className="mb-5 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#4338ca] mr-1">
            <Sparkles className="h-3 w-3" />
            Szablony:
          </span>
          {DOPPLER_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => applyPreset(preset)}
              title={preset.desc}
              className="rounded-full border border-white/95 bg-white/75 px-3 py-1 text-[11px] font-bold text-[#262b4d] shadow-sm transition hover:bg-white hover:border-indigo-300 cursor-pointer"
            >
              {preset.label}
            </button>
          ))}
          <button
            type="button"
            onClick={handleResetAll}
            className="inline-flex items-center gap-1 rounded-full border border-rose-300 bg-white/95 px-3 py-1 text-[11px] font-bold text-rose-800 hover:bg-rose-50 transition cursor-pointer ml-auto"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Wyczyść</span>
          </button>
        </div>
      )}

      <div className="grid gap-5 lg:grid-cols-12 items-start">
        {/* LEWA KOLUMNA: INTERAKTYWNY SZKLANY MODEL 3D NOGI */}
        <div className="lg:col-span-6 rounded-[26px] border border-white/95 bg-white/65 p-3.5 sm:p-5 shadow-[inset_0_1.5px_2px_#fff,0_18px_40px_-16px_rgba(49,46,129,0.22)] backdrop-blur-xl space-y-3">
          {/* Przełączniki PKD/LKD oraz Przód/Tył */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex rounded-full border border-white bg-indigo-50/80 p-1 shadow-inner">
              {(['PKD', 'LKD'] as const).map((side) => {
                const cnt = side === 'PKD' ? pkdCounts : lkdCounts;
                return (
                  <button
                    key={side}
                    type="button"
                    onClick={() => setLimb(side)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-extrabold transition cursor-pointer ${
                      limb === side
                        ? 'bg-[#1e1b4b] text-white shadow-sm'
                        : 'text-[#3c4369] hover:text-[#111530]'
                    }`}
                  >
                    <span>{side === 'PKD' ? 'Prawa (PKD)' : 'Lewa (LKD)'}</span>
                    {cnt.niewydolna > 0 && (
                      <span className="inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-black text-white">
                        {cnt.niewydolna}
                      </span>
                    )}
                    {cnt.niewydolna === 0 && cnt.graniczna > 0 && (
                      <span className="inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-amber-500 px-1 text-[10px] font-black text-white">
                        {cnt.graniczna}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="inline-flex rounded-full border border-white bg-indigo-50/80 p-1 shadow-inner">
              <button
                type="button"
                onClick={() => handleSwitchView('anterior')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold transition cursor-pointer ${
                  view === 'anterior'
                    ? 'bg-white text-[#1e1b4b] shadow-sm'
                    : 'text-[#2c3357] hover:text-[#111530]'
                }`}
              >
                <span>Przód (GSV)</span>
                {viewCounts.anterior.bad > 0 && (
                  <span className="h-2 w-2 rounded-full bg-rose-500" />
                )}
              </button>
              <button
                type="button"
                onClick={() => handleSwitchView('posterior')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold transition cursor-pointer ${
                  view === 'posterior'
                    ? 'bg-white text-[#1e1b4b] shadow-sm'
                    : 'text-[#2c3357] hover:text-[#111530]'
                }`}
              >
                <span>Tył (SSV)</span>
                {viewCounts.posterior.bad > 0 && (
                  <span className="h-2 w-2 rounded-full bg-rose-500" />
                )}
              </button>
            </div>
          </div>

          {/* Kadr 3:4 z renderem 3D Liquid Glass + nakładką SVG + klikalnymi etykietami */}
          <div className="relative mx-auto w-full max-w-[440px] overflow-hidden rounded-[22px] border border-white/95 shadow-[0_14px_34px_-12px_rgba(49,46,129,0.22)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imgSrc}
              alt={`Szklany model 3D kończyny dolnej (${limb}, ${view === 'anterior' ? 'widok przednio-przyśrodkowy' : 'widok tylny'})`}
              className={`block w-full h-auto select-none transition-transform duration-300 ${
                isMirrored ? '-scale-x-100' : ''
              }`}
            />

            {/* Interaktywna nakładka SVG z przebiegiem pni żylnych i perforatorów */}
            <svg
              viewBox="0 0 300 400"
              className="absolute inset-0 h-full w-full"
              aria-label="Schemat naczyń żylnych kończyny dolnej"
            >
              <defs>
                <filter id="veinGlow" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation="2.6" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Grupa ścieżek i punktów — odbijana lustrzanie dla LKD */}
              <g transform={isMirrored ? 'translate(300 0) scale(-1 1)' : undefined}>
                {/* Subtelna oś układu żył głębokich (odniesienie anatomiczne) */}
                {view === 'anterior' ? (
                  <path
                    d="M 149 32 L 148 168 L 150 322"
                    fill="none"
                    stroke="#64748b"
                    strokeOpacity="0.28"
                    strokeWidth="2.2"
                    strokeDasharray="4 5"
                  />
                ) : (
                  <path
                    d="M 147 58 L 147 180 L 149 330"
                    fill="none"
                    stroke="#64748b"
                    strokeOpacity="0.26"
                    strokeWidth="2.2"
                    strokeDasharray="4 5"
                  />
                )}

                {/* Linie łączące etykiety z punktami na nodze */}
                {visibleSegments.map((seg) => {
                  const finding = getVeinFinding(currentLimbData, seg.id);
                  const meta = STATUS_META[finding.status];
                  const isSel = seg.id === selectedSegment.id;
                  const targetX = seg.labelSide === 'right' ? 222 : 78;
                  const targetY = (seg.labelTopPct / 100) * 400;
                  return (
                    <line
                      key={`line-${seg.id}`}
                      x1={seg.cx}
                      y1={seg.cy}
                      x2={targetX}
                      y2={targetY}
                      stroke={meta.stroke}
                      strokeOpacity={isSel || finding.status === 'niewydolna' ? 0.78 : 0.36}
                      strokeWidth={isSel ? 1.5 : 1}
                      strokeDasharray={isSel ? undefined : '2.5 2.5'}
                    />
                  );
                })}

                {/* Pnie żylne (path) */}
                {visibleSegments
                  .filter((s) => s.kind === 'path' && s.pathD)
                  .map((seg) => {
                    const finding = getVeinFinding(currentLimbData, seg.id);
                    const meta = STATUS_META[finding.status];
                    const isSel = seg.id === selectedSegment.id;
                    const isBad = finding.status === 'niewydolna';
                    return (
                      <g
                        key={seg.id}
                        onClick={() => setSelectedId(seg.id)}
                        className="cursor-pointer"
                      >
                        {/* Miękka poświata */}
                        <path
                          d={seg.pathD}
                          fill="none"
                          stroke={meta.glow}
                          strokeWidth={isBad ? 10 : isSel ? 9 : 6}
                          strokeLinecap="round"
                          filter="url(#veinGlow)"
                        />
                        {/* Główny pień */}
                        <path
                          d={seg.pathD}
                          fill="none"
                          stroke={meta.stroke}
                          strokeWidth={isBad ? 4.8 : isSel ? 4.4 : 3.2}
                          strokeLinecap="round"
                          strokeDasharray={finding.status === 'po-zabiegu' ? '5 3' : undefined}
                        />
                        {/* Wewnętrzny jasny refleks */}
                        <path
                          d={seg.pathD}
                          fill="none"
                          stroke="#ffffff"
                          strokeOpacity={isBad ? 0.55 : 0.45}
                          strokeWidth="1"
                          strokeLinecap="round"
                        />
                        {/* Niewidoczny szeroki obszar kliknięcia */}
                        <path
                          d={seg.pathD}
                          fill="none"
                          stroke="transparent"
                          strokeWidth="18"
                          strokeLinecap="round"
                        />
                      </g>
                    );
                  })}

                {/* Ujścia i perforatory (node) */}
                {visibleSegments
                  .filter((s) => s.kind === 'node')
                  .map((seg) => {
                    const finding = getVeinFinding(currentLimbData, seg.id);
                    const meta = STATUS_META[finding.status];
                    const isSel = seg.id === selectedSegment.id;
                    const isBad = finding.status === 'niewydolna';
                    const dots = [{ cx: seg.cx, cy: seg.cy }, ...(seg.extraDots ?? [])];
                    return (
                      <g
                        key={seg.id}
                        onClick={() => setSelectedId(seg.id)}
                        className="cursor-pointer"
                      >
                        {dots.map((pt, idx) => (
                          <g key={`${seg.id}-${idx}`}>
                            {(isBad || isSel) && (
                              <circle
                                cx={pt.cx}
                                cy={pt.cy}
                                r={isBad ? 9.5 : 8}
                                fill={meta.glow}
                                opacity={isBad ? 0.55 : 0.4}
                              />
                            )}
                            <circle
                              cx={pt.cx}
                              cy={pt.cy}
                              r={seg.category === 'ujscie' ? 5.6 : 4.2}
                              fill={meta.stroke}
                              stroke="#ffffff"
                              strokeWidth={isSel ? 2.2 : 1.5}
                            />
                          </g>
                        ))}
                        <circle cx={seg.cx} cy={seg.cy} r="14" fill="transparent" />
                      </g>
                    );
                  })}
              </g>
            </svg>

            {/* Klikalne etykiety HTML (nigdy nie odbijane lustrzanie!) */}
            {visibleSegments.map((seg) => {
              const finding = getVeinFinding(currentLimbData, seg.id);
              const meta = STATUS_META[finding.status];
              const isSel = seg.id === selectedSegment.id;
              const side = isMirrored
                ? seg.labelSide === 'right'
                  ? 'left'
                  : 'right'
                : seg.labelSide;
              return (
                <button
                  key={`pill-${seg.id}`}
                  type="button"
                  onClick={() => setSelectedId(seg.id)}
                  style={{ top: `${seg.labelTopPct}%` }}
                  className={`absolute -translate-y-1/2 flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10.5px] sm:text-[11px] font-extrabold shadow-md backdrop-blur-xl transition cursor-pointer ${
                    side === 'right' ? 'right-1.5 sm:right-2.5' : 'left-1.5 sm:left-2.5'
                  } ${meta.pillBg} ${meta.pillBorder} ${meta.pillText} ${
                    isSel ? 'ring-2 ring-[#4f46e5] scale-[1.05] z-10' : 'hover:scale-[1.03]'
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full shrink-0 ${
                      finding.status === 'niewydolna' ? 'bg-white' : meta.dotClass
                    }`}
                  />
                  <span className="whitespace-nowrap">{seg.shortCode}</span>
                  {finding.diameterMm && (
                    <span
                      className={`text-[9.5px] font-bold opacity-85 hidden sm:inline ${
                        finding.status === 'niewydolna' ? 'text-rose-100' : ''
                      }`}
                    >
                      {finding.diameterMm} mm
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <p className="text-center text-[10.5px] font-medium text-[#4c537a]">
            {orientationCaption}
          </p>

          {/* Legenda kolorów */}
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 pt-1 text-[11px] font-semibold text-[#2e3459]">
            {STATUS_ORDER.map((st) => (
              <span key={st} className="inline-flex items-center gap-1.5">
                <span className={`h-2.5 w-2.5 rounded-full ${STATUS_META[st].dotClass}`} />
                {STATUS_META[st].shortLabel}
              </span>
            ))}
          </div>
        </div>

        {/* PRAWA KOLUMNA: EDYTOR / WYJAŚNIENIE NACZYNIA + ŻYŁY GŁĘBOKIE + PODSUMOWANIE */}
        <div className="lg:col-span-6 space-y-4">
          {/* Karta 1: Wybrane naczynie */}
          <div className="rounded-[24px] border border-white/95 bg-white/82 p-5 shadow-sm backdrop-blur-xl space-y-3.5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="space-y-0.5">
                <span className="inline-block text-[10px] font-bold uppercase tracking-[0.16em] text-[#4338ca]">
                  {limb} ·{' '}
                  {selectedSegment.category === 'ujscie'
                    ? 'Ujście żylne'
                    : selectedSegment.category === 'pien'
                      ? 'Główny pień żylny'
                      : 'Perforator (żyła przeszywająca)'}
                </span>
                <h4 className="text-base sm:text-lg font-bold text-[#111530] leading-snug">
                  {selectedSegment.name} ({selectedSegment.shortCode})
                </h4>
                <p className="text-[11px] italic text-[#5c638a]">{selectedSegment.latinName}</p>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-extrabold ${
                  STATUS_META[selectedFinding.status].pillBg
                } ${STATUS_META[selectedFinding.status].pillBorder} ${
                  STATUS_META[selectedFinding.status].pillText
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    selectedFinding.status === 'niewydolna'
                      ? 'bg-white'
                      : STATUS_META[selectedFinding.status].dotClass
                  }`}
                />
                {STATUS_META[selectedFinding.status].shortLabel}
              </span>
            </div>

            {mode === 'editor' ? (
              <div className="space-y-3 pt-1">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  {STATUS_ORDER.map((st) => {
                    const active = selectedFinding.status === st;
                    return (
                      <button
                        key={st}
                        type="button"
                        onClick={() => updateVeinFinding(selectedSegment.id, { status: st })}
                        className={`flex items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2 text-[11px] font-extrabold transition cursor-pointer ${
                          active
                            ? st === 'niewydolna'
                              ? 'bg-rose-700 text-white border-rose-800 shadow-sm'
                              : st === 'graniczna'
                                ? 'bg-amber-500 text-white border-amber-600 shadow-sm'
                                : st === 'po-zabiegu'
                                  ? 'bg-emerald-600 text-white border-emerald-700 shadow-sm'
                                  : 'bg-[#2563eb] text-white border-[#1d4ed8] shadow-sm'
                            : 'bg-white/90 text-[#262b4d] border-indigo-100 hover:border-indigo-300'
                        }`}
                      >
                        <span>{STATUS_META[st].shortLabel}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <label className="space-y-1 text-[11px] font-bold text-[#3c4369]">
                    <span>Średnica (mm)</span>
                    <input
                      type="text"
                      inputMode="decimal"
                      placeholder="np. 6.8"
                      value={selectedFinding.diameterMm ?? ''}
                      onChange={(e) =>
                        updateVeinFinding(selectedSegment.id, { diameterMm: e.target.value })
                      }
                      className="w-full rounded-xl border border-indigo-200/90 bg-white px-3 py-2 text-xs font-semibold text-[#111530] outline-none focus:border-[#4f46e5] focus:ring-2 focus:ring-indigo-200"
                    />
                  </label>
                  <label className="space-y-1 text-[11px] font-bold text-[#3c4369]">
                    <span>Czas refluksu (s)</span>
                    <input
                      type="text"
                      inputMode="decimal"
                      placeholder="np. 2.1"
                      value={selectedFinding.refluxSec ?? ''}
                      onChange={(e) =>
                        updateVeinFinding(selectedSegment.id, { refluxSec: e.target.value })
                      }
                      className="w-full rounded-xl border border-indigo-200/90 bg-white px-3 py-2 text-xs font-semibold text-[#111530] outline-none focus:border-[#4f46e5] focus:ring-2 focus:ring-indigo-200"
                    />
                  </label>
                </div>

                <label className="block space-y-1 text-[11px] font-bold text-[#3c4369]">
                  <span>Notatka lekarza do tego odcinka (opcjonalnie)</span>
                  <input
                    type="text"
                    placeholder="np. kręty przebieg, uwypuklenie podskórne w 1/2 uda"
                    value={selectedFinding.note ?? ''}
                    onChange={(e) =>
                      updateVeinFinding(selectedSegment.id, { note: e.target.value })
                    }
                    className="w-full rounded-xl border border-indigo-200/90 bg-white px-3 py-2 text-xs text-[#111530] outline-none focus:border-[#4f46e5] focus:ring-2 focus:ring-indigo-200"
                  />
                </label>
              </div>
            ) : (
              <div className="space-y-2.5 pt-1">
                {(selectedFinding.diameterMm || selectedFinding.refluxSec) && (
                  <div className="flex flex-wrap gap-2">
                    {selectedFinding.diameterMm && (
                      <span className="rounded-xl border border-indigo-100 bg-indigo-50/80 px-3 py-1.5 text-xs font-bold text-[#1e1b4b]">
                        Średnica: {selectedFinding.diameterMm} mm
                      </span>
                    )}
                    {selectedFinding.refluxSec && (
                      <span className="rounded-xl border border-indigo-100 bg-indigo-50/80 px-3 py-1.5 text-xs font-bold text-[#1e1b4b]">
                        Czas refluksu: {selectedFinding.refluxSec} s
                      </span>
                    )}
                  </div>
                )}
                {selectedFinding.note && (
                  <p className="rounded-xl border border-indigo-100 bg-white px-3.5 py-2 text-xs font-medium text-[#1f2547]">
                    <strong>Komentarz lekarza:</strong> {selectedFinding.note}
                  </p>
                )}
              </div>
            )}

            {/* Zrozumiałe wyjaśnienie dla pacjenta */}
            <div
              className={`rounded-2xl border p-3.5 text-xs leading-relaxed space-y-1.5 ${
                selectedFinding.status === 'niewydolna'
                  ? 'border-rose-200 bg-rose-50/85 text-rose-950'
                  : selectedFinding.status === 'graniczna'
                    ? 'border-amber-200 bg-amber-50/85 text-amber-950'
                    : 'border-indigo-100 bg-indigo-50/55 text-[#242a4d]'
              }`}
            >
              <p>
                <strong>Co to za naczynie / co oznacza wynik:</strong>{' '}
                {selectedFinding.status === 'niewydolna' || selectedFinding.status === 'graniczna'
                  ? selectedSegment.incompetentExplain
                  : selectedFinding.status === 'po-zabiegu'
                    ? 'Naczynie zostało skutecznie zamknięte podczas wcześniejszego zabiegu i nie powoduje już cofania krwi.'
                    : selectedSegment.patientExplain}
              </p>
              {selectedFinding.status === 'niewydolna' && (
                <p>
                  <strong>Typowe postępowanie:</strong> {selectedSegment.typicalTreatment}
                </p>
              )}
            </div>
          </div>

          {/* Karta 2: Układ żył głębokich */}
          <div className="rounded-[24px] border border-white/95 bg-white/75 p-4 sm:p-5 shadow-sm backdrop-blur-xl space-y-2.5">
            <div className="text-xs font-bold text-[#141835]">
              Układ żył głębokich — {limb === 'PKD' ? 'prawa noga (PKD)' : 'lewa noga (LKD)'}
            </div>
            <div className="grid gap-2">
              {(
                [
                  ['deepCFV', 'Żyła udowa wspólna (CFV)'],
                  ['deepFV', 'Żyła udowa (FV)'],
                  ['deepPOPV', 'Żyła podkolanowa (POPV)'],
                ] as const
              ).map(([key, label]) => {
                const val = currentLimbData[key];
                return (
                  <div
                    key={key}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white bg-white/80 px-3 py-2 text-xs"
                  >
                    <span className="font-semibold text-[#1f2547]">{label}</span>
                    {mode === 'editor' ? (
                      <select
                        value={val}
                        onChange={(e) => updateDeepVein(key, e.target.value as DeepVeinStatus)}
                        className="rounded-lg border border-indigo-200 bg-white px-2.5 py-1 text-[11px] font-bold text-[#141835] outline-none focus:border-[#4f46e5]"
                      >
                        <option value="drozna">Drożna, bez refluksu i skrzeplin</option>
                        <option value="refluks">Drożna, obecny refluks głęboki</option>
                        <option value="zakrzepica">Podejrzenie skrzepliny</option>
                      </select>
                    ) : (
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10.5px] font-bold ${DEEP_STATUS_META[val].badgeClass}`}
                      >
                        {val === 'drozna' ? (
                          <CheckCircle2 className="h-3 w-3" />
                        ) : (
                          <AlertCircle className="h-3 w-3" />
                        )}
                        {DEEP_STATUS_META[val].label}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Karta 3: Podsumowanie i udostępnianie pacjentowi */}
          <div className="rounded-[24px] border border-white/95 bg-white/82 p-5 shadow-sm backdrop-blur-xl space-y-3.5">
            <div className="text-xs font-bold text-[#141835]">
              Podsumowanie obu kończyn ({allAbnormalFindings.length === 0 ? 'bez odchyleń' : `${allAbnormalFindings.length} zaznaczone`})
            </div>

            {allAbnormalFindings.length === 0 ? (
              <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/85 px-3.5 py-2.5 text-xs font-semibold text-emerald-900">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                <span>Wszystkie ocenione pnie powierzchowne (GSV, AASV, SSV) i perforatory są wydolne.</span>
              </div>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {allAbnormalFindings.map(({ side, segment, finding }) => {
                  const meta = STATUS_META[finding.status];
                  return (
                    <button
                      key={`${side}-${segment.id}`}
                      type="button"
                      onClick={() => handleJumpToFinding(side, segment.id)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold transition hover:brightness-95 cursor-pointer ${meta.pillBg} ${meta.pillBorder} ${meta.pillText}`}
                    >
                      <span>
                        {side} · {segment.shortCode}
                      </span>
                      {finding.diameterMm && <span className="opacity-85">{finding.diameterMm} mm</span>}
                    </button>
                  );
                })}
              </div>
            )}

            {mode === 'editor' ? (
              <div className="space-y-2.5 pt-1">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <label className="space-y-1 text-[10.5px] font-bold text-[#4c537a]">
                    <span>Inicjały / kod (bez PESEL)</span>
                    <input
                      type="text"
                      placeholder="np. A.K."
                      value={report.patientLabel}
                      onChange={(e) => setReport((p) => ({ ...p, patientLabel: e.target.value }))}
                      className="w-full rounded-xl border border-indigo-200 bg-white px-3 py-1.5 text-xs text-[#111530] outline-none focus:border-[#4f46e5]"
                    />
                  </label>
                  <label className="space-y-1 text-[10.5px] font-bold text-[#4c537a]">
                    <span>Data badania</span>
                    <input
                      type="date"
                      value={report.examDate}
                      onChange={(e) => setReport((p) => ({ ...p, examDate: e.target.value }))}
                      className="w-full rounded-xl border border-indigo-200 bg-white px-3 py-1.5 text-xs text-[#111530] outline-none focus:border-[#4f46e5]"
                    />
                  </label>
                  <label className="space-y-1 text-[10.5px] font-bold text-[#4c537a]">
                    <span>Lekarz wykonujący</span>
                    <input
                      type="text"
                      value={report.doctorName}
                      onChange={(e) => setReport((p) => ({ ...p, doctorName: e.target.value }))}
                      className="w-full rounded-xl border border-indigo-200 bg-white px-3 py-1.5 text-xs text-[#111530] outline-none focus:border-[#4f46e5]"
                    />
                  </label>
                </div>
                <label className="block space-y-1 text-[10.5px] font-bold text-[#4c537a]">
                  <span>Wnioski i zalecenia dla pacjenta</span>
                  <textarea
                    rows={3}
                    placeholder="Krótkie podsumowanie badania i proponowany kolejny krok (np. kwalifikacja do EVLT, skleroterapia, pończocha CCL 2)..."
                    value={report.summaryNote}
                    onChange={(e) => setReport((p) => ({ ...p, summaryNote: e.target.value }))}
                    className="w-full rounded-xl border border-indigo-200 bg-white px-3 py-2 text-xs leading-relaxed text-[#111530] outline-none focus:border-[#4f46e5]"
                  />
                </label>
              </div>
            ) : (
              report.summaryNote.trim() && (
                <div className="rounded-2xl border border-indigo-200/80 bg-white p-3.5 text-xs leading-relaxed text-[#1f2547] space-y-1">
                  <div className="font-bold text-[#312e81]">
                    Wnioski i zalecenia ({report.doctorName || 'lek. Jan Bujok'}
                    {report.examDate ? ` · ${report.examDate}` : ''})
                  </div>
                  <p>{report.summaryNote}</p>
                </div>
              )
            )}

            {/* Przyciski eksportu / udostępniania */}
            <div className="flex flex-wrap items-center gap-2 pt-1 print:hidden">
              <button
                type="button"
                onClick={handleCopyShareLink}
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#5b21b6] via-[#4f46e5] to-[#2563eb] px-4 py-2.5 text-xs font-bold text-white shadow-[0_10px_24px_-6px_rgba(79,70,229,0.6),inset_0_1.5px_2px_rgba(255,255,255,0.6)] transition hover:brightness-110 cursor-pointer"
              >
                {copiedLink ? <Check className="h-3.5 w-3.5" /> : <Share2 className="h-3.5 w-3.5" />}
                <span>{copiedLink ? 'Skopiowano link dla pacjenta!' : 'Kopiuj link dla pacjenta'}</span>
              </button>
              <button
                type="button"
                onClick={handleCopyTextSummary}
                className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-white px-4 py-2.5 text-xs font-bold text-[#1e1b4b] shadow-sm hover:bg-indigo-50 transition cursor-pointer"
              >
                {copiedText ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedText ? 'Skopiowano opis!' : 'Kopiuj opis tekstowy'}</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-full border border-white bg-white/85 px-3.5 py-2.5 text-xs font-bold text-[#3c4369] shadow-sm hover:bg-white transition cursor-pointer"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Drukuj</span>
              </button>
            </div>

            <p className="text-[10px] leading-relaxed text-[#5c638a]">
              <strong>Prywatność i charakter wizualizacji:</strong> model jest narzędziem edukacyjno-poglądowym ułatwiającym zrozumienie wyniku USG Doppler. Link dla pacjenta zapisuje zaznaczenia wyłącznie we fragmencie adresu (<code>#r=...</code>) — nie przesyła danych medycznych na serwer.
            </p>
          </div>

          {mode === 'patient' && (
            <div className="flex flex-wrap items-center gap-2.5 print:hidden">
              <Link
                href="/rezerwacja/flebologia"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#5b21b6] via-[#4f46e5] to-[#2563eb] px-5 py-2.5 text-xs font-bold text-white shadow-md hover:brightness-110 transition"
              >
                <span>Umów konsultację lub kwalifikację</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/flebologia#pomiar-ponczochy"
                className="inline-flex items-center gap-2 rounded-full border border-white/95 bg-white/85 px-4 py-2.5 text-xs font-bold text-[#1e1b4b] shadow-sm hover:bg-white transition"
              >
                <span>Dobierz pończochę uciskową</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#4f46e5]" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
