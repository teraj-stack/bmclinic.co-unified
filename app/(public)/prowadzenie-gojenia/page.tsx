import type { Metadata } from 'next';
import PostOpCareLandingAndApp from '@/components/healing/PostOpCareLandingAndApp';

export const metadata: Metadata = {
  title: 'SafeHeal (Spokojne Gojenie) — Aplikacja Opieki Pozabiegowej | BM Clinic',
  description:
    'SafeHeal — przeglądarkowa aplikacja mobilna opieki pozabiegowej BM Clinic połączona z bazą danych kliniki (PL / EN). Tarcza 10:10, Pani Jadwiga, kalendarz 9 dni i kontakt z Panią Milenką.',
  manifest: '/manifest-safeheal.json',
  appleWebApp: {
    capable: true,
    title: 'SafeHeal',
    statusBarStyle: 'default',
  },
  icons: {
    icon: '/brand/icons/safeheal-192.png',
    apple: '/brand/icons/safeheal-apple-touch.png',
  },
};

export default function ProwadzenieGojeniaPage() {
  return <PostOpCareLandingAndApp />;
}
