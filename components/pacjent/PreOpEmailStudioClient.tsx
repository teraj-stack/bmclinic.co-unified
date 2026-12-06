'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Check,
  Copy,
  ExternalLink,
  FileCheck2,
  Mail,
  Send,
} from 'lucide-react';
import {
  buildPreOpProcedureEmail,
  CONSENT_DOCUMENTS,
  type PreOpSpecialtyId,
} from '@/lib/preOpProcedureEmails';

const SPECIALTY_TABS: Array<{ id: PreOpSpecialtyId; label: string; defaultCode: string }> = [
  { id: 'proktologia', label: '01 · Proktologia (P01–P08)', defaultCode: 'P03' },
  { id: 'flebologia', label: '02 · Flebologia (F01–F03)', defaultCode: 'F01' },
  { id: 'chirurgia', label: '03 · Chirurgia 1-Dnia (C01–C04)', defaultCode: 'C01' },
  { id: 'estetyka', label: '04 · Medycyna Estetyczna (E01–E06)', defaultCode: 'E01' },
];

export default function PreOpEmailStudioClient() {
  const [specialty, setSpecialty] = useState<PreOpSpecialtyId>('proktologia');
  const [consentCode, setConsentCode] = useState<string>('P03');
  const [patientName, setPatientName] = useState<string>('Pani Anno');
  const [recipientEmail, setRecipientEmail] = useState<string>('');
  const [procedureDateLabel, setProcedureDateLabel] = useState<string>('Czwartek, 18 grudnia · godz. 16:30');
  const [customDoctorNote, setCustomDoctorNote] = useState<string>('');
  const [copiedHtml, setCopiedHtml] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendFeedback, setSendFeedback] = useState<string | null>(null);

  const docsInSpecialty = useMemo(
    () => CONSENT_DOCUMENTS.filter((d) => d.specialty === specialty),
    [specialty]
  );

  const origin =
    typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000';

  const rendered = useMemo(
    () =>
      buildPreOpProcedureEmail({
        patientName,
        consentCode,
        procedureDateLabel,
        customDoctorNote,
        baseUrl: origin,
      }),
    [patientName, consentCode, procedureDateLabel, customDoctorNote, origin]
  );

  async function handleCopyHtml() {
    try {
      await navigator.clipboard.writeText(rendered.htmlBody);
      setCopiedHtml(true);
      setTimeout(() => setCopiedHtml(false), 2500);
    } catch {}
  }

  async function handleSendEmail(e: React.FormEvent) {
    e.preventDefault();
    if (!recipientEmail.includes('@')) {
      setSendFeedback('Wpisz adres e-mail pacjenta, aby wysłać lub zapisać wiadomość.');
      return;
    }
    setSending(true);
    setSendFeedback(null);
    try {
      const res = await fetch('/api/pacjent/send-preop-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: recipientEmail,
          patientName,
          consentCode,
          procedureDateLabel,
          customDoctorNote,
        }),
      });
      const data = await res.json();
      if (res.ok && data?.ok) {
        setSendFeedback(
          data.status === 'sent'
            ? `Wysłano wiadomość przedzabiegową (${data.consentCode}) na adres ${recipientEmail}.`
            : `Zapisano gotową wiadomość (${data.consentCode}) dla ${recipientEmail} w kolejce wysyłki.`
        );
      } else {
        setSendFeedback(data?.error || 'Nie udało się przygotować wysyłki.');
      }
    } catch {
      setSendFeedback('Błąd połączenia podczas wysyłki wiadomości.');
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="shop-alu-card rounded-3xl border border-[#d4af37]/45 p-6 sm:p-8 text-white space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
        <div className="space-y-2 max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#e7c667]/45 bg-[#e7c667]/12 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#f3d98b]">
            <FileCheck2 className="h-3.5 w-3.5" />
            <span>Zestaw Maili Przedzabiegowych · 21 Dedykowanych Dokumentów (P01–Z01)</span>
          </span>
          <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-semibold text-white">
            Generator i podgląd maili dla pacjentów zdecydowanych na zabieg
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Każda wiadomość jest wolna od surowych linków — pacjent widzi czytelne, estetyczne przyciski prowadzące bezpośrednio do uzupełnienia ankiety zdrowotnej online, dedykowanej świadomej zgody zabiegowej ({rendered.doc.code}) oraz instrukcji przygotowania w domu.
          </p>
        </div>

        <Link
          href={`/dokumenty-przed-zabiegiem?kod=${rendered.doc.code}&sekcja=ankieta`}
          className="inline-flex min-h-[46px] items-center gap-2 rounded-2xl bg-[#e7c667] px-5 py-2.5 text-xs font-bold text-zinc-950 shadow-lg hover:brightness-105 transition"
        >
          <span>Otwórz docelowy formularz pacjenta ({rendered.doc.code})</span>
          <ExternalLink className="h-4 w-4" />
        </Link>
      </div>

      {/* Przełącznik 4 specjalizacji */}
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {SPECIALTY_TABS.map((tab) => {
          const active = tab.id === specialty;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setSpecialty(tab.id);
                setConsentCode(tab.defaultCode);
                setSendFeedback(null);
              }}
              className={`min-h-[50px] rounded-2xl border px-4 py-3 text-left text-xs sm:text-sm font-bold transition cursor-pointer ${
                active
                  ? 'border-[#e7c667] bg-[#e7c667]/18 text-[#f7e3a6] shadow-md'
                  : 'border-white/12 bg-white/[0.03] text-slate-300 hover:border-white/30'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Lewy panel: Wybór konkretnego zabiegu i wysyłka */}
        <div className="lg:col-span-5 space-y-4 rounded-2xl border border-white/12 bg-[#0d1017] p-5">
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-[#e7c667]">
              1. Wybierz konkretny zabieg i dokument zgody
            </label>
            <div className="flex flex-col gap-2 max-h-[260px] overflow-y-auto pr-1">
              {docsInSpecialty.map((doc) => {
                const selected = doc.code === consentCode;
                return (
                  <button
                    key={doc.code}
                    type="button"
                    onClick={() => setConsentCode(doc.code)}
                    className={`rounded-xl border px-3.5 py-2.5 text-left transition cursor-pointer flex items-center justify-between gap-2 ${
                      selected
                        ? 'border-[#e7c667] bg-[#e7c667]/15 text-white'
                        : 'border-white/10 bg-white/[0.02] text-slate-300 hover:border-white/25'
                    }`}
                  >
                    <span className="text-xs font-semibold leading-snug">
                      <strong className="text-[#e7c667] mr-1.5">{doc.code}</strong>
                      {doc.shortTitle}
                    </span>
                    {selected && <Check className="h-4 w-4 shrink-0 text-[#e7c667]" />}
                  </button>
                );
              })}
            </div>
          </div>

          <form onSubmit={handleSendEmail} className="space-y-3 border-t border-white/10 pt-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="space-y-1 text-xs font-semibold text-slate-300">
                <span>Zwrot do pacjenta</span>
                <input
                  type="text"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="np. Pani Anno / Panie Marku"
                  className="w-full min-h-[42px] rounded-xl border border-white/15 bg-black/50 px-3 py-2 text-xs text-white focus:border-[#e7c667] focus:outline-none"
                />
              </label>
              <label className="space-y-1 text-xs font-semibold text-slate-300">
                <span>Termin zabiegu</span>
                <input
                  type="text"
                  value={procedureDateLabel}
                  onChange={(e) => setProcedureDateLabel(e.target.value)}
                  placeholder="np. Wtorek, 16:00"
                  className="w-full min-h-[42px] rounded-xl border border-white/15 bg-black/50 px-3 py-2 text-xs text-white focus:border-[#e7c667] focus:outline-none"
                />
              </label>
            </div>

            <label className="block space-y-1 text-xs font-semibold text-slate-300">
              <span>Opcjonalna dopiska lekarza w ramce</span>
              <input
                type="text"
                value={customDoctorNote}
                onChange={(e) => setCustomDoctorNote(e.target.value)}
                placeholder="np. Proszę zabrać wynik morfologii i INR z ostatnich 14 dni."
                className="w-full min-h-[42px] rounded-xl border border-white/15 bg-black/50 px-3 py-2 text-xs text-white focus:border-[#e7c667] focus:outline-none"
              />
            </label>

            <label className="block space-y-1 text-xs font-semibold text-slate-300">
              <span>Adres e-mail pacjenta (do wysyłki)</span>
              <div className="flex gap-2">
                <input
                  type="email"
                  value={recipientEmail}
                  onChange={(e) => setRecipientEmail(e.target.value)}
                  placeholder="pacjent@domena.pl"
                  className="flex-1 min-h-[44px] rounded-xl border border-white/15 bg-black/50 px-3 py-2 text-xs text-white focus:border-[#e7c667] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#e7c667] px-4 py-2 text-xs font-bold text-zinc-950 hover:brightness-105 transition cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>{sending ? 'Wysyłanie…' : 'Wyślij'}</span>
                </button>
              </div>
            </label>

            {sendFeedback && (
              <p className="rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-200">
                {sendFeedback}
              </p>
            )}

            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={handleCopyHtml}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10 transition cursor-pointer"
              >
                {copiedHtml ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedHtml ? 'Skopiowano kod HTML maila ✓' : 'Skopiuj gotowy HTML maila'}</span>
              </button>
              <a
                href={rendered.doc.docxPath}
                download
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10 transition"
              >
                <span>Podgląd załącznika {rendered.doc.code}.docx ↓</span>
              </a>
            </div>
          </form>
        </div>

        {/* Prawy panel: Żywy podgląd wygenerowanego maila HTML */}
        <div className="lg:col-span-7 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/10 bg-[#0d1017] px-4 py-2.5 text-xs">
            <div className="flex items-center gap-2 text-slate-200 font-semibold truncate">
              <Mail className="h-4 w-4 shrink-0 text-[#e7c667]" />
              <span className="truncate">{rendered.subject}</span>
            </div>
            <span className="rounded-full bg-[#e7c667]/20 px-2.5 py-0.5 text-[10px] font-bold text-[#f3d98b]">
              0 surowych linków · Przyciski HTML
            </span>
          </div>

          <iframe
            title={rendered.subject}
            srcDoc={rendered.htmlBody}
            className="h-[690px] w-full rounded-2xl border border-white/15 bg-white shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}
