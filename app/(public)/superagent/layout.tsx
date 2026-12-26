import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Superagent AI Safety SDK — Panel Wewnętrzny',
  description: 'Wewnętrzny panel testowy ochrony promptów Guard i anonimizacji RODO Redact dla BM Clinic.',
  alternates: { canonical: '/superagent' },
  robots: { index: false, follow: false },
};

export default function SuperagentLayout({ children }: { children: ReactNode }) {
  return children;
}
