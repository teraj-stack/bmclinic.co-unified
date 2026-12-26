import LandingFrame from '@/components/landing/LandingFrame';

export const metadata = {
  title: 'BMSolutions.ai — Infrastruktura Kliniki Przyszłości',
  description: 'BMSolutions.ai — nowoczesna infrastruktura cyfrowa i medyczna kliniki BM Clinic w Warszawie.',
  alternates: { canonical: '/bmsolutions' },
};

export default function BmSolutionsPage() {
  return <LandingFrame title="BMSolutions.ai" src="/landing/bmsolutions.html" badge="Stabilized Landing" />;
}
