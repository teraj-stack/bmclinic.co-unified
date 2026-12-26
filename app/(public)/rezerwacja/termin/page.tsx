import { Suspense } from 'react';
import Link from 'next/link';
import { ArrowLeft, PhoneCall, ShieldCheck } from 'lucide-react';
import { getServicesCatalog, getDoctorsCatalog } from '@/lib/servicesCatalog';
import BookingForm from '@/components/booking/BookingForm';
import BujokMonogramLogo from '@/components/brand/BujokMonogramLogo';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Wybierz datę i godzinę wizyty',
  description:
    'Wybierz dogodny termin wizyty w BM Clinic przy ul. Targowej 44 w Warszawie i potwierdź rezerwację online.',
  alternates: {
    canonical: '/rezerwacja/termin',
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default async function RezerwacjaTerminPage() {
  const [services, doctors] = await Promise.all([
    getServicesCatalog(),
    getDoctorsCatalog(),
  ]);

  return (
    <main className="shop-graphite-canvas min-h-screen py-10 px-4 sm:px-6 text-white">
      <div className="mx-auto max-w-5xl space-y-8">
        <div className="shop-alu-card rounded-3xl p-7 sm:p-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 h-64 w-64 translate-x-16 -translate-y-16 rounded-full bg-[#d4af37]/12 blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-3 max-w-2xl">
              <BujokMonogramLogo variant="dark" size="sm" />
              <span className="block text-xs font-bold tracking-[0.18em] text-[#e7c667] uppercase">
                Rezerwacja Online · Wybór Daty i Godziny
              </span>
              <h1 className="font-[family-name:var(--font-fraunces)] text-3xl font-bold sm:text-4xl lg:text-5xl text-white">
                Wybierz termin wizyty
              </h1>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Wskaż dogodny dzień oraz godzinę konsultacji w gabinecie przy ul. Targowej 44 w Warszawie.
              </p>
            </div>

            <Link
              href="/rezerwacja"
              className="shop-alu-btn inline-flex items-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold transition shrink-0 self-start sm:self-end"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Zmień usługę</span>
            </Link>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 shop-alu-card rounded-3xl p-6 sm:p-8">
            <Suspense
              fallback={
                <div className="p-8 text-center text-sm text-slate-300">
                  Ładowanie kalendarza terminów...
                </div>
              }
            >
              <BookingForm
                services={services.map((s) => ({
                  id: s.id,
                  name: s.name,
                  durationMin: s.durationMin,
                  categorySlug: s.categorySlug,
                  priceGrosze: s.priceGrosze,
                }))}
                doctors={doctors.map((d) => ({
                  id: d.id,
                  name: d.name,
                  specialization: d.specialization,
                }))}
                mode="datetime"
              />
            </Suspense>
          </div>

          <div className="space-y-6">
            <div className="shop-alu-card rounded-2xl p-6 space-y-4">
              <h3 className="font-bold text-sm text-white flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#e7c667]" />
                Potwierdzenie rezerwacji
              </h3>
              <ul className="space-y-3 text-xs text-slate-300 leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#e7c667] mt-1.5 shrink-0" />
                  Automatyczny mail powitalny z dostępem do Strefy Pacjenta oraz przypomnienie 24h przed wizytą.
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#e7c667] mt-1.5 shrink-0" />
                  Po zabiegu opieka w aplikacji Bezpieczne gojenie.
                </li>
              </ul>
            </div>

            <div className="shop-alu-card rounded-2xl p-6 space-y-4">
              <h3 className="font-bold text-sm text-white flex items-center gap-2">
                <PhoneCall className="h-4 w-4 text-[#e7c667]" />
                Wolisz rezerwację telefoniczną?
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Rejestracja BM Clinic pomoże dobrać dogodny termin od poniedziałku do piątku w godzinach 8:00–20:00.
              </p>
              <a
                href="tel:+48510432361"
                className="shop-alu-btn block text-center rounded-xl py-3 px-4 text-xs font-bold transition"
              >
                Zadzwoń: +48 510 432 361
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
