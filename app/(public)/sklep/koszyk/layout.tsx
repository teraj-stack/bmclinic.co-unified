import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Koszyk zabiegów i płatności online',
  description: 'Podsumowanie koszyka usług i zabiegów medycznych wybranych do opłacenia online w BM Clinic.',
  alternates: { canonical: '/sklep/koszyk' },
  robots: { index: false, follow: false },
};

export default function SklepKoszykLayout({ children }: { children: ReactNode }) {
  return children;
}
