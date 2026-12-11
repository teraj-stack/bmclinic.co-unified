'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Stethoscope,
  ArrowRight,
  Calendar,
  Clock,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';
import { FleboAnatomicalGlyph, type FleboIllustrationType } from '@/components/flebologia/FleboAnatomicalIcons';

interface FleboProcedure {
  id: string;
  shortLabel: string;
  title: string;
  priceLabel: string;
  durationLabel: string;
  whatItIs: string;
  howItWorks: string;
  recovery: string;
  detailHref: string;
  bookingServiceId: string;
  icon: FleboIllustrationType;
  visualSrc: string;
}

const FLEBO_PROCEDURES: FleboProcedure[] = [
  {
    id: 'doppler',
    shortLabel: 'Badanie USG Duplex Doppler żył kończyn dolnych',
    title: 'Badanie USG Duplex Doppler żył kończyn dolnych',
    priceLabel: '400 zł (z omówieniem wyniku)',
    durationLabel: '30 min · badanie bezbolesne',
    whatItIs:
      'Podstawowe, całkowicie bezbolesne badanie oceniające wydolność zastawek żylnych, obecność refluksu oraz bezpieczeństwo układu głębokiego przed jakimkolwiek leczeniem.',
    howItWorks:
      'Lekarz wykonuje mapowanie żył w pozycji stojącej i leżącej, od razu omawiając wynik i pokazując źródło problemu na ekranie USG.',
    recovery:
      'Brak jakichkolwiek ograniczeń po badaniu — od razu wracasz do codziennych zajęć z konkretnym planem leczenia.',
    detailHref: '/uslugi/zylaki-naczynka/usg-doppler-zyl-konczyn',
    bookingServiceId: 'srv-usg-doppler-zyl-konczyn',
    icon: 'doppler',
    visualSrc: '/assets/flebologia-doppler-3d.webp',
  },
  {
    id: 'evlt',
    shortLabel: 'Laserowe leczenie żylaków (EVLT)',
    title: 'Laserowe leczenie żylaków metodą EVLT',
    priceLabel: 'Indywidualna kwalifikacja po USG Doppler',
    durationLabel: '45–60 min · chirurgia 1 dnia',
    whatItIs:
      'Nowoczesna, małoinwazyjna alternatywa dla klasycznego operacyjnego wyrywania żył (strippingu) — bez narkozy, bez szwów i bez pobytu w szpitalu.',
    howItWorks:
      'Pod stałą kontrolą USG wprowadzamy cienkie włókno laserowe do niewydolnej żyły, precyzyjnie ją zamykając w znieczuleniu tumescencyjnym.',
    recovery:
      'Pacjent wychodzi z kliniki o własnych siłach tuż po zabiegu. Zalecany jest spacer tego samego dnia oraz krótka kompresjoterapia.',
    detailHref: '/uslugi/zylaki-naczynka/laseroterapia-naczyniowa',
    bookingServiceId: 'srv-laseroterapia-naczyniowa',
    icon: 'varicose',
    visualSrc: '/assets/flebologia-laser-3d.webp',
  },
  {
    id: 'clacs',
    shortLabel: 'Zamykanie pajączków i żył siatkowatych (CLaCS)',
    title: 'Zamykanie pajączków i naczynek metodą CLaCS',
    priceLabel: 'Dobór podczas konsultacji flebologicznej',
    durationLabel: '30–45 min · komfortowe chłodzenie',
    whatItIs:
      'Połączenie lasera przezskórnego, skleroterapii i intensywnego chłodzenia skóry powietrzem (Cryo) pod kontrolą rozszerzonej rzeczywistości (VeinViewer).',
    howItWorks:
      'Laser obkurcza naczynko żywiące i pajączki, a podany w tym samym czasie preparat utrwala efekt zamknięcia bez konieczności noszenia ciężkich opatrunków.',
    recovery:
      'Minimalne zaczerwienienie znikające w ciągu kilku dni, bez wyłączenia z pracy i codziennej aktywności.',
    detailHref: '/uslugi/zylaki-naczynka/laseroterapia-naczyniowa',
    bookingServiceId: 'srv-laseroterapia-naczyniowa',
    icon: 'veins',
    visualSrc: '/assets/flebologia-laser-3d.webp',
  },
  {
    id: 'skleroterapia',
    shortLabel: 'Skleroterapia piankowa i płynowa (Echoskleroterapia)',
    title: 'Skleroterapia piankowa i płynowa pod kontrolą USG',
    priceLabel: 'od 600 zł (sesja zabiegowa)',
    durationLabel: '30 min · zabieg ambulatoryjny',
    whatItIs:
      'Precyzyjne, bezoperacyjne zamykanie żylaków, żył siatkowatych oraz pajączków naczyniowych za pomocą bezpiecznego preparatu podawanego cienką igłą.',
    howItWorks:
      'Preparat wywołuje kontrolowane obkurczenie i zamknięcie ściany naczynia, które następnie zostaje naturalnie wchłonięte przez organizm.',
    recovery:
      'Natychmiastowy powrót do chodzenia i pracy biurowej. Krótkotrwałe noszenie pończochy uciskowej zgodnie z zaleceniem lekarza.',
    detailHref: '/uslugi/zylaki-naczynka/mikroflebektomia-piankowa',
    bookingServiceId: 'srv-mikroflebektomia-piankowa',
    icon: 'veins',
    visualSrc: '/assets/flebologia-relief-3d.webp',
  },
  {
    id: 'miniflebektomia',
    shortLabel: 'Miniflebektomia (usunięcie żylaków przez mikronakłucia)',
    title: 'Miniflebektomia ambulatoryjna',
    priceLabel: 'Kwalifikacja podczas USG Doppler',
    durationLabel: '40–50 min · znieczulenie miejscowe',
    whatItIs:
      'Estetyczne usunięcie poszerzonych, krętych żylaków podskórnych przez 1–2 mm mikronakłucia skóry — bez szwów i bez widocznych blizn.',
    howItWorks:
      'W znieczuleniu miejscowym lekarz delikatnie usuwa zmienione odgałęzienia żylne specjalnymi mikrohaczykami, często łącząc zabieg z EVLT.',
    recovery:
      'Powrót do domu tego samego dnia, bardzo szybkie gojenie mikronakłuć oraz wysoki efekt kosmetyczny.',
    detailHref: '/uslugi/zylaki-naczynka/mikroflebektomia-piankowa',
    bookingServiceId: 'srv-mikroflebektomia-piankowa',
    icon: 'varicose',
    visualSrc: '/assets/flebologia-laser-3d.webp',
  },
  {
    id: 'obrzeki',
    shortLabel: 'Obrzęki, ciężkość nóg, skurcze i profilaktyka zakrzepicy',
    title: 'Diagnostyka obrzęków, ciężkości nóg i profilaktyka zakrzepicy',
    priceLabel: '400 zł (konsultacja flebologiczna)',
    durationLabel: '30 min · pełna ocena naczyniowa',
    whatItIs:
      'Kompleksowa pomoc przy wieczornym uczuciu ciężkich nóg, obrzękach kostek, nocnych skurczach łydek oraz pilna diagnostyka przy podejrzeniu zakrzepicy. Wczesne leczenie obrzęków chroni skórę przed nadmiernym napięciem, pękaniem oraz groźnymi wtórnymi nadkażeniami bakteryjnymi.',
    howItWorks:
      'Łączymy wywiad flebologiczny z badaniem USG Doppler, dobierając indywidualną kompresjoterapię, farmakoterapię oraz plan leczenia przyczynowego.',
    recovery:
      'Wyraźna ulga i bezpieczeństwo już od pierwszych dni po wdrożeniu indywidualnych zaleceń.',
    detailHref: '/uslugi/zylaki-naczynka/konsultacja-fleboologiczna',
    bookingServiceId: 'srv-konsultacja-flebologiczna',
    icon: 'swelling',
    visualSrc: '/assets/flebologia-relief-3d.webp',
  },
];

export default function FlebologiaScopeInteractive() {
  const [activeId, setActiveId] = useState<string>(FLEBO_PROCEDURES[0].id);
  const active = FLEBO_PROCEDURES.find((p) => p.id === activeId) ?? FLEBO_PROCEDURES[0];

  return (
    <div className="lg:col-span-7 flebo-glass-card rounded-3xl p-7 sm:p-9 space-y-6">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#c7b8ff]">
          <Stethoscope className="h-4 w-4" />
          01 · Zakres Poradni Flebologicznej
        </div>
        <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-4xl font-semibold text-white leading-tight">
          Czym dokładnie się zajmujemy w poradni flebologicznej?
        </h2>
        <p className="text-base text-[#dcd9ff] leading-relaxed">
          Kliknij dowolny zabieg lub dolegliwość poniżej, aby od razu zobaczyć krótki opis procedury, na czym polega i
          jak wygląda powrót do lekkości nóg.
        </p>
      </div>

      {/* 6 interaktywnych trójwymiarowych przycisków z przezroczystego szkła */}
      <div className="grid gap-3 sm:grid-cols-2" role="tablist" aria-label="Zakres zabiegów flebologicznych">
        {FLEBO_PROCEDURES.map((proc) => {
          const isSelected = proc.id === active.id;
          return (
            <button
              key={proc.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(proc.id)}
              className={`flebo-pill-3d group text-left rounded-2xl px-4 py-3.5 flex items-center justify-between gap-3 ${
                isSelected ? 'is-active' : ''
              }`}
            >
              <span className="flex items-center gap-3 text-sm sm:text-base font-semibold leading-snug text-white">
                <span className="h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-white/45 bg-black/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={proc.visualSrc} alt="" className="h-full w-full object-cover" />
                </span>
                <span>{proc.shortLabel}</span>
              </span>
              {isSelected ? (
                <span
                  title="Protokół bezpieczny · kwalifikacja USG Doppler"
                  className="flebo-glass-shield inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white"
                >
                  <ShieldCheck className="relative z-10 h-4 w-4 drop-shadow-[0_1px_3px_rgba(40,12,96,0.65)]" />
                </span>
              ) : (
                <ChevronRight className="h-4 w-4 shrink-0 text-[#d4c8ff] transition-transform group-hover:translate-x-0.5" />
              )}
            </button>
          );
        })}
      </div>

      {/* Karta szczegółowego opisu wybranego zabiegu */}
      <div
        role="tabpanel"
        className="rounded-2xl border border-white/35 bg-black/30 p-5 sm:p-6 space-y-4 shadow-[inset_0_1.5px_0_rgba(255,255,255,0.45),0_14px_30px_-12px_rgba(0,0,0,0.55)]"
      >
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/15 pb-3.5">
          <div className="space-y-1">
            <h3 className="text-xl sm:text-2xl font-semibold text-white">{active.title}</h3>
            <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-[#d2cef8]">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#c4b5fd]" />
                {active.durationLabel}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#c4b5fd]" />
                {active.priceLabel}
              </span>
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-12 items-start">
          <div className="sm:col-span-8 grid gap-3 text-base leading-relaxed text-[#e4e2ff]">
            <p>
              <strong className="text-white">Czego dotyczy:</strong> {active.whatItIs}
            </p>
            <p>
              <strong className="text-white">Na czym polega zabieg:</strong> {active.howItWorks}
            </p>
            <p>
              <strong className="text-white">Powrót do codzienności:</strong> {active.recovery}
            </p>
          </div>
          <div className="sm:col-span-4 overflow-hidden rounded-2xl border border-white/30 shadow-[0_14px_28px_-10px_rgba(8,10,32,0.55)] bg-[#1b1e54]/60">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={active.visualSrc} alt={active.title} className="h-40 w-full object-cover" />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Link
            href={`/rezerwacja?serviceId=${active.bookingServiceId}`}
            className="flebo-jelly-btn inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-white"
          >
            <Calendar className="h-4 w-4" />
            Umów konsultację
          </Link>
          <Link
            href={active.detailHref}
            className="flebo-pill-3d inline-flex items-center gap-1.5 rounded-full px-5 py-3 text-sm font-semibold text-white"
          >
            Pełny opis procedury
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
