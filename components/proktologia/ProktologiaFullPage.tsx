import Link from 'next/link';
import type { CatalogService } from '@/lib/servicesCatalog';
import DriftingPatientReviews from '@/components/shared/DriftingPatientReviews';
import ProktologiaSection1Symptoms from '@/components/proktologia/ProktologiaSection1Symptoms';
import ProktologiaScopeInteractive from '@/components/proktologia/ProktologiaScopeInteractive';
import AmbientVideoIntervalHero from '@/components/shared/AmbientVideoIntervalHero';
import {
  Sparkles,
  ExternalLink,
  Calendar,
  BookOpen,
  MapPin,
  Phone,
  Mail,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

interface ProktologiaArticle {
  slug: string;
  title: string;
  description: string;
  readTime: string;
  badge: string;
}

const PROKTOLOGIA_ARTICLES: ProktologiaArticle[] = [
  {
    slug: 'proktologia-hemoroidy-i-proktologia-laserowa-prosty-przewodnik',
    title: 'Jak leczyć hemoroidy? Laserowy zabieg LHP i metoda Barrona',
    description:
      'Dobór metody do stopnia hemoroidów (I–IV): anoskopia, gumkowanie hemoroidów metodą Barrona, laserowe leczenie hemoroidów LHP bez szwów i bezpieczne gojenie.',
    readTime: '4 min czytania',
    badge: '01 · Leczenie hemoroidów',
  },
  {
    slug: 'proktologia-hemoroidy-zewnetrzne-zakrzep-brzezny-leczenie',
    title: 'Hemoroidy zewnętrzne a zakrzep brzeżny — objawy i leczenie',
    description:
      'Czym są hemoroidy zewnętrzne, jak odróżnić bolesny zakrzep brzeżny od fałdu skórnego i kiedy zgłosić się do lekarza od hemoroidów w Warszawie.',
    readTime: '4 min czytania',
    badge: '02 · Hemoroidy zewnętrzne',
  },
  {
    slug: 'proktologia-wizyta-bez-stresu-czy-boli-i-lewatywa',
    title: 'Diagnostyka i komfort pacjenta — Pierwsza wizyta u proktologa',
    description:
      'Najważniejsza zasada: badanie nie ma prawa boleć (zawsze tylko do granicy bólu). Jak oswoić lęk przed pierwszą wizytą, rola badań obrazowych (USG przezrektalne) i bezpieczne gojenie.',
    readTime: '3 min czytania',
    badge: '02 · Diagnostyka',
  },
  {
    slug: 'proktologia-przetoka-okoloodbytnicza-objawy-laser-gojenie-koszt',
    title: 'Przetoki okołoodbytnicze',
    description:
      'Rola USG przezrektalnego bez zbędnej zwłoki, doświadczenie lekarza i bezpieczeństwo zwieraczy, dlaczego przetoka nie goi się sama oraz opieka pozabiegowa.',
    readTime: '4 min czytania',
    badge: '03 · Przetoki',
  },
  {
    slug: 'proktologia-plastyka-okolicy-odbytu-faldy-laserowo',
    title: 'Plastyka okolicy odbytu (usuwanie fałdów okołoodbytniczych)',
    description:
      'Prekursorskie doświadczenie BM Clinic od 2017 roku: klinowe usunięcie fałdów laserem bez szwów, niewidoczna lokalizacja i 1–2 dni rekonwalescencji.',
    readTime: '3 min czytania',
    badge: '04 · Plastyka laserowa',
  },
  {
    slug: 'proktologia-kogo-karmisz-przy-obiedzie-bakterie-jelitowe',
    title: 'Mikrobiota jelitowa i maślan – jak żywić swój wewnętrzny zespół',
    description:
      'Jak żywić mikrobiotę jelitową i wspierać produkcję kwasu masłowego: bakterie glebowe, kiszone buraki na początek oraz rola jogurtu naturalnego.',
    readTime: '3 min czytania',
    badge: '05 · Mikrobiota',
  },
  {
    slug: 'proktologia-zaparcia-woda-ruch-wyproznienia',
    title: 'Zaparcia, woda i ruch – jak fizjologia pomaga jelitom',
    description:
      'Błędne koło bólu i napięcia mięśni dna miednicy przy zaparciach oraz jak przerwać ten mechanizm dzięki nawodnieniu i wsparciu farmakologicznemu.',
    readTime: '2 min czytania',
    badge: '06 · Fizjologia',
  },
];

const LASER_PROTOCOLS = [
  {
    code: 'LHP',
    name: 'Laserowe leczenie hemoroidów (LHP)',
    summary:
      'Energia lasera podawana jest od wewnątrz guzka krwawniczego bez wycinania błony śluzowej i bez naruszania zwieraczy. Minimalny ból pozabiegowy i powrót do domu tego samego dnia.',
    highlights: ['Oszczędzenie śluzówki i zwieraczy', 'Chirurgia 1 dnia bez hospitalizacji', 'Szybki powrót do codziennej aktywności'],
  },
  {
    code: 'FiLaC',
    name: 'Laserowe zamknięcie przetoki okołoodbytniczej (FiLaC)',
    summary:
      'Radialne włókno laserowe zamyka kanał przetoki od środka w sposób oszczędzający mięśnie zwieracze — kluczowe dla zachowania pełnej funkcji i uniknięcia rozległych ran.',
    highlights: ['Pełna ochrona mięśni zwieraczy', 'Precyzyjne zamknięcie kanału przetoki', 'Indywidualny plan kontroli gojenia'],
  },
  {
    code: 'SiLaC',
    name: 'Laserowe leczenie torbieli włosowej (SiLaC)',
    summary:
      'Oczyszczenie i laserowa ablacja zatoki pilonidalnej przez minimalne otwory w skórze — bez rozległego wycinania tkanek i wielotygodniowego gojenia otwartej rany.',
    highlights: ['Brak rozległej otwartej rany', 'Szybki powrót do siedzenia i pracy', 'Zabieg w warunkach ambulatoryjnych'],
  },
  {
    code: 'BOTOX / CELOWANE',
    name: 'Leczenie szczeliny odbytu (toksyna botulinowa i protokół zachowawczy)',
    summary:
      'Celowane zniesienie bolesnego skurczu mięśnia zwieracza wewnętrznego poprawia ukrwienie śluzówki i umożliwia spokojne, trwałe wygojenie przewlekłej szczeliny odbytu.',
    highlights: ['Szybkie przerwanie błędnego koła bólu', 'Bezpieczna procedura ambulatoryjna', 'Połączenie z aplikacją Bezpieczne gojenie'],
  },
];

export default function ProktologiaFullPage({ services }: { services: CatalogService[] }) {
  void services;
  return (
    <div data-category="proktologia" className="relative z-[2] min-h-screen bg-transparent text-[#e6f3f4]">
      <style>{`
        .silk-card-3d {
          background: linear-gradient(155deg, rgba(35, 92, 104, 0.44) 0%, rgba(17, 56, 66, 0.72) 52%, rgba(11, 40, 48, 0.88) 100%);
          border: 1px solid rgba(196, 232, 235, 0.28);
          box-shadow:
            inset 0 1.5px 0 rgba(230, 248, 250, 0.26),
            inset 0 -10px 24px rgba(4, 18, 22, 0.38),
            0 20px 44px -14px rgba(3, 14, 18, 0.68);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
        }
        .silk-btn-3d {
          background: linear-gradient(180deg, rgba(44, 108, 120, 0.56) 0%, rgba(21, 64, 74, 0.84) 55%, rgba(13, 46, 54, 0.94) 100%);
          border: 1px solid rgba(202, 236, 239, 0.36);
          color: #eaf6f7;
          box-shadow:
            inset 0 1.5px 0 rgba(238, 252, 253, 0.36),
            inset 0 -3px 8px rgba(4, 18, 22, 0.55),
            0 10px 22px -6px rgba(3, 14, 18, 0.72),
            0 2px 5px rgba(3, 14, 18, 0.5);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          transition: transform 0.16s ease, box-shadow 0.18s ease, border-color 0.18s ease, background 0.18s ease;
        }
        .silk-btn-3d:hover {
          transform: translateY(-1.5px);
          filter: brightness(1.06);
          border-color: rgba(224, 248, 250, 0.62);
          background: linear-gradient(155deg, rgba(56, 128, 142, 0.70) 0%, rgba(27, 78, 90, 0.92) 55%, rgba(16, 54, 64, 0.96) 100%);
          box-shadow:
            inset 0 1.5px 0 rgba(245, 253, 254, 0.52),
            inset 0 -3px 8px rgba(4, 18, 22, 0.48),
            0 16px 30px -6px rgba(3, 14, 18, 0.82),
            0 0 20px rgba(170, 228, 232, 0.22);
        }
        .silk-btn-3d:active {
          transform: translateY(1.5px) scale(0.985);
          filter: brightness(0.97);
          box-shadow:
            inset 0 2.5px 7px rgba(3, 14, 18, 0.56),
            inset 0 -1px 0 rgba(230, 248, 250, 0.20),
            0 4px 10px -3px rgba(3, 14, 18, 0.58);
        }
        .silk-btn-3d.is-active {
          background: linear-gradient(180deg, rgba(64, 144, 158, 0.78) 0%, rgba(30, 88, 100, 0.94) 55%, rgba(18, 60, 70, 0.98) 100%);
          border-color: rgba(225, 248, 250, 0.72);
          box-shadow:
            inset 0 2px 0 rgba(255, 255, 255, 0.48),
            inset 0 -3px 10px rgba(4, 18, 22, 0.5),
            0 12px 26px -6px rgba(3, 14, 18, 0.78),
            0 0 22px rgba(176, 235, 240, 0.24);
        }
      `}</style>
      {/* =====================================================================
          SEKCJA 1: POCZEKALNIA PROKTOLOGII + SAM PRZYCISK APLIKACJI BIOELEKTRYCZNEJ
         ===================================================================== */}
      <section className="relative min-h-[82vh] w-full overflow-hidden flex items-end">
        <AmbientVideoIntervalHero
          hevcSrc="/assets/proktologia-hero-hevc.mp4"
          h264Src="/assets/proktologia-hero-h264.mp4"
          posterSrc="/assets/proktologia-hero-poster.webp"
          alt="Poczekalnia Poradni Proktologicznej BM Clinic Warszawa o zachodzie słońca"
          restMs={15000}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(11,40,48,0.18) 0%, rgba(11,40,48,0.36) 52%, rgba(8,31,38,0.88) 88%, rgba(8,31,38,0) 100%)',
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 pt-28 pb-12 sm:pb-16 space-y-7">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#bce2e5]/35 bg-[#0e343e]/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#cbe9ec] backdrop-blur-md">
              BM CLINIC WARSZAWA · PORADNIA PROKTOLOGICZNA
            </div>
            <h1 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] text-white drop-shadow-md">
              Poradnia Proktologiczna.<br />
              <span className="text-[#bfe4e7]">Spokój i dyskrecja.</span>
            </h1>
          </div>

          <div>
            <a
              href="/bioelektryczna"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-teal-300 via-emerald-300 to-cyan-300 px-8 py-4 text-base sm:text-lg font-extrabold text-slate-950 shadow-[0_14px_38px_-6px_rgba(45,212,191,0.68)] transition hover:scale-[1.02] hover:brightness-105"
            >
              <Sparkles className="h-5 w-5" />
              Uruchom Aplikację Bioelektryczną
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SEKCJA 01: W CZYM MOGĘ DZIŚ POMÓC? (1:1 APLIKACJA Z LANDING PAGE PROKTOLOGII)
         ===================================================================== */}
      <ProktologiaSection1Symptoms />

      {/* =====================================================================
          SEKCJA 02: ZAKRES PORADNI PROKTOLOGICZNEJ (INTERAKTYWNE PRZYCISKI 3D)
         ===================================================================== */}
      <section id="zakres-poradni" className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-16">
        <ProktologiaScopeInteractive />
      </section>

      {/* =====================================================================
          SEKCJA 03: DOBRZE WIDOCZNE ARTYKUŁY PROKTOLOGICZNE
         ===================================================================== */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16 border-t border-[#bce2e5]/15" id="artykuly">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#b8dfe2]">
              <BookOpen className="h-4 w-4" />
              03 · Baza Wiedzy i Artykuły Proktologiczne
            </div>
            <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-4xl font-semibold text-white">
              Artykuły, które spokojnie wyjaśniają każdy temat
            </h2>
            <p className="text-sm sm:text-base text-[#bddde0]">
              Rzetelne przewodniki napisane prostym językiem — przygotowanie do wizyty, leczenie laserowe, gojenie i
              zdrowie jelit.
            </p>
          </div>
          <Link
            href="/blog/proktologia"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#bce2e5]/30 bg-white/8 px-5 py-2.5 text-xs font-semibold text-[#e2f3f4] backdrop-blur-md transition hover:bg-white/14"
          >
            Artykuły proktologiczne
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {PROKTOLOGIA_ARTICLES.map((art) => (
            <Link
              key={art.slug}
              href={`/blog/${art.slug}`}
              className="group rounded-3xl border border-[#bce2e5]/22 bg-gradient-to-br from-[#194c58]/60 via-[#113943]/75 to-[#0d2d35]/85 p-6 backdrop-blur-md shadow-[0_14px_34px_-12px_rgba(4,18,22,0.5),inset_0_1px_0_rgba(255,255,255,0.14)] flex flex-col justify-between gap-4 transition hover:border-[#cdecef]/45 hover:from-[#205d6b]/70"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                  <span className="rounded-full border border-[#bce2e5]/30 bg-white/8 px-3 py-0.5 text-[#d5eef0]">
                    {art.badge}
                  </span>
                  <span className="text-[#9ec9cd]">{art.readTime}</span>
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-white leading-snug group-hover:text-[#cdecef] transition">
                  {art.title}
                </h3>
                <p className="text-sm text-[#c3e0e3] leading-relaxed">{art.description}</p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#d5eef0] pt-2">
                Czytaj cały artykuł
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* =====================================================================
          SEKCJA 3: PROTOKOŁY I PROCEDURY LASEROWE
         ===================================================================== */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16 border-t border-[#bce2e5]/15 space-y-10" id="zabiegi">
        <div className="space-y-2 max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#b8dfe2]">
            <ShieldCheck className="h-4 w-4" />
            04 · Protokoły i Procedury Laserowe
          </div>
          <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-4xl font-semibold text-white">
            Proktologia laserowa — kluczowe protokoły leczenia
          </h2>
          <p className="text-sm sm:text-base text-[#bddde0]">
            Nowoczesne, małoinwazyjne procedury jednego dnia oszczędzające mięśnie zwieracze i skracające czas
            powrotu do codziennej aktywności.
          </p>
        </div>

        {/* 4 kluczowe protokoły */}
        <div className="grid gap-5 md:grid-cols-2">
          {LASER_PROTOCOLS.map((proto) => (
            <div
              key={proto.code}
              className="silk-card-3d rounded-3xl p-6 space-y-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-white/10 border border-[#bce2e5]/30 px-3.5 py-1 text-xs font-bold tracking-wider text-[#e2f3f4]">
                  PROTOKÓŁ · {proto.code}
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-white">{proto.name}</h3>
              <p className="text-sm text-[#cde6e8] leading-relaxed">{proto.summary}</p>
              <ul className="space-y-1.5 pt-1 text-xs sm:text-sm text-[#e8f5f6]">
                {proto.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#9fd8dc] shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================================
          SEKCJA 4B: DIAGNOSTYKA (ANOSKOPIA) I LECZENIE HEMOROIDÓW — PYTANIA PACJENTÓW
         ===================================================================== */}
      <section
        className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16 border-t border-[#bce2e5]/15 space-y-8"
        id="leczenie-hemoroidow"
      >
        <div className="space-y-2 max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#b8dfe2]">
            <ShieldCheck className="h-4 w-4" />
            04B · Diagnostyka i Leczenie Hemoroidów
          </div>
          <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-4xl font-semibold text-white">
            Anoskopia, gumkowanie i laserowe leczenie hemoroidów w Warszawie
          </h2>
          <p className="text-sm sm:text-base text-[#bddde0]">
            Krótki przewodnik przed pierwszą wizytą u lekarza od hemoroidów — od delikatnego badania po wybór
            najbezpieczniejszej metody ambulatoryjnej.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="silk-card-3d rounded-3xl p-6 space-y-3">
            <h3 className="text-lg font-semibold text-white">
              Anoskopia — szybka i delikatna diagnostyka bez lewatywy
            </h3>
            <p className="text-sm text-[#cde6e8] leading-relaxed">
              <strong className="text-white">Anoskopia</strong> to krótkie, kilkudziesięciosekundowe wziernikowanie
              końcowego odcinka odbytu wykonywane w żelu znieczulającym, w komfortowej pozycji bocznej. Pozwala
              precyzyjnie ocenić stopień hemoroidów, szczelinę odbytu lub stan zapalny śluzówki — bez lewatywy i bez
              hospitalizacji.
            </p>
            <Link
              href="/uslugi/proktologia/anoskopia"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#bfe4e7] hover:text-white transition"
            >
              Anoskopia — przebieg i cena badania
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="silk-card-3d rounded-3xl p-6 space-y-3">
            <h3 className="text-lg font-semibold text-white">
              Jak leczyć hemoroidy? Gumkowanie Barrona czy laser LHP
            </h3>
            <p className="text-sm text-[#cde6e8] leading-relaxed">
              Dobór terapii zależy od stopnia zaawansowania (I–IV). W łagodniejszych stadiach skuteczne jest
              zachowawcze leczenie lub{' '}
              <strong className="text-white">gumkowanie hemoroidów metodą Barrona</strong> (założenie opaski gumowej w
              trakcie krótkiej wizyty), a przy większych, nawracających guzkach — małoinwazyjne{' '}
              <strong className="text-white">laserowe leczenie hemoroidów (LHP)</strong> oszczędzające zwieracze.
            </p>
            <div className="flex flex-wrap gap-4 pt-1">
              <Link
                href="/uslugi/proktologia/leczenie-hemoroidow-ambulatoryjne"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#bfe4e7] hover:text-white transition"
              >
                Gumkowanie hemoroidów (Barron)
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/uslugi/proktologia/laserowe-leczenie-hemoroidow"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#bfe4e7] hover:text-white transition"
              >
                Laserowe leczenie LHP
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="silk-card-3d rounded-3xl p-6 space-y-3">
            <h3 className="text-lg font-semibold text-white">
              Hemoroidy zewnętrzne i nagły bolesny guzek (zakrzep brzeżny)
            </h3>
            <p className="text-sm text-[#cde6e8] leading-relaxed">
              Nagły, twardy i bolesny guzek na brzegu odbytu — określany przez pacjentów jako{' '}
              <strong className="text-white">hemoroidy zewnętrzne</strong> — bywa najczęściej zakrzepem brzeżnym. Wymaga
              innego postępowania niż hemoroidy wewnętrzne (nie zakłada się na niego opasek Barrona), a wczesna
              konsultacja pozwala szybko zmniejszyć ból.
            </p>
            <Link
              href="/blog/proktologia-hemoroidy-zewnetrzne-zakrzep-brzezny-leczenie"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#bfe4e7] hover:text-white transition"
            >
              Czytaj: Hemoroidy zewnętrzne a zakrzep brzeżny
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="silk-card-3d rounded-3xl p-6 space-y-3">
            <h3 className="text-lg font-semibold text-white">
              Jaki lekarz zajmuje się hemoroidami? Proktolog w Warszawie
            </h3>
            <p className="text-sm text-[#cde6e8] leading-relaxed">
              <strong className="text-white">Lekarz od hemoroidów</strong> to proktolog lub chirurg proktolog. W BM
              Clinic przy ul. Targowej 44 konsultacje i zabiegi prowadzi dr Jan Bujok — bez skierowania, z jasnym
              planem leczenia po pierwszej wizycie i opieką w aplikacji Bezpieczne gojenie.
            </p>
            <Link
              href="/rezerwacja/proktologia"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#bfe4e7] hover:text-white transition"
            >
              Umów konsultację proktologiczną online
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SEKCJA 5: LOKALIZACJA KLINIKI
         ===================================================================== */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16 border-t border-[#bce2e5]/15" id="lokalizacja">
        <div className="rounded-3xl border border-[#bce2e5]/25 bg-gradient-to-br from-[#194c58]/65 via-[#113943]/80 to-[#0c2c34]/90 p-7 sm:p-10 backdrop-blur-xl shadow-[0_18px_42px_-14px_rgba(4,18,22,0.5),inset_0_1px_0_rgba(255,255,255,0.15)] grid gap-8 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#b8dfe2]">
              <MapPin className="h-4 w-4" />
              05 · Lokalizacja i Dojazd
            </div>
            <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-4xl font-semibold text-white">
              BM Clinic · ul. Targowa 44, Warszawa
            </h2>
            <p className="text-sm sm:text-base text-[#cde6e8] leading-relaxed">
              Gabinet mieści się w samym sercu Pragi-Północ, zaledwie 2 minuty spacerem od stacji{' '}
              <strong className="text-white">Metro Dworzec Wileński (M2)</strong>, z wygodnym dojazdem z centrum
              Warszawy, tramwajami, autobusami oraz dostępnym parkowaniem w bezpośrednim sąsiedztwie.
            </p>
            <div className="grid gap-4 sm:grid-cols-2 pt-2">
              <div className="rounded-2xl border border-[#bce2e5]/25 bg-[#0b2830]/75 p-5 space-y-1.5">
                <div className="text-xs uppercase tracking-wider text-[#9ec9cd]">Adres gabinetu</div>
                <div className="text-lg sm:text-xl font-bold text-white leading-snug">
                  ul. Targowa 44<br />03-733 Warszawa
                </div>
                <div className="text-sm text-[#a8d1d4]">Wejście dyskretne · Parter / winda</div>
              </div>
              <div className="rounded-2xl border border-[#bce2e5]/25 bg-[#0b2830]/75 p-5 space-y-2">
                <div className="text-xs uppercase tracking-wider text-[#9ec9cd]">Rejestracja i kontakt</div>
                <a
                  href="tel:+48510432361"
                  className="flex items-center gap-2 text-xl sm:text-2xl font-extrabold tracking-wide text-white hover:text-[#bfe4e7] transition"
                >
                  <Phone className="h-5 w-5 shrink-0 text-[#9fd8dc]" />
                  <span>+48 510 432 361</span>
                </a>
                <a
                  href="mailto:kontakt@bmclinic.co"
                  className="flex items-center gap-2 text-sm sm:text-base font-medium text-[#cde6e8] hover:text-white transition"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#9fd8dc]" />
                  <span>kontakt@bmclinic.co</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="overflow-hidden rounded-2xl border border-[#bce2e5]/25 bg-[#09232b] h-[250px] sm:h-[280px]">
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
              className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#bce2e5]/30 bg-white/8 px-4 py-3 text-xs font-semibold text-[#e6f5f6] backdrop-blur-md transition hover:bg-white/14"
            >
              Otwórz trasę dojazdu w Google Maps
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SEKCJA 6: DRYFUJĄCE OPINIE PACJENTÓW (SPÓJNY ELEMENT NA CAŁEJ STRONIE)
         ===================================================================== */}
      <div className="border-t border-[#bce2e5]/15">
        <DriftingPatientReviews
          specialty="proktologia"
          accent="silk"
          title="Opinie pacjentów o dr Janie Bujoku"
          subtitle="Płynnie dryfujące opinie zweryfikowanych pacjentów — najedź kursorem, aby zatrzymać i przeczytać spokojnie."
        />
      </div>

      {/* =====================================================================
          SEKCJA KOŃCOWA: KAFLA „WYBIERZ TERMIN WIZYTY” + STANDARDOWY ZŁOTY PRZYCISK
         ===================================================================== */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 pt-6 pb-24">
        <div className="silk-card-3d rounded-3xl p-7 sm:p-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#b8dfe2]">
              <Calendar className="h-4 w-4" />
              Gabinet (Targowa 44) · Teleporada · ZnanyLekarz.pl
            </div>
            <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-semibold text-white">
              Wybierz termin wizyty
            </h2>
            <p className="text-sm sm:text-base text-[#cde6e8] leading-relaxed">
              Zdecyduj, jaka forma konsultacji będzie dla Ciebie najwygodniejsza: wizyta stacjonarna w gabinecie,
              teleporada (300 zł) lub rezerwacja przez ZnanyLekarz.pl.
            </p>
          </div>
          <Link
            href="/rezerwacja/proktologia"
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
