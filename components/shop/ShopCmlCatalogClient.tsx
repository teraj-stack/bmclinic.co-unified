'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Package, Search, Boxes, AlertCircle, ShoppingBag } from 'lucide-react';
import type { ShopInventoryProduct } from '@/lib/shopInventoryStore';
import { useCart } from '@/components/cart/CartProvider';

interface Props {
  initialProducts: ShopInventoryProduct[];
}

const CATEGORY_PLAQUES: Record<string, string> = {
  services: '/brand/shop/plaque-bujok-protect.webp',
  packages: '/brand/shop/plaque-bujok-protect.webp',
  post_op: '/brand/shop/plaque-bujok-protect.webp',
  hygiene: '/brand/shop/plaque-sylwetka-cialo.webp',
  supplements: '/brand/shop/plaque-flebologia-nogi.webp',
  skincare: '/brand/shop/plaque-estetyka-twarz.webp',
};

const CATEGORIES = [
  { id: 'all', label: 'Wszystkie' },
  { id: 'services', label: 'E-Konsultacje' },
  { id: 'packages', label: 'Pakiety Zabiegowe' },
  { id: 'post_op', label: 'Po Zabiegach' },
  { id: 'hygiene', label: 'Higiena' },
  { id: 'supplements', label: 'Suplementy & Błonnik' },
  { id: 'skincare', label: 'Dermokosmetyki' },
];

export default function ShopCmlCatalogClient({ initialProducts }: Props) {
  const [products] = useState<ShopInventoryProduct[]>(initialProducts);
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const { addItem } = useCart();

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      const catOk = category === 'all' || p.category === category;
      const qOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [products, category, search]);

  const handleAdd = (p: ShopInventoryProduct) => {
    if (p.stock <= 0) return;
    addItem({
      serviceId: p.id,
      name: `${p.name} (${p.sku})`,
      priceGrosze: p.price * 100,
    });
    setJustAddedId(p.id);
    setTimeout(() => setJustAddedId((cur) => (cur === p.id ? null : cur)), 1800);
  };

  return (
    <section id="cml-katalog" className="shop-stage-bg rounded-3xl px-4 py-7 sm:px-8 sm:py-9 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold tracking-[0.16em] text-[#d4af37] uppercase">
            BM Clinic Warszawa · Apteczka &amp; Magazyn Produktów
          </span>
          <h2 className="mt-1 font-[family-name:var(--font-fraunces)] text-2xl font-bold text-white">
            Preparaty Pooperacyjne, Błonnik &amp; Pakiety CML ({filtered.length})
          </h2>
        </div>

        <Link
          href="/admin/magazyn"
          className="inline-flex items-center gap-2 rounded-xl border shop-alu-btn px-4 py-2 text-xs font-semibold transition"
        >
          <Boxes className="h-4 w-4" />
          Zarządzaj magazynem SKU ↗
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCategory(c.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                category === c.id
                  ? 'shop-gold-cta font-bold'
                  : 'shop-alu-btn'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Szukaj nazwy lub SKU..."
            className="shop-alu-inset w-full rounded-xl py-2 pr-3 pl-8 text-xs text-white placeholder:text-slate-500 focus:border-[#d4af37] focus:outline-none"
          />
        </div>
      </div>

      {/* Products grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => {
          const isLow = item.stock > 0 && item.stock <= 10;
          const isOut = item.stock <= 0;

          return (
            <article
              key={item.id}
              className="shop-obsidian-tile flex flex-col justify-between rounded-2xl overflow-hidden p-5"
            >
              <div>
                <div className="mb-4 aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#d4af37]/25 bg-[#090a0d]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={CATEGORY_PLAQUES[item.category] ?? '/brand/shop/plaque-bujok-protect.webp'}
                    alt={item.name}
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-semibold text-slate-400">
                    {item.sku}
                  </span>
                  {item.badge && (
                    <span className="rounded-full border border-[#d4af37]/35 bg-[#d4af37]/15 px-2.5 py-0.5 text-[10px] font-bold text-[#f0cf7b]">
                      {item.badge}
                    </span>
                  )}
                </div>

                <h3 className="mt-2 text-base font-bold leading-snug text-white">
                  {item.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  {item.description}
                </p>

                <div className="mt-3 rounded-lg border shop-alu-inset p-2.5 text-[11px] leading-relaxed text-slate-300">
                  {item.medicalNote}
                </div>
              </div>

              <div className="mt-5 border-t border-white/10 pt-4">
                <div className="mb-3 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-lg font-extrabold text-[#f0cf7b]">
                      {item.price} zł
                    </span>
                    {item.originalPrice && (
                      <span className="ml-2 text-xs text-slate-400 line-through">
                        {item.originalPrice} zł
                      </span>
                    )}
                  </div>

                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                      isOut
                        ? 'bg-red-500/15 text-red-400'
                        : isLow
                          ? 'bg-amber-500/15 text-amber-400'
                          : 'bg-emerald-500/15 text-emerald-400'
                    }`}
                  >
                    {isLow ? <AlertCircle className="h-3 w-3" /> : <Package className="h-3 w-3" />}
                    {isOut ? 'Brak w magazynie' : `Stan: ${item.stock} szt.`}
                  </span>
                </div>

                <button
                  type="button"
                  disabled={isOut}
                  onClick={() => handleAdd(item)}
                  className="shop-gold-cta inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  {justAddedId === item.id ? 'Dodano do koszyka ✓' : 'Dodaj do koszyka'}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
