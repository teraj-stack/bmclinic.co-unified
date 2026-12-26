'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowDown,
  ArrowRight,
  Calendar,
  Car,
  CheckCircle2,
  Clock,
  CreditCard,
  MapPin,
  Phone,
  ShieldCheck,
  ShoppingBag,
  Star,
} from 'lucide-react';
import { useCart } from '@/components/cart/CartProvider';

export type LandingVariant = 'proktologia' | 'flebologia' | 'chirurgia' | 'estetyka';

interface ThemeTokens {
  sectionBgAlt: string;
  sectionBgMain: string;
  card: string;
  subCard: string;
  activeTabBtn: string;
  inactiveTabBtn: string;
  kicker: string;
  heading: string;
  body: string;
  canvasKicker: string;
  canvasHeading: string;
  canvasBody: string;
  muted: string;
  accentText: string;
  accentBorder: string;
  primaryBtn: string;
  secondaryBtn: string;
  statBox: string;
  inputClass: string;
  starClass: string;
  frameGlow: string;
}

const THEMES: Record<LandingVariant, ThemeTokens> = {
  proktologia: {
    sectionBgAlt: 'border-b border-[#9be4de]/15 bg-[#071a20]/92 text-[#eef8f7]',
    sectionBgMain: 'border-b border-[#9be4de]/15 bg-[#092027]/90 text-[#eef8f7]',
    card: 'prok-detail-panel rounded-3xl border border-[#8cf7e8]/28 bg-[#06181e]/90 p-6 sm:p-9 shadow-2xl',
    subCard: 'rounded-2xl border border-[#8cf7e8]/24 bg-[#051419]/90 p-5',
    activeTabBtn:
      'border-2 border-[#8cf7e8] bg-[#144b55] text-white shadow-[0_10px_24px_rgba(6,28,34,0.55)]',
    inactiveTabBtn:
      'border border-[#9be4de]/30 bg-[#06181e]/85 text-[#d7faf4] hover:border-[#8cf7e8]/70',
    kicker: 'text-[#8cf7e8]',
    heading: 'font-serif text-white',
    body: 'text-[#cbece7]/95',
    canvasKicker: 'text-[#8cf7e8]',
    canvasHeading: 'font-serif text-white',
    canvasBody: 'text-[#cbece7]/95',
    muted: 'text-[#9ac8c1]',
    accentText: 'text-[#8cf7e8]',
    accentBorder: 'border-[#8cf7e8]/40',
    primaryBtn:
      'prok-glow-pill is-primary inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-2xl px-6 py-3.5 text-base font-bold text-white cursor-pointer',
    secondaryBtn:
      'prok-glow-pill inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-2xl px-6 py-3.5 text-base font-semibold text-[#d7faf4] cursor-pointer',
    statBox: 'rounded-2xl border border-[#8cf7e8]/25 bg-[#051419]/90 p-4 text-center',
    inputClass:
      'w-full min-h-[52px] rounded-xl border border-[#5ef2df]/35 bg-[#041216] px-4 py-3.5 text-base text-white placeholder:text-[#7da39e] focus:border-[#8cf7e8] focus:outline-none',
    starClass: 'fill-[#8cf7e8] text-[#8cf7e8]',
    frameGlow: 'bg-[#2dd4bf]/20 border border-[#8cf7e8]/30',
  },
  flebologia: {
    sectionBgAlt: 'text-[#19183e]',
    sectionBgMain: 'text-[#19183e]',
    card: 'flebo-glass-card rounded-[30px] border border-white/95 bg-white/94 backdrop-blur-md p-6 sm:p-9 shadow-[0_26px_64px_rgba(10,13,40,0.42)]',
    subCard: 'rounded-2xl border border-[#cfd5f2] bg-white/95 p-5 shadow-sm',
    activeTabBtn:
      'border-2 border-[#2d3069] bg-[#2d3069] text-white shadow-[0_12px_26px_rgba(28,30,74,0.28)]',
    inactiveTabBtn:
      'border border-[#c7cdf2] bg-white/90 text-[#19183e] hover:border-[#2d3069]',
    kicker: 'text-[#2d3069]',
    heading: 'font-[family-name:var(--font-fraunces)] text-[#19183e]',
    body: 'text-[#282b52]',
    canvasKicker: 'text-[#dbe3ff]',
    canvasHeading: 'font-[family-name:var(--font-fraunces)] text-white drop-shadow-[0_2px_14px_rgba(12,16,52,0.45)]',
    canvasBody: 'text-[#edf1ff]',
    muted: 'text-[#505580]',
    accentText: 'text-[#2d3069]',
    accentBorder: 'border-[#b9c0ea]',
    primaryBtn:
      'flebo-pill-btn is-primary !min-h-[54px] !px-6 !py-3.5 !text-base !font-bold cursor-pointer',
    secondaryBtn:
      'flebo-pill-btn !min-h-[54px] !px-6 !py-3.5 !text-base !font-semibold cursor-pointer',
    statBox: 'rounded-2xl border border-[#cfd5f2] bg-[#f5f7ff] p-4 text-center',
    inputClass:
      'w-full min-h-[52px] rounded-xl border border-[#b9c0ea] bg-white px-4 py-3.5 text-base text-[#19183e] placeholder:text-[#666b96] focus:border-[#2d3069] focus:outline-none',
    starClass: 'fill-[#373a82] text-[#373a82]',
    frameGlow: 'bg-[#4f46e5]/15 border border-[#818cf8]/35',
  },
  chirurgia: {
    sectionBgAlt: 'text-[#161538]',
    sectionBgMain: 'text-[#161538]',
    card: 'rounded-[30px] border border-white bg-white/95 backdrop-blur-md p-6 sm:p-9 shadow-[0_18px_46px_-12px_rgba(24,22,58,0.09)]',
    subCard: 'rounded-2xl border border-[#e5e8f3] bg-white p-5 shadow-sm',
    activeTabBtn:
      'border-2 border-[#c6cce0] bg-gradient-to-r from-[#ffffff] via-[#f8f9fd] to-[#f2ede8] text-[#161538] shadow-[0_10px_24px_-6px_rgba(24,22,58,0.10)]',
    inactiveTabBtn:
      'border border-[#e4e7f2] bg-white text-[#161538] hover:border-[#bfc5db]',
    kicker: 'text-[#52567a]',
    heading: 'font-[family-name:var(--font-fraunces)] text-[#161538]',
    body: 'text-[#343654]',
    canvasKicker: 'text-[#52567a]',
    canvasHeading: 'font-[family-name:var(--font-fraunces)] text-[#161538]',
    canvasBody: 'text-[#343654]',
    muted: 'text-[#626584]',
    accentText: 'text-[#5d556a]',
    accentBorder: 'border-[#dce0ee]',
    primaryBtn:
      'inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-full border border-[#d8dce9] bg-gradient-to-r from-[#ffffff] via-[#f8f9fd] to-[#f2ece7] px-7 py-3.5 text-base font-bold text-[#161538] shadow-[0_12px_28px_-6px_rgba(24,22,58,0.11)] transition hover:brightness-[1.02] cursor-pointer',
    secondaryBtn:
      'inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-full border border-[#dce0ee] bg-white/95 px-6 py-3.5 text-base font-semibold text-[#161538] shadow-sm transition hover:bg-[#f6f7fc] cursor-pointer',
    statBox: 'rounded-2xl border border-[#e5e8f3] bg-white p-4 text-center shadow-sm',
    inputClass:
      'w-full min-h-[52px] rounded-xl border border-[#dce0ee] bg-white px-4 py-3.5 text-base text-[#161538] placeholder:text-[#7c7e98] focus:border-[#9ea5c2] focus:outline-none',
    starClass: 'fill-[#b89f8d] text-[#b89f8d]',
    frameGlow: 'bg-[#eef0f7]/80 border border-[#dce0ee]',
  },
  estetyka: {
    sectionBgAlt: 'border-t border-[var(--line)] bg-[var(--bg-alt)] text-[var(--ink)]',
    sectionBgMain: 'border-t border-[var(--line)] bg-[var(--bg)] text-[var(--ink)]',
    card: 'rounded-3xl border border-[var(--line-strong)] bg-[var(--card)] p-6 sm:p-9 shadow-xl',
    subCard: 'rounded-2xl border border-[var(--line)] bg-[var(--bg-alt)] p-5',
    activeTabBtn:
      'border-2 border-[var(--accent)] bg-[var(--dark)] text-[var(--ondark-hi)] shadow-lg',
    inactiveTabBtn:
      'border border-[var(--line-strong)] bg-[var(--bg-alt)] text-[var(--ink)] hover:border-[var(--accent)]',
    kicker: 'text-[var(--accent)]',
    heading: 'bm-lp-serif text-[var(--ink)]',
    body: 'text-[var(--ink2)]',
    canvasKicker: 'text-[var(--accent)]',
    canvasHeading: 'bm-lp-serif text-[var(--ink)]',
    canvasBody: 'text-[var(--ink2)]',
    muted: 'text-[var(--soft)]',
    accentText: 'text-[var(--accent)]',
    accentBorder: 'border-[var(--accent)]',
    primaryBtn:
      'bm-lp-cta-btn inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-2xl px-6 py-3.5 text-sm font-bold uppercase tracking-[0.14em] cursor-pointer',
    secondaryBtn:
      'inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-2xl border border-[var(--line-strong)] bg-[var(--bg-alt)] px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-[var(--ink)] cursor-pointer',
    statBox: 'rounded-2xl border border-[var(--line-strong)] bg-[var(--bg-alt)] p-4 text-center',
    inputClass:
      'w-full min-h-[52px] rounded-xl border border-[var(--line-strong)] bg-[var(--bg)] px-4 py-3.5 text-base text-[var(--ink)] placeholder:text-[var(--soft)] focus:border-[var(--accent)] focus:outline-none',
    starClass: 'fill-[#d4af37] text-[#d4af37]',
    frameGlow: 'bg-[#d4af37]/15 border border-[#d4af37]/40',
  },
};

const DOCTOR_WELCOME_BY_VARIANT: Record<LandingVariant, string> = {
  proktologia:
    'Dzień dobry — witam w moim gabinecie. Wiem, że decyzja o konsultacji proktologicznej wymaga przełamania stresu, dlatego zaczynamy od spokojnej rozmowy i delikatnego badania w pełnej dyskrecji.',
  flebologia:
    'Dzień dobry — witam w strefie flebologii BM Clinic. Każdą ocenę nóg zaczynam od dokładnego badania USG Doppler żył, aby wspólnie i bez pośpiechu ustalić przyczynę dolegliwości.',
  chirurgia:
    'Dzień dobry — witam w gabinecie chirurgii jednego dnia. Drobne zmiany skórne, tłuszczaki czy wrastający paznokieć leczymy sprawnie w znieczuleniu miejscowym, z powrotem do domu tego samego dnia.',
  estetyka:
    'Dzień dobry — witam w strefie medycyny estetycznej i laseroterapii BM Clinic. Każdy plan zabiegowy opieram na cyfrowej diagnostyce skóry, bezpieczeństwie medycznym i naturalnych proporcjach.',
};

interface VisitStepItem {
  num: string;
  shortBtn: string;
  title: string;
  desc: string;
  reassurance: string;
}

const VISIT_STEPS_BY_VARIANT: Record<
  LandingVariant,
  { heading: string; subtitle: string; healingHref: string; steps: VisitStepItem[] }
> = {
  proktologia: {
    heading: 'Jak wygląda pierwsza wizyta?',
    subtitle:
      'Brak niespodzianek obniża napięcie przed wizytą. Kliknij etap, aby zobaczyć, jak dbamy o Twój komfort.',
    healingHref: '/prowadzenie-gojenia?dzial=proktologia',
    steps: [
      {
        num: '01',
        shortBtn: '01 · Spokojna rozmowa',
        title: 'Rozmowa w cztery oczy bez pośpiechu',
        desc: 'Omawiamy dolegliwości własnymi słowami — bez oceniania i bez medycznego żargonu. Nie trzeba wykonywać lewatywy przed wizytą.',
        reassurance: 'Czas trwania wizyty: ok. 25–30 minut w kameralnym gabinecie.',
      },
      {
        num: '02',
        shortBtn: '02 · Delikatne badanie',
        title: 'Komfortowa pozycja boczna i żel znieczulający',
        desc: 'Badanie oraz ewentualna krótka anoskopia odbywają się na lewym boku, w jednorazowej bieliźnie zabiegowej i z dużą ilością żelu znieczulającego.',
        reassurance: 'Przy ostrym bólu lekarz ogranicza badanie wyłącznie do niezbędnego minimum.',
      },
      {
        num: '03',
        shortBtn: '03 · Plan i ulga',
        title: 'Jasne rozpoznanie i plan leczenia 1-dnia',
        desc: 'Od razu poznajesz przyczynę objawów, otrzymujesz leczenie przynoszące ulgę lub kwalifikację do małoinwazyjnego zabiegu laserowego.',
        reassurance: 'Pełna informacja o kosztach przed podjęciem jakiejkolwiek decyzji.',
      },
      {
        num: '04',
        shortBtn: '04 · Opieka w domu',
        title: '9-dniowe prowadzenie gojenia z zespołem',
        desc: 'Po zabiegu nie zostajesz sam — otrzymujesz dostęp do aplikacji Bezpieczne gojenie i stały kontakt z koordynatorem opieki.',
        reassurance: 'Szybki kontakt telefoniczny zawsze, gdy pojawi się pytanie.',
      },
    ],
  },
  flebologia: {
    heading: 'Jak wygląda wizyta i badanie USG żył?',
    subtitle:
      'Podstawą bezpiecznej flebologii jest precyzyjna diagnostyka USG Doppler na miejscu. Kliknij krok, aby sprawdzić przebieg.',
    healingHref: '/prowadzenie-gojenia?dzial=flebologia',
    steps: [
      {
        num: '01',
        shortBtn: '01 · Wywiad lekarski',
        title: 'Rozmowa o objawach i czynnikach ryzyka',
        desc: 'Omawiamy ciężkość nóg, obrzęki, widoczne naczynka lub ból oraz historię zakrzepicy, charakter pracy i przyjmowane leki.',
        reassurance: 'Wizyta nie wymaga bycia na czczo ani skierowania.',
      },
      {
        num: '02',
        shortBtn: '02 · Badanie USG Doppler',
        title: 'Bezbolesne USG Duplex Doppler żył na miejscu',
        desc: 'Lekarz bada przepływ krwi i pracę zastawek w pozycji stojącej lub leżącej — sprawdza układ głęboki oraz niewidoczne gołym okiem żyły zasilające.',
        reassurance: 'Badanie trwa ok. 15–20 minut i jest całkowicie nieinwazyjne.',
      },
      {
        num: '03',
        shortBtn: '03 · Mapa naczyń',
        title: 'Wspólne omówienie wyniku na ekranie',
        desc: 'Dowiadujesz się od razu, czy układ żylny jest wydolny (Tarcza Dobrego Wyniku), czy wskazane jest leczenie zachowawcze albo zabieg.',
        reassurance: 'Żaden zabieg nie jest proponowany bez potwierdzonego wskazania w USG.',
      },
      {
        num: '04',
        shortBtn: '04 · Plan leczenia',
        title: 'Dobór metody bez pobytu w szpitalu',
        desc: 'Jeśli potrzebne jest leczenie (EVLT, CLaCS, skleroterapia lub kompresja), otrzymujesz przejrzysty plan, harmonogram i wycenę.',
        reassurance: 'Po zabiegach pacjenci wracają do spacerów tego samego dnia.',
      },
    ],
  },
  chirurgia: {
    heading: 'Jak wygląda wizyta i zabieg 1-dnia?',
    subtitle:
      'Sprawna ścieżka ambulatoryjna bez pobytu w szpitalu. Kliknij etap, aby zobaczyć przebieg krok po kroku.',
    healingHref: '/prowadzenie-gojenia?dzial=chirurgia',
    steps: [
      {
        num: '01',
        shortBtn: '01 · Ocena zmiany',
        title: 'Kwalifikacja chirurgiczna i plan cięcia',
        desc: 'Chirurg bada znamię, tłuszczaka, kaszaka lub wał paznokciowy i dokładnie wyjaśnia przebieg usunięcia oraz przewidywany wygląd blizny.',
        reassurance: 'Możliwość wykonania drobnego zabiegu już podczas pierwszej wizyty.',
      },
      {
        num: '02',
        shortBtn: '02 · Znieczulenie',
        title: 'Komfortowe znieczulenie miejscowe',
        desc: 'Podajemy nowoczesne znieczulenie miejscowe cienką igłą — sam zabieg przebiega bezboleśnie i w spokojnej atmosferze.',
        reassurance: 'Nie wymaga narkozy ogólnej ani bycia na czczo.',
      },
      {
        num: '03',
        shortBtn: '03 · Krótki zabieg',
        title: 'Precyzyjne usunięcie i szwy kosmetyczne',
        desc: 'Procedura trwa zazwyczaj 20–40 minut. Stosujemy delikatne szwy zbliżające brzegi skóry bez nadmiernego napięcia.',
        reassurance: 'Wycięte zmiany skórne rutynowo kierujemy do badania histopatologicznego.',
      },
      {
        num: '04',
        shortBtn: '04 · Powrót do domu',
        title: 'Jasne zalecenia opatrunkowe i kontrola',
        desc: 'Bezpośrednio po zabiegu wracasz do domu z instrukcją pielęgnacji rany, aplikacją Bezpieczne gojenie i terminem zdjęcia szwów.',
        reassurance: 'Stały kontakt z kliniką przez cały 9-dniowy okres gojenia.',
      },
    ],
  },
  estetyka: {
    heading: 'Jak wygląda pierwsza wizyta i diagnostyka 3D?',
    subtitle:
      'Zamiast przypadkowych zabiegów zaczynamy od obiektywnej oceny skóry z lekarzem. Kliknij etap poniżej.',
    healingHref: '/prowadzenie-gojenia?dzial=medycyna-estetyczna',
    steps: [
      {
        num: '01',
        shortBtn: '01 · Rozmowa o celu',
        title: 'Spokojne omówienie potrzeb i historii skóry',
        desc: 'Rozmawiamy o tym, co chcesz poprawić, oraz weryfikujemy leki, ekspozycję na słońce i ewentualne przeciwwskazania.',
        reassurance: 'Naturalny efekt i bezpieczeństwo medyczne zawsze na pierwszym miejscu.',
      },
      {
        num: '02',
        shortBtn: '02 · Analiza skóry 3D',
        title: 'Cyfrowe obrazowanie MySkinCode',
        desc: 'Oceniamy głębokie przebarwienia, siatkę naczynek, nawilżenie i strukturę kolagenu niewidoczną w zwykłym świetle.',
        reassurance: 'Obiektywny punkt odniesienia do oceny efektów terapii.',
      },
      {
        num: '03',
        shortBtn: '03 · Dobór technologii',
        title: 'Indywidualny plan z 11 systemów klinicznych',
        desc: 'Dobieramy tylko te procedury (laser pikosekundowy, tulowy, naczyniowy, Virtue RF, HIFU lub biostymulator), które odpowiadają przyczynie problemu.',
        reassurance: 'Poznajesz czas gojenia skóry i pełny koszt planu przed zabiegiem.',
      },
      {
        num: '04',
        shortBtn: '04 · Pielęgnacja po',
        title: 'Ochrona bariery skóry i opieka pozabiegowa',
        desc: 'Otrzymujesz prosty schemat nawilżania i ochrony SPF 50+ na pierwsze 9 dni regeneracji po zabiegu.',
        reassurance: 'Kontrola lekarska i porównanie obrazu skóry po wygojeniu.',
      },
    ],
  },
};

interface WhatWeDoItem {
  id: string;
  shortBtn: string;
  badge: string;
  title: string;
  bullet1: string;
  bullet2: string;
  recovery: string;
  detailHref: string;
}

const WHAT_WE_DO_BY_VARIANT: Record<
  LandingVariant,
  { subtitle: string; fullHref: string; fullLabel: string; items: WhatWeDoItem[] }
> = {
  proktologia: {
    subtitle: 'Kliknij obszar, aby szybko sprawdzić, jak leczymy najczęstsze schorzenia proktologiczne.',
    fullHref: '/uslugi/proktologia',
    fullLabel: 'Pełna strona Proktologii',
    items: [
      {
        id: 'lhp',
        shortBtn: 'Hemoroidy · Laser LHP',
        badge: 'Zabieg 1-dnia · 1470 nm',
        title: 'Małoinwazyjne i laserowe leczenie hemoroidów (LHP)',
        bullet1: 'Zamknięcie guzków krwawniczych od wewnątrz włóknem laserowym bez wycinania śluzówki.',
        bullet2: 'Pełna ochrona mięśni zwieraczy i powrót do domu tego samego dnia.',
        recovery: 'Powrót do lekkich zajęć zwykle po 1–3 dniach.',
        detailHref: '/uslugi/proktologia/laserowe-leczenie-hemoroidow',
      },
      {
        id: 'szczelina',
        shortBtn: 'Szczelina odbytu',
        badge: 'Szybka ulga w bólu',
        title: 'Celowane leczenie szczeliny odbytu i skurczu zwieracza',
        bullet1: 'Maści receptorowe lub celowane podanie toksyny botulinowej rozluźniające bolesny przykurcz.',
        bullet2: 'Przywrócenie prawidłowego ukrwienia umożliwiające trwałe zagojenie śluzówki.',
        recovery: 'Procedura ambulatoryjna trwająca kilkanaście minut.',
        detailHref: '/uslugi/proktologia/leczenie-szczeliny-odbytu',
      },
      {
        id: 'filac',
        shortBtn: 'Przetoka · Laser FiLaC',
        badge: 'Ochrona zwieraczy',
        title: 'Laserowe zamknięcie przetoki okołoodbytniczej (FiLaC)',
        bullet1: 'Radialne włókno laserowe obkurcza kanał przetoki bez przecinania mięśni zwieraczy.',
        bullet2: 'Minimalny uraz tkanek w porównaniu z klasyczną operacją szpitalną.',
        recovery: 'Zabieg jednego dnia z planową kontrolą gojenia.',
        detailHref: '/uslugi/proktologia/laserowe-leczenie-przetoki-okoloodbytniczej',
      },
      {
        id: 'silac',
        shortBtn: 'Torbiel włosowa · SiLaC',
        badge: 'Bez rozległej rany',
        title: 'Laserowa ablacja zatoki pilonidalnej (SiLaC)',
        bullet1: 'Oczyszczenie i zamknięcie kanału torbieli przez kilkumilimetrowe otwory w skórze.',
        bullet2: 'Brak długotrwałego gojenia szerokiej rany otwartej.',
        recovery: 'Szybki powrót do siedzenia i pracy biurowej.',
        detailHref: '/uslugi/proktologia/laserowe-leczenie-torbieli-wlosowej',
      },
    ],
  },
  flebologia: {
    subtitle: 'Kliknij metodę poniżej — krótko, czytelnie i na bazie badania USG Doppler.',
    fullHref: '/uslugi/zylaki-naczynka',
    fullLabel: 'Pełna strona Flebologii',
    items: [
      {
        id: 'doppler',
        shortBtn: 'USG Doppler żył',
        badge: 'Podstawa każdej decyzji',
        title: 'Diagnostyka USG Duplex Doppler żył kończyn dolnych',
        bullet1: 'Sprawdzenie drożności żył głębokich oraz wydolności zastawek na stojąco i leżąco.',
        bullet2: 'Wykrycie niewidocznych pod skórą żył zasilających pajączki i żylaki.',
        recovery: 'Wynik i plan omawiane od razu podczas wizyty (ok. 20–30 min).',
        detailHref: '/flebologia/usg-doppler',
      },
      {
        id: 'evlt',
        shortBtn: 'Żylaki · Laser EVLT',
        badge: 'Znieczulenie miejscowe',
        title: 'Wewnątrzżylne laserowe zamknięcie żylaków (EVLT)',
        bullet1: 'Zamknięcie niewydolnego pnia żylnego światłowodem od wewnątrz — bez cięcia w pachwinie i bez narkozy.',
        bullet2: 'Alternatywy (kompresja, skleroterapia) oraz możliwe ryzyko omawiamy zawsze podczas kwalifikacji.',
        recovery: 'Spacer bezpośrednio po wyjściu z gabinetu.',
        detailHref: '/flebologia/zylaki',
      },
      {
        id: 'clacs',
        shortBtn: 'Pajączki · CLaCS',
        badge: 'Cryo + Laser + Sklero',
        title: 'Zamykanie pajączków i żył siatkowatych (CLaCS / Laser)',
        bullet1: 'Połączenie chłodzenia skóry strumieniem zimnego powietrza z impulsem lasera i mikroskleroterapią.',
        bullet2: 'Poprzedzone oceną USG, aby zamknąć również głębsze naczynie zasilające.',
        recovery: 'Codzienna aktywność od razu po wizycie + ochrona UV.',
        detailHref: '/flebologia/pajaczki',
      },
      {
        id: 'sklero',
        shortBtn: 'Skleroterapia i Mikro',
        badge: 'Bez szwów skórnych',
        title: 'Skleroterapia piankowa pod USG oraz mikroflebektomia',
        bullet1: 'Celowane zamknięcie krętych dopływów pianką medyczną lub ich usunięcie przez nakłucia 1–2 mm.',
        bullet2: 'Brak szwów chirurgicznych i szybki powrót do codziennego ruchu.',
        recovery: 'Dobór pończochy uciskowej według zaleceń lekarza.',
        detailHref: '/flebologia/zabiegi',
      },
    ],
  },
  chirurgia: {
    subtitle: 'Kliknij zabieg, aby szybko sprawdzić przebieg w znieczuleniu miejscowym.',
    fullHref: '/uslugi/chirurgia-ogolna',
    fullLabel: 'Pełna strona Chirurgii',
    items: [
      {
        id: 'znamiona',
        shortBtn: 'Usuwanie znamion',
        badge: 'Z badaniem wycinka',
        title: 'Laserowe i chirurgiczne usuwanie zmian skórnych i znamion',
        bullet1: 'Bezpieczne wycięcie z marginesem zdrowej tkanki oraz rutynowym badaniem histopatologicznym.',
        bullet2: 'Estetyczne szycie zmniejszające widoczność blizny po wygojeniu.',
        recovery: 'Zabieg ok. 30 min · zdjęcie szwów po 7–14 dniach.',
        detailHref: '/uslugi/chirurgia-ogolna/usuwanie-znamion-chirurgiczne',
      },
      {
        id: 'tluszczaki',
        shortBtn: 'Tłuszczaki i kaszaki',
        badge: 'Usunięcie z torebką',
        title: 'Usuwanie tłuszczaków oraz torbieli skórnych (kaszaków)',
        bullet1: 'Wyłuszczenie guzka podskórnego wraz z całą torebką przez niewielkie nacięcie skóry.',
        bullet2: 'Ograniczenie ryzyka odrostu i nawracających stanów zapalnych.',
        recovery: 'Powrót do domu bezpośrednio po założeniu opatrunku.',
        detailHref: '/uslugi/chirurgia-ogolna/usuwanie-tluszczaka',
      },
      {
        id: 'paznokiec',
        shortBtn: 'Wrastający paznokieć',
        badge: 'Laserowa ablacja macierzy · Dużo mniejszy ból',
        title: 'Laserowe opracowanie wrastającego paznokcia (laserowa ablacja macierzy)',
        bullet1: 'Precyzyjna laserowa ablacja macierzy wrastającego brzegu płytki — znacznie mniejszy ból po zabiegu niż w metodzie klasycznej.',
        bullet2: 'Skuteczne usunięcie przyczyny wrastania i stanu zapalnego wału paznokciowego przy minimalnym ryzyku nawrotu.',
        recovery: 'Spokojne chodzenie w luźnym obuwiu od następnego dnia.',
        detailHref: '/uslugi/chirurgia-ogolna/leczenie-wrastajacego-paznokcia',
      },
      {
        id: 'kontrola',
        shortBtn: 'Szycie i rany',
        badge: 'Opieka 9-dniowa',
        title: 'Drobne zabiegi ambulatoryjne, szwy i kontrola gojenia',
        bullet1: 'Zaopatrzenie drobnych zmian, wymiana opatrunków, zdjęcie szwów i omówienie wyniku histopatologii.',
        bullet2: 'Wsparcie aplikacji Bezpieczne gojenie przez pierwsze 9 dni po zabiegu.',
        recovery: 'Indywidualny plan pielęgnacji blizny (żele silikonowe + SPF).',
        detailHref: '/uslugi/chirurgia-ogolna/drobne-zabiegi-chirurgiczne',
      },
    ],
  },
  estetyka: {
    subtitle: 'Kliknij obszar terapeutyczny, aby zobaczyć nowoczesne technologie BM Clinic w skrócie.',
    fullHref: '/medycyna-estetyczna',
    fullLabel: 'Pełna strona Medycyny Estetycznej',
    items: [
      {
        id: 'przebarwienia',
        shortBtn: 'Przebarwienia i blask',
        badge: 'PicoKing · Laser Tulowy',
        title: 'Redukcja przebarwień, melasmy i wyrównanie kolorytu',
        bullet1: 'Ultrakrótkie impulsy pikosekundowe oraz laser tulowy rozbijające nagromadzony pigment.',
        bullet2: 'Poprzedzone analizą głębokości zmian w systemie 3D MySkinCode.',
        recovery: 'Krótka rekonwalescencja przy ścisłej ochronie SPF 50+.',
        detailHref: '/wskazania/przebarwienia-warszawa',
      },
      {
        id: 'rumien',
        shortBtn: 'Naczynka i rumień',
        badge: 'Laseroterapia naczyniowa',
        title: 'Zamykanie naczynek na twarzy i wyciszanie rumienia',
        bullet1: 'Selektywne zamknięcie rozszerzonych naczynek na policzkach i skrzydełkach nosa.',
        bullet2: 'Chłodzenie kontaktowe chroniące naskórek podczas impulsu.',
        recovery: 'Zaczerwienienie ustępuje zazwyczaj w ciągu kilku–kilkunastu godzin.',
        detailHref: '/wskazania/naczynka-rumien-warszawa',
      },
      {
        id: 'lifting',
        shortBtn: 'Owal i napięcie skóry',
        badge: 'Virtue RF · HIFU',
        title: 'Niechirurgiczne zagęszczanie skóry i poprawa owalu twarzy',
        bullet1: 'Radiofrekwencja mikroigłowa Virtue RF oraz ultradźwięki HIFU stymulujące przebudowę kolagenu.',
        bullet2: 'Naturalne ujędrnienie bez zmiany rysów i mimiki twarzy.',
        recovery: 'Powrót do aktywności zwykle po 1–3 dniach.',
        detailHref: '/wskazania/wiotkosc-owalu-twarzy-warszawa',
      },
      {
        id: 'regeneracja',
        shortBtn: 'Blizny i sylwetka',
        badge: 'Biostymulacja · RenaSculpt',
        title: 'Przebudowa blizn, jakości skóry i modelowanie sylwetki',
        bullet1: 'Terapie łączone na blizny potrądzikowe, zimna plazma He-Tech oraz nieinwazyjne modelowanie mięśni RenaSculpt.',
        bullet2: 'Plan etapowy dopasowany przez lekarza do rytmu pracy pacjenta.',
        recovery: 'Pełna opieka pozabiegowa w protokole 9-dniowym.',
        detailHref: '/renasculpt',
      },
    ],
  },
};

export interface VerifiedReviewItem {
  name: string;
  procedure: string;
  date: string;
  text: string;
}

const VERIFIED_REVIEWS: VerifiedReviewItem[] = [
  {
    name: 'Mateusz',
    procedure: 'Konsultacja specjalistyczna',
    date: 'Sierpień 2026 · ZnanyLekarz.pl',
    text: 'Nigdy w życiu nie spotkałem lekarza z tak holistycznym podejściem do leczenia. Bardzo dokładny wywiad, doktor dokładnie tłumaczy każdy etap postępowania.',
  },
  {
    name: 'Aneta',
    procedure: 'Wizyta i plan leczenia',
    date: 'Sierpień 2026 · ZnanyLekarz.pl',
    text: 'Absolutnie wszystko idealnie. Bardzo empatyczny, konkretny, komunikatywny i profesjonalny lekarz. Pełen spokój w gabinecie.',
  },
  {
    name: 'Agata',
    procedure: 'Konsultacja specjalistyczna',
    date: 'Styczeń 2026 · ZnanyLekarz.pl',
    text: 'Szczegółowo wyjaśnia problem, tłumaczy dokładnie leczenie i pozostaje z pacjentem w kontakcie po wizycie. W końcu śpię spokojnie — dziękuję!',
  },
  {
    name: 'Igor S.',
    procedure: 'Konsultacja chirurgiczna',
    date: 'Maj 2025 · ZnanyLekarz.pl',
    text: 'W trudnej dla mnie sytuacji doktor Bujok pozwolił mi poczuć spokój. Z ogromnym zaangażowaniem podjął się leczenia i nie przeoczył żadnego szczegółu.',
  },
  {
    name: 'K. K.',
    procedure: 'Konsultacja i diagnostyka',
    date: 'Luty 2026 · ZnanyLekarz.pl',
    text: 'Doktor przeprowadził dokładny wywiad i wszystko rzeczowo wyjaśnił. Poświęcił czas pacjentowi bez żadnego pośpiechu i przedstawił metody leczenia.',
  },
  {
    name: 'Damian',
    procedure: 'Zabieg jednego dnia',
    date: 'Lipiec 2026 · ZnanyLekarz.pl',
    text: 'Świetny lekarz — dokładnie wyjaśnił, na czym polega problem oraz jak będzie przebiegać leczenie i powrót do formy w kolejnych dniach.',
  },
  {
    name: 'Wiktoria',
    procedure: 'Konsultacja lekarska',
    date: 'Wrzesień 2025 · ZnanyLekarz.pl',
    text: 'Polecam pana doktora za ogromne zaangażowanie, szczegółowe wyjaśnienia oraz spokój i czas poświęcony podczas całej wizyty.',
  },
  {
    name: 'Marcin',
    procedure: 'Konsultacja i kwalifikacja',
    date: 'Marzec 2026 · ZnanyLekarz.pl',
    text: 'Pan Doktor rzeczowo wyjaśnia schorzenia z pełnym zaangażowaniem. Od pierwszej minuty pacjent czuje się bezpiecznie i zaopiekowany.',
  },
];

export interface PricingRowItem {
  serviceId: string;
  name: string;
  detail: string;
  priceLabel: string;
  priceGrosze: number;
  isConsultation?: boolean;
}

const PRICING_BY_VARIANT: Record<LandingVariant, PricingRowItem[]> = {
  proktologia: [
    {
      serviceId: 'srv-konsultacja-proktologiczna',
      name: 'Konsultacja proktologiczna',
      detail: 'Wywiad lekarski, delikatne badanie w pozycji bocznej i plan postępowania',
      priceLabel: '400 zł',
      priceGrosze: 40000,
      isConsultation: true,
    },
    {
      serviceId: 'srv-anoskopia',
      name: 'Konsultacja proktologiczna z anoskopią',
      detail: 'Pełna konsultacja z krótkim wziernikowaniem w żelu znieczulającym na miejscu',
      priceLabel: '450 zł',
      priceGrosze: 45000,
    },
    {
      serviceId: 'srv-rektoskopia',
      name: 'Rektoskopia z konsultacją',
      detail: 'Konsultacja z badaniem dolnego odcinka jelita i natychmiastowym omówieniem wyniku',
      priceLabel: '550 zł',
      priceGrosze: 55000,
    },
    {
      serviceId: 'srv-leczenie-hemoroidow-ambulatoryjne',
      name: 'Ambulatoryjne leczenie hemoroidów metodą Barrona (jeden guzek)',
      detail: 'Małoinwazyjne podwiązanie guzka krwawniczego bez pobytu w szpitalu',
      priceLabel: '800 zł',
      priceGrosze: 80000,
    },
    {
      serviceId: 'srv-laserowe-leczenie-hemoroidow',
      name: 'Laserowe leczenie hemoroidów (LHP)',
      detail: 'Zabieg laserowy 1470 nm bez wycinania śluzówki — powrót do domu tego samego dnia',
      priceLabel: '6 000 zł',
      priceGrosze: 600000,
    },
    {
      serviceId: 'srv-laserowe-leczenie-przetoki-okoloodbytniczej',
      name: 'Leczenie przetoki okołoodbytniczej (FiLaC)',
      detail: 'Laserowe zamknięcie kanału przetoki z pełną ochroną mięśni zwieraczy',
      priceLabel: 'od 7 000 zł',
      priceGrosze: 700000,
    },
    {
      serviceId: 'srv-leczenie-szczeliny-odbytu-toksyna-botulinowa',
      name: 'Leczenie szczeliny odbytu toksyną botulinową',
      detail: 'Celowane rozluźnienie zwieracza znoszące bolesny skurcz i przyspieszające gojenie',
      priceLabel: '1 600 zł',
      priceGrosze: 160000,
    },
    {
      serviceId: 'srv-laserowa-plastyka-okolicy-odbytu',
      name: 'Laserowa plastyka okolicy odbytu (usunięcie fałdów okołoodbytniczych)',
      detail: 'Precyzyjne laserowe usunięcie fałdów skórnych w znieczuleniu miejscowym',
      priceLabel: '2 000 zł',
      priceGrosze: 200000,
    },
    {
      serviceId: 'srv-laserowe-leczenie-torbieli-wlosowej',
      name: 'Laserowe leczenie torbieli włosowej (SiLaC)',
      detail: 'Małoinwazyjna laserowa ablacja zatoki pilonidalnej bez szerokiej rany otwartej',
      priceLabel: 'od 6 200 zł',
      priceGrosze: 620000,
    },
    {
      serviceId: 'srv-usuwanie-brodawek-okolicy-odbytu',
      name: 'Usunięcie pojedynczej, małej brodawki okolicy odbytu',
      detail: 'Delikatny zabieg ambulatoryjny w znieczuleniu miejscowym',
      priceLabel: 'od 900 zł',
      priceGrosze: 90000,
    },
    {
      serviceId: 'srv-kontrola-po-zabiegu-proktologicznym',
      name: 'Kontrola po zabiegu proktologicznym',
      detail: 'Ocena prawidłowego gojenia i przekazanie dalszych zaleceń',
      priceLabel: '250 zł',
      priceGrosze: 25000,
    },
  ],
  flebologia: [
    {
      serviceId: 'srv-konsultacja-flebologiczna',
      name: 'Konsultacja flebologiczna',
      detail: 'Wywiad lekarski, ocena kończyn i indywidualny plan postępowania',
      priceLabel: '400 zł',
      priceGrosze: 40000,
      isConsultation: true,
    },
    {
      serviceId: 'srv-usg-doppler-zyl-konczyn',
      name: 'Konsultacja flebologiczna z USG Doppler',
      detail: 'Pełna konsultacja z oceną drożności żył i pracy zastawek w USG Doppler',
      priceLabel: '450 zł',
      priceGrosze: 45000,
    },
    {
      serviceId: 'srv-laseroterapia-naczyniowa',
      name: 'Laserowe leczenie żylaków (EVLT/EVLA)',
      detail: 'Małoinwazyjna laserowa ablacja niewydolnego pnia żylnego w znieczuleniu miejscowym',
      priceLabel: '4 500 zł',
      priceGrosze: 450000,
    },
    {
      serviceId: 'srv-skleroterapia-zylakow',
      name: 'Skleroterapia',
      detail: 'Zamknięcie poszerzonych naczyń i żylaków cienką igłą pod kontrolą USG',
      priceLabel: 'od 800 zł',
      priceGrosze: 80000,
    },
    {
      serviceId: 'srv-mikroflebektomia-piankowa',
      name: 'Mikroflebektomia piankowa',
      detail: 'Małoinwazyjne usunięcie poszerzonych żylaków przez mikronakłucia bez szwów',
      priceLabel: '2 500 zł',
      priceGrosze: 250000,
    },
    {
      serviceId: 'srv-zamykanie-naczynek-nog',
      name: 'Laserowe zamykanie naczynek na nogach (mały obszar)',
      detail: 'Laseroterapia naczyniowa / CLaCS na mały obszar kończyn dolnych',
      priceLabel: 'od 1 000 zł',
      priceGrosze: 100000,
    },
    {
      serviceId: 'srv-zamykanie-naczynek-twarz',
      name: 'Laserowe zamykanie naczynek na twarzy (mały obszar)',
      detail: 'Laserowe zamykanie drobnych naczynek i rumienia na twarzy',
      priceLabel: 'od 500 zł',
      priceGrosze: 50000,
    },
    {
      serviceId: 'srv-kontrola-po-zabiegu-naczyniowym',
      name: 'Kontrola po zabiegu naczyniowym',
      detail: 'Ocena zamkniętych naczyń i postępu gojenia po zabiegu',
      priceLabel: '250 zł',
      priceGrosze: 25000,
    },
  ],
  chirurgia: [
    {
      serviceId: 'srv-konsultacja-chirurgiczna',
      name: 'Konsultacja chirurgiczna',
      detail: 'Ocena zmiany, omówienie zabiegu laserowego lub chirurgicznego i planu gojenia',
      priceLabel: '400 zł',
      priceGrosze: 40000,
      isConsultation: true,
    },
    {
      serviceId: 'srv-usuwanie-znamion-chirurgiczne',
      name: 'Laserowe i chirurgiczne usuwanie zmian skórnych',
      detail: 'Precyzyjne laserowe lub chirurgiczne usunięcie znamion, włókniaków i zmian skórnych',
      priceLabel: 'od 500 zł',
      priceGrosze: 50000,
    },
    {
      serviceId: 'srv-drobne-zabiegi-chirurgiczne',
      name: 'Zabiegi w znieczuleniu miejscowym',
      detail: 'Ambulatoryjne zabiegi jednego dnia bez pobytu w szpitalu',
      priceLabel: 'od 500 zł',
      priceGrosze: 50000,
    },
    {
      serviceId: 'srv-leczenie-wrastajacego-paznokcia',
      name: 'Laserowe opracowanie wrastającego paznokcia z ablacją macierzy',
      detail: 'Laserowa ablacja macierzy w znieczuleniu miejscowym — dużo mniejszy ból po zabiegu',
      priceLabel: 'od 1 000 zł',
      priceGrosze: 100000,
    },
    {
      serviceId: 'srv-usuwanie-torbieli',
      name: 'Usunięcie kaszaka',
      detail: 'Wyłuszczenie kaszaka wraz z torebką ograniczające ryzyko nawrotu',
      priceLabel: 'od 850 zł',
      priceGrosze: 85000,
    },
    {
      serviceId: 'srv-usuwanie-tluszczaka',
      name: 'Usunięcie tłuszczaka',
      detail: 'Precyzyjne wyłuszczenie tłuszczaka w znieczuleniu miejscowym z kontrolą gojenia',
      priceLabel: 'od 950 zł',
      priceGrosze: 95000,
    },
    {
      serviceId: 'srv-kontrola-po-zabiegu-chirurgicznym',
      name: 'Kontrola po zabiegu chirurgicznym',
      detail: 'Ocena gojenia rany, zdjęcie szwów i omówienie wyniku histopatologii',
      priceLabel: '250 zł',
      priceGrosze: 25000,
    },
  ],
  estetyka: [
    {
      serviceId: 'konsultacja-estetyczna-3d',
      name: 'Konsultacja lekarska z analizą skóry 3D (MySkinCode)',
      detail: 'Wielospektralna diagnostyka i indywidualny plan zabiegowy',
      priceLabel: '300 zł',
      priceGrosze: 30000,
      isConsultation: true,
    },
    {
      serviceId: 'srv-zamykanie-naczynek-twarz',
      name: 'Laserowe zamykanie naczynek i redukcja rumienia',
      detail: 'Dobór parametrów do fototypu i wrażliwości skóry',
      priceLabel: 'od 450 zł',
      priceGrosze: 45000,
    },
    {
      serviceId: 'konsultacja-estetyczna-3d',
      name: 'Laser tulowy/pikosekundowy (przebarwienia i odnowa)',
      detail: 'Kwalifikacja lekarska i protokół regeneracji pozabiegowej',
      priceLabel: 'od 900 zł',
      priceGrosze: 90000,
    },
    {
      serviceId: 'konsultacja-estetyczna-3d',
      name: 'Radiofrekwencja mikroigłowa Virtue RF / HIFU',
      detail: 'Ujędrnianie owalu twarzy, szyi lub wybranych obszarów ciała',
      priceLabel: 'od 1 200 zł',
      priceGrosze: 120000,
    },
  ],
};

/**
 * SEKCJA 2 — Przywitanie gospodarza (Dr Jan Bujok) przeniesione ze strony MCML
 */
export function LandingSection2DoctorBujok({
  variant,
  nextSectionAnchor = '#jak-wyglada-wizyta',
}: {
  variant: LandingVariant;
  nextSectionAnchor?: string;
}) {
  const t = THEMES[variant];

  return (
    <section id="gospodarz-jan-bujok" className={`py-10 sm:py-14 ${t.sectionBgAlt}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className={t.card}>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="flex justify-center lg:col-span-4 lg:order-2">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className={`absolute -bottom-3 -right-3 h-full w-full rounded-2xl ${t.frameGlow}`}
                />
                <picture className="relative z-10 block">
                  <source
                    type="image/avif"
                    srcSet="/mcml/assets/dr-bujok-xorsH4I6.avif 360w, /mcml/assets/dr-bujok-DBpKl3Zx.avif 540w, /mcml/assets/dr-bujok-koh_iHaB.avif 720w, /mcml/assets/dr-bujok-B3RaHHhK.avif 1080w"
                    sizes="(min-width: 768px) 288px, 240px"
                  />
                  <source
                    type="image/webp"
                    srcSet="/mcml/assets/dr-bujok-CiB_51ja.webp 360w, /mcml/assets/dr-bujok-B5uKY2YB.webp 540w, /mcml/assets/dr-bujok-DT5LKCWv.webp 720w, /mcml/assets/dr-bujok-CEilbSMf.webp 1080w"
                    sizes="(min-width: 768px) 288px, 240px"
                  />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/mcml/assets/dr-bujok-CEilbSMf.webp"
                    alt="Dr Jan Bujok — chirurg ogólny, proktolog, flebolog"
                    width={288}
                    height={384}
                    loading="eager"
                    decoding="async"
                    className="relative z-10 w-56 sm:w-64 md:w-72 aspect-[3/4] rounded-2xl object-cover shadow-2xl"
                  />
                </picture>
              </div>
            </div>

            <div className="space-y-5 lg:col-span-8 lg:order-1">
              <span className={`inline-block text-xs font-bold uppercase tracking-[0.2em] ${t.kicker}`}>
                02 · PRZYWITANIE GOSPODARZA · TWÓRCA CENTRUM MEDYCYNY LASEROWEJ
              </span>

              <div className="space-y-1">
                <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight ${t.heading}`}>
                  Dr Jan Bujok
                </h2>
                <p className={`text-base sm:text-lg font-medium ${t.accentText}`}>
                  Specjalista chirurgii ogólnej · Proktolog · Flebolog
                </p>
              </div>

              <p className={`text-base sm:text-lg font-medium leading-relaxed ${t.body}`}>
                „{DOCTOR_WELCOME_BY_VARIANT[variant]}”
              </p>

              <p className={`text-sm sm:text-base leading-relaxed ${t.body}`}>
                Twórca Centrum Medycyny Laserowej i modelu opieki <strong>S.C.A.L.E.</strong> — łączy nowoczesne technologie małoinwazyjne z empatią, dyskrecją i partnerską rozmową. Prowadzi autorskie szkolenia dla lekarzy z całego kraju.
              </p>

              <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-1">
                {[
                  { num: '15+', label: 'lat doświadczenia' },
                  { num: '3000+', label: 'zabiegów laserowych' },
                  { num: '100+', label: 'przeszkolonych lekarzy' },
                ].map((stat) => (
                  <div key={stat.label} className={t.statBox}>
                    <div className={`text-2xl sm:text-3xl font-bold ${t.heading}`}>{stat.num}</div>
                    <div className={`mt-1 text-xs ${t.muted}`}>{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a href={nextSectionAnchor} className={t.primaryBtn}>
                  <span>Zobacz, jak wygląda wizyta</span>
                  <ArrowDown className="h-5 w-5" />
                </a>
                <a href="#czym-sie-zajmujemy" className={t.secondaryBtn}>
                  <span>Czym się zajmujemy</span>
                  <ArrowRight className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * SEKCJA 3 — Jak wygląda wizyta? (duże przyciski i czytelne kroki pod telefon, wzorowane na Proktologii)
 */
export function LandingSection3HowVisitLooks({
  variant,
  bottomSlot,
}: {
  variant: LandingVariant;
  bottomSlot?: React.ReactNode;
}) {
  const t = THEMES[variant];
  const cfg = VISIT_STEPS_BY_VARIANT[variant];
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const step = cfg.steps[activeIdx] || cfg.steps[0];

  return (
    <section id="jak-wyglada-wizyta" className={`py-10 sm:py-14 ${t.sectionBgMain}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-6">
        <div className="space-y-2 max-w-2xl">
          <span className={`inline-block text-xs font-bold uppercase tracking-[0.2em] ${t.canvasKicker}`}>
            03 · JAK WYGLĄDA WIZYTA KROK PO KROKU
          </span>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight ${t.canvasHeading}`}>
            {cfg.heading}
          </h2>
          <p className={`text-base leading-relaxed ${t.canvasBody}`}>{cfg.subtitle}</p>
        </div>

        {/* 4 duże przyciski etapów pod kciuk na telefonie */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {cfg.steps.map((s, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={s.num}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`min-h-[68px] rounded-2xl px-5 py-4 text-left text-base sm:text-lg font-bold transition cursor-pointer flex items-center justify-between gap-3 ${
                  active ? t.activeTabBtn : t.inactiveTabBtn
                }`}
              >
                <span>{s.shortBtn}</span>
                <ArrowRight className="h-5 w-5 shrink-0" />
              </button>
            );
          })}
        </div>

        {/* Czytelna karta aktywnego etapu wizyty */}
        <div className={t.card}>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="space-y-3 lg:col-span-8">
              <span className={`inline-block text-xs font-bold uppercase tracking-[0.18em] ${t.kicker}`}>
                ETAP {step.num} Z 04
              </span>
              <h3 className={`text-2xl sm:text-3xl font-semibold leading-snug ${t.heading}`}>
                {step.title}
              </h3>
              <p className={`text-base sm:text-lg leading-relaxed ${t.body}`}>{step.desc}</p>
              <p className={`text-sm font-semibold ${t.accentText}`}>✓ {step.reassurance}</p>
            </div>

            <div className="flex flex-col gap-3.5 lg:col-span-4">
              {activeIdx < cfg.steps.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setActiveIdx((i) => Math.min(cfg.steps.length - 1, i + 1))}
                  className={`${t.primaryBtn} w-full`}
                >
                  <span>Następny etap ({cfg.steps[activeIdx + 1].num})</span>
                  <ArrowRight className="h-5 w-5" />
                </button>
              ) : (
                <a href="#czym-sie-zajmujemy" className={`${t.primaryBtn} w-full`}>
                  <span>Dalej: Czym się zajmujemy</span>
                  <ArrowDown className="h-5 w-5" />
                </a>
              )}
              <Link href={cfg.healingHref} className={`${t.secondaryBtn} w-full`}>
                <span>Aplikacja Bezpieczne gojenie →</span>
              </Link>
            </div>
          </div>
        </div>

        {bottomSlot}
      </div>
    </section>
  );
}

/**
 * SEKCJA 4 — Czym się zajmujemy? (krótko, duże przyciski, duże litery, płynne przełączanie pod telefon)
 */
export function LandingSection4ProfessionalSummary({
  variant,
  extraChildren,
  hideFullPageLink = false,
}: {
  variant: LandingVariant;
  extraChildren?: React.ReactNode;
  hideFullPageLink?: boolean;
}) {
  const t = THEMES[variant];
  const cfg = WHAT_WE_DO_BY_VARIANT[variant];
  const [activeId, setActiveId] = useState<string>(cfg.items[0].id);
  const current = cfg.items.find((x) => x.id === activeId) || cfg.items[0];

  return (
    <section id="czym-sie-zajmujemy" className={`py-10 sm:py-14 ${t.sectionBgAlt}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2 max-w-2xl">
            <span className={`inline-block text-xs font-bold uppercase tracking-[0.2em] ${t.canvasKicker}`}>
              04 · CZYM SIĘ ZAJMUJEMY
            </span>
            <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight ${t.canvasHeading}`}>
              Nowoczesna diagnostyka i zabiegi w skrócie
            </h2>
            <p className={`text-base leading-relaxed ${t.canvasBody}`}>{cfg.subtitle}</p>
          </div>

          {!hideFullPageLink && (
            <Link href={cfg.fullHref} className={`${t.secondaryBtn} shrink-0`}>
              <span>{cfg.fullLabel}</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          )}
        </div>

        {/* 4 duże, odseparowane przyciski pod telefon */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {cfg.items.map((item) => {
            const active = item.id === current.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={`min-h-[68px] rounded-2xl px-5 py-4 text-left text-base sm:text-lg font-bold transition cursor-pointer flex items-center justify-between gap-3 ${
                  active ? t.activeTabBtn : t.inactiveTabBtn
                }`}
              >
                <span>{item.shortBtn}</span>
                <ArrowRight className="h-5 w-5 shrink-0" />
              </button>
            );
          })}
        </div>

        {/* Zwięzła karta wybranej procedury / diagnostyki */}
        <div className={t.card}>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-8">
              <span className={`inline-block rounded-full border px-3.5 py-1 text-xs font-bold uppercase tracking-wider ${t.accentBorder} ${t.accentText}`}>
                {current.badge}
              </span>
              <h3 className={`text-2xl sm:text-3xl font-semibold leading-snug ${t.heading}`}>
                {current.title}
              </h3>
              <ul className={`space-y-2.5 text-base leading-relaxed ${t.body}`}>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className={`mt-1 h-5 w-5 shrink-0 ${t.accentText}`} />
                  <span>{current.bullet1}</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className={`mt-1 h-5 w-5 shrink-0 ${t.accentText}`} />
                  <span>{current.bullet2}</span>
                </li>
              </ul>
              <p className={`text-sm font-semibold ${t.accentText}`}>{current.recovery}</p>
            </div>

            <div className="flex flex-col gap-3.5 lg:col-span-4">
              <a href="#cennik-leczenia" className={`${t.primaryBtn} w-full`}>
                <span>Sprawdź cenę i termin</span>
                <ArrowDown className="h-5 w-5" />
              </a>
              <Link href={current.detailHref} className={`${t.secondaryBtn} w-full`}>
                <span>Szczegółowy opis →</span>
              </Link>
            </div>
          </div>
        </div>

        {extraChildren}
      </div>
    </section>
  );
}

/**
 * SEKCJA 5 — Jak nas znaleźć? (Gdzie się znajdujemy i jak do nas trafić)
 */
export function LandingSection5Location({ variant }: { variant: LandingVariant }) {
  const t = THEMES[variant];

  return (
    <section id="lokalizacja-dojazd" className={`py-10 sm:py-14 ${t.sectionBgMain}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className={t.card}>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-5 lg:col-span-7">
              <span className={`inline-block text-xs font-bold uppercase tracking-[0.2em] ${t.kicker}`}>
                05 · JAK NAS ZNALEŹĆ
              </span>
              <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight ${t.heading}`}>
                Gdzie się znajdujemy i jak do nas trafić?
              </h2>
              <p className={`text-base leading-relaxed ${t.body}`}>
                Zapraszamy do <strong>BM Clinic przy ul. Targowej 44 w Warszawie</strong>. Wizyty planujemy na konkretną godzinę — dyskretnie, bez kolejek i bez konieczności posiadania skierowania.
              </p>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <div className={`${t.subCard} space-y-1.5`}>
                  <div className={`flex items-center gap-2 text-xs font-bold uppercase tracking-wider ${t.kicker}`}>
                    <MapPin className="h-4 w-4 shrink-0" />
                    <span>Adres kliniki</span>
                  </div>
                  <p className={`text-lg font-bold ${t.heading}`}>ul. Targowa 44, Warszawa</p>
                  <p className={`text-xs ${t.muted}`}>BM Clinic · wejście z poziomu parteru/windy</p>
                </div>

                <div className={`${t.subCard} space-y-1.5`}>
                  <div className={`flex items-center gap-2 text-xs font-bold uppercase tracking-wider ${t.kicker}`}>
                    <Clock className="h-4 w-4 shrink-0" />
                    <span>Godziny przyjęć</span>
                  </div>
                  <p className={`text-lg font-bold ${t.heading}`}>Pon.–pt. · 8:00–20:00</p>
                  <p className={`text-xs ${t.muted}`}>Rejestracja bez skierowania</p>
                </div>

                <div className={`${t.subCard} space-y-1.5 sm:col-span-2`}>
                  <div className={`flex items-center gap-2 text-xs font-bold uppercase tracking-wider ${t.kicker}`}>
                    <Car className="h-4 w-4 shrink-0" />
                    <span>Parking i komunikacja miejska</span>
                  </div>
                  <p className={`text-sm leading-relaxed ${t.body}`}>
                    Bezpłatny parking dla pacjentów pod kliniką oraz szybki dojazd metrem (stacja Dworzec Wileński — 4 min pieszo) i tramwajami wzdłuż ul. Targowej.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=ul.+Targowa+44+Warszawa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={t.primaryBtn}
                >
                  <MapPin className="h-5 w-5" />
                  <span>Otwórz nawigację Google Maps ↗</span>
                </a>
                <a href="tel:+48510432361" className={t.secondaryBtn}>
                  <Phone className="h-5 w-5" />
                  <span>+48 510 432 361</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#d4af37]/40 bg-[#080706] p-3 shadow-2xl space-y-3">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=ul.+Targowa+44+Warszawa"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Mapa dojazdu ze złotą pinezką 3D do BM Clinic przy ul. Targowej 44 w Warszawie"
                  className="group relative block overflow-hidden rounded-xl"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/brand/maps/targowa-44-obsidian-gold.webp?v=7"
                    alt="Mapa dojazdu do BM Clinic przy ul. Targowej 44 w Warszawie"
                    width={1200}
                    height={680}
                    className="h-60 w-full object-cover will-change-transform [backface-visibility:hidden] transition-transform duration-[1350ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                  />
                </a>
                <div className="flex items-center justify-between px-1.5 text-xs font-semibold text-[#e8dcc2]">
                  <span className="inline-flex items-center gap-1.5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/brand/maps/gold-pin-3d.svg?v=7" alt="" width={16} height={16} className="h-4 w-4 object-contain" />
                    <span>Metro Dworzec Wileński (4 min)</span>
                  </span>
                  <span className="text-[#e7c667]">Bezpłatny parking P</span>
                </div></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * SEKCJA 6 — „Pląsające opinie” pacjentów o dr. Janie Bujoku (umieszczone bezpośrednio PRZED cennikiem!)
 */
export function LandingSection6FloatingReviews({ variant }: { variant: LandingVariant }) {
  const t = THEMES[variant];
  const isDarkVariant = variant === 'proktologia';
  const isEstetyka = variant === 'estetyka';

  return (
    <section
      id="opinie-pacjentow"
      className={`relative py-12 sm:py-16 overflow-hidden ${t.sectionBgAlt}`}
    >
      <style>{`
        @keyframes bmLpReviewsMarqueeX {
          from { transform: translate3d(0, 0, 0); }
          to { transform: translate3d(-50%, 0, 0); }
        }
        @keyframes bmLpDriftA {
          0%, 100% { transform: translateY(0px) rotate(-1.6deg); }
          50% { transform: translateY(-14px) rotate(1.6deg); }
        }
        @keyframes bmLpDriftB {
          0%, 100% { transform: translateY(-11px) rotate(1.75deg); }
          50% { transform: translateY(5px) rotate(-1.5deg); }
        }
        @keyframes bmLpDriftC {
          0%, 100% { transform: translateY(4px) rotate(-1.4deg); }
          50% { transform: translateY(-13px) rotate(1.7deg); }
        }
        .bm-lp-reviews-marquee {
          overflow: hidden;
          width: 100%;
          padding: 26px 0 30px;
          -webkit-mask-image: linear-gradient(90deg, transparent, #000 5%, #000 95%, transparent);
          mask-image: linear-gradient(90deg, transparent, #000 5%, #000 95%, transparent);
        }
        .bm-lp-reviews-track {
          display: flex;
          width: max-content;
          animation: bmLpReviewsMarqueeX 62s linear infinite;
          will-change: transform;
        }
        .bm-lp-reviews-marquee:hover .bm-lp-reviews-track,
        .bm-lp-reviews-marquee:hover .bm-lp-review-card,
        .bm-lp-reviews-marquee:focus-within .bm-lp-reviews-track,
        .bm-lp-reviews-marquee:focus-within .bm-lp-review-card {
          animation-play-state: paused;
        }
        .bm-lp-reviews-set {
          display: flex;
          flex-shrink: 0;
          gap: 24px;
          padding-right: 24px;
          align-items: stretch;
        }
        .bm-lp-review-card {
          position: relative;
          overflow: hidden;
          flex: 0 0 auto;
          width: min(365px, 84vw);
          animation-name: bmLpDriftA;
          animation-duration: 3.6s;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
          will-change: transform;
          transition: border-color 0.28s ease, box-shadow 0.28s ease;
        }
        .bm-lp-review-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 16px;
          right: 16px;
          height: 3px;
          border-radius: 0 0 9999px 9999px;
          background: linear-gradient(90deg, transparent 0%, #F59E0B 24%, #FACC15 50%, #F59E0B 76%, transparent 100%);
          pointer-events: none;
        }
        .bm-lp-review-card::after {
          content: "";
          position: absolute;
          top: -42px;
          right: -42px;
          width: 132px;
          height: 132px;
          border-radius: 9999px;
          background: radial-gradient(circle, rgba(250, 204, 21, 0.20) 0%, rgba(250, 204, 21, 0) 72%);
          pointer-events: none;
        }
        .bm-lp-review-card--dark {
          background: linear-gradient(155deg, rgba(40, 32, 16, 0.92) 0%, rgba(16, 22, 30, 0.95) 55%, rgba(9, 15, 22, 0.98) 100%);
          border: 1px solid rgba(250, 204, 21, 0.45);
          box-shadow:
            0 20px 44px -14px rgba(0, 0, 0, 0.68),
            0 0 28px -10px rgba(250, 204, 21, 0.25),
            inset 0 1px 0 rgba(254, 240, 138, 0.32);
        }
        .bm-lp-review-card--dark:hover {
          border-color: rgba(250, 204, 21, 0.88);
          box-shadow:
            0 24px 50px -12px rgba(0, 0, 0, 0.75),
            0 0 36px -6px rgba(250, 204, 21, 0.38),
            inset 0 1px 0 rgba(254, 240, 138, 0.48);
        }
        .bm-lp-review-card--light {
          background: linear-gradient(158deg, #FFFDF5 0%, #FFF8E1 52%, #FFFFFF 100%);
          border: 1.5px solid rgba(234, 179, 8, 0.52);
          box-shadow:
            0 20px 42px -16px rgba(161, 98, 7, 0.22),
            0 6px 16px -6px rgba(234, 179, 8, 0.16),
            inset 0 1px 0 rgba(255, 255, 255, 0.96);
        }
        .bm-lp-review-card--light:hover {
          border-color: rgba(217, 119, 6, 0.82);
          box-shadow:
            0 24px 48px -14px rgba(161, 98, 7, 0.28),
            0 8px 22px -6px rgba(250, 204, 21, 0.28),
            inset 0 1px 0 rgba(255, 255, 255, 1);
        }
        .bm-lp-review-card--adaptive {
          background: color-mix(in srgb, var(--card) 88%, #FACC15 12%);
          border: 1.5px solid rgba(234, 179, 8, 0.55);
          box-shadow:
            0 20px 44px -16px rgba(161, 98, 7, 0.24),
            0 0 26px -10px rgba(250, 204, 21, 0.24),
            inset 0 1px 0 rgba(254, 240, 138, 0.35);
        }
        .bm-lp-review-card--adaptive:hover {
          border-color: rgba(250, 204, 21, 0.88);
        }
        .bm-lp-gold-star-dark {
          fill: #FACC15;
          color: #FACC15;
          filter: drop-shadow(0 0 6px rgba(250, 204, 21, 0.55));
        }
        .bm-lp-gold-star-light {
          fill: #FACC15;
          color: #D97706;
          filter: drop-shadow(0 1px 3px rgba(217, 119, 6, 0.35));
        }
        .bm-lp-reviews-set .bm-lp-review-card:nth-child(2n) {
          animation-name: bmLpDriftB;
          animation-duration: 4.3s;
          animation-delay: -1.7s;
        }
        .bm-lp-reviews-set .bm-lp-review-card:nth-child(3n) {
          animation-name: bmLpDriftC;
          animation-duration: 3.3s;
          animation-delay: -2.8s;
        }
        .bm-lp-reviews-set .bm-lp-review-card:nth-child(4n) {
          animation-name: bmLpDriftA;
          animation-duration: 4.7s;
          animation-delay: -0.9s;
        }
        .bm-lp-reviews-set .bm-lp-review-card:nth-child(5n) {
          animation-name: bmLpDriftC;
          animation-duration: 4.0s;
          animation-delay: -2.2s;
        }
        @media (prefers-reduced-motion: reduce) {
          .bm-lp-reviews-track,
          .bm-lp-review-card {
            animation: none !important;
          }
        }
        [data-static-motion='true'] .bm-lp-reviews-track,
        [data-static-motion='true'] .bm-lp-review-card {
          animation: none !important;
        }
      `}</style>

      {/* Subtle golden hairline dividers & warm spotlight behind the reviews band */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FACC15]/45 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#FACC15]/40 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: isDarkVariant
            ? 'radial-gradient(ellipse 72% 55% at 50% 56%, rgba(250, 204, 21, 0.09) 0%, rgba(250, 204, 21, 0.025) 48%, transparent 78%)'
            : 'radial-gradient(ellipse 72% 55% at 50% 56%, rgba(250, 204, 21, 0.13) 0%, rgba(254, 243, 199, 0.06) 50%, transparent 78%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 space-y-3 text-center">
        <span className={`inline-block text-xs font-bold uppercase tracking-[0.2em] ${t.canvasKicker}`}>
          06 · OPINIE PACJENTÓW
        </span>
        <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight ${t.canvasHeading}`}>
          Co mówią pacjenci po wizycie u dr. Jana Bujoka
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <div
            className={`inline-flex items-center gap-2.5 rounded-full border px-4.5 py-2 text-xs sm:text-sm font-semibold shadow-sm ${
              isDarkVariant
                ? 'border-[#FACC15]/50 bg-[#1e1a0f]/90 text-[#FEF08A] shadow-[0_0_24px_-8px_rgba(250,204,21,0.4)]'
                : isEstetyka
                ? 'border-[#EAB308]/55 bg-[var(--card)] text-[var(--ink)]'
                : 'border-[#EAB308]/55 bg-gradient-to-r from-[#FFFDF2] via-[#FEF9C3]/75 to-[#FFFDF2] text-[#713F12] shadow-[0_8px_22px_-10px_rgba(202,138,4,0.35)]'
            }`}
          >
            <span className="flex items-center gap-0.5" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((idx) => (
                <Star
                  key={idx}
                  className={`h-4 w-4 ${isDarkVariant ? 'bm-lp-gold-star-dark' : 'bm-lp-gold-star-light'}`}
                />
              ))}
            </span>
            <strong className={isDarkVariant ? 'text-[#FDE047]' : isEstetyka ? t.heading : 'text-[#854D0E]'}>
              5.0 / 5
            </strong>
            <span className={isDarkVariant ? 'text-[#FDE68A]/85' : isEstetyka ? t.muted : 'text-[#92400E]/90'}>
              · ponad 325 zweryfikowanych opinii (ZnanyLekarz.pl)
            </span>
          </div>
        </div>
      </div>

      <div className="bm-lp-reviews-marquee relative z-10 mt-3" aria-label="Opinie pacjentów o dr Janie Bujoku">
        <div className="bm-lp-reviews-track">
          {[0, 1].map((dupIndex) => (
            <div
              key={dupIndex}
              className="bm-lp-reviews-set"
              aria-hidden={dupIndex === 1 ? 'true' : undefined}
            >
              {VERIFIED_REVIEWS.map((rev) => (
                <blockquote
                  key={`${dupIndex}-${rev.name}-${rev.date}`}
                  className={`bm-lp-review-card ${
                    isDarkVariant
                      ? 'bm-lp-review-card--dark'
                      : isEstetyka
                      ? 'bm-lp-review-card--adaptive'
                      : 'bm-lp-review-card--light'
                  } flex flex-col justify-between gap-4 rounded-3xl p-6 text-left`}
                >
                  {/* Subtle decorative quote mark */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none select-none absolute top-3 right-5 font-serif text-6xl leading-none ${
                      isDarkVariant ? 'text-[#FACC15]/16' : 'text-[#D97706]/16'
                    }`}
                  >
                    “
                  </span>

                  <div className="relative z-10 space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-0.5" aria-hidden="true">
                          {[0, 1, 2, 3, 4].map((s) => (
                            <Star
                              key={s}
                              className={`h-4 w-4 ${isDarkVariant ? 'bm-lp-gold-star-dark' : 'bm-lp-gold-star-light'}`}
                            />
                          ))}
                        </div>
                        <span
                          className={`rounded-full border px-2 py-0.5 text-[10.5px] font-bold tracking-wide ${
                            isDarkVariant
                              ? 'border-[#FACC15]/45 bg-[#FACC15]/15 text-[#FDE047]'
                              : 'border-[#F59E0B]/45 bg-[#FEF3C7] text-[#92400E]'
                          }`}
                        >
                          5.0
                        </span>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${
                          isDarkVariant
                            ? 'border-[#FACC15]/30 bg-[#FACC15]/10 text-[#FDE68A]'
                            : 'border-[#EAB308]/40 bg-[#FEF9C3]/80 text-[#854D0E]'
                        }`}
                      >
                        <ShieldCheck className="h-3 w-3 shrink-0" />
                        Zweryfikowana
                      </span>
                    </div>
                    <p
                      className={`text-base leading-relaxed italic ${
                        isDarkVariant ? 'text-[#FAF5E8]' : isEstetyka ? t.body : 'text-[#242038]'
                      }`}
                    >
                      „{rev.text}”
                    </p>
                  </div>
                  <footer
                    className={`relative z-10 flex items-center gap-3 border-t pt-3.5 text-xs ${
                      isDarkVariant ? 'border-[#FACC15]/20' : 'border-[#EAB308]/25'
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border font-bold ${
                        isDarkVariant
                          ? 'border-[#FACC15]/55 bg-gradient-to-br from-[#FACC15]/28 to-[#B45309]/25 text-[#FEF08A]'
                          : 'border-[#EAB308]/60 bg-gradient-to-br from-[#FEF08A] to-[#FDE047]/60 text-[#713F12]'
                      }`}
                    >
                      {rev.name.charAt(0)}
                    </span>
                    <div>
                      <div className={`font-bold text-sm ${isDarkVariant ? 'text-[#FFFBEB]' : t.heading}`}>
                        {rev.name}
                      </div>
                      <div className={isDarkVariant ? 'text-[#FDE68A]/75' : t.muted}>
                        {rev.procedure} · {rev.date}
                      </div>
                    </div>
                  </footer>
                </blockquote>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * SEKCJA 7 — Przejrzysta informacja z cenami leczenia (duże, czytelne przyciski pod telefon)
 */
export function LandingSection7Pricing({
  variant,
  suppressSalesCta = false,
}: {
  variant: LandingVariant;
  suppressSalesCta?: boolean;
}) {
  const t = THEMES[variant];
  const rows = PRICING_BY_VARIANT[variant];
  const { addItem } = useCart();
  const router = useRouter();

  const handlePayOnline = (row: PricingRowItem) => {
    addItem({
      serviceId: row.serviceId,
      name: row.name,
      priceGrosze: row.priceGrosze,
    });
    router.push('/sklep/koszyk');
  };

  return (
    <section id="cennik-leczenia" className={`py-10 sm:py-14 ${t.sectionBgMain}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2 max-w-2xl">
            <span className={`inline-block text-xs font-bold uppercase tracking-[0.2em] ${t.canvasKicker}`}>
              07 · CENY KONSULTACJI I LECZENIA
            </span>
            <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight ${t.canvasHeading}`}>
              Przejrzyste koszty leczenia
            </h2>
            <p className={`text-base leading-relaxed ${t.canvasBody}`}>
              Dokładny plan oraz całkowity koszt zabiegu lekarz potwierdza zawsze podczas konsultacji i badania — bez zaskoczeń i bez ukrytych opłat.
            </p>
          </div>

          {!suppressSalesCta && (
            <Link href="/cennik" className={`${t.secondaryBtn} shrink-0`}>
              <CreditCard className="h-5 w-5" />
              <span>Pełny cennik online →</span>
            </Link>
          )}
        </div>

        {suppressSalesCta ? (
          <div className="rounded-2xl border-2 border-rose-700 bg-rose-50 p-5 text-sm font-semibold text-rose-950">
            Zaznaczono objawy pilne/alarmowe — planowa rezerwacja i płatności online zostały wyłączone na rzecz pilnej pomocy medycznej.
          </div>
        ) : (
          <div className={`${t.card} space-y-3`}>
            <div className="divide-y divide-current/10">
              {rows.map((row) => (
                <div
                  key={row.name}
                  className="py-4 first:pt-0 last:pb-0 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"
                >
                  <div className="space-y-1 max-w-xl">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className={`text-lg sm:text-xl font-semibold ${t.heading}`}>{row.name}</h3>
                      {row.isConsultation && (
                        <span className={`rounded-full border px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider ${t.accentBorder} ${t.accentText}`}>
                          Pierwszy krok
                        </span>
                      )}
                    </div>
                    <p className={`text-sm ${t.muted}`}>{row.detail}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 shrink-0">
                    <span className={`text-2xl font-bold min-w-[120px] lg:text-right ${t.heading}`}>
                      {row.priceLabel}
                    </span>
                    <Link
                      href={`/rezerwacja?serviceId=${encodeURIComponent(row.serviceId)}`}
                      className={t.primaryBtn}
                    >
                      <Calendar className="h-5 w-5" />
                      <span>Zapisz się</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => handlePayOnline(row)}
                      className={t.secondaryBtn}
                    >
                      <ShoppingBag className="h-5 w-5" />
                      <span>Zapłać online</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {variant === 'flebologia' && (
              <p className={`pt-3 border-t border-current/10 text-xs ${t.muted}`}>
                * Ceny orientacyjne z katalogu roboczego BM Clinic — opłacenie wizyty nie zastępuje kwalifikacji lekarskiej do zabiegu.
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

/**
 * STOPKA LANDING PAGE — Odesłanie do formularza kontaktowego + zapis online + zapłata online
 */
export function LandingFooterContactBookPay({
  variant,
  defaultServiceId,
  defaultServiceName,
  defaultPriceGrosze,
  prefilledTopic = '',
  suppressSalesCta = false,
}: {
  variant: LandingVariant;
  defaultServiceId: string;
  defaultServiceName: string;
  defaultPriceGrosze: number;
  prefilledTopic?: string;
  suppressSalesCta?: boolean;
}) {
  const t = THEMES[variant];
  const { addItem } = useCart();
  const router = useRouter();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState(prefilledTopic);
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'ok' | 'err'>('idle');
  const [feedback, setFeedback] = useState('');

  React.useEffect(() => {
    if (prefilledTopic) {
      setMessage(prefilledTopic);
    }
  }, [prefilledTopic]);

  async function handleContactSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || phone.trim().length < 7) {
      setStatus('err');
      setFeedback('Podaj imię oraz poprawny numer telefonu.');
      return;
    }
    if (!consent) {
      setStatus('err');
      setFeedback('Zaznacz zgodę na poufny kontakt telefoniczny.');
      return;
    }
    setSubmitting(true);
    setStatus('idle');
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          specialty: variant,
          topic: message.trim() || `Landing Page: ${defaultServiceName}`,
          consentAccepted: true,
        }),
      });
      if (!res.ok) throw new Error('lead error');
      setStatus('ok');
      setFeedback('Dziękujemy — koordynator BM Clinic oddzwoni dyskretnie w godzinach pracy recepcji.');
      setName('');
      setPhone('');
    } catch {
      setStatus('err');
      setFeedback('Nie udało się wysłać formularza. Zadzwoń bezpośrednio: +48 510 432 361.');
    } finally {
      setSubmitting(false);
    }
  }

  function handleDirectPayOnline() {
    addItem({
      serviceId: defaultServiceId,
      name: defaultServiceName,
      priceGrosze: defaultPriceGrosze,
    });
    router.push('/sklep/koszyk');
  }

  return (
    <footer id="umow-konsultacje" className={`pt-12 pb-16 sm:pt-16 sm:pb-20 ${t.sectionBgAlt}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
        <div className={t.card}>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="space-y-5 lg:col-span-5">
              <span className={`inline-block text-xs font-bold uppercase tracking-[0.2em] ${t.kicker}`}>
                KONTAKT · ZAPIS ONLINE · ZAPŁATA ONLINE
              </span>
              <h2 className={`text-3xl sm:text-4xl font-semibold leading-tight ${t.heading}`}>
                Umów wizytę lub zostaw kontakt
              </h2>
              <p className={`text-base leading-relaxed ${t.body}`}>
                Wybierz dogodny termin online, opłać konsultację elektronicznie lub skorzystaj z formularza kontaktowego.
              </p>

              {!suppressSalesCta && (
                <div className="flex flex-col gap-4 pt-1">
                  <Link
                    href={`/rezerwacja?serviceId=${encodeURIComponent(defaultServiceId)}`}
                    className={`${t.primaryBtn} w-full`}
                  >
                    <Calendar className="h-5 w-5" />
                    <span>Zapisz się online na wizytę</span>
                  </Link>

                  <button
                    type="button"
                    onClick={handleDirectPayOnline}
                    className={`${t.secondaryBtn} w-full`}
                  >
                    <CreditCard className="h-5 w-5" />
                    <span>
                      Dokonaj zapłaty online ({(defaultPriceGrosze / 100).toFixed(0)} zł · BLIK / Przelewy24)
                    </span>
                  </button>

                  <Link href="/kontakt" className={`${t.secondaryBtn} w-full`}>
                    <span>Pełny formularz kontaktowy →</span>
                  </Link>
                </div>
              )}

              <div className={`${t.subCard} space-y-1 text-sm`}>
                <div className={`font-bold ${t.heading}`}>BM Clinic · ul. Targowa 44, Warszawa</div>
                <div className={t.muted}>
                  Telefon:{' '}
                  <a href="tel:+48510432361" className="font-bold underline">
                    +48 510 432 361
                  </a>{' '}
                  (Pon–Pt 8:00–20:00)
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form onSubmit={handleContactSubmit} className={`${t.subCard} space-y-4 p-6 sm:p-8`}>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-current/10 pb-3">
                  <h3 className={`text-xl sm:text-2xl font-semibold ${t.heading}`}>
                    Formularz kontaktowy
                  </h3>
                  <span className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider ${t.kicker}`}>
                    <ShieldCheck className="h-4 w-4" />
                    Poufne oddzwonienie
                  </span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block space-y-1.5">
                    <span className={`text-sm font-semibold ${t.body}`}>Imię *</span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jak mamy się zwracać?"
                      className={t.inputClass}
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <span className={`text-sm font-semibold ${t.body}`}>Numer telefonu *</span>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+48 000 000 000"
                      className={t.inputClass}
                    />
                  </label>
                </div>

                <label className="block space-y-1.5">
                  <span className={`text-sm font-semibold ${t.body}`}>
                    Wybrany objaw lub pytanie (opcjonalnie)
                  </span>
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Np. dogodna pora rozmowy lub pytanie przed wizytą"
                    className={t.inputClass}
                  />
                </label>

                <label className={`flex items-start gap-3 text-xs sm:text-sm leading-relaxed ${t.body} cursor-pointer`}>
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-1 h-5 w-5 shrink-0 rounded"
                  />
                  <span>
                    Wyrażam zgodę na poufny kontakt telefoniczny w celu udzielenia odpowiedzi i umówienia wizyty zgodnie z{' '}
                    <Link href="/polityka-prywatnosci" className="underline font-semibold">
                      Polityką prywatności
                    </Link>
                    .
                  </span>
                </label>

                {status !== 'idle' && (
                  <div
                    role="status"
                    className={`rounded-xl border p-3.5 text-sm font-medium flex items-center gap-2 ${
                      status === 'ok'
                        ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-700 dark:text-emerald-200'
                        : 'border-rose-500/50 bg-rose-500/15 text-rose-700 dark:text-rose-200'
                    }`}
                  >
                    <CheckCircle2 className="h-5 w-5 shrink-0" />
                    <span>{feedback}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className={`${t.primaryBtn} w-full disabled:opacity-60`}
                >
                  <span>{submitting ? 'Wysyłanie zgłoszenia…' : 'Wyślij formularz kontaktowy'}</span>
                  <ArrowRight className="h-5 w-5" />
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className={`flex flex-wrap items-center justify-between gap-4 border-t border-current/15 pt-6 text-xs ${t.muted}`}>
          <span>© 2026 BM Clinic · Dr Jan Bujok · ul. Targowa 44, Warszawa</span>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/" className="hover:underline">
              Strona główna
            </Link>
            <Link href="/rezerwacja" className="hover:underline font-semibold">
              Zapis online
            </Link>
            <Link href="/cennik" className="hover:underline font-semibold">
              Zapłać online
            </Link>
            <Link href="/kontakt" className="hover:underline">
              Formularz kontaktowy
            </Link>
            <Link href="/polityka-prywatnosci" className="hover:underline">
              Polityka prywatności
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
