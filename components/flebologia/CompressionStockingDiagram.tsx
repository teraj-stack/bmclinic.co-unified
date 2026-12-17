'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Copy, Ruler, Sparkles, Sunrise } from 'lucide-react';

type MeasureCode = 'cG' | 'cF' | 'cE' | 'cD' | 'cC' | 'cB1' | 'cB' | 'lG' | 'lD';

interface MeasurePoint {
  code: MeasureCode;
  kind: 'obwod' | 'dlugosc';
  label: string;
  heightRule: string;
  gradientPct?: string;
  requiredFor: string;
  whyItMatters: string;
  sampleCm: string;
  /** Exact vertical % position matching the 7 glowing rings in flebologia-leg-ral-3d.webp */
  topPct: number;
  /** Approximate right edge % of the glowing ring for crisp connector line */
  ringRightPct: number;
}

const MEASURE_POINTS: MeasurePoint[] = [
  {
    code: 'cG',
    kind: 'obwod',
    label: 'Górna część uda',
    heightRule: 'Ok. 3–5 cm poniżej krocza / fałdu pośladkowego (najszersza część górnego uda)',
    gradientPct: '~40% ucisku bazowego',
    requiredFor: 'Pończochy samonośne (AG) i rajstopy (AT)',
    whyItMatters:
      'Decyduje o tym, czy silikonowa taśma pończochy utrzyma się pewnie na udzie bez zsuwania i bez bolesnego wpijania się w skórę.',
    sampleCm: '52.8',
    topPct: 23,
    ringRightPct: 68,
  },
  {
    code: 'cF',
    kind: 'obwod',
    label: 'Środek uda',
    heightRule: 'Dokładnie w połowie odległości między środkiem kolana (cE) a punktem cG',
    gradientPct: '~45–50% ucisku bazowego',
    requiredFor: 'Pomiar kontrolny przy pończochach szytych na miarę',
    whyItMatters:
      'Sprawdza proporcje uda i zapobiega marszczeniu się dzianiny przy wyższych stopniach kompresji.',
    sampleCm: '46.5',
    topPct: 33,
    ringRightPct: 62,
  },
  {
    code: 'cE',
    kind: 'obwod',
    label: 'Środek kolana',
    heightRule: 'Poziomo przez środek rzepki przy wyprostowanej, rozluźnionej nodze',
    gradientPct: '~55% ucisku bazowego',
    requiredFor: 'Pończochy (AG) — kontrola komfortu w dole podkolanowym',
    whyItMatters:
      'Dobry dobór w tym punkcie chroni przed zwijaniem się materiału i uciskiem w zgięciu kolanowym.',
    sampleCm: '38.0',
    topPct: 43,
    ringRightPct: 58,
  },
  {
    code: 'cD',
    kind: 'obwod',
    label: 'Pod kolanem',
    heightRule: '2 palce (ok. 2–3 cm) poniżej zgięcia kolanowego / głowy kości strzałkowej',
    gradientPct: '~60–70% ucisku bazowego',
    requiredFor: 'Podkolanówki (AD) oraz pończochy (AG)',
    whyItMatters:
      'Wyznacza górną krawędź podkolanówki — musi leżeć poniżej zgięcia, aby nie tworzyć opaski uciskowej pod kolanem.',
    sampleCm: '34.5',
    topPct: 52,
    ringRightPct: 59,
  },
  {
    code: 'cC',
    kind: 'obwod',
    label: 'Najszersze miejsce łydki',
    heightRule: 'W punkcie największego obwodu brzuśca mięśnia łydki',
    gradientPct: '~70% ucisku bazowego',
    requiredFor: 'Podkolanówki (AD), pończochy (AG) i rajstopy (AT)',
    whyItMatters:
      'Wspomaga pracę pompy mięśniowej łydki podczas chodzenia, wypychając krew żylną w stronę serca.',
    sampleCm: '36.5',
    topPct: 61,
    ringRightPct: 62,
  },
  {
    code: 'cB1',
    kind: 'obwod',
    label: 'Przejście ścięgna Achillesa w łydkę',
    heightRule: 'Miejsce, w którym ścięgno Achillesa przechodzi w dolną część mięśnia łydki',
    gradientPct: '~80–85% ucisku bazowego',
    requiredFor: 'Wyroby medyczne klasy CCL 1 / CCL 2 i pończochy na miarę',
    whyItMatters:
      'Zapewnia płynny, stopniowany spadek ciśnienia znad kostki ku łydce bez gwałtownego „progu”.',
    sampleCm: '28.5',
    topPct: 71,
    ringRightPct: 59,
  },
  {
    code: 'cB',
    kind: 'obwod',
    label: 'Najwęższe miejsce nad kostką',
    heightRule: 'Tuż nad wyczuwalnymi kostkami (najwęższy obwód podudzia)',
    gradientPct: '100% ucisku (punkt bazowy!)',
    requiredFor: 'KAŻDY wyrób uciskowy (najważniejszy punkt standardu RAL-GZ 387)',
    whyItMatters:
      'To tutaj pończocha generuje 100% zadeklarowanego ucisku leczniczego. Błąd w punkcie cB przekreśla prawidłowy gradient.',
    sampleCm: '22.5',
    topPct: 79,
    ringRightPct: 57,
  },
  {
    code: 'lD',
    kind: 'dlugosc',
    label: 'Długość podkolanówki (lD)',
    heightRule: 'Pionowo po wewnętrznej stronie nogi: od podłogi (pięty) do punktu cD pod kolanem',
    requiredFor: 'Podkolanówki uciskowe (AD) — wersja krótka lub długa',
    whyItMatters:
      'Zbyt długa podkolanówka będzie się podwijać pod kolanem i tworzyć niebezpieczny ucisk punktowy.',
    sampleCm: '40.0',
    topPct: 52,
    ringRightPct: 59,
  },
  {
    code: 'lG',
    kind: 'dlugosc',
    label: 'Długość pończochy (lG / AG)',
    heightRule: 'Pionowo po wewnętrznej stronie nogi: od podłogi aż do punktu cG (3–5 cm pod kroczem)',
    requiredFor: 'Pończochy samonośne (AG) — wersja krótka lub długa',
    whyItMatters:
      'Zbyt krótka pończocha będzie się zsuwać z uda, a zbyt długa — marszczyć się w kolanie i powodować otarcia.',
    sampleCm: '74.0',
    topPct: 23,
    ringRightPct: 68,
  },
];

interface Props {
  variant?: 'subpage' | 'article';
}

export default function CompressionStockingDiagram({ variant = 'subpage' }: Props) {
  const [activeCode, setActiveCode] = useState<MeasureCode>('cB');
  const [viewMode, setViewMode] = useState<'pomiar' | 'gradient'>('pomiar');
  const [garmentType, setGarmentType] = useState<'AG' | 'AD'>('AG');
  const [values, setValues] = useState<Record<MeasureCode, string>>({
    cG: '',
    cF: '',
    cE: '',
    cD: '',
    cC: '',
    cB1: '',
    cB: '',
    lG: '',
    lD: '',
  });
  const [generated, setGenerated] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const activePoint =
    MEASURE_POINTS.find((p) => p.code === activeCode) ?? MEASURE_POINTS[6];

  const updateValue = (code: MeasureCode, raw: string) => {
    setValues((prev) => ({ ...prev, [code]: raw }));
    setGenerated(false);
    if (validationError) setValidationError(null);
  };

  const filledCount = MEASURE_POINTS.filter((p) => {
    const n = Number(String(values[p.code] || '').replace(',', '.').replace(/[^0-9.]/g, ''));
    return Number.isFinite(n) && n > 0;
  }).length;

  const parseCm = (raw: string | undefined): number | null => {
    if (!raw) return null;
    const n = Number(String(raw).replace(',', '.').replace(/[^0-9.]/g, ''));
    return Number.isFinite(n) && n > 0 ? n : null;
  };

  const computeStockingSize = () => {
    const cB = parseCm(values.cB);
    const cC = parseCm(values.cC);
    const cG = parseCm(values.cG);
    const lenCm = parseCm(garmentType === 'AG' ? values.lG : values.lD);
    if (!cB && !lenCm) return null;

    let girth: 'S' | 'M' | 'L' | 'XS' | 'XL' | null = null;
    let girthLabel = '';
    if (cB !== null) {
      if (cB < 19) {
        girth = 'XS';
        girthLabel = 'XS / poniżej S (< 19 cm)';
      } else if (cB <= 22) {
        girth = 'S';
        girthLabel = 'S (cB 19–22 cm)';
      } else if (cB <= 26) {
        girth = 'M';
        girthLabel = 'M (cB 22–26 cm)';
      } else if (cB <= 30) {
        girth = 'L';
        girthLabel = 'L (cB 26–30 cm)';
      } else {
        girth = 'XL';
        girthLabel = 'XL / powyżej L (> 30 cm)';
      }
    }

    let length: 'Krótka' | 'Normalna' | 'Długa' | null = null;
    if (lenCm !== null) {
      if (garmentType === 'AG') {
        if (lenCm <= 71) length = 'Krótka';
        else if (lenCm <= 80) length = 'Normalna';
        else length = 'Długa';
      } else {
        if (lenCm <= 38) length = 'Krótka';
        else if (lenCm <= 42) length = 'Normalna';
        else length = 'Długa';
      }
    }

    const maxBands: Record<'S' | 'M' | 'L', { cC: number; cG: number }> = {
      S: { cC: 36, cG: 55 },
      M: { cC: 42, cG: 63 },
      L: { cC: 48, cG: 70 },
    };
    const suggestPlus =
      (girth === 'S' || girth === 'M' || girth === 'L') &&
      ((cC !== null && cC > maxBands[girth].cC) ||
        (garmentType === 'AG' && cG !== null && cG > maxBands[girth].cG));

    const ready = Boolean(girth && length);
    const shortCode = ready ? `${girth}${suggestPlus ? '+' : ''} · ${length}` : '';

    return { girth, girthLabel, length, suggestPlus, ready, shortCode };
  };

  const sizeResult = computeStockingSize();

  const handleGenerateSize = () => {
    const cB = parseCm(values.cB);
    const lenCode = garmentType === 'AG' ? 'lG' : 'lD';
    const lenCm = parseCm(values[lenCode]);
    if (!cB && !lenCm) {
      setValidationError(
        `Wpisz najpierw co najmniej obwód nad kostką (cB) oraz długość (${lenCode}) bezpośrednio na obrazie nogi — dla najpełniejszej karty uzupełnij wszystkie 9 pól.`
      );
      setActiveCode('cB');
      setGenerated(false);
      return;
    }
    if (!cB) {
      setValidationError('Brakuje kluczowego obwodu nad kostką (cB) — wpisz go na schemacie.');
      setActiveCode('cB');
      setGenerated(false);
      return;
    }
    if (!lenCm) {
      setValidationError(
        `Brakuje długości kończyny (${lenCode}) — wpisz ją po lewej stronie schematu.`
      );
      setActiveCode(lenCode);
      setGenerated(false);
      return;
    }
    setValidationError(null);
    setGenerated(true);
  };

  const handleCopySummary = async () => {
    const lines = [
      `Karta porannych pomiarów nogi — ${garmentType === 'AG' ? 'Pończocha samonośna (AG)' : 'Podkolanówka (AD)'} (standard RAL-GZ 387 · BM Clinic):`,
      `• cB (nad kostką): ${values.cB || '___'} cm`,
      `• cB1 (ścięgno Achillesa / łydka): ${values.cB1 || '___'} cm`,
      `• cC (łydka): ${values.cC || '___'} cm`,
      `• cD (pod kolanem): ${values.cD || '___'} cm`,
      `• cE (środek kolana): ${values.cE || '___'} cm`,
      `• cF (połowa uda): ${values.cF || '___'} cm`,
      `• cG (udo 3–5 cm pod kroczem): ${values.cG || '___'} cm`,
      `• lD (długość podkolanówki): ${values.lD || '___'} cm`,
      `• lG (długość pończochy): ${values.lG || '___'} cm`,
      `• Wypełniono pól: ${filledCount}/9`,
      sizeResult?.shortCode
        ? `• Wygenerowany rozmiar (matryca 9 kombinacji): ${sizeResult.shortCode}`
        : '',
      sizeResult?.suggestPlus
        ? '• Uwaga: obwód łydki lub uda wykracza ponad standardowy zakres — rozważ wariant Plus (S+/M+/L+) lub szycie na miarę.'
        : '',
    ]
      .filter(Boolean)
      .join('\n');
    try {
      await navigator.clipboard.writeText(lines);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {}
  };

  const isArticle = variant === 'article';

  return (
    <div
      className={`relative overflow-hidden rounded-[30px] border p-5 sm:p-8 shadow-[0_24px_64px_-18px_rgba(67,56,202,0.22)] ${
        isArticle
          ? 'my-7 not-prose border-white/95 text-[#141835]'
          : 'border-white/75 text-[#141835]'
      }`}
      style={{
        background:
          'linear-gradient(135deg, #dfe9ff 0%, #e7e1ff 42%, #f4e6f8 78%, #e2eeff 100%)',
      }}
    >
      {/* Górny pasek przełączników w estetyce Liquid Glass ze wzorca */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-white/90 bg-white/65 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#4338ca] shadow-sm backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5" />
            Standard medyczny RAL-GZ 387 · Kompresjoterapia
          </div>
          <h3 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-semibold text-[#111530] leading-tight">
            Jak zmierzyć nogę i dobrać pończochę uciskową
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setViewMode('pomiar')}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition cursor-pointer ${
              viewMode === 'pomiar'
                ? 'bg-gradient-to-r from-[#5b21b6] via-[#4f46e5] to-[#2563eb] text-white shadow-[0_10px_24px_-6px_rgba(79,70,229,0.65),inset_0_1.5px_2px_rgba(255,255,255,0.65)]'
                : 'border border-white/95 bg-white/70 text-[#262b4d] shadow-sm hover:bg-white/90'
            }`}
          >
            <Ruler className="h-3.5 w-3.5" />
            <span>Pomiar obwodów i wysokości</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('gradient')}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition cursor-pointer ${
              viewMode === 'gradient'
                ? 'bg-gradient-to-r from-[#5b21b6] via-[#4f46e5] to-[#2563eb] text-white shadow-[0_10px_24px_-6px_rgba(79,70,229,0.65),inset_0_1.5px_2px_rgba(255,255,255,0.65)]'
                : 'border border-white/95 bg-white/70 text-[#262b4d] shadow-sm hover:bg-white/90'
            }`}
          >
            <span>Układ żylny i gradient ucisku</span>
          </button>
        </div>
      </div>

      {viewMode === 'gradient' ? (
        <div className="space-y-5">
          {/* Wzorcowa grafika dostarczona przez użytkownika */}
          <div className="overflow-hidden rounded-[24px] border border-white/95 bg-white/60 p-2 sm:p-3 shadow-[0_18px_40px_-14px_rgba(49,46,129,0.2)] backdrop-blur-xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/flebologia-vein-measurement-hero.webp"
              alt="Wizualizacja układu żylnego kończyny dolnej oraz stref pomiaru obwodów uda i łydki do doboru pończochy uciskowej"
              className="w-full h-auto rounded-[18px] block"
            />
          </div>

          <div className="grid gap-3.5 sm:grid-cols-3">
            {[
              {
                pct: '100% ucisku · cB (kostka)',
                title: 'Punkt startowy nad kostką',
                body: 'Największy ucisk tuż nad kostką zapobiega cofaniu się krwi i gromadzeniu obrzęku grawitacyjnego pod koniec dnia.',
              },
              {
                pct: '~70% ucisku · cC (łydka)',
                title: 'Wsparcie pompy mięśniowej',
                body: 'Stopniowo słabszy nacisk na mięśniu łydki wspomaga naturalne wypychanie krwi w górę podczas każdego kroku.',
              },
              {
                pct: '~40% ucisku · cG (udo)',
                title: 'Komfort bez efektu opaski',
                body: 'Delikatny ucisk w górnej części uda zamyka gradient fizjologiczny — krew płynie ku sercu, a pończocha się nie zsuwa.',
              },
            ].map((card) => (
              <div
                key={card.pct}
                className="rounded-2xl border border-white/95 bg-white/70 p-4 shadow-sm backdrop-blur-md space-y-1.5"
              >
                <span className="inline-block rounded-full bg-indigo-100/90 px-2.5 py-0.5 text-[11px] font-bold text-[#3730a3]">
                  {card.pct}
                </span>
                <div className="text-sm font-bold text-[#141835]">{card.title}</div>
                <p className="text-xs leading-relaxed text-[#3c4369]">{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Wyraźna zasada porannego pomiaru obwodów */}
          <div
            role="note"
            className="flex items-start gap-3 rounded-2xl border border-amber-300/90 bg-gradient-to-r from-amber-50/95 via-orange-50/90 to-amber-50/95 px-4 py-3 sm:px-5 sm:py-3.5 text-[#451a03] shadow-[0_10px_28px_-12px_rgba(217,119,6,0.32),inset_0_1px_1.5px_rgba(255,255,255,0.9)] backdrop-blur-xl"
          >
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-amber-400/50 bg-amber-400/20 text-amber-700">
              <Sunrise className="h-5 w-5" />
            </span>
            <p className="text-xs sm:text-sm leading-relaxed">
              <strong className="font-bold text-[#78350f]">Ważna zasada pomiaru:</strong>{' '}
              badanie obwodów kończyny wykonuj wyłącznie{' '}
              <strong className="font-bold">rano, tuż po przebudzeniu</strong> — zanim pojawi się
              obrzęk nogi, aby nie zafałszować wyników.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-12 items-start">
          {/* LEWA KOLUMNA: Render 3D nogi z polami wpisywania BEZPOŚREDNIO przy każdym punkcie */}
          <div className="lg:col-span-6 rounded-[26px] border border-white/95 bg-white/65 p-3.5 sm:p-5 shadow-[inset_0_1.5px_2px_#fff,0_18px_40px_-16px_rgba(49,46,129,0.22)] backdrop-blur-xl space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[#312e81]">
              <span>Wpisz wymiary bezpośrednio na nodze (cm)</span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-extrabold ${
                  filledCount === 9
                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                    : 'bg-indigo-100/90 text-[#3730a3]'
                }`}
              >
                {filledCount} / 9 pól
              </span>
            </div>

            <div className="relative mx-auto w-full max-w-[440px] overflow-hidden rounded-[22px] border border-white/95 shadow-[0_14px_34px_-12px_rgba(49,46,129,0.22)]">
              {/* Fotorealistyczny render 3D Liquid Glass (Nano Banana 3) */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/flebologia-leg-ral-3d.webp"
                alt="Trójwymiarowa szklana wizualizacja kończyny dolnej z 7 świetlistymi pierścieniami pomiarowymi standardu RAL-GZ 387"
                className="block w-full h-auto select-none"
              />

              {/* Pionowe osie długości lG i lD po lewej stronie */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute left-[24%] top-[23%] bottom-[7%] border-l-2 border-dashed transition-colors ${
                  activeCode === 'lG' || garmentType === 'AG'
                    ? 'border-[#4f46e5]/85'
                    : 'border-[#6366f1]/45'
                }`}
              />
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute left-[31%] top-[52%] bottom-[7%] border-l-2 border-dashed transition-colors ${
                  activeCode === 'lD' || garmentType === 'AD'
                    ? 'border-[#0284c7]/85'
                    : 'border-[#38bdf8]/45'
                }`}
              />

              {/* Pole inline lG (po lewej, góra) */}
              <label
                style={{ top: '34%' }}
                className={`absolute left-1.5 sm:left-2.5 -translate-y-1/2 flex items-center gap-1 rounded-full px-2 py-1 shadow-md backdrop-blur-xl border transition cursor-text ${
                  activeCode === 'lG'
                    ? 'bg-gradient-to-r from-[#5b21b6] via-[#4f46e5] to-[#2563eb] text-white border-white ring-2 ring-white/85'
                    : parseCm(values.lG)
                      ? 'bg-emerald-50/92 text-[#14532d] border-emerald-300'
                      : 'bg-white/88 text-[#1e1b4b] border-white'
                }`}
              >
                <span className="text-[10px] sm:text-[11px] font-extrabold">lG</span>
                <input
                  type="text"
                  inputMode="decimal"
                  aria-label="Długość pończochy lG w cm"
                  value={values.lG}
                  onFocus={() => setActiveCode('lG')}
                  onChange={(e) => updateValue('lG', e.target.value)}
                  placeholder="74"
                  className={`w-8 sm:w-10 rounded-full px-1 py-0.5 text-center text-[10px] sm:text-[11px] font-bold focus:outline-none ${
                    activeCode === 'lG'
                      ? 'bg-white/20 text-white placeholder:text-indigo-200'
                      : 'bg-indigo-50/80 text-[#111530] placeholder:text-slate-400'
                  }`}
                />
                <span className="hidden sm:inline text-[9px] font-semibold opacity-80">cm</span>
              </label>

              {/* Pole inline lD (po lewej, dół) */}
              <label
                style={{ top: '65%' }}
                className={`absolute left-1.5 sm:left-2.5 -translate-y-1/2 flex items-center gap-1 rounded-full px-2 py-1 shadow-md backdrop-blur-xl border transition cursor-text ${
                  activeCode === 'lD'
                    ? 'bg-gradient-to-r from-[#0369a1] to-[#0284c7] text-white border-white ring-2 ring-white/85'
                    : parseCm(values.lD)
                      ? 'bg-emerald-50/92 text-[#14532d] border-emerald-300'
                      : 'bg-white/88 text-[#0c4a6e] border-white'
                }`}
              >
                <span className="text-[10px] sm:text-[11px] font-extrabold">lD</span>
                <input
                  type="text"
                  inputMode="decimal"
                  aria-label="Długość podkolanówki lD w cm"
                  value={values.lD}
                  onFocus={() => setActiveCode('lD')}
                  onChange={(e) => updateValue('lD', e.target.value)}
                  placeholder="40"
                  className={`w-8 sm:w-10 rounded-full px-1 py-0.5 text-center text-[10px] sm:text-[11px] font-bold focus:outline-none ${
                    activeCode === 'lD'
                      ? 'bg-white/20 text-white placeholder:text-sky-100'
                      : 'bg-sky-50/80 text-[#111530] placeholder:text-slate-400'
                  }`}
                />
                <span className="hidden sm:inline text-[9px] font-semibold opacity-80">cm</span>
              </label>

              {/* 7 pól inline (kod + input cm) dopasowanych dokładnie do 7 świetlistych pierścieni po prawej */}
              {MEASURE_POINTS.filter((p) => p.kind === 'obwod').map((pt) => {
                const isSel =
                  activeCode === pt.code ||
                  (activeCode === 'lG' && pt.code === 'cG') ||
                  (activeCode === 'lD' && pt.code === 'cD');
                const isFilled = parseCm(values[pt.code]) !== null;
                return (
                  <label
                    key={pt.code}
                    style={{ top: `${pt.topPct}%` }}
                    className="absolute right-1.5 sm:right-2.5 -translate-y-1/2 flex items-center gap-1 cursor-text group"
                  >
                    <span
                      className={`h-[2px] rounded-full transition-all ${
                        isSel
                          ? 'w-4 sm:w-7 bg-gradient-to-r from-[#38bdf8] via-[#4f46e5] to-[#7c3aed]'
                          : isFilled
                            ? 'w-3 sm:w-5 bg-emerald-400'
                            : 'w-2.5 sm:w-4 bg-white/85'
                      }`}
                    />
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 sm:py-1 shadow-md backdrop-blur-xl border transition ${
                        isSel
                          ? 'bg-gradient-to-r from-[#5b21b6] via-[#4f46e5] to-[#2563eb] text-white border-white ring-2 ring-white/90 scale-[1.03]'
                          : isFilled
                            ? 'bg-emerald-50/92 text-[#14532d] border-emerald-300'
                            : 'bg-white/88 text-[#1e1b4b] border-white hover:bg-white'
                      }`}
                    >
                      <span className="min-w-[22px] sm:min-w-[26px] text-[10px] sm:text-[11px] font-extrabold tracking-tight">
                        {pt.code}
                      </span>
                      <input
                        type="text"
                        inputMode="decimal"
                        aria-label={`Obwód ${pt.code} (${pt.label}) w cm`}
                        value={values[pt.code]}
                        onFocus={() => setActiveCode(pt.code)}
                        onChange={(e) => updateValue(pt.code, e.target.value)}
                        placeholder={pt.sampleCm}
                        className={`w-9 sm:w-11 rounded-full px-1 py-0.5 text-center text-[10px] sm:text-[11px] font-bold focus:outline-none ${
                          isSel
                            ? 'bg-white/20 text-white placeholder:text-indigo-200'
                            : 'bg-indigo-50/80 text-[#111530] placeholder:text-slate-400'
                        }`}
                      />
                      <span className="hidden sm:inline text-[9px] font-semibold opacity-80">
                        cm
                      </span>
                    </span>
                  </label>
                );
              })}

              {/* Subtelna podświetlana poświata na aktywnym pierścieniu */}
              <div
                aria-hidden="true"
                style={{ top: `${activePoint.topPct}%` }}
                className="pointer-events-none absolute left-[35%] right-[34%] h-7 -translate-y-1/2 rounded-full bg-gradient-to-r from-cyan-400/20 via-indigo-500/25 to-violet-500/20 blur-md transition-all duration-300"
              />
            </div>

            {/* Pasek postępu + przycisk „Wygeneruj rozmiar” bezpośrednio pod obrazem */}
            <div className="space-y-2.5 pt-1">
              <div className="h-2 w-full overflow-hidden rounded-full bg-white/80 border border-white">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#38bdf8] via-[#4f46e5] to-[#7c3aed] transition-all duration-300"
                  style={{ width: `${Math.round((filledCount / 9) * 100)}%` }}
                />
              </div>
              <button
                type="button"
                onClick={handleGenerateSize}
                className="w-full min-h-[50px] inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#5b21b6] via-[#4f46e5] to-[#2563eb] px-6 py-3 text-sm font-extrabold text-white shadow-[0_14px_30px_-6px_rgba(79,70,229,0.68),inset_0_2px_3px_rgba(255,255,255,0.68)] transition hover:brightness-110 active:scale-[0.99] cursor-pointer"
              >
                <Sparkles className="h-4 w-4" />
                <span>Generuj rozmiar pończochy ({filledCount}/9)</span>
              </button>
              {validationError && (
                <div className="rounded-xl border border-rose-300 bg-rose-50/95 px-3 py-2 text-xs font-semibold text-rose-800">
                  {validationError}
                </div>
              )}
            </div>
          </div>

          {/* PRAWA KOLUMNA: Wybór typu wyrobu + instrukcja aktywnego punktu + wyraźny wynik i matryca 9 kombinacji */}
          <div className="lg:col-span-6 space-y-4">
            {/* Przełącznik typu wyrobu (AG / AD) */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setGarmentType('AG');
                  setGenerated(false);
                }}
                className={`rounded-full px-4 py-2 text-xs font-bold transition cursor-pointer ${
                  garmentType === 'AG'
                    ? 'bg-gradient-to-r from-[#5b21b6] via-[#4f46e5] to-[#2563eb] text-white shadow-md'
                    : 'border border-white/95 bg-white/75 text-[#262b4d] hover:bg-white'
                }`}
              >
                Pończocha samonośna (AG · lG)
              </button>
              <button
                type="button"
                onClick={() => {
                  setGarmentType('AD');
                  setGenerated(false);
                }}
                className={`rounded-full px-4 py-2 text-xs font-bold transition cursor-pointer ${
                  garmentType === 'AD'
                    ? 'bg-gradient-to-r from-[#0369a1] to-[#0284c7] text-white shadow-md'
                    : 'border border-white/95 bg-white/75 text-[#262b4d] hover:bg-white'
                }`}
              >
                Podkolanówka (AD · lD)
              </button>
            </div>

            {/* DUŻA, WYRAŹNA KARTA WYGENEROWANEGO ROZMIARU (po kliknięciu „Generuj rozmiar pończochy”) */}
            {generated && sizeResult?.ready && (
              <div className="rounded-[26px] border-2 border-white bg-gradient-to-br from-[#4c1d95] via-[#4338ca] to-[#1d4ed8] p-6 text-white shadow-[0_22px_50px_-12px_rgba(67,56,202,0.68),inset_0_2px_4px_rgba(255,255,255,0.45)] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-100 backdrop-blur-md">
                    ✓ Twój dobrany rozmiar ({garmentType === 'AG' ? 'pończocha AG' : 'podkolanówka AD'})
                  </span>
                  <span className="text-xs font-semibold text-indigo-100">
                    Pomiary: {filledCount}/9
                  </span>
                </div>
                <div className="font-[family-name:var(--font-fraunces)] text-4xl sm:text-5xl font-bold tracking-tight text-white">
                  {sizeResult.shortCode}
                </div>
                <p className="text-xs sm:text-sm text-indigo-100 leading-relaxed">
                  Na podstawie obwodu nad kostką <strong>cB = {values.cB} cm</strong> oraz długości{' '}
                  <strong>
                    {garmentType === 'AG' ? `lG = ${values.lG}` : `lD = ${values.lD}`} cm
                  </strong>
                  . {filledCount < 9 ? 'Dla pełnego doboru (w tym wariantów Plus / na miarę) warto uzupełnić pozostałe pola na nodze.' : 'Komplet wszystkich 9 pomiarów RAL-GZ 387 jest gotowy do przekazania lekarzowi lub do sklepu medycznego.'}
                </p>
                {sizeResult.suggestPlus && (
                  <div className="rounded-xl bg-amber-300/20 border border-amber-200/60 px-3.5 py-2 text-xs font-semibold text-amber-100">
                    Wskazówka: szersza łydka (cC) lub udo (cG) — wybierz wariant{' '}
                    <strong>{sizeResult.girth}+ (Plus)</strong> lub dobór szyty na miarę.
                  </div>
                )}
                <div className="pt-1 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-[#1e1b4b] shadow hover:bg-indigo-50 transition cursor-pointer"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? 'Skopiowano kartę pomiarów!' : 'Kopiuj gotową kartę 9 pomiarów'}</span>
                  </button>
                </div>
              </div>
            )}

            {/* Aktywna karta opisu wybranego punktu pomiarowego */}
            <div className="rounded-[24px] border border-white/95 bg-white/78 p-5 shadow-[0_14px_34px_-12px_rgba(49,46,129,0.16)] backdrop-blur-xl space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-8 px-3 items-center justify-center rounded-full bg-gradient-to-r from-[#4f46e5] to-[#2563eb] text-xs font-extrabold text-white">
                    {activePoint.code}
                  </span>
                  <h4 className="text-base sm:text-lg font-bold text-[#111530]">
                    {activePoint.label}
                  </h4>
                </div>
                {activePoint.gradientPct && (
                  <span className="rounded-full bg-indigo-100 px-3 py-1 text-[11px] font-bold text-[#3730a3]">
                    {activePoint.gradientPct}
                  </span>
                )}
              </div>

              <p className="text-xs sm:text-sm text-[#1f2547] leading-relaxed">
                <strong>Wysokość pomiaru:</strong> {activePoint.heightRule}.
              </p>
              <p className="text-xs sm:text-sm text-[#3c4369] leading-relaxed">
                <strong>Dlaczego to ważne:</strong> {activePoint.whyItMatters}
              </p>
              <div className="text-[11px] font-semibold text-[#4338ca] pt-1 border-t border-indigo-100">
                Wymagane dla: {activePoint.requiredFor}
              </div>
            </div>

            {/* Wizualna matryca 9 kombinacji (S/M/L × Krótka/Normalna/Długa) */}
            <div className="rounded-[24px] border border-white/95 bg-white/72 p-5 shadow-sm backdrop-blur-xl space-y-3">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs font-bold text-[#141835]">
                    Matryca doboru — 9 kombinacji (S / M / L × długość)
                  </div>
                  {!generated && (
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-1 rounded-full border border-indigo-200 bg-white px-3 py-1 text-[11px] font-bold text-[#3730a3] hover:bg-indigo-50 transition cursor-pointer"
                    >
                      {copied ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                      <span>{copied ? 'Skopiowano!' : 'Kopiuj kartę'}</span>
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-3 gap-1.5 text-center text-[11px]">
                  {(['S', 'M', 'L'] as const).map((g) =>
                    (['Krótka', 'Normalna', 'Długa'] as const).map((len) => {
                      const isMatch = sizeResult?.girth === g && sizeResult?.length === len;
                      const isRowOrCol =
                        (sizeResult?.girth === g && !sizeResult?.length) ||
                        (sizeResult?.length === len && !sizeResult?.girth);
                      return (
                        <div
                          key={`${g}-${len}`}
                          className={`rounded-xl px-2 py-2 border font-bold transition ${
                            isMatch
                              ? 'bg-gradient-to-r from-[#5b21b6] via-[#4f46e5] to-[#2563eb] text-white border-white shadow-md scale-[1.03]'
                              : isRowOrCol
                                ? 'bg-indigo-100/80 border-indigo-300 text-[#1e1b4b]'
                                : 'bg-white/75 border-white/95 text-[#3c4369]'
                          }`}
                        >
                          <div>
                            {g} · {len}
                          </div>
                          <div
                            className={`text-[10px] font-medium mt-0.5 ${
                              isMatch ? 'text-indigo-100' : 'text-[#646b94]'
                            }`}
                          >
                            {garmentType === 'AG'
                              ? len === 'Krótka'
                                ? '≤71 cm'
                                : len === 'Normalna'
                                  ? '71–80 cm'
                                  : '>80 cm'
                              : len === 'Krótka'
                                ? '≤38 cm'
                                : len === 'Normalna'
                                  ? '38–42 cm'
                                  : '>42 cm'}
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                {sizeResult?.suggestPlus && (
                  <div className="rounded-xl border border-amber-300/80 bg-amber-50/90 px-3 py-2 text-[11px] font-semibold text-amber-950">
                    Obwód łydki (cC) lub uda (cG) jest szerszy niż standardowy przedział dla wybranego cB — zalecamy wariant <strong>{sizeResult.girth}+ (Plus)</strong> lub dobór szyty na miarę.
                  </div>
                )}

                {(sizeResult?.girth === 'XS' || sizeResult?.girth === 'XL') && (
                  <div className="rounded-xl border border-indigo-200 bg-indigo-50/90 px-3 py-2 text-[11px] font-semibold text-indigo-950">
                    Obwód nad kostką ({values.cB} cm) wykracza poza podstawowe 9 kombinacji S/M/L — rekomendowany rozmiar <strong>{sizeResult.girthLabel}</strong> lub konsultacja indywidualna.
                  </div>
                )}

                <p className="text-[10.5px] leading-relaxed text-[#525a82]">
                  <strong>Uwaga kliniczna:</strong> wynik jest orientacyjny wg standardu RAL-GZ 387 (S: cB 19–22 cm · M: 22–26 cm · L: 26–30 cm). Dokładne przedziały różnią się nieznacznie w zależności od producenta (np. Sigvaris, Medi, Veera, Venoflex) — ostateczny rozmiar i klasę ucisku potwierdź w tabeli wybranego modelu lub u lekarza.
                </p>
              </div>
            </div>

            {/* Dolny pasek CTA nawiązujący do fioletowo-kobaltowych przycisków wzorca */}
            <div className="flex flex-wrap items-center gap-3">
              {!isArticle && (
                <Link
                  href="/blog/flebologia-jak-dobrac-ponczoche-uciskowa-pomiary-nogi"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#5b21b6] via-[#4f46e5] to-[#2563eb] px-6 py-3 text-xs sm:text-sm font-bold text-white shadow-[0_12px_26px_-6px_rgba(79,70,229,0.6),inset_0_1.5px_2px_rgba(255,255,255,0.65)] transition hover:brightness-110"
                >
                  <span>Przeczytaj poradnik doboru pończochy</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
              <Link
                href="/rezerwacja/flebologia"
                className="inline-flex items-center gap-2 rounded-full border border-white/95 bg-white/80 px-5 py-3 text-xs sm:text-sm font-bold text-[#1e1b4b] shadow-sm transition hover:bg-white"
              >
                <span>Konsultacja flebologiczna i dobór klasy ucisku</span>
                <ArrowRight className="h-4 w-4 text-[#4f46e5]" />
              </Link>
            </div>
          </div>
          </div>
        </div>
      )}
    </div>
  );
}
