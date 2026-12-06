'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Microscope,
  Scissors,
  ShieldCheck,
} from 'lucide-react';

interface ChirProcedure {
  id: string;
  badge: string;
  name: string;
  tagline: string;
  serviceId: string;
  serviceHref: string;
  highlights: string[];
  prep: string;
  recovery: string;
}

const CHIR_PROCEDURES: ChirProcedure[] = [
  {
    id: 'znamiona',
    badge: 'Znieczulenie miejscowe · Histopatologia',
    name: 'Chirurgiczne usuwanie znamion i zmian skórnych',
    tagline:
      'Bezpieczne wycięcie z odpowiednim marginesem oraz oceną histopatologiczną usuniętej tkanki.',
    serviceId: 'srv-usuwanie-znamion-chirurgiczne',
    serviceHref: '/uslugi/chirurgia-ogolna/usuwanie-znamion-chirurgiczne',
    highlights: [
      'Wstępna ocena kliniczna i dermatoskopowa zmiany przed wycięciem',
      'Delikatne szwy estetyczne w znieczuleniu miejscowym (bez narkozy)',
      'Każda zmiana wymagająca weryfikacji trafia do badania histopatologicznego',
    ],
    prep: 'Zabierz listę leków (szczególnie przeciwkrzepliwych). Nie przychodź na czczo.',
    recovery: 'Suchy opatrunek przez 24–48 h, zdjęcie szwów zwykle po 7–14 dniach i ochrona SPF 50.',
  },
  {
    id: 'tluszczak',
    badge: 'Zabieg 1-dnia · 45 min',
    name: 'Usuwanie tłuszczaków i guzków podskórnych',
    tagline:
      'Usunięcie łagodnego guzka tkanki tłuszczowej przez niewielkie, precyzyjne nacięcie skóry.',
    serviceId: 'srv-usuwanie-tluszczaka',
    serviceHref: '/uslugi/chirurgia-ogolna/usuwanie-tluszczaka',
    highlights: [
      'Kwalifikacja chirurgiczna i ocena wielkości oraz ruchomości zmiany',
      'Procedura ambulatoryjna z natychmiastowym powrotem do domu',
      'Komplet zaleceń dotyczących opatrunków i pielęgnacji blizny',
    ],
    prep: 'Załóż luźne, rozpinane ubranie nieuciskające okolicy zabiegowej.',
    recovery: 'Powrót do lekkich zajęć zwykle następnego dnia; ograniczenie dużego wysiłku do zdjęcia szwów.',
  },
  {
    id: 'torbiel',
    badge: 'Z torebką · Zmniejszenie ryzyka nawrotu',
    name: 'Usuwanie torbieli skórnych i kaszaków',
    tagline:
      'Dokładne wyłuszczenie torbieli wraz z torebką w warunkach sterylnego gabinetu zabiegowego.',
    serviceId: 'srv-usuwanie-torbieli',
    serviceHref: '/uslugi/chirurgia-ogolna/usuwanie-torbieli',
    highlights: [
      'Wycięcie zmiany w całości z torebką, gdy stan miejscowy na to pozwala',
      'Bezpieczne postępowanie także przy nawracających stanach zapalnych',
      'Kontrola gojenia i jasny schemat zmiany opatrunków w domu',
    ],
    prep: 'Zgłoś lekarzowi przebyte stany zapalne lub antybiotykoterapię w okolicy zmiany.',
    recovery: 'Regularna zmiana jałowego opatrunku i kontrola zgodnie z kartą zaleceń.',
  },
  {
    id: 'paznokiec',
    badge: 'Laserowa ablacja macierzy · Dużo mniejszy ból',
    name: 'Laserowe opracowanie wrastającego paznokcia',
    tagline:
      'Laserowa ablacja macierzy wrastającej części płytki w znieczuleniu przewodowym — wiąże się ze znacznie mniejszym bólem po zabiegu.',
    serviceId: 'srv-leczenie-wrastajacego-paznokcia',
    serviceHref: '/uslugi/chirurgia-ogolna/leczenie-wrastajacego-paznokcia',
    highlights: [
      'Laserowa ablacja macierzy — zdecydowanie mniejszy ból i obrzęk po zabiegu',
      'Skuteczne znieczulenie przewodowe palca — pełen komfort w trakcie zabiegu',
      'Skuteczne ograniczenie ryzyka nawrotu i instruktaż pielęgnacji płytki',
    ],
    prep: 'Zabierz luźne, wygodne obuwie z szerokim przodem na powrót po zabiegu.',
    recovery: 'Oszczędzanie stopy w pierwszych 24–48 h, codzienna higiena i kontrola gojenia.',
  },
  {
    id: 'kontrola',
    badge: 'Opieka pozabiegowa · 20 min',
    name: 'Opracowanie rany, zdjęcie szwów i kontrola',
    tagline:
      'Ocena prawidłowego gojenia, bezbolesne zdjęcie szwów oraz omówienie wyniku histopatologii.',
    serviceId: 'srv-kontrola-po-zabiegu-chirurgicznym',
    serviceHref: '/uslugi/chirurgia-ogolna/kontrola-po-zabiegu-chirurgicznym',
    highlights: [
      'Sprawdzenie blizny i czystości rany pod okiem chirurga',
      'Omówienie wyniku badania histopatologicznego krok po kroku',
      'Wskazówki dotyczące mobilizacji blizny i filtrów UV',
    ],
    prep: 'Zabierz dotychczasową kartę informacyjną oraz ewentualne wyniki badań.',
    recovery: 'Po prawidłowej kontroli otrzymujesz zalecenia pielęgnacyjne i zamknięcie procesu leczenia.',
  },
];

export default function ChirurgiaShowcase() {
  const [activeId, setActiveId] = useState<string>('znamiona');
  const active = CHIR_PROCEDURES.find((p) => p.id === activeId) ?? CHIR_PROCEDURES[0];

  return (
    <section
      id="metody-chirurgii"
      className="chir-glass-sheet p-6 sm:p-9 text-[#161538] space-y-6"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#e5e8f3] pb-5">
        <div className="space-y-2 max-w-2xl">
          <div className="liquid-chrome-chip uppercase tracking-[0.16em]">
            <span className="liquid-chrome-dot" />
            <Scissors className="h-3.5 w-3.5 text-[#2f3252]" />
            Chirurgia Ogólna · Zabiegi 1-Dnia
          </div>
          <div className="liquid-chrome-bar" />
          <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-4xl font-normal text-[#161538]">
            Zabiegi 1-dnia w znieczuleniu miejscowym
          </h2>
        </div>

        <Link href="/strefa-pacjenta" className="chir-glow-pill">
          <ClipboardCheck className="h-3.5 w-3.5 text-[#5c607e]" />
          Instrukcje pielęgnacji rany w Strefie Pacjenta
        </Link>
      </div>

      {/* 3D Tactile Steel-Silver Procedure Buttons */}
      <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
        {CHIR_PROCEDURES.map((item) => {
          const isSelected = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveId(item.id)}
              className={`chir-glass-btn ${isSelected ? 'is-active' : ''}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-[10px] font-bold uppercase tracking-[0.16em] ${
                    isSelected ? 'text-[#52567a]' : 'text-[#6c708e]'
                  }`}
                >
                  {item.id}
                </span>
                <span className="liquid-chrome-dot" />
              </div>
              <div className="mt-1.5 text-sm font-semibold leading-snug">
                {item.name.split(' i ')[0]}
              </div>
              <div
                className={`mt-1.5 text-[11px] line-clamp-1 ${
                  isSelected ? 'text-[#52567a]' : 'text-[#6c708e]'
                }`}
              >
                {item.badge}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Procedure Detail over Unified Glass */}
      <div className="chir-steel-panel rounded-2xl p-6 space-y-5">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <span className="liquid-chrome-medal">
              <Microscope className="h-4 w-4 text-[#161538]" />
            </span>
            <span className="liquid-chrome-chip">
              {active.badge}
            </span>
          </div>
          <h3 className="font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-[#161538]">
            {active.name}
          </h3>
          <p className="text-sm text-[#5c607e]">{active.tagline}</p>
        </div>

        <ul className="grid gap-2.5 sm:grid-cols-3 text-sm text-[#2f3252]">
          {active.highlights.map((h) => (
            <li key={h} className="chir-glass-inset p-3.5 flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7c6b60]" />
              <span className="text-xs sm:text-[13px] leading-snug">{h}</span>
            </li>
          ))}
        </ul>

        <div className="grid gap-3 sm:grid-cols-2 border-t border-[#e5e8f3] pt-4 text-xs">
          <div className="chir-glass-inset p-4 space-y-1.5">
            <div className="flex items-center gap-2 font-bold uppercase tracking-wider text-[#52567a]">
              <span className="liquid-chrome-dot" />
              Przed zabiegiem
            </div>
            <p className="text-[#5c607e] leading-relaxed">{active.prep}</p>
          </div>
          <div className="chir-glass-inset p-4 space-y-1.5">
            <div className="flex items-center gap-2 font-bold uppercase tracking-wider text-[#52567a]">
              <span className="liquid-chrome-dot" />
              Po zabiegu
            </div>
            <p className="text-[#5c607e] leading-relaxed">{active.recovery}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <Link href={`/rezerwacja?serviceId=${active.serviceId}`} className="chir-glow-pill is-primary deposit-sheen-btn">
            <Calendar className="h-3.5 w-3.5" />
            Rezerwuj termin (50 zł przedpłaty)
          </Link>
          <Link href={active.serviceHref} className="chir-glow-pill">
            Szczegóły zabiegu i cena <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link href="/strefa-pacjenta" className="chir-glow-pill">
            <ShieldCheck className="h-3.5 w-3.5 text-[#5c607e]" />
            Checklista rany i szwów
          </Link>
        </div>
      </div>
    </section>
  );
}
