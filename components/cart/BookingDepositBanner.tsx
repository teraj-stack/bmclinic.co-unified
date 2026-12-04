'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowRight, CheckCircle2, CreditCard } from 'lucide-react';
import { useCart } from './CartProvider';

export default function BookingDepositBanner() {
  const searchParams = useSearchParams();
  const { items, totalGrosze } = useCart();

  const rezerwacja = searchParams.get('rezerwacja');
  const usluga = searchParams.get('usluga');
  const termin = searchParams.get('termin');

  if (!rezerwacja) return null;

  const formattedTime = termin
    ? new Date(termin).toLocaleString('pl-PL', {
        dateStyle: 'medium',
        timeStyle: 'short',
      })
    : '';

  const totalPln = (totalGrosze / 100).toFixed(2);

  return (
    <div className="shop-alu-card rounded-2xl border border-[#d4af37]/45 p-5 sm:p-6 shadow-xl flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3.5">
        <div className="shop-dial-badge flex h-11 w-11 shrink-0 items-center justify-center text-[#e7c667]">
          <CheckCircle2 className="h-5 w-5" />
        </div>
        <div className="space-y-1">
          <div className="text-xs font-bold uppercase tracking-wider text-[#f0cf7b]">
            Rezerwacja zapisana wstępnie · Wymagana przedpłata 50,00 zł
          </div>
          <h2 className="text-base sm:text-lg font-bold text-white">
            {usluga ? `${usluga}${formattedTime ? ` · ${formattedTime}` : ''}` : 'Wybrany termin wizyty'}
          </h2>
          <p className="text-xs text-slate-300 leading-relaxed">
            Przedpłata <strong className="text-white">50,00 zł</strong> została dodana do koszyka (pozycji w koszyku:{' '}
            <strong className="text-white">{items.reduce((s, i) => s + i.quantity, 0)}</strong>, razem:{' '}
            <strong className="text-[#f0cf7b]">{totalPln} zł</strong>). Opłać ją teraz lub dobierz poniżej preparaty / zabiegi.
          </p>
        </div>
      </div>

      <Link
        href="/sklep/koszyk"
        className="shop-gold-cta shrink-0 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-bold"
      >
        <CreditCard className="h-4 w-4" />
        <span>Opłać teraz w koszyku ({totalPln} zł)</span>
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
