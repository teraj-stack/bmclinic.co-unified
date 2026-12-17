'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import { FleboAnatomicalGlyph, type FleboIllustrationType } from '@/components/flebologia/FleboAnatomicalIcons';

interface FleboSymptom {
  id: string;
  label: string;
  headline: string;
  description: string;
  clarifierQuestion: string;
  clarifierOptions: string[];
  recommendedAction: string;
  protocolHref: string;
  protocolLabel: string;
  icon: FleboIllustrationType;
  visualSrc: string;
}

const FLEBO_SYMPTOMS: FleboSymptom[] = [
  {
    id: 'naczynka',
    label: 'Widoczne naczynka',
    headline: 'Pajączki i żyły siatkowate często mają ukryte naczynie żywiące.',
    description:
      'Zanim zamkniemy widoczne naczynka laserem CLaCS lub skleroterapią, wykonujemy badanie USG Duplex Doppler, aby efekt był trwały i naczynka nie wracały w tym samym miejscu.',
    clarifierQuestion: 'Gdzie widoczne są naczynka?',
    clarifierOptions: [
      'Drobne czerwone lub fioletowe pajączki na udach / łydkach',
      'Zielonkawe żyły siatkowate pod skórą',
      'Wyraźne, wypukłe żylaki',
      'Naczynka wokół kostek i na stopach',
    ],
    recommendedAction: 'Konsultacja flebologiczna z badaniem USG Duplex Doppler + kwalifikacja do CLaCS / skleroterapii',
    protocolHref: '/uslugi/zylaki-naczynka/laseroterapia-naczyniowa',
    protocolLabel: 'Zamykanie naczynek (CLaCS / laser)',
    icon: 'veins',
    visualSrc: '/assets/flebologia-laser-3d.webp',
  },
  {
    id: 'obrzeki',
    label: 'Obrzęki',
    headline: 'Wieczorne obrzęki kostek i łydek to częsty objaw zastoju żylnego — nie warto ich bagatelizować.',
    description:
      'Jeśli skarpetki zostawiają głębokie ślady, a nogi puchną pod koniec dnia lub w upały, krótkie badanie USG Doppler pozwala od razu ocenić pracę zastawek żylnych. Przewlekły, nieleczony obrzęk nadmiernie napina i osłabia skórę, co zwiększa ryzyko jej pękania, sączenia oraz groźnych wtórnych nadkażeń bakteryjnych.',
    clarifierQuestion: 'Kiedy pojawiają się obrzęki i jak wygląda skóra?',
    clarifierOptions: [
      'Głównie wieczorem po całym dniu pracy i ustępują po nocy',
      'Skóra jest napięta, przesuszona, podatna na pękanie lub sączenie',
      'Towarzyszy im zaczerwienienie, ocieplenie lub podejrzenie nadkażenia bakteryjnego',
      'Dotyczą tylko jednej nogi lub nasilają się w podróży (wymaga pilnej oceny)',
    ],
    recommendedAction: 'Badanie USG Duplex Doppler żył kończyn dolnych, ochrona skóry przed pękaniem i nadkażeniami oraz leczenie przyczynowe',
    protocolHref: '/uslugi/zylaki-naczynka/usg-doppler-zyl-konczyn',
    protocolLabel: 'Badanie USG Duplex Doppler',
    icon: 'swelling',
    visualSrc: '/assets/flebologia-relief-3d.webp',
  },
  {
    id: 'bol-ciezkosc',
    label: 'Ból i ciężkość',
    headline: 'Uczucie ciężkich, rozpierających nóg nie musi towarzyszyć Ci każdego dnia.',
    description:
      'Tępy ból wzdłuż przebiegu żył i uczucie „ołowianych” nóg wynikają najczęściej z nadciśnienia żylnego. Nowoczesne leczenie laserowe (EVLT) lub kompresjoterapia przynoszą wyraźną ulgę.',
    clarifierQuestion: 'Co najbardziej nasila uczucie ciężkości?',
    clarifierOptions: [
      'Długie stanie lub praca przy biurku',
      'Ciepłe dni i gorące kąpiele',
      'Towarzyszy mu widoczne poszerzenie żył',
      'Nagły, ostry ból jednej łydki (pilna diagnostyka)',
    ],
    recommendedAction: 'Konsultacja flebologiczna z USG Doppler i planem leczenia EVLT / zachowawczego',
    protocolHref: '/uslugi/zylaki-naczynka/laseroterapia-naczyniowa',
    protocolLabel: 'Laserowe leczenie żylaków (EVLT)',
    icon: 'heavy',
    visualSrc: '/assets/flebologia-laser-3d.webp',
  },
  {
    id: 'skurcze',
    label: 'Skurcze',
    headline: 'Nocne skurcze łydek i niespokojne nogi często mają podłoże żylne.',
    description:
      'Gdy suplementacja magnezem nie pomaga, przyczyną bywa przewlekła niewydolność żylna i zastój krwi w mięśniach łydek. Diagnostyka USG pozwala znaleźć prawdziwe źródło.',
    clarifierQuestion: 'Jak wyglądają skurcze?',
    clarifierOptions: [
      'Budzą w nocy bolesnym skurczem łydki',
      'Towarzyszy im mrowienie lub „zespół niespokojnych nóg”',
      'Pojawiają się po dłuższym staniu lub wysiłku',
      'Nie ustępują mimo suplementacji magnezu',
    ],
    recommendedAction: 'Konsultacja flebologiczna + badanie USG Duplex Doppler żył',
    protocolHref: '/uslugi/zylaki-naczynka/usg-doppler-zyl-konczyn',
    protocolLabel: 'Badanie USG Duplex Doppler',
    icon: 'cramps',
    visualSrc: '/assets/flebologia-doppler-3d.webp',
  },
  {
    id: 'inne',
    label: 'Inne dolegliwości',
    headline: 'Przebarwienia skóry, świąd nad żyłą lub obawa przed zakrzepicą.',
    description:
      'Każda zmiana wyglądu skóry podudzi, bolesne stwardnienie wzdłuż żyły lub obciążenie rodzinne zakrzepicą zasługuje na spokojną, precyzyjną ocenę lekarza flebologa.',
    clarifierQuestion: 'Która sytuacja dotyczy Ciebie?',
    clarifierOptions: [
      'Przebarwienia lub suchość skóry w okolicy kostek',
      'Twarde, bolesne zgrubienie wzdłuż żyły',
      'Profilaktyka przed ciążą, lotem lub operacją',
      'Kontrola po wcześniejszym leczeniu żylaków',
    ],
    recommendedAction: 'Indywidualna konsultacja flebologiczna z dr Janem Bujokiem',
    protocolHref: '/uslugi/zylaki-naczynka/konsultacja-fleboologiczna',
    protocolLabel: 'Konsultacja flebologiczna',
    icon: 'other',
    visualSrc: '/assets/flebologia-relief-3d.webp',
  },
];

function FleboSymptomIcon({ type }: { type: FleboIllustrationType }) {
  return <FleboAnatomicalGlyph type={type} className="h-10 w-10 shrink-0" />;
}

export default function FlebologiaSymptomApp() {
  const [step, setStep] = useState<1 | 2>(1);
  const [activeId, setActiveId] = useState<string>('naczynka');
  const [selectedClarifier, setSelectedClarifier] = useState<number | null>(null);

  const active = FLEBO_SYMPTOMS.find((s) => s.id === activeId) ?? FLEBO_SYMPTOMS[0];

  const handleChoose = (id: string) => {
    setActiveId(id);
    setSelectedClarifier(null);
  };

  return (
    <div className="relative z-[2] min-h-screen bg-transparent text-[#f0efff] overflow-x-hidden flex flex-col justify-center py-8 px-4 sm:px-6">
      <style>{`
        .flebo-app-shell {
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
            0 28px 64px -18px rgba(8, 10, 34, 0.64);
          backdrop-filter: none;
          -webkit-backdrop-filter: none;
        }
        .flebo-app-shell::before {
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
        .flebo-app-shell::after {
          content: '';
          position: absolute;
          inset: 0;
          background:
            linear-gradient(118deg, transparent 14%, rgba(255, 255, 255, 0.15) 26%, rgba(255, 255, 255, 0.03) 33%, transparent 43%, transparent 66%, rgba(208, 220, 255, 0.10) 74%, transparent 82%),
            radial-gradient(ellipse 74% 12% at 50% 100%, rgba(218, 226, 255, 0.32) 0%, transparent 100%);
          pointer-events: none;
          z-index: 0;
        }
        .flebo-app-shell > * {
          position: relative;
          z-index: 1;
        }
        .flebo-crystal-pill {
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
        .flebo-crystal-pill::before {
          content: '';
          position: absolute;
          top: 1px;
          left: 4%;
          right: 4%;
          height: 42%;
          border-radius: 999px;
          background: linear-gradient(180deg, rgba(255, 255, 255, 0.44) 0%, rgba(255, 255, 255, 0.10) 50%, rgba(255, 255, 255, 0) 100%);
          pointer-events: none;
          z-index: 0;
        }
        .flebo-crystal-pill::after {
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
        .flebo-crystal-pill > * {
          position: relative;
          z-index: 1;
        }
        .flebo-crystal-pill:hover {
          transform: translateY(-2.5px);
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
        .flebo-crystal-pill:hover::after {
          opacity: 1;
        }
        .flebo-crystal-pill:active {
          transform: translateY(0.5px) scale(0.992);
          border-color: #f3e8ff;
          background:
            radial-gradient(ellipse 100% 100% at 100% 100%, rgba(232, 204, 255, 0.86) 0%, rgba(202, 162, 255, 0.56) 40%, rgba(167, 139, 250, 0.20) 70%, transparent 90%),
            radial-gradient(ellipse 70% 115% at 100% 55%, rgba(236, 212, 255, 0.64) 0%, rgba(196, 162, 255, 0.26) 50%, transparent 84%),
            radial-gradient(ellipse 105% 70% at 55% 100%, rgba(222, 190, 255, 0.58) 0%, rgba(176, 144, 255, 0.20) 54%, transparent 86%),
            rgba(0, 0, 0, 0.26);
          box-shadow:
            inset 0 2.5px 2px #ffffff,
            inset -4px -4px 8px rgba(245, 232, 255, 0.92),
            inset -16px -14px 36px rgba(216, 180, 254, 0.78),
            0 12px 28px -6px rgba(12, 8, 42, 0.62),
            0 0 38px rgba(210, 174, 255, 0.86);
        }
        .flebo-crystal-pill.is-active {
          background:
            radial-gradient(ellipse 96% 96% at 100% 100%, rgba(224, 190, 255, 0.78) 0%, rgba(196, 154, 255, 0.48) 38%, rgba(167, 139, 250, 0.16) 68%, transparent 88%),
            radial-gradient(ellipse 68% 112% at 100% 54%, rgba(232, 204, 255, 0.56) 0%, rgba(188, 152, 255, 0.22) 48%, transparent 82%),
            radial-gradient(ellipse 102% 68% at 54% 100%, rgba(216, 182, 255, 0.54) 0%, rgba(172, 140, 255, 0.18) 52%, transparent 85%),
            rgba(0, 0, 0, 0.28);
          border-color: rgba(240, 224, 255, 0.98);
          box-shadow:
            inset 0 2.5px 2px rgba(255, 255, 255, 0.98),
            inset -3px -3px 6px rgba(242, 226, 255, 0.88),
            inset -14px -12px 32px rgba(212, 174, 255, 0.68),
            0 16px 34px -6px rgba(12, 8, 42, 0.66),
            0 0 0 2px rgba(224, 198, 255, 0.76),
            0 0 36px rgba(204, 168, 255, 0.76);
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
        .flebo-dalej-btn {
          position: relative;
          overflow: hidden;
          isolation: isolate;
          background:
            radial-gradient(ellipse 78% 48% at 50% 100%, rgba(168, 132, 255, 0.84) 0%, transparent 72%),
            linear-gradient(180deg, #9874f2 0%, #5220b5 40%, #24095c 70%, #6432cc 100%);
          border: 1.5px solid rgba(235, 228, 255, 0.88);
          color: #ffffff;
          box-shadow:
            inset 0 3px 3px rgba(255, 255, 255, 0.78),
            inset 2.5px 0 7px rgba(220, 206, 255, 0.52),
            inset -2.5px 0 7px rgba(220, 206, 255, 0.52),
            inset 0 -6px 12px rgba(18, 4, 52, 0.82),
            0 14px 30px -6px rgba(52, 20, 128, 0.62),
            0 4px 10px rgba(34, 12, 92, 0.36);
          transition: transform 0.18s cubic-bezier(0.22, 1, 0.36, 1), filter 0.18s ease, box-shadow 0.2s ease;
        }
        .flebo-dalej-btn::before {
          content: '';
          position: absolute;
          top: 2px;
          left: 7%;
          right: 7%;
          height: 44%;
          border-radius: 999px;
          background: linear-gradient(180deg, rgba(255, 255, 255, 0.82) 0%, rgba(255, 255, 255, 0.22) 62%, rgba(255, 255, 255, 0) 100%);
          pointer-events: none;
        }
        .flebo-dalej-btn::after {
          content: '';
          position: absolute;
          bottom: 2px;
          left: 14%;
          right: 14%;
          height: 22%;
          border-radius: 999px;
          background: linear-gradient(0deg, rgba(216, 198, 255, 0.58) 0%, transparent 100%);
          pointer-events: none;
        }
        .flebo-dalej-btn:hover {
          transform: translateY(-2px);
          filter: brightness(1.08);
          box-shadow:
            inset 0 3.5px 4px rgba(255, 255, 255, 0.86),
            inset 0 -6px 12px rgba(18, 4, 52, 0.8),
            0 18px 34px -6px rgba(62, 24, 152, 0.68),
            0 0 18px rgba(139, 92, 246, 0.34);
        }
      `}</style>

      <div className="mx-auto w-full max-w-5xl grid gap-8 lg:grid-cols-12 items-start">
        {/* LEWA KOLUMNA: INTERFEJS 1:1 Z WZORNIKA (ŚRODKOWY TELEFON) */}
        <div className="lg:col-span-5 flebo-app-shell rounded-[34px] p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between text-xs font-semibold text-[#d2cef8]">
            <Link
              href="/flebologia"
              className="inline-flex items-center gap-1.5 hover:text-white transition"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Flebologia</span>
            </Link>
            <span className="font-bold text-[#d4c4ff]">{step} z 2</span>
          </div>

          <h1 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-4xl font-medium text-center text-white">
            Co Cię niepokoi?
          </h1>

          <div className="space-y-3" role="tablist" aria-label="Objawy flebologiczne">
            {FLEBO_SYMPTOMS.map((item) => {
              const isSelected = item.id === active.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  data-bm-no-3d="true"
                  onClick={() => handleChoose(item.id)}
                  className={`flebo-crystal-pill relative w-full rounded-2xl pl-5 pr-20 py-4 flex items-center justify-between gap-3 text-left ${
                    isSelected ? 'is-active' : ''
                  }`}
                >
                  <span className="flex items-center gap-4">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/88 p-1 shadow-sm">
                      <FleboSymptomIcon type={item.icon} />
                    </span>
                    <span className="text-base font-semibold text-white">{item.label}</span>
                  </span>
                  {isSelected && (
                    <span className="flebo-glass-shield !absolute right-3 top-1/2 -translate-y-1/2 z-10 inline-flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-full text-white">
                      <ShieldCheck className="relative z-10 h-8 w-8 stroke-[2.1] drop-shadow-[0_2px_6px_rgba(40,12,96,0.72)]" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setStep(step === 1 ? 2 : 1)}
            className="flebo-dalej-btn w-full rounded-full py-3.5 text-base font-semibold tracking-wide"
          >
            {step === 1 ? 'Dalej' : 'Zmień objaw'}
          </button>
        </div>

        {/* PRAWA KOLUMNA: SZCZEGÓŁOWE WSKAZÓWKI I KROK 2 */}
        <div className="lg:col-span-7 flebo-app-shell rounded-[34px] p-6 sm:p-9 space-y-6">
          <div className="flex items-center justify-between border-b border-white/15 pb-4">
            <span className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#d4c4ff]">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/88 p-1 shadow-sm">
                <FleboSymptomIcon type={active.icon} />
              </span>
              WYBRANY OBJAW · {active.label.toUpperCase()}
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-12 items-center">
            <div className="sm:col-span-8 space-y-2.5">
              <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-semibold text-white leading-snug">
                {active.headline}
              </h2>
              <p className="text-base text-[#e2e0ff] leading-relaxed">{active.description}</p>
            </div>
            <div className="sm:col-span-4 overflow-hidden rounded-2xl border border-white/30 shadow-[0_14px_28px_-10px_rgba(8,10,32,0.55)] bg-[#1b1e54]/60">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={active.visualSrc}
                alt={active.label}
                className="h-36 w-full object-cover"
              />
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#d4c4ff]">
              {active.clarifierQuestion}
            </div>
            <div className="grid gap-2.5">
              {active.clarifierOptions.map((opt, idx) => {
                const chosen = selectedClarifier === idx;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      setSelectedClarifier(idx);
                      setStep(2);
                    }}
                    className={`flebo-crystal-pill w-full text-left rounded-xl px-4 py-3 text-sm sm:text-base font-medium flex items-center gap-2.5 ${
                      chosen ? 'is-active' : ''
                    }`}
                  >
                    <CheckCircle2
                      className={`h-4 w-4 shrink-0 ${chosen ? 'text-white' : 'text-[#c4b5fd]'}`}
                    />
                    <span className="text-white">{opt}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-white/35 bg-black/30 p-4 space-y-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.45)]">
            <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#c7b8ff]">
              Rekomendowany pierwszy krok
            </div>
            <div className="text-base font-semibold text-white">{active.recommendedAction}</div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/rezerwacja?serviceId=srv-konsultacja-flebologiczna"
              className="bm-consultation-btn"
            >
              <span>Umów wizytę</span>
              <span aria-hidden="true">↗</span>
            </Link>
            <Link
              href={active.protocolHref}
              className="flebo-crystal-pill inline-flex items-center gap-1.5 rounded-full px-5 py-3 text-sm font-semibold text-white"
            >
              {active.protocolLabel}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
