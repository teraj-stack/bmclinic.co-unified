import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Spokojna wizyta proktologiczna',
  description:
    'Landing Jana Bujoka — chirurg, specjalista chirurgii ogólnej, flebolog, proktolog. Od objawu do planu leczenia. Spokojna rozmowa, krótkie badanie w pozycji bocznej, indywidualne metody laserowe.',
};

export default function CmlLayout({ children }: { children: React.ReactNode }) {
  return <div style={{ ['--font-cml-display' as string]: "'BM Serif', 'Cormorant Garamond', Georgia, serif" }}>{children}</div>;
}
