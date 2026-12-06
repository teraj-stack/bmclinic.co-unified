import Link from 'next/link';
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, HeartPulse, ShieldCheck } from 'lucide-react';
import BujokMonogramLogo from '@/components/brand/BujokMonogramLogo';
import SafetyClearanceShield from '@/components/shared/SafetyClearanceShield';
import CampaignConversionModule from '@/components/lp/CampaignConversionModule';

export const metadata = {
  title: 'Landing Page: Flebologia · Żylaki, Pajączki & USG Doppler | Bujok Medical',
  description:
    'Badanie USG Doppler żył nóg, usuwanie pajączków metodą CLaCS, laserowe leczenie żylaków EVLT i szybki powrót do lekkich nóg.',
};

const FLEBO_TOPICS = [
  {
    title: 'Żylaki kończyn dolnych (EVLT)',
    desc: 'Zamknięcie chorej żyły laserem pod kontrolą USG — bez cięcia chirurgicznego i bez szpitala.',
    img: '/mcml/images/zylaki-vs-pajaczki.webp',
  },
  {
    title: 'Pajączki naczyniowe (CLaCS)',
    desc: 'Połączenie chłodzenia skóry, lasera i skleroterapii dla gładkich nóg na dłużej.',
    img: '/mcml/images/clacs-metoda-schemat.webp',
  },
  {
    title: 'Obrzęki, ciężkość i USG Doppler',
    desc: 'Dokładna mapa przepływu żylnego i kwalifikacja naczyń przed jakimkolwiek zabiegiem.',
    img: '/mcml/images/pajaczki-anatomia-pelna.webp',
  },
];

export default function LpFlebologiaPage() {
  return (
    <div data-category="zylaki-naczynka" className="relative z-[2] min-h-screen bg-transparent px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Top bar matching specialty */}
        <header className="flebo-glass-card rounded-[24px] px-5 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <Link href="/" className="flebo-pill-btn !min-h-[42px] !py-2 !px-4 !text-[13px] whitespace-nowrap shrink-0">
              <ArrowLeft className="h-3.5 w-3.5" />
              Strona główna
            </Link>
            <BujokMonogramLogo variant="light" size="sm" />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/uslugi/zylaki-naczynka" className="flebo-pill-btn !min-h-[42px] !py-2 !px-4 !text-[13px] whitespace-nowrap shrink-0">
              Pełna oferta zabiegów →
            </Link>
            <Link
              href="/rezerwacja?serviceId=srv-konsultacja-flebologiczna"
              className="flebo-pill-btn is-primary !min-h-[42px] !py-2 !px-4 !text-[13px] whitespace-nowrap shrink-0"
            >
              <Calendar className="h-3.5 w-3.5" />
              Umów USG Doppler
            </Link>
          </div>
        </header>

        {/* Hero Frame with Waiting Room + Lower-Limb Venous Graphic */}
        <section className="flebo-glass-shell relative overflow-hidden rounded-[32px] p-7 sm:p-11">
          <div className="relative z-10 grid gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-5 text-[#1c1b3a]">
              <span className="inline-flex items-center gap-2 rounded-[12px] border border-white bg-white/85 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#2d3069] shadow-sm">
                <HeartPulse className="h-3.5 w-3.5 text-[#2d3069]" />
                Gabinet Flebologii · Żylaki i Pajączki
              </span>
              <h1 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-5xl font-normal leading-tight text-[#1c1b3a]">
                Twoje nogi zasługują na <em className="not-italic text-[#2d3069]">lekkość i zdrowie.</em>
              </h1>
              <p className="text-sm sm:text-base leading-relaxed text-[#4b4f74] max-w-xl">
                Diagnostyka USG Doppler żył kończyn dolnych, małoinwazyjne zamykanie pajączków (CLaCS) oraz leczenie żylaków laserem EVLT w warunkach jednego dnia.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/uslugi/zylaki-naczynka#zabiegi"
                  className="flebo-pill-btn is-primary !px-6 !py-3.5 !text-sm"
                >
                  Sprawdź, co Cię dotyczy <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/rezerwacja?serviceId=srv-konsultacja-flebologiczna"
                  className="flebo-pill-btn !px-6 !py-3.5 !text-sm"
                >
                  <Calendar className="h-4 w-4" />
                  Umów konsultację + USG
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="flebo-photo-frame aspect-[4/3] w-full rounded-[26px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/mcml/images/pajaczki-anatomia-pelna.webp"
                  alt="Obrazowanie żył i naczyń kończyn dolnych"
                  className="h-full w-full object-cover contrast-[1.08] saturate-[1.10]"
                />
                <div className="pointer-events-none absolute bottom-3 left-3 right-3 z-10 rounded-[12px] border border-white/35 bg-[#19183e]/70 backdrop-blur-md px-3.5 py-1.5 text-[11px] font-semibold text-indigo-100 text-center">
                  Obrazowanie naczyń kończyn dolnych · Krok 1: USG Doppler
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3 Visual Procedure Cards */}
        <section className="grid gap-5 md:grid-cols-3">
          {FLEBO_TOPICS.map((item) => (
            <div key={item.title} className="flebo-glass-card rounded-[26px] p-5 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flebo-photo-frame aspect-[16/10] w-full rounded-2xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.img}
                    alt={item.title}
                    className="h-full w-full object-cover contrast-[1.06] saturate-[1.08]"
                  />
                </div>
                <h2 className="font-[family-name:var(--font-fraunces)] text-xl font-semibold text-[#1c1b3a]">
                  {item.title}
                </h2>
                <p className="text-xs leading-relaxed text-[#4b4f74]">{item.desc}</p>
              </div>
              <Link href="/uslugi/zylaki-naczynka" className="flebo-pill-btn w-fit !text-xs">
                Zobacz szczegóły <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ))}
        </section>

        <section id="pytania" className="flebo-glass-card rounded-[26px] p-6 sm:p-8 space-y-5 text-[#1c1b3a]">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-indigo-950/10 pb-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#2d3069]">
                Flebologia · Najczęstsze pytania pacjentów (FAQ)
              </span>
              <h2 className="mt-1 font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-normal text-[#1c1b3a]">
                Pytania przed konsultacją i USG Doppler
              </h2>
            </div>
            <Link href="/faq?dziedzina=flebologia" className="flebo-pill-btn !text-xs">
              Pytania: Flebologia (FAQ) →
            </Link>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {[
              ["Czy przed wizytą lub usuwaniem pajączków potrzebne jest badanie USG Doppler?", "Tak, ocena wydolności zastawek i sprawdzenie, czy krew nie cofa się w żyłach, to podstawa bezpiecznego leczenia żylaków i pajączków. Badanie USG Doppler jest całkowicie bezbolesne i trwa kilkanaście minut. Nie wymaga bycia na czczo i można je wykonać od razu na pierwszej wizycie."],
              ["Czym różnią się skleroterapia i CLaCS od laserowego leczenia żylaków (EVLT)?", "Laser EVLT zamyka od wewnątrz główne chore pnie żylne w znieczuleniu miejscowym. Skleroterapia (piankowa lub płynowa) oraz metoda CLaCS (chłodzenie skóry, laser i skleroterapia) służą do zamykania mniejszych dopływów, żył siatkowatych i pajączków. Dobór metody zależy od wyniku badania USG Doppler."],
              ["Jak długo trzeba nosić pończochę uciskową po zabiegu na żylaki?", "Po skleroterapii pończochę uciskową nosi się zwykle od kilku dni do 2–3 tygodni, początkowo w dzień i w nocy, a potem tylko w dzień. Po zabiegu laserowym EVLT czas noszenia wynosi przeważnie 2–4 tygodnie. Przy zamykaniu drobnych pajączków metodą CLaCS pończocha najczęściej nie jest potrzebna."],
              ["Kiedy po zabiegu można wrócić do pracy, na siłownię i basen?", "Spacery są wskazane bezpośrednio po wyjściu z gabinetu, ponieważ pobudzają krążenie w nogach. Do pracy siedzącej lub biurowej pacjenci wracają zwykle już następnego dnia. Z intensywnym treningiem siłowym, bieganiem, sauną i basenem należy wstrzymać się około 2–4 tygodni."],
              ["Czy po laserowym usunięciu żylaków lub skleroterapii można lecieć samolotem?", "Ze względu na długie siedzenie i większe ryzyko zakrzepicy dalekie loty najlepiej odłożyć o 2–4 tygodnie, aż do kontroli lekarskiej. Jeśli wcześniejsza podróż jest konieczna, lekarz dobiera indywidualną ochronę: pończochę uciskową, ćwiczenia stóp w trakcie lotu oraz ewentualne leki przeciwzakrzepowe. Zawsze poinformuj lekarza o planowanym wylocie już podczas kwalifikacji."],
              ["Czy zabiegi wykonuje się latem i kiedy po nich można się opalać?", "Zabiegi na żylaki i pajączki są bezpieczne przez cały rok, także w cieplejszych miesiącach. Po skleroterapii i laserze należy jednak chronić skórę przed słońcem i solarium przez 4–6 tygodni. Podczas wchłaniania drobnych zasinień promieniowanie UV sprzyja powstawaniu trudnych do usunięcia przebarwień."],
            ].map(([q, a]) => (
              <details key={q} className="group bm-faq-item rounded-[16px] border border-white/95 bg-white/75 p-4 transition open:!border-[#9cd896] open:ring-2 open:ring-[#cdeec7]/80 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer items-center justify-between gap-3 text-sm font-semibold text-[#1c1b3a]">
                  <span>{q}</span>
                  <span className="shrink-0 text-xs font-bold text-[#2d3069] group-open:rotate-180 transition">⌄</span>
                </summary>
                <p className="mt-3 rounded-xl border border-[#b8e5b2] bg-[#f0faed] px-3.5 py-2.5 text-xs leading-relaxed text-[#2c4230]">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <SafetyClearanceShield specialty="flebologia" compact />

        <CampaignConversionModule
          specialty="flebologia"
          serviceId="srv-konsultacja-flebologiczna"
          serviceName="Konsultacja flebologiczna"
          pricePln={350}
          variant="light"
        />

        <div className="flebo-glass-card rounded-[26px] p-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-sm text-[#1c1b3a]">
            <ShieldCheck className="h-5 w-5 text-[#2d3069] shrink-0" />
            <span>
              <strong>Strefa Pacjenta — Flebologia:</strong> przygotowanie przed EVLT, CLaCS oraz zasady noszenia pończochy uciskowej.
            </span>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/strefa-pacjenta" className="flebo-pill-btn">
              Materiały w Strefie Pacjenta
            </Link>
            <Link href="/uslugi/zylaki-naczynka" className="flebo-pill-btn is-primary">
              <CheckCircle2 className="h-4 w-4" />
              Przejdź do Flebologii →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
