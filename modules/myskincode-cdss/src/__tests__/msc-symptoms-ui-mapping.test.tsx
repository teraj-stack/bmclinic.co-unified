// @vitest-environment jsdom
/**
 * Test integracyjny: etykiety z bazy wiedzy `src/lib/msc-symptoms.ts`
 * muszą trafiać do UI komponentu `MscGenerator` 1:1, bez podmiany na
 * inną wersję napisu w warstwie prezentacji. Renderujemy realny
 * komponent w jsdom i asercjujemy obecność każdej etykiety w DOM:
 *
 *   • `FENOTYP_HINTS` — opcje selektu fenotypu (renderowane jako
 *     "{label} — {hint}"),
 *   • `RUMIEN_CEA`, `LUSZCZENIE`, `GRUDKI`, `TELEANGIEKTAZJE` —
 *     opcje selektów,
 *   • `LOKALIZACJE`, `WYZWALACZE` — chipy zawsze widoczne,
 *   • `OBJAWY_CHARAKTERYSTYCZNE` / `OBJAWY_PRODROMALNE` — chipy
 *     widoczne dopiero po wybraniu konkretnego fenotypu; sprawdzamy
 *     dla każdego fenotypu z bazy wiedzy osobno.
 *
 * Test świadomie iteruje po stałych z `msc-symptoms` (a nie po
 * literałach), żeby:
 *   – nowo dodana etykieta od razu była weryfikowana w UI,
 *   – każda podmiana napisu w komponencie (np. lokalna `replace`,
 *     literówka, hardcode) zerwała test.
 *
 * `useServerFn` jest zastąpione stubem — komponent nie odpala
 * żadnego RPC; testujemy wyłącznie warstwę prezentacji etykiet.
 */
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import React from "react";
import { render, screen, cleanup, within, fireEvent } from "@testing-library/react";
import {
  FENOTYP_HINTS,
  LUSZCZENIE,
  GRUDKI,
  TELEANGIEKTAZJE,
  RUMIEN_CEA,
  LOKALIZACJE,
  WYZWALACZE,
  OBJAWY_CHARAKTERYSTYCZNE,
  OBJAWY_PRODROMALNE,
} from "@/lib/msc-symptoms";

// Stub `useServerFn` — komponent nie wykonuje żadnego wywołania serwerowego
// w trakcie samego renderu/zmiany pól; chcemy tylko zweryfikować etykiety.
vi.mock("@tanstack/react-start", () => ({
  useServerFn: () => vi.fn(async () => ({})),
}));

// Sam moduł server-function importuje server-only zależności pośrednio —
// stubujemy eksport używany w komponencie.
vi.mock("@/lib/msc-generate.functions", () => ({
  generateMscCode: vi.fn(),
}));

import { MscGenerator } from "@/components/MscGenerator";

afterEach(() => cleanup());

describe("MscGenerator — etykiety z msc-symptoms w UI (1:1)", () => {
  beforeEach(() => {
    render(<MscGenerator />);
  });

  it("FENOTYP_HINTS — wszystkie opcje selektu fenotypu", () => {
    for (const f of FENOTYP_HINTS) {
      expect(
        screen.getByRole("option", { name: `${f.label} — ${f.hint}` }),
      ).toBeDefined();
    }
  });

  it("RUMIEN_CEA — wszystkie opcje skali rumienia", () => {
    for (const r of RUMIEN_CEA) {
      // labele CEA są unikalne globalnie ("0 — czysta" itd.)
      expect(screen.getByRole("option", { name: r.label })).toBeDefined();
    }
  });

  it.each([
    ["LUSZCZENIE", LUSZCZENIE],
    ["GRUDKI", GRUDKI],
    ["TELEANGIEKTAZJE", TELEANGIEKTAZJE],
  ] as const)("%s — etykiety opcji selektu", (_name, opts) => {
    for (const o of opts) {
      // Niektóre etykiety ("Brak") powtarzają się między selektami —
      // wystarczy, że istnieje przynajmniej jedna opcja o tej nazwie.
      const found = screen.getAllByRole("option", { name: o.label });
      expect(found.length).toBeGreaterThan(0);
    }
  });

  it("LOKALIZACJE — wszystkie chipy widoczne", () => {
    for (const l of LOKALIZACJE) {
      expect(screen.getByRole("button", { name: l })).toBeDefined();
    }
  });

  it("WYZWALACZE — wszystkie chipy widoczne", () => {
    for (const w of WYZWALACZE) {
      expect(screen.getByRole("button", { name: w })).toBeDefined();
    }
  });
});

describe("MscGenerator — objawy charakterystyczne i prodromalne per fenotyp", () => {
  // Pomijamy "unknown" — dla niego baza wiedzy nie zwraca żadnych opcji.
  const fenotypy = FENOTYP_HINTS.map((f) => f.value).filter(
    (v) => v !== "unknown",
  );

  it.each(fenotypy)(
    "fenotyp %s — chipy charakterystyczne i prodromalne 1:1 z msc-symptoms",
    (fenotyp) => {
      render(<MscGenerator />);
      const select = screen.getByDisplayValue(/Nie wiem/i) as HTMLSelectElement;
      fireEvent.change(select, { target: { value: fenotyp } });

      const oczekiwaneCharakt = OBJAWY_CHARAKTERYSTYCZNE[fenotyp] ?? [];
      const oczekiwaneProdrom = OBJAWY_PRODROMALNE[fenotyp] ?? [];

      // Etykieta chipa istnieje jako button — gwarantuje, że komponent
      // mapuje wartość z bazy wiedzy bez transformacji.
      for (const label of [...oczekiwaneCharakt, ...oczekiwaneProdrom]) {
        const matches = screen.getAllByRole("button", { name: label });
        expect(
          matches.length,
          `Brak chipa o etykiecie "${label}" dla fenotypu ${fenotyp}`,
        ).toBeGreaterThan(0);
      }
    },
  );
});
