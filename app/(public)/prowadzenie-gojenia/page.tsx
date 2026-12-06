import Link from 'next/link';
import {
  Activity,
  ArrowLeft,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  HeartHandshake,
  PhoneCall,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

export const metadata = {
  title: 'Aplikacja do prowadzenia gojenia — Strefa Pacjenta | BM Clinic',
  description:
    'Dedykowana przestrzeń w Strefie Pacjenta BM Clinic przygotowana pod aplikację do prowadzenia i monitorowania gojenia po zabiegach proktologicznych, flebologicznych, chirurgicznych i laserowych.',
};

const HEALING_MODULES = [
  {
    step: 'Moduł 01',
    title: 'Harmonogram gojenia dzień po dniu',
    description:
      'Przejrzyste zalecenia na kolejne doby po zabiegu — higiena, zmiana opatrunków, aktywność i dieta dopasowane do wykonanej procedury.',
    icon: Clock,
  },
  {
    step: 'Moduł 02',
    title: 'Dziennik objawów i samopoczucia',
    description:
      'Szybkie odnotowanie przebiegu gojenia oraz jasne rozróżnienie naturalnych etapów regeneracji od objawów wymagających kontaktu z lekarzem.',
    icon: ClipboardCheck,
  },
  {
    step: 'Moduł 03',
    title: 'Kontrola pozabiegowa i wsparcie kliniki',
    description:
      'Przypomnienie o terminie wizyty kontrolnej oraz bezpośrednia ścieżka kontaktu z zespołem BM Clinic w razie pytań w trakcie rekonwalescencji.',
    icon: HeartHandshake,
  },
];

export default function ProwadzenieGojeniaPage() {
  return (
    <div className="strefa-pearl-canvas min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Nawigacja powrotna do Strefy Pacjenta i Strony Głównej */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/strefa-pacjenta"
              className="strefa-pearl-pill inline-flex items-center gap-2 font-semibold text-slate-800 no-underline"
            >
              <ArrowLeft className="h-4 w-4 text-blue-600" />
              <span>Wróć do Strefy Pacjenta</span>
            </Link>
            <Link
              href="/"
              className="strefa-pearl-pill inline-flex items-center gap-2 font-semibold text-slate-700 no-underline"
            >
              <span>Strona główna</span>
            </Link>
          </div>

          <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/90 px-4 py-2 text-xs font-bold tracking-wider text-blue-700 uppercase shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-blue-600" />
            Strefa Pacjenta · Opieka Pozabiegowa
          </span>
        </div>

        {/* Hero / Główna Karta Aplikacji */}
        <section className="strefa-pearl-card rounded-3xl p-6 sm:p-10 space-y-6">
          <div className="grid gap-8 lg:grid-cols-[1.35fr_0.85fr] lg:items-center">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200/80 px-3.5 py-1.5 text-xs font-bold text-blue-800">
                <Activity className="h-4 w-4 text-blue-600" />
                <span>Aplikacja do prowadzenia gojenia · BM Clinic</span>
              </div>

              <h1 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0c1324] leading-tight">
                Bezpieczne prowadzenie gojenia po zabiegu krok po kroku
              </h1>

              <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl">
                Dedykowane miejsce w Strefie Pacjenta na interaktywną aplikację prowadzącą pacjenta przez cały okres rekonwalescencji — od pierwszych godzin po powrocie do domu aż do wizyty kontrolnej.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href="#bm-healing-app-mount"
                  className="strefa-cobalt-cta inline-flex items-center gap-2 font-bold no-underline"
                >
                  <Activity className="h-4 w-4" />
                  <span>Przejdź do panelu aplikacji ↓</span>
                </a>
                <Link
                  href="/akceleracja-gojenia"
                  className="strefa-pearl-pill inline-flex items-center gap-2 font-semibold no-underline"
                >
                  <ShieldCheck className="h-4 w-4 text-blue-600" />
                  <span>Protokół 15 dni (przewodnik)</span>
                </Link>
                <Link
                  href="/rezerwacja"
                  className="btn-gold inline-flex min-h-[52px] items-center gap-2 rounded-2xl px-6 py-3 text-sm font-bold no-underline"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Umów wizytę kontrolną</span>
                </Link>
              </div>
            </div>

            <div className="strefa-pearl-subcard rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200/80 pb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
                  Zakres wsparcia pozabiegowego
                </span>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-800">
                  Strefa Pacjenta
                </span>
              </div>
              <ul className="space-y-3 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Proktologia laserowa (LHP, FiLaC, SiLaC) i zabiegi ambulatoryjne</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Flebologia — zalecenia po skleroterapii i laseroterapii żył</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Chirurgia jednego dnia — pielęgnacja szwów, opatrunków i blizny</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Medycyna estetyczna i zabiegi laserowe — regeneracja skóry</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Zarezerwowany kontener pod instalację docelowej aplikacji do prowadzenia gojenia */}
        <section
          id="bm-healing-app-mount"
          data-bm-healing-app-slot="ready"
          className="strefa-pearl-card rounded-3xl border-2 border-blue-300/80 p-6 sm:p-10 space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-700">
                Moduł Interaktywny · Slot Aplikacji (#bm-healing-app-mount)
              </span>
              <h2 className="mt-1 font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-bold text-[#0c1324]">
                Panel Aplikacji Prowadzenia Gojenia
              </h2>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-4 py-1.5 text-xs font-bold text-amber-900">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
              Przestrzeń przygotowana do wdrożenia modułu
            </span>
          </div>

          <div className="rounded-2xl border border-dashed border-blue-300 bg-white/80 p-6 sm:p-8 text-center space-y-3">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-md">
              <Activity className="h-7 w-7" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900">
              Miejsce gotowe na podpięcie Aplikacji Prowadzenia Gojenia
            </h3>
            <p className="mx-auto max-w-2xl text-sm sm:text-base text-slate-600 leading-relaxed">
              Struktura podstrony, nawigacja ze strony głównej oraz karta w Strefie Pacjenta są już aktywne. Po wgraniu aplikacji w tym kontenerze zostanie uruchomiony pełny interaktywny asystent gojenia pacjenta.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {HEALING_MODULES.map((m) => {
              const Icon = m.icon;
              return (
                <article key={m.step} className="strefa-pearl-subcard rounded-2xl p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
                      {m.step}
                    </span>
                    <div className="strefa-pearl-emblem flex h-10 w-10 items-center justify-center rounded-xl text-blue-700">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{m.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{m.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        {/* Szybki kontakt pozabiegowy */}
        <section className="strefa-pearl-card rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-slate-900">
              Jesteś bezpośrednio po zabiegu i potrzebujesz pilnej wskazówki?
            </h3>
            <p className="text-sm text-slate-600">
              Skontaktuj się z rejestracją BM Clinic lub otwórz swoje konto w Strefie Pacjenta.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="tel:+48510432361"
              className="strefa-pearl-pill inline-flex items-center gap-2 font-bold text-slate-900 no-underline"
            >
              <PhoneCall className="h-4 w-4 text-blue-600" />
              <span>+48 510 432 361</span>
            </a>
            <Link
              href="/strefa-pacjenta"
              className="strefa-cobalt-cta inline-flex items-center gap-2 font-bold no-underline"
            >
              <span>Pełna Strefa Pacjenta →</span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
