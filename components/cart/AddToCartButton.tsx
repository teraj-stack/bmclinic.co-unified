'use client';

import { useState } from 'react';
import { useCart } from './CartProvider';
import { ShoppingBag, Check } from 'lucide-react';

interface Props {
  service: { serviceId: string; name: string; priceGrosze: number };
  className?: string;
}

export default function AddToCartButton({ service, className }: Props) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  function handleClick() {
    addItem(service);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={
        className ||
        `inline-flex items-center justify-center gap-2 min-h-[44px] rounded-[14px] px-4 py-2.5 text-xs font-semibold transition cursor-pointer ${
          added ? 'bg-[#2d3069] text-white shadow-sm' : 'shop-gold-cta font-bold'
        }`
      }
    >
      {added ? (
        <>
          <Check className="h-3.5 w-3.5" />
          <span>Dodano do koszyka</span>
        </>
      ) : (
        <>
          <ShoppingBag className="h-3.5 w-3.5" />
          <span>Kup online</span>
        </>
      )}
    </button>
  );
}
