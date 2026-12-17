'use client';

import { useState } from 'react';
import { useCart } from './CartProvider';
import { ShoppingBag, Check } from 'lucide-react';

import type { SpecialtySlug } from '@/lib/specialtyBookingConfig';

interface Props {
  service: { serviceId: string; name: string; priceGrosze: number; specialty?: SpecialtySlug };
  className?: string;
  label?: string;
  addedLabel?: string;
  variant?: 'gold' | 'obsidian';
}

export default function AddToCartButton({
  service,
  className,
  label = 'Kup online',
  addedLabel = 'W koszyku',
  variant = 'gold',
}: Props) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  function handleClick() {
    addItem(service);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  const defaultClass =
    variant === 'obsidian'
      ? `inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-semibold transition cursor-pointer ${
          added
            ? 'border-[#2d3069] bg-[#2d3069] text-white'
            : 'border-[#d4af37]/50 bg-[#12151d] text-[#f3e6cf] hover:border-[#e7c667] hover:text-[#e7c667]'
        }`
      : `inline-flex items-center justify-center gap-2 min-h-[44px] rounded-[14px] px-4 py-2.5 text-xs font-semibold transition cursor-pointer ${
          added ? 'bg-[#2d3069] text-white shadow-sm' : 'shop-gold-cta font-bold'
        }`;

  return (
    <button type="button" onClick={handleClick} className={className || defaultClass}>
      {added ? (
        <>
          <Check className="h-3.5 w-3.5" />
          <span>{addedLabel}</span>
        </>
      ) : (
        <>
          <ShoppingBag className={`h-3.5 w-3.5 ${variant === 'obsidian' ? 'text-[#e7c667]' : ''}`} />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
