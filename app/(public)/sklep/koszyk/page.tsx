'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/components/cart/CartProvider';
import { Trash2, Plus, Minus, ShieldCheck, CreditCard, ArrowLeft, ShoppingBag } from 'lucide-react';
import BujokMonogramLogo from '@/components/brand/BujokMonogramLogo';

export default function KoszykPage() {
  const { items, removeItem, updateQuantity, clear, totalGrosze } = useCart();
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
          items: items.map((i) => ({ serviceId: i.serviceId, quantity: i.quantity, priceGrosze: i.priceGrosze })),
          email,
        }),
      });

      if (!res.ok) {
        setStatus('error');
        return;
      }

      const data = await res.json();
      if (data.demo) {
        clear();
      }
      window.location.href = data.paymentUrl;
    } catch {
      setStatus('error');
    }
  }

  if (items.length === 0) {
    return (
      <main className="py-10 flex items-center justify-center">
        <div className="shop-alu-card relative mx-auto w-full max-w-3xl overflow-hidden rounded-3xl p-8 sm:p-14 text-center">
          <div className="absolute top-0 right-0 h-56 w-56 translate-x-12 -translate-y-12 rounded-full bg-[#d4af37]/12 blur-3xl pointer-events-none" />
          <div aria-hidden="true" className="hidden sm:flex shop-dial-badge absolute right-8 top-8 h-14 w-14 items-center justify-center opacity-85">
            <span className="h-5 w-5 rounded-full bg-[#171a1e] border border-white/25" />
            <span className="absolute top-1.5 h-2 w-1 rounded-full bg-[#e7c667]" />
          </div>

          <div className="relative z-10 mx-auto flex max-w-lg flex-col items-center space-y-5">
            <div className="flex items-center gap-3">
              <BujokMonogramLogo variant="dark" size="lg" showWordmark={false} />
              <div className="shop-dial-badge flex h-14 w-14 items-center justify-center text-[#e7c667]">
                <ShoppingBag className="h-6 w-6" />
              </div>
            </div>

            <h1 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Twój Koszyk Jest Pusty
            </h1>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-md">
              Nie dodałeś jeszcze żadnych zabiegów, przedpłaty rezerwacyjnej ani preparatów CML do zamówienia.
            </p>

            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link
                href="/cennik"
                className="shop-gold-cta inline-flex items-center gap-2 rounded-xl px-6 py-3 text-xs sm:text-sm font-bold transition"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Wróć do Sklepu &amp; Cennika</span>
              </Link>
              <Link
                href="/rezerwacja"
                className="shop-alu-btn inline-flex items-center gap-2 rounded-xl px-6 py-3 text-xs sm:text-sm font-semibold transition"
              >
                <span>Umów wizytę 24/7 →</span>
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="py-6">
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#d4af37]">
              Zapłać online · BM Clinics
            </span>
            <h1 className="mt-1 font-[family-name:var(--font-fraunces)] text-3xl font-bold text-white">
              Twój Koszyk ({items.reduce((sum, i) => sum + i.quantity, 0)})
            </h1>
          </div>
          <Link
            href="/cennik"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-[#f0cf7b]"
          >
            <ArrowLeft className="h-4 w-4" />
            Kontynuuj zakupy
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
                  <h3 className="font-bold text-base text-white">
                    {item.name}
                  </h3>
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
                      className="p-2 text-slate-300 hover:text-[#f0cf7b]"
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
                      className="p-2 text-slate-300 hover:text-[#f0cf7b]"
                      aria-label="Zwiększ ilość"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <span className="min-w-[90px] text-right font-bold text-sm text-[#f0cf7b]">
                    {((item.priceGrosze * item.quantity) / 100).toFixed(2)} zł
                  </span>

                  <button
                    type="button"
                    onClick={() => removeItem(item.serviceId)}
                    className="rounded-lg p-2 text-slate-400 hover:bg-red-500/10 hover:text-red-600 transition"
                    aria-label="Usuń z koszyka"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="shop-alu-card rounded-2xl p-6 space-y-5 h-fit">
            <h2 className="font-[family-name:var(--font-fraunces)] text-xl font-bold text-white">
              Podsumowanie
            </h2>

            <div className="space-y-2 border-b border-white/10 pb-4 text-xs">
              <div className="flex justify-between text-slate-300">
                <span>Wartość zabiegów</span>
                <span>{(totalGrosze / 100).toFixed(2)} zł</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Ważność vouchera</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-semibold">12 miesięcy</span>
              </div>
            </div>

            <div className="flex items-baseline justify-between">
              <span className="text-sm font-semibold text-slate-300">Do zapłaty:</span>
              <span className="text-2xl font-extrabold text-[#f0cf7b]">
                {(totalGrosze / 100).toFixed(2)} zł
              </span>
            </div>

            <div className="space-y-3 pt-2">
              <label className="block text-xs font-semibold text-slate-300">
                Adres e-mail do wysyłki potwierdzenia i vouchera
                <input
                  type="email"
                  required
                  placeholder="twoj@email.pl"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="shop-alu-inset mt-1.5 w-full rounded-xl p-3 text-sm text-white placeholder:text-slate-500 focus:border-[#d4af37] focus:outline-none"
                />
              </label>

              <button
                type="button"
                onClick={checkout}
                disabled={status === 'loading' || !email}
                className="shop-gold-cta w-full flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-xs sm:text-sm font-bold disabled:opacity-40 transition"
              >
                <CreditCard className="h-4 w-4" />
                <span>
                  {status === 'loading'
                    ? 'Przekierowywanie...'
                    : 'Przejdź do płatności (Przelewy24)'}
                </span>
              </button>

              {status === 'error' && (
                <p className="text-xs font-semibold text-red-600">
                  Nie udało się rozpocząć płatności. Sprawdź adres e-mail i spróbuj ponownie.
                </p>
              )}
            </div>

            <div className="flex items-center gap-2 pt-2 text-[11px] text-slate-500 dark:text-slate-400">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-500" />
              <span>Bezpieczna płatność szyfrowana SSL (BLIK, karta, szybki przelew)</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
