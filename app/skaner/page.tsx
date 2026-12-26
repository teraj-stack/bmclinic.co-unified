import type { Metadata } from 'next';
import ClinicalQuickScanner from '@/components/scanner/ClinicalQuickScanner';

export const metadata: Metadata = {
  title: 'Skaner Kliniczny MySkinCode · Skóra, Rany i Retencja Płynów',
  description:
    'Kompaktowy, bezpośredni skaner kamerowy BM Clinic z kontrolą oświetlenia, balansu bieli, ostrości i dystansu: analiza skóry MSC-MATRIX, 6-parametrowa ocena ran oraz poranny/wieczorny pomiar obrzęków kończyn dolnych i talii.',
  alternates: { canonical: '/skaner' },
};

export default async function SkanerPage({
  searchParams,
}: {
  searchParams: Promise<{ mode?: string }>;
}) {
  const sp = await searchParams;
  const raw = (sp?.mode || '').toLowerCase();
  const initialMode =
    raw === 'wound' || raw === 'rany'
      ? 'wound'
      : raw === 'retention' || raw === 'obrzek' || raw === 'obrzeki'
        ? 'retention'
        : 'skin';

  return <ClinicalQuickScanner initialMode={initialMode} />;
}
