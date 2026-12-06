// @vitest-environment jsdom
/**
 * Regresja: brakująca / pusta etykieta w `msc-symptoms` NIE może być
 * cicho pominięta w UI `MscGenerator`. Komponent ma w takim wypadku
 * renderować widoczny placeholder `MSC_EMPTY_LABEL` zamiast pustego
 * przycisku/opcji, dzięki czemu regresja danych jest natychmiast
 * dostrzegalna przez użytkownika i wyłapana przez ten test.
 *
 * Strategia:
 *   • mockujemy `@/lib/msc-symptoms` zachowując wszystkie oryginalne
 *     wartości, ale wstrzykujemy w `WYZWALACZE`, `LOKALIZACJE`,
 *     `LUSZCZENIE`, `FENOTYP_HINTS` oraz `OBJAWY_CHARAKTERYSTYCZNE.SEB`
 *     po jednej pustej etykiecie,
 *   • renderujemy komponent, przełączamy fenotyp na SEB
 *     (żeby pokazać sekcję objawów charakterystycznych),
 *   • asercjujemy, że placeholder pojawia się WIELOKROTNIE (raz dla
 *     każdego wstrzykniętego pustego wpisu),
 *   • asercjujemy, że nie istnieje żaden chip-button o pustym
 *     widocznym tekście (brak cichego pominięcia).
 */
import { describe, it, expect, vi, afterEach } from "vitest";
import React from "react";
import { render, screen, cleanup, fireEvent } from "@testing-library/react";

vi.mock("@tanstack/react-start", () => ({
  useServerFn: () => vi.fn(async () => ({})),
}));
vi.mock("@/lib/msc-generate.functions", () => ({
  generateMscCode: vi.fn(),
}));

vi.mock("@/lib/msc-symptoms", async (importActual) => {
  const actual =
    await importActual<typeof import("@/lib/msc-symptoms")>();
  return {
    ...actual,
    WYZWALACZE: [...actual.WYZWALACZE, ""] as readonly string[],
    LOKALIZACJE: [...actual.LOKALIZACJE, "   "] as readonly string[],
    LUSZCZENIE: [
      ...actual.LUSZCZENIE,
      { value: "puste", label: "" },
    ] as ReadonlyArray<{ value: string; label: string }>,
    FENOTYP_HINTS: [
      ...actual.FENOTYP_HINTS,
      { value: "EMP" as never, label: "", hint: "" },
    ],
    OBJAWY_CHARAKTERYSTYCZNE: {
      ...actual.OBJAWY_CHARAKTERYSTYCZNE,
      SEB: [...actual.OBJAWY_CHARAKTERYSTYCZNE.SEB, ""],
    },
    // Pomocnicze gettery używają OBJAWY_CHARAKTERYSTYCZNE/PRODROMALNE
    // przez referencję modułu — nadpisujemy je, żeby zwracały pusty wpis.
    getCharakterystyczne: (fenotyp: string) => {
      const base = actual.OBJAWY_CHARAKTERYSTYCZNE[fenotyp] ?? [];
      return fenotyp === "SEB" ? [...base, ""] : base;
    },
    getProdromalne: (fenotyp: string) =>
      actual.OBJAWY_PRODROMALNE[fenotyp] ?? [],
  };
});

import { MscGenerator, MSC_EMPTY_LABEL } from "@/components/MscGenerator";

afterEach(() => cleanup());

describe("MscGenerator — brakująca etykieta w msc-symptoms", () => {
  it("renderuje widoczny placeholder zamiast cicho pomijać pusty wpis", () => {
    render(<MscGenerator />);

    // Przełącz fenotyp na SEB, żeby pokazać sekcję objawów charakterystycznych.
    const select = screen.getByDisplayValue(/Nie wiem/i) as HTMLSelectElement;
    fireEvent.change(select, { target: { value: "SEB" } });

    // Placeholder musi wystąpić co najmniej raz dla każdego z 4 widocznych
    // pojedynczych wpisów: WYZWALACZE + LOKALIZACJE + LUSZCZENIE
    // (opcja selektu) + OBJAWY_CHARAKTERYSTYCZNE.SEB.
    // (Opcja w FENOTYP_HINTS renderuje "{label} — {hint}" jako jeden
    // złączony tekst i nie matchuje exact-text MSC_EMPTY_LABEL.)
    const placeholders = screen.getAllByText(MSC_EMPTY_LABEL);
    expect(placeholders.length).toBeGreaterThanOrEqual(4);
  });

  it("żaden chip-button nie pozostaje z pustym, niewidocznym tekstem", () => {
    render(<MscGenerator />);
    fireEvent.change(
      screen.getByDisplayValue(/Nie wiem/i) as HTMLSelectElement,
      { target: { value: "SEB" } },
    );

    const buttons = Array.from(
      document.querySelectorAll<HTMLButtonElement>("fieldset button"),
    );
    expect(buttons.length).toBeGreaterThan(0);
    for (const btn of buttons) {
      const text = (btn.textContent ?? "").trim();
      // Każdy chip musi mieć widoczny tekst — albo prawdziwą etykietę,
      // albo wyraźny placeholder. Pusty string oznaczałby ciche pominięcie.
      expect(
        text.length,
        `Pusty chip-button (HTML: ${btn.outerHTML}) — cicho pominięta etykieta`,
      ).toBeGreaterThan(0);
    }
  });
});
