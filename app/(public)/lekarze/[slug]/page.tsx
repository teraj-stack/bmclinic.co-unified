import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import BmClinicsAiHostClient from '@/components/bmclinics-ai/BmClinicsAiHostClient';

const KNOWN_DOCTORS: Record<string, { name: string; title: string; description: string }> = {
  'jan-bujok': {
    name: 'dr Jan Bujok',
    title: 'dr Jan Bujok — Chirurg, Proktolog, Flebolog',
    description:
      'Profil dr. Jana Bujoka w BM Clinic Warszawa (ul. Targowa 44): proktologia laserowa, flebologia i USG Doppler żył, chirurgia ogólna i medycyna estetyczna.',
  },
  'dr-jan-bujok': {
    name: 'dr Jan Bujok',
    title: 'dr Jan Bujok — Chirurg, Proktolog, Flebolog',
    description:
      'Profil dr. Jana Bujoka w BM Clinic Warszawa (ul. Targowa 44): proktologia laserowa, flebologia i USG Doppler żył, chirurgia ogólna i medycyna estetyczna.',
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = KNOWN_DOCTORS[slug];
  if (!doc) {
    return {
      title: 'Nie znaleziono profilu lekarza',
      robots: { index: false, follow: false },
    };
  }
  return {
    title: doc.title,
    description: doc.description,
    alternates: { canonical: '/lekarze/jan-bujok' },
  };
}

export default async function LekarzeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!KNOWN_DOCTORS[slug]) {
    notFound();
  }
  return <BmClinicsAiHostClient initialRoute={`/lekarze/${slug}`} />;
}
