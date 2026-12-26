import ChirurgiaOgolnaLandingClient from '@/components/lp/ChirurgiaOgolnaLandingClient';

export const metadata = {
  title: 'Chirurgia Ogólna — Drobne zabiegi, realna ulga (Warszawa)',
  description:
    'Małoinwazyjna chirurgia ogólna jednego dnia w BM Clinic (ul. Targowa 44, Warszawa): wrastający paznokieć, leczenie ran, znamiona, kaszaki, ropnie i opieka po zabiegu.',
  alternates: { canonical: '/lp/chirurgia-ogolna' },
};

export default function LpChirurgiaOgolnaPage() {
  return <ChirurgiaOgolnaLandingClient />;
}
