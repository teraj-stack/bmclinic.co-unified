import { notFound } from 'next/navigation';
import { getServicesCatalog } from '@/lib/servicesCatalog';
import { getShopInventory } from '@/lib/shopInventoryStore';
import SpecialtyStoreStandardView from '@/components/shop/SpecialtyStoreStandardView';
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
    return { title: 'Rezerwacja i płatności online' };
  }
  const cfg = SPECIALTY_CONFIGS[specialty];
  return {
    title: `Rezerwacja i pakiety — ${cfg.shortLabel}`,
    description: cfg.shopSubtitle,
    alternates: {
      canonical: `/rezerwacja/${specialty}`,
    },
  };
}

export default async function SpecialtyRezerwacjaPage({
  params,
}: {
  params: Promise<{ specialty: string }>;
}) {
  const { specialty } = await params;
  if (!isSpecialtySlug(specialty)) {
    notFound();
  }

  const [services, cmlInventory] = await Promise.all([
    getServicesCatalog(),
    Promise.resolve(getShopInventory()),
  ]);

  return (
    <SpecialtyStoreStandardView
      specialty={specialty}
      services={services}
      cmlInventory={cmlInventory}
    />
  );
}
