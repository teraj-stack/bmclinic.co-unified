import type { Metadata } from 'next';
import { getServicesByCategory } from '@/lib/servicesCatalog';
import ProktologiaFullPage from '@/components/proktologia/ProktologiaFullPage';

export const metadata: Metadata = {
  title: 'Proktologia i Leczenie Hemoroidów Warszawa — Dr Jan Bujok',
  description:
    'Poradnia proktologiczna i lekarz od hemoroidów w Warszawie (ul. Targowa 44): spokojna konsultacja, anoskopia, gumkowanie hemoroidów metodą Barrona, laserowe leczenie hemoroidów (LHP), hemoroidy zewnętrzne, przetoki (FiLaC) i szczelina odbytu.',
  alternates: { canonical: '/proktologia' },
};

export default async function ProktologiaPage() {
  const services = await getServicesByCategory('proktologia');
  return <ProktologiaFullPage services={services} />;
}
