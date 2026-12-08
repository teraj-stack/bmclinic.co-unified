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

  const revenueZl = Number((paidGrosze / 100).toFixed(2));

  return (
    <div className="shop-graphite-canvas space-y-8 text-[#f1f3f5]">
      <div className="shop-alu-card rounded-3xl p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#e7c667]">
            Google Search Control · Centrum Analizy Danych BM Clinic
          </p>
          <h1 className="mt-1 font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-white">
            Google Search Control: Drzewo Rdzenia 3D &amp; Wykresy SEO / AEO
          </h1>
          <p className="mt-1 text-sm text-slate-300">
            Pokrycie fraz pacjentek: <strong className="text-[#e7c667]">{pubSnap.summary.weightedCoveragePct}%</strong> ({pubSnap.summary.coveredCount}/{pubSnap.summary.totalKeywords}) · Odsłony artykułów: <strong className="text-white">{pubSnap.summary.totalViews}</strong> · Rezerwacje z treści: <strong className="text-[#e7c667]">{pubSnap.summary.totalBookings}</strong>.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/admin/artykuly-ai"
            className="shop-gold-cta rounded-xl px-3.5 py-2 text-xs font-bold transition hover:brightness-105"
          >
            Artykuły AI (44 frazy) →
          </Link>
          <Link
            href="/blog"
            className="shop-alu-btn rounded-xl px-3.5 py-2 text-xs font-medium transition"
          >
            Blog &amp; Wiedza ↗
          </Link>
        </div>
      </div>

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

      <AdminGscChartsPanel />
    </div>
  );
}
