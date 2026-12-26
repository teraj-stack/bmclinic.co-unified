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
    title: `${label} — Zespół Lekarski`,
    description: `Profil lekarza i specjalisty BM Clinic Warszawa (${label}): kwalifikacje, specjalizacja, doświadczenie zabiegowe i rezerwacja konsultacji.`,
    alternates: { canonical: `/lekarze/${slug}` },
  };
}

export default async function LekarzeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <BmClinicsAiHostClient initialRoute={`/lekarze/${slug}`} />;
}
