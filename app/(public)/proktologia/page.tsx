import type { Metadata } from 'next';
import { getServicesByCategory } from '@/lib/servicesCatalog';
import ProktologiaFullPage from '@/components/proktologia/ProktologiaFullPage';

export const metadata: Metadata = {
  title: 'Proktologia Warszawa — Dr Jan Bujok',
  description:
    'Poradnia proktologiczna w Warszawie (ul. Targowa 44): spokojna konsultacja, anoskopia, rektoskopia, laserowe leczenie hemoroidów (LHP), przetoki (FiLaC), torbieli włosowej (SiLaC) i szczeliny odbytu.',
  alternates: { canonical: '/proktologia' },
};

export default async function ProktologiaPage() {
  const services = await getServicesByCategory('proktologia');
  return <ProktologiaFullPage services={services} />;
}
