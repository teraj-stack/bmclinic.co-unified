'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  FileText,
  Phone,
  Printer,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  X,
} from 'lucide-react';
import BujokMonogramLogo from '@/components/brand/BujokMonogramLogo';
import InteractiveLimbMap from '@/components/anatomy/InteractiveLimbMap';
import {
  buildVisitSummary,
  CLINICAL_APPROVAL_STATUS,
  CLINICAL_RULES_VERSION,
  CONCERN_DEFINITIONS,
  evaluateFlebologiaSafety,
  getQuestionsForConcerns,
  LIMB_SIDE_LABELS,
  LIMB_ZONE_LABELS,
  type AnswersMap,
  type ConcernId,
  type SymptomLocation,
} from '@/config/clinical/flebologiaRules';
import {
  CONSENT_DOCUMENTS,
  DIAGNOSTICS_LEVELS,
  EDUCATION_CARDS,
  FLEBO_MEDICAL_METADATA,
  FLEBOLOGIA_PROCEDURES,
  PATIENT_LANGUAGE_DICTIONARY,
  RECOVERY_TIMELINE_STEPS,
} from '@/content/flebologia/flebologiaContent';

interface Props {
  initialConcern?: ConcernId;
  autoOpenFlow?: boolean;
  embedded?: boolean;
}

function MechanismSchematic({ kind }: { kind: 'valves' | 'pump' | 'edema' | 'micro' }) {
  return (
    <div className="flex h-28 w-full items-center justify-center rounded-xl border border-[#d8dcf4] bg-gradient-to-br from-[#f8f9ff] to-[#ebefff] p-3">
      <svg viewBox="0 0 280 90" className="h-full w-full" aria-hidden="true">
        {kind === 'valves' && (
          <g fill="none" stroke="#2d3069" strokeWidth="2.2" strokeLinecap="round">
            <line x1="56" y1="12" x2="56" y2="78" />
            <line x1="96" y1="12" x2="96" y2="78" />
            <path d="M56 50 L74 34 M96 50 L78 34" stroke="#1e7e5c" strokeWidth="2.6" />
            <path d="M76 68 L76 22 M70 28 L76 20 L82 28" stroke="#1e7e5c" />
            <text x="76" y="86" textAnchor="middle" fontSize="9" fill="#2d3069" stroke="none">
              Sprawna zastawka
            </text>

            <line x1="176" y1="12" x2="176" y2="78" />
            <line x1="224" y1="12" x2="224" y2="78" />
            <path d="M176 46 L190 54 M224 46 L210 54" stroke="#b91c1c" strokeWidth="2.6" />
            <path d="M200 24 L200 68 M194 60 L200 70 L206 60" stroke="#b91c1c" />
            <text x="200" y="86" textAnchor="middle" fontSize="9" fill="#7f1d1d" stroke="none">
              Refluks (cofanie krwi)
            </text>
          </g>
        )}
        {kind === 'pump' && (
          <g fill="none" stroke="#2d3069" strokeWidth="2" strokeLinecap="round">
            <path d="M90 16 C72 36, 72 56, 90 76" />
            <path d="M190 16 C208 36, 208 56, 190 76" />
            <line x1="130" y1="14" x2="130" y2="76" strokeWidth="2.5" />
            <line x1="150" y1="14" x2="150" y2="76" strokeWidth="2.5" />
            <path d="M98 46 L122 46 M116 41 L123 46 L116 51" stroke="#4338ca" />
            <path d="M182 46 L158 46 M164 41 L157 46 L164 51" stroke="#4338ca" />
            <path d="M140 68 L140 20 M135 26 L140 18 L145 26" stroke="#1e7e5c" strokeWidth="2.4" />
          </g>
        )}
        {kind === 'edema' && (
          <g fill="none" stroke="#2d3069" strokeWidth="2" strokeLinecap="round">
            <circle cx="70" cy="45" r="24" fill="#e0e7ff" />
            <circle cx="140" cy="45" r="24" fill="#dbeafe" />
            <circle cx="210" cy="45" r="24" fill="#f3e8ff" />
            <text x="70" y="48" textAnchor="middle" fontSize="9" fontWeight="700" fill="#19183e" stroke="none">
              Żylny
            </text>
            <text x="140" y="48" textAnchor="middle" fontSize="9" fontWeight="700" fill="#19183e" stroke="none">
              Chłonny
            </text>
            <text x="210" y="48" textAnchor="middle" fontSize="9" fontWeight="700" fill="#19183e" stroke="none">
              Ogólny/Staw
            </text>
          </g>
        )}
        {kind === 'micro' && (
          <g fill="none" strokeLinecap="round">
            <path d="M36 68 Q140 58 244 68" stroke="#2d3069" strokeWidth="3.2" />
            <path d="M140 63 L140 36" stroke="#4338ca" strokeWidth="2.2" />
            <path d="M140 36 L108 18 M140 36 L132 14 M140 36 L156 15 M140 36 L176 22" stroke="#9333ea" strokeWidth="1.4" />
          </g>
        )}
      </svg>
    </div>
  );
}

export default function FlebologiaPlatformClient({
  initialConcern,
  autoOpenFlow = false,
  embedded = false,
}: Props) {
  const [staticMode, setStaticMode] = useState<boolean>(false);
  const [selectedConcerns, setSelectedConcerns] = useState<ConcernId[]>(
    initialConcern ? [initialConcern] : ['pajaczki']
  );
  const [flowOpen, setFlowOpen] = useState<boolean>(autoOpenFlow);
  // stepIndex: 0 = mapa kończyn F02, 1..questions.length = pytania F01, questions.length + 1 = raport F07
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [location, setLocation] = useState<SymptomLocation>({
    side: 'nie_wiem',
    view: 'przod',
    zones: [],
  });
  const [answers, setAnswers] = useState<AnswersMap>({});
  const [patientQuestionsNote, setPatientQuestionsNote] = useState<string>('');
  const [dismissedEmergencyOverlay, setDismissedEmergencyOverlay] = useState<boolean>(false);
  const [openEduIds, setOpenEduIds] = useState<Record<string, boolean>>({});
  const [openProcIds, setOpenProcIds] = useState<Record<string, boolean>>({
    'proc-usg-konsultacja': true,
  });

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setStaticMode(true);
    }
  }, []);

  const questions = useMemo(
    () => getQuestionsForConcerns(selectedConcerns),
    [selectedConcerns]
  );

  const totalSteps = questions.length + 2; // 0: mapa, 1..N: pytania, N+1: raport

  const safetyResult = useMemo(
    () => evaluateFlebologiaSafety(answers, selectedConcerns),
    [answers, selectedConcerns]
  );

  const isAlarmTriggered =
    safetyResult.level === 'EMERGENCY_112' || safetyResult.level === 'URGENT_SAME_DAY';

  const summary = useMemo(
    () =>
      buildVisitSummary({
        selectedConcerns,
        location,
        answers,
        patientQuestionsNote,
      }),
    [selectedConcerns, location, answers, patientQuestionsNote]
  );

  function toggleConcern(id: ConcernId) {
    setSelectedConcerns((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((c) => c !== id) : prev;
      }
      return [...prev, id];
    });
  }

  function startFlowWithConcern(id: ConcernId, exclusive = false) {
    setSelectedConcerns((prev) => {
      if (exclusive) return [id];
      return prev.includes(id) ? prev : [...prev, id];
    });
    setStepIndex(0);
    setDismissedEmergencyOverlay(false);
    setFlowOpen(true);
  }

  function handleSelectOption(questionId: string, optionId: string, multiSelect?: boolean) {
    setDismissedEmergencyOverlay(false);
    setAnswers((prev) => {
      if (!multiSelect) {
        return { ...prev, [questionId]: [optionId] };
      }
      const current = prev[questionId] || [];
      // Jeśli pacjent wybiera neutralne „brak” lub „nie wiem”, wyczyść sprzeczne zaznaczenia
      if (
        optionId === 'brak_alarmowych' ||
        optionId === 'brak_czynnikow' ||
        optionId === 'nie_wiem' ||
        optionId === 'nie_dotyczy'
      ) {
        return { ...prev, [questionId]: [optionId] };
      }
      const cleaned = current.filter(
        (x) =>
          x !== 'brak_alarmowych' &&
          x !== 'brak_czynnikow' &&
          x !== 'nie_wiem' &&
          x !== 'nie_dotyczy'
      );
      const next = cleaned.includes(optionId)
        ? cleaned.filter((x) => x !== optionId)
        : [...cleaned, optionId];
      return { ...prev, [questionId]: next };
    });
  }

  function resetAllAnswers() {
    setAnswers({});
    setLocation({ side: 'nie_wiem', view: 'przod', zones: [] });
    setPatientQuestionsNote('');
    setStepIndex(0);
    setDismissedEmergencyOverlay(false);
  }

  function downloadLocalSummaryTxt() {
    const lines: string[] = [
      'BM CLINIC — FLEBOLOGIA | PODSUMOWANIE WYWIADU PRZED WIZYTĄ (F07)',
      `Data wygenerowania lokalnie: ${new Date(summary.generatedAt).toLocaleString('pl-PL')}`,
      `Wersja reguł: ${summary.rulesVersion} (${summary.approvalStatus})`,
      '------------------------------------------------------------------------',
      'WAŻNE ZASTRZEŻENIE:',
      summary.nonDiagnosticDisclaimer,
      '------------------------------------------------------------------------',
      '',
      '1. ZGŁOSZONE DOLEGLIWOŚCI I OBSZARY KONSULTACJI:',
      summary.selectedConcerns.map((c) => ` - ${c.label}`).join('\n') || ' - Brak wyboru',
      '',
      '2. WSKAZANA LOKALIZACJA NA KOŃCZYNACH (F02):',
      ` - Strona: ${LIMB_SIDE_LABELS[summary.location.side]}`,
      ` - Obszary: ${
        summary.location.zones.length > 0
          ? summary.location.zones.map((z) => LIMB_ZONE_LABELS[z]).join(', ')
          : 'Nie wskazano / do oceny w gabinecie'
      }`,
      '',
      '3. DANE ZGŁOSZONE PRZEZ PACJENTA W KONFIGURATORZE (F01):',
      ...(summary.reportedFacts.length > 0
        ? summary.reportedFacts.map(
            (f) => ` * ${f.question}\n   Odpowiedź: ${f.answerLabels.join('; ')}`
          )
        : [' * Brak udzielonych odpowiedzi szczegółowych.']),
      '',
      '4. KOMUNIKAT PILNOŚCI (F04 — ODDZIELONY OD INTERPRETACJI DIAGNOSTYCZNEJ):',
      ` - Poziom: ${summary.safetyEvaluation.headline}`,
      ` - Zalecenie: ${summary.safetyEvaluation.actionInstruction}`,
      '',
      '5. PYTANIA WŁASNE PACJENTA DO LEKARZA:',
      summary.patientQuestionsNote || ' (Brak wpisanych pytań dodatkowych)',
      '',
      'Kontakt kliniki (sprawy planowe): BM Clinic, ul. Targowa 44, Warszawa · tel. +48 510 432 361',
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'bm-clinic-flebologia-podsumowanie-wywiadu.txt';
    a.click();
    URL.revokeObjectURL(url);
  }

  function downloadConsentTemplate(title: string, scope: string) {
    const text = [
      `BM CLINIC · WZÓR INFORMACJI I ŚWIADOMEJ ZGODY PACJENTA`,
      title.toUpperCase(),
      `Status dokumentu: PROJEKT WDROŻENIOWY — WYMAGA ZATWIERDZENIA PRAWNO-LEKARSKIEGO PRZED UŻYCIEM KLINICZNYM`,
      `----------------------------------------------------------------------`,
      `Zakres informacji przedzabiegowej: ${scope}`,
      ``,
      `WAŻNE: „Jeśli masz jakiekolwiek wątpliwości dotyczące celowości zabiegu, alternatyw zachowawczych lub możliwego ryzyka — wyjaśnij je z lekarzem przed podpisaniem zgody i przed zabiegiem.”`,
      ``,
      `Imię i nazwisko pacjenta: ..................................................`,
      `Pytania zgłoszone podczas rozmowy z lekarzem: ..............................`,
      `............................................................................`,
      ``,
      `Data i czytelny podpis pacjenta: ...........................................`,
      `Data, pieczęć i podpis lekarza kwalifikującego: ............................`,
      ``,
      `Informacja o ochronie danych osobowych (RODO): Administratorem danych medycznych w procesie leczenia jest BM Clinic (ul. Targowa 44, Warszawa).`,
    ].join('\n');
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const leftConcerns = CONCERN_DEFINITIONS.filter((c) => c.positionSide === 'left');
  const rightConcerns = CONCERN_DEFINITIONS.filter((c) => c.positionSide === 'right');
  const currentQuestion =
    stepIndex >= 1 && stepIndex <= questions.length ? questions[stepIndex - 1] : null;

  return (
    <div
      data-category="zylaki-naczynka"
      data-static-motion={staticMode ? 'true' : 'false'}
      className={`relative z-[2] ${embedded ? 'py-2' : 'min-h-screen px-4 py-6 sm:px-6 lg:px-8'} text-[#19183e] ${
        staticMode ? '[&_*]:!transition-none [&_*]:!animate-none' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl space-y-10">
        {/* Baner statusu klinicznego zgodny z Sekcją 12 i 13 Master Briefu */}
        <div
          role="region"
          aria-label="Informacja o statusie wersji roboczej i prywatności"
          className="rounded-2xl border border-[#b9c0ea] bg-white/95 px-4 py-3 text-xs leading-relaxed text-[#232145] shadow-sm flex flex-wrap items-center justify-between gap-3"
        >
          <div>
            <strong>BM Clinic · Flebologia (Prototyp v1.0 — podgląd lokalny):</strong> przewodnik pomaga uporządkować objawy przed wizytą, ale{' '}
            <strong>nie stawia diagnozy i nie kwalifikuje samodzielnie do zabiegu</strong>. Brak pikseli reklamowych w konfiguratorze i raporcie.{' '}
            <span className="inline-block rounded-md bg-amber-100 px-2 py-0.5 font-semibold text-amber-950">
              [{CLINICAL_APPROVAL_STATUS}]
            </span>
          </div>
          <button
            type="button"
            data-motion-toggle="true"
            onClick={() => setStaticMode((s) => !s)}
            aria-pressed={staticMode}
            className="min-h-[40px] shrink-0 rounded-xl border border-[#2d3069]/35 bg-[#f4f5ff] px-3.5 py-1.5 text-xs font-semibold text-[#19183e] hover:bg-[#e7e9ff] cursor-pointer"
          >
            {staticMode ? '✓ Tryb statyczny (bez animacji)' : 'Włącz tryb statyczny'}
          </button>
        </div>

        {/* Nawigacja górna Quiet Luxury */}
        <header className="flebo-glass-card rounded-[26px] px-5 py-4 flex flex-wrap items-center justify-between gap-4">
          {!embedded ? (
            <div className="flex items-center gap-3.5">
              <Link
                href="/"
                className="flebo-pill-btn !min-h-[46px] !px-4 !text-xs whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>BM Clinic</span>
              </Link>
              <BujokMonogramLogo variant="light" size="sm" />
            </div>
          ) : (
            <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#2d3069]">
              Przewodnik Kliniczny i Wywiad Flebologiczny (v1.0)
            </div>
          )}

          <nav
            aria-label="Sekcje platformy flebologicznej"
            className="hidden lg:flex items-center gap-5 text-xs font-semibold text-[#232145]"
          >
            <a href="#wywiad-flebologiczny" className="hover:underline">
              W czym możemy pomóc?
            </a>
            <a href="#edukacja-roznicowanie" className="hover:underline">
              Mechanizmy i różnicowanie
            </a>
            <a href="#diagnostyka-usg" className="hover:underline">
              Diagnostyka USG
            </a>
            <a href="#katalog-procedur" className="hover:underline">
              Procedury i ryzyka
            </a>
            <a href="#cennik-zgody" className="hover:underline">
              Cennik i zgody
            </a>
          </nav>

          <div className="flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => startFlowWithConcern('zakrzepica', true)}
              className="inline-flex min-h-[46px] items-center gap-1.5 rounded-xl border-2 border-rose-700 bg-rose-50 px-3.5 py-2 text-xs font-bold text-rose-950 hover:bg-rose-100 cursor-pointer"
            >
              <AlertTriangle className="h-4 w-4 shrink-0 text-rose-700" />
              <span>Obawa przed zakrzepicą?</span>
            </button>
            {!safetyResult.suppressSalesCta && (
              <Link
                href="/rezerwacja?serviceId=srv-konsultacja-flebologiczna"
                className="flebo-pill-btn is-primary !min-h-[46px] !px-4 !text-xs"
              >
                <Calendar className="h-4 w-4" />
                <span>Umów konsultację</span>
              </Link>
            )}
          </div>
        </header>

        {/* SEKCJA 4 — INTERFEJS GŁÓWNY: „W czym mogę dziś pomóc?” (3 kafle lewo + centralny schemat kończyn + 3 kafle prawo; na mobile siatka 2x3) */}
        <section
          id="wywiad-flebologiczny"
          className="flebo-glass-shell relative overflow-hidden rounded-[32px] p-6 sm:p-10 space-y-8"
        >
          <div className="relative z-10 max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#c7cdf2] bg-white/95 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#2d3069]">
              BM Clinic · Flebologia · Przewodnik Wywiadu i Edukacji
            </span>
            {embedded ? (
              <h2 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-5xl font-semibold leading-tight text-[#19183e]">
                W czym mogę dziś pomóc?
              </h2>
            ) : (
              <h1 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-5xl font-semibold leading-tight text-[#19183e]">
                W czym mogę dziś pomóc?
              </h1>
            )}
            <p className="text-sm sm:text-base leading-relaxed text-[#32355c]">
              Nie musisz znać rozpoznania ani nazwy zabiegu. Dotknij jednego lub kilku obszarów poniżej — pomożemy uporządkować wywiad, sprawdzić sygnały pilności i spokojnie przygotować rozmowę z lekarzem.
            </p>
          </div>

          {/* Wariant przestrzenny na dużych ekranach (3 + schemat centralny + 3) oraz czytelna siatka 2x3 na małych ekranach */}
          <div className="relative z-10 grid gap-4 lg:grid-cols-12 items-center">
            {/* Lewe 3 kafle */}
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3.5 lg:col-span-4">
              {leftConcerns.map((item) => {
                const selected = selectedConcerns.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => toggleConcern(item.id)}
                    className={`min-h-[88px] rounded-2xl border p-4 text-left transition cursor-pointer flex items-center justify-between gap-3 ${
                      selected
                        ? 'border-2 border-[#2d3069] bg-white shadow-md'
                        : 'border-white/95 bg-white/80 hover:bg-white'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-3.5">
                        <span className="text-lg font-bold text-[#19183e]">{item.label}</span>
                        <span className="rounded-full bg-[#eef0ff] px-2 py-0.5 text-[10px] font-semibold text-[#2d3069]">
                          {item.segment}
                        </span>
                      </div>
                      <p className="text-xs leading-snug text-[#3d416b]">{item.questionSubtitle}</p>
                    </div>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                        selected
                          ? 'border-[#2d3069] bg-[#2d3069] text-white'
                          : 'border-[#9aa1d0] text-[#2d3069]'
                      }`}
                    >
                      {selected ? '✓' : '+'}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Centralny schemat kończyn dolnych + przycisk uruchomienia konfiguratora */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center rounded-3xl border border-white bg-white/85 p-6 text-center shadow-sm space-y-4">
              <svg
                viewBox="0 0 200 250"
                className="h-52 w-auto"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="quietLimbGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#e4e8ff" />
                    <stop offset="100%" stopColor="#d4defc" />
                  </linearGradient>
                </defs>
                {/* Delikatny medyczny kontur kończyn i głównych osi żylnych */}
                <rect x="48" y="16" width="38" height="214" rx="19" fill="url(#quietLimbGrad)" stroke="#5b629e" strokeWidth="1.6" />
                <rect x="114" y="16" width="38" height="214" rx="19" fill="url(#quietLimbGrad)" stroke="#5b629e" strokeWidth="1.6" />
                <path d="M72 24 C68 85, 70 150, 66 218" fill="none" stroke="#373a82" strokeWidth="2" strokeDasharray="4 3" />
                <path d="M128 24 C132 85, 130 150, 134 218" fill="none" stroke="#373a82" strokeWidth="2" strokeDasharray="4 3" />
              </svg>

              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#2d3069]">
                  Wybrane obszary ({selectedConcerns.length}):{' '}
                  {CONCERN_DEFINITIONS.filter((c) => selectedConcerns.includes(c.id))
                    .map((c) => c.label)
                    .join(', ')}
                </p>
                <p className="text-[11px] text-[#4b4f74]">
                  Możesz zaznaczyć jeden lub kilka problemów i zmienić je w dowolnej chwili.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setStepIndex(0);
                  setFlowOpen(true);
                }}
                className="flebo-pill-btn is-primary w-full !min-h-[54px] !text-sm !font-bold"
              >
                <span>Otwórz konfigurator wywiadu ({questions.length + 1} kroków)</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* Prawe 3 kafle */}
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3.5 lg:col-span-4">
              {rightConcerns.map((item) => {
                const selected = selectedConcerns.includes(item.id);
                const isUrgentTile = item.id === 'zakrzepica';
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => toggleConcern(item.id)}
                    className={`min-h-[88px] rounded-2xl border p-4 text-left transition cursor-pointer flex items-center justify-between gap-3 ${
                      selected
                        ? isUrgentTile
                          ? 'border-2 border-rose-700 bg-rose-50 shadow-md'
                          : 'border-2 border-[#2d3069] bg-white shadow-md'
                        : isUrgentTile
                          ? 'border-rose-300 bg-rose-50/75 hover:bg-rose-50'
                          : 'border-white/95 bg-white/80 hover:bg-white'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-3.5">
                        <span className={`text-lg font-bold ${isUrgentTile ? 'text-rose-950' : 'text-[#19183e]'}`}>
                          {item.label}
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                            isUrgentTile
                              ? 'bg-rose-200 text-rose-950'
                              : 'bg-[#eef0ff] text-[#2d3069]'
                          }`}
                        >
                          {item.segment}
                        </span>
                      </div>
                      <p className="text-xs leading-snug text-[#3d416b]">{item.questionSubtitle}</p>
                    </div>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                        selected
                          ? isUrgentTile
                            ? 'border-rose-700 bg-rose-700 text-white'
                            : 'border-[#2d3069] bg-[#2d3069] text-white'
                          : 'border-[#9aa1d0] text-[#2d3069]'
                      }`}
                    >
                      {selected ? '✓' : '+'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* PEŁNOEKRANOWY KONFIGURATOR BEZ PRZEŁADOWANIA STRONY (F01 + F02 + F04 + F07) */}
        {flowOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Konfigurator objawów flebologicznych i przygotowania do wizyty"
            className="fixed inset-0 z-[70] overflow-y-auto bg-[#141530]/65 p-3 sm:p-6 backdrop-blur-md"
          >
            <div className="mx-auto max-w-3xl rounded-[28px] border border-white bg-[#f8f9ff] p-5 sm:p-8 text-[#19183e] shadow-2xl space-y-6">
              {/* Górny pasek postępu, Wstecz, Wyczyść i Zamknij */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#dde1f7] pb-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={stepIndex === 0}
                    onClick={() => setStepIndex((s) => Math.max(0, s - 1))}
                    className="min-h-[44px] rounded-xl border border-[#c7cdf2] bg-white px-3.5 py-2 text-xs font-semibold text-[#19183e] disabled:opacity-40 cursor-pointer"
                  >
                    ← Wstecz
                  </button>
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#2d3069]">
                    Krok {stepIndex + 1} z {totalSteps}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={resetAllAnswers}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#c7cdf2] bg-white px-3 py-2 text-xs font-semibold text-[#32355c] hover:bg-[#eef0ff] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Zmień od początku</span>
                  </button>
                  <button
                    type="button"
                    aria-label="Zamknij konfigurator"
                    onClick={() => setFlowOpen(false)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#2d3069] bg-[#2d3069] px-3.5 py-2 text-xs font-bold text-white cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                    <span>Zamknij</span>
                  </button>
                </div>
              </div>

              {/* Pasek postępu */}
              <div className="h-2 w-full overflow-hidden rounded-full bg-[#e1e5fa]" aria-hidden="true">
                <div
                  className="h-full bg-[#2d3069]"
                  style={{ width: `${Math.round(((stepIndex + 1) / totalSteps) * 100)}%` }}
                />
              </div>

              {/* PRIORYTETOWY KOMUNIKAT ALARMOWY F04 — wyświetla się natychmiast po zaznaczeniu objawów ratunkowych/pilnych i CAŁKOWICIE ukrywa CTA sprzedażowe */}
              {isAlarmTriggered && !dismissedEmergencyOverlay ? (
                <div
                  role="alert"
                  className={`rounded-2xl border-2 p-6 space-y-4 ${
                    safetyResult.level === 'EMERGENCY_112'
                      ? 'border-red-700 bg-red-50 text-red-950'
                      : 'border-amber-700 bg-amber-50 text-amber-950'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <ShieldAlert className="h-7 w-7 shrink-0 mt-0.5" />
                    <div className="space-y-2">
                      <span className="inline-block rounded-md bg-white/90 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.16em]">
                        Priorytet bezpieczeństwa medycznego ({safetyResult.ruleId})
                      </span>
                      <h2 className="font-[family-name:var(--font-fraunces)] text-2xl font-semibold">
                        {safetyResult.headline}
                      </h2>
                      <p className="text-sm leading-relaxed">{safetyResult.message}</p>
                      <div className="rounded-xl border border-current/25 bg-white/90 p-4 text-sm font-bold">
                        {safetyResult.actionInstruction}
                      </div>
                      <p className="text-xs leading-relaxed opacity-90">{safetyResult.caveat}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    {safetyResult.level === 'EMERGENCY_112' && (
                      <a
                        href="tel:112"
                        className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-red-700 px-6 py-3 text-sm font-bold text-white shadow-md"
                      >
                        <Phone className="h-4 w-4" />
                        <span>Zadzwoń pod 112</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setStepIndex(1);
                        setDismissedEmergencyOverlay(true);
                      }}
                      className="min-h-[48px] rounded-xl border border-current/40 bg-white px-4 py-2.5 text-xs font-semibold cursor-pointer"
                    >
                      Pomyliłem(-am) odpowiedź — chcę zmienić zaznaczenie
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDismissedEmergencyOverlay(true);
                        setStepIndex(questions.length + 1);
                      }}
                      className="min-h-[48px] rounded-xl border border-current/40 bg-white px-4 py-2.5 text-xs font-semibold cursor-pointer"
                    >
                      Pokaż podsumowanie wywiadu do wydruku dla lekarza
                    </button>
                  </div>
                </div>
              ) : stepIndex === 0 ? (
                /* KROK 0: F02 Mapa kończyn */
                <div className="space-y-6">
                  <div className="space-y-1.5">
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#2d3069]">
                      Moduł F02 · Lokalizacja objawów
                    </span>
                    <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-semibold">
                      Wskaż stronę i okolicę na kończynie dolnej
                    </h2>
                    <p className="text-sm text-[#3d416b]">
                      Możesz kliknąć na schemacie lub wybrać przyciski tekstowe. Jeśli trudno wskazać dokładne miejsce — przejdź od razu dalej.
                    </p>
                  </div>

                  <InteractiveLimbMap value={location} onChange={setLocation} />

                  <div className="flex flex-wrap justify-between gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setStepIndex(1)}
                      className="min-h-[48px] rounded-xl border border-[#c7cdf2] bg-white px-4 py-2.5 text-xs font-semibold text-[#32355c] cursor-pointer"
                    >
                      Pomiń lokalizację / nie wiem →
                    </button>
                    <button
                      type="button"
                      onClick={() => setStepIndex(1)}
                      className="flebo-pill-btn is-primary !min-h-[50px] !px-6 !text-sm !font-bold"
                    >
                      <span>Dalej: Pytania wywiadu</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ) : currentQuestion ? (
                /* KROKI 1..N: Jedno zagadnienie na ekran (F01) */
                <div className="space-y-6">
                  <div className="space-y-2">
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#2d3069]">
                      Moduł F01 · Pytanie {stepIndex} z {questions.length}
                    </span>
                    <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-semibold leading-snug">
                      {currentQuestion.text}
                    </h2>
                    {currentQuestion.helperText && (
                      <p className="text-sm text-[#3d416b]">{currentQuestion.helperText}</p>
                    )}
                    {currentQuestion.privacyNotice && (
                      <div className="rounded-xl border border-[#b9c0ea] bg-[#eef1ff] px-4 py-2.5 text-xs text-[#19183e]">
                        {currentQuestion.privacyNotice}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col gap-3">
                    {currentQuestion.options.map((opt) => {
                      const selectedList = answers[currentQuestion.id] || [];
                      const checked = selectedList.includes(opt.id);
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          aria-pressed={checked}
                          onClick={() => {
                            handleSelectOption(
                              currentQuestion.id,
                              opt.id,
                              currentQuestion.multiSelect
                            );
                            if (!currentQuestion.multiSelect) {
                              setStepIndex((s) => s + 1);
                            }
                          }}
                          className={`flex min-h-[58px] w-full items-center justify-between gap-4 rounded-2xl border px-5 py-3.5 text-left text-sm sm:text-base font-semibold transition cursor-pointer ${
                            checked
                              ? 'border-2 border-[#2d3069] bg-[#e5e9ff] text-[#19183e] shadow-sm'
                              : opt.isNeutralEscape
                                ? 'border-dashed border-[#9aa1d0] bg-white/70 text-[#32355c] hover:bg-white'
                                : 'border-[#cfd5f2] bg-white text-[#19183e] hover:border-[#2d3069]/60'
                          }`}
                        >
                          <span>{opt.label}</span>
                          <span
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                              checked
                                ? 'border-[#2d3069] bg-[#2d3069] text-white'
                                : 'border-[#9aa1d0] text-transparent'
                            }`}
                          >
                            ✓
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <span className="text-xs text-[#4b4f74]">
                      {currentQuestion.multiSelect
                        ? 'Możesz zaznaczyć więcej niż jedną odpowiedź, a następnie kliknąć Dalej.'
                        : 'Kliknięcie odpowiedzi automatycznie przechodzi do kolejnego kroku.'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setStepIndex((s) => s + 1)}
                      className="flebo-pill-btn is-primary !min-h-[50px] !px-6 !text-sm !font-bold"
                    >
                      <span>{stepIndex === questions.length ? 'Zobacz raport przed wizytą' : 'Dalej'}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ) : (
                /* KROK KOŃCOWY: F07 Raport przed wizytą (oddzielenie danych zgłoszonych przez pacjenta od interpretacji) */
                <div className="space-y-6">
                  <div className="space-y-2">
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#2d3069]">
                      Moduł F07 · Podsumowanie do pokazania lekarzowi
                    </span>
                    <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-semibold">
                      Uporządkowany opis wywiadu (bez diagnozy i bez automatycznej kwalifikacji)
                    </h2>
                    <p className="text-xs leading-relaxed text-[#3d416b]">
                      {summary.nonDiagnosticDisclaimer}
                    </p>
                  </div>

                  {/* A. Komunikat pilności F04 */}
                  <div
                    className={`rounded-2xl border p-4 space-y-1.5 ${
                      safetyResult.suppressSalesCta
                        ? 'border-rose-600 bg-rose-50 text-rose-950'
                        : 'border-emerald-600/40 bg-emerald-50/70 text-[#19183e]'
                    }`}
                  >
                    <div className="text-xs font-bold uppercase tracking-[0.14em]">
                      Ocena sygnałów alarmowych (F04): {safetyResult.headline}
                    </div>
                    <p className="text-sm leading-relaxed">{safetyResult.actionInstruction}</p>
                    <p className="text-xs opacity-85">{safetyResult.caveat}</p>
                  </div>

                  {/* B. Wyłącznie dane zgłoszone przez pacjenta */}
                  <div className="rounded-2xl border border-[#cfd5f2] bg-white p-5 space-y-4">
                    <div className="border-b border-[#e5e8f8] pb-2 flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-[#2d3069]">
                         Część I — Dane zgłoszone przez pacjenta
                      </h3>
                      <button
                        type="button"
                        onClick={() => setStepIndex(0)}
                        className="text-xs font-semibold text-[#2d3069] underline cursor-pointer"
                      >
                        Edytuj odpowiedzi
                      </button>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2 text-xs sm:text-sm">
                      <div className="rounded-xl bg-[#f6f7ff] p-3">
                        <strong className="block text-[#2d3069]">Wybrane obszary wejścia:</strong>
                        {summary.selectedConcerns.map((c) => c.label).join(', ')}
                      </div>
                      <div className="rounded-xl bg-[#f6f7ff] p-3">
                        <strong className="block text-[#2d3069]">Wskazana lokalizacja (F02):</strong>
                        {LIMB_SIDE_LABELS[summary.location.side]} ·{' '}
                        {summary.location.zones.length > 0
                          ? summary.location.zones.map((z) => LIMB_ZONE_LABELS[z]).join(', ')
                          : 'Nie wskazano'}
                      </div>
                    </div>

                    <ul className="space-y-2.5 text-xs sm:text-sm">
                      {summary.reportedFacts.map((fact) => (
                        <li key={fact.question} className="rounded-xl border border-[#eceffd] p-3">
                          <span className="block font-semibold text-[#19183e]">{fact.question}</span>
                          <span className="mt-1 block text-[#32355c]">
                            Zgłoszono: <strong>{fact.answerLabels.join(' · ')}</strong>
                          </span>
                        </li>
                      ))}
                    </ul>

                    <label className="block space-y-1.5 pt-2">
                      <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#2d3069]">
                        Twoje pytania własne do lekarza (opcjonalnie, tylko w Twoim pliku):
                      </span>
                      <textarea
                        rows={2}
                        value={patientQuestionsNote}
                        onChange={(e) => setPatientQuestionsNote(e.target.value)}
                        placeholder="Np. Czy przy mojej pracy stojącej wskazane są podkolanówki uciskowe?"
                        className="w-full rounded-xl border border-[#c7cdf2] bg-[#fafbff] p-3 text-sm text-[#19183e] focus:border-[#2d3069] focus:outline-none"
                      />
                    </label>
                  </div>

                  {/* Akcje lokalnego zapisu oraz — TYLKO GDY BRAK ALARMU — przejście do planowej konsultacji */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <div className="flex flex-wrap gap-3.5">
                      <button
                        type="button"
                        onClick={downloadLocalSummaryTxt}
                        className="flebo-pill-btn !min-h-[48px] !px-4 !text-xs !font-bold"
                      >
                        <Download className="h-4 w-4" />
                        <span>Pobierz raport lokalnie (.txt)</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => window.print()}
                        className="flebo-pill-btn !min-h-[48px] !px-4 !text-xs"
                      >
                        <Printer className="h-4 w-4" />
                        <span>Drukuj podsumowanie</span>
                      </button>
                    </div>

                    {!safetyResult.suppressSalesCta && (
                      <Link
                        href="/rezerwacja?serviceId=srv-konsultacja-flebologiczna"
                        className="flebo-pill-btn is-primary !min-h-[50px] !px-6 !text-sm !font-bold"
                      >
                        <Calendar className="h-4 w-4" />
                        <span>Umów planową konsultację lekarską</span>
                      </Link>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* F10 — SŁOWNIK JĘZYKA PACJENTÓW (mapowanie potocznych fraz bez medykalizacji wyglądu) */}
        <section className="flebo-glass-card rounded-[28px] p-6 sm:p-9 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2d3069]">
                Moduł F10 · Język Pacjenta → Odpowiednia Ścieżka
              </span>
              <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-semibold">
                Potoczne określenia, z którymi zgłaszają się pacjenci
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#3d416b]">
              Potoczne sformułowania traktujemy wyłącznie jako wygodny punkt startu rozmowy — nigdy jako gotową diagnozę ani sugestię, że wygląd nóg wymaga zabiegu.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {PATIENT_LANGUAGE_DICTIONARY.map((entry) => (
              <div
                key={entry.colloquialPhrase}
                className="rounded-2xl border border-white bg-white/85 p-5 flex flex-col justify-between gap-4 shadow-sm"
              >
                <div className="space-y-2">
                  <span className="inline-block rounded-full bg-[#eef0ff] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#2d3069]">
                    {entry.segmentLabel}
                  </span>
                  <h3 className="font-[family-name:var(--font-fraunces)] text-lg font-semibold text-[#19183e]">
                    {entry.colloquialPhrase}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#32355c]">
                    {entry.empatheticExplanation}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#e7e9f8] pt-3">
                  <button
                    type="button"
                    onClick={() => startFlowWithConcern(entry.targetConcern, true)}
                    className="text-xs font-bold text-[#2d3069] hover:underline cursor-pointer"
                  >
                    Uruchom ścieżkę wywiadu →
                  </button>
                  <Link
                    href={entry.subpageHref}
                    className="text-xs font-semibold text-[#4b4f74] hover:text-[#19183e] underline"
                  >
                    Czytaj przewodnik
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* F03 — EDUKACJA I RÓŻNICOWANIE (schematy, brak diagnozy z pory dnia, rozwijane szczegóły i źródła) */}
        <section id="edukacja-roznicowanie" className="flebo-glass-card rounded-[28px] p-6 sm:p-9 space-y-6">
          <div className="space-y-1.5">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2d3069]">
              Moduł F03 · Edukacja Wizualna i Różnicowanie Przyczyn
            </span>
            <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-semibold">
              Jak pracują żyły i skąd mogą wynikać podobne dolegliwości
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {EDUCATION_CARDS.map((card) => {
              const expanded = Boolean(openEduIds[card.id]);
              return (
                <article
                  key={card.id}
                  className="rounded-2xl border border-white bg-white/90 p-5 space-y-4 shadow-sm"
                >
                  <MechanismSchematic kind={card.diagramType} />
                  <h3 className="font-[family-name:var(--font-fraunces)] text-xl font-semibold text-[#19183e]">
                    {card.title}
                  </h3>
                  <p className="text-sm font-medium leading-relaxed text-[#19183e]">
                    {card.oneSentenceSummary}
                  </p>

                  <div className="space-y-2 rounded-xl bg-[#f5f7ff] p-3.5 text-xs leading-relaxed text-[#2c2f54]">
                    <p>
                      <strong>Co to może oznaczać:</strong> {card.whatItMayMean}
                    </p>
                    <p>
                      <strong>Co dalej:</strong> {card.whatNext}
                    </p>
                  </div>

                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() =>
                      setOpenEduIds((prev) => ({ ...prev, [card.id]: !prev[card.id] }))
                    }
                    className="inline-flex min-h-[42px] items-center gap-1.5 text-xs font-bold text-[#2d3069] cursor-pointer"
                  >
                    <span>{expanded ? 'Zwiń szczegóły i źródło' : 'Rozwiń szczegóły i ciekawostkę praktyczną'}</span>
                    {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </button>

                  {expanded && (
                    <div className="space-y-2 border-t border-[#e5e8f8] pt-3 text-xs leading-relaxed text-[#32355c]">
                      <p>{card.expandedDetails}</p>
                      <p className="rounded-lg bg-[#eef1ff] p-2.5 font-medium text-[#19183e]">
                        {card.practicalNote}
                      </p>
                      <p className="text-[11px] text-[#555a85]">{card.sourceAndDate}</p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        {/* F05 — PRZEWODNIK PO DIAGNOSTYCE I USG DOPPLER */}
        <section id="diagnostyka-usg" className="flebo-glass-card rounded-[28px] p-6 sm:p-9 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2d3069]">
                Moduł F05 · Zakres Badania Dobierany do Wskazań
              </span>
              <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-semibold">
                Konsultacja, ocena celowana a pełne badanie USG Duplex Doppler
              </h2>
            </div>
            <Link href="/flebologia/usg-doppler" className="flebo-pill-btn !text-xs">
              <span>Pełny przewodnik po USG Doppler →</span>
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {DIAGNOSTICS_LEVELS.map((lvl) => (
              <div key={lvl.step} className="rounded-2xl border border-white bg-white/90 p-5 space-y-3">
                <span className="inline-block rounded-full bg-[#2d3069] px-3 py-0.5 font-mono text-xs font-bold text-white">
                  Poziom {lvl.step}
                </span>
                <h3 className="font-[family-name:var(--font-fraunces)] text-lg font-semibold text-[#19183e]">
                  {lvl.title}
                </h3>
                <p className="text-xs leading-relaxed text-[#32355c]">{lvl.scope}</p>
                <p className="rounded-xl bg-[#f4f6ff] p-3 text-xs font-medium text-[#19183e]">
                  {lvl.note}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* F06 — KATALOG PROCEDUR (9-punktowy szablon z ryzykami i alternatywami, bez gwarancji efektów) */}
        <section id="katalog-procedur" className="flebo-glass-card rounded-[28px] p-6 sm:p-9 space-y-6">
          <div className="space-y-1.5 max-w-3xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2d3069]">
              Moduł F06 · Przewodnik po Procedurach, Ograniczeniach i Alternatywach
            </span>
            <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-semibold">
              Możliwości postępowania — przejrzysty opis przed kwalifikacją lekarską
            </h2>
            <p className="text-xs sm:text-sm text-[#3d416b]">
              Każda karta przedstawia mechanizm, kwalifikację, korzyści i ograniczenia oraz ryzyka i alternatywy zachowawcze. Żadna procedura medyczna nie daje gwarancji określonego efektu.
            </p>
          </div>

          <div className="space-y-4">
            {FLEBOLOGIA_PROCEDURES.map((proc) => {
              const isOpen = Boolean(openProcIds[proc.id]);
              return (
                <div
                  key={proc.id}
                  className="rounded-2xl border border-white bg-white/92 p-5 sm:p-6 shadow-sm space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="space-y-1">
                      <span className="inline-block rounded-md bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-950">
                        {proc.priceVerificationTag}
                      </span>
                      <h3 className="font-[family-name:var(--font-fraunces)] text-xl sm:text-2xl font-semibold text-[#19183e]">
                        {proc.name}
                      </h3>
                      <p className="text-xs font-bold text-[#2d3069]">{proc.priceDisplay}</p>
                    </div>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenProcIds((prev) => ({ ...prev, [proc.id]: !prev[proc.id] }))
                      }
                      className="flebo-pill-btn !min-h-[44px] !text-xs"
                    >
                      <span>{isOpen ? 'Zwiń kartę procedury' : 'Rozwiń pełny szablon (9 punktów)'}</span>
                      {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    </button>
                  </div>

                  {isOpen && (
                    <div className="grid gap-3 border-t border-[#e5e8f8] pt-4 sm:grid-cols-2 text-xs leading-relaxed text-[#2c2f54]">
                      <div className="rounded-xl bg-[#f7f8ff] p-3.5">
                        <strong className="block text-[#19183e] mb-1">1. Problem kliniczny / wskazanie:</strong>
                        {proc.problem}
                      </div>
                      <div className="rounded-xl bg-[#f7f8ff] p-3.5">
                        <strong className="block text-[#19183e] mb-1">2. Mechanizm działania:</strong>
                        {proc.mechanism}
                      </div>
                      <div className="rounded-xl bg-[#f7f8ff] p-3.5">
                        <strong className="block text-[#19183e] mb-1">3. Dostępne możliwości:</strong>
                        {proc.options}
                      </div>
                      <div className="rounded-xl bg-[#f7f8ff] p-3.5">
                        <strong className="block text-[#19183e] mb-1">4. Kwalifikacja lekarska:</strong>
                        {proc.qualification}
                      </div>
                      <div className="rounded-xl bg-[#f7f8ff] p-3.5">
                        <strong className="block text-[#19183e] mb-1">5. Przebieg:</strong>
                        {proc.course}
                      </div>
                      <div className="rounded-xl bg-[#f7f8ff] p-3.5">
                        <strong className="block text-[#19183e] mb-1">6. Korzyści i ograniczenia:</strong>
                        {proc.benefitsAndLimits}
                      </div>
                      <div className="rounded-xl border border-amber-300/80 bg-amber-50/70 p-3.5 sm:col-span-2">
                        <strong className="block text-amber-950 mb-1">
                          7. Możliwe ryzyko, powikłania i alternatywy:
                        </strong>
                        <span className="text-amber-950">{proc.risksAndAlternatives}</span>
                      </div>
                      <div className="rounded-xl bg-[#f7f8ff] p-3.5 sm:col-span-2 flex flex-wrap items-center justify-between gap-3">
                        <div className="max-w-2xl">
                          <strong className="block text-[#19183e] mb-1">8. Rekonwalescencja:</strong>
                          {proc.recovery}
                        </div>
                        {!safetyResult.suppressSalesCta && (
                          <Link
                            href={`/flebologia/${proc.slug}`}
                            className="flebo-pill-btn is-primary !text-xs shrink-0"
                          >
                            <span>9. {proc.consultationCtaLabel}</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* F08 — OŚ CZASU LECZENIA I REKONWALESCENCJI */}
        <section className="flebo-glass-card rounded-[28px] p-6 sm:p-9 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2d3069]">
                Moduł F08 · Ścieżka Leczenia i Rekonwalescencji
              </span>
              <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-semibold">
                Od przygotowania przed wizytą do kontroli i powrotu do aktywności
              </h2>
            </div>
            <Link
              href="/prowadzenie-gojenia?dzial=flebologia"
              className="flebo-pill-btn !text-xs"
            >
              <span>🦵 Aplikacja Bezpieczne gojenie →</span>
            </Link>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {RECOVERY_TIMELINE_STEPS.map((item) => (
              <div
                key={item.stage}
                className="rounded-2xl border border-white bg-white/90 p-4 space-y-2"
              >
                <div className="text-xs font-bold uppercase tracking-[0.12em] text-[#2d3069]">
                  {item.stage}
                </div>
                <p className="text-xs leading-relaxed text-[#32355c]">{item.summary}</p>
              </div>
            ))}
          </div>
        </section>

        {/* F09 — WYDZIELONE BLOKI: CENNIK ROBOCZY, ZGODY PRZEDZABIEGOWE I REZERWACJA */}
        <section id="cennik-zgody" className="grid gap-6 lg:grid-cols-12">
          {/* Blok Zgód i Bezpieczeństwa Decyzji */}
          <div className="flebo-glass-card rounded-[28px] p-6 sm:p-8 space-y-5 lg:col-span-6">
            <div className="space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2d3069]">
                Moduł F09 · Wzory Świadomych Zgód do Zapoznania Przed Wizytą
              </span>
              <h2 className="font-[family-name:var(--font-fraunces)] text-2xl font-semibold">
                Jeśli masz wątpliwości — wyjaśnij je przed zabiegiem
              </h2>
            </div>

            <div className="space-y-3">
              {CONSENT_DOCUMENTS.map((doc) => (
                <div
                  key={doc.id}
                  className="rounded-2xl border border-white bg-white/90 p-4 flex flex-wrap items-center justify-between gap-3"
                >
                  <div className="space-y-1 max-w-md">
                    <div className="text-sm font-bold text-[#19183e]">{doc.title}</div>
                    <p className="text-xs text-[#3d416b]">{doc.scope}</p>
                    <span className="inline-block text-[10px] font-semibold text-amber-900">
                      [{doc.status}]
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => downloadConsentTemplate(doc.title, doc.scope)}
                    className="flebo-pill-btn !min-h-[42px] !text-xs shrink-0"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    <span>Pobierz wzór</span>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Blok Cennika i Rezerwacji Konsultacji (wygaszany przy aktywnym alarmie F04!) */}
          <div className="flebo-glass-card rounded-[28px] p-6 sm:p-8 space-y-5 lg:col-span-6 flex flex-col justify-between">
            <div className="space-y-3">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2d3069]">
                Moduł F09 · Jawny Cennik Roboczy i Konsultacja
              </span>
              <h2 className="font-[family-name:var(--font-fraunces)] text-2xl font-semibold">
                Konsultacja i badanie poprzedzają każdą decyzję o leczeniu
              </h2>
              <p className="rounded-xl border border-[#c7cdf2] bg-white/90 p-3.5 text-xs leading-relaxed text-[#19183e]">
                <strong>Ważna zasada kliniczna:</strong> opłacenie konsultacji lub dodanie usługi w cenniku nie zastępuje kwalifikacji lekarskiej. Zabieg wymagający kwalifikacji nie może zostać potwierdzony jako medycznie odpowiedni przez aplikację internetową.
              </p>

              <ul className="divide-y divide-[#dfe3f7] rounded-2xl border border-white bg-white/90 px-4 py-2 text-xs sm:text-sm">
                <li className="flex justify-between py-2.5"><span>Konsultacja flebologiczna</span><strong>400 zł</strong></li>
                <li className="flex justify-between py-2.5"><span>Konsultacja flebologiczna z USG Doppler</span><strong>450 zł</strong></li>
                <li className="flex justify-between py-2.5"><span>Laserowe leczenie żylaków (EVLT/EVLA)</span><strong>4 500 zł</strong></li>
                <li className="flex justify-between py-2.5"><span>Skleroterapia</span><strong>od 800 zł</strong></li>
                <li className="flex justify-between py-2.5"><span>Mikroflebektomia piankowa</span><strong>2 500 zł</strong></li>
                <li className="flex justify-between py-2.5"><span>Laserowe zamykanie naczynek na nogach (mały obszar)</span><strong>od 1 000 zł</strong></li>
                <li className="flex justify-between py-2.5"><span>Laserowe zamykanie naczynek na twarzy (mały obszar)</span><strong>od 500 zł</strong></li>
                <li className="flex justify-between py-2.5"><span>Kontrola po zabiegu naczyniowym</span><strong>250 zł</strong></li>
              </ul>
              <p className="text-[11px] text-[#4b4f74]">
                Aktualny cennik flebologii BM Clinic — dokładny zakres leczenia lekarz potwierdza zawsze po badaniu USG Doppler.
              </p>
            </div>

            {safetyResult.suppressSalesCta ? (
              <div className="rounded-2xl border border-rose-600 bg-rose-50 p-4 text-xs font-semibold text-rose-950">
                W konfiguratorze zaznaczono objawy pilne/alarmowe — przyciski planowej rezerwacji i koszyka zostały celowo wyłączone. Postępuj zgodnie z komunikatem pilnej pomocy powyżej.
              </div>
            ) : (
              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  href="/rezerwacja?serviceId=srv-konsultacja-flebologiczna"
                  className="flebo-pill-btn is-primary !min-h-[48px] !px-5 !text-xs !font-bold"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Umów konsultację lekarską</span>
                </Link>
                <Link href="/cennik" className="flebo-pill-btn !min-h-[48px] !px-5 !text-xs">
                  <span>Pełny cennik i koszyk BM Clinic →</span>
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* SEKCJA 6 — NAWIGACJA PO 9 DEDYKOWANYCH PODSTRONACH TEMATYCZNYCH + METRYKA MEDYCZNA */}
        <footer className="flebo-glass-card rounded-[28px] p-6 sm:p-8 space-y-6 text-xs text-[#32355c]">
          <div className="space-y-2">
            <span className="font-bold uppercase tracking-[0.18em] text-[#2d3069]">
              Przewodniki tematyczne Flebologii BM Clinic (Sekcja 6 SEO / AEO):
            </span>
            <div className="flex flex-wrap gap-3.5 pt-1">
              {[
                ['/flebologia/zylaki', 'Żylaki kończyn dolnych'],
                ['/flebologia/pajaczki', 'Pajączki naczyniowe'],
                ['/flebologia/obrzek-nog', 'Obrzęk nóg i kostek'],
                ['/flebologia/ciezkie-nogi', 'Ciężkie nogi'],
                ['/flebologia/bol-nog', 'Ból nóg i łydek'],
                ['/flebologia/zakrzepica', 'Obawa przed zakrzepicą (Pilne)'],
                ['/flebologia/usg-doppler', 'USG Duplex Doppler'],
                ['/flebologia/zabiegi', 'Przewodnik po zabiegach'],
                ['/flebologia/przygotowanie-do-wizyty', 'Przygotowanie do wizyty'],
              ].map(([href, label]) => (
                <Link
                  key={href}
                  href={href!}
                  className="rounded-xl border border-[#cfd5f2] bg-white/90 px-3 py-2 font-semibold text-[#19183e] hover:border-[#2d3069]"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>

          <div className="border-t border-[#dfe3f7] pt-4 grid gap-3 md:grid-cols-2">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#2d3069] mt-0.5" />
              <div>
                <strong>Nadzór merytoryczny (wersja do akceptacji):</strong> {FLEBO_MEDICAL_METADATA.authorName} —{' '}
                {FLEBO_MEDICAL_METADATA.authorQualifications}. Data opracowania: {FLEBO_MEDICAL_METADATA.reviewDate}.
              </div>
            </div>
            <div>
              <strong>Źródła referencyjne:</strong> {FLEBO_MEDICAL_METADATA.sources.join(' · ')}. Adres roboczy: BM Clinic, ul. Targowa 44, Warszawa · tel. +48 510 432 361.
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
