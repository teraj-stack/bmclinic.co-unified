import type { Metadata } from 'next';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import BujokMonogramLogo from '@/components/brand/BujokMonogramLogo';
import PurchaseConversionBeacon from '@/components/analytics/PurchaseConversionBeacon';
import { CheckCircle2, Clock, ArrowRight, Calendar } from 'lucide-react';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Podsumowanie zamówienia i płatności',
  description: 'Potwierdzenie zamówienia i status płatności online w BM Clinic Warszawa.',
  alternates: { canonical: '/sklep/podsumowanie' },
  robots: { index: false, follow: false },
};

export default async function PodsumowaniePage({
  searchParams,
}: {
  searchParams: Promise<{ sessionId?: string; demo?: string }>;
}) {
  const { sessionId, demo } = await searchParams;

  let order: { status: string; amountGrosze?: number; customerEmail?: string } | null = null;

  if (sessionId && process.env.DATABASE_URL) {
    try {
      order = await prisma.order.findUnique({ where: { sessionId } });
    } catch {
      order = null;
    }
  }

  if (!order && sessionId && demo === '1') {
    order = { status: 'PAID' };
  }

  if (!order) {
    return (
      <main className="py-10 flex items-center justify-center">
        <div className="shop-alu-card max-w-md w-full rounded-3xl p-8 text-center space-y-5">
          <div className="flex justify-center">
            <BujokMonogramLogo variant="dark" size="md" showWordmark={false} />
          </div>
          <h1 className="font-[family-name:var(--font-fraunces)] text-2xl font-bold text-white">
            Nie znaleziono zamówienia
          </h1>
          <p className="text-xs text-slate-300">
            Sprawdź link w wiadomości e-mail lub przejdź do sekcji Zapłać online.
          </p>
          <Link
            href="/cennik"
            className="shop-gold-cta inline-flex items-center gap-2 rounded-xl px-5 py-3 text-xs font-bold"
          >
            Wróć do Zapłać online
          </Link>
        </div>
      </main>
    );
  }

  const isPaid = order.status === 'PAID';

  return (
    <main className="py-10 flex items-center justify-center">
      {isPaid && sessionId && (
        <PurchaseConversionBeacon sessionId={sessionId} amountGrosze={order.amountGrosze} />
      )}
      <div className="shop-alu-card max-w-lg w-full rounded-3xl p-8 sm:p-10 text-center space-y-6">
        <div className="flex items-center justify-center gap-3">
          <BujokMonogramLogo variant="dark" size="sm" showWordmark={false} />
          <div className="shop-dial-badge flex h-14 w-14 items-center justify-center text-[#e7c667]">
            {isPaid ? <CheckCircle2 className="h-7 w-7 text-emerald-400" /> : <Clock className="h-7 w-7 text-[#e7c667]" />}
          </div>
        </div>

        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#e7c667]">
            Potwierdzenie zamówienia #{sessionId?.slice(0, 8)}
          </span>
          <h1 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-bold text-white">
            {isPaid ? 'Zamówienie zostało przyjęte!' : 'Oczekujemy na potwierdzenie płatności'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {isPaid
              ? 'Dziękujemy za zakup w sklepie zabiegowym Bujok Medical. Potwierdzenie oraz kod vouchera (ważny przez 3 miesiące od zakupu) zostały przypisane do Twojego zamówienia.'
              : 'Potwierdzenie z systemu Przelewy24 może potrwać kilka chwil. Odśwież stronę za moment lub sprawdź skrzynkę e-mail.'}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            href="/rezerwacja"
            className="shop-gold-cta w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-bold"
          >
            <Calendar className="h-4 w-4" />
            <span>Umów termin zabiegu</span>
          </Link>
          <Link
            href="/cennik"
            className="shop-alu-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-semibold transition"
          >
            <span>Wróć do Zapłać online</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </main>
  );
}
