/**
 * Snapshot regresyjny sekcji "Wyzwalacze" w `MscGenerator`.
 *
 * Cel: wykryć każdą NIEZAMIERZONĄ zmianę etykiet wyzwalaczy renderowanych
 * w UI (dodanie, usunięcie, literówka, podmiana napisu). UI mapuje 1:1 po
 * stałej `WYZWALACZE` z bazy wiedzy (`src/lib/msc-symptoms.ts`) — patrz
 * test `msc-triggers-labels.test.ts`, który pilnuje, że źródłem jest
 * baza wiedzy. Dzięki temu snapshot tej tablicy odpowiada dokładnie
 * temu, co zobaczy użytkownik w sekcji "Wyzwalacze".
 *
 * Jeśli zmiana etykiet jest zamierzona, zaktualizuj snapshot
 * (`vitest -u`) ŚWIADOMIE i opisz powód w PR.
 */
import { describe, it, expect } from "vitest";
import { WYZWALACZE } from "@/lib/msc-symptoms";

describe("MscGenerator — sekcja Wyzwalacze (snapshot etykiet)", () => {
  it("etykiety wyzwalaczy w UI nie zmieniają się bez świadomej aktualizacji", () => {
    expect([...WYZWALACZE]).toMatchInlineSnapshot(`
      [
        "Alkohol",
        "Ostre potrawy",
        "Gorące napoje",
        "Wysoka temperatura otoczenia",
        "Mróz / wiatr",
        "Stres emocjonalny",
        "Niedobór snu",
        "Słońce / UV - brak ekspozycji",
        "Wahania hormonalne (cykl, menopauza)",
        "Nowe kosmetyki",
        "Kwasy AHA/BHA",
        "Retinoidy",
      ]
    `);
  });
});
