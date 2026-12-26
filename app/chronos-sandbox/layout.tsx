import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Chronos Sandbox — Środowisko Testowe',
  description: 'Wewnętrzne środowisko testowe modułu Chronos BM Clinic.',
  alternates: { canonical: '/chronos-sandbox' },
  robots: { index: false, follow: false },
};

export default function ChronosSandboxLayout({ children }: { children: ReactNode }) {
  return children;
}
