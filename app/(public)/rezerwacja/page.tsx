import Link from 'next/link';
import { permanentRedirect } from 'next/navigation';
import { ArrowRight, ShoppingBag, Calendar, PhoneCall } from 'lucide-react';
import BujokMonogramLogo from '@/components/brand/BujokMonogramLogo';
import {
  SPECIALTY_CONFIGS,
  SPECIALTY_SLUGS,
  resolveSpecialtyFromServiceId,
} from '@/lib/specialtyBookingConfig';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Rezerwacja wizyty online — wybierz poradnię',
  description:
    'Wybierz poradnię BM Clinic (Proktologia, Flebologia, Chirurgia ogólna, Medycyna estetyczna), aby umówić wizytę stacjonarną lub teleporadę.',
  alternates: {
    canonical: '/rezerwacja',
  },
};

export default async function RezerwacjaPage({
  searchParams,
}: {
  searchParams: Promise<{ serviceId?: string; specjalizacja?: string; tryb?: string }>;
}) {
  const sp = await searchParams;

  // Automatyczne przekierowanie do dedykowanej podstrony poradni, jeśli link zawiera serviceId lub specjalizację
  if (sp.serviceId || sp.specjalizacja) {
    const resolved = resolveSpecialtyFromServiceId(sp.serviceId || sp.specjalizacja);
    const qs = new URLSearchParams();
    if (sp.serviceId) qs.set('serviceId', sp.serviceId);
    if (sp.tryb) qs.set('tryb', sp.tryb);
    const suffix = qs.toString() ? `?${qs.toString()}` : '';
    permanentRedirect(`/rezerwacja/${resolved}${suffix}`);
  }

  return (
    <main className="shop-graphite-canvas min-h-screen py-10 px-4 sm:px-6 text-white">
      <div className="mx-auto max-w-5xl space-y-8">
        <div className="shop-alu-card rounded-3xl p-7 sm:p-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 h-64 w-64 translate-x-16 -translate-y-16 rounded-full bg-[#d4af37]/12 blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-3 max-w-2xl">
            <BujokMonogramLogo variant="dark" size="sm" />
            <span className="block text-xs font-bold tracking-[0.18em] text-[#e7c667] uppercase">
              BM Clinic Warszawa · Wybierz Poradnię
            </span>
            <h1 className="font-[family-name:var(--font-fraunces)] text-3xl font-bold sm:text-4xl lg:text-5xl text-white">
              Umów Wizytę w BM Clinic
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Każda specjalizacja posiada własną dedykowaną stronę rezerwacji, sklep i koszyk. Wybierz
              poradnię, której dotyczy Twoja wizyta.
            </p>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {SPECIALTY_SLUGS.map((slug) => {
            const cfg = SPECIALTY_CONFIGS[slug];
            return (
              <article
                key={slug}
                className="group shop-alu-card overflow-hidden rounded-3xl flex flex-col justify-between border border-white/12 transition hover:border-[#d4af37]/55"
              >
                <div className="relative h-52 sm:h-56 w-full overflow-hidden border-b border-white/10 bg-[#121417]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cfg.thumbImage}
                    alt={cfg.label}
                    className="h-full w-full object-cover will-change-transform [backface-visibility:hidden] transition-transform duration-[1350ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d1016]/80 via-[#0d1016]/15 to-transparent"
                  />
                  <span className="absolute bottom-3.5 left-5 rounded-full border border-[#d4af37]/45 bg-[#0b0e14]/75 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#e7c667] backdrop-blur-md">
                    {cfg.label}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                  <div className="space-y-1.5 min-w-0">
                    <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-[26px] font-bold text-white leading-tight">
                      {cfg.shortLabel}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {cfg.consultations.map((c) => c.label).join(' · ')}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <Link
                      href={`/rezerwacja/${slug}`}
                      className="bm-consultation-btn flex-1 justify-center"
                    >
                      <Calendar className="h-4 w-4" />
                      <span>Umów wizytę</span>
                      <span aria-hidden="true">↗</span>
                    </Link>
                    <Link
                      href={`/sklep/${slug}`}
                      className="shop-alu-btn inline-flex items-center gap-1.5 rounded-xl px-4 py-3 text-xs font-semibold transition"
                    >
                      <span>Sklep</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href={`/koszyk/${slug}`}
                      className="shop-alu-btn inline-flex items-center gap-1.5 rounded-xl px-3.5 py-3 text-xs font-semibold transition"
                      aria-label={`Koszyk — ${cfg.shortLabel}`}
                    >
                      <ShoppingBag className="h-3.5 w-3.5 text-[#e7c667]" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="shop-alu-card rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <PhoneCall className="h-5 w-5 text-[#e7c667] shrink-0" />
            <div>
              <div className="text-sm font-bold text-white">Wolisz rezerwację telefoniczną?</div>
              <div className="text-xs text-slate-300">
                Rejestracja BM Clinic: poniedziałek–piątek, 8:00–20:00
              </div>
            </div>
          </div>
          <a
            href="tel:+48510432361"
            className="shop-alu-btn rounded-xl py-2.5 px-5 text-xs font-bold transition"
          >
            Zadzwoń: +48 510 432 361
          </a>
        </div>
      </div>
    </main>
  );
}
