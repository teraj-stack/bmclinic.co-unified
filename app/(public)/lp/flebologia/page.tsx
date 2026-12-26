import type { Metadata } from 'next';
import FlebologiaLandingClient from '@/components/lp/FlebologiaLandingClient';

export const metadata: Metadata = {
  title: 'Flebologia i USG Doppler Żył — dr Jan Bujok (Warszawa)',
  description:
    'Badanie USG Duplex Doppler żył, laserowe leczenie żylaków EVLT, zamykanie pajączków CLaCS i skleroterapia w BM Clinic (ul. Targowa 44, Warszawa).',
  alternates: { canonical: '/lp/flebologia' },
};

export default function LpFlebologiaPage() {
  return <FlebologiaLandingClient />;
}
