/**
 * Walidacja bazy wiedzy `msc-symptoms`.
 *
 * Skanuje wszystkie stałe (listy stringów, listy obiektów {label,...},
 * mapy fenotyp → lista objawów) pod kątem brakujących / pustych /
 * whitespace'owych etykiet. Wynik składa się z listy problemów —
 * komponent UI używa jej, by:
 *   • zalogować ostrzeżenie (`console.error`/`console.warn`) raz na
 *     mount (zamiast cicho budować pusty `<button>` / `<option>`),
 *   • wyrenderować placeholder przez helper `lbl()`.
 *
 * Funkcja jest pure i deterministyczna — bezpieczna w SSR i w testach.
 */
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
} from "./msc-symptoms";

export interface MscSymptomIssue {
  /** Nazwa stałej, w której znaleziono pusty wpis. */
  source: string;
  /** Indeks w liście (lub klucz w mapie). */
  key: string | number;
  /** Pole, które jest puste ("label", "hint", "value"...). */
  field: string;
  /** Surowa, podejrzana wartość — do logu. */
  rawValue: unknown;
}

const isBlank = (v: unknown): boolean =>
  v === null || v === undefined || (typeof v === "string" && v.trim() === "");

export function validateMscSymptoms(): MscSymptomIssue[] {
  const issues: MscSymptomIssue[] = [];

  // Listy stringów
  const stringLists: Array<readonly [string, readonly string[]]> = [
    ["LOKALIZACJE", LOKALIZACJE],
    ["WYZWALACZE", WYZWALACZE],
  ];
  for (const [name, list] of stringLists) {
    list.forEach((v, i) => {
      if (isBlank(v)) issues.push({ source: name, key: i, field: "value", rawValue: v });
    });
  }

  // Listy obiektów {label,...}
  const objectLists: Array<
    readonly [string, ReadonlyArray<{ label: string; value?: unknown; hint?: string }>, readonly string[]]
  > = [
    ["FENOTYP_HINTS", FENOTYP_HINTS, ["label", "hint"]],
    ["LUSZCZENIE", LUSZCZENIE, ["label"]],
    ["GRUDKI", GRUDKI, ["label"]],
    ["TELEANGIEKTAZJE", TELEANGIEKTAZJE, ["label"]],
    ["RUMIEN_CEA", RUMIEN_CEA as ReadonlyArray<{ label: string; value: number }>, ["label"]],
  ];
  for (const [name, list, fields] of objectLists) {
    list.forEach((obj, i) => {
      for (const f of fields) {
        if (isBlank((obj as Record<string, unknown>)[f])) {
          issues.push({ source: name, key: i, field: f, rawValue: (obj as Record<string, unknown>)[f] });
        }
      }
    });
  }

  // Mapy fenotyp → string[]
  const phenotypeMaps: Array<readonly [string, Record<string, string[]>]> = [
    ["OBJAWY_CHARAKTERYSTYCZNE", OBJAWY_CHARAKTERYSTYCZNE],
    ["OBJAWY_PRODROMALNE", OBJAWY_PRODROMALNE],
  ];
  for (const [name, map] of phenotypeMaps) {
    for (const [phen, arr] of Object.entries(map)) {
      arr.forEach((v, i) => {
        if (isBlank(v)) {
          issues.push({
            source: `${name}.${phen}`,
            key: i,
            field: "value",
            rawValue: v,
          });
        }
      });
    }
  }

  return issues;
}

/**
 * Loguje znalezione problemy. `critical` → `console.error`, reszta →
 * `console.warn`. Obecnie wszystkie puste etykiety klasyfikujemy jako
 * błąd, bo prowadzą do niewidocznych kontrolek w UI.
 */
export function reportMscSymptomIssues(issues: MscSymptomIssue[]): void {
  if (issues.length === 0) return;
  // eslint-disable-next-line no-console
  console.error(
    `[msc-symptoms] Wykryto ${issues.length} pustych/whitespace etykiet — UI wyrenderuje placeholder zamiast budować elementy bez treści:`,
    issues,
  );
}
