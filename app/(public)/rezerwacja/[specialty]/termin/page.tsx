import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, PhoneCall, ShieldCheck, ShoppingBag } from 'lucide-react';
import BookingForm from '@/components/booking/BookingForm';
import BujokMonogramLogo from '@/components/brand/BujokMonogramLogo';
import { getServicesCatalog, getDoctorsCatalog } from '@/lib/servicesCatalog';
import {
  SPECIALTY_CONFIGS,
  SPECIALTY_SLUGS,
  isSpecialtySlug,
} from '@/lib/specialtyBookingConfig';

export const dynamic = 'force-dynamic';

export function generateStaticParams() {
  return SPECIALTY_SLUGS.map((specialty) => ({ specialty }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ specialty: string }>;
}) {
  const { specialty } = await params;
  if (!isSpecialtySlug(specialty)) {
    return {
      title: 'Wybierz termin wizyty',
      robots: { index: false, follow: false },
    };
  }
  const cfg = SPECIALTY_CONFIGS[specialty];
  return {
    title: `Wybierz termin — ${cfg.shortLabel}`,
    description: `Wybierz wizytę stacjonarną lub teleporadę (${cfg.shortLabel}) oraz dogodny dzień i godzinę w BM Clinic przy ul. Targowej 44 w Warszawie.`,
    alternates: {
      canonical: `/rezerwacja/${specialty}/termin`,
    },
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function SpecialtyTerminPage({
  params,
}: {
  params: Promise<{ specialty: string }>;
}) {
  const { specialty } = await params;
  if (!isSpecialtySlug(specialty)) {
    notFound();
  }

  const cfg = SPECIALTY_CONFIGS[specialty];
  const [services, doctors] = await Promise.all([
    getServicesCatalog(),
    getDoctorsCatalog(),
  ]);

  const specialtyServices = services.filter((s) => s.categorySlug === cfg.categorySlug);

  return (
    <main className="shop-graphite-canvas min-h-screen py-10 px-4 sm:px-6 text-white">
      <div className="mx-auto max-w-5xl space-y-8">
        <div className="shop-alu-card rounded-3xl p-7 sm:p-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 h-64 w-64 translate-x-16 -translate-y-16 rounded-full bg-[#d4af37]/12 blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-3 max-w-2xl">
              <div className="flex flex-wrap items-center gap-3">
                <BujokMonogramLogo variant="dark" size="sm" />
                <Link
                  href={`/rezerwacja/${cfg.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold text-slate-300 transition hover:border-[#e7c667]/50 hover:text-white"
                >
                  <ArrowLeft className="h-3 w-3" />
                  <span>Wróć do {cfg.shortLabel}</span>
                </Link>
              </div>
              <span className="block text-xs font-bold tracking-[0.18em] text-[#e7c667] uppercase">
                {cfg.label} · Wybór Daty i Godziny
              </span>
              <h1 className="font-[family-name:var(--font-fraunces)] text-3xl font-bold sm:text-4xl lg:text-5xl text-white">
                Wybierz termin — {cfg.shortLabel}
              </h1>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Wybierz wizytę stacjonarną przy ul. Targowej 44 lub teleporadę, a następnie wskaż dogodny dzień i godzinę.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href={`/sklep/${cfg.slug}`}
                className="shop-alu-btn inline-flex items-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold transition"
              >
                <span>Sklep ({cfg.shortLabel})</span>
              </Link>
              <Link
                href={`/koszyk/${cfg.slug}`}
                className="shop-gold-cta inline-flex items-center gap-2 rounded-xl px-5 py-3 text-xs font-bold transition"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Koszyk</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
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
                specialty={cfg.slug}
                services={specialtyServices.map((s) => ({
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
                  Automatyczny mail powitalny ze Strefą Pacjenta i przypomnienie 24h przed wizytą.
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
                Rejestracja BM Clinic pomoże dobrać dogodny termin ({cfg.shortLabel}) od poniedziałku do piątku w godzinach 8:00–20:00.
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
