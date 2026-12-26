import BmClinicsAiHostClient from '@/components/bmclinics-ai/BmClinicsAiHostClient';

export const metadata = {
  title: 'Diagnostyka Skóry Warszawa — BMClinics.ai',
  description: 'Kompleksowa diagnostyka skóry w Warszawie (BM Clinic / BMClinics.ai): obrazowanie, ocena naczyń i przebarwień oraz indywidualny plan zabiegowy.',
  alternates: { canonical: '/diagnostyka-skory-warszawa' },
};

export default function DiagnostykaSkoryPage() {
  return <BmClinicsAiHostClient initialRoute="/diagnostyka-skory-warszawa" />;
}
