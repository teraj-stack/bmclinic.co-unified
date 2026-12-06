import Link from 'next/link';
import CartIndicator from '@/components/cart/CartIndicator';
import BujokMonogramLogo from '@/components/brand/BujokMonogramLogo';

export const metadata = {
  title: 'Zapłać online — Koszyk i płatności',
  description:
    'Kup wybrane zabiegi i usługi medyczne online, opłać wygodnie przez Przelewy24 i umów termin bez wychodzenia z domu.',
};

export default function SklepLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="shop-graphite-canvas min-h-screen">
      <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
        <div className="mb-6 flex items-center justify-between shop-alu-card rounded-2xl px-5 py-3.5">
          <div className="flex items-center gap-4">
            <Link href="/" aria-label="Bujok Medical">
              <BujokMonogramLogo variant="dark" size="sm" showWordmark={false} />
            </Link>
            <Link href="/cennik" className="text-sm font-semibold text-[#f0cf7b] hover:text-[#f8e19f] transition">
              ← Sklep &amp; Cennik Online
            </Link>
          </div>
          <CartIndicator />
        </div>
        {children}
      </div>
    </div>
  );
}
