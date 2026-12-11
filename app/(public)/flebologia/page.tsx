import type { Metadata } from 'next';
import FlebologiaFullPage from '@/components/flebologia/FlebologiaFullPage';

export const metadata: Metadata = {
  title: 'Flebologia — BM Clinic Warszawa | Dr Jan Bujok',
  description:
    'Poradnia flebologiczna w Warszawie (ul. Targowa 44): badanie USG Duplex Doppler żył, laserowe leczenie żylaków (EVLT), zamykanie pajączków (CLaCS), skleroterapia i miniflebektomia.',
  alternates: {
    canonical: '/flebologia',
  },
};

export default function FlebologiaMainPage() {
  return <FlebologiaFullPage />;
}
