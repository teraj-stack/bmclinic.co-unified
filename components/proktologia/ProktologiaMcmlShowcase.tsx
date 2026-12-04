'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Activity,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Download,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

interface ProkMethod {
  id: string;
  badge: string;
  name: string;
  tagline: string;
  highlights: string[];
  indication: string;
  recovery: string;
  mcmlHref: string;
  prepHref?: string;
  postHref?: string;
  pdfHref?: string;
  pdfLabel?: string;
}

const PROK_METHODS: ProkMethod[] = [
  {
    id: 'szczelina',
    badge: 'Ostra i przewlekła · Od farmakoterapii do lasera',
    name: 'Szczelina odbytu',
    tagline: 'Skuteczne leczenie bolesnego pęknięcia śluzówki kanału odbytu — od terapii rozluźniającej po metody małoinwazyjne.',
    highlights: [
      'Rozróżnienie szczeliny ostrej (świeżej) i przewlekłej przed wyborem leczenia',
      'Delikatne badanie ze znieczuleniem miejscowym bez nasilania bólu',
      'Dobór celowanej farmakoterapii lub zabiegu zmniejszającego napięcie zwieracza',
    ],
    indication: 'Ostry, kłujący ból podczas wypróżnienia i po nim, niewielkie krwawienie jasnoczerwoną krwią.',
    recovery: 'Regulacja rytmu wypróżnień, stopniowe ustępowanie dolegliwości bólowych i ochrona błony śluzowej.',
    mcmlHref: '/mcml/leczenie/szczelina',
  },
  {
    id: 'filac',
    badge: '93% skuteczności · 100% ochrony zwieraczy · 1470 nm',
    name: 'Przetoka odbytu — Laser FiLaC',
    tagline: 'Małoinwazyjna ablacja kanału przetoki włóknem radialnym w 4 precyzyjnych etapach.',
    highlights: [
      'Identyfikacja kanału → wprowadzenie włókna → ablacja laserem 1470 nm → zamknięcie i gojenie',
      'Pełna ochrona mięśni zwieraczy i funkcji trzymania',
      'Zabieg 30–60 minut w znieczuleniu miejscowym lub krótkim dożylnym',
    ],
    indication: 'Przetoki okołoodbytnicze z nawracającym wyciekiem, podrażnieniem lub po wcześniejszym ropniu.',
    recovery: 'Powrót do domu tego samego dnia, prosta higiena ambulatoryjna i szybki powrót do aktywności.',
    mcmlHref: '/mcml/leczenie/filac',
    prepHref: '/mcml/dla-pacjenta/przygotowanie-filac',
    postHref: '/mcml/dla-pacjenta/zalecenia-po-filac',
    pdfHref: '/mcml/ebooks/FiLaC-Infografika.pdf',
    pdfLabel: 'Infografika FiLaC (PDF)',
  },
  {
    id: 'torbiel-pilonidalna',
    badge: 'Osobny opis schorzenia · Sinus pilonidalis',
    name: 'Torbiel pilonidalna — co to jest i skąd się bierze?',
    tagline: 'Przewlekły stan zapalny w okolicy kości ogonowej wywołany wrastaniem włosów pod skórę — zanim zdecydujesz o metodzie leczenia.',
    highlights: [
      'Tworzy się kanał podskórny (zatoka włosowa), który może nawracająco ropieć i tworzyć bolesny guzek',
      'Rozróżniamy stan ostry (ropień — wymaga nacięcia i drenażu) oraz postać przewlekłą kwalifikowaną do zamknięcia zatoki',
      'Objawy alarmowe wymagające pilnej oceny: gorączka > 38°C, tętniący ból i wydzielina ropna',
    ],
    indication: 'Guzek lub otwór skórny w szparze międzypośladkowej, ból przy siedzeniu, okresowe sączenie.',
    recovery: 'Po opanowaniu stanu ostrego dobierana jest docelowa metoda zamknięcia kanału (np. SiLaC).',
    mcmlHref: '/mcml/leczenie/silac',
  },
  {
    id: 'silac',
    badge: '90% skuteczności · 20–30 min · 1470 nm',
    name: 'Laser SiLaC — Zabieg zamknięcia torbieli pilonidalnej',
    tagline: 'Małoinwazyjna ablacja kanału zatoki włosowej w znieczuleniu miejscowym bez rozległego wycinania.',
    highlights: [
      'Cztery precyzyjne etapy w 20–30 min (cały pobyt ok. 2 h, powrót do domu tego samego dnia)',
      'Minimalny ból pooperacyjny (oceniany na 2–3/10) bez otwartej rozległej rany',
      'Powrót do pracy biurowej po ok. 2–3 dniach, fizycznej po 7–10 dniach',
    ],
    indication: 'Przewlekła torbiel pilonidalna w fazie spokojnej po wcześniejszym badaniu proktologicznym.',
    recovery: 'Krótka rekonwalescencja ambulatoryjna wraz z checklistą przygotowania i zaleceń pozabiegowych.',
    mcmlHref: '/mcml/leczenie/silac',
    prepHref: '/mcml/dla-pacjenta/przygotowanie-silac',
    postHref: '/mcml/dla-pacjenta/zalecenia-po-silac',
  },
  {
    id: 'anusitis',
    badge: 'Świąd · Pieczenie · Dyskomfort',
    name: 'Zapalenie odbytu (Anusitis)',
    tagline: 'Celowana diagnostyka i leczenie stanu zapalnego kanału odbytu zanim przerodzi się w powikłania.',
    highlights: [
      'Ustalenie rzeczywistego źródła świądu, pieczenia i wilgoci',
      'Spokojna terapia farmakologiczna i odbudowa bariery śluzówkowo-skórnej',
      'Eliminacja nawracających zaostrzeń przy użyciu dobrze dobranych zaleceń domowych',
    ],
    indication: 'Przewlekły świąd, pieczenie lub uczucie podrażnienia okolicy odbytu.',
    recovery: 'Łagodzenie objawów w pierwszych dniach terapii i jasne wskazówki pielęgnacyjne.',
    mcmlHref: '/mcml/leczenie/anusitis',
  },
  {
    id: 'faldy',
    badge: 'Plicae perianales · Estetyka i higiena',
    name: 'Fałdy brzeżne okolicy odbytu',
    tagline: 'Wariant anatomiczny czy przeszkoda higieniczna? Wyjaśniamy spokojnie bez oceniania.',
    highlights: [
      'Różnicowanie po ciąży, przebytej zakrzepicy brzeżnej lub przewlekłym parciu',
      'Kiedy zmiana jest wyłącznie cechą anatomiczną, a kiedy warto rozważyć drobny zabieg',
      'Dyskretna kwalifikacja ambulatoryjna w znieczuleniu miejscowym',
    ],
    indication: 'Wyczuwalne miękkie fałdki skóry brzeżnej utrudniające higienę lub budzące niepokój.',
    recovery: 'Brak potrzeby hospitalizacji i szybkie gojenie przy ewentualnym usunięciu.',
    mcmlHref: '/mcml/dla-pacjenta/faldy-odbytu',
  },
  {
    id: 'spazm',
    badge: 'Dno miednicy · M. puborectalis',
    name: 'Przewlekły ból — Spazm mięśnia łonowo-odbytniczego',
    tagline: 'Diagnostyka głębokiego bólu bez widocznej zmiany skórnej — od rozpoznania po plan terapii.',
    highlights: [
      'Ocena nadmiernego napięcia mięśni dna miednicy (m. puborectalis)',
      'Indywidualny plan leczenia przy współpracy fizjoterapeutycznej i lekarskiej',
      'Uporządkowanie objawów towarzyszących trudnemu bólowi przewlekłemu',
    ],
    indication: 'Nawracający, głęboki ból odbytu lub miednicy mniejszej o niejasnej dotąd przyczynie.',
    recovery: 'Ukierunkowana terapia rozluźniająca mięśnie dna miednicy.',
    mcmlHref: '/mcml/leczenie/spazm-lonowoodbytniczy',
  },
  {
    id: 'lhp',
    badge: 'Zabieg laserowy 20–40 min · Bez skalpela',
    name: 'Procedura laserowa LHP krok po kroku',
    tagline: 'Od przyjęcia w strefie komfortu, przez działanie lasera, aż po powrót do domu tego samego dnia.',
    highlights: [
      'Krok 1: Przyjęcie i komfort → Krok 2: Działanie lasera (20–40 min) → Krok 3: Wyjście do domu',
      'Oś powrotu do sprawności: Dzień 0–3 dom, Dzień 4–7 praca, Tydzień 2–4 pełna aktywność',
      'Wsparcie ergonomii (podnóżek, dieta bogatoresztkowa, precyzyjne leki)',
    ],
    indication: 'Pacjenci zakwalifikowani podczas konsultacji proktologicznej do leczenia laserowego LHP.',
    recovery: 'Powrót do domu tego samego dnia oraz kompletna checklista przygotowania i zaleceń.',
    mcmlHref: '/mcml/leczenie/lhp',
    prepHref: '/mcml/dla-pacjenta/przygotowanie-lhp',
    postHref: '/mcml/dla-pacjenta/zalecenia-po-lhp',
  },
];

const PROK_WIEDZA_ITEMS = [
  {
    tag: 'FAQ · Lekarz odpowiada',
    title: 'Wizyta u proktologa — najczęstsze pytania',
    desc: 'Jak wygląda badanie, czy trzeba się specjalnie przygotowywać i jak przebiega rozmowa.',
    href: '/mcml/dla-pacjenta/proktolog-faq',
  },
  {
    tag: 'Checklista przed zabiegiem',
    title: 'Przygotowanie do LHP, FiLaC i SiLaC',
    desc: 'Dieta, leki, higiena oraz co zabrać ze sobą na zabieg laserowy jednego dnia.',
    href: '/mcml/dla-pacjenta/przygotowanie-filac',
  },
  {
    tag: 'Rekonwalescencja',
    title: 'Zalecenia po zabiegach FiLaC, SiLaC i LHP',
    desc: 'Pielęgnacja pozabiegowa krok po kroku oraz objawy wymagające kontaktu z kliniką.',
    href: '/mcml/dla-pacjenta/zalecenia-po-filac',
  },
  {
    tag: 'Narzędzie pacjenta',
    title: 'Dziennik objawów i Quiz ryzyka (9 pytań)',
    desc: 'Uporządkuj objawy (ból, krwawienie, wyciek) przed wejściem do gabinetu.',
    href: '/mcml/dla-pacjenta/dziennik-hemoroidy',
  },
  {
    tag: 'Kompendium EBM',
    title: 'Profilaktyka, ergonomia i dieta (EBM)',
    desc: 'Dowody naukowe na temat pracy jelit, nawyków w toalecie i profilaktyki nawrotów.',
    href: '/mcml/dla-pacjenta/ebm-hemoroidy',
  },
  {
    tag: 'Infografiki PDF',
    title: 'FiLaC Infografika & FAQ (PDF)',
    desc: 'Gotowe materiały edukacyjne z Bazy MCML do pobrania lub obejrzenia offline.',
    href: '/mcml/ebooks/FiLaC-Infografika.pdf',
  },
];

export default function ProktologiaMcmlShowcase() {
  const [sectionTab, setSectionTab] = useState<'metody' | 'wiedza'>('metody');
  const [activeId, setActiveId] = useState<string>('szczelina');
  const active = PROK_METHODS.find((m) => m.id === activeId) ?? PROK_METHODS[0];

  return (
    <section
      id="metody-proktologii-mcml"
      className="prok-tactile-shell relative overflow-hidden rounded-[28px] p-6 sm:p-9 text-[#f2f8f7] space-y-7"
    >
      <div className="relative z-10 flex flex-wrap items-end justify-between gap-4 border-b border-[#5ef2df]/20 pb-5">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#5ef2df]">
            <Activity className="h-4 w-4" />
            Zaadoptowano z Bazy MCML · Proktologia (Szczelina, FiLaC, SiLaC, Anusitis, Fałdy, Spazm)
          </div>
          <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-4xl font-normal text-white">
            Wszystkie schorzenia i procedury proktologiczne
          </h2>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist">
          <button
            type="button"
            onClick={() => setSectionTab('metody')}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
              sectionTab === 'metody'
                ? 'bg-[#5ef2df] text-[#041d22]'
                : 'border border-[#5ef2df]/35 bg-[#092b32]/60 text-[#d8f7f3] hover:bg-[#0e3c45]'
            }`}
          >
            Schorzenia i Metody (8)
          </button>
          <button
            type="button"
            onClick={() => setSectionTab('wiedza')}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
              sectionTab === 'wiedza'
                ? 'bg-[#5ef2df] text-[#041d22]'
                : 'border border-[#5ef2df]/35 bg-[#092b32]/60 text-[#d8f7f3] hover:bg-[#0e3c45]'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            Wiedza, Przygotowanie &amp; PDF
          </button>
        </div>
      </div>

      {sectionTab === 'wiedza' ? (
        <div className="relative z-10 space-y-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {PROK_WIEDZA_ITEMS.map((item) => (
              <a
                key={item.title}
                href={item.href}
                className="prok-detail-panel group rounded-2xl p-5 flex flex-col justify-between gap-3 transition hover:border-[#5ef2df]"
              >
                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#5ef2df]">
                    {item.tag}
                  </span>
                  <h3 className="text-lg font-medium text-white group-hover:text-[#5ef2df] transition">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#a8ceca]">{item.desc}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#5ef2df]">
                  Otwórz w MCML <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </a>
            ))}
          </div>

          <div className="prok-detail-panel flex flex-wrap items-center justify-between gap-3 rounded-2xl p-5">
            <div className="text-sm text-[#c7e6e2]">
              Dodatkowe artykuły i materiały PDF czekają także w głównym centrum wiedzy BM Clinic.
            </div>
            <Link href="/strefa-pacjenta" className="prok-glow-pill is-primary">
              <span>Otwórz Strefę Pacjenta (Wiedza) →</span>
            </Link>
          </div>
        </div>
      ) : (
        <div className="relative z-10 space-y-6">
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {PROK_METHODS.map((m) => {
              const isSelected = m.id === activeId;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setActiveId(m.id)}
                  className={`prok-glass-btn !p-3.5 ${isSelected ? 'is-active' : ''}`}
                >
                  <div className="text-left">
                    <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#5ef2df]">
                      {m.id.toUpperCase()}
                    </div>
                    <div className="mt-0.5 text-sm font-medium text-white leading-snug">
                      {m.name.split(' — ')[0]}
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#9eece2]" />
                </button>
              );
            })}
          </div>

          <div className="prok-detail-panel rounded-2xl p-6 space-y-5">
            <div className="space-y-2">
              <span className="inline-block rounded-full border border-[#5ef2df]/35 bg-[#5ef2df]/10 px-3 py-0.5 text-[11px] font-semibold text-[#5ef2df]">
                {active.badge}
              </span>
              <h3 className="font-[family-name:var(--font-fraunces)] text-2xl font-normal text-white">
                {active.name}
              </h3>
              <p className="text-sm text-[#c7e6e2]">{active.tagline}</p>
            </div>

            <ul className="space-y-2 text-sm text-[#eefaf8]">
              {active.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5ef2df]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="grid gap-3 sm:grid-cols-2 border-t border-[#5ef2df]/20 pt-4 text-xs">
              <div className="rounded-xl border border-white/10 bg-black/25 p-3.5 space-y-1">
                <div className="font-semibold uppercase tracking-wider text-[#5ef2df]">Kiedy się zgłosić?</div>
                <p className="text-[#b5d6d2] leading-relaxed">{active.indication}</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-black/25 p-3.5 space-y-1">
                <div className="font-semibold uppercase tracking-wider text-[#5ef2df]">Rekonwalescencja</div>
                <p className="text-[#b5d6d2] leading-relaxed">{active.recovery}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <Link href="/rezerwacja?serviceId=srv-konsultacja-proktologiczna" className="prok-glow-pill is-primary">
                <Calendar className="h-3.5 w-3.5" />
                <span>Umów konsultację proktologiczną</span>
              </Link>
              <a href={active.mcmlHref} className="prok-glow-pill">
                <span>Pełny opis (MCML)</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
              {active.prepHref && (
                <a href={active.prepHref} className="prok-glow-pill">
                  <ClipboardCheck className="h-3.5 w-3.5" />
                  <span>Przygotowanie</span>
                </a>
              )}
              {active.postHref && (
                <a href={active.postHref} className="prok-glow-pill">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Zalecenia po</span>
                </a>
              )}
              {active.pdfHref && active.pdfLabel && (
                <a href={active.pdfHref} target="_blank" rel="noopener noreferrer" className="prok-glow-pill">
                  <Download className="h-3.5 w-3.5" />
                  <span>{active.pdfLabel}</span>
                </a>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#9ec4bf]">
            <Sparkles className="h-4 w-4 text-[#5ef2df]" />
            <span>Szczegółowa tematyka hemoroidów pozostała wyłączona z tego widoku zgodnie z Twoją dyspozycją.</span>
          </div>
        </div>
      )}
    </section>
  );
}
