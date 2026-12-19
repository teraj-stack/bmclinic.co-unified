'use client';

import dynamic from 'next/dynamic';
import type { ClinicalBomState } from '@/lib/clinicalBomStore';

const FinancialBomForecastWebGL3D = dynamic(
  () => import('@/components/admin/FinancialBomForecastWebGL3D'),
  {
    ssr: false,
    loading: () => (
      <div className="gsc-neon-card flex h-[430px] items-center justify-center rounded-3xl text-xs font-mono text-cyan-200/80">
        Inicjalizacja Prognoz Finansowych 3D WebGL2...
      </div>
    ),
  }
);

export default function OrdersFinancial3DClient({
  bomState,
  ordersRevenuePln,
  ordersCount,
}: {
  bomState: ClinicalBomState;
  ordersRevenuePln: number;
  ordersCount: number;
}) {
  return (
    <FinancialBomForecastWebGL3D
      bomState={bomState}
      ordersRevenuePln={ordersRevenuePln}
      ordersCount={ordersCount}
    />
  );
}
