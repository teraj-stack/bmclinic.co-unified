import BioelectricWaitingRoomBadge from '@/components/pacjent/BioelectricWaitingRoomBadge';
import { Suspense } from 'react';
import Link from 'next/link';
import { getServicesCatalog, getDoctorsCatalog } from '@/lib/servicesCatalog';
import { getZnanyLekarzSnapshot } from '@/lib/znanyLekarzStore';
import BookingChannelSwitcher from '@/components/booking/ZnanyLekarzBookingWidget';
import BujokMonogramLogo from '@/components/brand/BujokMonogramLogo';
import { ShieldCheck, PhoneCall, ShoppingBag, ArrowRight } from 'lucide-react';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Rezerwacja wizyty online i E-Wizyty telefoniczne',
  description:
    'Zarezerwuj wizytę stacjonarną w BM Clinic przy ul. Targowej 44 w Warszawie lub umów szybką e-wizytę telefoniczną z lekarzem.',
};

export default async function RezerwacjaPage() {
  const [services, doctors] = await Promise.all([
    getServicesCatalog(),
    getDoctorsCatalog(),
  ]);
  const zlSnap = await getZnanyLekarzSnapshot();

  return (
    <main className="shop-graphite-canvas min-h-screen py-10 px-4 sm:px-6 text-white">
      <div className="mx-auto max-w-5xl space-y-8">
        <div className="shop-alu-card rounded-3xl p-7 sm:p-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 h-64 w-64 translate-x-16 -translate-y-16 rounded-full bg-[#d4af37]/12 blur-3xl pointer-events-none" />
          <div aria-hidden="true" className="hidden sm:flex shop-dial-badge absolute right-8 top-8 h-16 w-16 items-center justify-center opacity-85">
            <span className="h-6 w-6 rounded-full bg-[#171a1e] border border-white/25" />
            <span className="absolute top-1.5 h-2.5 w-1 rounded-full bg-[#e7c667]" />
          </div>

          <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-3 max-w-2xl">
              <BujokMonogramLogo variant="dark" size="sm" />
              <span className="block text-xs font-bold tracking-[0.18em] text-[#e7c667] uppercase">
                System Rezerwacji Online 24/7 · Wizyta Stacjonarna &amp; Teleporada Telefoniczna
              </span>
              <h1 className="font-[family-name:var(--font-fraunces)] text-3xl font-bold sm:text-4xl lg:text-5xl text-white">
                Umów Wizytę w BM Clinic
              </h1>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Wybierz wizytę stacjonarną przy ul. Targowej 44 w Warszawie albo szybką e-wizytę telefoniczną bezpośrednio na stronie (z automatycznym mailem powitalnym i przypomnieniem 24h).
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <BioelectricWaitingRoomBadge variant="icon" />
              <Link
                href="/cennik"
                className="shop-alu-btn inline-flex items-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold transition"
              >
                <span>Cennik &amp; Sklep</span>
              </Link>
              <Link
                href="/sklep/koszyk"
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
            <Suspense fallback={<div className="p-8 text-center text-sm text-slate-300">Ładowanie kalendarza terminów...</div>}>
              <BookingChannelSwitcher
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
                zlEnabled={zlSnap.config.enabled}
                zlProfileUrl={zlSnap.config.zlProfileUrl}
                zlDoctorSlug={zlSnap.config.doctorSlug}
              />
            </Suspense>
          </div>

          <div className="space-y-6">
            <div className="shop-alu-card rounded-2xl p-6 space-y-4">
              <h3 className="font-bold text-sm text-white flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#e7c667]" />
                Spójna opieka po zapisie
              </h3>
              <ul className="space-y-3 text-xs text-slate-300 leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#e7c667] mt-1.5 shrink-0" />
                  Automatyczny mail powitalny z dostępem do Strefy Pacjenta oraz przypomnienie na 24h przed wizytą.
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#e7c667] mt-1.5 shrink-0" />
                  Dwukierunkowa synchronizacja grafiku z Google Calendar oraz serwisem ZnanyLekarz.pl.
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#e7c667] mt-1.5 shrink-0" />
                  Po zabiegu opieka w aplikacji Spokojne Gojenie (Milenka i Jadwiga).
                </li>
              </ul>
            </div>

            <div className="shop-alu-card rounded-2xl p-6 space-y-4">
              <h3 className="font-bold text-sm text-white flex items-center gap-2">
                <PhoneCall className="h-4 w-4 text-[#e7c667]" />
                Wolisz rezerwację telefoniczną?
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Rejestracja BM Clinic pomoże dobrać dogodny termin od poniedziałku do piątku w godzinach 8:00 – 20:00.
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
