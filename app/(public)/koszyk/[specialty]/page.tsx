import { notFound } from 'next/navigation';
import SpecialtyCartClient from '@/components/cart/SpecialtyCartClient';
import {
  SPECIALTY_CONFIGS,
  SPECIALTY_SLUGS,
  isSpecialtySlug,
} from '@/lib/specialtyBookingConfig';

export const dynamic = 'force-dynamic';

export function generateStaticParams() {
  return SPECIALTY_SLUGS.map((specialty) => ({ specialty }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ specialty: string }>;
}) {
  const { specialty } = await params;
  if (!isSpecialtySlug(specialty)) {
    return { title: 'Koszyk', robots: { index: false, follow: false } };
  }
  const cfg = SPECIALTY_CONFIGS[specialty];
  return {
    title: cfg.cartTitle,
    description: `Koszyk i płatności online dla poradni: ${cfg.label} w BM Clinic Warszawa.`,
    alternates: {
      canonical: `/koszyk/${specialty}`,
    },
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function SpecialtyKoszykPage({
  params,
}: {
  params: Promise<{ specialty: string }>;
}) {
  const { specialty } = await params;
  if (!isSpecialtySlug(specialty)) {
    notFound();
  }

  return <SpecialtyCartClient specialty={specialty} />;
}
