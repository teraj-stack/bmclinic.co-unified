import Link from 'next/link';
import { ArrowRight, Calendar, CheckCircle2, Clock, Compass, CreditCard, ExternalLink, MapPin, Phone, ShieldCheck, Sparkles } from 'lucide-react';
import technologiesData from '@/lib/lovable/aestheticTechnologies.json';
import SafetyClearanceShield from '@/components/shared/SafetyClearanceShield';
import AestheticTechnologiesClient, {
  type AestheticTech,
} from '@/components/lovable/AestheticTechnologiesClient';
import AcousticTriangularMesh from '@/components/estetyka/AcousticTriangularMesh';
import DriftingPatientReviews from '@/components/shared/DriftingPatientReviews';
import ArchitecturalWindowParallaxHero from '@/components/shared/ArchitecturalWindowParallaxHero';

export const metadata = {
  title: 'Medycyna Estetyczna i Technologie Laserowe · BMClinics.ai',
  description:
    'Certyfikowane zabiegi medycyny estetycznej i laserowej w BM Clinic: laser na przebarwienia, zamykanie naczynek, ujędrnianie skóry i opieka lekarza.',
};

const AESTHETIC_AREAS: Array<{
  href: string;
  code: string;
  title: string;
  subtitle: string;
  imageSrc: string;
}> = [
  {
    href: '/diagnostyka-skory-warszawa',
    code: '01 · Diagnostyka',
    title: 'Analiza & Jakość Skóry',
    subtitle: 'Dokładna ocena nawilżenia, porów i kondycji skóry przed dobraniem zabiegu.',
    imageSrc: '/lp-assets/medycyna-estetyczna/ikona-skora.webp',
  },
  {
    href: '/wskazania',
    code: '02 · Okolica Oka',
    title: 'Powieki & Dolina Łez',
    subtitle: 'Ujędrnianie delikatnej okolicy oczu, redukcja cieni, mimiki i wiotkości powiek.',
    imageSrc: '/lp-assets/medycyna-estetyczna/ikona-powieka.webp',
  },
  {
    href: '/wskazania/przebarwienia-warszawa',
    code: '03 · Koloryt',
    title: 'Przebarwienia & Fototyp',
    subtitle: 'Bezpieczne rozjaśnianie przebarwień laserem PicoKing, laserem tulowym i IPL.',
    imageSrc: '/lp-assets/medycyna-estetyczna/ikona-przebarwienia.webp',
  },
  {
    href: '/wskazania/naczynka-rumien-warszawa',
    code: '04 · Naczynka',
    title: 'Rumień & Cera Naczynkowa',
    subtitle: 'Wyciszenie rumienia, zaczerwienień i popękanych naczynek na twarzy.',
    imageSrc: '/lp-assets/medycyna-estetyczna/ikona-rumien.webp',
  },
  {
    href: '/wskazania/wiotkosc-owalu-twarzy-warszawa',
    code: '05 · Lifting',
    title: 'Owal Twarzy & Napięcie',
    subtitle: 'Poprawa napięcia skóry i owalu twarzy bez operacji (Virtue RF, HIFU, stymulatory).',
    imageSrc: '/lp-assets/medycyna-estetyczna/ikona-kontur.webp',
  },
  {
    href: '/technologie',
    code: '06 · Szyja & Dekolt',
    title: 'Szyja, Linia Żuchwy & Zmarszczki',
    subtitle: 'Wygładzenie zmarszczek na szyi i poprawa jędrności skóry.',
    imageSrc: '/lp-assets/medycyna-estetyczna/ikona-szyja-zmarszczki.webp',
  },
  {
    href: '/renasculpt',
    code: '07 · Body Longevity',
    title: 'RenaSculpt & Modelowanie Ciała',
    subtitle: 'Ujędrnianie wiotkiej skóry brzucha, ramion i modelowanie mięśniowe bez skalpela.',
    imageSrc: '/lp-assets/medycyna-estetyczna/ikona-brzuch-wiotka.webp',
  },
  {
    href: '/bezpieczenstwo-zabiegow-laserowych',
    code: '08 · Bezpieczeństwo',
    title: 'Standard Laserów & Gojenie',
    subtitle: 'Kwalifikacja lekarska w BM Clinic, ochrona przed słońcem i bezpieczne gojenie.',
    imageSrc: '/lp-assets/medycyna-estetyczna/ikona-bezpieczenstwo.webp',
  },
];

export default function MedycynaEstetycznaPage() {
  const technologies = technologiesData as AestheticTech[];

  return (
    <div className="relative z-[2] min-h-screen bg-transparent text-[#1d1b18]">
      {/* POCZEKALNIA MEDYCYNY ESTETYCZNEJ — pełnoekranowy nagłówek z paralaksą wyłącznie za szybami */}
      <section className="relative min-h-[78vh] w-full overflow-hidden flex items-end">
        <ArchitecturalWindowParallaxHero
          scene="medycyna-estetyczna-waiting-room"
          src="/assets/medycyna-estetyczna-waiting-room.webp?v=4"
          alt="Poczekalnia Poradni Medycyny Estetycznej BM Clinic Warszawa o zachodzie słońca"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(10,12,16,0.20) 0%, rgba(10,12,16,0.38) 54%, rgba(10,12,16,0.86) 90%, rgba(10,12,16,0.94) 100%)',
          }}
        />
        <div className="relative z-10 mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 pt-28 pb-12 sm:pb-16 space-y-6">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#e3c68a]/45 bg-[#0e1217]/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#f3dfc2] backdrop-blur-md">
              BM CLINIC WARSZAWA · MEDYCYNA ESTETYCZNA · BMCLINICS.AI
            </div>
            <h1 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.7)]">
              Medycyna Estetyczna.<br />
              <span className="text-[#e6cd97]">Precyzja diagnostyki i światła.</span>
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-3.5">
            <Link
              href="/diagnostyka-skory-warszawa"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#f3dfc2] via-[#e7c667] to-[#c9a45c] px-7 py-3.5 text-sm sm:text-base font-extrabold text-[#14110b] shadow-[0_12px_32px_-6px_rgba(231,198,103,0.55)] transition hover:brightness-105"
            >
              <span>Diagnostyka skóry i zabiegi</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="/bioelektryczna"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/35 bg-[#10161e]/75 px-6 py-3.5 text-sm sm:text-base font-semibold text-white backdrop-blur-md transition hover:bg-[#1a222e]/90"
            >
              <Sparkles className="h-4 w-4 text-[#e7c667]" />
              <span>Aplikacja Bioelektryczna</span>
              <ExternalLink className="h-4 w-4 opacity-80" />
            </a>
            <Link
              href="/relaks"
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#e3c68a]/40 bg-[#10161e]/70 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#f3dfc2] backdrop-blur-md transition hover:bg-[#1a222e]/90"
            >
              <Sparkles className="h-4 w-4 text-[#e7c667]" />
              <span>Strefa Spokoju (Relaks)</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <div className="px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1360px] space-y-10">
        {/* Top Context Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-medium text-[#6b5d4d]">
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/" className="inline-flex items-center gap-1.5 hover:text-[#1d1b18]">
              <Compass className="h-3.5 w-3.5 text-[#9f825e]" />
              <span>Strona główna</span>
            </Link>
            <span className="text-[#cbb79b]">/</span>
            <span className="font-semibold text-[#1d1b18]">Medycyna Estetyczna · BMClinics.ai</span>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="/bmclinics-ai" className="text-[#7c6142] hover:text-[#1d1b18] hover:underline">
              Portal BMClinics.ai →
            </Link>
            <Link href="/akceleracja-gojenia" className="text-[#7c6142] hover:text-[#1d1b18] hover:underline">
              Akceleracja gojenia →
            </Link>
            <Link href="/mapa-strony" className="text-[#7c6142] hover:text-[#1d1b18] hover:underline">
              Mapa strony →
            </Link>
          </div>
        </div>

        {/* Hero unified with BMClinics.ai & BM Clinic Specialty Theme */}
        {/* Interactive Hero — "Piękno nie potrzebuje hałasu. Potrzebuje zrozumienia." (rezonans wyłącznie po dotknięciu) */}
        <section className="relative overflow-hidden rounded-3xl border border-[#c9a45c]/25 bg-[#060606] px-6 py-16 text-[#f4f4f1] shadow-[0_24px_70px_rgba(0,0,0,0.28)] sm:px-12 sm:py-24">
          <AcousticTriangularMesh triggerMode="touch-only" amplitude={18} className="z-0 opacity-95" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1]"
            style={{
              background:
                'linear-gradient(90deg, rgba(4,4,4,0.92) 0%, rgba(6,6,6,0.68) 46%, rgba(6,6,6,0.16) 82%, rgba(6,6,6,0) 100%)',
            }}
          />
          <div className="relative z-10 max-w-4xl space-y-6">
            <p className="text-[11px] font-light uppercase tracking-[0.42em] text-[#c9a45c]">
              Medycyna Estetyczna — Klinika Autorska
            </p>
            <h1 className="font-[family-name:var(--font-fraunces)] text-4xl font-light leading-[1.06] tracking-[-0.02em] sm:text-6xl lg:text-7xl">
              <span className="block">Piękno nie</span>
              <span className="block">
                potrzebuje{' '}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      'linear-gradient(100deg,#8b7448 0%,#c9a45c 22%,#f3e3ad 42%,#fbf3d3 50%,#d9bd76 60%,#a4823f 80%,#e6cd8d 100%)',
                  }}
                >
                  hałasu.
                </span>
              </span>
              <span className="mt-1 block italic text-[#9d9b94] sm:pl-10">
                Potrzebuje{' '}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      'linear-gradient(100deg,#8b7448 0%,#c9a45c 22%,#f3e3ad 42%,#fbf3d3 50%,#d9bd76 60%,#a4823f 80%,#e6cd8d 100%)',
                  }}
                >
                  zrozumienia.
                </span>
              </span>
            </h1>
            <p className="max-w-xl text-sm font-light leading-relaxed text-[#cfccc3]/90 sm:text-base">
              Dotknij ekranu lub kliknij tło, aby wzbudzić falę rezonansu. Każdy zabieg poprzedza
              precyzyjna diagnostyka skóry i kwalifikacja lekarska.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/diagnostyka-skory-warszawa"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#c9a45c] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#090908] transition hover:brightness-110"
              >
                <Sparkles className="h-4 w-4" />
                <span>Diagnostyka skóry</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/rezerwacja/medycyna-estetyczna"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/25 bg-white/5 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-[#f4f4f1] backdrop-blur-sm transition hover:border-[#c9a45c]/60"
              >
                <Calendar className="h-4 w-4 text-[#c9a45c]" />
                <span>Umów konsultację</span>
              </Link>
              <Link
                href="/medycyna-estetyczna/rezonans"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-white/15 px-4 py-2.5 text-xs font-medium text-[#cbbb83] transition hover:border-[#c9a45c]/50"
              >
                <span>Pełna wersja z sekcją Obietnica</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>

        <section className="overflow-hidden rounded-2xl border border-[#dfd3c3] bg-gradient-to-br from-[#ffffff] via-[#faf6ef] to-[#f1e9dc] shadow-[0_18px_50px_rgba(29,27,24,0.06)]">
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="space-y-5 p-6 sm:p-10 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d6c4ac] bg-[#f7f2ea] px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-[#7c6142]">
                  <Sparkles className="h-3.5 w-3.5 text-[#9f825e]" />
                  Specjalizacja Kliniczna · Medycyna Estetyczna
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e3d9ca] bg-white px-3 py-1 text-[11px] font-medium text-[#524c44]">
                  <MapPin className="h-3 w-3 text-[#9f825e]" />
                  ul. Targowa 44, Warszawa
                </span>
              </div>

              <h2 className="font-[family-name:var(--font-fraunces)] text-3xl font-semibold leading-tight tracking-tight text-[#1d1b18] sm:text-5xl">
                Medycyna Estetyczna i Lasery —{' '}
                <span className="italic font-normal text-[#8d6e49]">harmonijne odmładzanie pod opieką lekarza.</span>
              </h2>

              <p className="max-w-2xl text-sm leading-relaxed text-[#524c44] sm:text-base">
                Spójna przestrzeń diagnostyki skóry oraz 11 certyfikowanych technologii laserowych i
                RF w BM Clinic. Wybierz obszar zabiegowy lub poznaj szczegółowe protokoły i cennik
                przed konsultacją kwalifikacyjną.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/rezerwacja/medycyna-estetyczna"
                  className="btn-gold inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-3 text-xs font-semibold shadow-md transition sm:text-sm"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Umów wizytę</span>
                </Link>
                <Link
                  href="/e-wizyty?usluga=e-wizyta-estetyczna"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-emerald-600/35 bg-emerald-50 px-5 py-3 text-xs font-semibold text-emerald-900 transition hover:bg-emerald-100 sm:text-sm"
                >
                  <Phone className="h-4 w-4 text-emerald-700" />
                  <span>Teleporada telefoniczna (200 zł)</span>
                </Link>
                <a
                  href="tel:+48510432361"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#cbb79b] bg-white px-5 py-3 text-xs font-semibold text-[#1d1b18] transition hover:bg-[#f5efe5] sm:text-sm"
                >
                  <Phone className="h-4 w-4 text-[#8d6e49]" />
                  <span>Zadzwoń: +48 510 432 361</span>
                </a>
                <Link
                  href="/cennik"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#e3d9ca] bg-[#f7f2ea] px-4 py-3 text-xs font-semibold text-[#1d1b18] transition hover:bg-[#ede4d6]"
                >
                  <CreditCard className="h-4 w-4 text-[#8d6e49]" />
                  <span>Cennik i płatność online</span>
                </Link>
                <Link
                  href="/bmclinics-ai"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#e3d9ca] bg-white px-4 py-3 text-xs font-semibold text-[#7c6142] transition hover:border-[#9f825e] hover:text-[#1d1b18]"
                >
                  <span>Portal BMClinics.ai</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="#zgody-estetyka"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#e3d9ca] bg-white px-4 py-3 text-xs font-semibold text-[#7c6142] transition hover:border-[#9f825e] hover:text-[#1d1b18]"
                >
                  <span>Zgody Przedzabiegowe (DOCX)</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="grid gap-3 border-t border-[#e4dacb] pt-4 text-xs text-[#524c44] sm:grid-cols-3">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#8d6e49]" />
                  <span>Kwalifikacja lekarska przed zabiegiem</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#8d6e49]" />
                  <span>11 certyfikowanych laserów i RF</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 shrink-0 text-[#8d6e49]" />
                  <span>Szybki powrót do aktywności</span>
                </div>
              </div>
            </div>

            <div className="relative h-64 min-h-[290px] overflow-hidden border-t border-[#e4dacb] bg-[#19232a] sm:h-80 lg:col-span-5 lg:h-full lg:border-l lg:border-t-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/shop/plaque-estetyka-twarz.webp?v=hd2"
                alt="Medycyna estetyczna BM Clinic — Warszawa, ul. Targowa 44"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#191612]/80 via-[#191612]/20 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-white">
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#e7d4b8]">
                    Bujok Medical Aesthetics
                  </div>
                  <div className="mt-1 font-[family-name:var(--font-fraunces)] text-xl font-normal">
                    Klinika Estetyczna · ul. Targowa 44
                  </div>
                </div>
                <span className="whitespace-nowrap rounded-none border border-[#e7d4b8]/45 bg-[#191612]/85 px-3 py-1.5 text-[11px] font-medium text-[#f5efe5]">
                  11 Technologii · AI Diagnostyka
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 8 Unified Visual Aesthetic Medicine Pillars */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2 px-1">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8d6e49]">
                Obszary Estetyczne · Spójna Kolekcja BMClinics.ai
              </span>
              <h2 className="font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-[#1d1b18] sm:text-3xl">
                Wybierz wskazanie, aby przejść do dedykowanej ścieżki
              </h2>
            </div>
            <Link
              href="/bmclinics-ai"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7c6142] hover:text-[#1d1b18]"
            >
              <span>Wszystkie widoki BMClinics.ai</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {AESTHETIC_AREAS.map((area) => (
              <Link
                key={area.href}
                href={area.href}
                className="group flex flex-col justify-between gap-3 rounded-none border border-[#e4dacb] bg-white p-4 text-left transition duration-300 hover:-translate-y-1 hover:border-[#9f825e] hover:bg-[#fcfaf6] hover:shadow-[0_20px_38px_-24px_rgba(29,27,24,0.38)]"
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-none border border-[#d6c4ac] bg-[#f7f2ea] p-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={area.imageSrc}
                      alt={area.title}
                      className="h-full w-full rounded-none object-cover sepia-[0.06] contrast-[1.02] will-change-transform [backface-visibility:hidden] transition-transform duration-[1350ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#8d6e49]">
                      {area.code}
                    </div>
                    <div className="mt-0.5 text-sm font-bold leading-snug text-[#1d1b18]">
                      {area.title}
                    </div>
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-[#5c544b]">{area.subtitle}</p>
                <div className="flex items-center justify-between border-t border-[#efe7db] pt-2.5 text-[11px] font-semibold text-[#8d6e49]">
                  <span>Otwórz ścieżkę</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        <SafetyClearanceShield specialty="medycyna-estetyczna" compact />

        {/* 11 Certified Technologies Catalog */}
        <section className="space-y-4">
          <div className="px-1">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8d6e49]">
              Technologie Zabiegowe · Kwalifikacja Lekarska
            </span>
            <h2 className="font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-[#1d1b18] sm:text-3xl">
              Urządzenia i protokoły medycyny estetycznej
            </h2>
          </div>

          <AestheticTechnologiesClient technologies={technologies} />
        </section>

        {/* Najczęstsze pytania pacjentów (FAQ) */}
        <section id="pytania" className="space-y-4 border-t border-[#e4dacb] pt-8">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8d6e49]">
                Najczęstsze pytania pacjentów (FAQ)
              </span>
              <h2 className="font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-[#1d1b18] sm:text-3xl">
                Pytania przed konsultacją estetyczną i laserową
              </h2>
            </div>
            <Link href="/faq?dziedzina=medycyna-estetyczna" className="inline-flex items-center gap-1 text-xs font-semibold text-[#7c6142] hover:underline">
              Pytania: Medycyna estetyczna (FAQ) <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              ["Czy po toksynie botulinowej twarz staje się sztuczną „maską” bez mimiki?", "Nie — przy dobrze dobranej dawce toksyna wycisza jedynie nadmierną pracę wybranych mięśni i zachowuje naturalną mimikę twarzy. Sam zabieg trwa kilka minut. Cienkie igły dają krótkie odczucie zbliżone do ukłucia komara."],
              ["Czy zabiegi laserowe można wykonywać latem i co z opalaniem?", "Świeża opalenizna wyklucza większość zabiegów laserowych na przebarwienia, naczynka i odmładzanie, ponieważ zwiększa ryzyko poparzeń i przebarwień. Mocniejsze lasery planuje się zwykle od jesieni do wiosny. Po zabiegu obowiązuje ścisła ochrona skóry kremem SPF 50+."],
              ["Ile trwa rekonwalescencja i kiedy wrócę do pracy po laserze lub radiofrekwencji mikroigłowej?", "Po łagodnych zabiegach zaczerwienienie skóry znika zwykle w ciągu kilku godzin. Po głębszym laserze lub radiofrekwencji mikroigłowej skóra goi się średnio przez 3–7 dni i może się lekko łuszczyć. Przez 24–48 godzin po zabiegach iniekcyjnych unikaj sauny, basenu i wysiłku fizycznego."],
              ["Mam skłonność do opryszczki (HSV) — czy mogę wykonać zabieg na twarz lub okolice ust?", "Aktywna opryszczka wyklucza wykonanie zabiegu aż do całkowitego wygojenia skóry. U osób z nawracającym wirusem HSV ukłucie lub laser mogą wywołać wysyp pęcherzyków. Lekarz zaleca wtedy profilaktyczny lek przeciwwirusowy na kilka dni przed i po wizycie."],
              ["Dlaczego ciąża i karmienie piersią wykluczają zabiegi laserowe i iniekcyjne?", "Ze względów etycznych nie prowadzi się badań klinicznych nad takimi zabiegami u kobiet w ciąży. Dodatkowo zmiany hormonalne w czasie ciąży i laktacji zwiększają ryzyko podrażnień oraz nieprzewidzianych przebarwień skóry. Terapie laserowe, botoks i wypełniacze przekłada się na czas po zakończeniu karmienia."],
              ["Czy zabiegi medycyny estetycznej są bolesne?", "Większość pacjentów ocenia odczucia podczas zabiegów jako niewielkie lub umiarkowane. Przed procedurami laserowymi, radiofrekwencją czy stymulatorami standardowo nakłada się silny krem znieczulający. Dodatkowo podczas pracy stosuje się systemy chłodzenia skóry."],
            ].map(([q, a]) => (
              <details key={q} className="group bm-faq-item rounded-none border border-[#e4dacb] bg-white p-5 transition open:!border-[#9cd896] open:ring-2 open:ring-[#cdeec7]/80 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer items-center justify-between gap-3 text-sm font-semibold text-[#1d1b18]">
                  <span>{q}</span>
                  <span className="text-xs font-bold text-[#8d6e49] group-open:rotate-180 transition">⌄</span>
                </summary>
                <p className="mt-3 rounded-lg border border-[#b8e5b2] bg-[#f0faed] px-3.5 py-3 text-xs leading-relaxed text-[#2c4230]">{a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Interactive Aesthetic Modules */}
        <section className="space-y-4 border-t border-[#e4dacb] pt-8">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8d6e49]">
              Dodatkowe Materiały i Moduły
            </span>
            <h2 className="font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-[#1d1b18]">
              Dedykowane przewodniki interaktywne
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <a
              href="/estetyka/zimna-plazma-he-tech.html"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start justify-between gap-4 rounded-none border border-[#e4dacb] bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#9f825e] hover:shadow-[0_20px_38px_-24px_rgba(29,27,24,0.35)]"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-none border border-[#d6c4ac] bg-[#f7f2ea] p-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/lp-assets/medycyna-estetyczna/ikona-skora.webp"
                    alt="Zimna Plazma He-Tech"
                    className="h-full w-full rounded-none object-cover sepia-[0.06] will-change-transform [backface-visibility:hidden] transition-transform duration-[1350ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                  />
                </div>
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#8d6e49]">
                    Protokół Kliniczny · He-Tech
                  </div>
                  <div className="mt-1 font-[family-name:var(--font-fraunces)] text-xl font-medium text-[#1d1b18]">
                    Zimna Plazma (He-Tech)
                  </div>
                  <p className="mt-1 text-xs text-[#524c44]">
                    Prezentacja parametrów i wskazań Zimnej Plazmy He-Tech w BM Clinic.
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-[#8d6e49] transition-transform group-hover:translate-x-0.5" />
            </a>

            <a
              href="/estetyka/bm-clinic-medycyna-estetyczna-offline.html"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start justify-between gap-4 rounded-none border border-[#e4dacb] bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#9f825e] hover:shadow-[0_20px_38px_-24px_rgba(29,27,24,0.35)]"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-none border border-[#d6c4ac] bg-[#f7f2ea] p-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/lp-assets/medycyna-estetyczna/ikona-bezpieczenstwo.webp"
                    alt="Kompendium Medycyny Estetycznej"
                    className="h-full w-full rounded-none object-cover sepia-[0.06] will-change-transform [backface-visibility:hidden] transition-transform duration-[1350ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                  />
                </div>
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#8d6e49]">
                    Pełne Kompendium · HTML
                  </div>
                  <div className="mt-1 font-[family-name:var(--font-fraunces)] text-xl font-medium text-[#1d1b18]">
                    BM Clinic Medycyna Estetyczna
                  </div>
                  <p className="mt-1 text-xs text-[#524c44]">
                    Rozbudowany przegląd zabiegów i planów pielęgnacyjnych w wersji pełnoekranowej.
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-[#8d6e49] transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        </section>


        {/* Świadome Zgody Przedzabiegowe — Medycyna Estetyczna (E01–E06) */}
        <section id="zgody-estetyka" className="rounded-2xl border border-[#dfd3c3] bg-white p-6 shadow-sm sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#8d6e49]">
                Dokumentacja Pacjenta · DOCX
              </span>
              <h2 className="mt-1 font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-[#1d1b18]">
                Świadome zgody przedzabiegowe — Medycyna Estetyczna
              </h2>
            </div>
            <a
              href="/dokumenty/zgody/BM_Clinic_Zgody_komplet.docx"
              download="BM_Clinic_Zgody_komplet.docx"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#cbb79b] bg-[#f7f2ea] px-4 py-2 text-xs font-semibold text-[#1d1b18] transition hover:bg-[#efe5d5]"
            >
              Pobierz pełny komplet 22 zgód ↓
            </a>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { code: 'E01', title: 'Laseroterapia skóry (Tulowy / PicoKing / Nd:YAG / Carbon Peel)', href: '/dokumenty/zgody/E01_zgoda_BM_Clinic.docx' },
              { code: 'E02', title: 'Radiofrekwencja mikroigłowa (Virtue RF) i lifting HIFU (SMAS)', href: '/dokumenty/zgody/E02_zgoda_BM_Clinic.docx' },
              { code: 'E03', title: 'Terapia IPL, fotobiomodulacja LED i Zimna Plazma (Fusion Plasma CAP)', href: '/dokumenty/zgody/E03_zgoda_BM_Clinic.docx' },
              { code: 'E04', title: 'Neuromodulacja toksyną botulinową (mimika / bruksizm / nadpotliwość)', href: '/dokumenty/zgody/E04_zgoda_BM_Clinic.docx' },
              { code: 'E05', title: 'Mezoterapia igłowa, biostymulatory i wypełniacze (kwas hialuronowy)', href: '/dokumenty/zgody/E05_zgoda_BM_Clinic.docx' },
              { code: 'E06', title: 'Modelowanie sylwetki HIFEM + EMS + RF (RenaSculpt)', href: '/dokumenty/zgody/E06_zgoda_BM_Clinic.docx' },
            ].map((item) => (
              <a
                key={item.code}
                href={item.href}
                download
                className="flex items-center justify-between gap-3 rounded-xl border border-[#e3d9ca] bg-[#faf8f4] p-4 transition hover:border-[#9f825e] hover:bg-[#f5efe5]"
              >
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-[#8d6e49]">{item.code} · Świadoma zgoda</div>
                  <div className="mt-1 text-xs font-semibold text-[#1d1b18] leading-snug">{item.title}</div>
                </div>
                <span className="shrink-0 text-xs font-bold text-[#8d6e49]">DOCX ↓</span>
              </a>
            ))}
          </div>
        </section>

        {/* Przedostatnia sekcja: Dryfujące opinie pacjentów */}
        <DriftingPatientReviews
          specialty="estetyka"
          accent="gold"
          title="Opinie pacjentów o dr Janie Bujoku"
          subtitle="Niezależnie dryfujące opinie zweryfikowanych pacjentów — najedź kursorem, aby zatrzymać i przeczytać spokojnie."
        />

        {/* Bottom Conversion CTA — consistent with Proktologia, Flebologia, Chirurgia */}
        <section className="flex flex-col justify-between gap-6 rounded-2xl border border-[#dfd3c3] bg-gradient-to-r from-[#ffffff] to-[#f7f2ea] p-6 shadow-sm sm:flex-row sm:items-center sm:p-8">
          <div className="max-w-xl space-y-1.5">
            <h2 className="font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-[#1d1b18]">
              Umów konsultację medycyny estetycznej w Warszawie
            </h2>
            <p className="text-xs text-[#524c44] sm:text-sm">
              ul. Targowa 44, Warszawa · Pon–Pt 8:00–20:00 · Bezpłatny parking pod kliniką.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              href="/rezerwacja/medycyna-estetyczna"
              className="btn-gold inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition"
            >
              <Calendar className="h-4 w-4" />
              <span>Umów wizytę</span>
            </Link>
            <a
              href="tel:+48510432361"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#cbb79b] bg-white px-5 py-3 text-sm font-semibold text-[#1d1b18] transition hover:bg-[#f5efe5]"
            >
              <Phone className="h-4 w-4 text-[#8d6e49]" />
              <span>+48 510 432 361</span>
            </a>
          </div>
        </section>
      </div>
      </div>
    </div>
  );
}
