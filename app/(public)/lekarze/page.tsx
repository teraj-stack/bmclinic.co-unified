import BmClinicsAiHostClient from '@/components/bmclinics-ai/BmClinicsAiHostClient';

export const metadata = {
  title: 'Zespół Lekarski — dr Jan Bujok — BMClinics.ai',
  description: 'Zespół lekarski BM Clinic Warszawa — dr Jan Bujok i specjaliści proktologii, flebologii, chirurgii ogólnej oraz medycyny estetycznej.',
  alternates: { canonical: '/lekarze' },
};

export default function LekarzePublicPage() {
  return <BmClinicsAiHostClient initialRoute="/lekarze" />;
}
