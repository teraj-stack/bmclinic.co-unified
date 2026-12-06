import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { getCmsState } from '@/lib/cmsStore';
import { listPatientLeads } from '@/lib/patientZoneStore';
import { getPublicationEffectivenessSnapshot } from '@/lib/publicationAnalyticsStore';

export const dynamic = 'force-dynamic';

function startOfWeek() {
  const now = new Date();
  const day = now.getDay() === 0 ? 7 : now.getDay();
  now.setHours(0, 0, 0, 0);
  now.setDate(now.getDate() - day + 1);
  return now;
}

export default async function AdminDashboard() {
  const cms = getCmsState();
  const patientLeads = listPatientLeads(10);
  const pubSnap = getPublicationEffectivenessSnapshot();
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
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Pulpit Administratora & CMS</h1>
          <p className="text-sm opacity-70">
            Zarządzaj usługami, zamówieniami oraz edytuj treści strony na żywo.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/admin/artykuly-ai"
            className="btn-gold rounded-xl px-4 py-2.5 text-sm font-semibold text-black"
          >
            ✨ Analityka Efektywności &amp; Artykuły AI (44 frazy)
          </Link>
          <a
            href="http://localhost:3030/myskincode-tool"
            className="metal-chrome-edge rounded-xl bg-emerald-500/15 px-4 py-2.5 text-sm font-semibold text-emerald-200"
          >
            📱 MySkinCode QR &amp; Kamera 3-Parametrowa ↗
          </a>
          <Link
            href="/?edit=1"
            className="metal-chrome-edge rounded-xl bg-white/5 px-4 py-2.5 text-sm font-medium"
          >
            Edytuj teksty na stronie głównej (Live)
          </Link>
          <Link
            href="/?cms=1"
            className="metal-chrome-edge rounded-xl bg-white/5 px-4 py-2.5 text-sm font-medium"
          >
            Otwórz Szufladę CMS & CLI
          </Link>
          <a
            href="http://localhost:3022/holding"
            className="metal-chrome-edge rounded-xl bg-white/5 px-4 py-2.5 text-sm font-medium"
          >
            Panel Holding (SEO / AEO / Skaner) ↗
          </a>
          <a
            href="http://localhost:3022/vault/"
            className="metal-chrome-edge rounded-xl bg-white/5 px-4 py-2.5 text-sm font-medium"
          >
            Pełny Chronos Vault (/vault/) ↗
          </a>
          <a
            href="http://localhost:3022/taskkill/?map=scalenie-3016"
            className="metal-chrome-edge rounded-xl bg-white/5 px-4 py-2.5 text-sm font-medium"
          >
            Drzewo Raportu Wdrożenia ↗
          </a>
          <a
            href="/superagent"
            className="metal-chrome-edge rounded-xl bg-white/5 px-4 py-2.5 text-sm font-medium"
          >
            Superagent AI Safety ↗
          </a>
          <a
            href="http://localhost:3022/aether/"
            className="metal-chrome-edge rounded-xl bg-white/5 px-4 py-2.5 text-sm font-medium"
          >
            Aether Haptyka (/aether/) ↗
          </a>
          <a
            href="http://localhost:3022/spatial-3d/"
            className="metal-chrome-edge rounded-xl bg-white/5 px-4 py-2.5 text-sm font-medium"
          >
            Spatial 3D Studio (/spatial-3d/) ↗
          </a>
          <a
            href="http://localhost:3022/parallax-3d/"
            className="metal-chrome-edge rounded-xl bg-white/5 px-4 py-2.5 text-sm font-medium"
          >
            Parallax 3D Zdjęcia (/parallax-3d/) ↗
          </a>
          <Link
            href="/admin/magazyn"
            className="metal-chrome-edge rounded-xl bg-white/5 px-4 py-2.5 text-sm font-medium"
          >
            Magazyn &amp; Sklep CML ↗
          </Link>
          <Link
            href="/admin/bezpieczenstwo"
            className="metal-chrome-edge rounded-xl bg-white/5 px-4 py-2.5 text-sm font-medium"
          >
            2FA &amp; Raporty Kliniki ↗
          </Link>
          <a
            href="http://localhost:3022/cml-wilanow/"
            className="metal-chrome-edge rounded-xl bg-white/5 px-4 py-2.5 text-sm font-medium"
          >
            Proktologia 3D (/cml-wilanow/) ↗
          </a>
          <a
            href="/ai-studio-app/"
            className="metal-chrome-edge rounded-xl bg-white/5 px-4 py-2.5 text-sm font-medium"
          >
            AI Studio (/ai-studio-app/) ↗
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard label="Wizyty w tym tygodniu" value={visitsThisWeek} />
        <StatCard label="Przychód (opłacone)" value={`${revenueZl} zł`} />
        <StatCard label="Liczba usług w katalogu" value={cms.services.length} />
        <StatCard label="Oczekujące płatności" value={pendingOrders} />
        <StatCard label="Kontakty ze Strefy Pacjenta" value={patientsCount} />
      </div>

      <section className="glass-card p-5 space-y-4 border border-amber-400/30">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
              Analityka trafności działań i publikacji · Konwersacyjny Model Lekarski AI
            </p>
            <h2 className="mt-1 text-lg font-semibold">
              Pokrycie samokrytycznych fraz pacjentek: {pubSnap.summary.weightedCoveragePct}% ({pubSnap.summary.coveredCount}/{pubSnap.summary.totalKeywords} fraz)
            </h2>
            <p className="text-xs opacity-75">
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
              className="metal-chrome-edge rounded-xl bg-white/5 px-3.5 py-2 text-xs font-medium"
            >
              Podgląd Bloga (/blog) ↗
            </Link>
          </div>
        </div>
        {pubSnap.priorityGaps.length > 0 && (
          <div className="text-xs opacity-80">
            Najważniejsze niepokryte jeszcze frazy pacjentek do rozwinięcia:{' '}
            <strong>
              {pubSnap.priorityGaps
                .slice(0, 6)
                .map((g) => `„${g.rawPhrase}” (${g.score})`)
                .join(' · ')}
            </strong>
          </div>
        )}
      </section>

      <section className="glass-card p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-semibold">Ostatnie kontakty ze Strefy Pacjenta</h2>
            <p className="text-xs opacity-70">
              Lekki rejestr loginów i kontaktów pozostawionych przy odblokowaniu materiałów.
            </p>
          </div>
          <Link href="/strefa-pacjenta" className="text-xs font-semibold underline">
            Otwórz Strefę Pacjenta ↗
          </Link>
        </div>
        {patientLeads.length === 0 ? (
          <p className="text-sm opacity-70">
            Brak zapisanych kontaktów — pojawią się tutaj po pierwszym wejściu pacjenta.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-white/10 opacity-70">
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
                    <td className="py-2 pr-4 font-semibold">{lead.login}</td>
                    <td className="py-2 pr-4">{lead.phone || '—'}</td>
                    <td className="py-2 pr-4">{lead.email || '—'}</td>
                    <td className="py-2 pr-4">{lead.viewedMaterials.length}</td>
                    <td className="py-2 opacity-75">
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
      <p className="text-sm opacity-70">{label}</p>
      <p className="mt-2 text-2xl font-semibold">{value}</p>
    </div>
  );
}
