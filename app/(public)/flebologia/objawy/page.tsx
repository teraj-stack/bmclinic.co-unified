import type { Metadata } from 'next';
import FlebologiaSymptomApp from '@/components/flebologia/FlebologiaSymptomApp';

export const metadata: Metadata = {
  title: 'Co Cię niepokoi? — Aplikacja Objawów Flebologicznych',
  description:
    'Wskaż objaw flebologiczny (widoczne naczynka, obrzęki, ból i ciężkość nóg, skurcze), aby sprawdzić możliwe przyczyny i zalecane badanie USG Doppler w BM Clinic.',
  alternates: { canonical: '/flebologia/objawy' },
};

export default function FlebologiaObjawyPage() {
  return <FlebologiaSymptomApp />;
}
