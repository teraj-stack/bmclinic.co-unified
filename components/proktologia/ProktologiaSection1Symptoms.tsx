'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  CircleDot,
  Clock,
  Droplets,
  ExternalLink,
  Flame,
  Lock,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Zap,
} from 'lucide-react';

interface SymptomItem {
  id: string;
  num: string;
  label: string;
  headline: string;
  description: string;
  clarifierQuestion: string;
  clarifierOptions: string[];
  icon: 'drop' | 'zap' | 'circle' | 'flame' | 'dot' | 'leak';
}

const SYMPTOMS: SymptomItem[] = [
  {
    id: 'krwawienie',
    num: '01',
    label: 'Krwawienie',
    headline: 'Krew po wypróżnieniu nie zawsze oznacza hemoroidy.',
    description:
      'Najpierw spokojnie ustalamy źródło objawu. Konsultacja i delikatne badanie pozwalają wykluczyć inne przyczyny oraz dobrać leczenie bez zbędnej zwłoki.',
    clarifierQuestion: 'Jak wygląda krwawienie?',
    clarifierOptions: [
      'Jasna krew na papierze',
      'Ślad krwi w toalecie po wypróżnieniu',
      'Krew z towarzyszącym bólem lub pieczeniem',
      'Nawracające krwawienia od dłuższego czasu',
    ],
    icon: 'drop',
  },
  {
    id: 'bol',
    num: '02',
    label: 'Ból',
    headline: 'Ostry ból przy wypróżnieniu wymaga delikatnej diagnozy.',
    description:
      'Dolegliwości bólowe bardzo często wynikają ze szczeliny odbytu lub zakrzepu brzeżnego. Stosujemy żel znieczulający i dobieramy zakres badania tak, aby nie nasilać bólu.',
    clarifierQuestion: 'Kiedy pojawia się ból?',
    clarifierOptions: [
      'W trakcie wypróżniania',
      'Utrzymuje się kilka godzin po wypróżnieniu',
      'Pojawił się nagle wraz z wyczuwalnym guzkiem',
      'Nasila się podczas siedzenia',
    ],
    icon: 'zap',
  },
  {
    id: 'swiad',
    num: '03',
    label: 'Świąd',
    headline: 'Uporczywy świąd bywa sygnałem podrażnienia lub choroby hemoroidalnej.',
    description:
      'Zamiast długiego stosowania przypadkowych maści bez recepty, lekarz spokojnie ocenia okolicę odbytu i wskazuje bezpośrednią przyczynę dolegliwości.',
    clarifierQuestion: 'Kiedy świąd dokucza najbardziej?',
    clarifierOptions: [
      'Wieczorem i w nocy',
      'Po wypróżnieniu lub higienie',
      'Po długim siedzeniu lub wysiłku',
      'Przewlekle przez większość dnia',
    ],
    icon: 'circle',
  },
  {
    id: 'pieczenie',
    num: '04',
    label: 'Pieczenie',
    headline: 'Pieczenie często towarzyszy mikrourazom śluzówki.',
    description:
      'Krótka, bezbolesna ocena pomaga odróżnić podrażnienie naskórka od szczeliny lub stanu zapalnego wymagającego celowanego leczenia.',
    clarifierQuestion: 'Co nasila uczucie pieczenia?',
    clarifierOptions: [
      'Wypróżnianie',
      'Mycie lub środki pielęgnacyjne',
      'Długotrwałe siedzenie',
      'Trudno jednoznacznie określić',
    ],
    icon: 'flame',
  },
  {
    id: 'guzek',
    num: '05',
    label: 'Guzek lub obrzęk',
    headline: 'Wyczuwalny guzek nie musi oznaczać dużej operacji.',
    description:
      'Może dotyczyć hemoroidów, zakrzepicy brzeżnej lub drobnego fałdu skórnego. Po ocenie lekarza dobieramy najłagodniejszą skuteczną metodę 1-dnia.',
    clarifierQuestion: 'Jak zachowuje się guzek?',
    clarifierOptions: [
      'Pojawił się nagle i jest tkliwy',
      'Wysuwa się podczas wypróżniania',
      'Stopniowo się powiększa',
      'Jest obecny od dawna bez ostrego bólu',
    ],
    icon: 'dot',
  },
  {
    id: 'wyciek',
    num: '06',
    label: 'Wyciek',
    headline: 'Wydzielina lub wilgoć wymaga spokojnego sprawdzenia.',
    description:
      'Podczas jednej konsultacji wykluczamy stan zapalny, przetokę okołoodbytniczą lub torbiel włosową, planując dyskretne leczenie oszczędzające zwieracze.',
    clarifierQuestion: 'Jaki charakter ma wydzielina?',
    clarifierOptions: [
      'Śluzowa wilgoć na bieliźnie',
      'Treść surowicza lub ropna',
      'Podbarwiona krwią',
      'Okresowe sączenie z niewielkiego ujścia',
    ],
    icon: 'leak',
  },
];

const ALARM_WARNING =
  'Obfite krwawienie, omdlenie, czarny smolisty stolec, gorączka z bolesnym obrzękiem lub nagły bardzo silny ból wymagają pilnej oceny lekarskiej.';

function SymptomIcon({ type }: { type: SymptomItem['icon'] }) {
  switch (type) {
    case 'drop':
      return <Droplets className="h-6 w-6 shrink-0 text-[#8cf7e8]" />;
    case 'zap':
      return <Zap className="h-6 w-6 shrink-0 text-[#8cf7e8]" />;
    case 'circle':
      return <CircleDot className="h-6 w-6 shrink-0 text-[#8cf7e8]" />;
    case 'flame':
      return <Flame className="h-6 w-6 shrink-0 text-[#8cf7e8]" />;
    case 'dot':
      return <Sparkles className="h-6 w-6 shrink-0 text-[#8cf7e8]" />;
    case 'leak':
    default:
      return <Droplets className="h-6 w-6 shrink-0 text-[#8cf7e8]" />;
  }
}

export default function ProktologiaSection1Symptoms() {
  const [selectedId, setSelectedId] = useState<string>('krwawienie');
  const [clarifierIndex, setClarifierIndex] = useState<number | null>(null);

  const activeSymptom = SYMPTOMS.find((item) => item.id === selectedId) ?? SYMPTOMS[0];

  const handleSelectSymptom = (symptomId: string) => {
    setSelectedId(symptomId);
    setClarifierIndex(null);
  };

  return (
    <section
      id="w-czym-pomoc"
      className="relative overflow-hidden border-b border-[#9be4de]/15 bg-[#092027]/72 py-12 sm:py-16 lg:py-20"
    >
      <div className="prok-grid-bg pointer-events-none absolute inset-0 opacity-65" aria-hidden />
      <svg
        viewBox="0 0 520 360"
        className="pointer-events-none absolute -top-8 right-0 h-80 w-auto opacity-45 sm:h-96"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="prokFullHeroOrb" cx="52%" cy="48%" r="50%">
            <stop offset="0%" stopColor="#8cf7e8" stopOpacity="0.38" />
            <stop offset="55%" stopColor="#1c7c86" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#092027" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="280" cy="170" r="165" fill="url(#prokFullHeroOrb)" />
        <circle
          cx="280"
          cy="170"
          r="112"
          fill="none"
          stroke="#8cf7e8"
          strokeOpacity="0.22"
          strokeWidth="1.4"
          strokeDasharray="5 7"
        />
        <circle
          cx="280"
          cy="170"
          r="68"
          fill="none"
          stroke="#8cf7e8"
          strokeOpacity="0.34"
          strokeWidth="1.6"
        />
      </svg>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#98efe4]">
              <span className="h-px w-8 bg-[#8cf7e8]/65" aria-hidden />
              <span>01 · W CZYM MOGĘ DZIŚ POMÓC? · PROKTOLOGIA</span>
            </div>

            <h2 className="font-serif text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.06]">
              Łatwiej rozpocząć rozmowę.
            </h2>

            <p className="max-w-xl text-base leading-relaxed text-[#cbece7]/90 sm:text-lg">
              Wybierz objaw, który Cię dotyczy. Pomożemy go spokojnie nazwać, zrozumieć i zaplanować
              dyskretny następny krok z lekarzem.
            </p>

            {/* 6 czytelnych przycisków objawów — 1:1 układ, opisy, animacje i podświetlenia z Landing Page */}
            <div className="prok-lp-symptom-grid">
              {SYMPTOMS.map((item) => {
                const isActive = item.id === selectedId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectSymptom(item.id)}
                    className={`prok-lp-symptom-btn ${isActive ? 'is-active' : ''}`}
                  >
                    <div className="flex items-center gap-4 min-w-0 flex-1">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#8cf7e8]/35 bg-[#06181e]/85">
                        <SymptomIcon type={item.icon} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="prok-lp-symptom-label">{item.label}</span>
                        <span className="mt-1 block text-xs font-medium text-[#98efe4]/85">
                          {isActive ? 'Aktywny objaw' : 'Wybierz objaw →'}
                        </span>
                      </div>
                    </div>
                    <ArrowRight className="h-6 w-6 shrink-0 text-[#8cf7e8]" />
                  </button>
                );
              })}
            </div>

            <div className="prok-lp-cta-row">
              <Link
                href="/rezerwacja?serviceId=srv-konsultacja-proktologiczna"
                className="bm-consultation-btn prok-lp-cta-btn"
              >
                <span>Umów wizytę</span>
                <span aria-hidden="true">↗</span>
              </Link>
              <a
                href="/proktologia/objawy"
                target="_blank"
                rel="noopener noreferrer"
                className="prok-glow-pill prok-lp-cta-btn"
              >
                <span>Otwórz aplikację z objawami</span>
                <ExternalLink className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Prawa karta merytoryczna wybranego objawu — 1:1 z Landing Page */}
          <div className="lg:col-span-5">
            <div className="prok-detail-panel rounded-3xl p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between border-b border-[#9be4de]/20 pb-4">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8eeae0]">
                  WYBRANY OBJAW · {activeSymptom.num}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8cf7e8]/45 bg-[#06181e] px-3.5 py-1 text-xs font-bold text-[#8cf7e8]">
                  <Stethoscope className="h-3.5 w-3.5" />
                  {activeSymptom.label}
                </span>
              </div>

              <div className="space-y-3">
                <h3 className="font-serif text-2xl font-semibold leading-snug text-white sm:text-3xl">
                  {activeSymptom.headline}
                </h3>
                <p className="text-base leading-relaxed text-[#cbece7]/90">
                  {activeSymptom.description}
                </p>
              </div>

              <div className="rounded-2xl border border-[#8cf7e8]/25 bg-[#05161a]/85 p-4 space-y-1.5">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8cf7e8]">
                  ZNIECZULENIE WIEDZĄ
                </p>
                <p className="text-sm leading-relaxed text-[#d7f3ef]/90">
                  Rozumiesz każdy etap rozmowy i delikatnego badania jeszcze zanim przekroczysz próg
                  gabinetu przy ul. Targowej 44 w Warszawie.
                </p>
              </div>

              <div className="space-y-2.5 pt-1">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#98efe4]">
                  {activeSymptom.clarifierQuestion}
                </p>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {activeSymptom.clarifierOptions.map((optText, idx) => {
                    const checked = clarifierIndex === idx;
                    return (
                      <button
                        key={optText}
                        type="button"
                        onClick={() => setClarifierIndex(idx)}
                        className={`min-h-[54px] rounded-2xl border px-4 py-3 text-left text-sm font-bold transition cursor-pointer flex items-center justify-between gap-2 ${
                          checked
                            ? 'border-2 border-[#8cf7e8] bg-[#164e59] text-white'
                            : 'border-[#9be4de]/30 bg-[#05161a]/90 text-[#eef8f7] hover:border-[#8cf7e8]/65'
                        }`}
                      >
                        <span>{optText}</span>
                        {checked && <CheckCircle2 className="h-4 w-4 shrink-0 text-[#8cf7e8]" />}
                      </button>
                    );
                  })}
                </div>
                <div className="rounded-xl border border-amber-400/40 bg-amber-950/35 px-3.5 py-2.5 text-xs text-amber-100/95">
                  <strong className="text-amber-200">Pilna ocena: </strong>
                  {ALARM_WARNING}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 border-t border-[#9be4de]/15 pt-6 text-xs uppercase tracking-[0.18em] text-[#b4ded8]/90 sm:grid-cols-3">
          <div className="flex items-center gap-2.5">
            <Lock className="h-4 w-4 text-[#8cf7e8]" />
            <span>Pełna dyskrecja i komfort</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Clock className="h-4 w-4 text-[#8cf7e8]" />
            <span>Krótkie terminy bez skierowania</span>
          </div>
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-4 w-4 text-[#8cf7e8]" />
            <span>Małoinwazyjne metody laserowe</span>
          </div>
        </div>
      </div>
    </section>
  );
}
