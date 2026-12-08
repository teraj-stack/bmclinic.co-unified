import { processDueVisitReminders } from '@/lib/patientEmailTemplates';
import AdminRosettesPanel from '@/components/admin/AdminRosettesPanel';

export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
  // Cichy automatyczny trigger przypomnień 24h w tle (nie obciąża UI)
  await processDueVisitReminders().catch(() => {});

  return <AdminRosettesPanel />;
}
