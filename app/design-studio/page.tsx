import DesignStudioAetherClient from '@/components/design/DesignStudioAetherClient';

export const metadata = {
  title: 'Aether Design Studio — Panel Wewnętrzny',
  description:
    'Wewnętrzne studio projektowe komponentów UI, animacji i szablonów dla zespołu BM Clinic.',
  alternates: { canonical: '/design-studio' },
  robots: { index: false, follow: false },
};

export default function DesignStudioPage() {
  return (
    <main className="min-h-screen bg-[#040a09]">
      <DesignStudioAetherClient />
    </main>
  );
}
