import fs from 'node:fs';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { getCmsState } from '@/lib/cmsStore';
import { listPatientLeads } from '@/lib/patientZoneStore';
import { getPublicationEffectivenessSnapshot } from '@/lib/publicationAnalyticsStore';
import { getAutomationSummary } from '@/lib/patientAutomationStore';
import { processDueVisitReminders } from '@/lib/patientEmailTemplates';

export const dynamic = 'force-dynamic';

function readActiveTunnels(): Record<string, string> {
  try {
    const raw = fs.readFileSync(
      '/Users/krzysztofjarzyna/Documents/scratch/bmclinic-studio-vault/taskkill-assets/tunnels.json',
      'utf8'
    );
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function startOfWeek() {
  const now = new Date();
  const day = now.getDay() === 0 ? 7 : now.getDay();
  now.setHours(0, 0, 0, 0);
  now.setDate(now.getDate() - day + 1);
  return now;
}

export default async function AdminDashboard() {
  // Automatycznie wyślij przypadające na teraz przypomnienia 24h przed wizytą
  await processDueVisitReminders().catch(() => {});

  const cms = getCmsState();
  const patientLeads = listPatientLeads(10);
  const pubSnap = getPublicationEffectivenessSnapshot();
  const automation = getAutomationSummary();
  const tunnels = readActiveTunnels();
  let visitsThisWeek = cms.visits.filter((v) => v.status !== 'CANCELLED').length;
  let paidGrosze = cms.orders
    .filter((o) => o.status === 'PAID')
    .reduce((acc, o) => acc + o.amountGrosze, 0);
  let patientsCount = patientLeads.length || 3;
  let pendingOrders = cms.orders.filter((o) => o.status === 'PENDING').length;

  if (process.env.DATABASE_URL) {
    try {
      const [dbVisits, dbRevenue, dbPatients, dbPending] = await Promise.all([
        prisma.visit.count({
          where: { startTime: { gte: startOfWeek() }, status: { in: ['CONFIRMED', 'COMPLETED'] } },
        }),
        prisma.order.aggregate({ where: { status: 'PAID' }, _sum: { amountGrosze: true } }),
        prisma.patient.count(),
        prisma.order.count({ where: { status: 'PENDING' } }),
      ]);
      if (dbVisits > 0 || dbPatients > 0) {
        visitsThisWeek = dbVisits;
        paidGrosze = dbRevenue._sum.amountGrosze ?? 0;
        patientsCount = Math.max(dbPatients, patientLeads.length);
        pendingOrders = dbPending;
      }
    } catch {
      // Fallback to CMS state when DB is unreachable
    }
  }

  const revenueZl = (paidGrosze / 100).toFixed(2);

  return (
    <div className="space-y-8 text-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-white">Pulpit Administratora &amp; CMS BM Clinic</h1>
          <p className="text-sm text-slate-300">
            Wysokokontrastowy panel zarządzania — wszystkie moduły działają zarówno lokalnie, jak i na drugim komputerze.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <a
            href="/vault/"
            className="rounded-xl border border-indigo-400/70 bg-indigo-500/25 px-4 py-2.5 text-sm font-bold text-indigo-100 hover:bg-indigo-500/35 transition"
          >
            🏛️ Chronos Vault (Kalendarz, Głos &amp; Zadania) ↗
          </a>
          <Link
            href="/admin/holo/1"
            className="rounded-xl border border-cyan-400/70 bg-cyan-500/25 px-4 py-2.5 text-sm font-bold text-cyan-100 hover:bg-cyan-500/35 transition"
          >
            🌐 Centrum Holograficzne 3D (Scena 1 / 2 / 3)
          </Link>
          <Link
            href="/admin/opieka-gojenie"
            className="rounded-xl border border-emerald-400/70 bg-emerald-500/25 px-4 py-2.5 text-sm font-bold text-emerald-100 hover:bg-emerald-500/35 transition"
          >
            😊 Baza 2 · Opieka Pozabiegowa Milenki
          </Link>
          <Link
            href="/admin/artykuly-ai"
            className="btn-gold rounded-xl px-4 py-2.5 text-sm font-semibold text-black"
          >
            ✨ Baza 1 · Artykuły AI (44 frazy)
          </Link>
          <a
            href="/myskincode-tool"
            className="metal-chrome-edge rounded-xl px-4 py-2.5 text-sm font-semibold text-emerald-200"
          >
            📱 Baza 3 · MySkinCode QR &amp; Kamera ↗
          </a>
          <Link
            href="/prowadzenie-gojenia"
            className="metal-chrome-edge rounded-xl px-4 py-2.5 text-sm font-semibold text-emerald-100"
          >
            🩹 Aplikacja Pacjenta: Spokojne Gojenie ↗
          </Link>
          <a
            href="/lumadepth/"
            className="metal-chrome-edge rounded-xl px-4 py-2.5 text-sm font-semibold text-amber-200"
          >
            ✨ Nakładka LumaDepth 3D (/lumadepth/) ↗
          </a>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a
            href="/taskkill/index.html?map=scalenie-3016"
            className="metal-chrome-edge rounded-xl px-4 py-2.5 text-sm font-medium text-slate-100"
          >
            🌿 Drzewo Raportu Wdrożenia ↗
          </a>
          <a
            href="/holding"
            className="metal-chrome-edge rounded-xl px-4 py-2.5 text-sm font-medium text-slate-100"
          >
            Panel Holding (SEO / AEO / Skaner) ↗
          </a>
          <Link
            href="/?edit=1"
            className="metal-chrome-edge rounded-xl px-4 py-2.5 text-sm font-medium text-slate-100"
          >
            Edytuj teksty na stronie głównej (Live)
          </Link>
          <Link
            href="/?cms=1"
            className="metal-chrome-edge rounded-xl px-4 py-2.5 text-sm font-medium text-slate-100"
          >
            Otwórz Szufladę CMS &amp; CLI
          </Link>
          <Link
            href="/admin/magazyn"
            className="metal-chrome-edge rounded-xl px-4 py-2.5 text-sm font-medium text-slate-100"
          >
            Magazyn &amp; Sklep CML ↗
          </Link>
          <Link
            href="/admin/bezpieczenstwo"
            className="metal-chrome-edge rounded-xl px-4 py-2.5 text-sm font-medium text-slate-100"
          >
            2FA &amp; Raporty Kliniki ↗
          </Link>
          <a
            href="/superagent"
            className="metal-chrome-edge rounded-xl px-4 py-2.5 text-sm font-medium text-slate-100"
          >
            Superagent AI Safety ↗
          </a>
        </div>
      </div>

      {/* Sekcja Automatycznego Cyklu Mailowego dla Pacjentów */}
      <section className="glass-card p-5 space-y-4 border border-emerald-400/40">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-300">
              ✉️ Spójna Automatyzacja Komunikacji BM Clinic (100% Automatyczna)
            </p>
            <h2 className="mt-1 text-lg font-semibold text-white">
              Maile Powitalne po Zapisie na Wizytę + Automatyczne Przypomnienie 24h przed Wizytą
            </h2>
            <p className="text-xs text-slate-300">
              Każda rezerwacja w <code>/rezerwacja</code> od razu wysyła maila powitalnego z linkiem do Strefy Pacjenta i aplikacji Spokojne Gojenie oraz planuje automatyczne przypomnienie na 24h przed terminem. Wysłane/zakolejkowane maile: <strong>{automation.outboxCount}</strong> · Zaplanowane przypomnienia 24h: <strong>{automation.scheduledRemindersCount}</strong>.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href="/api/booking/reminders?preview=welcome"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold rounded-xl px-3.5 py-2 text-xs font-bold text-black"
            >
              👁️ Podgląd Maila Powitalnego ↗
            </a>
            <a
              href="/api/booking/reminders?preview=reminder"
              target="_blank"
              rel="noopener noreferrer"
              className="metal-chrome-edge rounded-xl px-3.5 py-2 text-xs font-semibold text-emerald-200"
            >
              ⏰ Podgląd Przypomnienia 24h ↗
            </a>
          </div>
        </div>

        {automation.recentEmails.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-200">
              <thead className="border-b border-white/15 text-slate-400">
                <tr>
                  <th className="py-2 pr-3">Typ</th>
                  <th className="py-2 pr-3">Odbiorca</th>
                  <th className="py-2 pr-3">Temat wiadomości BM Clinic</th>
                  <th className="py-2 pr-3">Status</th>
                  <th className="py-2">Czas</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {automation.recentEmails.slice(0, 5).map((m) => (
                  <tr key={m.id}>
                    <td className="py-2 pr-3 font-semibold text-emerald-300 uppercase">{m.accountScope}</td>
                    <td className="py-2 pr-3">{m.recipientName} ({m.to})</td>
                    <td className="py-2 pr-3 font-medium text-white">{m.subject}</td>
                    <td className="py-2 pr-3">
                      <span className="rounded-md bg-emerald-500/20 border border-emerald-400/40 px-2 py-0.5 text-[11px] text-emerald-200">
                        {m.status === 'sent' ? 'Wysłano SMTP' : 'Gotowy w kolejce'}
                      </span>
                    </td>
                    <td className="py-2 text-slate-400">
                      {new Date(m.createdAt).toLocaleString('pl-PL', { dateStyle: 'short', timeStyle: 'short' })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {tunnels['3000'] && (
        <section className="glass-card p-5 space-y-3 border border-sky-400/40">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">
                Praca Wspólna na 2 Komputery (dr Jan Bujok + Pani Milenka)
              </p>
              <h2 className="mt-1 text-base font-semibold text-white">
                Aktywne adresy HTTPS dla drugiego komputera i telefonów (zamiast localhost:3000)
              </h2>
            </div>
            <span className="rounded-full bg-emerald-500/20 border border-emerald-400/40 px-3 py-1 text-[11px] font-semibold text-emerald-200">
              ● Tunele Aktywne (HTTPS)
            </span>
          </div>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5 text-xs">
            <a
              href={tunnels['3000']}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-white/15 bg-[#172233] p-3 hover:border-sky-300/60 transition block"
            >
              <div className="font-semibold text-sky-200">1. BM Clinic &amp; Admin (:3000) ↗</div>
              <div className="mt-1 truncate font-mono text-[10px] text-slate-300">{tunnels['3000']}</div>
            </a>
            <a
              href={`${tunnels['3022']}/taskkill/index.html?map=scalenie-3016`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-white/15 bg-[#172233] p-3 hover:border-sky-300/60 transition block"
            >
              <div className="font-semibold text-amber-200">2. Drzewo Myśli Live (:3022) ↗</div>
              <div className="mt-1 truncate font-mono text-[10px] text-slate-300">{tunnels['3022']}/taskkill/</div>
            </a>
            <a
              href={`${tunnels['3022']}/vault/`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-white/15 bg-[#172233] p-3 hover:border-sky-300/60 transition block"
            >
              <div className="font-semibold text-indigo-200">3. Chronos Vault (:3022) ↗</div>
              <div className="mt-1 truncate font-mono text-[10px] text-slate-300">{tunnels['3022']}/vault/</div>
            </a>
            <a
              href={`${tunnels['3022']}/lumadepth/`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-white/15 bg-[#172233] p-3 hover:border-sky-300/60 transition block"
            >
              <div className="font-semibold text-amber-300">4. Nakładka LumaDepth 3D ↗</div>
              <div className="mt-1 truncate font-mono text-[10px] text-slate-300">{tunnels['3022']}/lumadepth/</div>
            </a>
            <a
              href={`${tunnels['3030']}/myskincode-tool`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-white/15 bg-[#172233] p-3 hover:border-emerald-300/60 transition block"
            >
              <div className="font-semibold text-emerald-200">5. MySkinCode + QR (:3030) ↗</div>
              <div className="mt-1 truncate font-mono text-[10px] text-slate-300">{tunnels['3030']}/myskincode-tool</div>
            </a>
          </div>
        </section>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard label="Wizyty w tym tygodniu" value={visitsThisWeek} />
        <StatCard label="Przychód (opłacone)" value={`${revenueZl} zł`} />
        <StatCard label="Liczba usług w katalogu" value={cms.services.length} />
        <StatCard label="Oczekujące płatności" value={pendingOrders} />
        <StatCard label="Kontakty ze Strefy Pacjenta" value={patientsCount} />
      </div>

      <section className="glass-card p-5 space-y-4 border border-amber-400/35">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
              Analityka trafności działań i publikacji · Konwersacyjny Model Lekarski AI
            </p>
            <h2 className="mt-1 text-lg font-semibold text-white">
              Pokrycie samokrytycznych fraz pacjentek: {pubSnap.summary.weightedCoveragePct}% ({pubSnap.summary.coveredCount}/{pubSnap.summary.totalKeywords} fraz)
            </h2>
            <p className="text-xs text-slate-300">
              Odsłony artykułów: <strong>{pubSnap.summary.totalViews}</strong> · Kliknięcia ścieżek zabiegowych: <strong>{pubSnap.summary.totalCtaClicks}</strong> ({pubSnap.summary.avgCtrPct}% CTR) · Przejścia do rezerwacji: <strong>{pubSnap.summary.totalBookings}</strong>.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/admin/artykuly-ai"
              className="btn-gold rounded-xl px-4 py-2 text-xs font-bold text-black"
            >
              Otwórz Studio Rozmowy z AI i Publikacji →
            </Link>
            <Link
              href="/blog"
              className="metal-chrome-edge rounded-xl px-3.5 py-2 text-xs font-medium text-slate-100"
            >
              Podgląd Bloga (/blog) ↗
            </Link>
          </div>
        </div>
        {pubSnap.priorityGaps.length > 0 && (
          <div className="text-xs text-slate-300">
            Najważniejsze niepokryte jeszcze frazy pacjentek do rozwinięcia:{' '}
            <strong className="text-amber-200">
              {pubSnap.priorityGaps
                .slice(0, 6)
                .map((g) => `„${g.rawPhrase}” (${g.score})`)
                .join(' · ')}
            </strong>
          </div>
        )}
      </section>

      <section className="glass-card p-5 space-y-4 border border-emerald-400/35">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
              Architektura 3 Odseparowanych Baz Danych · BM Clinic
            </p>
            <h2 className="mt-1 text-lg font-semibold text-white">
              Baza 1 (SEO/AEO) + Baza 2 (Spokojne Gojenie) + Baza 3 (MySkinCode &amp; Model AI)
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href="/myskincode-tool"
              className="metal-chrome-edge rounded-xl px-3.5 py-2 text-xs font-semibold text-emerald-200"
            >
              📱 MySkinCode CDSS ↗
            </a>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/taskkill/index.html?map=scalenie-3016"
              className="metal-chrome-edge rounded-xl px-3.5 py-2 text-xs font-medium text-slate-100"
            >
              🌿 Zaktualizowana Mapa Myśli ↗
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 lg:grid-cols-3 text-xs">
          <div className="rounded-xl border border-white/15 bg-[#172233] p-3.5 space-y-1.5">
            <div className="font-semibold text-amber-300">1. Baza SEO / AEO i Frazy Marketingowe</div>
            <p className="text-slate-200">
              44+ samokrytycznych fraz pacjentek, artykuły AI, CTR i atrybucja rezerwacji bez danych medycznych PII.
            </p>
          </div>

          <div className="rounded-xl border border-white/15 bg-[#172233] p-3.5 space-y-1.5">
            <div className="font-semibold text-sky-300">2. Baza Procesów Gojenia (4 Działy)</div>
            <p className="text-slate-200">
              Osobna baza opieki pozabiegowej (proktologia, flebologia, chirurgia, estetyka): kontakt z Milenką, Pani Jadwiga i wykres 9-dniowy.
            </p>
          </div>

          <div className="rounded-xl border border-white/15 bg-[#172233] p-3.5 space-y-1.5">
            <div className="font-semibold text-emerald-300">3. Baza MySkinCode &amp; Krzywa Uczenia</div>
            <p className="text-slate-200">
              Skany z białą kartką + lupa makro 4× przed i po zabiegu, migracja kodów (G3 → REM-G0), trafność diagnoz i skuteczność energii.
            </p>
          </div>
        </div>
      </section>

      <section className="glass-card p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-semibold text-white">Ostatnie kontakty ze Strefy Pacjenta</h2>
            <p className="text-xs text-slate-300">
              Lekki rejestr loginów i kontaktów pozostawionych przy odblokowaniu materiałów.
            </p>
          </div>
          <Link href="/strefa-pacjenta" className="text-xs font-semibold text-cyan-300 underline">
            Otwórz Strefę Pacjenta ↗
          </Link>
        </div>
        {patientLeads.length === 0 ? (
          <p className="text-sm text-slate-300">
            Brak zapisanych kontaktów — pojawią się tutaj po pierwszym wejściu pacjenta.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-200">
              <thead className="border-b border-white/15 text-slate-400">
                <tr>
                  <th className="py-2 pr-4">Login / pseudonim</th>
                  <th className="py-2 pr-4">Telefon</th>
                  <th className="py-2 pr-4">E-mail</th>
                  <th className="py-2 pr-4">Przeczytane materiały</th>
                  <th className="py-2">Ostatnia aktywność</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {patientLeads.map((lead) => (
                  <tr key={lead.id}>
                    <td className="py-2 pr-4 font-semibold text-white">{lead.login}</td>
                    <td className="py-2 pr-4">{lead.phone || '—'}</td>
                    <td className="py-2 pr-4">{lead.email || '—'}</td>
                    <td className="py-2 pr-4">{lead.viewedMaterials.length}</td>
                    <td className="py-2 text-slate-300">
                      {new Date(lead.lastLoginAt).toLocaleString('pl-PL', {
                        dateStyle: 'short',
                        timeStyle: 'short',
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="glass-card p-5">
      <p className="text-sm text-slate-300">{label}</p>
      <p className="mt-2 text-2xl font-semibold text-white">{value}</p>
    </div>
  );
}
