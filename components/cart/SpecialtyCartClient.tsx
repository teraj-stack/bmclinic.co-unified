'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Trash2,
  Plus,
  Minus,
  ShieldCheck,
  CreditCard,
  ArrowLeft,
  ShoppingBag,
} from 'lucide-react';
import { useCart } from '@/components/cart/CartProvider';
import BujokMonogramLogo from '@/components/brand/BujokMonogramLogo';
import { SPECIALTY_CONFIGS, type SpecialtySlug } from '@/lib/specialtyBookingConfig';

export default function SpecialtyCartClient({ specialty }: { specialty: SpecialtySlug }) {
  const cfg = SPECIALTY_CONFIGS[specialty];
  const { getSpecialtyItems, removeItem, updateQuantity, clearSpecialty } = useCart();
  const items = getSpecialtyItems(specialty);
  const totalGrosze = items.reduce((sum, i) => sum + i.priceGrosze * i.quantity, 0);

  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle');

  useEffect(() => {
    try {
      const saved = localStorage.getItem('bm_last_booking_email');
      if (saved && !email) setEmail(saved);
    } catch {
      // Ignore storage read errors
    }
  }, [email]);

  async function checkout() {
    if (!email || items.length === 0) return;
    setStatus('loading');

    try {
      const res = await fetch('/api/payments/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: items.map((i) => ({
            serviceId: i.serviceId,
            quantity: i.quantity,
            priceGrosze: i.priceGrosze,
          })),
          email,
        }),
      });

      if (!res.ok) {
        setStatus('error');
        return;
      }

      const data = await res.json();
      if (data.demo) {
        clearSpecialty(specialty);
      }
      window.location.href = data.paymentUrl;
    } catch {
      setStatus('error');
    }
  }

  if (items.length === 0) {
    return (
      <main className="shop-graphite-canvas min-h-screen py-12 px-4 sm:px-6 flex items-center justify-center text-white">
        <div className="shop-alu-card relative mx-auto w-full max-w-3xl overflow-hidden rounded-3xl p-8 sm:p-14 text-center">
          <div className="absolute top-0 right-0 h-56 w-56 translate-x-12 -translate-y-12 rounded-full bg-[#d4af37]/12 blur-3xl pointer-events-none" />

          <div className="relative z-10 mx-auto flex max-w-lg flex-col items-center space-y-5">
            <div className="flex items-center gap-3">
              <BujokMonogramLogo variant="dark" size="lg" showWordmark={false} />
              <div className="shop-dial-badge flex h-14 w-14 items-center justify-center text-[#e7c667]">
                <ShoppingBag className="h-6 w-6" />
              </div>
            </div>

            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#e7c667]">
              {cfg.label}
            </span>

            <h1 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Koszyk ({cfg.shortLabel}) jest pusty
            </h1>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-md">
              Nie dodałeś jeszcze żadnych konsultacji ani zabiegów z zakresu: {cfg.shortLabel}.
            </p>

            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link
                href={`/sklep/${cfg.slug}`}
                className="shop-gold-cta inline-flex items-center gap-2 rounded-xl px-6 py-3 text-xs sm:text-sm font-bold transition"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Sklep — {cfg.shortLabel}</span>
              </Link>
              <Link
                href={`/rezerwacja/${cfg.slug}`}
                className="bm-consultation-btn"
              >
                <span>Umów wizytę</span>
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="shop-graphite-canvas min-h-screen py-10 px-4 sm:px-6 text-white">
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#d4af37]">
              {cfg.label} · Zapłać online
            </span>
            <h1 className="mt-1 font-[family-name:var(--font-fraunces)] text-3xl font-bold text-white">
              {cfg.cartTitle} ({items.reduce((sum, i) => sum + i.quantity, 0)})
            </h1>
          </div>
          <Link
            href={`/sklep/${cfg.slug}`}
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-[#f0cf7b]"
          >
            <ArrowLeft className="h-4 w-4" />
            Wróć do sklepu ({cfg.shortLabel})
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={item.serviceId}
                className="shop-alu-card rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5"
              >
                <div>
                  <h3 className="font-bold text-base text-white">{item.name}</h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Cena jednostkowa: {(item.priceGrosze / 100).toFixed(2)} zł
                  </p>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4">
                  <div className="shop-alu-inset flex items-center rounded-xl">
                    <button
                      type="button"
                      onClick={() =>
                        item.quantity > 1
                          ? updateQuantity(item.serviceId, item.quantity - 1)
                          : removeItem(item.serviceId)
                      }
                      className="p-2 text-slate-300 hover:text-[#f0cf7b] cursor-pointer"
                      aria-label="Zmniejsz ilość"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-8 text-center text-xs font-bold text-white">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.serviceId, item.quantity + 1)}
                      className="p-2 text-slate-300 hover:text-[#f0cf7b] cursor-pointer"
                      aria-label="Zwiększ ilość"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="text-right min-w-[82px]">
                    <span className="font-bold text-sm text-[#f0cf7b]">
                      {((item.priceGrosze * item.quantity) / 100).toFixed(2)} zł
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeItem(item.serviceId)}
                    className="p-2 text-slate-400 hover:text-red-400 transition cursor-pointer"
                    aria-label="Usuń z koszyka"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="shop-alu-card rounded-3xl p-6 space-y-5 h-fit">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Razem ({cfg.shortLabel})
              </span>
              <span className="text-2xl font-bold text-[#f0cf7b]">
                {(totalGrosze / 100).toFixed(2)} zł
              </span>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-300">
                Adres e-mail do potwierdzenia płatności *
              </label>
              <input
                type="email"
                required
                placeholder="twoj@email.pl"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="shop-alu-inset w-full rounded-xl p-3 text-sm text-white placeholder:text-slate-500 focus:border-[#d4af37] focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={checkout}
              disabled={!email || status === 'loading'}
              className="shop-gold-cta w-full inline-flex items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-bold transition disabled:opacity-40 cursor-pointer"
            >
              <CreditCard className="h-4 w-4" />
              <span>{status === 'loading' ? 'Przekierowywanie...' : 'Zapłać przez Przelewy24'}</span>
            </button>

            {status === 'error' && (
              <p className="text-xs font-semibold text-red-400">
                Nie udało się rozpocząć płatności. Spróbuj ponownie.
              </p>
            )}

            <div className="flex items-center gap-2 text-[11px] text-slate-400 pt-1">
              <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
              <span>Bezpieczna płatność BLIK, kartą lub szybkim przelewem.</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
