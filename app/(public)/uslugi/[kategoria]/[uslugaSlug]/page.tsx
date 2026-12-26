import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCategoryTheme } from '@/lib/categoryThemes';
import { getServiceBySlug, getServicesByCategory, getServicesCatalog } from '@/lib/servicesCatalog';
import AddToCartButton from '@/components/cart/AddToCartButton';
import SafetyClearanceShield from '@/components/shared/SafetyClearanceShield';
import {
  Calendar,
  Clock,
  ShieldCheck,
  ArrowLeft,
  ArrowRight,
  Check,
  MapPin,
} from 'lucide-react';

interface Props {
  params: Promise<{ kategoria: string; uslugaSlug: string }>;
}

export async function generateStaticParams() {
  const services = await getServicesCatalog();
  return services.map((s) => ({ kategoria: s.categorySlug, uslugaSlug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { kategoria, uslugaSlug } = await params;
  const service = await getServiceBySlug(uslugaSlug);
  if (!service) return {};

  return {
    title: `${service.name} – cena, przebieg zabiegu`,
    description: service.seoSummary,
    alternates: {
      canonical: `/uslugi/${kategoria}/${uslugaSlug}`,
    },
    openGraph: { title: service.name, description: service.seoSummary },
  };
}

export default async function UslugaPage({ params }: Props) {
  const { kategoria, uslugaSlug } = await params;
  const service = await getServiceBySlug(uslugaSlug);
  const theme = getCategoryTheme(kategoria);

  if (!service || !theme || service.categorySlug !== kategoria) notFound();
  const isProk = kategoria === 'proktologia';
  const isChir = kategoria === 'chirurgia-ogolna';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    name: service.name,
    description: service.fullDescription,
    procedureType: 'http://schema.org/NoninvasiveProcedure',
    offers: { '@type': 'Offer', priceCurrency: 'PLN', price: service.priceGrosze / 100 },
  };

  if (isChir) {
    const siblingServices = (await getServicesByCategory('chirurgia-ogolna')).filter(
      (s) => s.slug !== service.slug
    );

    const visitSteps = [
      {
        num: '01',
        title: 'Kwalifikacja i rozmowa z lek. Janem Bujokiem',
        desc: 'Spokojna ocena zmiany lub dolegliwości, omówienie metody leczenia, znieczulenia oraz ewentualnego badania histopatologicznego.',
      },
      {
        num: '02',
        title: 'Sprawny zabieg w znieczuleniu miejscowym',
        desc: 'Procedura odbywa się w sterylnej sali zabiegowej bez konieczności hospitalizacji — wracasz do domu tego samego dnia.',
      },
      {
        num: '03',
        title: 'Opatrunek, kontrola i opieka Bezpieczne gojenie',
        desc: 'Otrzymujesz jasne zalecenia domowe, termin kontroli lub zdjęcia szwów oraz dostęp do aplikacji Bezpieczne gojenie.',
      },
    ];

    return (
      <div className="mx-auto max-w-5xl space-y-8 pb-10 text-[#161538]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* Nawigacja powrotna spójna z /lp/chirurgia-ogolna */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/uslugi/chirurgia-ogolna"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#dce0ee] bg-white/95 px-4 py-2 text-xs font-semibold text-[#161538] shadow-sm transition hover:border-[#aeb5cd] hover:bg-[#f7f8fc]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#7a685c]" />
            <span>Wszystkie zabiegi: Chirurgia Ogólna</span>
          </Link>

          <Link
            href="/prowadzenie-gojenia?dzial=chirurgia-ogolna"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#dce0ee] bg-white/95 px-4 py-2 text-xs font-semibold text-[#161538] shadow-sm transition hover:border-[#aeb5cd] hover:bg-[#f7f8fc]"
          >
            <span>Bezpieczne gojenie →</span>
          </Link>
        </div>

        {/* Główna perłowo-biała karta zabiegu */}
        <article className="rounded-[30px] border border-white bg-white/95 p-6 sm:p-10 backdrop-blur-md shadow-[0_18px_46px_-12px_rgba(24,22,58,0.09)] space-y-7">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#e0e4f0] bg-[#f6f7fc] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#52567a]">
              Chirurgia Ogólna · Zabieg 1-Dnia
            </span>

            <h1 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-5xl font-semibold leading-[1.1] tracking-[-0.02em] text-[#161538]">
              {service.name}
            </h1>

            <p className="max-w-3xl text-base sm:text-lg leading-relaxed text-[#343654]">
              {service.seoSummary}
            </p>
          </div>

          {/* Kafelki parametrów zabiegu */}
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-[#e6e9f4] bg-[#fafbfe] p-4">
              <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5c607e]">
                Orientacyjny koszt
              </div>
              <div className="mt-1 text-xl font-bold text-[#161538]">
                od {(service.priceGrosze / 100).toFixed(0)} zł
              </div>
            </div>

            <div className="rounded-2xl border border-[#e6e9f4] bg-[#fafbfe] p-4">
              <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5c607e]">
                Czas wizyty
              </div>
              <div className="mt-1 inline-flex items-center gap-1.5 text-xl font-bold text-[#161538]">
                <Clock className="h-4 w-4 text-[#7a685c]" />
                ok. {service.durationMin} min
              </div>
            </div>

            <div className="rounded-2xl border border-[#e6e9f4] bg-[#fafbfe] p-4">
              <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5c607e]">
                Tryb wykonania
              </div>
              <div className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-[#161538]">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#7a685c]" />
                Ambulatoryjnie · bez szpitala
              </div>
            </div>
          </div>

          {/* Opis kliniczny i zalety */}
          <div className="grid gap-5 lg:grid-cols-12 items-start border-t border-[#e8eaf3] pt-6">
            <div className="lg:col-span-7 space-y-3 text-sm sm:text-base leading-relaxed text-[#343654]">
              <h2 className="font-[family-name:var(--font-fraunces)] text-xl font-semibold text-[#161538]">
                Na czym polega procedura?
              </h2>
              <p>{service.fullDescription}</p>
              <p className="text-xs sm:text-sm text-[#5c607e] inline-flex items-center gap-1.5 pt-1">
                <MapPin className="h-3.5 w-3.5 text-[#7a685c]" />
                BM Clinic · ul. Targowa 44, Warszawa · lek. Jan Bujok, specjalista chirurgii ogólnej
              </p>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-[#e6e9f4] bg-[#fafbfe] p-5 space-y-3">
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#52567a]">
                Standard zabiegowy BM Clinic
              </div>
              <ul className="space-y-2.5 text-sm text-[#2f3252]">
                {[
                  'Skuteczne znieczulenie miejscowe bez narkozy',
                  'Szybki powrót do domu tego samego dnia',
                  'Pełna instrukcja pielęgnacji rany i blizny',
                  'Dostęp do aplikacji Bezpieczne gojenie',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#eef1f8] text-[#161538]">
                      <Check className="h-3 w-3 stroke-[2.5]" />
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Pasek akcji: Rezerwacja + Koszyk */}
          <div className="flex flex-col gap-3 border-t border-[#e8eaf3] pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={`/rezerwacja?serviceId=${service.id}`}
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full border border-[#d8dce9] bg-gradient-to-r from-[#ffffff] via-[#f8f9fd] to-[#f2ece7] px-7 py-3 text-sm sm:text-base font-bold text-[#161538] shadow-[0_12px_28px_-6px_rgba(24,22,58,0.11)] transition hover:brightness-[1.02]"
              >
                <Calendar className="h-4 w-4 text-[#7a685c]" />
                <span>Zarezerwuj wizytę online</span>
              </Link>

              <Link
                href="/lp/chirurgia-ogolna#cennik-leczenia"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#dce0ee] bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#161538] hover:border-[#aeb5cd] hover:bg-[#f7f8fc] transition"
              >
                <span>Zobacz cały cennik</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#7a685c]" />
              </Link>
            </div>

            <AddToCartButton
              service={{
                serviceId: service.id,
                name: service.name,
                priceGrosze: service.priceGrosze,
              }}
            />
          </div>
        </article>

        {/* Przebieg wizyty krok po kroku — spójne 3 białe kafle */}
        <section className="space-y-4">
          <div className="px-1">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#52567a]">
              Przebieg wizyty
            </p>
            <h2 className="mt-1 font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-semibold text-[#161538]">
              Jak wygląda leczenie krok po kroku
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {visitSteps.map((step) => (
              <div
                key={step.num}
                className="rounded-[24px] border border-white bg-white/95 p-6 backdrop-blur-md shadow-[0_14px_34px_-12px_rgba(24,22,58,0.08)] space-y-2.5"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#e0e4f0] bg-[#f6f7fc] text-xs font-bold text-[#52567a]">
                  {step.num}
                </span>
                <h3 className="text-base font-bold text-[#161538] leading-snug">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#464866]">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Tarcza Bezpieczeństwa */}
        <SafetyClearanceShield specialty="chirurgia-ogolna" compact />

        {/* Pozostałe podstrony Chirurgii Ogólnej */}
        {siblingServices.length > 0 && (
          <section className="rounded-[28px] border border-white bg-white/95 p-6 sm:p-8 backdrop-blur-md shadow-[0_14px_38px_-12px_rgba(24,22,58,0.08)] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-[family-name:var(--font-fraunces)] text-xl sm:text-2xl font-semibold text-[#161538]">
                Pozostałe zabiegi z zakresu Chirurgii Ogólnej
              </h2>
              <Link
                href="/uslugi/chirurgia-ogolna"
                className="text-xs font-semibold text-[#52567a] hover:text-[#161538] transition"
              >
                Strona główna Chirurgii →
              </Link>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {siblingServices.map((item) => (
                <Link
                  key={item.slug}
                  href={`/uslugi/chirurgia-ogolna/${item.slug}`}
                  className="group flex flex-col justify-between gap-2 rounded-2xl border border-[#e6e9f4] bg-[#fafbfe] p-4 transition hover:border-[#bfc6dc] hover:bg-white hover:shadow-sm"
                >
                  <div className="text-sm font-bold text-[#161538] leading-snug">
                    {item.name}
                  </div>
                  <div className="flex items-center justify-between text-xs text-[#5c607e]">
                    <span>od {(item.priceGrosze / 100).toFixed(0)} zł · {item.durationMin} min</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#161538] transition-transform group-hover:translate-x-0.5" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  return (
    <article
      className={`${isProk ? "prok-tactile-shell rounded-[28px]" : "glass-card"} mx-auto max-w-2xl p-6 md:p-10 space-y-6`}
      style={{
        background: 'var(--cat-card-bg)',
        borderColor: 'var(--cat-card-border)',
        color: 'var(--cat-text)',
      }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Link
        href={`/uslugi/${kategoria}`}
        className="inline-flex items-center gap-1.5 text-xs font-semibold hover:underline transition"
        style={{ color: 'var(--cat-accent)' }}
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Wróć do kategorii: {theme.label}
      </Link>

      <div>
        <h1 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-semibold">
          {service.name}
        </h1>
        <div className="mt-3 flex flex-wrap items-center gap-4 text-xs" style={{ color: 'var(--cat-muted)' }}>
          <span className="inline-flex items-center gap-1.5 font-semibold" style={{ color: 'var(--cat-accent)' }}>
            Cena: od {(service.priceGrosze / 100).toFixed(2)} zł
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            Czas trwania: {service.durationMin} min
          </span>
          <span className="inline-flex items-center gap-1">
            <ShieldCheck className="h-3.5 w-3.5" />
            Procedura ambulatoryjna 1-Dnia
          </span>
        </div>
      </div>

      <div className="space-y-3 text-sm leading-relaxed" style={{ color: 'var(--cat-text)' }}>
        <p className="font-medium">{service.seoSummary}</p>
        <p style={{ color: 'var(--cat-muted)' }}>{service.fullDescription}</p>
      </div>

      <div
        className="pt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
        style={{ borderTop: '1px solid var(--cat-card-border)' }}
      >
        <Link
          href={`/rezerwacja?serviceId=${service.id}`}
          className={isProk ? "prok-glow-pill is-primary !px-5 !py-3 !text-sm" : "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-center text-xs sm:text-sm font-semibold transition hover:opacity-95"}
          style={{ background: 'var(--cat-cta-bg)', color: 'var(--cat-cta-text)' }}
        >
          <Calendar className="h-4 w-4" />
          <span>Zarezerwuj wizytę online</span>
        </Link>

        <AddToCartButton
          service={{
            serviceId: service.id,
            name: service.name,
            priceGrosze: service.priceGrosze,
          }}
        />
      </div>
    </article>
  );
}
