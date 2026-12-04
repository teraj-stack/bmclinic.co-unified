import Link from 'next/link';
import { ArrowLeft, CheckCircle2, Clock, Mail, Sparkles } from 'lucide-react';
import { buildPatientWelcomeEmail } from '@/lib/patientEmailTemplates';
import { getAutomationSummary } from '@/lib/patientAutomationStore';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Podgląd Szablonów Mailowych & Kolejka Wysyłki | BM Clinic',
  description:
    'Bezpośredni podgląd spersonalizowanych wiadomości wizerunkowych BM Clinic dla wszystkich specjalizacji oraz kolejki wysyłki SMTP.',
};

const TEMPLATE_SPECS = [
  {
    id: 'flebologia',
    badge: 'Flebologia · Żylaki i naczynka',
    recipient: 'milenka@bmclinic.co',
    recipientName: 'Milenka',
    accountScope: 'patient' as const,
    interest: 'flebologia',
  },
  {
    id: 'estetyka',
    badge: 'Medycyna Estetyczna & Lasery',
    recipient: 'mila.skrzynska@gmail.com',
    recipientName: 'Milena',
    accountScope: 'patient' as const,
    interest: 'estetyka',
  },
  {
    id: 'proktologia',
    badge: 'Proktologia · LHP / FiLaC',
    recipient: 'pacjent@bmclinic.co',
    recipientName: 'Pacjencie',
    accountScope: 'patient' as const,
    interest: 'proktologia',
  },
  {
    id: 'chirurgia',
    badge: 'Chirurgia ogólna 1-dnia',
    recipient: 'pacjent@bmclinic.co',
    recipientName: 'Pacjencie',
    accountScope: 'patient' as const,
    interest: 'chirurgia',
  },
  {
    id: 'shop',
    badge: 'Konto Sklepu · Zamówienia & E-Vouchery',
    recipient: 'klient@bmclinic.co',
    recipientName: 'Kliencie',
    accountScope: 'shop' as const,
    interest: 'ogolne',
  },
];

export default function SzablonyMailiPage() {
  const summary = getAutomationSummary();
  const smtpEnv = process.env.EMAIL_SERVER?.trim() || '';
  const smtpActive = Boolean(smtpEnv) && !smtpEnv.includes('smtp.dostawca.pl');

  return (
    <main className="shop-graphite-canvas min-h-screen px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Top Summary Header */}
        <section className="shop-alu-card rounded-3xl p-6 sm:p-9 text-white space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/35 bg-[#d4af37]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-[#e7c667]">
              <Sparkles className="h-3.5 w-3.5" />
              Podgląd Na Żywo · Szablony Mailowe BM Clinic
            </span>
            <Link
              href="/strefa-pacjenta"
              className="shop-alu-btn inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Wróć do Strefy Pacjenta
            </Link>
          </div>

          <div>
            <h1 className="font-[family-name:var(--font-fraunces)] text-3xl font-bold sm:text-4xl">
              Gotowe szablony wiadomości wizerunkowych (wszystkie specjalizacje)
            </h1>
            <p className="mt-2 max-w-3xl text-sm text-slate-300 leading-relaxed">
              Poniżej wyświetlamy bezpośrednio wszystkie spersonalizowane szablony HTML oraz aktualną kolejkę wysyłki.
              {smtpActive
                ? ' Serwer SMTP w pliku .env jest aktywny.'
                : ' Uwaga: w pliku .env znajduje się obecnie przykładowy serwer smtp.dostawca.pl:587 — wiadomości są wygenerowane i gotowe w kolejce lokalnej, a do fizycznego wysłania na skrzynki potrzebne jest wpisanie docelowych danych SMTP w .env.'}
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
              Status SMTP (.env):{' '}
              {smtpActive
                ? 'Aktywny — wysyłka zewnętrzna działa'
                : 'Kolejka lokalna (smtp.dostawca.pl w .env) — w kolejce zapisano ' + summary.outboxCount + ' wiadomości'}
            </span>
          </div>
        </section>

        {/* Recent Outbox Queue */}
        {summary.recentEmails.length > 0 && (
          <section className="shop-alu-card rounded-3xl p-6 space-y-4">
            <h2 className="font-[family-name:var(--font-fraunces)] text-xl font-bold text-[#f3e6cf]">
              Kolejka wygenerowanych powiadomień (ostatnie {summary.recentEmails.length})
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

        {/* Direct Live HTML Previews of ALL 5 Templates */}
        <section className="grid gap-6 lg:grid-cols-2">
          {TEMPLATE_SPECS.map((spec) => {
            const rendered = buildPatientWelcomeEmail({
              to: spec.recipient,
              recipientName: spec.recipientName,
              accountScope: spec.accountScope,
              interest: spec.interest,
            });
            return (
              <article
                key={spec.id}
                className="shop-alu-card flex flex-col overflow-hidden rounded-3xl border border-[#d4af37]/30 p-5 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#d4af37]">
                      {spec.badge}
                    </span>
                    <h3 className="mt-1 font-[family-name:var(--font-fraunces)] text-lg font-semibold text-white">
                      {rendered.subject}
                    </h3>
                  </div>
                  <span className="rounded-full border border-white/15 bg-[#0d0f14] px-3 py-1 font-mono text-[11px] text-slate-300">
                    Do: {spec.recipient}
                  </span>
                </div>

                <iframe
                  title={rendered.subject}
                  srcDoc={rendered.htmlBody}
                  className="h-[410px] w-full rounded-2xl border border-[#d4af37]/20 bg-[#0e1116]"
                />
              </article>
            );
          })}
        </section>
      </div>
    </main>
  );
}
