/**
 * Test jednostkowy walidatora bazy wiedzy `msc-symptoms`.
 * Sprawdza, że:
 *   • aktualna baza wiedzy jest "czysta" (brak pustych etykiet),
 *   • każda wstrzyknięta pusta / whitespace'owa wartość jest
 *     wykrywana w odpowiedniej stałej,
 *   • `reportMscSymptomIssues` loguje `console.error` z listą
 *     problemów (a nie cicho je pomija).
 */
import { describe, it, expect, vi, afterEach } from "vitest";

afterEach(() => {
  vi.resetModules();
  vi.restoreAllMocks();
});

describe("validateMscSymptoms — baza wiedzy w aktualnym stanie", () => {
  it("nie zgłasza żadnych problemów dla aktualnej zawartości msc-symptoms", async () => {
    const { validateMscSymptoms } = await import("@/lib/msc-symptoms-validate");
    expect(validateMscSymptoms()).toEqual([]);
  });
});

describe("validateMscSymptoms — wykrywanie pustych etykiet", () => {
  it("zgłasza puste wpisy we wszystkich monitorowanych stałych", async () => {
    vi.doMock("@/lib/msc-symptoms", async (importActual) => {
      const actual =
        await importActual<typeof import("@/lib/msc-symptoms")>();
      return {
        ...actual,
        WYZWALACZE: [...actual.WYZWALACZE, ""] as readonly string[],
        LOKALIZACJE: [...actual.LOKALIZACJE, "   "] as readonly string[],
        FENOTYP_HINTS: [
          ...actual.FENOTYP_HINTS,
          { value: "EMP" as never, label: "", hint: " " },
        ],
        LUSZCZENIE: [
          ...actual.LUSZCZENIE,
          { value: "x", label: "" },
        ] as ReadonlyArray<{ value: string; label: string }>,
        RUMIEN_CEA: [
          ...actual.RUMIEN_CEA,
          { value: 9, label: "  " },
        ] as ReadonlyArray<{ value: number; label: string }>,
        OBJAWY_CHARAKTERYSTYCZNE: {
          ...actual.OBJAWY_CHARAKTERYSTYCZNE,
          SEB: [...actual.OBJAWY_CHARAKTERYSTYCZNE.SEB, ""],
        },
        OBJAWY_PRODROMALNE: {
          ...actual.OBJAWY_PRODROMALNE,
          VAS: [...actual.OBJAWY_PRODROMALNE.VAS, "   "],
        },
      };
    });

    const { validateMscSymptoms } = await import(
      "@/lib/msc-symptoms-validate"
    );
    const issues = validateMscSymptoms();
    const sources = issues.map((i) => i.source);

    expect(sources).toContain("WYZWALACZE");
    expect(sources).toContain("LOKALIZACJE");
    expect(sources).toContain("LUSZCZENIE");
    expect(sources).toContain("RUMIEN_CEA");
    expect(sources).toContain("FENOTYP_HINTS");
    expect(sources).toContain("OBJAWY_CHARAKTERYSTYCZNE.SEB");
    expect(sources).toContain("OBJAWY_PRODROMALNE.VAS");
    // FENOTYP_HINTS ma jednocześnie pusty `label` i `hint` → 2 wpisy.
    expect(
      issues.filter((i) => i.source === "FENOTYP_HINTS").length,
    ).toBeGreaterThanOrEqual(2);
  });
});

describe("reportMscSymptomIssues", () => {
  it("loguje console.error z listą problemów, gdy nie jest pusta", async () => {
    const { reportMscSymptomIssues } = await import(
      "@/lib/msc-symptoms-validate"
    );
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    reportMscSymptomIssues([
      { source: "WYZWALACZE", key: 3, field: "value", rawValue: "" },
    ]);
    expect(spy).toHaveBeenCalledTimes(1);
    expect(String(spy.mock.calls[0][0])).toMatch(/msc-symptoms/);
  });

  it("nie loguje nic dla pustej listy", async () => {
    const { reportMscSymptomIssues } = await import(
      "@/lib/msc-symptoms-validate"
    );
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    const spyWarn = vi.spyOn(console, "warn").mockImplementation(() => {});
    reportMscSymptomIssues([]);
    expect(spy).not.toHaveBeenCalled();
    expect(spyWarn).not.toHaveBeenCalled();
  });
});
