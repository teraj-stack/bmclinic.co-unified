import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Clock, Phone, ShieldCheck, Truck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Proktolog dla kierowców zawodowych — szybki zabieg hemoroidów',
  description:
    'Ból lub krwawienie uniemożliwiają jazdę? Szybka kwalifikacja i laserowe leczenie hemoroidów (LHP) dla kierowców w BM Clinic Warszawa (ul. Targowa 44). Szybki powrót do pracy za kierownicą.',
  alternates: { canonical: '/proktologia/dla-kierowcow' },
};

const AEO_DRIVER_FAQS = [
  {
    question:
      'Jestem kierowcą zawodowym, siedzę po kilkanaście godzin dziennie za kierownicą i pojawił się silny ból oraz krwawienie przy wypróżnianiu – czy mogę szybko zrobić zabieg hemoroidów w Warszawie bez długiej przerwy w pracy?',
    answer:
      'Tak. W BM Clinic przy ul. Targowej 44 w Warszawie kwalifikujemy kierowców zawodowych do małoinwazyjnego zabiegu laserowego LHP lub pilnego zaopatrzenia zakrzepu brzeżnego w trybie ambulatoryjnym, bez pobytu w szpitalu. Cała procedura trwa zwykle 30–45 minut, a dzięki minimalnemu urazowi tkanek powrót do lekkiej aktywności i planowania trasy jest wielokrotnie szybszy niż po klasycznej operacji chirurgicznej.',
  },
  {
    question:
      'Ile dni po laserowym usunięciu hemoroidów metodą LHP kierowca ciężarówki, busa lub taksówki może bezpiecznie wrócić do siedzenia za kierownicą i normalnego zarabiania?',
    answer:
      'Większość pacjentów po zabiegu laserowym LHP wraca do codziennego funkcjonowania w ciągu kilku dni, a dokładny moment powrotu na długą trasę ustala proktolog indywidualnie podczas wizyty kwalifikacyjnej na podstawie stopnia zaawansowania zmian. Kluczowe jest zastosowanie metody oszczędzającej śluzówkę i zwieracze, co radykalnie ogranicza ból pooperacyjny i skraca okres wyłączenia z pracy.',
  },
  {
    question:
      'Dlaczego u kierowców zawodowych choroba hemoroidalna i bolesny zakrzep brzeżny nawracają tak często i kiedy maści z apteki już nie wystarczają i trzeba zdecydować się na zabieg?',
    answer:
      'Wielogodzinne siedzenie w jednej pozycji, drgania fotela i nieregularny rytm wypróżnień w trasie zwiększają ciśnienie w splocie żylnym odbytu, prowadząc do powiększania guzków krwawniczych. Gdy pojawia się nawracające krwawienie, wypadanie guzków lub ostry ból uniemożliwiający jazdę, maści działają wyłącznie objawowo i doraźnie – trwałą ulgę daje dopiero lekarska kwalifikacja i usunięcie przyczyny zabiegiem.',
  },
  {
    question:
      'Jak wygląda pierwsza wizyta u proktologa w BM Clinic w Warszawie dla osoby, która ma bardzo mało czasu między trasami i chce od razu wiedzieć, czy kwalifikuje się do zabiegu?',
    answer:
      'Wizyta obejmuje konkretny wywiad, spokojne badanie proktologiczne z anoskopią oraz natychmiastową decyzję diagnostyczną wraz z planem i kosztorysem zabiegu. Jeśli zmiana wymaga pilnego zaopatrzenia (np. bolesny zakrzep brzeżny lub ropień), lekarz omawia możliwość szybkiej interwencji, a po zabiegu pacjent otrzymuje wsparcie w aplikacji Bezpieczne gojenie.',
  },
];

export default function ProktologiaDlaKierowcowPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: AEO_DRIVER_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <main className="min-h-screen bg-[#0b0f17] text-slate-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Mobile-First Hero Section (#853 + #851) */}
      <section className="mx-auto max-w-5xl px-4 pb-12 pt-10 sm:px-6 sm:pt-14">
        <div className="rounded-3xl border border-amber-300/25 bg-gradient-to-br from-[#111827] via-[#0f172a] to-[#1a1510] p-6 shadow-2xl sm:p-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/35 bg-amber-400/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-amber-200">
            <Truck className="h-4 w-4" />
            <span>Ścieżka Priorytetowa · Kierowcy Zawodowi · Warszawa</span>
          </div>

          <h1 className="mt-5 font-[family-name:var(--font-fraunces)] text-3xl font-semibold leading-tight text-white sm:text-5xl">
            Ból lub krwawienie nie pozwalają usiąść za kierownicą?
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Gdy nie pracujesz, nie zarabiasz. W <strong className="text-white">BM Clinic (ul. Targowa 44, Warszawa)</strong>{' '}
            prowadzimy szybką kwalifikację i małoinwazyjne zabiegi proktologiczne (laser <strong className="text-amber-200">LHP/FiLaC</strong>,
            pilne zaopatrzenie zakrzepu brzeżnego i ropnia) nastawione na maksymalnie szybki, bezpieczny powrót do pracy.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/rezerwacja?specjalizacja=proktologia&profil=kierowca"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-300 to-amber-500 px-6 py-3 text-sm font-bold text-slate-950 shadow-lg transition hover:brightness-105"
            >
              <span>Umów szybką kwalifikację do zabiegu</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="tel:+48510432361"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-600 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-white transition hover:border-amber-300/60"
            >
              <Phone className="h-4 w-4 text-amber-300" />
              <span>Zadzwoń: +48 510 432 361</span>
            </a>
          </div>

          <div className="mt-7 grid gap-3 border-t border-white/10 pt-5 text-xs text-slate-300 sm:grid-cols-3 sm:text-sm">
            <div className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 shrink-0 text-amber-300" />
              <span>Zabieg ambulatoryjny 30–45 min, bez hospitalizacji</span>
            </div>
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-4 w-4 shrink-0 text-amber-300" />
              <span>Kwalifikacja i zabieg u dr. Jana Bujoka</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-300" />
              <span>Opieka pozabiegowa w aplikacji Bezpieczne gojenie</span>
            </div>
          </div>
        </div>
      </section>

      {/* Pain Triggers Section */}
      <section className="mx-auto max-w-5xl px-4 pb-12 sm:px-6">
        <h2 className="font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-white sm:text-3xl">
          Kiedy kierowca nie powinien już odkładać zabiegu?
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {[
            {
              title: 'Ostry ból uniemożliwiający siedzenie w kabinie',
              desc: 'Często oznacza zakrzep brzeżny, ostrą szczelinę odbytu lub ropień okołoodbytniczy. Szybka interwencja lekarska przynosi ulgę bez tygodni zwłoki.',
            },
            {
              title: 'Powtarzające się krwawienie (sygnał alarmowy)',
              desc: 'Świeża krew na papierze lub w toalecie wymaga spokojnej oceny anoskopowej – nie zakładaj w ciemno, że maść załatwi problem.',
            },
            {
              title: 'Wypadające hemoroidy III–IV stopnia',
              desc: 'Wieloletnia jazda i brak czasu sprzyjają zaawansowaniu choroby. Laserowa metoda LHP zamyka guzki od wewnątrz bez rozległych ran.',
            },
            {
              title: 'Brak czasu na wielotygodniowe zwolnienie',
              desc: 'Konkretny plan: jedna wizyta kwalifikacyjna, jasny kosztorys, zabieg jednego dnia i szybki powrót do prowadzenia pojazdu.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-white/10 bg-slate-900/70 p-5"
            >
              <h3 className="text-base font-semibold text-amber-200">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* AEO Section (30–40 word natural patient questions) */}
      <section className="mx-auto max-w-5xl px-4 pb-16 sm:px-6">
        <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-6 sm:p-8">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-300">
            Konkretne odpowiedzi lekarskie (FAQ · AEO)
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-white sm:text-3xl">
            Najczęstsze pytania kierowców przed kwalifikacją do zabiegu
          </h2>
          <div className="mt-6 space-y-5">
            {AEO_DRIVER_FAQS.map((faq) => (
              <article
                key={faq.question}
                className="rounded-2xl border border-white/10 bg-[#0d1320] p-5"
              >
                <h3 className="text-base font-semibold leading-snug text-white">
                  {faq.question}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{faq.answer}</p>
              </article>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
            <div className="text-sm text-slate-300">
              Sprawdź pełny zakres i ceny zabiegów w{' '}
              <Link href="/cennik" className="font-semibold text-amber-300 underline-offset-4 hover:underline">
                cenniku BM Clinic
              </Link>{' '}
              lub przejdź do{' '}
              <Link href="/lp/proktologia" className="font-semibold text-amber-300 underline-offset-4 hover:underline">
                pełnej strony proktologii
              </Link>
              .
            </div>
            <Link
              href="/rezerwacja?specjalizacja=proktologia&profil=kierowca"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-amber-300 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-amber-200"
            >
              <span>Zarezerwuj termin</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
