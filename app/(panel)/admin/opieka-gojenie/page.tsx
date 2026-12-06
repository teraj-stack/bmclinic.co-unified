import { getHealingCareSnapshot } from '@/lib/healingCareStore';
import AdminHealingCareClient from '@/components/admin/AdminHealingCareClient';

export const dynamic = 'force-dynamic';

export default function AdminHealingCarePage() {
  const snap = getHealingCareSnapshot();
  return (
    <AdminHealingCareClient
      initialSummary={snap.summary}
      initialJourneys={snap.journeys}
      initialCheckIns={snap.checkIns}
      initialCalls={snap.phoneCalls}
      initialWoundCareLogs={snap.woundCareLogs}
    />
  );
}
