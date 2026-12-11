'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Droplets,
  Zap,
  Sparkles,
  Flame,
  CircleDot,
  Waves,
  ArrowRight,
  FileText,
  Calendar,
  AlertTriangle,
  CheckCircle2,
  X,
  ArrowLeft,
} from 'lucide-react';

interface SymptomData {
  id: string;
  label: string;
  headline: string;
  description: string;
  clarifierQuestion: string;
  clarifierOptions: string[];
  recommendedAction: string;
  protocolHref: string;
  protocolLabel: string;
  icon: 'drop' | 'zap' | 'sparkle' | 'flame' | 'circle' | 'waves';
}

const SYMPTOMS: SymptomData[] = [
  {
    id: 'krwawienie',
    label: 'Krwawienie',
    headline: 'Krew po wypróżnieniu nie zawsze oznacza hemoroidy.',
    description:
      'Jasnoczerwona krew na papierze lub w toalecie najczęściej wiąże się z hemoroidami albo szczeliną odbytu, ale zawsze wymaga spokojnej, delikatnej oceny anoskopowej, aby wykluczyć inne przyczyny.',
    clarifierQuestion: 'Jak wygląda krwawienie?',
    clarifierOptions: [
      'Jasna krew na papierze toaletowym',
      'Ślad krwi w toalecie po wypróżnieniu',
      'Krew z towarzyszącym ostrym bólem',
      'Nawracające krwawienia od dłuższego czasu',
    ],
    recommendedAction: 'Konsultacja proktologiczna z delikatną anoskopią (bez lewatywy)',
    protocolHref: '/uslugi/proktologia/laserowe-leczenie-hemoroidow',
    protocolLabel: 'Laserowe leczenie hemoroidów (LHP)',
    icon: 'drop',
  },
  {
    id: 'bol',
    label: 'Ból',
    headline: 'Ostry ból przy wypróżnieniu wymaga delikatnej diagnozy.',
    description:
      'Piekący, ostry ból podczas lub po wypróżnieniu najczęściej wskazuje na szczelinę odbytu lub zakrzep brzeżny. Badanie odbywa się w żelu znieczulającym i jest ograniczone do niezbędnego minimum.',
    clarifierQuestion: 'Kiedy pojawia się ból?',
    clarifierOptions: [
      'W trakcie wypróżniania',
      'Utrzymuje się kilka godzin po wypróżnieniu',
      'Nagły ból z wyczuwalnym twardym guzkiem',
      'Nasila się podczas siedzenia',
    ],
    recommendedAction: 'Delikatna konsultacja z oceną szczeliny lub zakrzepu brzeżnego',
    protocolHref: '/uslugi/proktologia/leczenie-szczeliny-odbytu-toksyna-botulinowa',
    protocolLabel: 'Leczenie szczeliny odbytu (toksyna botulinowa)',
    icon: 'zap',
  },
  {
    id: 'swiad',
    label: 'Świąd',
    headline: 'Przewlekły świąd okolicy odbytu ma zazwyczaj konkretną przyczynę.',
    description:
      'Może wynikać z podrażnienia skóry, powiększonych fałdów brzeżnych, hemoroidów lub sączenia śluzu. Właściwe rozpoznanie pozwala dobrać leczenie zamiast wielomiesięcznych maści bez efektu.',
    clarifierQuestion: 'Kiedy świąd jest najbardziej dokuczliwy?',
    clarifierOptions: [
      'Wieczorem lub w nocy',
      'Po wypróżnieniu lub myciu',
      'Towarzyszy mu wilgotność okolicy odbytu',
      'Utrzymuje się mimo stosowania maści z apteki',
    ],
    recommendedAction: 'Konsultacja proktologiczna i ocena skóry oraz kanału odbytu',
    protocolHref: '/uslugi/proktologia/laserowa-plastyka-okolicy-odbytu',
    protocolLabel: 'Laserowa plastyka okolicy odbytu',
    icon: 'sparkle',
  },
  {
    id: 'pieczenie',
    label: 'Pieczenie',
    headline: 'Pieczenie często towarzyszy podrażnieniu śluzówki lub szczelinie.',
    description:
      'Uczucie pieczenia po toalecie lub długim siedzeniu bywa objawem stanu zapalnego, mikropęknięć śluzówki albo wczesnych hemoroidów. Szybka diagnostyka przynosi trwałą ulgę.',
    clarifierQuestion: 'Co nasila pieczenie?',
    clarifierOptions: [
      'Wypróżnienie lub zaparcia',
      'Długie siedzenie (praca, jazda autem)',
      'Ostre potrawy lub kawa',
      'Towarzyszy mu lekkie krwawienie',
    ],
    recommendedAction: 'Spokojna konsultacja z doborem leczenia miejscowego lub zabiegowego',
    protocolHref: '/uslugi/proktologia/konsultacja-proktologiczna',
    protocolLabel: 'Konsultacja proktologiczna',
    icon: 'flame',
  },
  {
    id: 'guzek',
    label: 'Guzek',
    headline: 'Wyczuwalny guzek warto ocenić, zanim zacznie bardziej boleć.',
    description:
      'Guzek przy odbycie to najczęściej zakrzep brzeżny, wypadający hemoroid, fałd skórny lub brodawka. Krótkie badanie od razu daje jasną odpowiedź, czy wystarczy leczenie zachowawcze, czy szybki zabieg.',
    clarifierQuestion: 'Jaki jest ten guzek?',
    clarifierOptions: [
      'Pojawił się nagle i jest bolesny',
      'Miękki fałd skórny utrudniający higienę',
      'Wysuwa się przy wypróżnieniu',
      'Wyczuwalna drobna zmiana skórna / brodawka',
    ],
    recommendedAction: 'Konsultacja proktologiczna z kwalifikacją do laserowego usunięcia guzka lub brodawki',
    protocolHref: '/uslugi/proktologia/laserowe-leczenie-hemoroidow',
    protocolLabel: 'Laserowe usuwanie guzka / brodawki',
    icon: 'circle',
  },
  {
    id: 'wyciek',
    label: 'Wyciek',
    headline: 'Nawracające sączenie lub brudzenie bielizny wymaga sprawdzenia przetoki.',
    description:
      'Śluzowy lub ropny wyciek oraz nawracający dyskomfort w jednym punkcie bardzo często wskazują na przetokę okołoodbytniczą lub torbiel włosową. Nowoczesne metody laserowe (FiLaC / SiLaC) chronią zwieracze.',
    clarifierQuestion: 'Co obserwujesz najczęściej?',
    clarifierOptions: [
      'Okresowe sączenie i brudzenie bielizny',
      'Nawracający bolesny obrzęk w tym samym miejscu',
      'Dyskomfort w okolicy kości ogonowej (torbiel)',
      'Wyciek po wcześniejszym nacięciu ropnia',
    ],
    recommendedAction: 'Kwalifikacja proktologiczna do laserowego zamknięcia przetoki (FiLaC) lub torbieli (SiLaC)',
    protocolHref: '/uslugi/proktologia/laserowe-leczenie-przetoki-okoloodbytniczej',
    protocolLabel: 'Laserowe leczenie przetoki (FiLaC)',
    icon: 'waves',
  },
];

function SymptomGlyph({ type, active }: { type: SymptomData['icon']; active: boolean }) {
  const cls = `h-6 w-6 shrink-0 transition ${active ? 'text-[#5cf2e2] drop-shadow-[0_0_8px_rgba(92,242,226,0.75)]' : 'text-[#7fd9d4]'}`;
  switch (type) {
    case 'drop':
      return <Droplets className={cls} />;
    case 'zap':
      return <Zap className={cls} />;
    case 'sparkle':
      return <Sparkles className={cls} />;
    case 'flame':
      return <Flame className={cls} />;
    case 'circle':
      return <CircleDot className={cls} />;
    case 'waves':
      return <Waves className={cls} />;
  }
}

export default function ProktologiaSymptomApp() {
  const [activeId, setActiveId] = useState<string>('krwawienie');
  const [selectedClarifier, setSelectedClarifier] = useState<number | null>(null);
  const [infoPanel, setInfoPanel] = useState<'none' | 'visit' | 'laser' | 'urgent'>('none');

  const active = SYMPTOMS.find((s) => s.id === activeId) ?? SYMPTOMS[0];

  const handleSelectSymptom = (id: string) => {
    setActiveId(id);
    setSelectedClarifier(null);
    setInfoPanel('none');
  };

  return (
    <div
      className="relative z-[2] min-h-screen text-[#e8f8f7] overflow-x-hidden"
      style={{
        background:
          'radial-gradient(ellipse 75% 45% at 50% 18%, rgba(20, 128, 122, 0.24) 0%, rgba(5, 30, 36, 0.45) 58%, transparent 100%)',
      }}
    >
      <style>{`
        .symp-grid-bg {
          background-image:
            linear-gradient(rgba(92, 242, 226, 0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(92, 242, 226, 0.06) 1px, transparent 1px);
          background-size: 38px 38px;
          mask-image: radial-gradient(ellipse 70% 55% at 50% 24%, #000 15%, transparent 80%);
          -webkit-mask-image: radial-gradient(ellipse 70% 55% at 50% 24%, #000 15%, transparent 80%);
        }
        .symp-glass-btn {
          position: relative;
          background: linear-gradient(155deg, rgba(34, 96, 102, 0.42) 0%, rgba(12, 42, 48, 0.72) 55%, rgba(7, 25, 30, 0.88) 100%);
          border: 1px solid rgba(128, 232, 224, 0.34);
          box-shadow:
            inset 0 1.5px 0 rgba(196, 252, 248, 0.32),
            inset 0 -3px 10px rgba(2, 12, 16, 0.6),
            0 12px 26px -8px rgba(0, 0, 0, 0.72);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          transition: transform 0.16s ease, border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
        }
        .symp-glass-btn::before {
          content: '';
          position: absolute;
          top: -1px;
          left: 18%;
          right: 18%;
          height: 2px;
          background: linear-gradient(90deg, transparent, rgba(130, 250, 238, 0.85), transparent);
          opacity: 0.6;
          border-radius: 999px;
          pointer-events: none;
        }
        .symp-glass-btn:hover {
          transform: translateY(-1.5px);
          border-color: rgba(114, 248, 235, 0.68);
          box-shadow:
            inset 0 1.5px 0 rgba(215, 255, 252, 0.5),
            0 14px 30px -8px rgba(0, 0, 0, 0.78),
            0 0 22px rgba(46, 230, 198, 0.26);
        }
        .symp-glass-btn.is-active {
          background: linear-gradient(145deg, rgba(46, 170, 158, 0.52) 0%, rgba(16, 78, 82, 0.82) 55%, rgba(9, 44, 48, 0.94) 100%);
          border-color: rgba(120, 252, 238, 0.85);
          box-shadow:
            inset 0 2px 0 rgba(220, 255, 252, 0.65),
            inset 0 -3px 10px rgba(2, 16, 20, 0.5),
            0 0 28px rgba(52, 238, 214, 0.38),
            0 14px 30px -8px rgba(0, 0, 0, 0.78);
        }
        .symp-row-card {
          background: linear-gradient(180deg, rgba(20, 62, 68, 0.45) 0%, rgba(9, 31, 36, 0.78) 100%);
          border: 1px solid rgba(128, 232, 224, 0.26);
          box-shadow:
            inset 0 1px 0 rgba(190, 248, 244, 0.22),
            0 10px 24px -8px rgba(0, 0, 0, 0.65);
          backdrop-filter: blur(14px);
          transition: border-color 0.18s ease, background 0.18s ease;
        }
        .symp-row-card:hover {
          border-color: rgba(114, 248, 235, 0.55);
          background: linear-gradient(180deg, rgba(28, 82, 90, 0.55) 0%, rgba(12, 42, 48, 0.85) 100%);
        }
        @keyframes holoPulse {
          0%, 100% { opacity: 0.86; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.015); }
        }
        .holo-anatomy {
          animation: holoPulse 5.2s ease-in-out infinite;
        }
      `}</style>

      {/* Subtle holographic grid */}
      <div className="symp-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 py-6 sm:py-10">
        {/* Top bar */}
        <header className="flex items-center justify-between gap-3 pb-6">
          <Link
            href="/proktologia"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#9de6e0] hover:text-white transition"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>BM Clinic · Proktologia</span>
          </Link>
          <Link
            href="/rezerwacja?serviceId=srv-konsultacja-proktologiczna"
            className="inline-flex items-center gap-2 rounded-full border border-[#72f8eb]/65 bg-[#0a2c32]/80 px-4 py-2 text-xs sm:text-sm font-semibold text-[#e6fffd] shadow-[0_0_20px_rgba(46,230,198,0.28)] transition hover:bg-[#10444d]"
          >
            <Calendar className="h-4 w-4 text-[#5cf2e2]" />
            Umów wizytę
          </Link>
        </header>

        <div className="grid gap-8 lg:grid-cols-12 items-start">
          {/* LEFT / MAIN APP COLUMN — EXACT MATCH TO UPLOADED MOCKUP */}
          <div className="lg:col-span-6 space-y-5">
            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-[0.26em] text-[#66d8d0]">
                PROKTOLOGIA
              </div>
              <h1 className="font-[family-name:var(--font-fraunces)] text-4xl sm:text-5xl font-medium text-white tracking-tight">
                Co Cię niepokoi?
              </h1>
              <p className="text-sm sm:text-base text-[#b8dedb] leading-relaxed max-w-md">
                Wskaż objaw, który Cię dotyczy, aby sprawdzić możliwe przyczyny i dalsze kroki.
              </p>
            </div>

            {/* Exact Holographic Cyan-Emerald Colon Illustration */}
            <div className="relative mx-auto flex items-center justify-center py-1">
              <div
                className="pointer-events-none absolute h-44 w-72 rounded-full blur-3xl"
                style={{ background: 'radial-gradient(circle, rgba(46,230,210,0.28) 0%, transparent 72%)' }}
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/proktologia-colon-holo.webp"
                alt="Holograficzna wizualizacja jelita grubego — Proktologia BM Clinic"
                className="holo-anatomy relative z-10 w-full max-w-[440px] h-auto rounded-2xl mix-blend-screen select-none pointer-events-none"
                style={{
                  maskImage: 'radial-gradient(ellipse 78% 76% at 50% 50%, #000 56%, transparent 100%)',
                  WebkitMaskImage: 'radial-gradient(ellipse 78% 76% at 50% 50%, #000 56%, transparent 100%)',
                }}
              />
            </div>

            {/* 2x3 Luminous Frosted-Glass Symptom Buttons */}
            <div className="grid grid-cols-2 gap-3.5" role="tablist" aria-label="Objawy proktologiczne">
              {SYMPTOMS.map((item) => {
                const isActive = item.id === active.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectSymptom(item.id)}
                    className={`symp-glass-btn rounded-2xl px-4 py-4 flex items-center justify-between gap-2 text-left ${
                      isActive ? 'is-active' : ''
                    }`}
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <SymptomGlyph type={item.icon} active={isActive} />
                      <span className="text-sm sm:text-base font-medium text-white truncate">
                        {item.label}
                      </span>
                    </span>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 ${isActive ? 'text-[#8cfef2]' : 'text-[#89cbc7]'}`}
                    />
                  </button>
                );
              })}
            </div>

            {/* 2 Wide Frosted Action Rows */}
            <div className="space-y-3 pt-1">
              <button
                type="button"
                onClick={() => setInfoPanel(infoPanel === 'visit' ? 'none' : 'visit')}
                className="symp-row-card w-full rounded-2xl px-5 py-4 flex items-center justify-between gap-4 text-left"
              >
                <div className="flex items-center gap-3.5">
                  <FileText className="h-5 w-5 text-[#72f0e4] shrink-0" />
                  <div>
                    <div className="text-sm sm:text-base font-semibold text-white">Przebieg wizyty</div>
                    <div className="text-xs text-[#9bd1ce]">Krok po kroku</div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-[#89cbc7]" />
              </button>

              <button
                type="button"
                onClick={() => setInfoPanel(infoPanel === 'laser' ? 'none' : 'laser')}
                className="symp-row-card w-full rounded-2xl px-5 py-4 flex items-center justify-between gap-4 text-left"
              >
                <div className="flex items-center gap-3.5">
                  <Sparkles className="h-5 w-5 text-[#72f0e4] shrink-0" />
                  <div>
                    <div className="text-sm sm:text-base font-semibold text-white">Nowoczesne techniki</div>
                    <div className="text-xs text-[#9bd1ce]">Laser • Małoinwazyjnie</div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-[#89cbc7]" />
              </button>
            </div>

            {/* Bottom Urgent / Alarm Card */}
            <div className="relative overflow-hidden rounded-2xl border border-[#80e8e0]/30 bg-gradient-to-r from-[#0e3239]/95 via-[#123d46]/90 to-[#0e2d3a]/90 p-5 shadow-[0_14px_32px_-10px_rgba(0,0,0,0.7)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/proktologia-urgent-flare.webp"
                alt=""
                aria-hidden="true"
                className="pointer-events-none select-none absolute right-0 top-0 h-full w-[44%] object-cover mix-blend-screen opacity-95"
                style={{
                  maskImage: 'linear-gradient(to right, transparent 0%, #000 35%)',
                  WebkitMaskImage: 'linear-gradient(to right, transparent 0%, #000 35%)',
                }}
              />
              <div className="relative z-10 space-y-2 max-w-[66%]">
                <h2 className="font-[family-name:var(--font-fraunces)] text-xl sm:text-2xl font-medium text-white leading-snug">
                  Kiedy warto<br />zgłosić się wcześniej?
                </h2>
                <p className="text-xs sm:text-sm text-[#b8dedb]">
                  Objawy, które wymagają pilniejszej konsultacji.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setInfoPanel(infoPanel === 'urgent' ? 'none' : 'urgent')}
                    className="inline-flex items-center gap-2 rounded-full border border-[#92eee6]/45 bg-[#08242b]/80 px-5 py-2 text-xs sm:text-sm font-semibold text-white transition hover:bg-[#11424d]"
                  >
                    Sprawdź <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN — INTERACTIVE SYMPTOM GUIDANCE & EXPANDED INFO PANEL */}
          <div className="lg:col-span-6 space-y-5 lg:sticky lg:top-8">
            <div
              role="tabpanel"
              className="rounded-3xl border border-[#80e8e0]/30 bg-gradient-to-br from-[#0e353d]/85 via-[#09242b]/90 to-[#041418]/95 p-6 sm:p-8 backdrop-blur-xl shadow-[0_22px_50px_-14px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(196,252,248,0.2)] space-y-6"
            >
              <div className="flex items-center justify-between gap-2 border-b border-[#80e8e0]/20 pb-4">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#66e5da]">
                  <SymptomGlyph type={active.icon} active />
                  WYBRANY OBJAW · {active.label.toUpperCase()}
                </span>
              </div>

              <div className="space-y-3">
                <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-medium text-white leading-snug">
                  {active.headline}
                </h2>
                <p className="text-sm sm:text-base text-[#cbe8e6] leading-relaxed">
                  {active.description}
                </p>
              </div>

              <div className="space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#8adbd5]">
                  {active.clarifierQuestion}
                </div>
                <div className="grid gap-2">
                  {active.clarifierOptions.map((opt, idx) => {
                    const chosen = selectedClarifier === idx;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setSelectedClarifier(idx)}
                        className={`w-full text-left rounded-xl border px-4 py-3 text-sm transition flex items-center gap-2.5 ${
                          chosen
                            ? 'border-[#72f8eb]/80 bg-[#145058]/80 text-white shadow-[0_0_16px_rgba(46,230,198,0.22)]'
                            : 'border-[#80e8e0]/20 bg-[#051a20]/70 text-[#cbe8e6] hover:border-[#80e8e0]/45'
                        }`}
                      >
                        <CheckCircle2
                          className={`h-4 w-4 shrink-0 ${chosen ? 'text-[#5cf2e2]' : 'text-[#5b9b98]'}`}
                        />
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-2xl border border-[#72f8eb]/25 bg-[#051a20]/80 p-4 space-y-1">
                <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#72f0e4]">
                  Rekomendowany pierwszy krok
                </div>
                <div className="text-sm font-semibold text-white">{active.recommendedAction}</div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/rezerwacja?serviceId=srv-konsultacja-proktologiczna"
                  className="inline-flex items-center gap-2 rounded-full border border-[#fde68a]/80 bg-gradient-to-b from-[#facc15] via-[#eab308] to-[#ca8a04] px-6 py-3 text-sm font-bold text-[#1a1405] shadow-[0_10px_24px_-6px_rgba(234,179,8,0.5)] transition hover:brightness-105"
                >
                  <Calendar className="h-4 w-4" />
                  Umów konsultację
                </Link>
                <Link
                  href={active.protocolHref}
                  className="symp-row-card inline-flex items-center gap-1.5 rounded-full px-5 py-3 text-xs sm:text-sm font-semibold text-[#e6fffd]"
                >
                  {active.protocolLabel}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Contextual Panel for Przebieg wizyty / Nowoczesne techniki / Pilne objawy */}
            {infoPanel !== 'none' && (
              <div className="rounded-3xl border border-[#80e8e0]/35 bg-[#072128]/95 p-6 space-y-4 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.75)]">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                    {infoPanel === 'urgent' && <AlertTriangle className="h-5 w-5 text-amber-300" />}
                    {infoPanel === 'visit' && 'Przebieg wizyty — krok po kroku'}
                    {infoPanel === 'laser' && 'Nowoczesne techniki laserowe BM Clinic'}
                    {infoPanel === 'urgent' && 'Objawy wymagające pilniejszej konsultacji'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setInfoPanel('none')}
                    className="rounded-full p-1.5 text-[#9bd1ce] hover:bg-white/10 hover:text-white"
                    aria-label="Zamknij"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {infoPanel === 'visit' && (
                  <ol className="space-y-2.5 text-sm text-[#cbe8e6] list-decimal pl-5">
                    <li>
                      <strong className="text-white">Spokojna rozmowa w dyskrecji</strong> — omawiasz objawy bez
                      pośpiechu i skrępowania.
                    </li>
                    <li>
                      <strong className="text-white">Delikatne badanie w pozycji bocznej</strong> — w jednorazowej
                      spódniczce ochronnej i z dużą ilością żelu znieczulającego (bez lewatywy).
                    </li>
                    <li>
                      <strong className="text-white">Jasny plan leczenia</strong> — wychodzisz z konkretną diagnozą,
                      zaleceniami i przejrzystym kosztem.
                    </li>
                  </ol>
                )}

                {infoPanel === 'laser' && (
                  <ul className="space-y-2 text-sm text-[#cbe8e6]">
                    <li>• <strong className="text-white">LHP</strong> — laserowe leczenie hemoroidów bez wycinania śluzówki.</li>
                    <li>• <strong className="text-white">FiLaC</strong> — laserowe zamknięcie przetoki z ochroną mięśni zwieraczy.</li>
                    <li>• <strong className="text-white">SiLaC</strong> — małoinwazyjna ablacja torbieli włosowej bez rozległej rany.</li>
                    <li>• <strong className="text-white">Toksyna botulinowa</strong> — celowane leczenie przewlekłej szczeliny odbytu.</li>
                  </ul>
                )}

                {infoPanel === 'urgent' && (
                  <p className="text-sm text-amber-100/95 leading-relaxed">
                    Obfite krwawienie, omdlenie, czarny smolisty stolec, gorączka z bolesnym obrzękiem okolicy odbytu
                    lub nagły, bardzo silny ból z twardym guzkiem wymagają pilnej oceny lekarskiej. Zadzwoń:{' '}
                    <a href="tel:+48510432361" className="font-bold text-white underline">
                      +48 510 432 361
                    </a>
                    .
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
