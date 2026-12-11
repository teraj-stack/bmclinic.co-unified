'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Stethoscope,
  ArrowRight,
  Calendar,
  Clock,
  ShieldCheck,
  CheckCircle2,
  ChevronRight,
} from 'lucide-react';

interface ScopeProcedure {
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
}

const SCOPE_PROCEDURES: ScopeProcedure[] = [
  {
    id: 'hemoroidy',
    shortLabel: 'Hemoroidy wszystkich stopni (Barron i laser LHP)',
    title: 'Hemoroidy wszystkich stopni — metoda Barrona i laser LHP',
    priceLabel: 'od 800 zł (Barron) · 6 000 zł (laser LHP)',
    durationLabel: '30–45 min · chirurgia 1 dnia',
    whatItIs:
      'Dobór metody zależy od stopnia zaawansowania choroby hemoroidalnej po badaniu anoskopowym. W łagodniejszych stadiach stosujemy bezbolesne podwiązanie metodą Barrona, a w bardziej zaawansowanych — małoinwazyjną laserową hemoroidoplastykę (LHP).',
    howItWorks:
      'W metodzie LHP cienkie włókno laserowe zamyka poszerzone sploty naczyniowe od wewnątrz bez wycinania błony śluzowej i bez naruszania mięśni zwieraczy.',
    recovery:
      'Powrót do domu tego samego dnia. Brak rozległych ran pooperacyjnych, minimalny dyskomfort i szybki powrót do codziennych aktywności (zwykle 1–3 dni).',
    detailHref: '/uslugi/proktologia/laserowe-leczenie-hemoroidow',
    bookingServiceId: 'srv-laserowe-leczenie-hemoroidow',
  },
  {
    id: 'przetoki',
    shortLabel: 'Przetoki okołoodbytnicze (laserowe FiLaC)',
    title: 'Przetoki okołoodbytnicze — laserowe zamknięcie kanału (FiLaC)',
    priceLabel: '7 000 zł (procedura FiLaC)',
    durationLabel: '60 min · oszczędzenie zwieraczy',
    whatItIs:
      'Przetoka to nieprawidłowy kanał łączący światło odbytu ze skórą okolicy okołoodbytniczej, objawiający się nawracającym sączeniem, podrażnieniem lub bolesnym guzkiem.',
    howItWorks:
      'Technika FiLaC wykorzystuje radialne włókno laserowe, które równomiernie obkurcza i zamyka kanał przetoki od wewnątrz, w pełni chroniąc mięśnie zwieracze przed przecięciem.',
    recovery:
      'Zabieg bez pobytu w szpitalu. Pacjent otrzymuje przejrzysty protokół pielęgnacji, wsparcie w aplikacji Healing App oraz zaplanowane wizyty kontrolne.',
    detailHref: '/uslugi/proktologia/laserowe-leczenie-przetoki-okoloodbytniczej',
    bookingServiceId: 'srv-laserowe-leczenie-przetoki-okoloodbytniczej',
  },
  {
    id: 'szczelina',
    shortLabel: 'Szczelina odbytu (leczenie celowane i toksyna botulinowa)',
    title: 'Szczelina odbytu — leczenie celowane i toksyna botulinowa',
    priceLabel: '1 600 zł (toksyna botulinowa)',
    durationLabel: '30 min · zabieg ambulatoryjny',
    whatItIs:
      'Bolesne pęknięcie śluzówki kanału odbytu, które wywołuje ostry ból podczas i po wypróżnieniu oraz odruchowy skurcz zwieracza utrudniający samoistne wygojenie.',
    howItWorks:
      'Celowane podanie toksyny botulinowej czasowo rozluźnia nadmiernie napięty mięsień zwieracza wewnętrznego, natychmiast poprawiając ukrwienie śluzówki i przerywając błędne koło bólu.',
    recovery:
      'Procedura ambulatoryjna bez nacięć. Pacjent wraca do zwykłej aktywności tego samego dnia, a wygojenie szczeliny postępuje spokojnie w ciągu kolejnych tygodni.',
    detailHref: '/uslugi/proktologia/leczenie-szczeliny-odbytu-toksyna-botulinowa',
    bookingServiceId: 'srv-leczenie-szczeliny-odbytu-toksyna-botulinowa',
  },
  {
    id: 'torbiel',
    shortLabel: 'Torbiel włosowa / zatoka pilonidalna (laserowe SiLaC)',
    title: 'Torbiel włosowa (zatoka pilonidalna) — laserowe leczenie SiLaC',
    priceLabel: '6 200 zł (procedura SiLaC)',
    durationLabel: '50 min · bez rozległej rany',
    whatItIs:
      'Przewlekły stan zapalny i podskórny kanał w okolicy kości ogonowej (szpary pośladkowej), często dający nawracające ropnie, obrzęk i ból przy siedzeniu.',
    howItWorks:
      'Zamiast klasycznego szerokiego wycięcia tkanek, zatokę oczyszczamy przez drobne otwory w skórze i precyzyjnie zamykamy od wewnątrz włóknem laserowym SiLaC.',
    recovery:
      'Zdecydowanie krótsze gojenie niż po operacji klasycznej, brak głębokiej otwartej rany i szybki powrót do siedzenia oraz pracy biurowej.',
    detailHref: '/uslugi/proktologia/laserowe-leczenie-torbieli-wlosowej',
    bookingServiceId: 'srv-laserowe-leczenie-torbieli-wlosowej',
  },
  {
    id: 'faldy',
    shortLabel: 'Fałdy skórne i plastyka laserowa okolicy odbytu',
    title: 'Laserowa plastyka okolicy odbytu (usunięcie fałdów skórnych)',
    priceLabel: '2 000 zł',
    durationLabel: '40 min · znieczulenie miejscowe',
    whatItIs:
      'Przerośnięte fałdy skórne (tzw. fałdy brzeżne) utrudniające codzienną higienę, powodujące otarcia, podrażnienia lub dyskomfort estetyczny.',
    howItWorks:
      'Precyzyjne usunięcie nadmiaru tkanek wiązką lasera w znieczuleniu miejscowym — z minimalnym krwawieniem i równą, estetyczną linią gojenia.',
    recovery:
      'Zabieg ambulatoryjny bez hospitalizacji. Proste zasady higieny w domu i kontrola gojenia w gabinecie.',
    detailHref: '/uslugi/proktologia/laserowa-plastyka-okolicy-odbytu',
    bookingServiceId: 'srv-laserowa-plastyka-okolicy-odbytu',
  },
  {
    id: 'diagnostyka',
    shortLabel: 'Brodawki, krwawienia, ból, świąd i diagnostyka endoskopowa',
    title: 'Diagnostyka endoskopowa (anoskopia, rektoskopia) i usuwanie brodawek',
    priceLabel: '400–550 zł (diagnostyka) · 900 zł (brodawka)',
    durationLabel: '30–35 min · delikatne badanie',
    whatItIs:
      'Kompleksowa ocena przyczyn krwawień, świądu, bólu i wyczuwalnych zmian skórnych — w pełnej dyskrecji, w komfortowej pozycji bocznej i z żelem znieczulającym.',
    howItWorks:
      'Podczas wizyty wykonujemy anoskopię (bez konieczności lewatywy) lub planowaną rektoskopię, a pojedyncze brodawki możemy precyzyjnie usunąć w znieczuleniu miejscowym.',
    recovery:
      'Natychmiastowy wynik badania, jasny plan leczenia na piśmie oraz brak wyłączenia z codziennych obowiązków.',
    detailHref: '/uslugi/proktologia/anoskopia',
    bookingServiceId: 'srv-anoskopia',
  },
];

export default function ProktologiaScopeInteractive() {
  const [activeId, setActiveId] = useState<string>(SCOPE_PROCEDURES[0].id);
  const active = SCOPE_PROCEDURES.find((p) => p.id === activeId) ?? SCOPE_PROCEDURES[0];

  return (
    <div className="lg:col-span-7 silk-card-3d rounded-3xl p-7 sm:p-9 space-y-6">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#b8dfe2]">
          <Stethoscope className="h-4 w-4" />
          01 · Zakres Poradni Proktologicznej
        </div>
        <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-4xl font-semibold text-white leading-tight">
          Czym dokładnie się zajmujemy w poradni proktologicznej?
        </h2>
        <p className="text-sm sm:text-base text-[#cde6e8] leading-relaxed">
          Kliknij dowolny zabieg lub problem poniżej, aby od razu zobaczyć krótki opis procedury, na czym polega i jak
          wygląda powrót do codzienności.
        </p>
      </div>

      {/* 6 interaktywnych trójwymiarowych przycisków w stylu SILK */}
      <div className="grid gap-3 sm:grid-cols-2" role="tablist" aria-label="Zakres zabiegów proktologicznych">
        {SCOPE_PROCEDURES.map((proc) => {
          const isSelected = proc.id === active.id;
          return (
            <button
              key={proc.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(proc.id)}
              className={`silk-btn-3d group text-left rounded-2xl px-4 py-3.5 flex items-center justify-between gap-3 ${
                isSelected ? 'is-active' : ''
              }`}
            >
              <span className="flex items-start gap-2.5 text-sm font-medium leading-snug">
                <CheckCircle2
                  className={`h-4 w-4 shrink-0 mt-0.5 transition ${
                    isSelected ? 'text-[#bff4f7]' : 'text-[#89bfc4]'
                  }`}
                />
                <span>{proc.shortLabel}</span>
              </span>
              <ChevronRight
                className={`h-4 w-4 shrink-0 transition-transform ${
                  isSelected ? 'translate-x-0.5 text-white' : 'text-[#89bfc4] group-hover:translate-x-0.5'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Karta szczegółowego opisu wybranego zabiegu */}
      <div
        role="tabpanel"
        className="rounded-2xl border border-[#cdecef]/28 bg-[#0b2a33]/75 p-5 sm:p-6 space-y-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_14px_30px_-10px_rgba(3,14,18,0.65)]"
      >
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#bce2e5]/15 pb-3.5">
          <div className="space-y-1">
            <h3 className="text-lg sm:text-xl font-semibold text-white">{active.title}</h3>
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#a9d5d9]">
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {active.durationLabel}
              </span>
              <span className="inline-flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5" />
                {active.priceLabel}
              </span>
            </div>
          </div>
        </div>

        <div className="grid gap-3 text-sm leading-relaxed text-[#d3eaec]">
          <p>
            <strong className="text-white">Czego dotyczy:</strong> {active.whatItIs}
          </p>
          <p>
            <strong className="text-white">Na czym polega zabieg:</strong> {active.howItWorks}
          </p>
          <p>
            <strong className="text-white">Gojenie i powrót do aktywności:</strong> {active.recovery}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Link
            href={`/rezerwacja?serviceId=${active.bookingServiceId}`}
            className="silk-btn-3d is-active inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-bold text-white"
          >
            <Calendar className="h-4 w-4" />
            Umów konsultację
          </Link>
          <Link
            href={active.detailHref}
            className="silk-btn-3d inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#e6f5f6]"
          >
            Pełny opis procedury
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
