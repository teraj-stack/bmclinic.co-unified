import { getShopInventory, summarizeInventory } from '@/lib/shopInventoryStore';
import { getClinicalBomState } from '@/lib/clinicalBomStore';
import InventoryManagerClient from '@/components/admin/InventoryManagerClient';
import ClinicalBomPanel from '@/components/admin/ClinicalBomPanel';

export const dynamic = 'force-dynamic';

export default function AdminInventoryPage() {
  const products = getShopInventory();
  const summary = summarizeInventory(products);
  const bomState = getClinicalBomState();

  return (
    <>
      <ClinicalBomPanel initialState={bomState} />
      <InventoryManagerClient initialProducts={products} initialSummary={summary} />
    </>
  );
}
