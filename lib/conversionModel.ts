import type { CmsOrder, CmsVisit } from '@/lib/cmsStore';
import type { CatalogService } from '@/lib/servicesCatalog';

export type ConversionBaseId =
  | 'proktologia'
  | 'flebologia'
  | 'chirurgia'
  | 'medycyna-estetyczna';

export interface ConversionBaseMetrics {
  id: ConversionBaseId;
  label: string;
  landingHref: string;
  servicesCount: number;
  visitsTotal: number;
  completedProcedures: number;
  paidOrders: number;
  revenueZl: string;
  conversionRatePct: number;
}

const BASES: Array<{
  id: ConversionBaseId;
  label: string;
  landingHref: string;
  categorySlugs: string[];
}> = [
  {
    id: 'proktologia',
    label: 'Baza 1: Proktologia',
    landingHref: '/uslugi/proktologia',
    categorySlugs: ['proktologia'],
  },
  {
    id: 'flebologia',
    label: 'Baza 2: Flebologia (Żylaki)',
    landingHref: '/uslugi/zylaki-naczynka',
    categorySlugs: ['zylaki-naczynka', 'flebologia'],
  },
  {
    id: 'chirurgia',
    label: 'Baza 3: Chirurgia ogólna',
    landingHref: '/uslugi/chirurgia-ogolna',
    categorySlugs: ['chirurgia-ogolna'],
  },
  {
    id: 'medycyna-estetyczna',
    label: 'Baza 4: Medycyna estetyczna',
    landingHref: '/medycyna-estetyczna',
    categorySlugs: ['medycyna-estetyczna'],
  },
];

export function computeFourBaseConversion(
  services: CatalogService[],
  visits: CmsVisit[],
  orders: CmsOrder[]
): ConversionBaseMetrics[] {
  return BASES.map((base) => {
    const slugSet = new Set(base.categorySlugs);
    const baseServices = services.filter((s) => slugSet.has(s.categorySlug));
    const baseServiceIds = new Set(baseServices.map((s) => s.id));
    const baseServiceByName = new Map(
      baseServices.map((s) => [s.name.trim().toLowerCase(), s])
    );

    const baseVisits = visits.filter(
      (v) => v.status !== 'CANCELLED' && baseServiceIds.has(v.serviceId)
    );
    const completedVisits = baseVisits.filter((v) => v.status === 'COMPLETED').length;

    let paidOrders = 0;
    let revenueGrosze = 0;
    for (const order of orders) {
      if (order.status !== 'PAID') continue;
      let matchedOrder = false;
      for (const item of order.items || []) {
        const svc = baseServiceByName.get(item.serviceName.trim().toLowerCase());
        if (svc) {
          matchedOrder = true;
          revenueGrosze += svc.priceGrosze * item.quantity;
        }
      }
      if (matchedOrder) {
        paidOrders += 1;
      }
    }

    const completedProcedures = completedVisits + paidOrders;
    const denominator = Math.max(baseVisits.length + paidOrders, 1);
    const conversionRatePct =
      baseVisits.length + paidOrders === 0
        ? 0
        : Math.round((completedProcedures / denominator) * 100);

    return {
      id: base.id,
      label: base.label,
      landingHref: base.landingHref,
      servicesCount: baseServices.length,
      visitsTotal: baseVisits.length,
      completedProcedures,
      paidOrders,
      revenueZl: (revenueGrosze / 100).toFixed(2),
      conversionRatePct,
    };
  });
}
