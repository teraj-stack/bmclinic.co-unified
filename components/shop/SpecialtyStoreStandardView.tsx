import { Suspense } from 'react';
import Link from 'next/link';
import type { CatalogService } from '@/lib/servicesCatalog';
import type { ShopInventoryProduct } from '@/lib/shopInventoryStore';
import AddToCartButton from '@/components/cart/AddToCartButton';
import BookingDepositBanner from '@/components/cart/BookingDepositBanner';
import ShopPlaqueCarousel3D from '@/components/shop/ShopPlaqueCarousel3D';
import BujokMonogramLogo from '@/components/brand/BujokMonogramLogo';
import {
  SPECIALTY_CONFIGS,
  type SpecialtySlug,
} from '@/lib/specialtyBookingConfig';
import {
  Calendar,
  ArrowRight,
  ArrowLeft,
  CreditCard,
  ShieldCheck,
  Sparkles,
  ShoppingBag,
  PhoneCall,
} from 'lucide-react';

interface Props {
  specialty: SpecialtySlug;
  services: CatalogService[];
  cmlInventory: ShopInventoryProduct[];
}

function formatPln(priceGrosze: number): string {
  const pln = Math.round(priceGrosze / 100);
  return pln.toLocaleString('pl-PL');
}

function resolveServicePlaque(specialty: SpecialtySlug, slug: string): string {
  if (specialty === 'flebologia' && slug.includes('twarz')) {
    return '/brand/shop/plaque-estetyka-twarz.webp';
  }
  return SPECIALTY_CONFIGS[specialty].plaqueImage;
}

export default function SpecialtyStoreStandardView({
  specialty,
  services,
  cmlInventory,
}: Props) {
  const cfg = SPECIALTY_CONFIGS[specialty];
  const stationaryConsult = cfg.consultations[0];
  const teleporadaConsult = cfg.consultations.find((c) => c.group === 'teleporada');

  // Ściśle wyizolowana lista usług tej jednej specjalizacji
  const catalogMatches = services.filter(
    (s) =>
      s.categorySlug === cfg.categorySlug &&
      s.id !== 'srv-anoskopia' &&
      s.id !== 'srv-rektoskopia' &&
      s.id !== 'srv-usg-doppler-zyl-konczyn'
  );

  const displayItems = [
    ...cfg.consultations.map((c) => ({
      id: c.id,
      slug: c.id,
      name: c.label,
      durationMin: c.durationMin,
      priceGrosze: c.priceGrosze,
      seoSummary:
        c.group === 'teleporada'
          ? `Rozmowa telefoniczna z lekarzem (${cfg.shortLabel}) o umówionej godzinie — omówienie objawów, wyników i planu leczenia.`
          : `Wizyta stacjonarna (${cfg.shortLabel}) przy ul. Targowej 44 w Warszawie z pełną oceną lekarską i planem dalszego postępowania.`,
      isEWizyta: c.group === 'teleporada',
      exactPrice: true,
    })),
    ...catalogMatches
      .filter((s) => !cfg.consultations.some((c) => c.id === s.id))
      .map((s) => ({
        id: s.id,
        slug: s.slug,
        name: s.name,
        durationMin: s.durationMin,
        priceGrosze: s.priceGrosze,
        seoSummary: s.seoSummary,
        isEWizyta: s.slug.startsWith('e-wizyta-'),
        exactPrice: false,
      })),
    ...(cfg.extraShopItems ?? [])
      .filter(
        (ex) =>
          !cfg.consultations.some((c) => c.id === ex.id) &&
          !catalogMatches.some((s) => s.id === ex.id)
      )
      .map((ex) => ({
        id: ex.id,
        slug: ex.slug,
        name: ex.name,
        durationMin: ex.durationMin,
        priceGrosze: ex.priceGrosze,
        seoSummary: ex.seoSummary,
        isEWizyta: false,
        exactPrice: false,
      })),
  ];

  const terminHref = `/rezerwacja/${cfg.slug}/termin?serviceId=${encodeURIComponent(stationaryConsult.id)}`;
  const teleporadaHref = teleporadaConsult
    ? `/rezerwacja/${cfg.slug}/termin?serviceId=${encodeURIComponent(teleporadaConsult.id)}`
    : null;

  return (
    <main className="shop-graphite-canvas min-h-screen py-12 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl space-y-10">
        {/* SEKCJA 1: Wystandaryzowana karta czarnego szkła (niezmieniony układ: Umów wizytę + Teleporada + Karuzela 3D + Koszyk) */}
        <div className="shop-stage-bg rounded-3xl p-6 sm:p-10 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 h-64 w-64 translate-x-16 -translate-y-16 rounded-full bg-[#d4af37]/12 blur-3xl pointer-events-none" />
          <div className="relative z-10 grid items-center gap-8 md:grid-cols-[1fr_210px] lg:grid-cols-[1fr_230px]">
            <div className="space-y-5">
              <div>
                <div className="mb-3 flex flex-wrap items-center gap-3">
                  <BujokMonogramLogo variant="dark" size="sm" />
                  <Link
                    href={cfg.backPageHref}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold text-slate-300 transition hover:border-[#e7c667]/50 hover:text-white"
                  >
                    <ArrowLeft className="h-3 w-3" />
                    <span>{cfg.backPageLabel}</span>
                  </Link>
                </div>
                <span className="text-xs font-bold tracking-widest text-[#d4af37] uppercase">
                  {cfg.label} · Rezerwacja · Płatności Przelewy24
                </span>
                <h1 className="mt-2 font-[family-name:var(--font-fraunces)] text-3xl font-bold sm:text-4xl lg:text-5xl text-[#f7eedb]">
                  Zapłać online
                </h1>
                <p className="mt-4 max-w-2xl text-slate-300 text-sm sm:text-base leading-relaxed">
                  {cfg.shopSubtitle} Wybierz zabieg na karuzeli poniżej lub z listy procedur, aby od
                  razu zarezerwować termin u specjalisty albo opłacić procedurę online (ważność przez 3 miesiące).
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href={terminHref}
                  className="bm-consultation-btn"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Umów wizytę</span>
                  <span aria-hidden="true">↗</span>
                </Link>
                {teleporadaHref && (
                  <Link
                    href={teleporadaHref}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-emerald-400/45 bg-emerald-500/15 px-4 py-2.5 text-xs font-semibold text-emerald-200 transition hover:bg-emerald-500/25"
                  >
                    <PhoneCall className="h-4 w-4" />
                    <span>Teleporada telefoniczna</span>
                  </Link>
                )}
                <a
                  href="#kolekcja-karuzela"
                  className="shop-alu-btn inline-flex min-h-[46px] items-center gap-2 rounded-xl border-[#d4af37]/50 px-4 py-2.5 text-xs font-semibold text-[#e7c667] transition"
                >
                  <span>Zobacz Karuzelę 3D ↓</span>
                </a>
                <Link
                  href={`/koszyk/${cfg.slug}`}
                  className="shop-alu-btn inline-flex min-h-[46px] items-center gap-2 rounded-xl border-[#d4af37]/40 px-4 py-2.5 text-xs font-semibold text-[#f3e6cf] transition"
                >
                  <ShoppingBag className="h-4 w-4 text-[#e7c667]" />
                  <span>Koszyk</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#e7c667]" />
                </Link>
              </div>
            </div>

            <a
              href="#kolekcja-karuzela"
              aria-label={`Przejdź do kolekcji zabiegów — ${cfg.shortLabel}`}
              className="group mx-auto block w-[180px] sm:w-[205px] lg:w-[225px] overflow-hidden rounded-2xl border border-[#d4af37]/45 bg-[#040508] shadow-[0_24px_48px_-14px_rgba(0,0,0,0.92)] transition hover:border-[#e7c667]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/shop/bujok-prestige-reception.webp"
                alt="Bujok Medical — Prestige Clinical Care"
                className="w-full h-auto object-contain will-change-transform [backface-visibility:hidden] transition-transform duration-[1350ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              />
            </a>
          </div>
        </div>

        <Suspense fallback={null}>
          <BookingDepositBanner />
        </Suspense>

        {/* SEKCJA 2: Interaktywna karuzela 3D z kryształowymi plakietkami — wyłącznie dla tej specjalizacji */}
        <div id="kolekcja-karuzela">
          <ShopPlaqueCarousel3D
            services={services}
            cmlInventory={cmlInventory}
            lockedSpecialty={cfg.slug}
          />
        </div>

        {/* Pasek korzyści */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="shop-alu-card flex items-center gap-3.5 rounded-2xl p-5">
            <CreditCard className="h-6 w-6 text-[#e7c667] shrink-0" />
            <div>
              <h4 className="text-xs font-bold text-white">Płatności Przelewy24</h4>
              <p className="text-[11px] text-slate-300 mt-0.5">BLIK, karty, szybki przelew online</p>
            </div>
          </div>
          <div className="shop-alu-card flex items-center gap-3.5 rounded-2xl p-5">
            <ShieldCheck className="h-6 w-6 text-emerald-400 shrink-0" />
            <div>
              <h4 className="text-xs font-bold text-white">Ważność przez 3 miesiące</h4>
              <p className="text-[11px] text-slate-300 mt-0.5">
                Zrealizuj zakupioną procedurę lub konsultację w ciągu 3 miesięcy
              </p>
            </div>
          </div>
          <div className="shop-alu-card flex items-center gap-3.5 rounded-2xl p-5">
            <Sparkles className="h-6 w-6 text-sky-400 shrink-0" />
            <div>
              <h4 className="text-xs font-bold text-white">Rezerwacja lub zakup</h4>
              <p className="text-[11px] text-slate-300 mt-0.5">
                Umów wizytę albo opłać z góry jako E-Voucher (3 mies.)
              </p>
            </div>
          </div>
        </div>

        {/* SEKCJA 3: Lista usług wyłącznie dla tej specjalizacji */}
        <section
          id="pelny-cennik"
          className="shop-stage-bg relative overflow-hidden rounded-3xl px-4 py-7 sm:px-8 sm:py-9 space-y-6"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 top-5 bottom-5 rounded-2xl border border-[#d4af37]/10"
          />

          <div className="relative z-10 flex flex-wrap items-center gap-3 border-b border-[#d4af37]/25 pb-4">
            <span
              className="h-3.5 w-3.5 rounded-full shadow-sm ring-2 ring-white/15"
              style={{ backgroundColor: '#e7c667' }}
            />
            <div>
              <span className="block text-[10px] font-bold tracking-[0.22em] text-[#d4af37] uppercase">
                Bujok Medical · Specjalizacja
              </span>
              <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-semibold text-[#f3e6cf]">
                {cfg.label}
              </h2>
            </div>
            <span className="rounded-full border border-[#d4af37]/30 bg-[#0d1017] px-3.5 py-1 font-mono text-xs text-[#e7c667] ml-auto">
              {displayItems.length} {displayItems.length === 1 ? 'procedura' : 'procedur'}
            </span>
          </div>

          <div className="relative z-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {displayItems.map((s) => {
              const plaqueSrc = resolveServicePlaque(cfg.slug, s.slug);
              const itemBookingHref = `/rezerwacja/${cfg.slug}/termin?serviceId=${encodeURIComponent(s.id)}`;

              return (
                <article
                  key={s.id}
                  className={`shop-obsidian-tile flex flex-col overflow-hidden rounded-2xl p-5 ${
                    s.isEWizyta ? 'ring-1 ring-emerald-400/40' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 pb-3">
                    <span className="text-[10px] font-bold tracking-[0.18em] text-[#d4af37] uppercase">
                      {cfg.shortLabel}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[10px] font-medium ${
                        s.isEWizyta
                          ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200'
                          : 'border-white/12 bg-white/[0.04] text-slate-300'
                      }`}
                    >
                      {s.isEWizyta ? `📞 Telefon · ${s.durationMin} min` : `${s.durationMin} min`}
                    </span>
                  </div>

                  <div className="group mb-4 aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#d4af37]/25 bg-[#090a0d]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={plaqueSrc}
                      alt={s.name}
                      className="h-full w-full object-cover object-center will-change-transform [backface-visibility:hidden] transition-transform duration-[1350ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-4">
                    <div>
                      <h3 className="font-[family-name:var(--font-fraunces)] text-lg font-semibold leading-snug text-[#f7eedb]">
                        {s.name}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-slate-300">{s.seoSummary}</p>
                    </div>

                    <div className="space-y-3 border-t border-white/10 pt-3.5">
                      <div className="flex items-baseline justify-between">
                        <span className="text-[11px] text-slate-400">
                          {s.isEWizyta ? 'Teleporada telefoniczna' : 'Cena · ważność 3 mies.'}
                        </span>
                        <span className="text-lg font-bold text-[#f0cf7b]">
                          {s.exactPrice ? '' : 'od '}
                          {formatPln(s.priceGrosze)} zł
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <AddToCartButton
                          service={{
                            serviceId: s.id,
                            name: s.name,
                            priceGrosze: s.priceGrosze,
                            specialty: cfg.slug,
                          }}
                          label="Kup"
                          variant="obsidian"
                          className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#d4af37]/50 bg-[#12151d] px-3 py-2 text-xs font-semibold text-[#f3e6cf] transition hover:border-[#e7c667] hover:text-[#e7c667] cursor-pointer"
                        />
                        <Link
                          href={itemBookingHref}
                          className="bm-consultation-btn flex-1 !px-3"
                        >
                          <span>{s.isEWizyta ? 'Umów e-wizytę' : 'Umów wizytę'}</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Koniec listy procedur — bez zbędnej sekcji magazynu/apteczki CML */}
      </div>
    </main>
  );
}
