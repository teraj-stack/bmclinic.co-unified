'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import type {
  CarePhoneFollowUp,
  CareSpecialtyKey,
  HealingCheckInRecord,
  PatientJourneyRecord,
  WoundHygieneLogRecord,
  WoundPhotoEntryRecord,
} from '@/lib/healingCareStore';

const HealingOutcomesWebGL3D = dynamic(
  () => import('@/components/admin/HealingOutcomesWebGL3D'),
  {
    ssr: false,
    loading: () => (
      <div className="gsc-neon-card flex h-[420px] items-center justify-center rounded-3xl text-xs font-mono text-emerald-200/80">
        Inicjalizacja Radaru 3D „Bezpieczne gojenie” WebGL2...
      </div>
    ),
  }
);

function getSpecialtyVisualBadge(specialty: CareSpecialtyKey, distressed = false): {
  icon: string;
  label: string;
} {
  switch (specialty) {
    case 'proktologia':
      return {
        icon: '🍑',
        label: distressed ? 'Proktologia · Brzoskwinka prosi o troskę' : 'Proktologia · Brzoskwinka',
      };
    case 'chirurgia':
      return {
        icon: '🐹',
        label: distressed ? 'Chirurgia · Chomiczek prosi o kontakt' : 'Chirurgia · Chomiczek',
      };
    case 'rany-i-oparzenia':
      return {
        icon: '🩹',
        label: distressed
          ? 'Rany i oparzenia · Pilna ocena (SLA 2–3 h)'
          : 'Rany i oparzenia · Ambulatorium Ran',
      };
    case 'medycyna-estetyczna':
      return distressed
        ? { icon: '🥀', label: 'Estetyka · Lekko opuszczone kwiaty' }
        : { icon: '💐', label: 'Estetyka · Kwitnący bukiet' };
    case 'flebologia':
    default:
      return {
        icon: '🦩',
        label: distressed ? 'Flebologia · Różowy Flaming prosi o troskę' : 'Flebologia · Różowy Flaming',
      };
  }
}

interface Props {
  initialSummary: {
    totalPatients: number;
    escalatedCareLoopCount: number;
    totalCheckIns: number;
    extraPainMedsReports: number;
    avgWorryScore: number;
    callsTodayCount: number;
    awaitingMandatoryMessageCount?: number;
    exemptedPatientsCount?: number;
    engagedPatientsCount?: number;
    woundCareEventsTodayCount?: number;
    woundPhotosCount?: number;
    pendingWoundReviewsCount?: number;
  };
  initialJourneys: PatientJourneyRecord[];
  initialCheckIns: HealingCheckInRecord[];
  initialCalls: CarePhoneFollowUp[];
  initialWoundCareLogs?: WoundHygieneLogRecord[];
  initialWoundPhotos?: WoundPhotoEntryRecord[];
}

export default function AdminHealingCareClient({
  initialSummary,
  initialJourneys,
  initialCheckIns,
  initialCalls,
  initialWoundCareLogs = [],
  initialWoundPhotos = [],
}: Props) {
  const [summary, setSummary] = useState(initialSummary);
  const [journeys, setJourneys] = useState(initialJourneys);
  const [checkIns, setCheckIns] = useState(initialCheckIns);
  const [calls, setCalls] = useState(initialCalls);
  const [woundCareLogs, setWoundCareLogs] = useState(initialWoundCareLogs);
  const [woundPhotos, setWoundPhotos] = useState(initialWoundPhotos);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [noteByJourney, setNoteByJourney] = useState<Record<string, string>>({});
  const [exemptionNoteByJourney, setExemptionNoteByJourney] = useState<Record<string, string>>({});
  const [woundFeedbackById, setWoundFeedbackById] = useState<Record<string, string>>({});
  const [woundDressingById, setWoundDressingById] = useState<Record<string, string>>({});
  const [specFilter, setSpecFilter] = useState<string>('all');
  const [deferredMilenkaPwa, setDeferredMilenkaPwa] = useState<(Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> }) | null>(null);
  const [milenkaPwaOpen, setMilenkaPwaOpen] = useState(false);

  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw-safeheal.js').catch(() => {});
    }
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredMilenkaPwa(e as Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> });
    };
    window.addEventListener('beforeinstallprompt', onPrompt);
    return () => window.removeEventListener('beforeinstallprompt', onPrompt);
  }, []);

  async function handleInstallMilenkaApp() {
    if (deferredMilenkaPwa && typeof deferredMilenkaPwa.prompt === 'function') {
      try {
        await deferredMilenkaPwa.prompt();
        setDeferredMilenkaPwa(null);
        return;
      } catch {}
    }
    setMilenkaPwaOpen(true);
  }

  const filteredJourneys =
    specFilter === 'all' ? journeys : journeys.filter((j) => j.specialty === specFilter);
  const filteredCheckIns =
    specFilter === 'all' ? checkIns : checkIns.filter((c) => c.specialty === specFilter);
  const filteredWoundLogs =
    specFilter === 'all' ? woundCareLogs : woundCareLogs.filter((w) => w.specialty === specFilter);

  const applySnapshot = (snapshot: {
    summary: Props['initialSummary'];
    journeys: PatientJourneyRecord[];
    checkIns: HealingCheckInRecord[];
    phoneCalls: CarePhoneFollowUp[];
    woundCareLogs?: WoundHygieneLogRecord[];
    woundPhotos?: WoundPhotoEntryRecord[];
  }) => {
    setSummary(snapshot.summary);
    setJourneys(snapshot.journeys);
    setCheckIns(snapshot.checkIns);
    setCalls(snapshot.phoneCalls);
    if (snapshot.woundCareLogs) {
      setWoundCareLogs(snapshot.woundCareLogs);
    }
    if (snapshot.woundPhotos) {
      setWoundPhotos(snapshot.woundPhotos);
    }
  };

  const handleReviewWoundPhoto = async (entryId: string, clearEscalation = false) => {
    setBusyId(`wp-${entryId}`);
    try {
      const res = await fetch('/api/healing-care', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'review-wound-photo',
          entryId,
          doctorFeedback:
            woundFeedbackById[entryId] ||
            'Oceniono zdjęcie rany — gojenie przebiega zgodnie z planem, prosimy utrzymać obecny schemat opatrunków.',
          doctorDressingUpdate: woundDressingById[entryId] || undefined,
          clearEscalation,
        }),
      });
      const data = await res.json();
      if (data.ok && data.snapshot) {
        applySnapshot(data.snapshot);
        setWoundFeedbackById((prev) => ({ ...prev, [entryId]: '' }));
        setWoundDressingById((prev) => ({ ...prev, [entryId]: '' }));
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleLogCall = async (
    journeyId: string,
    slot: 'morning' | 'afternoon',
    closeEscalation = false
  ) => {
    setBusyId(`${journeyId}-${slot}`);
    try {
      const res = await fetch('/api/healing-care', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'log-call',
          journeyId,
          slot,
          calledBy: 'Milenka',
          reliefNote: noteByJourney[journeyId] || '',
          closeEscalation,
        }),
      });
      const data = await res.json();
      if (data.ok && data.snapshot) {
        applySnapshot(data.snapshot);
        setNoteByJourney((prev) => ({ ...prev, [journeyId]: '' }));
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleToggleContactExemption = async (journeyId: string, exempted: boolean) => {
    setBusyId(`${journeyId}-exempt`);
    try {
      const res = await fetch('/api/healing-care', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'toggle-contact-exemption',
          journeyId,
          exempted,
          note: exemptionNoteByJourney[journeyId] || '',
          updatedBy: 'Panel Admina BM Clinic',
        }),
      });
      const data = await res.json();
      if (data.ok && data.snapshot) {
        applySnapshot(data.snapshot);
        setExemptionNoteByJourney((prev) => ({ ...prev, [journeyId]: '' }));
      }
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-300">
            BAZA 2 (`bm_healing_care_db`) · Koordynacja Opieki Pozabiegowej Milenki
          </p>
          <h1 className="mt-1 text-2xl font-semibold">
            😊 Bezpieczne gojenie PRO · Kokpit Milenki (iOS &amp; Android)
          </h1>
          <p className="text-sm text-slate-300">
            Każdy dział ma własną, wyłączną ikonę wiadomości (🍑 Proktologia · 🐹 Chirurgia · 💐/🥀 Medycyna Estetyczna · 🧸 Flebologia), a o zmianie opatrunku i toalecie rany przypominają ciepłe dziecięce pluszaki (🧸 Miś i 🐹 Chomiczek).
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={handleInstallMilenkaApp}
            className="rounded-xl border border-amber-300/60 bg-gradient-to-b from-[#f3d47c] to-[#c79932] px-4 py-2.5 text-sm font-bold text-[#141008] shadow-lg hover:brightness-105 transition cursor-pointer"
          >
            📲 Zainstaluj na telefonie Milenki (iOS / Android)
          </button>
          <Link
            href="/prowadzenie-gojenia"
            className="rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-bold text-slate-950 hover:bg-emerald-400 transition"
          >
            😊 Otwórz Widok Pacjenta (/prowadzenie-gojenia) ↗
          </Link>
          <Link
            href="/admin/holo/1"
            className="rounded-xl border border-cyan-400/45 bg-cyan-500/15 px-4 py-2.5 text-sm font-semibold text-cyan-200 hover:bg-cyan-500/25 transition"
          >
            🌐 Centrum Holo ↗
          </Link>
        </div>
      </div>

      {/* Etap 2: Interaktywny Radar 3D Aplikacji „Bezpieczne gojenie” i Krzywych Gojenia */}
      <HealingOutcomesWebGL3D
        journeys={journeys}
        checkIns={checkIns}
        woundPhotos={woundPhotos}
        onSelectSpecialty={(spec) => setSpecFilter(spec)}
      />

      {milenkaPwaOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={() => setMilenkaPwaOpen(false)}
        >
          <div
            className="max-w-md w-full rounded-3xl border border-emerald-400/40 bg-[#0d151d] p-6 text-white shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/brand/icons/milenka-192.png" alt="Milenka Care" width={48} height={48} className="h-12 w-12 rounded-2xl" />
                <div>
                  <h3 className="text-lg font-bold text-emerald-200">Bezpieczne gojenie PRO · Telefon Milenki</h3>
                  <p className="text-xs text-slate-300">Instalacja na iOS oraz Android (spójna z bazą danych)</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMilenkaPwaOpen(false)}
                className="rounded-xl border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="space-y-3 text-xs sm:text-sm leading-relaxed text-slate-200">
              <div className="rounded-2xl border border-white/15 bg-white/5 p-3.5 space-y-1">
                <strong className="block text-emerald-300">🍏 iPhone / iPad (iOS — Safari):</strong>
                <p>1. Otwórz ten adres (<code>/admin/opieka-gojenie</code>) w Safari na iPhonie Pani Milenki.</p>
                <p>2. Stuknij <strong>Udostępnij ⬆️</strong> na dole ekranu i wybierz <strong>„Dodaj do ekranu początkowego” ➕</strong>.</p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/5 p-3.5 space-y-1">
                <strong className="block text-emerald-300">🤖 Telefon z Androidem (Chrome / Samsung):</strong>
                <p>1. Otwórz <code>/admin/opieka-gojenie</code> w Chrome na telefonie Pani Milenki.</p>
                <p>2. Stuknij menu <strong>⋮</strong> u góry i wybierz <strong>„Zainstaluj aplikację”</strong> (ikona <em>Milenka Care</em> pojawi się na pulpicie).</p>
              </div>
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setMilenkaPwaOpen(false)}
                className="rounded-xl bg-emerald-400 px-5 py-2 text-xs font-bold text-slate-950 cursor-pointer"
              >
                Gotowe ✓
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Szybki klucz ikon dla Milenki + przełącznik filtrów */}
      <div className="flex flex-wrap items-center gap-2">
        {[
          { id: 'all', label: 'Wszystkie 5 działów' },
          { id: 'proktologia', label: '🍑 1. Proktologia (wyłącznie Brzoskwinka)' },
          { id: 'chirurgia', label: '🐹 2. Chirurgia (wyłącznie Chomiczek)' },
          { id: 'medycyna-estetyczna', label: '💐 / 🥀 3. Medycyna Estetyczna (Bukiet kwiatów)' },
          { id: 'flebologia', label: '🦩 4. Flebologia (Różowy Flaming + Miś)' },
          { id: 'rany-i-oparzenia', label: '🩹 5. Rany i oparzenia (Zdjęcia + SLA 2–3 h)' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSpecFilter(tab.id)}
            className={`rounded-full px-4 py-2 text-xs font-bold transition cursor-pointer ${
              specFilter === tab.id
                ? 'bg-emerald-400 text-slate-950'
                : 'border border-white/15 bg-white/5 text-slate-200 hover:bg-white/10'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* KPI Bazy 2 */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
        <div className="glass-card p-3.5">
          <div className="text-[11px] text-slate-400">Pacjenci w opiece</div>
          <div className="mt-1 text-2xl font-bold">{summary.totalPatients}</div>
        </div>
        <div className="glass-card p-3.5 border border-emerald-400/35">
          <div className="text-[11px] text-emerald-300">Aktywni dziś w aplikacji</div>
          <div className="mt-1 text-2xl font-bold text-emerald-200">
            {summary.engagedPatientsCount ?? 0}
          </div>
        </div>
        <div className="glass-card p-3.5 border border-violet-400/35">
          <div className="text-[11px] text-violet-300">Oczekuje na wiadomość</div>
          <div className="mt-1 text-2xl font-bold text-violet-200">
            {summary.awaitingMandatoryMessageCount ?? 0}
          </div>
        </div>
        <div className="glass-card p-3.5 border border-sky-400/35">
          <div className="text-[11px] text-sky-300">Brak potrzeby kontaktu</div>
          <div className="mt-1 text-2xl font-bold text-sky-200">
            {summary.exemptedPatientsCount ?? 0}
          </div>
        </div>
        <div className="glass-card p-3.5 border border-amber-400/40">
          <div className="text-[11px] text-amber-300">Pętla Wzmożonej Opieki</div>
          <div className="mt-1 text-2xl font-bold text-amber-200">
            {summary.escalatedCareLoopCount}
          </div>
        </div>
        <div className="glass-card p-3.5">
          <div className="text-[11px] text-slate-400">Dodatkowe leki (&gt;5 dni)</div>
          <div className="mt-1 text-2xl font-bold text-rose-300">{summary.extraPainMedsReports}</div>
        </div>
        <div className="glass-card p-3.5">
          <div className="text-[11px] text-cyan-300">🧸/🐹 Opatrunek &amp; higiena</div>
          <div className="mt-1 text-2xl font-bold text-cyan-200">
            {summary.woundCareEventsTodayCount ?? 0}
          </div>
        </div>
        <div className="glass-card p-3.5">
          <div className="text-[11px] text-emerald-300">Telefony dziś (Milenka)</div>
          <div className="mt-1 text-2xl font-bold text-emerald-200">{summary.callsTodayCount}</div>
        </div>
      </div>

      {/* Karty pacjentów */}
      <section className="glass-card p-5 space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-amber-200">
            📞 Pętla Wzmożonej Opieki &amp; Regularny Kontakt z Milenką (2× dziennie)
          </h2>
          <p className="text-xs text-slate-300">
            Ikona przy nazwisku od razu wskazuje Milence dział zabiegowy (🍑 Proktologia, 🐹 Chirurgia, 💐/🥀 Estetyka, 🧸 Flebologia). Poniżej możesz także odnotować w dokumentacji, że pacjent nie miał potrzeby codziennego kontaktu — bez żadnego wpływu na standard i troskliwość opieki.
          </p>
        </div>

        <div className="space-y-3.5">
          {filteredJourneys.map((j) => {
            const isExempt = Boolean(j.contactExemptedByPatientChoice);
            const visual = getSpecialtyVisualBadge(j.specialty, j.inEscalatedCareLoop);
            return (
              <div
                key={j.id}
                className={`rounded-xl border p-4 space-y-3 ${
                  j.inEscalatedCareLoop
                    ? 'border-amber-400/45 bg-amber-500/[0.07]'
                    : isExempt
                      ? 'border-sky-400/35 bg-sky-500/[0.05]'
                      : 'border-white/12 bg-white/[0.03]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span
                      title={visual.label}
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/8 text-2xl"
                    >
                      {visual.icon}
                    </span>
                    <div>
                      <div className="font-semibold text-sm sm:text-base flex flex-wrap items-center gap-2">
                        <span>{j.displayName}</span>
                        <span className="text-xs font-mono text-slate-400">({j.patientCode})</span>
                        <span className="rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-medium text-slate-200">
                          {visual.label}
                        </span>
                      </div>
                      <div className="text-xs text-slate-300">
                        {j.procedureName} · Dzień {j.dayAfterOp} po zabiegu · Tel: {j.phone}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {isExempt ? (
                      <span className="rounded-full bg-sky-400/18 border border-sky-300/45 px-3 py-1 text-xs font-semibold text-sky-200">
                        📋 Brak potrzeby kontaktu (zwolniono w dokumentacji — pełna opieka)
                      </span>
                    ) : j.engagementStatus === 'AWAITING_TODAY_MESSAGE' ? (
                      <span className="rounded-full bg-violet-400/20 border border-violet-300/45 px-3 py-1 text-xs font-semibold text-violet-200">
                        ⏳ Kontakt z Milenką: czekamy dziś na wiadomość
                      </span>
                    ) : (
                      <span className="rounded-full bg-emerald-500/20 border border-emerald-400/40 px-3 py-1 text-xs font-semibold text-emerald-200">
                        ✓ Aktywnie zaangażowany/a w aplikację
                      </span>
                    )}

                    {j.inEscalatedCareLoop ? (
                      <span className="rounded-full bg-amber-400/20 border border-amber-300/50 px-3 py-1 text-xs font-bold text-amber-200">
                        ● Wzmożona Opieka Aktywna
                      </span>
                    ) : (
                      <span className="rounded-full bg-emerald-500/15 border border-emerald-400/35 px-3 py-1 text-xs font-semibold text-emerald-200">
                        Spokojny przebieg
                      </span>
                    )}
                  </div>
                </div>

                {/* Status dziennych wiadomości + pluszowego przypomnienia o opatrunku */}
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span
                    className={`rounded-lg px-2.5 py-1 border ${
                      isExempt
                        ? 'border-sky-400/30 bg-sky-500/10 text-sky-200'
                        : j.morningMessageTodayDone
                          ? 'border-emerald-400/35 bg-emerald-500/15 text-emerald-200'
                          : 'border-white/15 bg-white/5 text-slate-300'
                    }`}
                  >
                    ☀️ Wiadomość Rano:{' '}
                    {isExempt
                      ? 'zwolniono'
                      : j.morningMessageTodayDone
                        ? '✓ wysłana'
                        : 'oczekuje'}
                  </span>
                  <span
                    className={`rounded-lg px-2.5 py-1 border ${
                      isExempt
                        ? 'border-sky-400/30 bg-sky-500/10 text-sky-200'
                        : j.afternoonMessageTodayDone
                          ? 'border-emerald-400/35 bg-emerald-500/15 text-emerald-200'
                          : 'border-white/15 bg-white/5 text-slate-300'
                    }`}
                  >
                    🌙 Wiadomość Popołudnie:{' '}
                    {isExempt
                      ? 'zwolniono'
                      : j.afternoonMessageTodayDone
                        ? '✓ wysłana'
                        : 'oczekuje'}
                  </span>
                  <span
                    className={`rounded-lg px-2.5 py-1 border ${
                      j.dressingChangedToday
                        ? 'border-cyan-400/40 bg-cyan-500/15 text-cyan-200'
                        : 'border-white/15 bg-white/5 text-slate-400'
                    }`}
                  >
                    🧸 Zmiana opatrunku dziś: {j.dressingChangedToday ? '✓ potwierdzona' : 'brak wpisu'}
                  </span>
                  <span
                    className={`rounded-lg px-2.5 py-1 border ${
                      j.woundHygieneDoneToday
                        ? 'border-cyan-400/40 bg-cyan-500/15 text-cyan-200'
                        : 'border-white/15 bg-white/5 text-slate-400'
                    }`}
                  >
                    🐹 Toaleta rany dziś: {j.woundHygieneDoneToday ? '✓ potwierdzona' : 'brak wpisu'}
                  </span>
                </div>

                {j.escalationReason && (
                  <div className="text-xs text-amber-200/95">{j.escalationReason}</div>
                )}

                {isExempt && j.contactExemptionNote && (
                  <div className="rounded-lg border border-sky-400/30 bg-sky-500/10 px-3 py-2 text-xs text-sky-100">
                    <strong>Adnotacja w dokumentacji BM Clinic:</strong> {j.contactExemptionNote}
                  </div>
                )}

                {/* Wiersz 1: Telefony Milenki */}
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="text"
                    value={noteByJourney[j.id] || ''}
                    onChange={(e) =>
                      setNoteByJourney((prev) => ({ ...prev, [j.id]: e.target.value }))
                    }
                    placeholder="Notatka Milenki po rozmowie telefonicznej (np. uspokojono, omówiono zmianę opatrunku)…"
                    className="flex-1 rounded-lg border border-white/15 bg-[#0a0f16] px-3 py-2 text-xs text-white"
                  />
                  <button
                    type="button"
                    disabled={busyId === `${j.id}-morning`}
                    onClick={() => handleLogCall(j.id, 'morning', false)}
                    className={`rounded-lg px-3 py-2 text-xs font-bold transition cursor-pointer ${
                      j.morningCallTodayDone
                        ? 'bg-emerald-500/25 text-emerald-200 border border-emerald-400/40'
                        : 'bg-amber-400 text-slate-950 hover:bg-amber-300'
                    }`}
                  >
                    {j.morningCallTodayDone ? '✓ Telefon Rano wykonany' : '☀️ Odnotuj telefon Rano'}
                  </button>
                  <button
                    type="button"
                    disabled={busyId === `${j.id}-afternoon`}
                    onClick={() => handleLogCall(j.id, 'afternoon', true)}
                    className={`rounded-lg px-3 py-2 text-xs font-bold transition cursor-pointer ${
                      j.afternoonCallTodayDone
                        ? 'bg-emerald-500/25 text-emerald-200 border border-emerald-400/40'
                        : 'bg-sky-400 text-slate-950 hover:bg-sky-300'
                    }`}
                  >
                    {j.afternoonCallTodayDone
                      ? '✓ Telefon Popołudnie wykonany'
                      : '🌙 Telefon Popołudnie + Uspokojono'}
                  </button>
                </div>

                {/* Wiersz 2: Dokumentacja adminowska — adnotacja o braku potrzeby codziennego kontaktu */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 border-t border-white/10 pt-2.5">
                  {!isExempt ? (
                    <>
                      <input
                        type="text"
                        value={exemptionNoteByJourney[j.id] || ''}
                        onChange={(e) =>
                          setExemptionNoteByJourney((prev) => ({
                            ...prev,
                            [j.id]: e.target.value,
                          }))
                        }
                        placeholder="Opcjonalna adnotacja do dokumentacji (np. pacjent czuje się dobrze i nie czuje potrzeby codziennego pisania)…"
                        className="flex-1 rounded-lg border border-white/12 bg-[#0a0f16] px-3 py-1.5 text-xs text-slate-200"
                      />
                      <button
                        type="button"
                        disabled={busyId === `${j.id}-exempt`}
                        onClick={() => handleToggleContactExemption(j.id, true)}
                        className="rounded-lg border border-sky-400/45 bg-sky-500/15 px-3.5 py-1.5 text-xs font-semibold text-sky-200 hover:bg-sky-500/25 transition cursor-pointer shrink-0"
                      >
                        📋 Zaznacz w dokumentacji: pacjent nie miał potrzeby codziennego kontaktu
                      </button>
                    </>
                  ) : (
                    <div className="flex w-full flex-wrap items-center justify-between gap-2">
                      <span className="text-xs text-sky-200/90">
                        Zwolnienie odnotowane wyłącznie statystycznie (Baza 2 wie, że pacjent nie korzystał z codziennych wiadomości — standard opieki kliniki pozostaje w 100% identyczny).
                      </span>
                      <button
                        type="button"
                        disabled={busyId === `${j.id}-exempt`}
                        onClick={() => handleToggleContactExemption(j.id, false)}
                        className="rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/15 transition cursor-pointer"
                      >
                        Przywróć regularny kontakt 2× dziennie
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Ostatnie wiadomości od pacjentów z automatycznym rozpoznaniem ikony działu */}
      <section className="glass-card p-5 space-y-3">
        <h2 className="text-lg font-semibold">
          Ostatnie wiadomości do Milenki (ikona automatycznie wskazuje dział zabiegowy)
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-white/15 text-slate-300">
              <tr>
                <th className="py-2 pr-3">Ikona Działu / Pacjent</th>
                <th className="py-2 pr-3">Pora</th>
                <th className="py-2 pr-3">Ból</th>
                <th className="py-2 pr-3">Objawy budzące niepokój</th>
                <th className="py-2 pr-3">Dyskomfort</th>
                <th className="py-2 pr-3">Dodatkowy lek (&gt;5 dni)</th>
                <th className="py-2">Wiadomość od pacjenta</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {filteredCheckIns.map((c) => {
                const distressed =
                  c.triggeredLoop || c.painLevel >= 3 || c.worryLevel >= 3 || c.discomfortLevel >= 3;
                const badge = getSpecialtyVisualBadge(c.specialty, distressed);
                return (
                  <tr key={c.id}>
                    <td className="py-2.5 pr-3 font-semibold">
                      <span className="mr-1.5 text-lg">{badge.icon}</span>
                      <span>{c.patientName}</span>
                      <div className="text-[11px] font-normal text-slate-400">{badge.label}</div>
                    </td>
                    <td className="py-2.5 pr-3">
                      {c.slot === 'morning' ? '☀️ Rano' : '🌙 Popołudnie'} (Dzień {c.dayAfterOp})
                    </td>
                    <td className="py-2.5 pr-3 font-mono">{c.painLevel}/5</td>
                    <td className="py-2.5 pr-3 font-mono">{c.worryLevel}/5</td>
                    <td className="py-2.5 pr-3 font-mono">{c.discomfortLevel}/5</td>
                    <td className="py-2.5 pr-3">
                      {c.extraPainMeds ? (
                        <span className="text-amber-300 font-bold">TAK (dodatkowa)</span>
                      ) : (
                        <span className="text-emerald-300">Nie</span>
                      )}
                    </td>
                    <td className="py-2.5 text-slate-300 max-w-xs">{c.patientNote || '—'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Ambulatorium Ran i Oparzeń — codzienne zdjęcia ran + szybka korekta (SLA 2–3 h) */}
      {(specFilter === 'all' || specFilter === 'rany-i-oparzenia') && (
        <section className="glass-card p-5 space-y-4 border border-emerald-400/25">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-semibold text-emerald-200">
                🩹 Ambulatorium Ran i Oparzeń — Zdjęcia i obserwacje pacjentów ({woundPhotos.length})
              </h2>
              <p className="text-xs text-slate-400">
                Codzienna ocena ran pozabiegowych, trudno gojących się i oparzeniowych · SLA szybkiej odpowiedzi: 2–3 godziny.
              </p>
            </div>
            {(summary.pendingWoundReviewsCount ?? 0) > 0 && (
              <span className="rounded-full bg-amber-400/20 border border-amber-300/40 px-3 py-1 text-xs font-bold text-amber-200">
                Oczekuje na ocenę lekarza: {summary.pendingWoundReviewsCount}
              </span>
            )}
          </div>

          {woundPhotos.length === 0 ? (
            <p className="text-xs text-slate-400">
              Brak przesłanych zdjęć z zakładki „Rany i oparzenia” — nowe zgłoszenia pacjentów pojawią się tutaj automatycznie.
            </p>
          ) : (
            <div className="grid gap-4 lg:grid-cols-2">
              {woundPhotos.map((wp) => (
                <div
                  key={wp.id}
                  className={`rounded-2xl border p-4 space-y-3 text-xs ${
                    wp.urgentAlert && !wp.reviewedAt
                      ? 'border-rose-400/50 bg-rose-500/[0.08]'
                      : 'border-white/15 bg-white/[0.03]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {wp.photoDataUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={wp.photoDataUrl}
                        alt={`Zdjęcie rany — ${wp.patientName}`}
                        className="h-24 w-24 shrink-0 rounded-xl object-cover border border-white/20"
                      />
                    ) : (
                      <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl bg-white/10 text-3xl">
                        🩹
                      </div>
                    )}
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <strong className="text-sm text-white">{wp.patientName}</strong>
                        <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-slate-200">
                          Dzień {wp.dayNumber} · {wp.woundType}
                        </span>
                        {wp.urgentAlert && (
                          <span className="rounded-full bg-rose-500/30 px-2 py-0.5 text-[10px] font-bold text-rose-200">
                            🚨 PILNE (SLA 2–3 h)
                          </span>
                        )}
                      </div>
                      <div className="text-slate-300">
                        Wysięk: <strong className="text-white">{wp.exudate}</strong> · Rumień brzegów:{' '}
                        <strong className="text-white">{wp.redness}</strong> · Gorączka:{' '}
                        <strong className={wp.feverOrChills ? 'text-rose-300' : 'text-emerald-300'}>
                          {wp.feverOrChills ? 'TAK' : 'Nie'}
                        </strong>
                      </div>
                      <div className="text-slate-300">
                        Opatrunek: <span className="text-white">{wp.activeDressing}</span>
                      </div>
                      {wp.patientNote && (
                        <div className="text-slate-300 italic">„{wp.patientNote}”</div>
                      )}
                      <div className="text-[11px] text-slate-400">
                        Tel: {wp.phone} · {new Date(wp.createdAt).toLocaleString('pl-PL')}
                      </div>
                    </div>
                  </div>

                  {wp.doctorFeedback ? (
                    <div className="rounded-xl border border-emerald-400/35 bg-emerald-500/10 p-3 text-emerald-100 space-y-1">
                      <div className="font-bold">
                        ✓ Oceniono ({wp.reviewedBy || 'Lekarz BM Clinic'}):
                      </div>
                      <div>{wp.doctorFeedback}</div>
                      {wp.doctorDressingUpdate && (
                        <div className="text-emerald-200 font-semibold">
                          Nowy opatrunek / zalecenie: {wp.doctorDressingUpdate}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-2 border-t border-white/10 pt-2.5">
                      <input
                        type="text"
                        value={woundFeedbackById[wp.id] || ''}
                        onChange={(e) =>
                          setWoundFeedbackById((prev) => ({ ...prev, [wp.id]: e.target.value }))
                        }
                        placeholder="Odpowiedź lekarza dla pacjenta (widoczna od razu w aplikacji)..."
                        className="w-full rounded-lg border border-white/15 bg-black/30 px-3 py-2 text-xs text-white placeholder:text-slate-400"
                      />
                      <div className="flex flex-wrap gap-2">
                        <input
                          type="text"
                          value={woundDressingById[wp.id] || ''}
                          onChange={(e) =>
                            setWoundDressingById((prev) => ({ ...prev, [wp.id]: e.target.value }))
                          }
                          placeholder="Opcjonalna korekta opatrunku aktywnego / termin kontroli..."
                          className="flex-1 min-w-[200px] rounded-lg border border-white/15 bg-black/30 px-3 py-2 text-xs text-white placeholder:text-slate-400"
                        />
                        <button
                          type="button"
                          disabled={busyId === `wp-${wp.id}`}
                          onClick={() => handleReviewWoundPhoto(wp.id, wp.urgentAlert)}
                          className="rounded-lg bg-emerald-400 px-3.5 py-2 text-xs font-bold text-slate-950 hover:brightness-105 cursor-pointer"
                        >
                          {busyId === `wp-${wp.id}` ? 'Zapisywanie...' : 'Wyślij ocenę lekarza ✓'}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Potwierdzenia z modułu dziecięcego pluszaka (Miś 🧸 / Chomiczek 🐹) */}
      <section className="glass-card p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-semibold text-cyan-200">
            🧸🐹 Moduł Pluszaka (Miś / Chomiczek) — Zmiana opatrunku i toaleta rany
          </h2>
          <span className="text-xs text-slate-400">
            Dziecięce, ciepłe skojarzenia zdejmujące ciężar z okolicy zabiegowej
          </span>
        </div>
        {filteredWoundLogs.length === 0 ? (
          <p className="text-xs text-slate-400">
            Brak wpisów z modułu pluszaka dla wybranego filtra.
          </p>
        ) : (
          <div className="grid gap-2.5 sm:grid-cols-2">
            {filteredWoundLogs.slice(0, 8).map((w) => (
              <div
                key={w.id}
                className="rounded-xl border border-cyan-400/25 bg-cyan-500/[0.06] px-3.5 py-2.5 text-xs flex items-start justify-between gap-2"
              >
                <div>
                  <div className="font-semibold text-white">
                    {w.mascot === 'jadzia' ? '👩‍⚕️ Pani Jadzia →' : w.mascot === 'hamster' ? '🐹' : '🧸'} {w.patientName} ·{' '}
                    <span className="text-cyan-300">
                      {w.taskType === 'dressing_change'
                        ? '🩹 Zmiana opatrunku'
                        : '🫧 Toaleta rany'}
                    </span>
                  </div>
                  <div className="mt-0.5 text-slate-300">{w.note}</div>
                </div>
                <span className="text-[11px] font-mono text-slate-400 shrink-0">{w.dateKey}</span>
              </div>
            ))}
          </div>
        )}
      </section>

      {calls.length > 0 && (
        <section className="glass-card p-5 space-y-2.5">
          <h2 className="text-base font-semibold text-emerald-200">
            Rejestr wykonanych telefonów troski ({calls.length})
          </h2>
          <div className="space-y-2">
            {calls.slice(0, 6).map((call) => (
              <div
                key={call.id}
                className="rounded-lg border border-white/10 bg-white/[0.02] px-3.5 py-2 text-xs text-slate-300"
              >
                <strong className="text-white">{call.patientName}</strong> ({call.dateKey} ·{' '}
                {call.slot === 'morning' ? '☀️ Rano' : '🌙 Popołudnie'} · {call.calledBy}):{' '}
                {call.reliefNote}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
