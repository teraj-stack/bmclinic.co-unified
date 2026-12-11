import type { Metadata } from 'next';
import ProktologiaSymptomApp from '@/components/proktologia/ProktologiaSymptomApp';

export const metadata: Metadata = {
  title: 'Co Cię niepokoi? — Aplikacja Objawów Proktologicznych | BM Clinic',
  description:
    'Wskaż objaw proktologiczny (krwawienie, ból, świąd, pieczenie, guzek, wyciek), aby sprawdzić możliwe przyczyny, przebieg wizyty i nowoczesne metody laserowe w BM Clinic.',
};

export default function ProktologiaObjawyPage() {
  return <ProktologiaSymptomApp />;
}
