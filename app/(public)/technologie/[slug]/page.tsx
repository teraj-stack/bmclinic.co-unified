import type { Metadata } from 'next';
import BmClinicsAiHostClient from '@/components/bmclinics-ai/BmClinicsAiHostClient';
import aestheticTechnologiesData from '@/lib/lovable/aestheticTechnologies.json';

interface AestheticTechMeta {
  slug: string;
  name: string;
  shortDesc: string;
}

const TECH_MAP = new Map<string, AestheticTechMeta>(
  (aestheticTechnologiesData as AestheticTechMeta[]).map((item) => [item.slug, item])
);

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
  const tech = TECH_MAP.get(slug);
  if (tech) {
    const cleanName = tech.name.replace(/\s*\n\s*/g, ' ');
    return {
      title: `${cleanName} Warszawa — Technologia BMClinics.ai`,
      description: `${tech.shortDesc} Kwalifikacja lekarska, bezpieczeństwo zabiegu i cennik w BM Clinic Warszawa (ul. Targowa 44).`,
      alternates: { canonical: `/technologie/${slug}` },
    };
  }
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
