import LandingFrame from '@/components/landing/LandingFrame';

export const metadata = {
  title: 'Dla Milenki ♥ — Interaktywna Laurka BM Clinic',
  description: 'Okolicznościowa strona interaktywna BM Clinic.',
  alternates: { canonical: '/laurka' },
  robots: { index: false, follow: false },
};

export default function LaurkaPage() {
  return (
    <LandingFrame
      title="Laurka dla Milenki ♥"
      src="/landing/laurka-milenki.html"
      badge="Stabilized Bundle"
    />
  );
}
