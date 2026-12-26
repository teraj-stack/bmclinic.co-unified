import type { Metadata } from 'next';
import FlebologiaFullPage from '@/components/flebologia/FlebologiaFullPage';

export const metadata: Metadata = {
  title: 'Flebologia Warszawa — Dr Jan Bujok',
  description:
    'Poradnia flebologiczna Warszawa (ul. Targowa 44): USG Duplex Doppler żył, laserowe leczenie żylaków (EVLT), zamykanie pajączków CLaCS i skleroterapia.',
  alternates: {
    canonical: '/flebologia',
  },
};

export default function FlebologiaMainPage() {
  return <FlebologiaFullPage />;
}
