'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Droplet,
  Zap,
  Sparkles,
  Flame,
  CircleDot,
  Waves,
  FileText,
  ArrowRight,
  Calendar,
  AlertTriangle,
} from 'lucide-react';

interface SymptomItem {
  id: string;
  label: string;
  icon: 'droplet' | 'zap' | 'sparkles' | 'flame' | 'circle' | 'waves';
  summary: string;
  causes: string;
  nextStep: string;
  treatmentHref: string;
  treatmentLabel: string;
  serviceId: string;
}

const SYMPTOMS: SymptomItem[] = [
  {
    id: 'krwawienie',
    label: 'Krwawienie',
    icon: 'droplet',
    summary: 'Jasnoczerwona krew na papierze lub w toalecie wymaga spokojnej oceny anoskopowej.',
    causes: 'Najczęstsze przyczyny: choroba hemoroidalna, szczelina odbytu, drobne nadżerki śluzówki.',
    nextStep: 'Delikatne badanie w pozycji bocznej i ewentualna anoskopia na tej samej wizycie.',
    treatmentHref: '/uslugi/proktologia/leczenie-hemoroidow-ambulatoryjne',
    treatmentLabel: 'Leczenie hemoroidów',
    serviceId: 'srv-konsultacja-proktologiczna',
  },
  {
    id: 'bol',
    label: 'Ból',
    icon: 'zap',
    summary: 'Ostry ból przy wypróżnieniu lub po nim jest częstym sygnałem szczeliny albo zakrzepu.',
    causes: 'Najczęstsze przyczyny: ostra lub przewlekła szczelina odbytu, zakrzep brzeżny.',
    nextStep: 'Stosujemy żel znieczulający i dobieramy zakres badania tak, aby nie nasilać bólu.',
    treatmentHref: '/uslugi/proktologia/leczenie-szczeliny-odbytu',
    treatmentLabel: 'Leczenie szczeliny odbytu',
    serviceId: 'srv-konsultacja-proktologiczna',
  },
  {
    id: 'swiad',
    label: 'Świąd',
    icon: 'sparkles',
    summary: 'Uporczywy świąd okolicy odbytu często wynika z podrażnienia lub zmian hemoroidalnych.',
    causes: 'Najczęstsze przyczyny: podrażnienie skóry, hemoroidy wewnętrzne, zmiany dermatologiczne.',
    nextStep: 'Ocena skóry i kanału odbytu wraz z indywidualnym planem pielęgnacji i terapii.',
    treatmentHref: '/uslugi/proktologia/konsultacja-proktologiczna',
    treatmentLabel: 'Konsultacja proktologiczna',
    serviceId: 'srv-konsultacja-proktologiczna',
  },
  {
    id: 'pieczenie',
    label: 'Pieczenie',
    icon: 'flame',
    summary: 'Uczucie pieczenia może towarzyszyć mikrourazom śluzówki lub stanowi zapalnemu.',
    causes: 'Najczęstsze przyczyny: szczelina odbytu, stan zapalny fałdów, podrażnienie.',
    nextStep: 'Spokojna diagnostyka bez pośpiechu oraz zalecenia łagodzące objawy od razu po wizycie.',
    treatmentHref: '/uslugi/proktologia/anoskopia',
    treatmentLabel: 'Diagnostyka i anoskopia',
    serviceId: 'srv-anoskopia',
  },
  {
    id: 'guzek',
    label: 'Guzek',
    icon: 'circle',
    summary: 'Nowy lub powiększający się guzek warto ocenić przed podjęciem leczenia na własną rękę.',
    causes: 'Najczęstsze przyczyny: zakrzep hemoroidalny, fałd skórny, brodawka lub wypadający guzek.',
    nextStep: 'Szybka kwalifikacja do leczenia zachowawczego lub zabiegu 1-dnia w znieczuleniu miejscowym.',
    treatmentHref: '/uslugi/proktologia/usuwanie-brodawek-okolicy-odbytu',
    treatmentLabel: 'Usuwanie zmian i guzków',
    serviceId: 'srv-konsultacja-proktologiczna',
  },
  {
    id: 'wyciek',
    label: 'Wyciek',
    icon: 'waves',
    summary: 'Nawracające sączenie lub wydzielina wymagają wykluczenia przetoki albo torbieli.',
    causes: 'Najczęstsze przyczyny: przetoka okołoodbytnicza, torbiel włosowa, hemoroidy zaawansowane.',
    nextStep: 'Dokładna ocena i kwalifikacja do małoinwazyjnych metod laserowych (LHP / FiLaC / SiLaC).',
    treatmentHref: '/uslugi/proktologia/konsultacja-proktologiczna',
    treatmentLabel: 'Kwalifikacja proktologiczna',
    serviceId: 'srv-konsultacja-proktologiczna',
  },
];

function SymptomIcon({ kind }: { kind: SymptomItem['icon'] }) {
  const cls = 'h-5 w-5 text-[#5ef2df] drop-shadow-[0_0_8px_rgba(94,242,223,0.65)]';
  switch (kind) {
    case 'droplet':
      return <Droplet className={cls} />;
    case 'zap':
      return <Zap className={cls} />;
    case 'sparkles':
      return <Sparkles className={cls} />;
    case 'flame':
      return <Flame className={cls} />;
    case 'circle':
      return <CircleDot className={cls} />;
    case 'waves':
      return <Waves className={cls} />;
  }
}

export default function ProktologiaSymptomExperience() {
  const [activeId, setActiveId] = useState<string>('krwawienie');
  const [showUrgent, setShowUrgent] = useState(false);

  const active = SYMPTOMS.find((s) => s.id === activeId) ?? SYMPTOMS[0];

  return (
    <section className="prok-tactile-shell relative overflow-hidden rounded-[28px] p-6 sm:p-10">
      {/* Holographic dot-grid & bioluminescent anatomy backdrop */}
      <div className="prok-grid-bg pointer-events-none absolute inset-0" aria-hidden />
      <svg
        viewBox="0 0 420 260"
        className="pointer-events-none absolute top-4 right-2 h-64 w-auto opacity-35 sm:right-8 sm:h-80 sm:opacity-45"
        aria-hidden
      >
        <defs>
          <radialGradient id="prokHoloGlow" cx="50%" cy="48%" r="52%">
            <stop offset="0%" stopColor="#6cf7e6" stopOpacity="0.95" />
            <stop offset="48%" stopColor="#1ca8a0" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#041316" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="215" cy="128" r="118" fill="url(#prokHoloGlow)" />
        <g fill="none" stroke="#68f5e3" strokeWidth="2.2" strokeLinecap="round" opacity="0.82">
          <path d="M122 195 C106 160, 108 102, 128 74 C150 46, 206 58, 248 64 C290 70, 326 56, 336 96 C346 136, 326 174, 294 186 C264 198, 224 182, 222 214 C220 232, 228 244, 224 254" />
          <path
            d="M140 186 C126 156, 128 112, 144 90 C162 66, 208 76, 246 82 C282 88, 308 76, 316 106 C322 134, 306 160, 282 170 C256 180, 210 166, 206 206"
            strokeDasharray="4 6"
            strokeWidth="1.5"
          />
        </g>
        <g fill="#9ffdf1">
          <circle cx="132" cy="88" r="3" />
          <circle cx="182" cy="60" r="3.5" />
          <circle cx="246" cy="66" r="3" />
          <circle cx="318" cy="78" r="3.5" />
          <circle cx="326" cy="138" r="3" />
          <circle cx="272" cy="184" r="3.5" />
          <circle cx="222" cy="216" r="3" />
        </g>
      </svg>

      <div className="relative z-10 space-y-6">
        <div className="max-w-2xl space-y-2">
          <p className="text-[11px] font-bold tracking-[0.26em] text-[#58e8d6] uppercase">
            PROKTOLOGIA
          </p>
          <h2 className="font-[family-name:var(--font-fraunces)] text-3xl font-normal tracking-tight text-[#f2f8f7] sm:text-5xl">
            Co Cię niepokoi?
          </h2>
          <p className="text-sm leading-relaxed text-[#b2d1ce] sm:text-base">
            Wskaż objaw, który Cię dotyczy, aby sprawdzić możliwe przyczyny i dalsze kroki.
          </p>
        </div>

        {/* 6 tactile glass symptom buttons matching the uploaded graphic */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {SYMPTOMS.map((item) => {
            const isSelected = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={`prok-glass-btn ${isSelected ? 'is-active' : ''}`}
              >
                <span className="flex items-center gap-3.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0e3940]/70 ring-1 ring-[#5ef2df]/30">
                    <SymptomIcon kind={item.icon} />
                  </span>
                  <span className="text-base font-medium tracking-tight text-[#f2f8f7]">
                    {item.label}
                  </span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#9eece2] transition-transform group-hover:translate-x-0.5" />
              </button>
            );
          })}
        </div>

        {/* Selected symptom guidance */}
        <div className="prok-detail-panel rounded-2xl p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-[#5ef2df] uppercase">
                <SymptomIcon kind={active.icon} />
                <span>Objaw: {active.label}</span>
              </div>
              <p className="text-sm font-medium text-[#ecfdf9]">{active.summary}</p>
              <p className="text-xs text-[#9ec4bf]">{active.causes}</p>
              <p className="text-xs text-[#7edbd0]">Krok w gabinecie: {active.nextStep}</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2.5">
              <Link href={active.treatmentHref} className="prok-glow-pill">
                <span>{active.treatmentLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href={`/rezerwacja?serviceId=${active.serviceId}`}
                className="prok-glow-pill is-primary"
              >
                <Calendar className="h-3.5 w-3.5" />
                <span>Umów wizytę</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Stacked full-width action rows matching screenshot */}
        <div className="space-y-3">
          <a href="#przebieg-wizyty" className="prok-stack-btn">
            <span className="flex items-center gap-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0e3940]/70 ring-1 ring-[#5ef2df]/30">
                <FileText className="h-5 w-5 text-[#5ef2df]" />
              </span>
              <span>
                <strong className="block text-base font-medium text-[#f2f8f7]">
                  Przebieg wizyty
                </strong>
                <span className="block text-xs text-[#98bcb8]">Krok po kroku</span>
              </span>
            </span>
            <ArrowRight className="h-4 w-4 text-[#9eece2]" />
          </a>

          <a href="#zabiegi" className="prok-stack-btn">
            <span className="flex items-center gap-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0e3940]/70 ring-1 ring-[#5ef2df]/30">
                <Sparkles className="h-5 w-5 text-[#5ef2df]" />
              </span>
              <span>
                <strong className="block text-base font-medium text-[#f2f8f7]">
                  Nowoczesne techniki
                </strong>
                <span className="block text-xs text-[#98bcb8]">Laser · Małoinwazyjnie</span>
              </span>
            </span>
            <ArrowRight className="h-4 w-4 text-[#9eece2]" />
          </a>
        </div>

        {/* Bottom urgent alert card */}
        <div className="prok-urgent-card relative overflow-hidden rounded-2xl p-5 sm:p-6">
          <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1.5">
              <h3 className="font-[family-name:var(--font-fraunces)] text-xl font-normal text-[#f2f8f7] sm:text-2xl">
                Kiedy warto zgłosić się wcześniej?
              </h3>
              <p className="text-xs text-[#a5c6c3] sm:text-sm">
                Objawy, które wymagają pilniejszej konsultacji.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowUrgent((v) => !v)}
              className="prok-glow-pill self-start sm:self-center"
            >
              <span>{showUrgent ? 'Ukryj listę' : 'Sprawdź'}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {showUrgent && (
            <div className="relative z-10 mt-4 grid gap-2 border-t border-[#5ef2df]/20 pt-4 text-xs text-[#d6efec] sm:grid-cols-2">
              <div className="flex items-start gap-2">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#ff9b71]" />
                <span>Nagły, silny ból z wyczuwalnym twardym guzkiem (podejrzenie zakrzepu brzeżnego).</span>
              </div>
              <div className="flex items-start gap-2">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#ff9b71]" />
                <span>Obfite lub nawracające krwawienie ze stolcem, zawroty głowy lub gorączka.</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
