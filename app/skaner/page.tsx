import type { Metadata } from 'next';
import ClinicalQuickScanner from '@/components/scanner/ClinicalQuickScanner';

export const metadata: Metadata = {
  title: 'Skaner Kliniczny MySkinCode · Skóra, Rany i Retencja Płynów | BM Clinic',
  description:
    'Kompaktowy, bezpośredni skaner kamerowy BM Clinic z kontrolą oświetlenia, balansu bieli, ostrości i dystansu: analiza skóry MSC-MATRIX, 6-parametrowa ocena ran oraz poranny/wieczorny pomiar obrzęków kończyn dolnych i talii.',
};

export default function SkanerPage() {
  return <ClinicalQuickScanner />;
}
