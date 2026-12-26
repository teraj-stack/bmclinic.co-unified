import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Logowanie do systemu',
  description: 'Panel logowania do strefy administratora, lekarza oraz CMS BM Clinic Warszawa.',
  alternates: { canonical: '/logowanie' },
  robots: { index: false, follow: false },
};

export default function LogowanieLayout({ children }: { children: ReactNode }) {
  return children;
}
