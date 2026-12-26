import ProktologiaLandingClient from '@/components/lp/ProktologiaLandingClient';

export const metadata = {
  title: 'Proktologia Laserowa — Łatwiej zacząć rozmowę',
  description:
    'Spokojny, przejrzysty Landing Page Proktologii MCML / BM Clinic: ścieżka 6 objawów, przyczynowe metody laserowe, Znieczulenie wiedzą, FAQ i poufny kontakt z koordynatorem.',
  alternates: { canonical: '/lp/proktologia' },
};

export default function LpProktologiaPage() {
  return <ProktologiaLandingClient />;
}
