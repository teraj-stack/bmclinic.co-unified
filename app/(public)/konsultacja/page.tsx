import type { Metadata } from 'next';
import BmClinicsAiHostClient from '@/components/bmclinics-ai/BmClinicsAiHostClient';

export const metadata: Metadata = {
  title: 'Konsultacja Estetyczna — BMClinics.ai',
  description:
    'Konsultacja lekarza medycyny estetycznej w BM Clinic Warszawa: diagnostyka skóry, plan zabiegowy i bezpieczna kwalifikacja do laseroterapii.',
  alternates: { canonical: '/konsultacja' },
};

export default function KonsultacjaPage() {
  return <BmClinicsAiHostClient initialRoute="/konsultacja" />;
}
