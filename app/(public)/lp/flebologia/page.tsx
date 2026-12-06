import type { Metadata } from 'next';
import FlebologiaLandingClient from '@/components/lp/FlebologiaLandingClient';

export const metadata: Metadata = {
  title: 'Flebologia i USG Doppler Żył — Dr Jan Bujok | BM Clinic Warszawa',
  description:
    'Badanie USG Duplex Doppler żył, laserowe leczenie żylaków EVLT, zamykanie pajączków CLaCS i skleroterapia w BM Clinic (ul. Targowa 44, Warszawa).',
};

export default function LpFlebologiaPage() {
  return <FlebologiaLandingClient />;
}
