import Link from 'next/link';
import { ArrowRight, Calendar, Compass, ExternalLink, Sparkles } from 'lucide-react';
import technologiesData from '@/lib/lovable/aestheticTechnologies.json';
import SafetyClearanceShield from '@/components/shared/SafetyClearanceShield';
import AestheticTechnologiesClient, {
  type AestheticTech,
} from '@/components/lovable/AestheticTechnologiesClient';

export const metadata = {
  title: 'Medycyna Estetyczna i Technologie Laserowe | BMClinics.ai · BM Clinic',
  description:
    'Katalog 11 certyfikowanych technologii medycyny estetycznej i laserowej (Virtue RF, laser tulowy 1927 nm, zimna plazma, HIFU, IPL, LED PBM) spójny z landing page BMClinics.ai.',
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
    subtitle: 'Wielospektralna ocena nawilżenia, porów i bariery skóry przed doborem terapii.',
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
    subtitle: 'Precyzyjne protokoły PicoKing, lasera tulowego 1927 nm i IPL BM14.',
    imageSrc: '/lp-assets/medycyna-estetyczna/ikona-przebarwienia.webp',
  },
  {
    href: '/wskazania/naczynka-rumien-warszawa',
    code: '04 · Naczynka',
    title: 'Rumień & Cera Naczynkowa',
    subtitle: 'Wyciszenie nadreaktywności naczyniowej, teleangiektazji i zaczerwienień twarzy.',
    imageSrc: '/lp-assets/medycyna-estetyczna/ikona-rumien.webp',
  },
  {
    href: '/wskazania/wiotkosc-owalu-twarzy-warszawa',
    code: '05 · Lifting',
    title: 'Owal Twarzy & Napięcie',
    subtitle: 'Stymulacja głębokich warstw skóry (Virtue RF, HIFU, wolumetria biostymulująca).',
    imageSrc: '/lp-assets/medycyna-estetyczna/ikona-kontur.webp',
  },
  {
    href: '/technologie',
    code: '06 · Szyja & Dekolt',
    title: 'Szyja, Linia Żuchwy & Zmarszczki',
    subtitle: 'Wygładzanie obręczy Venus, odnowa kolagenowa i poprawa gęstości skóry szyi.',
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
    subtitle: 'Kwalifikacja medyczna dr Haliny Gabary, fotoprotekcja i protokoły bezpieczeństwa.',
    imageSrc: '/lp-assets/medycyna-estetyczna/ikona-bezpieczenstwo.webp',
  },
];

export default function MedycynaEstetycznaPage() {
  const technologies = technologiesData as AestheticTech[];

  return (
    <div className="min-h-screen bg-[#faf8f4] px-4 py-8 text-[#1d1b18] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1360px] space-y-10">
        {/* Top Context Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-medium text-[#6b5d4d]">
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/" className="inline-flex items-center gap-1.5 hover:text-[#1d1b18]">
              <Compass className="h-3.5 w-3.5 text-[#9f825e]" />
              <span>Sky Lobby (Strona główna)</span>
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

        {/* Hero unified with BMClinics.ai Landing Page */}
        <section className="overflow-hidden rounded-none border border-[#dfd3c3] bg-gradient-to-br from-[#ffffff] via-[#faf6ef] to-[#f1e9dc] shadow-[0_18px_50px_rgba(29,27,24,0.06)]">
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="space-y-5 p-6 sm:p-10 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-none border border-[#d6c4ac] bg-[#f7f2ea] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7c6142]">
                <Sparkles className="h-3.5 w-3.5 text-[#9f825e]" />
                <span>BMClinics.ai · Medycyna Estetyczna i Lasery</span>
              </div>

              <h1 className="font-[family-name:var(--font-fraunces)] text-3xl font-normal leading-[1.1] tracking-tight text-[#1d1b18] sm:text-5xl">
                Harmonijne piękno.{' '}
                <span className="italic text-[#8d6e49]">Precyzja medycyny estetycznej.</span>
              </h1>

              <p className="max-w-2xl text-sm leading-relaxed text-[#524c44] sm:text-base">
                Spójna przestrzeń diagnostyki skóry oraz 11 certyfikowanych technologii laserowych i
                RF w BM Clinic. Wybierz obszar zabiegowy lub poznaj szczegółowe protokoły i cennik
                przed konsultacją kwalifikacyjną.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/rezerwacja"
                  className="inline-flex items-center gap-2 rounded-none bg-[#1d1b18] px-5 py-3 text-xs font-semibold text-[#faf8f4] transition hover:bg-[#332e28] sm:text-sm"
                >
                  <Calendar className="h-4 w-4 text-[#dfc6a7]" />
                  <span>Umów konsultację estetyczną</span>
                </Link>
                <Link
                  href="/bmclinics-ai"
                  className="inline-flex items-center gap-2 rounded-none border border-[#cbb79b] bg-white px-5 py-3 text-xs font-semibold text-[#1d1b18] transition hover:bg-[#f5efe5] sm:text-sm"
                >
                  <span>Otwórz pełny portal BMClinics.ai</span>
                  <ArrowRight className="h-4 w-4 text-[#8d6e49]" />
                </Link>
                <Link
                  href="/lp/medycyna-estetyczna"
                  className="inline-flex items-center gap-2 rounded-none border border-[#e3d9ca] bg-[#f7f2ea] px-4 py-3 text-xs font-semibold text-[#6b5d4d] transition hover:bg-[#ede4d6] hover:text-[#1d1b18]"
                >
                  <span>Landing Page „Od czego zacząć?”</span>
                </Link>
              </div>
            </div>

            <div className="relative h-64 min-h-[290px] overflow-hidden border-t border-[#e4dacb] bg-[#19232a] sm:h-80 lg:col-span-5 lg:h-full lg:border-l lg:border-t-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/hero-clinic-lobby.webp"
                alt="Gabinet medycyny estetycznej BMClinics.ai w Warszawie"
                className="h-full w-full object-cover object-center brightness-95 saturate-90 sepia-[0.08]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#191612]/80 via-[#191612]/20 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-white">
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#e7d4b8]">
                    Bujok Medical Aesthetics
                  </div>
                  <div className="mt-1 font-[family-name:var(--font-fraunces)] text-xl font-normal">
                    Klinika Estetyczna · Wilanów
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
              <h2 className="font-[family-name:var(--font-fraunces)] text-2xl font-normal text-[#1d1b18] sm:text-3xl">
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
                      className="h-full w-full rounded-none object-cover sepia-[0.06] contrast-[1.02] transition-transform duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-110"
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
            <h2 className="font-[family-name:var(--font-fraunces)] text-2xl font-normal text-[#1d1b18] sm:text-3xl">
              Urządzenia i protokoły medycyny estetycznej
            </h2>
          </div>

          <AestheticTechnologiesClient technologies={technologies} />
        </section>

        {/* Interactive Aesthetic Modules */}
        <section className="space-y-4 border-t border-[#e4dacb] pt-8">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8d6e49]">
              Dodatkowe Materiały i Moduły
            </span>
            <h2 className="font-[family-name:var(--font-fraunces)] text-2xl font-normal text-[#1d1b18]">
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
                    className="h-full w-full rounded-none object-cover sepia-[0.06] transition-transform duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-110"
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
                    className="h-full w-full rounded-none object-cover sepia-[0.06] transition-transform duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-110"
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
      </div>
    </div>
  );
}
