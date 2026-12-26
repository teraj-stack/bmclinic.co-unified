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
    title: `${label} — Wskazania i Terapie Skóry`,
    description: `Diagnostyka i leczenie wskazania: ${label} w BM Clinic Warszawa. Indywidualny plan zabiegów laserowych i opieka lekarza.`,
    alternates: { canonical: `/wskazania/${slug}` },
  };
}

export default async function WskazaniaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <BmClinicsAiHostClient initialRoute={`/wskazania/${slug}`} />;
}
