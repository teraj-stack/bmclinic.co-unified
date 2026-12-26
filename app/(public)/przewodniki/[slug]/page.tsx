import { notFound } from 'next/navigation';
import InteractiveGuideClient from '@/components/wiedza/InteractiveGuideClient';
import {
  INTERACTIVE_GUIDES,
  getInteractiveGuideBySlug,
  getInteractiveGuidesByZone,
} from '@/lib/interactiveGuidesData';

export function generateStaticParams() {
  return INTERACTIVE_GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getInteractiveGuideBySlug(slug);
  if (!guide) return { title: 'Interaktywny Przewodnik' };
  return {
    title: guide.title,
    description: guide.subtitle,
    alternates: {
      canonical: `/przewodniki/${slug}`,
    },
  };
}

export default async function InteractiveGuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getInteractiveGuideBySlug(slug);
  if (!guide) {
    notFound();
  }

  const relatedGuides = getInteractiveGuidesByZone(guide.zone).filter(
    (g) => g.slug !== guide.slug
  );

  return <InteractiveGuideClient guide={guide} relatedGuides={relatedGuides} />;
}
