import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { getDoctorsCatalog } from '@/lib/servicesCatalog';
import TeleporadaBookingForm from '@/components/booking/TeleporadaBookingForm';
import BioelectricWaitingRoomBadge from '@/components/pacjent/BioelectricWaitingRoomBadge';
import { PhoneCall, ShieldCheck, Clock, FileCheck2, ArrowRight, MapPin } from 'lucide-react';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'E-Wizyty i Teleporady Telefoniczne (Proktologia, Flebologia, Chirurgia, Estetyka)',
  description:
    'Umów teleporadę telefoniczną z lekarzem BM Clinic w Warszawie bez wychodzenia z domu. Wywiad objawowy, analiza wyników USG Doppler, kwalifikacja do zabiegu laserowego LHP/FiLaC/EVLT oraz e-recepta wg wskazań.',
  alternates: {
    canonical: '/e-wizyty',
  },
};

const TELEPORADA_FAQ = [
  {
    q: 'Jak dokładnie przebiega teleporada telefoniczna w BM Clinic i czy muszę instalować jakąś aplikację na telefonie przed rozmową z lekarzem?',
    a: 'Nie musisz instalować żadnej aplikacji. Wybierasz na stronie rodzaj e-wizyty, datę oraz godzinę, podajesz swój numer telefonu i opłacasz rezerwację w koszyku. O umówionej godzinie lekarz BM Clinic dzwoni bezpośrednio na wskazany numer.',
  },
  {
    q: 'Czy podczas teleporady proktologicznej, flebologicznej lub chirurgicznej lekarz może wystawić e-receptę, e-skierowanie lub e-zwolnienie L4?',
    a: 'Tak, jeżeli po przeprowadzeniu wywiadu medycznego istnieją ku temu uzasadnione wskazania lekarskie. Podczas teleporady lekarz omawia objawy, dotychczasowe wyniki badań (np. USG Doppler), ustala leczenie doraźne oraz plan ewentualnej kwalifikacji zabiegowej.',
  },
  {
    q: 'Kiedy wystarczy teleporada telefoniczna, a kiedy konieczna będzie wizyta stacjonarna w gabinecie BM Clinic przy ul. Targowej 44 w Warszawie?',
    a: 'Teleporada sprawdza się doskonale przy wstępnym wywiadzie, interpretacji wyników badań, kontroli gojenia i kontynuacji leków. Gdy potrzebne jest badanie fizykalne, anoskopia, USG Doppler żył lub zabieg laserowy (LHP, FiLaC, EVLT), lekarz od razu ustali z Tobą dogodny termin wizyty stacjonarnej przy ul. Targowej 44.',
  },
];

export default async function EWizytyPage() {
  const doctors = await getDoctorsCatalog();

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: TELEPORADA_FAQ.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  return (
    <main className="min-h-screen bg-[#f6f4ef] py-8 sm:py-10 px-4 sm:px-6 text-[#1c2930]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="mx-auto max-w-5xl space-y-8">
        {/* Hero — Spójna estetyka ze stroną Proktologii (#1c2930 + #e9d2b5 + jasny ciepły len) */}
        <section className="relative overflow-hidden rounded-3xl bg-[#1c2930] text-[#f4f3ef] shadow-2xl p-7 sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 68% 70% at 88% 12%, rgba(233,210,181,0.16) 0%, rgba(28,41,48,0) 65%), linear-gradient(135deg, #1c2930 0%, #142228 60%, #0e191e 100%)',
            }}
          />

          <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-3 max-w-2xl">
              <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e9d2b5]">
                <PhoneCall className="h-3.5 w-3.5" />
                E-WIZYTY · TELEPORADA TELEFONICZNA · STREFA PRYWATNOŚCI
              </span>
              <h1 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-5xl font-normal text-white leading-tight">
                Teleporada z lekarzem.{' '}
                <em className="not-italic text-[#e9d2b5]">Bez wychodzenia z domu.</em>
              </h1>
              <p className="text-sm sm:text-base text-[#dce3e3] leading-relaxed">
                Wybierz specjalizację (Proktologia, Flebologia, Chirurgia ogólna, Medycyna estetyczna lub kontynuacja leczenia) i dogodną godzinę. Lekarz zadzwoni bezpośrednio na Twój numer — spokojnie, dyskretnie i bez instalowania aplikacji.
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-3">
                <BioelectricWaitingRoomBadge variant="icon" />
              </div>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/rezerwacja"
                className="inline-flex items-center gap-2 rounded-2xl border border-[#e9d2b5]/40 bg-[#e9d2b5]/15 hover:bg-[#e9d2b5]/25 px-4 py-3 text-xs font-semibold text-[#f4f3ef] transition no-underline"
              >
                <MapPin className="h-4 w-4 text-[#e9d2b5]" />
                <span>Wizyta w gabinecie (Targowa 44)</span>
              </Link>
            </div>
          </div>

          <div className="relative z-10 mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="rounded-2xl border border-[#e9d2b5]/20 bg-white/[0.06] p-4 flex items-start gap-2.5">
              <Clock className="h-4 w-4 text-[#e9d2b5] shrink-0 mt-0.5" />
              <div>
                <strong className="block text-white">1. Wybierasz godzinę</strong>
                <span className="text-[#d3dddd]">Rezerwujesz termin i podajesz numer telefonu do kontaktu.</span>
              </div>
            </div>
            <div className="rounded-2xl border border-[#e9d2b5]/20 bg-white/[0.06] p-4 flex items-start gap-2.5">
              <FileCheck2 className="h-4 w-4 text-[#e9d2b5] shrink-0 mt-0.5" />
              <div>
                <strong className="block text-white">2. Opłacasz online</strong>
                <span className="text-[#d3dddd]">Otrzymujesz mail z potwierdzeniem i przypomnienie 24h przed rozmową.</span>
              </div>
            </div>
            <div className="rounded-2xl border border-[#e9d2b5]/20 bg-white/[0.06] p-4 flex items-start gap-2.5">
              <PhoneCall className="h-4 w-4 text-[#e9d2b5] shrink-0 mt-0.5" />
              <div>
                <strong className="block text-white">3. Lekarz dzwoni do Ciebie</strong>
                <span className="text-[#d3dddd]">Rozmowa, zalecenia oraz e-recepta lub plan leczenia wg wskazań.</span>
              </div>
            </div>
          </div>
        </section>

        {/* Formularz + Sidebar w jasnej, spójnej stylistyce proktologii */}
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 prok-tactile-shell rounded-[28px] border border-[#ddd6c8] bg-[#fdfcf9] p-6 sm:p-8 shadow-[0_14px_34px_rgba(28,41,48,0.07)]">
            <Suspense
              fallback={
                <div className="p-8 text-center text-sm text-[#4a5b63]">
                  Ładowanie kalendarza e-wizyt…
                </div>
              }
            >
              <TeleporadaBookingForm
                doctors={doctors.map((d) => ({
                  id: d.id,
                  name: d.name,
                  specialization: d.specialization,
                }))}
              />
            </Suspense>
          </div>

          <aside className="space-y-6">
            <div className="rounded-[24px] border border-[#ddd6c8] bg-[#fdfcf9] p-6 space-y-4 shadow-[0_12px_28px_rgba(28,41,48,0.06)]">
              <h2 className="font-[family-name:var(--font-fraunces)] text-base font-semibold text-[#1c2930] flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#6d5940]" />
                Jak przygotować się do rozmowy?
              </h2>
              <ul className="space-y-2.5 text-xs text-[#3b4b52] leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1c2930] mt-1.5 shrink-0" />
                  Miej pod ręką listę przyjmowanych leków oraz ewentualne wyniki badań (np. morfologia, USG Doppler, wypis).
                </li>
                <li className="flex items-start gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1c2930] mt-1.5 shrink-0" />
                  Zadbaj o spokojne miejsce z dobrym zasięgiem ok. 5 minut przed wybraną godziną.
                </li>
                <li className="flex items-start gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1c2930] mt-1.5 shrink-0" />
                  Po e-wizycie w razie pytań organizacyjnych wspiera Cię Milenka i rejestracja BM Clinic.
                </li>
              </ul>
            </div>

            <div className="rounded-[24px] border border-[#ddd6c8] bg-[#fdfcf9] p-6 space-y-4 shadow-[0_12px_28px_rgba(28,41,48,0.06)]">
              <h2 className="font-[family-name:var(--font-fraunces)] text-base font-semibold text-[#1c2930] flex items-center gap-2">
                <PhoneCall className="h-4 w-4 text-[#1c2930]" />
                Potrzebujesz pilnej pomocy z terminem?
              </h2>
              <p className="text-xs text-[#3b4b52] leading-relaxed">
                Rejestracja BM Clinic (ul. Targowa 44, Warszawa) pomoże dobrać najszybszą teleporadę lub wizytę stacjonarną.
              </p>
              <a
                href="tel:+48510432361"
                className="block text-center rounded-2xl bg-[#1c2930] hover:bg-[#263841] text-[#f4f3ef] py-3 px-4 text-xs font-bold transition shadow-md no-underline"
              >
                Zadzwoń: +48 510 432 361
              </a>
              <Link
                href="/strefa-pacjenta"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-2xl border border-[#d6cfc0] bg-[#f4f1ea] hover:bg-[#ebe5d9] py-2.5 px-4 text-xs font-semibold text-[#1c2930] transition no-underline"
              >
                <span>Strefa Pacjenta i poradniki</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </aside>
        </div>

        {/* FAQ AEO w ciepłej jasnej estetyce proktologii */}
        <section className="rounded-[28px] border border-[#ddd6c8] bg-[#fdfcf9] p-6 sm:p-8 space-y-4 shadow-[0_12px_28px_rgba(28,41,48,0.06)]">
          <h2 className="font-[family-name:var(--font-fraunces)] text-xl font-semibold text-[#1c2930]">
            Najczęstsze pytania o e-wizyty telefoniczne
          </h2>
          <div className="grid grid-cols-1 gap-3.5">
            {TELEPORADA_FAQ.map((item) => (
              <div
                key={item.q}
                className="rounded-2xl border border-[#e3ddd0] bg-[#f7f4ed] p-4 sm:p-5 space-y-1.5"
              >
                <h3 className="text-sm font-semibold text-[#1c2930]">{item.q}</h3>
                <p className="text-xs sm:text-sm text-[#43535b] leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
