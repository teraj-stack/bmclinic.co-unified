import { getShopInventory, summarizeInventory } from '@/lib/shopInventoryStore';
import InventoryManagerClient from '@/components/admin/InventoryManagerClient';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Magazyn i Sklep CML',
  description: 'Zarządzanie stanem magazynowym SKU, zestawami pooperacyjnymi, estetyką i cennikiem BM Clinic.',
  alternates: { canonical: '/magazyn' },
  robots: { index: false, follow: false },
};

export default function PublicInventoryPage() {
  const products = getShopInventory();
  const summary = summarizeInventory(products);

  return (
    <div
      className="min-h-screen bg-[#0a0908] text-[#f5f4f1]"
      style={{
        backgroundImage:
          'radial-gradient(900px 420px at 18% 0%, rgba(196, 168, 116, 0.12), transparent 62%), radial-gradient(760px 420px at 88% 8%, rgba(45, 212, 191, 0.08), transparent 60%)',
      }}
    >
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-10">
        <InventoryManagerClient initialProducts={products} initialSummary={summary} />
      </main>
    </div>
  );
}
