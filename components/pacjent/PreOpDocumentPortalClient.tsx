'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Download,
  FileText,
  ShieldCheck,
} from 'lucide-react';
import {
  CONSENT_DOCUMENTS,
  getConsentByCode,
} from '@/lib/preOpProcedureEmails';

interface Props {
  initialCode?: string;
  initialSection?: string;
}

export default function PreOpDocumentPortalClient({
  initialCode = 'P03',
  initialSection = 'ankieta',
}: Props) {
  const [selectedCode, setSelectedCode] = useState<string>(initialCode.toUpperCase());
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [medications, setMedications] = useState('');
  const [bloodThinners, setBloodThinners] = useState<'nie' | 'tak' | 'nie_wiem'>('nie');
  const [allergies, setAllergies] = useState('');
  const [chronicConditions, setChronicConditions] = useState('');
  const [questionsForDoctor, setQuestionsForDoctor] = useState('');
  const [readProcedureInfo, setReadProcedureInfo] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const activeDoc = useMemo(() => getConsentByCode(selectedCode), [selectedCode]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/pacjent/preop-form', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          consentCode: activeDoc.code,
          fullName,
          phone,
          email,
          medications,
          bloodThinners,
          allergies,
          chronicConditions,
          readProcedureInfo,
          questionsForDoctor,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.ok) {
        setErrorMsg(data?.error || 'Sprawdź wymagane pola formularza.');
      } else {
        setSubmittedId(data.submission?.id || 'Zapisano');
      }
    } catch {
      setErrorMsg('Błąd połączenia — spróbuj ponownie lub pobierz druk DOCX poniżej.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 space-y-8">
      {/* Nawigacja powrotna */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/strefa-pacjenta"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 shadow-sm hover:border-slate-500 transition"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Wróć do Strefy Pacjenta</span>
        </Link>
        <Link
          href="/szablony"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-4 py-2 text-xs font-bold text-amber-950 hover:bg-amber-100 transition"
        >
          <span>Podgląd maili przedzabiegowych (/szablony) →</span>
        </Link>
      </div>

      {/* Karta nagłówkowa wybranego zabiegu */}
      <section className="rounded-[30px] border border-white bg-white/95 p-6 sm:p-9 shadow-xl space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-indigo-950">
            <ShieldCheck className="h-4 w-4 text-indigo-700" />
            <span>BM Clinic · Dokumenty Przed Zabiegiem · Kod {activeDoc.code}</span>
          </span>

          <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
            <span>Zmień procedurę:</span>
            <select
              value={activeDoc.code}
              onChange={(e) => {
                setSelectedCode(e.target.value);
                setSubmittedId(null);
              }}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-900"
            >
              {CONSENT_DOCUMENTS.map((d) => (
                <option key={d.code} value={d.code}>
                  {d.code} · {d.shortTitle}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="space-y-2">
          <h1 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-4xl font-semibold text-slate-900 leading-tight">
            {activeDoc.shortTitle}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {activeDoc.defaultDurationNote}. Uzupełnij poniższą ankietę online (zajmie ok. 2 minut) lub pobierz oficjalny druk świadomej zgody w formacie Word (DOCX), aby spokojnie zapoznać się z nim przed wizytą.
          </p>
        </div>

        {/* Przyciski szybkiego pobrania konkretnego dokumentu DOCX i poradnika */}
        <div
          id="zgoda-dokument"
          className={`grid gap-3.5 sm:grid-cols-2 rounded-2xl border p-4 sm:p-5 ${
            initialSection === 'zgoda'
              ? 'border-2 border-indigo-600 bg-indigo-50/70'
              : 'border-slate-200 bg-slate-50/90'
          }`}
        >
          <a
            href={activeDoc.docxPath}
            download
            className="flex items-center justify-between gap-3 rounded-2xl border border-slate-900 bg-slate-900 px-5 py-4 text-white shadow-md hover:bg-slate-800 transition"
          >
            <div className="flex items-center gap-3">
              <FileText className="h-6 w-6 shrink-0 text-amber-300" />
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-wider text-amber-300">
                  Dedykowany dokument DOCX · {activeDoc.code}
                </span>
                <strong className="block text-sm sm:text-base">
                  Pobierz Świadomą Zgodę ({activeDoc.code})
                </strong>
              </div>
            </div>
            <Download className="h-5 w-5 shrink-0 text-amber-300" />
          </a>

          <Link
            href={activeDoc.prepGuideHref}
            className="flex items-center justify-between gap-3 rounded-2xl border border-slate-300 bg-white px-5 py-4 text-slate-900 shadow-sm hover:border-slate-500 transition"
          >
            <div>
              <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Instrukcja przygotowania w domu
              </span>
              <strong className="block text-sm sm:text-base">
                {activeDoc.prepGuideLabel}
              </strong>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-slate-700" />
          </Link>
        </div>

        {/* Krótka lista wskazówek przed zabiegiem */}
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 sm:p-5 space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-900">
            O czym pamiętać w dniu zabiegu:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-sm text-emerald-950">
            {activeDoc.preOpBullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Interaktywna Ankieta Zdrowotna Online */}
      <section
        id="ankieta-online"
        className="rounded-[30px] border border-white bg-white/95 p-6 sm:p-9 shadow-xl space-y-6"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-950 text-amber-300">
            <ClipboardCheck className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-900">
              Formularz Online · Bez drukowania
            </span>
            <h2 className="font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-slate-900">
              Ankieta zdrowotna i wstępne oświadczenie przed zabiegiem ({activeDoc.code})
            </h2>
          </div>
        </div>

        {submittedId ? (
          <div className="rounded-2xl border-2 border-emerald-600 bg-emerald-50 p-6 space-y-3 text-emerald-950">
            <div className="flex items-center gap-2.5 text-lg font-bold">
              <CheckCircle2 className="h-6 w-6 text-emerald-700" />
              <span>Dziękujemy — Twoja ankieta przedzabiegowa została przekazana do kliniki!</span>
            </div>
            <p className="text-sm leading-relaxed">
              Identyfikator zgłoszenia: <strong>{submittedId}</strong> ({activeDoc.code} · {activeDoc.shortTitle}). Lekarz omówi z Tobą wszystkie punkty osobiście przed rozpoczęciem procedury, a podpis na karcie zgody złożysz spokojnie na miejscu po rozmowie z lekarzem.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={activeDoc.docxPath}
                download
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-bold text-white"
              >
                <Download className="h-4 w-4" />
                <span>Pobierz kopię zgody ({activeDoc.code}.docx)</span>
              </a>
              <Link
                href={activeDoc.healingHref}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-emerald-700 bg-white px-5 py-2.5 text-xs font-bold text-emerald-950"
              >
                <span>Zobacz aplikację Bezpieczne gojenie →</span>
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-3">
              <label className="space-y-1.5 text-sm font-semibold text-slate-800">
                <span>Imię i nazwisko *</span>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="np. Janina Kowalska"
                  className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base text-slate-900 focus:border-indigo-700 focus:outline-none"
                />
              </label>

              <label className="space-y-1.5 text-sm font-semibold text-slate-800">
                <span>Telefon kontaktowy *</span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+48 500 000 000"
                  className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base text-slate-900 focus:border-indigo-700 focus:outline-none"
                />
              </label>

              <label className="space-y-1.5 text-sm font-semibold text-slate-800">
                <span>Adres e-mail (opcjonalnie)</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="twoj@email.pl"
                  className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base text-slate-900 focus:border-indigo-700 focus:outline-none"
                />
              </label>
            </div>

            <div className="space-y-2">
              <span className="block text-sm font-semibold text-slate-800">
                Czy przyjmujesz leki wpływające na krzepliwość krwi (np. Acard, Polocard, Xarelto, Eliquis, Pradaxa, heparyna)?
              </span>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'nie', label: 'Nie przyjmuję' },
                  { id: 'tak', label: 'Tak — wpiszę poniżej' },
                  { id: 'nie_wiem', label: 'Nie mam pewności' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setBloodThinners(opt.id as 'nie' | 'tak' | 'nie_wiem')}
                    className={`min-h-[50px] rounded-xl border px-3 py-2.5 text-xs sm:text-sm font-bold transition cursor-pointer ${
                      bloodThinners === opt.id
                        ? 'border-2 border-indigo-900 bg-indigo-950 text-white'
                        : 'border-slate-300 bg-slate-50 text-slate-800 hover:border-indigo-600'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-1.5 text-sm font-semibold text-slate-800">
                <span>Przyjmowane na stałe leki i dawki</span>
                <textarea
                  rows={3}
                  value={medications}
                  onChange={(e) => setMedications(e.target.value)}
                  placeholder="Wpisz nazwy leków lub zostaw puste, jeśli nie przyjmujesz żadnych"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-indigo-700 focus:outline-none"
                />
              </label>

              <label className="space-y-1.5 text-sm font-semibold text-slate-800">
                <span>Uczulenia (leki znieczulające, antybiotyki, lateks, plastry)</span>
                <textarea
                  rows={3}
                  value={allergies}
                  onChange={(e) => setAllergies(e.target.value)}
                  placeholder="np. brak alergii / uczulenie na..."
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-indigo-700 focus:outline-none"
                />
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-1.5 text-sm font-semibold text-slate-800">
                <span>Choroby przewlekłe, rozrusznik serca, ciąża</span>
                <input
                  type="text"
                  value={chronicConditions}
                  onChange={(e) => setChronicConditions(e.target.value)}
                  placeholder="np. nadciśnienie, cukrzyca, choroby tarczycy"
                  className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-indigo-700 focus:outline-none"
                />
              </label>

              <label className="space-y-1.5 text-sm font-semibold text-slate-800">
                <span>Pytania, które chcesz omówić z lekarzem przed zabiegiem</span>
                <input
                  type="text"
                  value={questionsForDoctor}
                  onChange={(e) => setQuestionsForDoctor(e.target.value)}
                  placeholder="Opcjonalne pytanie do dr Jana Bujoka"
                  className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-indigo-700 focus:outline-none"
                />
              </label>
            </div>

            <label className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-800 cursor-pointer">
              <input
                type="checkbox"
                checked={readProcedureInfo}
                onChange={(e) => setReadProcedureInfo(e.target.checked)}
                className="mt-1 h-5 w-5 accent-indigo-900"
              />
              <span>
                Zapoznałem(-am) się z informacją przygotowawczą do zabiegu <strong>{activeDoc.shortTitle} ({activeDoc.code})</strong> i wiem, że przed rozpoczęciem procedury będę mógł/mogła zadać lekarzowi wszystkie dodatkowe pytania.
              </span>
            </label>

            {errorMsg && (
              <p className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm font-semibold text-red-900">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex min-h-[56px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-2xl bg-indigo-950 px-8 py-3.5 text-base font-bold text-white shadow-lg hover:bg-indigo-900 transition cursor-pointer disabled:opacity-60"
            >
              <span>{submitting ? 'Zapisywanie formularza…' : 'Prześlij ankietę przedzabiegową online →'}</span>
            </button>
          </form>
        )}
      </section>
    </main>
  );
}
