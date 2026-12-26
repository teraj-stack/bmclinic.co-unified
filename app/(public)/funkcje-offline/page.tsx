import type { Metadata } from 'next';
import BmClinicsAiHostClient from '@/components/bmclinics-ai/BmClinicsAiHostClient';

export const metadata: Metadata = {
  title: 'Funkcje Offline & Demonstracje AI — BMClinics.ai',
  description:
    'Tryb offline i techniczne demonstracje narzędzi AI BMClinics.ai dla zespołu i testów klinicznych BM Clinic.',
  alternates: { canonical: '/funkcje-offline' },
  robots: { index: false, follow: false },
};

export default function FunkcjeOfflinePage() {
  return <BmClinicsAiHostClient initialRoute="/funkcje-offline" />;
}
