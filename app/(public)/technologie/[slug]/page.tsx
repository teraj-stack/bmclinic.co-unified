import type { Metadata } from 'next';
import BmClinicsAiHostClient from '@/components/bmclinics-ai/BmClinicsAiHostClient';

function formatSlug(slug: string): string {
  return slug
    .split('-')
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const label = formatSlug(slug);
  return {
    title: `${label} — Technologia Laserowa i Estetyczna`,
    description: `Szczegóły technologii ${label} w BM Clinic Warszawa (BMClinics.ai): wskazania, bezpieczeństwo zabiegu, przebieg i kwalifikacja lekarska.`,
    alternates: { canonical: `/technologie/${slug}` },
  };
}

export default async function TechnologieDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <BmClinicsAiHostClient initialRoute={`/technologie/${slug}`} />;
}
