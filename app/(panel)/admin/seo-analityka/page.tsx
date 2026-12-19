import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { getCmsState } from '@/lib/cmsStore';
import { listPatientLeads } from '@/lib/patientZoneStore';
import { getPublicationEffectivenessSnapshot } from '@/lib/publicationAnalyticsStore';
import { getAutomationSummary } from '@/lib/patientAutomationStore';
import AdminCoreTreePanel from '@/components/admin/AdminCoreTreePanel';
import AdminGscChartsPanel from '@/components/admin/AdminGscChartsPanel';
import PatientFlowMindMap from '@/components/analytics/PatientFlowMindMap';

export const dynamic = 'force-dynamic';

function startOfWeek() {
  const now = new Date();
  const day = now.getDay() === 0 ? 7 : now.getDay();
  now.setHours(0, 0, 0, 0);
  now.setDate(now.getDate() - day + 1);
  return now;
}

export default async function AdminSeoAnalyticsPage() {
  const cms = getCmsState();
  const patientLeads = listPatientLeads(10);
  const pubSnap = getPublicationEffectivenessSnapshot();
  const automation = getAutomationSummary();

  let visitsThisWeek = cms.visits.filter((v) => v.status !== 'CANCELLED').length;
  let paidGrosze = cms.orders
    .filter((o) => o.status === 'PAID')
    .reduce((acc, o) => acc + o.amountGrosze, 0);
  let patientsCount = patientLeads.length;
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
      visitsThisWeek = dbVisits;
      paidGrosze = dbRevenue._sum.amountGrosze ?? 0;
      patientsCount = Math.max(dbPatients, patientLeads.length);
      pendingOrders = dbPending;
    } catch {
      // Fallback to CMS state when DB is unreachable
    }
  }

  const revenueZl = Number((paidGrosze / 100).toFixed(2));

  return (
    <div className="gsc-neon-canvas space-y-8 text-[#f8fafc]">
      <div className="gsc-neon-stage relative overflow-hidden rounded-3xl p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
          style={{
            background: 'linear-gradient(90deg, #00e5ff 0%, #3b82f6 38%, #ec4899 75%, #ff1e56 100%)',
          }}
        />
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#00e5ff]">
            Google Search Control · Centrum Analizy Danych BM Clinic
          </p>
          <h1 className="mt-1 font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-white">
            Wykresy Spektrum SEO, Przepływy Pacjenta i Drzewo Rdzenia 3D
          </h1>
          <p className="mt-1.5 text-sm text-slate-300">
            Pokrycie fraz pacjentek:{' '}
            <strong className="text-[#00e5ff]">{pubSnap.summary.weightedCoveragePct}%</strong> ({pubSnap.summary.coveredCount}/{pubSnap.summary.totalKeywords}) · Odsłony artykułów:{' '}
            <strong className="text-white">{pubSnap.summary.totalViews}</strong> · Rezerwacje z treści:{' '}
            <strong className="text-[#f472b6]">{pubSnap.summary.totalBookings}</strong>.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/admin/artykuly-ai"
            className="gsc-neon-cta rounded-xl px-4 py-2 text-xs font-bold transition"
          >
            Artykuły AI ({pubSnap.summary.totalKeywords} fraz) →
          </Link>
          <Link
            href="/blog"
            className="gsc-neon-btn rounded-xl px-3.5 py-2 text-xs font-semibold transition"
          >
            Blog &amp; Wiedza ↗
          </Link>
        </div>
      </div>

      <AdminGscChartsPanel />

      <AdminCoreTreePanel
        liveMetrics={{
          visitsThisWeek,
          patientsCount,
          servicesCount: cms.services.length,
          pendingOrders,
          revenueZl,
          outboxCount: automation.outboxCount,
          scheduledRemindersCount: automation.scheduledRemindersCount,
          weightedCoveragePct: pubSnap.summary.weightedCoveragePct,
          coveredCount: pubSnap.summary.coveredCount,
          totalKeywords: pubSnap.summary.totalKeywords,
          totalViews: pubSnap.summary.totalViews,
          totalCtaClicks: pubSnap.summary.totalCtaClicks,
          avgCtrPct: pubSnap.summary.avgCtrPct,
          totalBookings: pubSnap.summary.totalBookings,
        }}
      />

      <PatientFlowMindMap />
    </div>
  );
}
