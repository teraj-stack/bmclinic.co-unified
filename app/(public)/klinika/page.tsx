import type { Metadata } from 'next';

export { dynamic, default } from '@/app/page';

export const metadata: Metadata = {
  title: 'O Klinice — Warszawa (ul. Targowa 44)',
  description:
    'Poznaj BM Clinic w Warszawie przy ul. Targowej 44: zakres opieki w proktologii, flebologii, chirurgii ogólnej i medycynie estetycznej oraz standardy bezpieczeństwa.',
  alternates: {
    canonical: '/klinika',
  },
};
