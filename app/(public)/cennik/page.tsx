import { Suspense } from 'react';
import Link from 'next/link';
import { getServicesCatalog, type CatalogService } from '@/lib/servicesCatalog';
import { getShopInventory } from '@/lib/shopInventoryStore';
import { CATEGORY_THEMES } from '@/lib/categoryThemes';
import AddToCartButton from '@/components/cart/AddToCartButton';
import BookingDepositBanner from '@/components/cart/BookingDepositBanner';
import ShopCmlCatalogClient from '@/components/shop/ShopCmlCatalogClient';
import ShopPlaqueCarousel3D from '@/components/shop/ShopPlaqueCarousel3D';
import BujokMonogramLogo from '@/components/brand/BujokMonogramLogo';
import {
  Calendar,
  ArrowRight,
  CreditCard,
  ShieldCheck,
  Sparkles,
  ShoppingBag,
  PhoneCall,
} from 'lucide-react';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Zapłać online',
  description:
    'Jeden cennik zabiegów i płatności online BM Clinic — proktologia, żylaki i naczynka, chirurgia ogólna oraz zestawy pozabiegowe CML. Rezerwuj termin lub kup online przez Przelewy24.',
};

function resolveServicePlaque(service: CatalogService): string {
  if (service.categorySlug === 'proktologia') {
    return '/brand/shop/plaque-bujok-protect.webp';
  }
  if (service.categorySlug === 'zylaki-naczynka') {
    if (service.slug.includes('twarz')) {
      return '/brand/shop/plaque-estetyka-twarz.webp';
    }
    return '/brand/shop/plaque-flebologia-nogi.webp';
  }
  if (service.categorySlug === 'chirurgia-ogolna') {
    return '/brand/shop/plaque-sylwetka-cialo.webp';
  }
  if (service.categorySlug === 'medycyna-estetyczna') {
    return '/brand/shop/plaque-estetyka-twarz.webp';
  }
  return '/brand/shop/plaque-bujok-protect.webp';
}

function resolveCategoryBadge(categorySlug: string): string {
  if (categorySlug === 'proktologia') return 'Proktologia';
  if (categorySlug === 'zylaki-naczynka') return 'Flebologia';
  if (categorySlug === 'chirurgia-ogolna') return 'Chirurgia';
  if (categorySlug === 'medycyna-estetyczna') return 'Medycyna estetyczna';
  return 'Specjalistyka';
}

function formatPln(priceGrosze: number): string {
  const pln = Math.round(priceGrosze / 100);
  return pln.toLocaleString('pl-PL');
}

function usesExactPrice(slug: string): boolean {
  return [
    'konsultacja-proktologiczna',
    'anoskopia',
    'rektoskopia',
    'leczenie-hemoroidow-ambulatoryjne',
    'laserowe-leczenie-hemoroidow',
    'leczenie-szczeliny-odbytu-toksyna-botulinowa',
    'laserowa-plastyka-okolicy-odbytu',
    'kontrola-po-zabiegu-proktologicznym',
    'konsultacja-fleboologiczna',
    'usg-doppler-zyl-konczyn',
    'laseroterapia-naczyniowa',
    'mikroflebektomia-piankowa',
    'kontrola-po-zabiegu-naczyniowym',
    'konsultacja-chirurgiczna',
    'kontrola-po-zabiegu-chirurgicznym',
    'e-wizyta-proktologiczna',
    'e-wizyta-flebologiczna',
    'e-wizyta-chirurgiczna',
    'e-wizyta-estetyczna',
  ].includes(slug);
}

export default async function CennikPage() {
  const [services, cmlInventory] = await Promise.all([
    getServicesCatalog(),
    Promise.resolve(getShopInventory()),
  ]);

  const categories = Object.keys(CATEGORY_THEMES).map((slug) => ({
    theme: CATEGORY_THEMES[slug],
    items: services.filter((s) => s.categorySlug === slug),
  }));

  return (
    <main className="shop-graphite-canvas min-h-screen py-12 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl space-y-10">
        {/* Header Banner na tafli z czarnego szkła */}
        <div className="shop-stage-bg rounded-3xl p-6 sm:p-10 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 h-64 w-64 translate-x-16 -translate-y-16 rounded-full bg-[#d4af37]/12 blur-3xl pointer-events-none" />
          <div className="relative z-10 grid items-center gap-8 md:grid-cols-[1fr_210px] lg:grid-cols-[1fr_230px]">
            <div className="space-y-5">
              <div>
                <div className="mb-3">
                  <BujokMonogramLogo variant="dark" size="sm" />
                </div>
                <span className="text-xs font-bold tracking-widest text-[#d4af37] uppercase">
                  Sklep &amp; Cennik · Rezerwacja · Płatności Przelewy24
                </span>
                <h1 className="mt-2 font-[family-name:var(--font-fraunces)] text-3xl font-bold sm:text-4xl lg:text-5xl text-[#f7eedb]">
                  Zapłać online
                </h1>
                <p className="mt-4 max-w-2xl text-slate-300 text-sm sm:text-base leading-relaxed">
                  Jeden aktualny cennik dla całej kliniki. Wybierz zabieg na karuzeli poniżej lub z pełnych sekcji specjalizacji, aby od razu zarezerwować termin u specjalisty albo opłacić procedurę online (ważność przez 3 miesiące).
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/rezerwacja"
                  className="btn-gold inline-flex min-h-[46px] items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold transition"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Umów wizytę</span>
                </Link>
                <Link
                  href="/e-wizyty"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-emerald-400/45 bg-emerald-500/15 px-4 py-2.5 text-xs font-semibold text-emerald-200 transition hover:bg-emerald-500/25"
                >
                  <PhoneCall className="h-4 w-4" />
                  <span>Teleporada telefoniczna</span>
                </Link>
                <a
                  href="#kolekcja-karuzela"
                  className="shop-alu-btn inline-flex min-h-[46px] items-center gap-2 rounded-xl border-[#d4af37]/50 px-4 py-2.5 text-xs font-semibold text-[#e7c667] transition"
                >
                  <span>Zobacz Karuzelę 3D ↓</span>
                </a>
                <Link
                  href="/sklep/koszyk"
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
              aria-label="Przejdź do kolekcji zabiegów"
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

        {/* Interaktywna karuzela 3D z kryształowymi plakietkami */}
        <div id="kolekcja-karuzela">
          <ShopPlaqueCarousel3D services={services} cmlInventory={cmlInventory} />
        </div>

        {/* Benefits bar — tafle z czarnego szkła */}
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
              <p className="text-[11px] text-slate-300 mt-0.5">Zrealizuj zakupioną procedurę lub konsultację w ciągu 3 miesięcy</p>
            </div>
          </div>
          <div className="shop-alu-card flex items-center gap-3.5 rounded-2xl p-5">
            <Sparkles className="h-6 w-6 text-sky-400 shrink-0" />
            <div>
              <h4 className="text-xs font-bold text-white">Rezerwacja lub zakup</h4>
              <p className="text-[11px] text-slate-300 mt-0.5">Umów wizytę albo opłać z góry jako E-Voucher (3 mies.)</p>
            </div>
          </div>
        </div>

        {/* Categories Sections — każda sekcja na tafli z czarnego szkła, kafle spójne z karuzelą */}
        <div id="pelny-cennik" className="space-y-10 pt-2">
          {categories.map(({ theme, items }) => (
            <section
              key={theme.slug}
              id={`cat-${theme.slug}`}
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
                    {theme.label}
                  </h2>
                </div>
                <span className="rounded-full border border-[#d4af37]/30 bg-[#0d1017] px-3.5 py-1 font-mono text-xs text-[#e7c667] ml-auto">
                  {items.length} {items.length === 1 ? 'procedura' : 'procedur'}
                </span>
              </div>

              {items.length === 0 ? (
                <div className="relative z-10 rounded-2xl border border-dashed border-[#d4af37]/25 p-8 text-center text-sm text-slate-400">
                  Brak dostępnych usług w tej kategorii.
                </div>
              ) : (
                <div className="relative z-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((s) => {
                    const plaqueSrc = resolveServicePlaque(s);
                    const catBadge = resolveCategoryBadge(s.categorySlug);
                    const exact = usesExactPrice(s.slug);
                    const isEWizyta = s.slug.startsWith('e-wizyta-');
                    const detailHref = isEWizyta
                      ? `/e-wizyty?usluga=${s.slug}`
                      : `/uslugi/${s.categorySlug}/${s.slug}`;
                    const bookingHref = isEWizyta
                      ? `/e-wizyty?usluga=${s.slug}`
                      : `/rezerwacja?serviceId=${s.id}`;

                    return (
                      <article
                        key={s.id}
                        className={`shop-obsidian-tile flex flex-col overflow-hidden rounded-2xl p-5 ${
                          isEWizyta ? 'ring-1 ring-emerald-400/40' : ''
                        }`}
                      >
                        {/* Top Eyebrow: Category + Duration Pill (identycznie jak na karuzeli) */}
                        <div className="flex items-center justify-between gap-2 pb-3">
                          <span className="text-[10px] font-bold tracking-[0.18em] text-[#d4af37] uppercase">
                            {catBadge}
                          </span>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${
                              isEWizyta
                                ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200'
                                : 'border-[#d4af37]/25 bg-[#141720] text-[#c7cdd8]'
                            }`}
                          >
                            {isEWizyta ? `📞 Telefon · ${s.durationMin} min` : `${s.durationMin} min`}
                          </span>
                        </div>

                        {/* Kryształowa plakietka na czarnym aksamitnym postumencie (spójna z karuzelą) */}
                        <Link
                          href={detailHref}
                          className="group relative flex h-[215px] w-full items-center justify-center overflow-hidden rounded-xl border border-[#d4af37]/22 bg-[#040508]"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={plaqueSrc}
                            alt={s.name}
                            className="h-full w-full object-cover object-center will-change-transform [backface-visibility:hidden] transition-transform duration-[1350ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                            loading="lazy"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#06070a]/35 via-transparent to-[#06070a]/85"
                          />
                        </Link>

                        {/* Tytuł szeryfowy w złocie + opis */}
                        <div className="mt-3.5 text-center">
                          <h3 className="font-[family-name:var(--font-fraunces)] text-lg font-semibold leading-snug text-[#e7c667]">
                            <Link
                              href={detailHref}
                              className="hover:underline"
                            >
                              {s.name}
                            </Link>
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#b9c1ce] line-clamp-3">
                            {s.seoSummary}
                          </p>
                        </div>

                        {/* Dolny pasek ceny, zakupu online i rezerwacji (jak na karuzeli) */}
                        <div className="mt-auto pt-4">
                          <div className="border-t border-[#d4af37]/25 pt-3.5">
                            <div className="flex items-end justify-between gap-2">
                              <div>
                                <span className="block text-[10px] tracking-[0.14em] text-slate-400 uppercase">
                                  {isEWizyta ? 'Teleporada telefoniczna' : 'Cena · ważność 3 mies.'}
                                </span>
                                <span className="font-[family-name:var(--font-fraunces)] text-xl font-bold text-[#f6ecd7]">
                                  {exact ? '' : 'od '}
                                  {formatPln(s.priceGrosze)} zł
                                </span>
                              </div>

                              <AddToCartButton
                                variant="obsidian"
                                label="Kup"
                                addedLabel="W koszyku"
                                service={{
                                  serviceId: s.id,
                                  name: s.name,
                                  priceGrosze: s.priceGrosze,
                                }}
                              />
                            </div>

                            <Link
                              href={bookingHref}
                              className="btn-gold mt-3 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-semibold transition"
                            >
                              {isEWizyta ? (
                                <PhoneCall className="h-3.5 w-3.5" />
                              ) : (
                                <Calendar className="h-3.5 w-3.5" />
                              )}
                              <span>{isEWizyta ? 'Umów e-wizytę' : 'Umów wizytę'}</span>
                            </Link>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          ))}
        </div>

        {/* CML Kits & Products from Inventory — na tafli z czarnego szkła */}
        <ShopCmlCatalogClient initialProducts={cmlInventory} />

        {/* Bottom Booking Guarantee Pill */}
        <div className="shop-alu-card rounded-2xl p-6 text-center sm:flex sm:items-center sm:justify-between">
          <div className="text-left">
            <h4 className="font-semibold text-white">Masz pytania co do wyceny zabiegu?</h4>
            <p className="text-xs text-slate-300 mt-1">
              Podczas konsultacji lekarz określa dokładny zakres leczenia. Zakupione online procedury i konsultacje zachowują ważność przez 3 miesiące.
            </p>
          </div>
          <Link
            href="/kontakt"
            className="shop-gold-cta mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold sm:mt-0 transition"
          >
            Skontaktuj się z rejestracją
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </main>
  );
}
