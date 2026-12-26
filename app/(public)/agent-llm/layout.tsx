import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Agent LLM — Narzędzie Wewnętrzne',
  description: 'Wewnętrzne środowisko robocze agenta LLM w ekosystemie BM Clinic.',
  alternates: { canonical: '/agent-llm' },
  robots: { index: false, follow: false },
};

export default function AgentLlmLayout({ children }: { children: ReactNode }) {
  return children;
}
