import type { Metadata } from 'next';
import BmClinicsAiHostClient from '@/components/bmclinics-ai/BmClinicsAiHostClient';

export const metadata: Metadata = {
  title: 'Bezpieczeństwo Zabiegów Laserowych — BMClinics.ai',
  description:
    'Standardy bezpieczeństwa zabiegów laserowych i medycyny estetycznej w BM Clinic Warszawa: kwalifikacja lekarska, dobór parametrów i opieka pozabiegowa.',
  alternates: { canonical: '/bezpieczenstwo-zabiegow-laserowych' },
};

export default function BezpieczenstwoLaserowPage() {
  return <BmClinicsAiHostClient initialRoute="/bezpieczenstwo-zabiegow-laserowych" />;
}
