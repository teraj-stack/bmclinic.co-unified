import type { Metadata } from 'next';

export { dynamic, default } from '@/app/page';

export const metadata: Metadata = {
  title: 'Klinika Chirurgiczna Warszawa',
  description:
    'BM Clinic w Warszawie przy ul. Targowej 44 — proktologia laserowa, flebologia i USG Doppler żył, chirurgia ogólna oraz medycyna estetyczna.',
  robots: {
    index: false,
    follow: true,
  },
};
