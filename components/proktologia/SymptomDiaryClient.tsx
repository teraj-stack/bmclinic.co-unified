'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookmarkCheck,
  BookmarkPlus,
  Calendar,
  Check,
  CheckCircle2,
  ClipboardCopy,
  ClipboardList,
  Sparkles,
} from 'lucide-react';

const SYMPTOM_OPTIONS = [
  'Jasnoczerwona krew na papierze lub w toalecie',
  'Ostry ból podczas wypróżniania',
  'Piekący ból utrzymujący się po wypróżnieniu',
  'Świąd okolicy odbytu',
  'Pieczenie lub podrażnienie skóry',
  'Wyczuwalny bolesny guzek przy odbycie',
  'Wypadanie guzków przy wypróżnianiu',
  'Miękki fałd skórny utrudniający higienę',
  'Sączenie śluzu / treści ropnej lub brudzenie bielizny',
  'Przewlekłe zaparcia i konieczność parcia',
];

const DURATION_OPTIONS = [
  'Od kilku dni (nagłe pojawienie się)',
  'Od 1 do 4 tygodni',
  'Od 1 do 6 miesięcy',
  'Powyżej 6 miesięcy / objawy nawracające',
];

const TRIGGER_OPTIONS = [
  'Długie siedzenie (praca biurowa / za kierownicą)',
  'Wypróżnienie i zaparcia',
  'Ostre przyprawy, kawa lub alkohol',
  'Wysiłek fizyczny / dźwiganie',
  'Okres ciąży lub po porodzie',
];

const HISTORY_OPTIONS = [
  'Stosowałem/am maści lub czopki z apteki (bez trwałego efektu)',
  'Przyjmuję leki przeciwkrzepliwe lub rozrzedzające krew',
  'Mam wynik USG przezrektalnego lub kolonoskopii',
  'Przebyłem/am wcześniej zabieg proktologiczny lub nacięcie ropnia',
];

const RED_FLAG_OPTIONS = [
  'Obfite krwawienie ze skrzepami',
  'Gorączka z bolesnym obrzękiem okolicy odbytu',
  'Czarny, smolisty stolec lub omdlenie',
];

const STORAGE_KEY = 'bm-proktologia-symptom-diary-v1';

export default function SymptomDiaryClient() {
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [duration, setDuration] = useState<string>(DURATION_OPTIONS[1]);
  const [painLevel, setPainLevel] = useState<number>(3);
  const [triggers, setTriggers] = useState<string[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [redFlags, setRedFlags] = useState<string[]>([]);
  const [extraNote, setExtraNote] = useState('');

  const [copied, setCopied] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedOk, setSavedOk] = useState(false);
  const [saveFeedback, setSaveFeedback] = useState('');
  const [pendingSyncAfterLogin, setPendingSyncAfterLogin] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<{
          selectedSymptoms: string[];
          duration: string;
          painLevel: number;
          triggers: string[];
          history: string[];
          redFlags: string[];
          extraNote: string;
        }>;
        if (Array.isArray(parsed.selectedSymptoms)) setSelectedSymptoms(parsed.selectedSymptoms);
        if (typeof parsed.duration === 'string') setDuration(parsed.duration);
        if (typeof parsed.painLevel === 'number') setPainLevel(parsed.painLevel);
        if (Array.isArray(parsed.triggers)) setTriggers(parsed.triggers);
        if (Array.isArray(parsed.history)) setHistory(parsed.history);
        if (Array.isArray(parsed.redFlags)) setRedFlags(parsed.redFlags);
        if (typeof parsed.extraNote === 'string') setExtraNote(parsed.extraNote);
      }
    } catch {
      // ignore
    }

    fetch('/api/pacjent/session', { cache: 'no-store' })
      .then((r) => r.json())
      .then((d) => setIsLoggedIn(Boolean(d?.ok && d.patient)))
      .catch(() => {});
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          selectedSymptoms,
          duration,
          painLevel,
          triggers,
          history,
          redFlags,
          extraNote,
        }),
      );
    } catch {
      // ignore
    }
  }, [selectedSymptoms, duration, painLevel, triggers, history, redFlags, extraNote]);

  const toggleItem = (list: string[], setter: React.Dispatch<React.SetStateAction<string[]>>, value: string) => {
    setter(list.includes(value) ? list.filter((x) => x !== value) : [...list, value]);
    setSavedOk(false);
  };

  const summaryText = useMemo(() => {
    const lines: string[] = [
      'PODSUMOWANIE OBJAWÓW PRZED KONSULTACJĄ PROKTOLOGICZNĄ (BM CLINIC)',
      `• Główne objawy: ${selectedSymptoms.length > 0 ? selectedSymptoms.join('; ') : 'nie wskazano jeszcze'}`,
      `• Czas trwania: ${duration}`,
      `• Nasilenie bólu: ${painLevel}/10`,
    ];
    if (triggers.length > 0) {
      lines.push(`• Czynniki nasilające: ${triggers.join('; ')}`);
    }
    if (history.length > 0) {
      lines.push(`• Dotychczasowe leczenie / leki: ${history.join('; ')}`);
    }
    if (redFlags.length > 0) {
      lines.push(`• OBJAWY ALARMOWE: ${redFlags.join('; ')}`);
    }
    if (extraNote.trim()) {
      lines.push(`• Dodatkowe pytania / uwagi do lekarza: ${extraNote.trim()}`);
    }
    return lines.join('\n');
  }, [selectedSymptoms, duration, painLevel, triggers, history, redFlags, extraNote]);

  const saveSummaryToProfile = useCallback(async () => {
    setSaving(true);
    setSaveFeedback('');
    try {
      const res = await fetch('/api/pacjent/workspace', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'add_note',
          category: 'Podsumowanie objawów (Proktologia)',
          text: summaryText.slice(0, 1950),
        }),
      });
      const data = await res.json();
      if (res.status === 401) {
        setIsLoggedIn(false);
        setPendingSyncAfterLogin(true);
        setSaveFeedback('Zaloguj się 1-klikiem SMS, aby zapisać podsumowanie na swoim profilu pacjenta.');
        window.dispatchEvent(new CustomEvent('bm-open-patient-sms-login'));
        return;
      }
      if (!res.ok || !data.ok) {
        setSaveFeedback(data?.error || 'Nie udało się zapisać podsumowania.');
        return;
      }
      setIsLoggedIn(true);
      setSavedOk(true);
      setPendingSyncAfterLogin(false);
      setSaveFeedback('Podsumowanie objawów zostało zapisane w Twoim profilu w Strefie Pacjenta.');
    } catch {
      setSaveFeedback('Błąd połączenia podczas zapisu na profilu.');
    } finally {
      setSaving(false);
    }
  }, [summaryText]);

  useEffect(() => {
    const onSessionChanged = async () => {
      try {
        const r = await fetch('/api/pacjent/session', { cache: 'no-store' });
        const d = await r.json();
        const logged = Boolean(d?.ok && d.patient);
        setIsLoggedIn(logged);
        if (logged && pendingSyncAfterLogin) {
          await saveSummaryToProfile();
        }
      } catch {
        // ignore
      }
    };
    window.addEventListener('bm-patient-session-changed', onSessionChanged);
    return () => window.removeEventListener('bm-patient-session-changed', onSessionChanged);
  }, [pendingSyncAfterLogin, saveSummaryToProfile]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // ignore
    }
  }

  return (
    <main className="strefa-pearl-canvas min-h-screen py-10 px-4 sm:px-6 overflow-hidden">
      <div className="mx-auto max-w-5xl space-y-8 relative z-10">
        {/* Nagłówek aplikacji */}
        <section className="strefa-pearl-card rounded-[28px] p-6 sm:p-10 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/strefa-pacjenta?strefa=proktologia"
              className="strefa-pearl-pill inline-flex items-center gap-1.5 rounded-[15px] px-4 py-2 text-xs font-semibold"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#2563eb]" />
              Wróć do Strefy Pacjenta (Proktologia)
            </Link>
            <Link
              href="/proktologia/objawy"
              className="strefa-pearl-pill inline-flex items-center gap-1.5 rounded-[15px] px-4 py-2 text-xs font-semibold"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#2563eb]" />
              Przewodnik objawów →
            </Link>
          </div>

          <div className="space-y-2 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200 px-3.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#1d4ed8]">
              <ClipboardList className="h-3.5 w-3.5" />
              Interaktywna Aplikacja Pacjenta · Proktologia
            </span>
            <h1 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-5xl font-semibold text-[#0c1324] leading-tight">
              Podsumowanie objawów przed wizytą u lekarza
            </h1>
            <p className="text-sm sm:text-base text-[#46536e] leading-relaxed">
              Zaznacz objawy, z którymi zgłaszasz się na konsultację. Aplikacja ułoży czytelne, uporządkowane podsumowanie dla proktologa, które możesz od razu zapisać na swoim profilu w Strefie Pacjenta lub pokazać podczas wizyty.
            </p>
          </div>
        </section>

        {/* Krok 1: Objawy */}
        <section className="strefa-pearl-card rounded-[28px] p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-[family-name:var(--font-fraunces)] text-xl sm:text-2xl font-semibold text-[#0c1324]">
              1. Jakie objawy obserwujesz?
            </h2>
            <span className="rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-xs font-bold text-[#1d4ed8]">
              Wybrano: {selectedSymptoms.length}
            </span>
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {SYMPTOM_OPTIONS.map((opt) => {
              const active = selectedSymptoms.includes(opt);
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => toggleItem(selectedSymptoms, setSelectedSymptoms, opt)}
                  className={`rounded-2xl border p-3.5 text-left text-sm font-medium transition cursor-pointer flex items-center gap-3 ${
                    active
                      ? 'border-[#2563eb] bg-blue-50/95 text-[#0c1324] shadow-sm'
                      : 'border-[#c5d4ee]/80 bg-white/80 text-[#334155] hover:border-[#2563eb]/50'
                  }`}
                >
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                      active ? 'border-[#2563eb] bg-[#2563eb] text-white' : 'border-slate-300 bg-white'
                    }`}
                  >
                    {active && <Check className="h-3.5 w-3.5" />}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Krok 2 & 3: Czas trwania + skala bólu */}
        <section className="grid gap-6 md:grid-cols-2">
          <div className="strefa-pearl-card rounded-[28px] p-6 sm:p-7 space-y-4">
            <h2 className="font-[family-name:var(--font-fraunces)] text-xl font-semibold text-[#0c1324]">
              2. Od jak dawna trwają objawy?
            </h2>
            <div className="space-y-2.5">
              {DURATION_OPTIONS.map((opt) => {
                const active = duration === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      setDuration(opt);
                      setSavedOk(false);
                    }}
                    className={`w-full rounded-xl border px-4 py-3 text-left text-xs sm:text-sm font-semibold transition cursor-pointer ${
                      active
                        ? 'strefa-cobalt-cta border-transparent'
                        : 'border-[#c5d4ee]/80 bg-white/80 text-[#334155] hover:border-[#2563eb]/50'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="strefa-pearl-card rounded-[28px] p-6 sm:p-7 space-y-5 flex flex-col justify-between">
            <div className="space-y-2">
              <h2 className="font-[family-name:var(--font-fraunces)] text-xl font-semibold text-[#0c1324]">
                3. Nasilenie bólu lub dyskomfortu (0–10)
              </h2>
              <p className="text-xs text-[#46536e]">
                0 = brak bólu, 5 = wyraźny dyskomfort w ciągu dnia, 10 = bardzo silny ból utrudniający siedzenie.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#46536e]">Twoja ocena:</span>
                <span
                  className={`rounded-full px-3.5 py-1 text-sm font-extrabold ${
                    painLevel >= 7
                      ? 'bg-rose-100 text-rose-800 border border-rose-300'
                      : painLevel >= 4
                        ? 'bg-amber-100 text-amber-800 border border-amber-300'
                        : 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                  }`}
                >
                  {painLevel} / 10
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={10}
                value={painLevel}
                onChange={(e) => {
                  setPainLevel(Number(e.target.value));
                  setSavedOk(false);
                }}
                aria-label="Nasilenie bólu w skali od 0 do 10"
                className="w-full accent-[#2563eb] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-medium text-[#64748b]">
                <span>0 · Brak bólu</span>
                <span>5 · Umiarkowany</span>
                <span>10 · Bardzo silny</span>
              </div>
            </div>
          </div>
        </section>

        {/* Krok 4: Czynniki i historia + objawy alarmowe */}
        <section className="strefa-pearl-card rounded-[28px] p-6 sm:p-8 space-y-6">
          <div className="space-y-3">
            <h2 className="font-[family-name:var(--font-fraunces)] text-xl font-semibold text-[#0c1324]">
              4. Co nasila dolegliwości oraz dotychczasowe leczenie
            </h2>
            <div className="flex flex-wrap gap-2">
              {TRIGGER_OPTIONS.map((opt) => {
                const active = triggers.includes(opt);
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => toggleItem(triggers, setTriggers, opt)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                      active ? 'strefa-cobalt-cta' : 'strefa-pearl-pill'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              {HISTORY_OPTIONS.map((opt) => {
                const active = history.includes(opt);
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => toggleItem(history, setHistory, opt)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                      active ? 'strefa-cobalt-cta' : 'strefa-pearl-pill'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-rose-200 bg-rose-50/75 p-4 sm:p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-800">
              <AlertTriangle className="h-4 w-4 text-rose-600" />
              <span>Czy występuje któryś z objawów pilnych?</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {RED_FLAG_OPTIONS.map((opt) => {
                const active = redFlags.includes(opt);
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => toggleItem(redFlags, setRedFlags, opt)}
                    className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                      active
                        ? 'border-rose-600 bg-rose-600 text-white'
                        : 'border-rose-200 bg-white text-rose-900 hover:border-rose-400'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {redFlags.length > 0 && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-rose-600 px-4 py-3 text-xs font-semibold text-white">
                <span>Wskazane objawy wymagają pilnej oceny lekarskiej.</span>
                <Link
                  href="/proktologia/pilne-objawy"
                  className="rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-rose-700 no-underline"
                >
                  Sprawdź pilne postępowanie →
                </Link>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="diary-extra-note" className="block text-xs font-bold uppercase tracking-wider text-[#1d4ed8]">
              5. Dodatkowe pytania lub leki do zanotowania dla lekarza
            </label>
            <textarea
              id="diary-extra-note"
              rows={3}
              value={extraNote}
              onChange={(e) => {
                setExtraNote(e.target.value);
                setSavedOk(false);
              }}
              placeholder="Np. nazwa stosowanych maści, choroby towarzyszące, preferowana forma leczenia lub pytanie, o którym nie chcesz zapomnieć w gabinecie…"
              className="strefa-pearl-input w-full rounded-2xl p-3.5 text-sm text-[#0c1324] placeholder:text-[#64748b] focus:outline-none"
            />
          </div>
        </section>

        {/* Gotowe podsumowanie dla lekarza + Zapis na profilu */}
        <section className="strefa-pearl-card rounded-[28px] p-6 sm:p-8 border-2 border-blue-200 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#2563eb]">
                Gotowe Podsumowanie na Wizytę
              </span>
              <h2 className="font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-[#0c1324]">
                Twoja karta objawów dla lekarza
              </h2>
            </div>
            {savedOk && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-800">
                <CheckCircle2 className="h-4 w-4" />
                Zapisano w Strefie Pacjenta
              </span>
            )}
          </div>

          <pre className="whitespace-pre-wrap rounded-2xl border border-[#c5d4ee] bg-white/90 p-5 font-sans text-xs sm:text-sm leading-relaxed text-[#1e293b]">
            {summaryText}
          </pre>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={saving}
              onClick={saveSummaryToProfile}
              className="strefa-cobalt-cta inline-flex items-center gap-2 rounded-2xl px-5 py-3.5 text-xs sm:text-sm font-bold cursor-pointer disabled:opacity-60"
            >
              {savedOk ? <BookmarkCheck className="h-4 w-4" /> : <BookmarkPlus className="h-4 w-4" />}
              <span>
                {saving
                  ? 'Zapisywanie…'
                  : isLoggedIn
                    ? 'Zapisz na moim profilu w Strefie Pacjenta'
                    : 'Zaloguj SMS (1 klik) i zapisz na moim profilu'}
              </span>
            </button>

            <button
              type="button"
              onClick={handleCopy}
              className="strefa-pearl-pill inline-flex items-center gap-2 rounded-2xl px-5 py-3.5 text-xs sm:text-sm font-semibold cursor-pointer"
            >
              <ClipboardCopy className="h-4 w-4 text-[#2563eb]" />
              <span>{copied ? 'Skopiowano do schowka ✓' : 'Skopiuj podsumowanie'}</span>
            </button>

            <Link
              href="/rezerwacja/proktologia"
              className="bm-consultation-btn ml-auto"
            >
              <Calendar className="h-4 w-4" />
              <span>Umów wizytę</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {saveFeedback && (
            <p className="text-xs font-semibold text-emerald-800">{saveFeedback}</p>
          )}
        </section>
      </div>
    </main>
  );
}
