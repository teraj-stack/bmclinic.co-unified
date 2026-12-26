import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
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

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tech = TECH_MAP.get(slug);
  if (!tech) {
    return {
      title: 'Nie znaleziono technologii',
      robots: { index: false, follow: false },
    };
  }
  const cleanName = tech.name.replace(/\s*\n\s*/g, ' ').trim();
  const shortDesc = tech.shortDesc.replace(/\s+/g, ' ').trim();
  const fullDesc = `${shortDesc} Kwalifikacja lekarska i zabiegi w BM Clinic Warszawa.`.slice(0, 158);
  return {
    title: `${cleanName} — Warszawa`,
    description: fullDesc,
    alternates: { canonical: `/technologie/${slug}` },
  };
}

export default async function TechnologieDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!TECH_MAP.has(slug)) {
    notFound();
  }
  return <BmClinicsAiHostClient initialRoute={`/technologie/${slug}`} />;
}
