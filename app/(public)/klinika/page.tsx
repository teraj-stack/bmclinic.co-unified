import type { Metadata } from 'next';

export { dynamic, default } from '@/app/page';

export const metadata: Metadata = {
  title: 'O Klinice — Warszawa (ul. Targowa 44)',
  description:
    'BM Clinic w Warszawie przy ul. Targowej 44: proktologia laserowa, flebologia i USG Doppler, chirurgia ogólna oraz medycyna estetyczna.',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: false,
    follow: true,
  },
};
