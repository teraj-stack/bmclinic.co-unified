import { prisma } from '@/lib/prisma';
import { getCmsState } from '@/lib/cmsStore';
import { getClinicalBomState } from '@/lib/clinicalBomStore';
import OrdersFinancial3DClient from '@/components/admin/OrdersFinancial3DClient';

export const dynamic = 'force-dynamic';

export default async function AdminOrdersPage() {
  const cms = getCmsState();
  const bomState = getClinicalBomState();
  let orders: {
    id: string;
    createdAt: Date;
    customerEmail: string;
    amountGrosze: number;
    status: string;
    items: { quantity: number; service: { name: string } }[];
  }[] = cms.orders.map((o) => ({
    id: o.id,
    createdAt: new Date(o.createdAt),
    customerEmail: o.customerEmail,
    amountGrosze: o.amountGrosze,
    status: o.status,
    items: o.items.map((i) => ({ quantity: i.quantity, service: { name: i.serviceName } })),
  }));

  if (process.env.DATABASE_URL) {
    try {
      const dbOrders = await prisma.order.findMany({
        orderBy: { createdAt: 'desc' },
        include: { items: { include: { service: true } } },
        take: 100,
      });
      if (dbOrders.length > 0) {
        orders = dbOrders;
      }
    } catch {
      // Fallback to CMS orders
    }
  }

  const paidRevenuePln = Math.round(
    orders
      .filter((o) => o.status === 'PAID')
      .reduce((sum, o) => sum + o.amountGrosze, 0) / 100
  );

  return (
    <div className="space-y-6">
      <OrdersFinancial3DClient
        bomState={bomState}
        ordersRevenuePln={paidRevenuePln}
        ordersCount={orders.length}
      />
      <div className="space-y-4">
        <h1 className="text-xl font-semibold">Zamówienia ({orders.length})</h1>
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b" style={{ borderColor: 'var(--border-color)' }}>
            <th className="py-2">Data</th>
            <th>Usługi</th>
            <th>Klient</th>
            <th>Kwota</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id} className="border-b" style={{ borderColor: 'var(--border-color)' }}>
              <td className="py-2">{o.createdAt.toLocaleDateString('pl-PL')}</td>
              <td>{o.items.map((i) => `${i.service.name} ×${i.quantity}`).join(', ')}</td>
              <td>{o.customerEmail}</td>
              <td>{(o.amountGrosze / 100).toFixed(2)} zł</td>
              <td>{statusLabel(o.status)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </div>
  );
}

function statusLabel(status: string) {
  switch (status) {
    case 'PAID':
      return 'Opłacone';
    case 'PENDING':
      return 'Oczekuje';
    case 'FAILED':
      return 'Nieudane';
    default:
      return status;
  }
}
