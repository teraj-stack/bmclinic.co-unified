import Link from 'next/link';
import { ArrowLeft, CheckCircle2, Clock, Mail, Sparkles } from 'lucide-react';
import { buildPatientWelcomeEmail } from '@/lib/patientEmailTemplates';
import { buildPreOpProcedureEmail } from '@/lib/preOpProcedureEmails';
import { getAutomationSummary } from '@/lib/patientAutomationStore';
import PreOpEmailStudioClient from '@/components/pacjent/PreOpEmailStudioClient';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Zestaw Maili Przedzabiegowych i Powitalnych',
  description:
    'Zestaw gotowych wiadomości dla pacjentów zdecydowanych na zabieg z atrakcyjnymi przyciskami prowadzącymi bezpośrednio do wypełnienia ankiety i świadomych zgód.',
  alternates: { canonical: '/szablony' },
  robots: { index: false, follow: false },
};

const PREOP_SHOWCASE = [
  {
    code: 'P03',
    badge: 'Pakiet 01 · Proktologia Zabiegowa',
    patientName: 'Pani Anno',
    dateLabel: 'Czwartek, godz. 17:00',
  },
  {
    code: 'F01',
    badge: 'Pakiet 02 · Flebologia Zabiegowa (EVLT)',
    patientName: 'Pani Katarzyno',
    dateLabel: 'Środa, godz. 15:30',
  },
  {
    code: 'C01',
    badge: 'Pakiet 03 · Chirurgia Jednego Dnia',
    patientName: 'Panie Marku',
    dateLabel: 'Piątek, godz. 12:00',
  },
  {
    code: 'E01',
    badge: 'Pakiet 04 · Medycyna Estetyczna i Lasery',
    patientName: 'Pani Magdaleno',
    dateLabel: 'Wtorek, godz. 18:00',
  },
];

const WELCOME_SPECS = [
  {
    id: 'flebologia',
    badge: 'Powitanie · Flebologia',
    recipient: 'milenka@bmclinic.co',
    recipientName: 'Milenka',
    accountScope: 'patient' as const,
    interest: 'flebologia',
  },
  {
    id: 'proktologia',
    badge: 'Powitanie · Proktologia',
    recipient: 'pacjent@bmclinic.co',
    recipientName: 'Pacjencie',
    accountScope: 'patient' as const,
    interest: 'proktologia',
  },
  {
    id: 'chirurgia',
    badge: 'Powitanie · Chirurgia 1-dnia',
    recipient: 'pacjent@bmclinic.co',
    recipientName: 'Pacjencie',
    accountScope: 'patient' as const,
    interest: 'chirurgia',
  },
  {
    id: 'estetyka',
    badge: 'Powitanie · Medycyna Estetyczna',
    recipient: 'mila.skrzynska@gmail.com',
    recipientName: 'Milena',
    accountScope: 'patient' as const,
    interest: 'estetyka',
  },
];

export default function SzablonyMailiPage() {
  const summary = getAutomationSummary();
  const smtpEnv = process.env.EMAIL_SERVER?.trim() || '';
  const smtpActive = Boolean(smtpEnv) && !smtpEnv.includes('smtp.dostawca.pl');

  return (
    <main className="shop-graphite-canvas min-h-screen px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-6xl space-y-10">
        {/* Nagłówek główny */}
        <section className="shop-alu-card rounded-3xl p-6 sm:p-9 text-white space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/35 bg-[#d4af37]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-[#e7c667]">
              <Sparkles className="h-3.5 w-3.5" />
              Komunikacja Przedzabiegowa &amp; Powitalna BM Clinic
            </span>
            <div className="flex flex-wrap gap-2.5">
              <Link
                href="/dokumenty-przed-zabiegiem?kod=P03&sekcja=ankieta"
                className="rounded-xl bg-[#e7c667] px-4 py-2 text-xs font-bold text-zinc-950 hover:brightness-105 transition"
              >
                Formularz pacjenta online (/dokumenty-przed-zabiegiem) →
              </Link>
              <Link
                href="/strefa-pacjenta"
                className="shop-alu-btn inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Strefa Pacjenta
              </Link>
            </div>
          </div>

          <div>
            <h1 className="font-[family-name:var(--font-fraunces)] text-3xl font-bold sm:text-4xl">
              Zestaw maili dla pacjentów zdecydowanych na zabieg
            </h1>
            <p className="mt-2 max-w-3xl text-sm text-slate-300 leading-relaxed">
              Zamiast surowych linków każdy e-mail zawiera estetyczne, klikalne przyciski prowadzące bezpośrednio do uzupełnienia ankiety zdrowotnej online, dedykowanej zgody zabiegowej (P01–P08, F01–F03, C01–C04, E01–E06, Z01) oraz przewodnika przygotowania i aplikacji Bezpieczne gojenie.
            </p>
          </div>

          <div
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold ${
              smtpActive
                ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                : 'border-amber-400/40 bg-amber-400/10 text-[#f0cf7b]'
            }`}
          >
            {smtpActive ? <CheckCircle2 className="h-4 w-4" /> : <Clock className="h-4 w-4" />}
            <span>
              Status SMTP:{' '}
              {smtpActive
                ? 'Aktywny — wysyłka zewnętrzna działa'
                : `Tryb podglądu i kolejki lokalnej (${summary.outboxCount} wiadomości w kolejce)`}
            </span>
          </div>
        </section>

        {/* INTERAKTYWNY KREATOR I WYSYŁKA WSZYSTKICH 21 PROCEDUR */}
        <PreOpEmailStudioClient />

        {/* 4 GOTOWE WZORCOWE PAKIETY MAILI PRZEDZABIEGOWYCH OBOK SIEBIE */}
        <section className="space-y-4">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#e7c667]">
              4 Wzorcowe Szablony Przedzabiegowe · Podgląd obok siebie
            </span>
            <h2 className="font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-white">
              Każda specjalizacja we własnej palecie i z przyciskami do dokumentów
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {PREOP_SHOWCASE.map((item) => {
              const rendered = buildPreOpProcedureEmail({
                patientName: item.patientName,
                consentCode: item.code,
                procedureDateLabel: item.dateLabel,
                baseUrl: 'http://localhost:3000',
              });
              return (
                <article
                  key={item.code}
                  className="shop-alu-card flex flex-col overflow-hidden rounded-3xl border border-[#d4af37]/30 p-5 space-y-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#e7c667]">
                        {item.badge}
                      </span>
                      <h3 className="mt-0.5 font-[family-name:var(--font-fraunces)] text-base sm:text-lg font-semibold text-white">
                        {rendered.subject}
                      </h3>
                    </div>
                    <Link
                      href={`/dokumenty-przed-zabiegiem?kod=${item.code}&sekcja=ankieta`}
                      className="rounded-full border border-[#e7c667]/45 bg-[#e7c667]/12 px-3 py-1 text-[11px] font-bold text-[#f3d98b] hover:bg-[#e7c667]/25 transition"
                    >
                      Testuj przycisk ({item.code}) ↗
                    </Link>
                  </div>

                  <iframe
                    title={rendered.subject}
                    srcDoc={rendered.htmlBody}
                    className="h-[540px] w-full rounded-2xl border border-white/15 bg-white"
                  />
                </article>
              );
            })}
          </div>
        </section>

        {/* Ostatnie wiadomości w kolejce */}
        {summary.recentEmails.length > 0 && (
          <section className="shop-alu-card rounded-3xl p-6 space-y-4">
            <h2 className="font-[family-name:var(--font-fraunces)] text-xl font-bold text-[#f3e6cf]">
              Kolejka wygenerowanych wiadomości (ostatnie {summary.recentEmails.length})
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {summary.recentEmails.map((m) => (
                <div
                  key={m.id}
                  className="rounded-2xl border border-[#d4af37]/25 bg-[#0e1015] p-4 space-y-1.5 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[#e7c667]">
                      <Mail className="h-3.5 w-3.5" />
                      {m.to}
                    </span>
                    <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 text-[10px] font-bold text-[#f0cf7b]">
                      {m.status === 'sent' ? 'Wysłano SMTP ✓' : 'W kolejce lokalnej'}
                    </span>
                  </div>
                  <div className="font-semibold text-white">{m.subject}</div>
                  <div className="text-[11px] text-slate-400">
                    {new Date(m.createdAt).toLocaleString('pl-PL')}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Dotychczasowe szablony powitalne Strefy Pacjenta */}
        <section className="space-y-4">
          <h2 className="font-[family-name:var(--font-fraunces)] text-xl font-semibold text-slate-200">
            Dodatkowe szablony powitalne Strefy Pacjenta (pierwsza rejestracja)
          </h2>
          <div className="grid gap-6 lg:grid-cols-2">
            {WELCOME_SPECS.map((spec) => {
              const rendered = buildPatientWelcomeEmail({
                to: spec.recipient,
                recipientName: spec.recipientName,
                accountScope: spec.accountScope,
                interest: spec.interest,
              });
              return (
                <article
                  key={spec.id}
                  className="shop-alu-card flex flex-col overflow-hidden rounded-3xl border border-white/15 p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#d4af37]">
                      {spec.badge}
                    </span>
                    <span className="rounded-full border border-white/15 bg-[#0d0f14] px-3 py-1 font-mono text-[11px] text-slate-300">
                      Do: {spec.recipient}
                    </span>
                  </div>
                  <iframe
                    title={rendered.subject}
                    srcDoc={rendered.htmlBody}
                    className="h-[360px] w-full rounded-2xl border border-white/10 bg-[#0e1116]"
                  />
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
