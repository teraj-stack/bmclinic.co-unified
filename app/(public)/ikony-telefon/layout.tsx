import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Podgląd ikon mobilnych — Narzędzie Wewnętrzne',
  description: 'Wewnętrzny podgląd zestawu ikon mobilnych BM Clinic.',
  alternates: { canonical: '/ikony-telefon' },
  robots: { index: false, follow: false },
};

export default function IkonyTelefonLayout({ children }: { children: ReactNode }) {
  return children;
}
