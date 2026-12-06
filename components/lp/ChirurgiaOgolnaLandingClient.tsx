'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  ChevronDown,
  ChevronUp,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import BujokMonogramLogo from '@/components/brand/BujokMonogramLogo';
import SafetyClearanceShield from '@/components/shared/SafetyClearanceShield';
import CampaignConversionModule from '@/components/lp/CampaignConversionModule';

interface SurgeryTile {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  graphicKind: 'nail' | 'wound' | 'lesion' | 'minor' | 'abscess' | 'care';
  clinicalDetail: string;
  anesthesiaAndTime: string;
  aftercareNote: string;
  externalHref?: string;
}

const SURGERY_TILES: SurgeryTile[] = [
  {
    id: 'wrastajacy-paznokiec',
    code: '01 · Podochirurgia',
    title: 'Wrastający paznokieć',
    subtitle: 'Skuteczne i komfortowe leczenie',
    graphicKind: 'nail',
    clinicalDetail:
      'Plastyka wału okołopaznokciowego lub klinowe opracowanie brzegu płytki usuwające przyczynę przewlekłego stanu zapalnego i bólu przy chodzeniu.',
    anesthesiaAndTime: 'Znieczulenie przewodowe palca · czas trwania ok. 20–30 minut.',
    aftercareNote: 'Jałowy opatrunek, odciążenie obuwia przez pierwsze dni i kontrola gojenia.',
  },
  {
    id: 'leczenie-ran',
    code: '02 · Ambulatorium Ran',
    title: 'Leczenie ran',
    subtitle: 'Oczyszczanie, zaopatrzenie i kontrola gojenia',
    graphicKind: 'wound',
    clinicalDetail:
      'Chirurgiczne opracowanie ran ostrych i trudno gojących się, dobór nowoczesnych opatrunków aktywnych oraz prowadzenie aż do pełnego wygojenia naskórka.',
    anesthesiaAndTime: 'Żel / znieczulenie miejscowe · indywidualny plan wizyt opatrunkowych.',
    aftercareNote: 'Czytelna instrukcja domowej zmiany opatrunków i bezpośredni kontakt w razie pytań.',
  },
  {
    id: 'zmiany-skorne',
    code: '03 · Dermatochirurgia',
    title: 'Zmiany skórne (znamię, kaszak)',
    subtitle: 'Bezpieczne usunięcie w warunkach ambulatoryjnych',
    graphicKind: 'lesion',
    clinicalDetail:
      'Wycięcie znamion barwnikowych, włókniaków, kaszaków (wraz z torebką, aby zapobiec nawrotom) i tłuszczaków z założeniem delikatnego szwu kosmetycznego.',
    anesthesiaAndTime: 'Znieczulenie miejscowe nasiękowe · zabieg trwa ok. 15–30 minut.',
    aftercareNote: 'Każda wycięta zmiana skórna trafia rutynowo do badania histopatologicznego (wynik w 2–3 tyg.).',
  },
  {
    id: 'drobne-zabiegi',
    code: '04 · Chirurgia 1-Dnia',
    title: 'Drobne zabiegi chirurgiczne',
    subtitle: 'Szybko, bez hospitalizacji',
    graphicKind: 'minor',
    clinicalDetail:
      'Usuwanie ciał obcych, korekta nieestetycznych blizn, szycie świeżych skaleczeń oraz wycinanie zmian tkanki podskórnej bez konieczności pobytu w szpitalu.',
    anesthesiaAndTime: 'Tryb ambulatoryjny 1-dnia · powrót do domu bezpośrednio po zabiegu.',
    aftercareNote: 'Zdjęcie szwów po 5–14 dniach w zależności od okolicy anatomicznej.',
  },
  {
    id: 'ropnie-stany-zapalne',
    code: '05 · Interwencja Pilna',
    title: 'Ropnie i stany zapalne',
    subtitle: 'Leczenie i drenaż',
    graphicKind: 'abscess',
    clinicalDetail:
      'Szybkie nacięcie, ewakuacja treści zapalnej i płukanie jamy ropnia, zastrzału lub zakażonego kaszaka — przynoszące natychmiastową ulgę w pulsującym bólu.',
    anesthesiaAndTime: 'Znieczulenie miejscowe · pilna pomoc ambulatoryjna bez zbędnego oczekiwania.',
    aftercareNote: 'Kontrola sączka/opatrunku oraz w razie wskazań celowana farmakoterapia.',
  },
  {
    id: 'kontrola-i-opieka',
    code: '06 · Spokojne Gojenie 🩹',
    title: 'Kontrola i opieka po zabiegu',
    subtitle: 'Spokojny powrót do aktywności · Aplikacja Milenki ↗',
    graphicKind: 'care',
    clinicalDetail:
      'Zmiana opatrunków, zdjęcie szwów, ocena blizny oraz codzienne wsparcie w aplikacji Pani Milenki z wykresem gojenia i przypomnieniami pielęgnacyjnymi.',
    anesthesiaAndTime: 'Kontrola lekarska + Aplikacja Spokojne Gojenie (Chirurgia Ogólna).',
    aftercareNote: 'Możliwość bezpiecznego przesłania zdjęcia gojącej się rany do oceny zespołu.',
    externalHref: '/prowadzenie-gojenia?dzial=chirurgia-ogolna',
  },
];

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
    a: 'Każde wycięte chirurgicznie znamię lub niepokojąca zmiana skórna trafia do badania histopatologicznego. Na wynik czeka się zazwyczaj od 2 do 3 tygodni — po otrzymaniu opisu lekarz omawia go z pacjentem i przekazuje dalsze zalecenia.',
  },
  {
    q: 'Kiedy zmiana skórna wymaga pilnej oceny (zasada ABCDE)?',
    a: 'Pilnej oceny wymagają znamiona wykazujące asymetrię (A), nierówne brzegi (B), niejednolity kolor (C), średnicę powyżej 6 mm (D) lub szybką zmianę wyglądu, swędzenie bądź krwawienie (E).',
  },
  {
    q: 'Czy po drobnym zabiegu chirurgicznym można tego samego dnia wrócić do domu?',
    a: 'Tak — wszystkie zabiegi wykonujemy w trybie chirurgii jednego dnia w znieczuleniu miejscowym. Bezpośrednio po założeniu opatrunku i przekazaniu zaleceń pacjent wraca do domu.',
  },
];

function HeroGlassCrossGraphic() {
  return (
    <div className="relative mx-auto flex h-64 w-full max-w-[360px] items-center justify-center sm:h-72">
      <svg viewBox="0 0 360 320" className="h-full w-full drop-shadow-[0_24px_48px_rgba(241,168,132,0.28)]" aria-hidden="true">
        <defs>
          <radialGradient id="chirCrossHalo" cx="52%" cy="48%" r="52%">
            <stop offset="0%" stopColor="#fbd3bd" stopOpacity="0.48" />
            <stop offset="48%" stopColor="#c97d5d" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#05080e" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="chirCrossBody" x1="15%" y1="10%" x2="85%" y2="90%">
            <stop offset="0%" stopColor="#fff9f5" stopOpacity="0.96" />
            <stop offset="45%" stopColor="#f8dfd1" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#e8a788" stopOpacity="0.84" />
          </linearGradient>
          <linearGradient id="chirCrossRim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#f5baa0" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#c86d49" stopOpacity="0.85" />
          </linearGradient>
          <radialGradient id="chirSphere" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="52%" stopColor="#ebd8f5" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#e59c7b" stopOpacity="0.55" />
          </radialGradient>
        </defs>

        <circle cx="185" cy="158" r="142" fill="url(#chirCrossHalo)" />

        {/* Soft translucent backdrop lobe */}
        <ellipse
          cx="166"
          cy="168"
          rx="102"
          ry="92"
          transform="rotate(-18 166 168)"
          fill="url(#chirSphere)"
          opacity="0.34"
        />

        {/* 3D Extruded Warm Rim Shadow of Cross */}
        <path
          d="M156 54 H222 A18 18 0 0 1 240 72 V120 H288 A18 18 0 0 1 306 138 V204 A18 18 0 0 1 288 222 H240 V270 A18 18 0 0 1 222 288 H156 A18 18 0 0 1 138 270 V222 H90 A18 18 0 0 1 72 204 V138 A18 18 0 0 1 90 120 H138 V72 A18 18 0 0 1 156 54 Z"
          transform="translate(8, 8)"
          fill="#d98763"
          opacity="0.45"
        />

        {/* Main 3D Frosted Glass Medical Cross (+) */}
        <path
          d="M156 54 H222 A18 18 0 0 1 240 72 V120 H288 A18 18 0 0 1 306 138 V204 A18 18 0 0 1 288 222 H240 V270 A18 18 0 0 1 222 288 H156 A18 18 0 0 1 138 270 V222 H90 A18 18 0 0 1 72 204 V138 A18 18 0 0 1 90 120 H138 V72 A18 18 0 0 1 156 54 Z"
          fill="url(#chirCrossBody)"
          stroke="url(#chirCrossRim)"
          strokeWidth="3"
        />

        {/* Inner specular bevel */}
        <path
          d="M160 64 H218 A12 12 0 0 1 230 76 V130 H284 A12 12 0 0 1 296 142 V200 A12 12 0 0 1 284 212 H230 V266 A12 12 0 0 1 218 278 H160 A12 12 0 0 1 148 266 V212 H94 A12 12 0 0 1 82 200 V142 A12 12 0 0 1 94 130 H148 V76 A12 12 0 0 1 160 64 Z"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.78"
          strokeWidth="1.8"
        />

        {/* Floating 3D glass droplets */}
        <circle cx="96" cy="248" r="24" fill="url(#chirSphere)" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1.5" />
        <circle cx="282" cy="78" r="14" fill="url(#chirSphere)" stroke="#ffffff" strokeOpacity="0.75" strokeWidth="1.2" />
      </svg>
    </div>
  );
}

function TileIllustration({ kind }: { kind: SurgeryTile['graphicKind'] }) {
  return (
    <div className="relative h-[156px] w-full overflow-hidden rounded-2xl border border-[#f0b495]/35 bg-gradient-to-br from-[#1b1418] via-[#110e14] to-[#07090f] shadow-inner">
      <svg viewBox="0 0 360 160" className="h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id={`chirTileGlow-${kind}`} cx="50%" cy="48%" r="56%">
            <stop offset="0%" stopColor="#f3b696" stopOpacity="0.36" />
            <stop offset="55%" stopColor="#b86443" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#07090f" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`chirStroke-${kind}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fff3ec" />
            <stop offset="50%" stopColor="#f3b696" />
            <stop offset="100%" stopColor="#d9825b" />
          </linearGradient>
        </defs>
        <circle cx="180" cy="80" r="78" fill={`url(#chirTileGlow-${kind})`} />

        {kind === 'nail' && (
          <g fill="none" stroke={`url(#chirStroke-${kind})`} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M138 134 V72 C138 46, 222 46, 222 72 V134" />
            <path d="M150 96 V68 C150 54, 210 54, 210 68 V96 C210 104, 150 104, 150 96 Z" fill="#f3b696" fillOpacity="0.14" />
            <path d="M214 62 C226 68, 228 84, 214 92" stroke="#ffd8c4" strokeWidth="3.2" />
          </g>
        )}

        {kind === 'wound' && (
          <g fill="none" stroke={`url(#chirStroke-${kind})`} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <rect
              x="114"
              y="60"
              width="132"
              height="42"
              rx="21"
              transform="rotate(-26 180 81)"
              fill="#f3b696"
              fillOpacity="0.14"
            />
            <rect
              x="156"
              y="60"
              width="48"
              height="42"
              rx="8"
              transform="rotate(-26 180 81)"
              fill="#fff3ec"
              fillOpacity="0.18"
            />
            <circle cx="174" cy="78" r="2" fill="#fff3ec" stroke="none" />
            <circle cx="186" cy="73" r="2" fill="#fff3ec" stroke="none" />
            <circle cx="178" cy="88" r="2" fill="#fff3ec" stroke="none" />
            <circle cx="190" cy="83" r="2" fill="#fff3ec" stroke="none" />
          </g>
        )}

        {kind === 'lesion' && (
          <g fill="none" stroke={`url(#chirStroke-${kind})`} strokeWidth="2.6" strokeLinecap="round">
            <path d="M98 102 Q180 96 262 102" />
            <path d="M138 100 C146 64, 214 64, 222 100" fill="#f3b696" fillOpacity="0.18" />
            <path d="M112 116 C148 124, 212 124, 248 116" strokeOpacity="0.55" strokeDasharray="5 5" />
            <circle cx="180" cy="44" r="14" strokeOpacity="0.75" strokeWidth="2" />
            <line x1="190" y1="54" x2="204" y2="68" strokeWidth="2.4" />
          </g>
        )}

        {kind === 'minor' && (
          <g fill="none" stroke={`url(#chirStroke-${kind})`} strokeWidth="2.8" strokeLinecap="round">
            <path d="M106 102 C148 76, 212 76, 254 58" />
            <line x1="132" y1="78" x2="144" y2="104" />
            <line x1="162" y1="70" x2="174" y2="96" />
            <line x1="192" y1="64" x2="204" y2="90" />
            <line x1="222" y1="56" x2="234" y2="82" />
          </g>
        )}

        {kind === 'abscess' && (
          <g fill="none" stroke={`url(#chirStroke-${kind})`} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
            <path
              d="M180 38 C180 38, 216 78, 216 102 A36 36 0 1 1 144 102 C144 78, 180 38, 180 38 Z"
              fill="#f3b696"
              fillOpacity="0.16"
            />
            <path d="M164 104 A18 18 0 0 0 182 120" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="2.2" />
          </g>
        )}

        {kind === 'care' && (
          <g fill="none" stroke={`url(#chirStroke-${kind})`} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <rect x="136" y="34" width="88" height="96" rx="14" fill="#f3b696" fillOpacity="0.14" />
            <line x1="156" y1="60" x2="204" y2="60" />
            <line x1="156" y1="78" x2="196" y2="78" />
            <path d="M158 102 L172 114 L202 90" stroke="#86efac" strokeWidth="3.2" />
          </g>
        )}
      </svg>
      <div className="pointer-events-none absolute top-3 left-3 rounded-full border border-[#f0b495]/35 bg-black/65 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#f5c2a8]">
        BM Clinic · 1-Dnia
      </div>
    </div>
  );
}

export default function ChirurgiaOgolnaLandingClient() {
  const [selectedId, setSelectedId] = useState<string>('wrastajacy-paznokiec');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const detailRef = useRef<HTMLDivElement | null>(null);

  const activeTile = SURGERY_TILES.find((t) => t.id === selectedId) ?? SURGERY_TILES[0];

  function handleTileClick(tile: SurgeryTile) {
    if (tile.externalHref) {
      if (typeof window !== 'undefined') {
        window.location.href = tile.externalHref;
      }
      return;
    }
    setSelectedId(tile.id);
    if (detailRef.current) {
      detailRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  return (
    <div className="shop-graphite-canvas min-h-screen px-4 py-6 sm:px-6 lg:px-8 text-white">
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Nawigacja górna w spójnym czarnym szkle */}
        <header className="shop-alu-card rounded-2xl px-4 py-3.5 sm:px-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <Link
              href="/"
              className="shop-alu-btn inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#f3b696]" />
              <span>Strona główna</span>
            </Link>
            <BujokMonogramLogo variant="dark" size="sm" showWordmark={true} />
          </div>

          <nav className="hidden md:flex items-center gap-5 text-xs font-semibold text-slate-300">
            <a href="#zabiegi-chirurgiczne" className="hover:text-white transition">
              Zabiegi
            </a>
            <a href="#standard-ambulatoryjny" className="hover:text-white transition">
              Standard 1-dnia
            </a>
            <a href="#pytania-chirurgia" className="hover:text-white transition">
              Dla pacjenta (FAQ)
            </a>
            <Link href="/uslugi/chirurgia-ogolna" className="hover:text-white transition">
              Pełna oferta
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="tel:+48510432361"
              className="hidden lg:inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-[#f3b696]" />
              <span>+48 510 432 361</span>
            </a>
            <Link
              href="/rezerwacja?serviceId=srv-konsultacja-chirurgiczna"
              className="inline-flex items-center gap-2 rounded-full border border-[#f5c2a8]/60 bg-gradient-to-r from-[#f4be9f] via-[#e2936d] to-[#c96e49] px-5 py-2.5 text-xs font-bold text-[#1d120e] shadow-lg transition hover:brightness-105"
            >
              <Calendar className="h-3.5 w-3.5" />
              <span>Umów wizytę</span>
            </Link>
          </div>
        </header>

        {/* 1. HERO — dokładna adaptacja projektu graficznego na tle wektorowym 3D ze Sklepu */}
        <section className="shop-alu-card rounded-[30px] p-7 sm:p-11 overflow-hidden">
          <div className="grid gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.24em] text-[#f3b696]">
                <span className="h-px w-7 bg-[#f3b696]/70" aria-hidden />
                <span>CHIRURGIA OGÓLNA</span>
              </div>

              <h1 className="font-[family-name:var(--font-fraunces)] text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] text-white">
                Drobne zabiegi,
                <br />
                <span className="text-[#f5c2a8]">realna ulga</span>
              </h1>

              <p className="max-w-xl text-base sm:text-lg leading-relaxed text-slate-300">
                Małoinwazyjne leczenie dolegliwości, które utrudniają codzienne funkcjonowanie — w znieczuleniu miejscowym i bez pobytu w szpitalu.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href="#zabiegi-chirurgiczne"
                  className="inline-flex min-h-[50px] items-center gap-2.5 rounded-full border border-[#ffd8c4]/70 bg-gradient-to-r from-[#f7c8ad] via-[#e69a75] to-[#ce734d] px-7 py-3.5 text-sm font-bold text-[#1c110d] shadow-[0_14px_30px_-8px_rgba(230,154,117,0.45)] transition hover:brightness-105"
                >
                  <span>Zobacz zabiegi</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  href="/rezerwacja?serviceId=srv-konsultacja-chirurgiczna"
                  className="shop-alu-btn inline-flex min-h-[50px] items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
                >
                  <Calendar className="h-4 w-4 text-[#f3b696]" />
                  <span>Zarezerwuj termin</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeroGlassCrossGraphic />
            </div>
          </div>
        </section>

        {/* 2. SIATKA 6 KAFELKÓW Z GRAFIKAMI ZAJMUJĄCYMI ~44% POWIERZCHNI KAFLA */}
        <section id="zabiegi-chirurgiczne" className="space-y-6">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SURGERY_TILES.map((tile) => {
              const isSelected = tile.id === selectedId && !tile.externalHref;
              return (
                <button
                  key={tile.id}
                  type="button"
                  onClick={() => handleTileClick(tile)}
                  className={`group shop-alu-card rounded-[26px] p-4 sm:p-5 text-left flex flex-col justify-between gap-4 min-h-[356px] transition cursor-pointer ${
                    isSelected
                      ? 'ring-2 ring-[#f3b696] border-[#f3b696]/70 -translate-y-0.5'
                      : 'hover:-translate-y-1 hover:border-[#f3b696]/50'
                  }`}
                >
                  {/* Grafika zajmująca ~44% wysokości kafla (156px / 356px) */}
                  <TileIllustration kind={tile.graphicKind} />

                  <div className="space-y-1.5 px-1">
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#f3b696]">
                      {tile.code}
                    </span>
                    <h2 className="font-[family-name:var(--font-fraunces)] text-xl font-semibold text-white leading-snug">
                      {tile.title}
                    </h2>
                    <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
                      {tile.subtitle}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/10 pt-3 px-1 text-xs font-bold text-[#f5c2a8]">
                    <span>
                      {tile.externalHref
                        ? 'Otwórz aplikację Pani Milenki'
                        : isSelected
                          ? 'Aktywny opis zabiegu poniżej'
                          : 'Sprawdź przebieg zabiegu'}
                    </span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Rozwinięty panel aktywnej procedury chirurgicznej */}
          <div
            ref={detailRef}
            className="shop-alu-card rounded-[28px] p-6 sm:p-8 border border-[#f3b696]/45"
          >
            <div className="grid gap-6 lg:grid-cols-12 items-center">
              <div className="lg:col-span-8 space-y-3">
                <span className="inline-block rounded-full border border-[#f3b696]/40 bg-[#f3b696]/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#f5c2a8]">
                  Wybrany obszar · {activeTile.code}
                </span>
                <h3 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-semibold text-white">
                  {activeTile.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-slate-200">
                  {activeTile.clinicalDetail}
                </p>
                <div className="grid gap-3 pt-2 sm:grid-cols-2 text-xs text-slate-300">
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                    <strong className="block text-[#f5c2a8] mb-0.5">Znieczulenie i tryb:</strong>
                    {activeTile.anesthesiaAndTime}
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                    <strong className="block text-[#f5c2a8] mb-0.5">Bezpieczeństwo i kontrola:</strong>
                    {activeTile.aftercareNote}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-3">
                <Link
                  href="/rezerwacja?serviceId=srv-konsultacja-chirurgiczna"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#ffd8c4]/70 bg-gradient-to-r from-[#f7c8ad] via-[#e69a75] to-[#ce734d] px-6 py-3 text-xs sm:text-sm font-bold text-[#1c110d] shadow-lg transition hover:brightness-105"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Umów konsultację chirurgiczną</span>
                </Link>
                <Link
                  href="/uslugi/chirurgia-ogolna"
                  className="shop-alu-btn inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold"
                >
                  <span>Pełny cennik i opis zabiegów</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#f3b696]" />
                </Link>
                <Link
                  href="/prowadzenie-gojenia?dzial=chirurgia-ogolna"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-5 py-2.5 text-xs font-bold text-emerald-200 hover:bg-emerald-500/20 transition"
                >
                  <span>🩹 Spokojne Gojenie (Aplikacja Milenki)</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 3. BANER DOLNY Z PROJEKTU: „Zabiegi ambulatoryjne w komfortowych warunkach” */}
        <section
          id="standard-ambulatoryjny"
          className="shop-alu-card overflow-hidden rounded-[30px] border border-[#f3b696]/35"
        >
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="p-7 sm:p-10 space-y-5 lg:col-span-7">
              <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-4xl font-semibold leading-tight text-white">
                Zabiegi ambulatoryjne
                <br />
                w komfortowych warunkach
              </h2>

              <ul className="space-y-3">
                {[
                  'Bez hospitalizacji — powrót do domu tego samego dnia',
                  'Nowoczesne techniki i delikatne szwy kosmetyczne',
                  'Szybki powrót do codzienności pod opieką zespołu BM Clinic',
                ].map((point) => (
                  <li key={point} className="flex items-center gap-3 text-sm sm:text-base text-slate-200">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#f3b696]/20 border border-[#f3b696]/50 text-[#f5c2a8]">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <p className="text-xs text-slate-400">
                Gabinet Chirurgii Ogólnej BM Clinic · ul. Targowa 44, Warszawa · Badanie histopatologiczne wycinków w standardzie.
              </p>
            </div>

            <div className="relative h-64 sm:h-72 lg:h-full min-h-[260px] lg:col-span-5 overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/img_006_92a33585a99d.webp"
                alt="Gabinet zabiegów ambulatoryjnych BM Clinic"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#04060b] via-[#04060b]/35 to-transparent" />
              <Link
                href="/rezerwacja?serviceId=srv-konsultacja-chirurgiczna"
                aria-label="Umów zabieg ambulatoryjny"
                className="absolute bottom-5 right-5 flex h-14 w-14 items-center justify-center rounded-full border border-white/80 bg-white/95 text-[#1b120e] shadow-2xl transition hover:scale-105"
              >
                <ArrowRight className="h-6 w-6" />
              </Link>
            </div>
          </div>
        </section>

        {/* 4. ROZWIJALNE PYTANIA PRZED ZABIEGIEM (FAQ) */}
        <section id="pytania-chirurgia" className="shop-alu-card rounded-[28px] p-6 sm:p-9 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#f3b696]">
                Chirurgia Ogólna 1-Dnia · Najczęstsze pytania pacjentów
              </span>
              <h2 className="mt-1 font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-semibold text-white">
                Pytania przed drobnym zabiegiem
              </h2>
            </div>
            <Link
              href="/faq?dziedzina=chirurgia"
              className="shop-alu-btn rounded-full px-4 py-2 text-xs font-semibold"
            >
              Wszystkie pytania (FAQ) →
            </Link>
          </div>

          <div className="grid gap-3.5 md:grid-cols-2">
            {SURGERY_FAQS.map((item, idx) => {
              const open = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className={`rounded-2xl border transition ${
                    open
                      ? 'border-[#f3b696]/70 bg-white/[0.06]'
                      : 'border-white/10 bg-white/[0.025] hover:border-[#f3b696]/40'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? null : idx)}
                    className="flex w-full items-center justify-between gap-3 p-4 sm:p-5 text-left cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-semibold text-white leading-snug">
                      {item.q}
                    </span>
                    {open ? (
                      <ChevronUp className="h-4 w-4 shrink-0 text-[#f3b696]" />
                    ) : (
                      <ChevronDown className="h-4 w-4 shrink-0 text-[#f3b696]" />
                    )}
                  </button>
                  {open && (
                    <div className="border-t border-white/10 px-4 py-3.5 sm:px-5 text-xs sm:text-sm leading-relaxed text-slate-200">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <SafetyClearanceShield specialty="chirurgia-ogolna" compact />

        <CampaignConversionModule
          specialty="chirurgia"
          serviceId="srv-konsultacja-chirurgiczna"
          serviceName="Konsultacja chirurgiczna"
          pricePln={270}
          variant="dark"
        />

        <div className="shop-alu-card rounded-2xl p-5 sm:px-7 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-slate-300">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 text-[#f3b696] shrink-0" />
            <span>
              <strong className="text-white">BM Clinic · ul. Targowa 44, Warszawa:</strong> badania histopatologiczne wycinków oraz opieka pozabiegowa w Strefie Pacjenta.
            </span>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/strefa-pacjenta" className="shop-alu-btn rounded-xl px-4 py-2 text-xs font-semibold">
              Strefa Pacjenta
            </Link>
            <Link href="/uslugi/chirurgia-ogolna" className="shop-alu-btn rounded-xl px-4 py-2 text-xs font-semibold text-[#f5c2a8]">
              Pełna strona Chirurgii →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
