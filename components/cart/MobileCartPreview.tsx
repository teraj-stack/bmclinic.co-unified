'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Minus, Plus, ShoppingBag, TicketCheck, Trash2, ChevronUp, ChevronDown } from 'lucide-react';
import { useCart } from './CartProvider';

export type SpecialtyCartTheme = 'prok' | 'fleb' | 'chir' | 'default';

interface Props {
  variant?: SpecialtyCartTheme;
  specialtyLabel?: string;
}

export default function MobileCartPreview({ variant = 'default', specialtyLabel }: Props) {
  const { items, updateQuantity, removeItem, totalGrosze } = useCart();
  const [expandedMobile, setExpandedMobile] = useState(false);

  const count = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalZl = (totalGrosze / 100).toFixed(0);

  const shellClass =
    variant === 'prok'
      ? 'prok-detail-panel rounded-[26px] text-[#f2f8f7]'
      : variant === 'fleb'
        ? 'flebo-glass-card rounded-[28px] text-[#1c1b3a]'
        : variant === 'chir'
          ? 'chir-steel-panel rounded-[26px] text-[#2a1d24]'
          : 'glass-card rounded-[24px]';

  const itemCardClass =
    variant === 'prok'
      ? 'rounded-2xl border border-[#9ceae0]/20 bg-[#0d333d]/80 p-3.5'
      : variant === 'fleb'
        ? 'rounded-2xl border border-white/90 bg-white/75 p-3.5 shadow-sm'
        : variant === 'chir'
          ? 'chir-glass-inset p-3.5'
          : 'rounded-2xl border border-white/20 bg-white/60 p-3.5';

  const mutedText =
    variant === 'prok'
      ? 'text-[#a3c6c3]'
      : variant === 'fleb'
        ? 'text-[#52577a]'
        : variant === 'chir'
          ? 'text-[#6e5662]'
          : 'text-slate-500';

  const btnSecondary =
    variant === 'prok'
      ? 'prok-glow-pill !py-1.5 !px-2.5'
      : variant === 'fleb'
        ? 'flebo-pill-btn !py-1.5 !px-2.5'
        : variant === 'chir'
          ? 'chir-glow-pill !py-1.5 !px-2.5'
          : 'rounded-[14px] border border-slate-300 px-2.5 py-1.5 text-xs font-semibold';

  const btnPrimary =
    variant === 'prok'
      ? 'prok-glow-pill is-primary w-full !py-3.5 !text-sm'
      : variant === 'fleb'
        ? 'flebo-pill-btn flebo-pay-cta is-primary w-full !py-3.5 !text-sm'
        : variant === 'chir'
          ? 'chir-glow-pill is-primary w-full !py-3.5 !text-sm'
          : 'shop-gold-cta w-full inline-flex items-center justify-center gap-2 rounded-[14px] py-3.5 px-5 text-sm font-bold';

  const dividerClass =
    variant === 'prok'
      ? 'border-[#9ceae0]/25'
      : variant === 'fleb'
        ? 'border-indigo-950/15'
        : variant === 'chir'
          ? 'border-[#d6a28a]/35'
          : 'border-slate-300';

  return (
    <>
      {/* Desktop & Mobile Embedded Card: Twój koszyk (Mobile-First Receipt Preview) */}
      <section id="twoj-koszyk-podglad" className={`${shellClass} p-5 sm:p-7 space-y-5`}>
        <div className={`flex flex-wrap items-center justify-between gap-3 border-b ${dividerClass} pb-4`}>
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/30 bg-white/15 shadow-sm">
              <ShoppingBag className="h-4.5 w-4.5" />
            </span>
            <div>
              <span className={`block text-[10px] font-bold uppercase tracking-[0.18em] ${mutedText}`}>
                Twój koszyk · Zakup mobilny {specialtyLabel ? `· ${specialtyLabel}` : ''}
              </span>
              <h2 className="font-[family-name:var(--font-fraunces)] text-xl sm:text-2xl font-normal">
                Podgląd koszyka ({count})
              </h2>
            </div>
          </div>

          <Link href="/sklep/koszyk" className={btnSecondary}>
            Otwórz pełny koszyk →
          </Link>
        </div>

        {items.length === 0 ? (
          <div className={`${itemCardClass} text-center py-6 space-y-2`}>
            <p className="text-sm font-medium">Koszyk jest jeszcze pusty</p>
            <p className={`text-xs ${mutedText}`}>
              Kliknij „Kup online” lub „+ Dodaj” przy dowolnej usłudze powyżej — tutaj zobaczysz podsumowanie i przejdziesz jednym palcem do płatności.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Item cards with well-separated mobile tap controls */}
            <div className="space-y-3">
              {items.map((item) => (
                <div
                  key={item.serviceId}
                  className={`${itemCardClass} flex flex-col sm:flex-row sm:items-center justify-between gap-3.5`}
                >
                  <div className="min-w-0">
                    <div className="text-sm font-semibold leading-snug">{item.name}</div>
                    <div className={`mt-1 text-xs font-medium ${mutedText}`}>
                      {(item.priceGrosze / 100).toFixed(0)} zł / szt.
                    </div>
                  </div>

                  {/* Separated buttons with clear gaps for large thumbs */}
                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.serviceId, item.quantity - 1)}
                      aria-label="Zmniejsz ilość"
                      className={`${btnSecondary} min-h-[40px] min-w-[40px]`}
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-[24px] text-center text-sm font-bold">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.serviceId, item.quantity + 1)}
                      aria-label="Zwiększ ilość"
                      className={`${btnSecondary} min-h-[40px] min-w-[40px]`}
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeItem(item.serviceId)}
                      aria-label="Usuń usługę"
                      className={`${btnSecondary} min-h-[40px] min-w-[40px] text-rose-400`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Perforated ticket divider + Podsumowanie */}
            <div className={`border-t-2 border-dashed ${dividerClass} pt-4 space-y-4`}>
              <div className="flex items-baseline justify-between">
                <div>
                  <div className="text-sm font-bold">Podsumowanie</div>
                  <div className={`text-xs ${mutedText}`}>Do zapłaty</div>
                </div>
                <div className="text-2xl sm:text-3xl font-bold">{totalZl} zł</div>
              </div>

              <div className={`${itemCardClass} flex items-center gap-2.5 text-xs`}>
                <TicketCheck className={`h-4 w-4 shrink-0 ${variant === 'fleb' ? 'text-[#2d3069]' : variant === 'chir' ? 'text-slate-600' : variant === 'prok' ? 'text-[#67e8f9]' : 'text-[#d4b06a]'}`} />
                <span>
                  Po zakupie otrzymasz <strong>kod do rezerwacji terminu online</strong>.
                </span>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <Link href="/sklep/koszyk" data-bm-haptic="1" className={btnPrimary}>
                  <span>Przejdź do płatności</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/rezerwacja"
                  className={`${btnSecondary} !py-3.5 !px-5 !text-xs w-full`}
                >
                  Mam już kod · Wybierz termin
                </Link>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Sticky Mobile Checkout Dock (shown on mobile whenever cart has items) */}
      {items.length > 0 && (
        <div className="lg:hidden sticky bottom-3 z-40">
          <div className={`${shellClass} p-3.5 shadow-2xl space-y-3`}>
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setExpandedMobile((v) => !v)}
                className="flex items-center gap-2.5 text-left"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-[12px] bg-white/20 text-xs font-bold">
                  {count}
                </span>
                <div>
                  <div className="text-xs font-bold">Twój koszyk · {totalZl} zł</div>
                  <div className={`text-[11px] ${mutedText}`}>
                    {expandedMobile ? 'Zwiń pozycje' : 'Rozwiń podgląd'}
                  </div>
                </div>
                {expandedMobile ? (
                  <ChevronDown className="h-4 w-4" />
                ) : (
                  <ChevronUp className="h-4 w-4" />
                )}
              </button>

              <Link href="/sklep/koszyk" data-bm-haptic="1" className={`${btnSecondary} flebo-pay-cta !px-4 !py-2.5 font-bold`}>
                Płatność →
              </Link>
            </div>

            {expandedMobile && (
              <div className={`border-t border-dashed ${dividerClass} pt-2.5 space-y-2`}>
                {items.map((it) => (
                  <div key={it.serviceId} className="flex items-center justify-between text-xs">
                    <span className="truncate pr-2">
                      {it.name} × {it.quantity}
                    </span>
                    <span className="font-bold shrink-0">
                      {((it.priceGrosze * it.quantity) / 100).toFixed(0)} zł
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
