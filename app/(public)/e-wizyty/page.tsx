import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { getDoctorsCatalog } from '@/lib/servicesCatalog';
import TeleporadaBookingForm from '@/components/booking/TeleporadaBookingForm';
import BujokMonogramLogo from '@/components/brand/BujokMonogramLogo';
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
    <main className="shop-graphite-canvas min-h-screen py-10 px-4 sm:px-6 text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="mx-auto max-w-5xl space-y-8">
        {/* Hero */}
        <section className="shop-alu-card rounded-3xl p-7 sm:p-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 h-64 w-64 translate-x-16 -translate-y-16 rounded-full bg-emerald-400/12 blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-3 max-w-2xl">
              <BujokMonogramLogo variant="dark" size="sm" />
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-200">
                <PhoneCall className="h-3.5 w-3.5" />
                E-Wizyty · Teleporady Telefoniczne BM Clinic
              </span>
              <h1 className="font-[family-name:var(--font-fraunces)] text-3xl font-bold sm:text-4xl lg:text-5xl text-white">
                Teleporada z Lekarzem Bez Wychodzenia z Domu
              </h1>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Wybierz specjalizację (Proktologia, Flebologia, Chirurgia ogólna, Medycyna estetyczna lub kontynuacja leczenia) i godzinę rozmowy. Lekarz zadzwoni bezpośrednio na Twój telefon — sprawnie, dyskretnie i bez instalowania dodatkowych aplikacji.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/rezerwacja"
                className="shop-alu-btn inline-flex items-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold transition"
              >
                <MapPin className="h-4 w-4 text-[#e7c667]" />
                <span>Wizyta w gabinecie (Targowa 44)</span>
              </Link>
            </div>
          </div>

          <div className="relative z-10 mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="rounded-2xl border border-white/10 bg-black/30 p-3.5 flex items-start gap-2.5">
              <Clock className="h-4 w-4 text-[#e7c667] shrink-0 mt-0.5" />
              <div>
                <strong className="block text-white">1. Wybierasz godzinę</strong>
                <span className="text-slate-300">Rezerwujesz termin i podajesz numer telefonu do kontaktu.</span>
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/30 p-3.5 flex items-start gap-2.5">
              <FileCheck2 className="h-4 w-4 text-emerald-300 shrink-0 mt-0.5" />
              <div>
                <strong className="block text-white">2. Opłacasz online</strong>
                <span className="text-slate-300">Otrzymujesz mail z potwierdzeniem i przypomnienie 24h przed rozmową.</span>
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/30 p-3.5 flex items-start gap-2.5">
              <PhoneCall className="h-4 w-4 text-sky-300 shrink-0 mt-0.5" />
              <div>
                <strong className="block text-white">3. Lekarz dzwoni do Ciebie</strong>
                <span className="text-slate-300">Rozmowa, zalecenia oraz e-recepta lub plan leczenia wg wskazań.</span>
              </div>
            </div>
          </div>
        </section>

        {/* Formularz + Sidebar */}
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 shop-alu-card rounded-3xl p-6 sm:p-8">
            <Suspense
              fallback={
                <div className="p-8 text-center text-sm text-slate-300">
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
            <div className="shop-alu-card rounded-2xl p-6 space-y-4">
              <h2 className="font-bold text-sm text-white flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#e7c667]" />
                Jak przygotować się do rozmowy?
              </h2>
              <ul className="space-y-2.5 text-xs text-slate-300 leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                  Miej pod ręką listę przyjmowanych leków oraz ewentualne wyniki badań (np. morfologia, USG Doppler, wypis).
                </li>
                <li className="flex items-start gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                  Zadbaj o spokojne miejsce z dobrym zasięgiem ok. 5 minut przed wybraną godziną.
                </li>
                <li className="flex items-start gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                  Po e-wizycie w razie pytań organizacyjnych wspiera Cię Milenka i rejestracja BM Clinic.
                </li>
              </ul>
            </div>

            <div className="shop-alu-card rounded-2xl p-6 space-y-4">
              <h2 className="font-bold text-sm text-white flex items-center gap-2">
                <PhoneCall className="h-4 w-4 text-emerald-400" />
                Potrzebujesz pilnej pomocy z terminem?
              </h2>
              <p className="text-xs text-slate-300 leading-relaxed">
                Rejestracja BM Clinic (ul. Targowa 44, Warszawa) pomoże dobrać najszybszą teleporadę lub wizytę stacjonarną.
              </p>
              <a
                href="tel:+48510432361"
                className="shop-alu-btn block text-center rounded-xl py-3 px-4 text-xs font-bold transition"
              >
                Zadzwoń: +48 510 432 361
              </a>
              <Link
                href="/strefa-pacjenta"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] py-2.5 px-4 text-xs font-semibold text-slate-200 hover:bg-white/[0.08] transition"
              >
                <span>Strefa Pacjenta i poradniki</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </aside>
        </div>

        {/* FAQ AEO */}
        <section className="shop-alu-card rounded-3xl p-6 sm:p-8 space-y-4">
          <h2 className="text-lg font-bold text-white">Najczęstsze pytania o e-wizyty telefoniczne</h2>
          <div className="grid grid-cols-1 gap-4">
            {TELEPORADA_FAQ.map((item) => (
              <div
                key={item.q}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 space-y-1.5"
              >
                <h3 className="text-sm font-semibold text-[#e7c667]">{item.q}</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
