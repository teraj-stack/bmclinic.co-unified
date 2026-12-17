'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Sparkles,
} from 'lucide-react';
import AmbientVideoIntervalHero from '@/components/shared/AmbientVideoIntervalHero';
import SafetyClearanceShield from '@/components/shared/SafetyClearanceShield';
import {
  CHIRURGIA_PROCEDURES,
  type ChirurgiaProcedureItem,
} from '@/lib/chirurgiaProceduresData';
import {
  LandingSection2DoctorBujok,
  LandingSection3HowVisitLooks,
  LandingSection4ProfessionalSummary,
  LandingSection5Location,
  LandingSection6FloatingReviews,
  LandingSection7Pricing,
  LandingFooterContactBookPay,
} from '@/components/lp/LandingSharedSections';

const SURGERY_FAQS = [
  {
    q: 'Czy chirurgiczne usunięcie znamienia, kaszaka lub wrastającego paznokcia boli?',
    a: 'Sam zabieg jest bezbolesny dzięki znieczuleniu miejscowemu — odczuwalne bywa jedynie krótkie ukłucie na początku i delikatny dotyk. Po ustąpieniu znieczulenia przez pierwsze 24–48 godzin może pojawić się łagodna tkliwość rany, którą łatwo łagodzą standardowe leki przeciwbólowe dostępne bez recepty.',
  },
  {
    q: 'Kiedy po wycięciu zmiany można myć i moczyć zszytą ranę?',
    a: 'Świeżo zszytej rany nie należy długo moczyć (kąpiele w wannie, basen) aż do zdjęcia szwów. Krótki prysznic jest zazwyczaj możliwy po 24–48 godzinach przy zabezpieczeniu rany jałowym opatrunkiem wodoszczelnym i delikatnym osuszeniu oraz dezynfekcji po kąpieli.',
  },
  {
    q: 'Po ilu dniach zdejmuje się szwy i jak dbać o bliznę?',
    a: 'Szwy na twarzy i szyi zdejmuje się zwykle po 4–7 dniach, a na tułowiu i kończynach po 7–14 dniach. Po zagojeniu naskórka rekomendujemy żele lub plastry silikonowe oraz ochronę blizny filtrem SPF 50+ przez minimum 6 miesięcy.',
  },
  {
    q: 'Jak długo czeka się na wynik badania histopatologicznego?',
    a: 'Każde wycięte chirurgicznie znamię lub wymagająca weryfikacji zmiana skórna trafia do badania histopatologicznego. Na wynik czeka się zazwyczaj od 2 do 3 tygodni — po otrzymaniu opisu lekarz omawia go z pacjentem i przekazuje dalsze zalecenia.',
  },
];

function HeroGlassCrossGraphic() {
  return (
    <div className="relative mx-auto flex h-72 w-full max-w-[390px] items-center justify-center sm:h-80">
      <svg
        viewBox="0 0 380 340"
        className="h-full w-full drop-shadow-[0_26px_46px_rgba(130,138,178,0.20)]"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="chirCrossHaloLight" cx="54%" cy="50%" r="54%">
            <stop offset="0%" stopColor="#e9edf8" stopOpacity="0.82" />
            <stop offset="52%" stopColor="#f3f2f6" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#fafbfe" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="chirLobeBack" x1="12%" y1="8%" x2="88%" y2="92%">
            <stop offset="0%" stopColor="#eceff9" stopOpacity="0.82" />
            <stop offset="56%" stopColor="#f3f4fa" stopOpacity="0.68" />
            <stop offset="100%" stopColor="#f5f3f1" stopOpacity="0.42" />
          </linearGradient>
          <linearGradient id="chirCrossExtrude" x1="15%" y1="15%" x2="90%" y2="92%">
            <stop offset="0%" stopColor="#e4e7f4" stopOpacity="0.9" />
            <stop offset="52%" stopColor="#eeeff5" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#dcd7d3" stopOpacity="0.92" />
          </linearGradient>
          <linearGradient id="chirCrossFace" x1="14%" y1="10%" x2="86%" y2="90%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.97" />
            <stop offset="55%" stopColor="#f7f8fc" stopOpacity="0.94" />
            <stop offset="100%" stopColor="#faf9f8" stopOpacity="0.97" />
          </linearGradient>
          <linearGradient id="chirCrossRimLight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="58%" stopColor="#e3e5ef" />
            <stop offset="100%" stopColor="#d0c8c1" />
          </linearGradient>
          <radialGradient id="chirDropletLight" cx="32%" cy="28%" r="68%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.96" />
            <stop offset="58%" stopColor="#e5e8f5" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#e4ddd7" stopOpacity="0.72" />
          </radialGradient>
        </defs>

        <circle cx="196" cy="172" r="154" fill="url(#chirCrossHaloLight)" />

        {/* Soft organic frosted-pearl backdrop forms matching mockup */}
        <ellipse
          cx="166"
          cy="176"
          rx="114"
          ry="98"
          transform="rotate(-22 166 176)"
          fill="url(#chirLobeBack)"
        />
        <ellipse
          cx="236"
          cy="226"
          rx="74"
          ry="58"
          transform="rotate(18 236 226)"
          fill="url(#chirLobeBack)"
          opacity="0.72"
        />

        {/* 3D Warm Peach-Apricot Extruded Bevel of Cross */}
        <path
          d="M162 56 H228 A18 18 0 0 1 246 74 V122 H294 A18 18 0 0 1 312 140 V206 A18 18 0 0 1 294 224 H246 V272 A18 18 0 0 1 228 290 H162 A18 18 0 0 1 144 272 V224 H96 A18 18 0 0 1 78 206 V140 A18 18 0 0 1 96 122 H144 V74 A18 18 0 0 1 162 56 Z"
          transform="translate(11, 11)"
          fill="url(#chirCrossExtrude)"
        />

        {/* Main 3D Frosted Milky-Glass Medical Cross (+) */}
        <path
          d="M162 56 H228 A18 18 0 0 1 246 74 V122 H294 A18 18 0 0 1 312 140 V206 A18 18 0 0 1 294 224 H246 V272 A18 18 0 0 1 228 290 H162 A18 18 0 0 1 144 272 V224 H96 A18 18 0 0 1 78 206 V140 A18 18 0 0 1 96 122 H144 V74 A18 18 0 0 1 162 56 Z"
          fill="url(#chirCrossFace)"
          stroke="url(#chirCrossRimLight)"
          strokeWidth="2.6"
        />

        {/* Inner specular glass highlight */}
        <path
          d="M166 66 H224 A12 12 0 0 1 236 78 V132 H290 A12 12 0 0 1 302 144 V202 A12 12 0 0 1 290 214 H236 V268 A12 12 0 0 1 224 280 H166 A12 12 0 0 1 154 268 V214 H100 A12 12 0 0 1 88 202 V144 A12 12 0 0 1 100 132 H154 V78 A12 12 0 0 1 166 66 Z"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.92"
          strokeWidth="2"
        />

        {/* Floating translucent glass capsules/droplets */}
        <ellipse
          cx="104"
          cy="258"
          rx="26"
          ry="34"
          transform="rotate(-28 104 258)"
          fill="url(#chirDropletLight)"
          stroke="#ffffff"
          strokeOpacity="0.85"
          strokeWidth="1.6"
        />
        <circle
          cx="296"
          cy="82"
          r="15"
          fill="url(#chirDropletLight)"
          stroke="#ffffff"
          strokeOpacity="0.85"
          strokeWidth="1.3"
        />
      </svg>
    </div>
  );
}

function TileLineIcon({ kind }: { kind: ChirurgiaProcedureItem['graphicKind'] }) {
  return (
    <div className="mx-auto flex h-[86px] w-full items-center justify-center">
      <svg viewBox="0 0 140 84" className="h-[78px] w-[132px]" aria-hidden="true">
        <defs>
          <linearGradient id={`chirLineGrad-${kind}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a8968a" />
            <stop offset="100%" stopColor="#7c6b60" />
          </linearGradient>
        </defs>

        {kind === 'nail' && (
          <g
            fill="none"
            stroke={`url(#chirLineGrad-${kind})`}
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M46 74 V32 C46 14, 94 14, 94 32 V74" />
            <path
              d="M54 48 V30 C54 21, 86 21, 86 30 V48 C86 53, 54 53, 54 48 Z"
              fill="#eef0f7"
              fillOpacity="0.45"
            />
          </g>
        )}

        {kind === 'wound' && (
          <g
            fill="none"
            stroke={`url(#chirLineGrad-${kind})`}
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect
              x="30"
              y="26"
              width="80"
              height="30"
              rx="15"
              transform="rotate(-34 70 41)"
              fill="#eef0f7"
              fillOpacity="0.32"
            />
            <rect
              x="56"
              y="26"
              width="28"
              height="30"
              rx="4"
              transform="rotate(-34 70 41)"
              fill="#eef0f7"
              fillOpacity="0.55"
            />
            <circle cx="67" cy="39" r="1.4" fill="#7c6b60" stroke="none" />
            <circle cx="73" cy="36" r="1.4" fill="#7c6b60" stroke="none" />
            <circle cx="69" cy="45" r="1.4" fill="#7c6b60" stroke="none" />
            <circle cx="75" cy="42" r="1.4" fill="#7c6b60" stroke="none" />
          </g>
        )}

        {kind === 'lesion' && (
          <g
            fill="none"
            stroke={`url(#chirLineGrad-${kind})`}
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M24 50 H48 C54 28, 86 28, 92 50 H116" />
            <path d="M50 50 C56 31, 84 31, 90 50" fill="#eef0f7" fillOpacity="0.45" stroke="none" />
            <path d="M32 61 Q52 57 70 61 T108 61" strokeOpacity="0.7" />
          </g>
        )}

        {kind === 'minor' && (
          <g
            fill="none"
            stroke={`url(#chirLineGrad-${kind})`}
            strokeWidth="2.4"
            strokeLinecap="round"
          >
            <path d="M30 58 C54 44, 86 38, 110 24" />
            <line x1="45" y1="41" x2="53" y2="57" />
            <line x1="62" y1="33" x2="70" y2="49" />
            <line x1="79" y1="26" x2="87" y2="42" />
            <line x1="95" y1="19" x2="103" y2="35" />
          </g>
        )}

        {kind === 'abscess' && (
          <g
            fill="none"
            stroke={`url(#chirLineGrad-${kind})`}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path
              d="M70 14 C70 14, 93 42, 93 56 A23 23 0 1 1 47 56 C47 42, 70 14, 70 14 Z"
              fill="#eef0f7"
              fillOpacity="0.38"
            />
            <path d="M59 56 A12 12 0 0 0 70 67" strokeOpacity="0.75" strokeWidth="2" />
          </g>
        )}

        {kind === 'care' && (
          <g
            fill="none"
            stroke={`url(#chirLineGrad-${kind})`}
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path
              d="M46 14 H82 L94 26 V68 A6 6 0 0 1 88 74 H46 A6 6 0 0 1 40 68 V20 A6 6 0 0 1 46 14 Z"
              fill="#eef0f7"
              fillOpacity="0.3"
            />
            <path d="M82 14 V26 H94" />
            <line x1="52" y1="38" x2="82" y2="38" />
            <line x1="52" y1="49" x2="78" y2="49" />
            <line x1="52" y1="60" x2="70" y2="60" />
          </g>
        )}
      </svg>
    </div>
  );
}

function AmbulatoryComfortRoomIllustration() {
  return (
    <svg
      viewBox="0 0 420 220"
      className="h-full w-full object-cover"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ambRoomWall" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f7f8fc" stopOpacity="0" />
          <stop offset="35%" stopColor="#f3f5fb" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#e8ebf7" stopOpacity="0.98" />
        </linearGradient>
        <linearGradient id="ambChairTop" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#e5eaf6" />
        </linearGradient>
        <linearGradient id="ambChairSide" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#d8dff0" />
          <stop offset="100%" stopColor="#c5cee5" />
        </linearGradient>
        <radialGradient id="ambWarmSun" cx="62%" cy="22%" r="55%">
          <stop offset="0%" stopColor="#f4f2f0" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#f4f2f0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="420" height="220" fill="url(#ambRoomWall)" />
      <circle cx="270" cy="48" r="120" fill="url(#ambWarmSun)" />
      {/* Subtle window & cabinet */}
      <rect x="208" y="18" width="118" height="92" rx="8" fill="#ffffff" fillOpacity="0.65" />
      <line x1="267" y1="18" x2="267" y2="110" stroke="#e4e7f2" strokeWidth="2" />
      <rect x="344" y="112" width="62" height="72" rx="8" fill="#ffffff" fillOpacity="0.8" stroke="#e2e6f3" />
      {/* Modern reclining procedure chair */}
      <ellipse cx="258" cy="194" rx="92" ry="12" fill="#cfd6ea" fillOpacity="0.55" />
      <rect x="234" y="152" width="46" height="36" rx="6" fill="url(#ambChairSide)" />
      <path
        d="M286 64 L322 68 L296 138 L150 156 L142 140 L268 124 Z"
        fill="url(#ambChairSide)"
      />
      <path
        d="M280 56 L316 60 L290 130 L144 148 L140 134 L264 118 Z"
        fill="url(#ambChairTop)"
        stroke="#ffffff"
        strokeWidth="1.5"
      />
      <rect x="282" y="42" width="32" height="14" rx="6" transform="rotate(6 282 42)" fill="#ffffff" />
    </svg>
  );
}

export default function ChirurgiaOgolnaLandingClient({ embedded = false }: { embedded?: boolean } = {}) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-transparent min-h-screen text-[#161538]">
      {/* POCZEKALNIA CHIRURGII OGÓLNEJ — niskozasobowa animacja wideo z 15-sekundową przerwą na statyczną grafikę */}
      <section className="relative min-h-[78vh] w-full overflow-hidden flex items-end">
        <AmbientVideoIntervalHero
          hevcSrc="/assets/chirurgia-hero-hevc.mp4"
          h264Src="/assets/chirurgia-hero-h264.mp4"
          posterSrc="/assets/chirurgia-hero-poster.webp"
          alt="Poczekalnia Poradni Chirurgii Ogólnej BM Clinic Warszawa z widokiem na panoramę miasta"
          restMs={15000}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(16,20,30,0.16) 0%, rgba(18,22,34,0.34) 54%, rgba(18,22,34,0.84) 90%, rgba(18,22,34,0.92) 100%)',
          }}
        />
        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 pt-28 pb-12 sm:pb-16 space-y-6">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#e8dccb]/45 bg-[#141923]/65 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#f3e6d3] backdrop-blur-md">
              BM CLINIC WARSZAWA · PORADNIA CHIRURGII OGÓLNEJ
            </div>
            <h2 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] text-white drop-shadow-[0_4px_18px_rgba(10,12,20,0.65)]">
              Poradnia Chirurgii Ogólnej.<br />
              <span className="text-[#ead9c0]">Spokój i precyzja jednego dnia.</span>
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href="#zabiegi-chirurgiczne"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#f3dfc2] via-[#e7c667] to-[#d6b370] px-7 py-3.5 text-sm sm:text-base font-extrabold text-[#14110b] shadow-[0_12px_32px_-6px_rgba(231,198,103,0.55)] transition hover:brightness-105"
            >
              <span>Zobacz zabiegi chirurgii</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            {embedded && (
              <a
                href="/bioelektryczna"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/35 bg-[#121926]/70 px-6 py-3.5 text-sm sm:text-base font-semibold text-white backdrop-blur-md transition hover:bg-[#1a2334]/85"
              >
                <Sparkles className="h-4 w-4 text-[#e7c667]" />
                <span>Aplikacja Bioelektryczna</span>
                <ExternalLink className="h-4 w-4 opacity-80" />
              </a>
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 pt-8 pb-6 sm:px-6 space-y-10">
        {/* 1. SEKCJA PIERWSZA — otwarte, jasne Hero + 6 białych kafli + baner ambulatoryjny 1:1 z makietą */}
        <section className="pt-2 sm:pt-4">
          <div className="grid gap-6 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.2em] text-[#52567a]">
                CHIRURGIA OGÓLNA · W CZYM MOGĘ DZIŚ POMÓC?
              </p>

              <h1 className="font-[family-name:var(--font-fraunces)] text-4xl sm:text-6xl font-semibold leading-[1.06] tracking-[-0.02em] text-[#161538]">
                Drobne zabiegi,
                <br />
                realna ulga
              </h1>

              <p className="max-w-lg text-base sm:text-xl leading-relaxed text-[#2c2d4c]">
                Małoinwazyjne leczenie dolegliwości, które utrudniają codzienne funkcjonowanie.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href="#zabiegi-chirurgiczne"
                  className="inline-flex min-h-[54px] items-center gap-3 rounded-full border border-[#d8dce9] bg-gradient-to-r from-[#ffffff] via-[#f8f9fd] to-[#f2ece7] px-8 py-3.5 text-base font-semibold text-[#161538] shadow-[0_14px_30px_-8px_rgba(24,22,58,0.11)] transition hover:brightness-[1.03]"
                >
                  <span>Zobacz zabiegi</span>
                  <ArrowRight className="h-4 w-4 text-[#746359]" />
                </a>
                <a
                  href="#artykuly-chirurgia"
                  className="inline-flex min-h-[54px] items-center gap-2.5 rounded-full border border-[#cfd5e6] bg-white/90 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#161538] shadow-sm transition hover:border-[#9fa7c5] hover:bg-white"
                >
                  <span>Artykuły i opisy (6)</span>
                  <ArrowRight className="h-4 w-4 text-[#52567a]" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeroGlassCrossGraphic />
            </div>
          </div>
        </section>

        {/* SIATKA 6 JASNYCH KAFLI — KAŻDY PROWADZI DO WYSTANDARYZOWANEJ PODSTRONY /chirurgia/[slug] */}
        <section id="zabiegi-chirurgiczne" className="space-y-6">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CHIRURGIA_PROCEDURES.map((tile) => (
              <Link
                key={tile.slug}
                href={`/chirurgia/${tile.slug}`}
                className="group rounded-[28px] border border-white bg-white/95 backdrop-blur-md p-6 text-left flex flex-col justify-between gap-4 min-h-[258px] shadow-[0_14px_38px_-12px_rgba(24,22,58,0.08)] transition hover:-translate-y-1 hover:border-[#c5cade] cursor-pointer"
              >
                <TileLineIcon kind={tile.graphicKind} />

                <div className="space-y-2">
                  <h2 className="text-xl sm:text-[22px] font-bold leading-snug text-[#161538]">
                    {tile.title}
                  </h2>
                  <div className="flex items-end justify-between gap-3">
                    <p className="text-sm leading-relaxed text-[#464866]">
                      {tile.subtitle}
                    </p>
                    <ArrowRight className="h-5 w-5 shrink-0 text-[#161538] transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>

      {/* 1B. ARTYKUŁY I PEŁNE OPISY — CHIRURGIA OGÓLNA (bezpośrednio pod kaflami zabiegowymi) */}
      <section id="artykuly-chirurgia" className="mx-auto max-w-6xl px-4 py-10 sm:py-12 sm:px-6 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#52567a]">
              STREFA PACJENTA · ARTYKUŁY CHIRURGICZNE
            </p>
            <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-4xl font-semibold text-[#161538]">
              Wiedza przed i po zabiegu chirurgicznym
            </h2>
            <p className="text-sm sm:text-base text-[#464866]">
              Prosto i konkretnie o wrastającym paznokciu, dermatoskopii znamion, kaszakach, ropniach oraz leczeniu ran ostrych, przewlekłych i oparzeniowych.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/strefa-pacjenta?strefa=chirurgia"
              className="inline-flex items-center gap-2 rounded-full border border-[#d4d9e8] bg-white px-5 py-2.5 text-xs font-semibold text-[#161538] shadow-sm transition hover:border-[#9fa7c5]"
            >
              <span>Strefa Pacjenta · Chirurgia</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/blog/chirurgia-ogolna"
              className="inline-flex items-center gap-2 rounded-full bg-[#161538] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#232252]"
            >
              <span>Wszystkie artykuły</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              badge: '01 · Wrastający paznokieć',
              title: 'Wrastający paznokieć – laserowa ablacja macierzy zamiast bólu',
              desc: 'Bezbolesne znieczulenie przewodowe palca i precyzyjne opracowanie fragmentu macierzy bez zrywania całej płytki.',
              href: '/blog/chirurgia-wrastajacy-paznokiec-laserowa-ablacja-macierzy',
            },
            {
              badge: '02 · Znamiona i dermatoskopia',
              title: 'Znamiona i zmiany skórne – bezpieczeństwo, dermatoskopia i usunięcie w jednej wizycie',
              desc: 'Ocena dermatoskopowa, kwalifikacja i usunięcie zmian laserem lub chirurgicznie z histopatologią za jednym razem.',
              href: '/blog/chirurgia-znamiona-i-zmiany-skorne-dermatoskopia-i-usuniecie',
            },
            {
              badge: '03 · Kaszak i tłuszczak',
              title: 'Kaszak i tłuszczak – guzek pod skórą: kiedy usunąć i dlaczego ważna jest torebka',
              desc: 'Dlaczego nie wolno wyciskać kaszaka i jak wyłuszczenie z całą torebką daje trwały efekt i subtelną bliznę.',
              href: '/blog/chirurgia-kaszak-i-tluszczak-guzek-pod-skora-usuwanie',
            },
            {
              badge: '04 · Pilna pomoc',
              title: 'Ropień, zastrzał i zakażony kaszak – pilna pomoc przynosząca ulgę',
              desc: 'Bezbolesne nacięcie i ewakuacja treści ropnej przynoszące natychmiastową ulgę w pulsującym bólu.',
              href: '/blog/chirurgia-ropien-zastrzal-zakazony-kaszak-pilna-pomoc',
            },
            {
              badge: '05 · Ambulatorium Ran',
              title: 'Leczenie ran ostrych i trudno gojących się – dlaczego potrzebujesz chirurga',
              desc: 'Chirurgiczne oczyszczenie, dobór aktywnych opatrunków oraz bieżąca opieka zespołu w aplikacji Bezpieczne gojenie.',
              href: '/blog/chirurgia-leczenie-ran-ostrych-i-trudno-gojacych-sie',
            },
            {
              badge: '06 · Oparzenia',
              title: 'Leczenie rany oparzeniowej – prewencja blizn i przykurczów',
              desc: 'Wsparcie prawidłowego naskórkowania oraz wczesna terapia laserowa ograniczająca blizny przerostowe i przykurcze.',
              href: '/blog/chirurgia-leczenie-rany-oparzeniowej-prewencja-blizn-i-przykurczow',
            },
          ].map((art) => (
            <Link
              key={art.href}
              href={art.href}
              className="group rounded-[24px] border border-white bg-white/95 p-6 shadow-[0_14px_34px_-12px_rgba(24,22,58,0.08)] flex flex-col justify-between gap-4 transition hover:-translate-y-1 hover:border-[#c5cade]"
            >
              <div className="space-y-2.5">
                <span className="inline-block rounded-full bg-[#eef1f8] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#4e5275]">
                  {art.badge}
                </span>
                <h3 className="font-[family-name:var(--font-fraunces)] text-lg font-semibold leading-snug text-[#161538] group-hover:text-[#35396e] transition">
                  {art.title}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-[#464866]">
                  {art.desc}
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#161538]">
                <span>Przeczytaj artykuł</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 2. PRZYWITANIE GOSPODARZA — DR JAN BUJOK */}
      <LandingSection2DoctorBujok variant="chirurgia" nextSectionAnchor="#jak-wyglada-wizyta" />

      {/* 3. JAK WYGLĄDA WIZYTA I ZABIEG 1-DNIA (+ baner „Zabiegi ambulatoryjne w komfortowych warunkach” w dolnej części sekcji 3) */}
      <LandingSection3HowVisitLooks
        variant="chirurgia"
        bottomSlot={
          <div className="relative overflow-hidden rounded-[30px] border border-white bg-gradient-to-r from-[#ffffff] via-[#fafbfe] to-[#f1f3fa] shadow-[0_18px_44px_-12px_rgba(24,22,58,0.08)]">
            <div className="grid items-center lg:grid-cols-12">
              <div className="space-y-4 p-6 sm:p-9 lg:col-span-7">
                <h3 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-semibold leading-snug text-[#161538]">
                  Zabiegi ambulatoryjne
                  <br />
                  w komfortowych warunkach
                </h3>
                <ul className="space-y-2.5 text-sm sm:text-base font-medium text-[#1e1f42]">
                  {[
                    'Bez hospitalizacji',
                    'Nowoczesne techniki',
                    'Szybki powrót do codzienności',
                  ].map((point) => (
                    <li key={point} className="flex items-center gap-3">
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#eef1f8] text-[#4e5275]">
                        <Check className="h-3.5 w-3.5 stroke-[2.6]" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative h-52 lg:col-span-5 lg:h-60">
                <AmbulatoryComfortRoomIllustration />
                <a
                  href="#czym-sie-zajmujemy"
                  aria-label="Przejdź do sekcji Czym się zajmujemy"
                  className="absolute right-5 bottom-5 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#161538] shadow-[0_10px_24px_rgba(22,21,56,0.14)] transition hover:scale-105"
                >
                  <ArrowRight className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        }
      />

      {/* 4. CZYM SIĘ ZAJMUJEMY */}
      <LandingSection4ProfessionalSummary
        variant="chirurgia"
        hideFullPageLink
        extraChildren={
          <div className="space-y-5 pt-4">
            <SafetyClearanceShield specialty="chirurgia-ogolna" compact />
            <div className="grid gap-3.5 md:grid-cols-2">
              {SURGERY_FAQS.slice(0, 4).map((item, idx) => {
                const open = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className={`rounded-2xl border transition ${
                      open
                        ? 'border-[#bfc6dc] bg-[#fafbfe]'
                        : 'border-[#e5e8f2] bg-white hover:border-[#bfc6dc]/70'
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setOpenFaq(open ? null : idx)}
                      className="flex min-h-[62px] w-full items-center justify-between gap-3 p-4 sm:p-5 text-left cursor-pointer"
                    >
                      <span className="text-base font-semibold text-[#161538] leading-snug">
                        {item.q}
                      </span>
                      {open ? (
                        <ChevronUp className="h-5 w-5 shrink-0 text-[#7a685c]" />
                      ) : (
                        <ChevronDown className="h-5 w-5 shrink-0 text-[#7a685c]" />
                      )}
                    </button>
                    {open && (
                      <div className="border-t border-[#e8eaf3] px-5 py-4 text-sm leading-relaxed text-[#343654]">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        }
      />

      {/* 5. JAK NAS ZNALEŹĆ (ul. Targowa 44, Warszawa) */}
      <LandingSection5Location variant="chirurgia" />

      {/* 6. PRZEJRZYSTE CENY LECZENIA */}
      <LandingSection7Pricing variant="chirurgia" />

      {/* 7. DRYFUJĄCE OPINIE PACJENTÓW (PRZEDOSTATNIA SEKCJA) */}
      <LandingSection6FloatingReviews variant="chirurgia" />

      {/* STOPKA — FORMULARZ KONTAKTOWY, ZAPIS ONLINE I ZAPŁATA ONLINE */}
      <LandingFooterContactBookPay
        variant="chirurgia"
        defaultServiceId="srv-konsultacja-chirurgiczna"
        defaultServiceName="Konsultacja chirurgiczna"
        defaultPriceGrosze={40000}
        prefilledTopic="Chirurgia 1-Dnia · Konsultacja chirurgiczna"
      />
    </div>
  );
}
