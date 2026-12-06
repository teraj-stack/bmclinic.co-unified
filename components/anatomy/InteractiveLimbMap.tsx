'use client';

import React from 'react';
import {
  LIMB_SIDE_LABELS,
  LIMB_ZONE_LABELS,
  type LimbSide,
  type LimbView,
  type LimbZone,
  type SymptomLocation,
} from '@/config/clinical/flebologiaRules';

interface Props {
  value: SymptomLocation;
  onChange: (next: SymptomLocation) => void;
}

const ALL_ZONES: LimbZone[] = ['udo', 'dol_podkolanowy', 'lydka', 'kostka_stopa'];
const ALL_SIDES: LimbSide[] = ['lewa', 'prawa', 'obie', 'nie_wiem'];

export default function InteractiveLimbMap({ value, onChange }: Props) {
  function toggleZone(zone: LimbZone) {
    const exists = value.zones.includes(zone);
    const nextZones = exists ? value.zones.filter((z) => z !== zone) : [...value.zones, zone];
    onChange({ ...value, zones: nextZones });
  }

  function setSide(side: LimbSide) {
    onChange({ ...value, side });
  }

  function setView(view: LimbView) {
    onChange({ ...value, view });
  }

  const isZoneActive = (z: LimbZone) => value.zones.includes(z);
  const highlightLeft = value.side === 'lewa' || value.side === 'obie';
  const highlightRight = value.side === 'prawa' || value.side === 'obie';

  return (
    <div className="space-y-6" aria-label="F02 — Interaktywna mapa kończyn dolnych i równoważna lista tekstowa">
      {/* Przełączniki strony i widoku (przód / tył) — duże pola dotykowe >= 48px */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <span className="block text-xs font-bold uppercase tracking-[0.16em] text-[#2d3069]">
            1. Której kończyny dotyczy problem?
          </span>
          <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Wybór kończyny">
            {ALL_SIDES.map((s) => {
              const active = value.side === s;
              return (
                <button
                  key={s}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setSide(s)}
                  className={`min-h-[48px] rounded-xl border px-3 py-2.5 text-xs sm:text-sm font-semibold transition cursor-pointer ${
                    active
                      ? 'border-[#2d3069] bg-[#2d3069] text-white shadow-sm'
                      : 'border-[#cfd5f2] bg-white/90 text-[#19183e] hover:border-[#2d3069]/60'
                  }`}
                >
                  {LIMB_SIDE_LABELS[s]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2">
          <span className="block text-xs font-bold uppercase tracking-[0.16em] text-[#2d3069]">
            2. Widok schematu anatomicznego
          </span>
          <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Widok przód lub tył">
            {(
              [
                ['przod', 'Widok z przodu'],
                ['tyl', 'Widok z tyłu (dół podkolanowy / łydka)'],
              ] as const
            ).map(([v, label]) => {
              const active = value.view === v;
              return (
                <button
                  key={v}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setView(v)}
                  className={`min-h-[48px] rounded-xl border px-3 py-2.5 text-xs sm:text-sm font-semibold transition cursor-pointer ${
                    active
                      ? 'border-[#2d3069] bg-[#2d3069] text-white shadow-sm'
                      : 'border-[#cfd5f2] bg-white/90 text-[#19183e] hover:border-[#2d3069]/60'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Układ dwukolumnowy: Medyczny schemat SVG + Równoważna dostępna lista tekstowa (WCAG 2.2 AA) */}
      <div className="grid gap-6 md:grid-cols-12 items-center rounded-2xl border border-white bg-white/80 p-4 sm:p-6">
        <div className="md:col-span-5 flex flex-col items-center">
          <span className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4b4f74]">
            Schemat medyczny ({value.view === 'przod' ? 'Przód' : 'Tył'}) — dotknij obszaru
          </span>
          <svg
            viewBox="0 0 260 360"
            className="h-72 w-auto max-w-full"
            role="img"
            aria-label="Schemat anatomiczny kończyn dolnych z podziałem na udo, okolicę kolanową, łydkę oraz kostkę i stopę"
          >
            {/* Etykiety Prawa / Lewa z perspektywy anatomicznej pacjenta */}
            <text x="78" y="20" textAnchor="middle" fontSize="11" fontWeight="700" fill="#2d3069">
              {value.view === 'przod' ? 'Prawa' : 'Lewa'}
            </text>
            <text x="182" y="20" textAnchor="middle" fontSize="11" fontWeight="700" fill="#2d3069">
              {value.view === 'przod' ? 'Lewa' : 'Prawa'}
            </text>

            {[
              { x: 52, isLeftLimb: value.view === 'tyl' },
              { x: 156, isLeftLimb: value.view === 'przod' },
            ].map(({ x, isLeftLimb }, limbIdx) => {
              const sideActive =
                value.side === 'nie_wiem' ||
                (isLeftLimb && highlightLeft) ||
                (!isLeftLimb && highlightRight);

              const zoneStyle = (z: LimbZone) => {
                const selected = isZoneActive(z) && sideActive;
                return {
                  fill: selected ? '#3f469c' : '#eef1ff',
                  stroke: selected ? '#19183e' : '#8e96c9',
                  strokeWidth: selected ? 2.4 : 1.5,
                };
              };

              return (
                <g key={limbIdx} opacity={sideActive ? 1 : 0.42}>
                  {/* Udo */}
                  <rect
                    x={x}
                    y={32}
                    width={52}
                    height={92}
                    rx={22}
                    style={zoneStyle('udo')}
                    className="cursor-pointer transition-colors"
                    onClick={() => toggleZone('udo')}
                  />
                  {/* Dół podkolanowy / okolica kolana */}
                  <rect
                    x={x + 4}
                    y={128}
                    width={44}
                    height={42}
                    rx={14}
                    style={zoneStyle('dol_podkolanowy')}
                    className="cursor-pointer transition-colors"
                    onClick={() => toggleZone('dol_podkolanowy')}
                  />
                  {/* Łydka */}
                  <rect
                    x={x + 3}
                    y={174}
                    width={46}
                    height={102}
                    rx={20}
                    style={zoneStyle('lydka')}
                    className="cursor-pointer transition-colors"
                    onClick={() => toggleZone('lydka')}
                  />
                  {/* Kostka i stopa */}
                  <rect
                    x={x + 2}
                    y={280}
                    width={48}
                    height={56}
                    rx={16}
                    style={zoneStyle('kostka_stopa')}
                    className="cursor-pointer transition-colors"
                    onClick={() => toggleZone('kostka_stopa')}
                  />
                </g>
              );
            })}
          </svg>
        </div>

        {/* Równoważna lista tekstowa (dostępna z klawiatury i czytników ekranu) */}
        <div className="md:col-span-7 space-y-3">
          <span className="block text-xs font-bold uppercase tracking-[0.16em] text-[#2d3069]">
            3. Zaznacz obszary na kończynie (możesz wybrać kilka lub pominąć)
          </span>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {ALL_ZONES.map((zone) => {
              const checked = isZoneActive(zone);
              return (
                <button
                  key={zone}
                  type="button"
                  aria-pressed={checked}
                  onClick={() => toggleZone(zone)}
                  className={`flex min-h-[54px] items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition cursor-pointer ${
                    checked
                      ? 'border-2 border-[#2d3069] bg-[#e6e9ff] text-[#19183e] shadow-sm'
                      : 'border-[#cfd5f2] bg-white text-[#19183e] hover:border-[#2d3069]/60'
                  }`}
                >
                  <span>{LIMB_ZONE_LABELS[zone]}</span>
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border text-xs font-bold ${
                      checked
                        ? 'border-[#2d3069] bg-[#2d3069] text-white'
                        : 'border-[#9ca3cf] bg-transparent text-transparent'
                    }`}
                  >
                    ✓
                  </span>
                </button>
              );
            })}
          </div>
          <p className="text-xs leading-relaxed text-[#4b4f74]">
             Schemat służy wyłącznie uporządkowaniu lokalizacji do rozmowy z lekarzem — w wersji MVP aplikacja nie analizuje zdjęć nóg ani nie interpretuje obrazów automatycznie.
          </p>
        </div>
      </div>
    </div>
  );
}
