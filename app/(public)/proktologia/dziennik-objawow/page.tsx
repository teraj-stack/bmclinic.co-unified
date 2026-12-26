import type { Metadata } from 'next';
import SymptomDiaryClient from '@/components/proktologia/SymptomDiaryClient';

export const metadata: Metadata = {
  title: 'Podsumowanie objawów przed konsultacją proktologiczną',
  description:
    'Interaktywna aplikacja BM Clinic, w której przed wizytą uporządkujesz i podsumujesz objawy proktologiczne (ból, krwawienie, czas trwania, leki) oraz zapiszesz notatkę na swoim profilu w Strefie Pacjenta.',
  alternates: { canonical: '/proktologia/dziennik-objawow' },
};

export default function ProktologiaSymptomDiaryPage() {
  return <SymptomDiaryClient />;
}
