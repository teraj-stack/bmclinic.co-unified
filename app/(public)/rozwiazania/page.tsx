import BmClinicsAiHostClient from '@/components/bmclinics-ai/BmClinicsAiHostClient';

export const metadata = {
  title: 'Rozwiązania Estetyczne — Systematyczna Mapa Problemów',
  description:
    'Usystematyzowany przewodnik rozwiązań medycyny estetycznej BM Clinic: 7 stref anatomicznych z dedykowanymi protokołami bez przypadkowego mieszania wskazań.',
  alternates: { canonical: '/rozwiazania' },
};

export default function RozwiazaniaPage() {
  return <BmClinicsAiHostClient initialRoute="/rozwiazania" />;
}
