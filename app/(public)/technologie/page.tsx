import type { Metadata } from 'next';
import BmClinicsAiHostClient from '@/components/bmclinics-ai/BmClinicsAiHostClient';

export const metadata: Metadata = {
  title: '12 Technologii Medycyny Estetycznej — BMClinics.ai',
  description:
    'Przegląd 12 certyfikowanych technologii laserowych i estetycznych w BM Clinic Warszawa: działanie, wskazania i bezpieczeństwo zabiegów.',
  alternates: { canonical: '/technologie' },
};

export default function TechnologiePage() {
  return <BmClinicsAiHostClient initialRoute="/technologie" />;
}
