import BmClinicsAiHostClient from '@/components/bmclinics-ai/BmClinicsAiHostClient';

export const metadata = {
  title: 'Wskazania Kliniczne i Estetyczne — BMClinics.ai',
  description: 'Wskazania kliniczne i estetyczne w BM Clinic Warszawa: przebarwienia, naczynka i rumień, wiotkość owalu twarzy, blizny i regeneracja skóry.',
  alternates: { canonical: '/wskazania' },
};

export default function WskazaniaPage() {
  return <BmClinicsAiHostClient initialRoute="/wskazania" />;
}
