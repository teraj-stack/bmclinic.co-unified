import { Suspense } from 'react';
import Link from 'next/link';
import { getServicesCatalog } from '@/lib/servicesCatalog';
import { getShopInventory } from '@/lib/shopInventoryStore';
import { CATEGORY_THEMES } from '@/lib/categoryThemes';
import AddToCartButton from '@/components/cart/AddToCartButton';
import BookingDepositBanner from '@/components/cart/BookingDepositBanner';
import ShopCmlCatalogClient from '@/components/shop/ShopCmlCatalogClient';
import ShopPlaqueCarousel3D from '@/components/shop/ShopPlaqueCarousel3D';
import BujokMonogramLogo from '@/components/brand/BujokMonogramLogo';
import {
  Calendar,
  Clock,
  Shield,
  ArrowRight,
  CreditCard,
  ShieldCheck,
  Sparkles,
  ShoppingBag,
} from 'lucide-react';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Zapłać online — Cennik Zabiegów i Konsultacji',
  description:
    'Jeden cennik zabiegów i płatności online BM Clinic — proktologia, żylaki i naczynka, chirurgia ogólna oraz zestawy pozabiegowe CML. Rezerwuj termin lub kup online przez Przelewy24.',
};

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
        {/* Header Banner + Uploaded Bujok Medical Visual Showcase */}
        <div className="shop-alu-card rounded-3xl p-6 sm:p-10 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 h-64 w-64 translate-x-16 -translate-y-16 rounded-full bg-[#d4af37]/12 blur-3xl" />
          <div className="relative z-10 grid items-center gap-8 md:grid-cols-[1fr_210px] lg:grid-cols-[1fr_230px]">
            <div className="space-y-5">
              <div>
                <div className="mb-3"><BujokMonogramLogo variant="dark" size="sm" /></div>
                <span className="text-xs font-bold tracking-widest text-[#d4af37] uppercase">
                  Sklep &amp; Cennik · Rezerwacja · Płatności Przelewy24
                </span>
                <h1 className="mt-2 font-[family-name:var(--font-fraunces)] text-3xl font-bold sm:text-4xl lg:text-5xl">
                  Zapłać online &amp; Cennik Zabiegów
                </h1>
                <p className="mt-4 max-w-2xl text-slate-300 text-sm sm:text-base leading-relaxed">
                  Jeden aktualny cennik dla całej kliniki. Wybierz zabieg na karuzeli poniżej, aby od razu zarezerwować termin u specjalisty albo dodać usługę lub zestaw pozabiegowy do koszyka i opłacić online.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/rezerwacja"
                  className="btn-gold inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold transition"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Umów wizytę</span>
                </Link>
                <a
                  href="#kolekcja-karuzela"
                  className="shop-alu-btn inline-flex min-h-[44px] items-center gap-2 rounded-xl border-[#d4af37]/50 px-4 py-2.5 text-xs font-semibold text-[#e7c667] transition"
                >
                  <span>Zobacz Karuzelę 3D ↓</span>
                </a>
                <Link
                  href="/sklep/koszyk"
                  className="shop-alu-btn inline-flex min-h-[44px] items-center gap-2 rounded-xl border-[#d4af37]/40 px-4 py-2.5 text-xs font-semibold text-[#f3e6cf] transition"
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
              className="group mx-auto block w-[180px] sm:w-[205px] lg:w-[225px] overflow-hidden rounded-2xl border border-[#d4af37]/45 bg-[#07080b] shadow-[0_24px_48px_-14px_rgba(0,0,0,0.9)] transition hover:border-[#e7c667]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/shop/bujok-prestige-reception.webp"
                alt="Bujok Medical — Prestige Clinical Care"
                className="w-full h-auto object-contain transition duration-500 group-hover:scale-[1.02]"
              />
            </a>
          </div>
        </div>

        <Suspense fallback={null}>
          <BookingDepositBanner />
        </Suspense>

        {/* Interaktywna karuzela 3D z kryształowymi plakietkami */}
        <div id="kolekcja-karuzela"><ShopPlaqueCarousel3D services={services} cmlInventory={cmlInventory} /></div>

        {/* Benefits bar */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="shop-alu-card flex items-center gap-3 rounded-2xl p-4">
            <CreditCard className="h-6 w-6 text-amber-500 shrink-0" />
            <div>
              <h4 className="text-xs font-bold text-white">Płatności Przelewy24</h4>
              <p className="text-[11px] text-slate-400">BLIK, karty, szybki przelew online</p>
            </div>
          </div>
          <div className="shop-alu-card flex items-center gap-3 rounded-2xl p-4">
            <ShieldCheck className="h-6 w-6 text-emerald-500 shrink-0" />
            <div>
              <h4 className="text-xs font-bold text-white">Ważność przez 12 miesięcy</h4>
              <p className="text-[11px] text-slate-400">Zrealizuj zabieg w dogodnym czasie</p>
            </div>
          </div>
          <div className="shop-alu-card flex items-center gap-3 rounded-2xl p-4">
            <Sparkles className="h-6 w-6 text-sky-500 shrink-0" />
            <div>
              <h4 className="text-xs font-bold text-white">Rezerwacja lub zakup</h4>
              <p className="text-[11px] text-slate-400">Umów wizytę albo opłać z góry jako E-Voucher</p>
            </div>
          </div>
        </div>

        {/* Categories Sections */}
        <div id="pelny-cennik" className="space-y-12 pt-4">
          {categories.map(({ theme, items }) => (
            <section key={theme.slug} id={`cat-${theme.slug}`} className="space-y-4">
              <div className="flex items-center gap-3 border-b border-white/10 pb-3">
                <span
                  className="h-3.5 w-3.5 rounded-full shadow-sm"
                  style={{ backgroundColor: theme.accent }}
                />
                <h2
                  className="font-[family-name:var(--font-fraunces)] text-2xl font-bold"
                  style={{ color: theme.accent }}
                >
                  {theme.label}
                </h2>
                <span className="text-xs text-slate-500 font-medium ml-auto">
                  {items.length} {items.length === 1 ? 'zabieg' : 'zabiegów'}
                </span>
              </div>

              {items.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500 dark:border-slate-800">
                  Brak dostępnych usług w tej kategorii.
                </div>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2">
                  {items.map((s) => (
                    <div
                      key={s.id}
                      className="shop-alu-card flex flex-col justify-between rounded-2xl p-6 transition hover:border-[#d4af37]/45"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <Link
                            href={`/uslugi/${s.categorySlug}/${s.slug}`}
                            className="font-bold text-lg text-white hover:text-[#f0cf7b] transition"
                          >
                            {s.name}
                          </Link>
                          <span className="shrink-0 rounded-full border border-[#d4af37]/35 bg-[#d4af37]/15 px-3 py-1 text-xs font-bold text-[#f0cf7b]">
                            od {(s.priceGrosze / 100).toFixed(2)} zł
                          </span>
                        </div>

                        <p className="mt-2 text-xs text-slate-300 line-clamp-2 leading-relaxed">
                          {s.seoSummary}
                        </p>

                        <div className="mt-4 flex items-center gap-4 text-xs text-slate-500">
                          <span className="flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5 text-slate-400" />
                            {s.durationMin} min
                          </span>
                          <span className="flex items-center gap-1">
                            <Shield className="h-3.5 w-3.5 text-slate-400" />
                            Zabieg 1-Dnia
                          </span>
                        </div>
                      </div>

                      <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3.5">
                        <Link
                          href={`/rezerwacja?serviceId=${s.id}`}
                          className="btn-gold inline-flex items-center gap-2 min-h-[44px] rounded-xl px-4 py-2.5 text-xs font-semibold transition"
                        >
                          <Calendar className="h-3.5 w-3.5" />
                          <span>Umów wizytę</span>
                        </Link>

                        <AddToCartButton
                          service={{
                            serviceId: s.id,
                            name: s.name,
                            priceGrosze: s.priceGrosze,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>

        {/* CML Kits & Products from Inventory */}
        <ShopCmlCatalogClient initialProducts={cmlInventory} />

        {/* Bottom Booking Guarantee Pill */}
        <div className="shop-alu-card rounded-2xl border border-[#d4af37]/30 p-6 text-center sm:flex sm:items-center sm:justify-between">
          <div className="text-left">
            <h4 className="font-semibold text-white">Masz pytania co do wyceny zabiegu?</h4>
            <p className="text-xs text-slate-300 mt-1">
              Podczas pierwszej konsultacji lekarz określi dokładny zakres leczenia.
            </p>
          </div>
          <Link
            href="/kontakt"
            className="shop-gold-cta mt-4 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold sm:mt-0 transition"
          >
            Skontaktuj się z rejestracją
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </main>
  );
}
