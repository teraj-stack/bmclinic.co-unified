/**
 * Regresja: etykiety wyzwalaczy z bazy wiedzy (`WYZWALACZE` w
 * `src/lib/msc-symptoms.ts`) muszą trafiać do UI `MscGenerator` 1:1,
 * bez podmiany na wcześniejszą wersję ("Słońce / UV" → "Słońce / UV
 * - brak ekspozycji"). Test pilnuje dwóch rzeczy:
 *
 *  1. Sama baza wiedzy zawiera nową etykietę i nie zawiera starej
 *     (dopasowanie dokładne, nie podciągowe).
 *  2. Komponent `MscGenerator` renderuje etykiety wyzwalaczy bezpośrednio
 *     z tablicy `WYZWALACZE` (`WYZWALACZE.map(... {w} ...)`), więc nie
 *     ma miejsca na lokalną podmianę napisu po drodze.
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { WYZWALACZE } from "@/lib/msc-symptoms";

const NEW_LABEL = "Słońce / UV - brak ekspozycji";
const OLD_LABEL = "Słońce / UV";

describe("MSC wyzwalacze — etykiety z bazy wiedzy w UI", () => {
  it("baza wiedzy WYZWALACZE używa nowej etykiety, bez starej", () => {
    const labels = WYZWALACZE as readonly string[];
    expect(labels).toContain(NEW_LABEL);
    // Dokładne dopasowanie — stara wartość nie może istnieć jako odrębny wpis.
    expect(labels.includes(OLD_LABEL)).toBe(false);
  });

  it("MscGenerator renderuje etykiety wyzwalaczy bezpośrednio z WYZWALACZE", () => {
    const src = readFileSync(
      resolve(__dirname, "../components/MscGenerator.tsx"),
      "utf8",
    );
    // Importuje stałą z bazy wiedzy.
    expect(src).toMatch(/from\s+["']@\/lib\/msc-symptoms["']/);
    expect(src).toMatch(/\bWYZWALACZE\b/);
    // Mapuje po WYZWALACZE i renderuje etykietę 1:1 jako children — bez
    // żadnej lokalnej transformacji napisu. Dopuszczamy opakowanie w helper
    // `lbl(...)`, który tylko renderuje placeholder dla pustego stringa
    // (patrz `msc-symptoms-missing-label.test.tsx`) i NIE modyfikuje
    // niepustych etykiet.
    expect(src).toMatch(/WYZWALACZE\.map\(\(w,?\s*\w*\)\s*=>/);
    expect(src).toMatch(/>\{(?:w|lbl\(w\))\}<\/button>/);
    // Żadnej lokalnej "normalizacji" napisu po drodze.
    expect(src).not.toMatch(/replace\(\s*["']Słońce \/ UV["']/);
  });
});
