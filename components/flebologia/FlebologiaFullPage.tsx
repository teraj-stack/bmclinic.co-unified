import Link from 'next/link';
import DriftingPatientReviews from '@/components/shared/DriftingPatientReviews';
import FlebologiaScopeInteractive from '@/components/flebologia/FlebologiaScopeInteractive';
import FlebologiaWindowParallaxHero from '@/components/flebologia/FlebologiaWindowParallaxHero';
import CompressionStockingDiagram from '@/components/flebologia/CompressionStockingDiagram';
import DopplerVeinMapApp from '@/components/flebologia/DopplerVeinMapApp';
import '@/components/flebologia/flebologia-liquid-glass.css';
import {
  Sparkles,
  ExternalLink,
  Calendar,
  BookOpen,
  MapPin,
  Phone,
  Mail,
  ShieldCheck,
  Activity,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

interface FlebologiaArticle {
  slug: string;
  title: string;
  description: string;
  readTime: string;
  badge: string;
  coverSrc: string;
}

const FLEBOLOGIA_ARTICLES: FlebologiaArticle[] = [
  {
    slug: 'flebologia-clacs-usuwanie-pajaczkow',
    title: 'Terapia CLaCS – precyzyjne usuwanie pajączków wokół kolan',
    description:
      'Dwuetapowa terapia CLaCS na pajączki wokół kolan: skleroterapia, precyzyjny laser o mniejszej mocy i chłodzenie zimnym powietrzem oraz planowanie zabiegów przed wiosną.',
    readTime: '3 min czytania',
    badge: '01 · Terapia CLaCS',
    coverSrc: '/assets/flebologia-clacs-3d.webp',
  },
  {
    slug: 'flebologia-usg-doppler-evlt-clacs-poradnik-pacjenta',
    title: 'USG Doppler w chorobach żył – od kwalifikacji na zabieg po ratowanie życia',
    description:
      'Dwa oblicza badania USG Doppler w flebologii: wygodna zdalna kwalifikacja do leczenia żylaków oraz pilna diagnostyka zakrzepicy w stanach nagłych.',
    readTime: '3 min czytania',
    badge: '02 · USG Doppler',
    coverSrc: '/assets/flebologia-doppler-3d.webp',
  },
  {
    slug: 'flebologia-evlt-laserowe-leczenie-zylakow',
    title: 'Zabieg EVLT – minimalnie inwazyjne laserowe leczenie żylaków',
    description:
      'Minimalnie inwazyjna alternatywa dla tradycyjnej operacji żylaków: brak nacięć i szwów, powrót do ruchu od razu po zabiegu oraz indywidualne zalecenia pooperacyjne.',
    readTime: '2 min czytania',
    badge: '03 · Zabieg EVLT',
    coverSrc: '/assets/flebologia-evlt-3d.webp',
  },
  {
    slug: 'flebologia-jak-dobrac-ponczoche-uciskowa-pomiary-nogi',
    title: 'Jak prawidłowo dobrać pończochę uciskową – schemat pomiarów nogi krok po kroku',
    description:
      'Dokładne wysokości pomiarów w standardzie RAL-GZ 387 (cB, cB1, cC, cD, cE, cF, cG oraz długości lD i lG) z interaktywnym schematem i kartą porannych wymiarów.',
    readTime: '4 min czytania',
    badge: '04 · Dobór pończochy',
    coverSrc: '/assets/flebologia-vein-measurement-hero.webp',
  },
];

const FLEBO_PROTOCOLS = [
  {
    code: 'USG DOPPLER',
    name: 'Precyzyjne mapowanie żył — USG Duplex Doppler',
    summary:
      'Każde skuteczne leczenie pajączków i żylaków zaczynamy od badania przepływu krwi w żyłach. Pozwala to zamknąć źródło problemu, a nie tylko widoczny objaw na skórze.',
    highlights: ['Badanie w pozycji stojącej i leżącej', 'Natychmiastowy opis i mapa żył', 'Pełne bezpieczeństwo przed zabiegiem'],
    visualSrc: '/assets/flebologia-doppler-3d.webp',
  },
  {
    code: 'EVLT',
    name: 'Laserowe leczenie żylaków (EVLT)',
    summary:
      'Wewnątrzżylna ablacja laserowa zamyka niewydolny pień żylny od środka w znieczuleniu miejscowym — bez klasycznego wyrywania żyły, bez szwów i bez szpitala.',
    highlights: ['Chirurgia 1 dnia w znieczuleniu miejscowym', 'Spacer zaraz po zabiegu', 'Wysoki efekt estetyczny bez blizn'],
    visualSrc: '/assets/flebologia-evlt-3d.webp',
  },
  {
    code: 'CLaCS',
    name: 'Krio-laser i skleroterapia (CLaCS)',
    summary:
      'Synergia lasera przezskórnego, skleroterapii i chłodzenia skóry pod kontrolą obrazu żył — wyjątkowa skuteczność w zamykaniu pajączków i naczynek żywiących.',
    highlights: ['Komfort dzięki chłodzeniu Cryo', 'Precyzja pod kontrolą VeinViewer', 'Szybki powrót do codziennej aktywności'],
    visualSrc: '/assets/flebologia-clacs-3d.webp',
  },
  {
    code: 'SKLEROTERAPIA',
    name: 'Echoskleroterapia piankowa i miniflebektomia',
    summary:
      'Dopełnienie terapii dla mniejszych żylaków, żył siatkowatych i pajączków. Bezpieczna, małoinwazyjna procedura ambulatoryjna dopasowana do anatomii Twoich nóg.',
    highlights: ['Bez narkozy i bez szwów', 'Indywidualny dobór kompresjoterapii', 'Przewidywalny plan kontroli gojenia'],
    visualSrc: '/assets/flebologia-skleroterapia-3d.webp',
  },
];

export default function FlebologiaFullPage() {
  return (
    <div className="flebologia-liquid-glass-scope relative z-[2] min-h-screen bg-transparent text-[#f0efff]">
      <style>{`
        .flebo-glass-card {
          position: relative;
          overflow: hidden;
          isolation: isolate;
          background: rgba(0, 0, 0, 0.30);
          border: 1.5px solid rgba(226, 232, 255, 0.44);
          box-shadow:
            inset 0 2px 0 rgba(255, 255, 255, 0.78),
            inset 0 -2px 2px rgba(208, 218, 255, 0.40),
            inset 2px 0 2px rgba(255, 255, 255, 0.34),
            inset -2px 0 2px rgba(255, 255, 255, 0.28),
            0 22px 48px -14px rgba(8, 10, 34, 0.62);
          backdrop-filter: none;
          -webkit-backdrop-filter: none;
        }
        .flebo-glass-card::before {
          content: '';
          position: absolute;
          top: 1px;
          left: 3%;
          right: 3%;
          height: 2px;
          border-radius: 999px;
          background: linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.88) 28%, rgba(218, 226, 255, 0.95) 50%, rgba(255, 255, 255, 0.88) 72%, transparent 100%);
          pointer-events: none;
          z-index: 0;
        }
        .flebo-glass-card::after {
          content: '';
          position: absolute;
          inset: 0;
          background:
            linear-gradient(118deg, transparent 14%, rgba(255, 255, 255, 0.15) 26%, rgba(255, 255, 255, 0.03) 33%, transparent 43%, transparent 66%, rgba(208, 220, 255, 0.10) 74%, transparent 82%),
            radial-gradient(ellipse 74% 12% at 50% 100%, rgba(218, 226, 255, 0.32) 0%, transparent 100%);
          pointer-events: none;
          z-index: 0;
        }
        .flebo-glass-card > * {
          position: relative;
          z-index: 1;
        }
        .flebo-pill-3d {
          position: relative;
          overflow: hidden;
          isolation: isolate;
          background: rgba(0, 0, 0, 0.30);
          border: 1.5px solid rgba(232, 238, 255, 0.58);
          color: #ffffff;
          box-shadow:
            inset 0 2.5px 1px rgba(255, 255, 255, 0.88),
            inset 0 -2px 2.5px rgba(218, 226, 255, 0.48),
            inset 2.5px 0 2.5px rgba(255, 255, 255, 0.44),
            inset -2.5px 0 2.5px rgba(255, 255, 255, 0.38),
            0 12px 26px -6px rgba(8, 10, 34, 0.56),
            0 3px 6px rgba(8, 10, 34, 0.30);
          backdrop-filter: none;
          -webkit-backdrop-filter: none;
          transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.22s ease, border-color 0.2s ease, background 0.22s ease;
        }
        .flebo-pill-3d::before {
          content: '';
          position: absolute;
          top: 1px;
          left: 4%;
          right: 4%;
          height: 42%;
          border-radius: 999px;
          background:
            linear-gradient(180deg, rgba(255, 255, 255, 0.44) 0%, rgba(255, 255, 255, 0.10) 50%, rgba(255, 255, 255, 0) 100%);
          pointer-events: none;
          z-index: 0;
        }
        .flebo-pill-3d::after {
          content: '';
          position: absolute;
          inset: 0;
          background:
            linear-gradient(114deg, transparent 18%, rgba(255, 255, 255, 0.34) 32%, rgba(255, 255, 255, 0.04) 40%, transparent 50%),
            radial-gradient(ellipse 72% 20% at 50% 99%, rgba(224, 232, 255, 0.54) 0%, transparent 100%);
          pointer-events: none;
          z-index: 0;
          opacity: 0.85;
          transition: opacity 0.22s ease;
        }
        .flebo-pill-3d > * {
          position: relative;
          z-index: 1;
        }
        .flebo-pill-3d:hover {
          transform: translateY(-1.5px);
          filter: brightness(1.06);
          border-color: rgba(224, 204, 255, 0.98);
          background:
            radial-gradient(ellipse 85% 75% at 50% 50%, rgba(186, 148, 255, 0.24) 0%, rgba(0, 0, 0, 0.30) 100%);
          box-shadow:
            inset 0 2.5px 2px rgba(255, 255, 255, 0.96),
            inset 0 -2.5px 3px rgba(220, 198, 255, 0.78),
            inset 0 0 26px rgba(192, 152, 255, 0.42),
            0 16px 32px -6px rgba(12, 8, 42, 0.64),
            0 0 28px rgba(186, 148, 255, 0.68),
            0 0 12px rgba(220, 198, 255, 0.48);
        }
        .flebo-pill-3d:hover::after {
          opacity: 1;
        }
        .flebo-pill-3d:active {
          transform: translateY(1.5px) scale(0.985);
          filter: brightness(0.97);
          border-color: #efe2ff;
          background:
            radial-gradient(ellipse 85% 75% at 50% 50%, rgba(196, 158, 255, 0.36) 0%, rgba(0, 0, 0, 0.28) 100%);
          box-shadow:
            inset 0 3px 8px rgba(12, 8, 42, 0.56),
            inset 0 0 26px rgba(204, 168, 255, 0.48),
            0 4px 12px -3px rgba(12, 8, 42, 0.44);
        }
        .flebo-pill-3d.is-active {
          background:
            radial-gradient(ellipse 85% 75% at 50% 50%, rgba(186, 148, 255, 0.28) 0%, rgba(0, 0, 0, 0.30) 100%);
          border-color: rgba(232, 214, 255, 0.98);
          color: #ffffff;
          box-shadow:
            inset 0 2.5px 2px rgba(255, 255, 255, 0.98),
            inset 0 -2.5px 3px rgba(224, 204, 255, 0.82),
            inset 0 0 28px rgba(192, 152, 255, 0.48),
            0 16px 34px -6px rgba(12, 8, 42, 0.66),
            0 0 0 2px rgba(208, 178, 255, 0.72),
            0 0 34px rgba(186, 148, 255, 0.72);
        }
        .flebo-glass-shield {
          position: relative;
          overflow: hidden;
          background: rgba(0, 0, 0, 0.30);
          border: 1.5px solid rgba(255, 255, 255, 0.92);
          box-shadow:
            inset 0 2px 1.5px rgba(255, 255, 255, 0.94),
            inset 0 -1.5px 2px rgba(218, 226, 255, 0.45),
            0 6px 14px -2px rgba(8, 10, 34, 0.52),
            0 0 14px rgba(129, 140, 248, 0.52);
          backdrop-filter: none;
          -webkit-backdrop-filter: none;
        }
        .flebo-glass-shield::before {
          content: '';
          position: absolute;
          top: 1px;
          left: 14%;
          right: 14%;
          height: 44%;
          border-radius: 999px;
          background: linear-gradient(180deg, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0) 100%);
          pointer-events: none;
        }
        .flebo-jelly-btn {
          position: relative;
          overflow: hidden;
          isolation: isolate;
          color: #ffffff;
          border: 1.5px solid rgba(235, 228, 255, 0.88);
          background:
            radial-gradient(ellipse 78% 48% at 50% 100%, rgba(168, 132, 255, 0.82) 0%, transparent 72%),
            linear-gradient(180deg, #9874f2 0%, #5220b5 40%, #24095c 70%, #6432cc 100%);
          box-shadow:
            inset 0 3px 3px rgba(255, 255, 255, 0.78),
            inset 2.5px 0 7px rgba(220, 206, 255, 0.52),
            inset -2.5px 0 7px rgba(220, 206, 255, 0.52),
            inset 0 -6px 12px rgba(18, 4, 52, 0.82),
            0 14px 30px -6px rgba(52, 20, 128, 0.62),
            0 4px 10px rgba(34, 12, 92, 0.36);
          transition: transform 0.18s cubic-bezier(0.22, 1, 0.36, 1), filter 0.18s ease, box-shadow 0.2s ease;
        }
        .flebo-jelly-btn::before {
          content: '';
          position: absolute;
          top: 2px;
          left: 7%;
          right: 7%;
          height: 44%;
          border-radius: 999px;
          background: linear-gradient(180deg, rgba(255, 255, 255, 0.82) 0%, rgba(255, 255, 255, 0.22) 62%, rgba(255, 255, 255, 0) 100%);
          pointer-events: none;
          z-index: 0;
        }
        .flebo-jelly-btn::after {
          content: '';
          position: absolute;
          bottom: 2px;
          left: 14%;
          right: 14%;
          height: 22%;
          border-radius: 999px;
          background: linear-gradient(0deg, rgba(216, 198, 255, 0.58) 0%, transparent 100%);
          pointer-events: none;
          z-index: 0;
        }
        .flebo-jelly-btn > * {
          position: relative;
          z-index: 1;
        }
        .flebo-jelly-btn:hover {
          transform: translateY(-2px);
          filter: brightness(1.08);
          box-shadow:
            inset 0 3.5px 4px rgba(255, 255, 255, 0.86),
            inset 0 -6px 12px rgba(18, 4, 52, 0.8),
            0 18px 34px -6px rgba(62, 24, 152, 0.68),
            0 0 18px rgba(139, 92, 246, 0.34);
        }
        .flebo-jelly-btn:active {
          transform: translateY(0.5px) scale(0.99);
        }
      `}</style>

      {/* =====================================================================
          SEKCJA 1: POCZEKALNIA FLEBOLOGII + SAM PRZYCISK APLIKACJI BIOELEKTRYCZNEJ
         ===================================================================== */}
      <section className="relative min-h-[82vh] w-full overflow-hidden flex items-end">
        <FlebologiaWindowParallaxHero
          src="/assets/flebologia-waiting-room.webp?v=4"
          alt="Poczekalnia Poradni Flebologicznej BM Clinic Warszawa z widokiem na panoramę miasta"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 50%, rgba(10,12,16,0.50) 84%, rgba(10,12,16,0.72) 100%)',
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 pt-28 pb-12 sm:pb-16 space-y-7">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d8e0ff]/40 bg-black/20 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#e0e6ff] shadow-[inset_0_1px_0_rgba(255,255,255,0.55)]">
              BM CLINIC WARSZAWA · PORADNIA FLEBOLOGICZNA
            </div>
            <h1 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] text-white drop-shadow-[0_4px_18px_rgba(12,14,44,0.72)]">
              Poradnia Flebologiczna.<br />
              <span className="text-[#c7d2fe]">Lekkość i zdrowie Twoich nóg.</span>
            </h1>
          </div>

          <div>
            <a
              href="/bioelektryczna"
              target="_blank"
              rel="noopener noreferrer"
              data-bm-no-3d="true"
              className="liquid-glass-btn liquid-glass-btn--amethyst inline-flex items-center justify-center gap-3 px-8 py-4 text-base sm:text-lg font-extrabold text-white"
            >
              <Sparkles className="h-5 w-5" />
              <span>Uruchom Aplikację Bioelektryczną</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SEKCJA 01: INTERAKTYWNA APLIKACJA OBJAWÓW — PIERWSZA SEKCJA ZARAZ POD HERO
         ===================================================================== */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-12 pb-6 sm:pt-14 sm:pb-8" id="objawy">
        <div className="flebo-glass-card rounded-3xl p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-7">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#c4b5fd]/35 bg-[#8b5cf6]/20 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#e4dcff]">
              <Activity className="h-3.5 w-3.5" />
              01 · Interaktywna Aplikacja Objawów
            </div>
            <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-4xl font-semibold text-white leading-tight">
              Co Cię niepokoi? Sprawdź objawy krok po kroku
            </h2>
            <p className="text-base text-[#dcd9ff] leading-relaxed">
              Wskaż dolegliwość, która Cię dotyczy — widoczne naczynka, obrzęki, ból i ciężkość nóg lub skurcze —
              aby sprawdzić możliwe przyczyny i zalecane badanie USG Doppler.
            </p>
          </div>
          <div className="lg:w-[340px] shrink-0 space-y-3">
            <a
              href="/flebologia/objawy"
              target="_blank"
              rel="noopener noreferrer"
              data-bm-no-3d="true"
              className="liquid-glass-btn liquid-glass-btn--plum w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 text-sm sm:text-base font-bold text-white"
            >
              <span>Otwórz aplikację z objawami</span>
              <ExternalLink className="h-4 w-4" />
            </a>
            <p className="text-center text-xs text-[#c8c4f4]">
              Otwiera się w nowym oknie — bez utraty tej strony.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SEKCJA 02: ZAKRES PORADNI FLEBOLOGICZNEJ
         ===================================================================== */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-6 pb-14 sm:pt-8 sm:pb-16" id="zakres">
        <FlebologiaScopeInteractive />
      </section>

      {/* =====================================================================
          SEKCJA 02B: INTERAKTYWNY DOBÓR POŃCZOCHY UCISKOWEJ (STYL LIQUID GLASS)
         ===================================================================== */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pb-12 sm:pb-16" id="pomiar-ponczochy">
        <CompressionStockingDiagram variant="subpage" />
      </section>

      {/* =====================================================================
          SEKCJA 02C: INTERAKTYWNY MODEL OPISU USG DOPPLER (STYL LIQUID GLASS)
         ===================================================================== */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pb-12 sm:pb-16" id="mapa-usg-doppler">
        <DopplerVeinMapApp variant="subpage" />
      </section>

      {/* =====================================================================
          SEKCJA 03: DOBRZE WIDOCZNE ARTYKUŁY FLEBOLOGICZNE
         ===================================================================== */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16 border-t border-white/15" id="artykuly">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#c7b8ff]">
              <BookOpen className="h-4 w-4" />
              03 · Baza Wiedzy i Artykuły Flebologiczne
            </div>
            <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-4xl font-semibold text-white">
              Artykuły o zdrowiu żył i nowoczesnym leczeniu
            </h2>
            <p className="text-base text-[#d5d2f8]">
              Konkretne przewodniki przed wizytą: USG Doppler, zamykanie naczynek, żylaki, obrzęki i przygotowanie do
              zabiegu.
            </p>
          </div>
          <Link
            href="/blog/flebologia"
            data-bm-no-3d="true"
            className="liquid-glass-pill liquid-glass-pill--active inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold text-white"
          >
            <span>Artykuły flebologiczne</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {FLEBOLOGIA_ARTICLES.map((art) => (
            <Link
              key={art.slug}
              href={`/blog/${art.slug}`}
              className="flebo-glass-card group rounded-3xl overflow-hidden flex flex-col justify-between transition hover:-translate-y-1 hover:border-[#c4b5fd]/65"
            >
              <div>
                <div className="h-44 w-full overflow-hidden border-b border-white/20">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={art.coverSrc}
                    alt={art.title}
                    className="h-full w-full object-cover will-change-transform [backface-visibility:hidden] transition-transform duration-[1350ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                  />
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                    <span className="rounded-full border border-[#c4b5fd]/35 bg-[#8b5cf6]/20 px-3 py-0.5 text-[#e4dcff]">
                      {art.badge}
                    </span>
                    <span className="text-[#c5c1f2]">{art.readTime}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-white leading-snug group-hover:text-[#d8cbff] transition">
                    {art.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#d5d2f8] leading-relaxed">{art.description}</p>
                </div>
              </div>
              <div className="px-6 pb-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#d4c4ff]">
                Czytaj cały artykuł
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* =====================================================================
          SEKCJA 4: PROTOKOŁY I PROCEDURY LASEROWE FLEBOLOGII
         ===================================================================== */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16 border-t border-white/15 space-y-10" id="zabiegi">
        <div className="space-y-2 max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#c7b8ff]">
            <ShieldCheck className="h-4 w-4" />
            04 · Protokoły i Procedury Laserowe
          </div>
          <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-4xl font-semibold text-white">
            Flebologia laserowa — kluczowe protokoły leczenia
          </h2>
          <p className="text-base text-[#d5d2f8]">
            Leczymy przyczynowo — od dokładnego mapowania USG Doppler po nowoczesne zabiegi jednego dnia bez
            hospitalizacji i bez widocznych blizn.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {FLEBO_PROTOCOLS.map((proto) => (
            <div key={proto.code} className="flebo-glass-card rounded-3xl overflow-hidden flex flex-col">
              <div className="h-44 w-full overflow-hidden border-b border-white/20">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={proto.visualSrc} alt={proto.name} className="h-full w-full object-cover" />
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#8b5cf6]/20 border border-[#c4b5fd]/35 px-3.5 py-1 text-xs font-bold tracking-wider text-[#e4dcff]">
                    PROTOKÓŁ · {proto.code}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-white">{proto.name}</h3>
                <p className="text-sm sm:text-base text-[#dcd9ff] leading-relaxed">{proto.summary}</p>
                <ul className="space-y-1.5 pt-1 text-sm text-[#e8e6ff]">
                  {proto.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#c4b5fd] shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================================
          SEKCJA 5: LOKALIZACJA KLINIKI (DUŻY TELEFON I ADRES)
         ===================================================================== */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16 border-t border-white/15" id="lokalizacja">
        <div className="flebo-glass-card rounded-3xl p-7 sm:p-10 grid gap-8 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#c7b8ff]">
              <MapPin className="h-4 w-4" />
              05 · Lokalizacja i Dojazd
            </div>
            <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-4xl font-semibold text-white">
              BM Clinic · ul. Targowa 44, Warszawa
            </h2>
            <p className="text-base text-[#dcd9ff] leading-relaxed">
              Gabinet mieści się w samym sercu Pragi-Północ, zaledwie 2 minuty spacerem od stacji{' '}
              <strong className="text-white">Metro Dworzec Wileński (M2)</strong>, z wygodnym dojazdem z centrum
              Warszawy, tramwajami, autobusami oraz dostępnym parkowaniem w bezpośrednim sąsiedztwie.
            </p>
            <div className="grid gap-4 sm:grid-cols-2 pt-2">
              <div className="rounded-2xl border border-white/35 bg-black/30 p-5 space-y-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.45)]">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#c7b8ff]">Adres gabinetu</div>
                <div className="text-lg sm:text-xl font-bold text-white leading-snug">
                  ul. Targowa 44<br />03-733 Warszawa
                </div>
                <div className="text-sm text-[#d2cef6]">Wejście dyskretne · Parter / winda</div>
              </div>
              <div className="rounded-2xl border border-white/35 bg-black/30 p-5 space-y-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.45)]">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#c7b8ff]">Rejestracja i kontakt</div>
                <a
                  href="tel:+48510432361"
                  className="flex items-center gap-2 text-xl sm:text-2xl font-extrabold tracking-wide text-white hover:text-[#d8cbff] transition"
                >
                  <Phone className="h-5 w-5 shrink-0 text-[#c4b5fd]" />
                  <span>+48 510 432 361</span>
                </a>
                <a
                  href="mailto:kontakt@bmclinic.co"
                  className="flex items-center gap-2 text-sm sm:text-base font-medium text-[#dcd9ff] hover:text-white transition"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#c4b5fd]" />
                  <span>kontakt@bmclinic.co</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="overflow-hidden rounded-2xl border-2 border-white/30 bg-[#161844]/70 h-[250px] sm:h-[280px] shadow-md">
              <iframe
                title="Mapa dojazdu — BM Clinic ul. Targowa 44, Warszawa"
                src="https://www.google.com/maps?q=Targowa+44,+Warszawa&output=embed"
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <a
              href="https://maps.google.com/?q=Targowa+44,+Warszawa"
              target="_blank"
              rel="noopener noreferrer"
              data-bm-no-3d="true"
              className="liquid-glass-pill liquid-glass-pill--active w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold text-white"
            >
              <span>Otwórz trasę dojazdu w Google Maps</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SEKCJA 6: DRYFUJĄCE OPINIE PACJENTÓW (NIEZALEŻNY RUCH + ROTACJA)
         ===================================================================== */}
      <div className="border-t border-white/15">
        <DriftingPatientReviews
          specialty="flebologia"
          accent="lavender"
          title="Opinie pacjentów o dr Janie Bujoku"
          subtitle="Niezależnie dryfujące opinie zweryfikowanych pacjentów — najedź kursorem, aby zatrzymać i przeczytać spokojnie."
        />
      </div>

      {/* =====================================================================
          SEKCJA KOŃCOWA: KAFLA „WYBIERZ TERMIN WIZYTY” + STANDARDOWY PRZYCISK 3D
         ===================================================================== */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 pt-6 pb-24">
        <div className="flebo-glass-card rounded-3xl p-7 sm:p-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#c7b8ff]">
              <Calendar className="h-4 w-4" />
              Gabinet (Targowa 44) · Teleporada · ZnanyLekarz.pl
            </div>
            <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-semibold text-white">
              Wybierz termin wizyty
            </h2>
            <p className="text-base text-[#dcd9ff] leading-relaxed">
              Zdecyduj, jaka forma konsultacji będzie dla Ciebie najwygodniejsza: wizyta stacjonarna z USG Doppler,
              teleporada lub rezerwacja przez ZnanyLekarz.pl.
            </p>
          </div>
          <Link
            href="/rezerwacja/flebologia"
            className="bm-consultation-btn shrink-0"
          >
            <span>Umów wizytę</span>
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
