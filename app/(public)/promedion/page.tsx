import LandingFrame from '@/components/landing/LandingFrame';

export const metadata = {
  title: 'BM Clinic — Infrastruktura Medycyny Przyszłości',
  description: 'BM Clinic — zaawansowana infrastruktura medyczna, laseroterapia i standardy bezpieczeństwa pacjentów w Warszawie.',
  alternates: { canonical: '/promedion' },
};

export default function BmClinicLegacyPage() {
  return <LandingFrame title="BM Clinic" src="/landing/promedion.html" badge="Stabilized Landing" />;
}
