import type { Metadata } from 'next';
import BmClinicsAiHostClient from '@/components/bmclinics-ai/BmClinicsAiHostClient';

export const metadata: Metadata = {
  title: 'Potrzeby Skóry i Pacjentów — BMClinics.ai',
  description:
    'Dobór terapii do indywidualnych potrzeb skóry w BM Clinic Warszawa: przebarwienia, rumień, utrata jędrności, zmarszczki i regeneracja.',
  alternates: { canonical: '/potrzeby' },
};

export default function PotrzebyPage() {
  return <BmClinicsAiHostClient initialRoute="/potrzeby" />;
}
