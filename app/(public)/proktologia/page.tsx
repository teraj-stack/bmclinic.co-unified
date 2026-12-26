import type { Metadata } from 'next';
import { getServicesByCategory } from '@/lib/servicesCatalog';
import ProktologiaFullPage from '@/components/proktologia/ProktologiaFullPage';

export const metadata: Metadata = {
  title: 'Proktologia i Hemoroidy Warszawa',
  description:
    'Poradnia proktologiczna Warszawa (ul. Targowa 44): konsultacja, anoskopia, gumkowanie Barrona, laserowe leczenie hemoroidów (LHP), przetok i szczeliny.',
  alternates: { canonical: '/proktologia' },
};

export default async function ProktologiaPage() {
  const services = await getServicesByCategory('proktologia');
  return <ProktologiaFullPage services={services} />;
}
