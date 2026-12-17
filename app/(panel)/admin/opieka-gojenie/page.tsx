import type { Metadata } from 'next';
import { getHealingCareSnapshot } from '@/lib/healingCareStore';
import AdminHealingCareClient from '@/components/admin/AdminHealingCareClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Bezpieczne gojenie PRO — Kokpit Opieki Milenki (iOS / Android) | BM Clinic',
  manifest: '/manifest-milenka.json',
  appleWebApp: {
    capable: true,
    title: 'Milenka Care',
    statusBarStyle: 'black-translucent',
  },
  icons: {
    icon: '/brand/icons/milenka-192.png',
    apple: '/brand/icons/milenka-apple-touch.png',
  },
};

export default function AdminHealingCarePage() {
  const snap = getHealingCareSnapshot();
  return (
    <AdminHealingCareClient
      initialSummary={snap.summary}
      initialJourneys={snap.journeys}
      initialCheckIns={snap.checkIns}
      initialCalls={snap.phoneCalls}
      initialWoundCareLogs={snap.woundCareLogs}
      initialWoundPhotos={snap.woundPhotos}
    />
  );
}
