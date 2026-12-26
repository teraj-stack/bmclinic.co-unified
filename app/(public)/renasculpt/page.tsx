import type { Metadata } from 'next';
import BmClinicsAiHostClient from '@/components/bmclinics-ai/BmClinicsAiHostClient';

export const metadata: Metadata = {
  title: 'RenaSculpt — Modelowanie Sylwetki — BMClinics.ai',
  description:
    'RenaSculpt w BM Clinic Warszawa: nieinwazyjne modelowanie sylwetki i wzmacnianie mięśni pod nadzorem specjalistów medycyny estetycznej.',
  alternates: { canonical: '/renasculpt' },
};

export default function RenasculptPage() {
  return <BmClinicsAiHostClient initialRoute="/renasculpt" />;
}
