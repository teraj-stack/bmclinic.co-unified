import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

/**
 * Automatyczna weryfikacja, że treść artykułu /wiedza/malassezia-lojotok-wlosy
 * zawiera kluczowe frazy ze źródłowego tekstu użytkownika w odpowiednich
 * sekcjach (Oś, Środowisko, Metabolizm, Kaskada, Mieszek, Geny lipazy,
 * Tulowy 1927 nm, LADD).
 */

const FILE = resolve(__dirname, "..", "routes", "wiedza.malassezia-lojotok-wlosy.tsx");
const SRC = readFileSync(FILE, "utf8");

// Wyciągnij blok każdej sekcji po id (do następnego <Section lub końca pliku).
function sectionBlock(id: string): string {
  const re = new RegExp(
    `<Section id="${id}"[\\s\\S]*?(?=<Section id="|</main>)`,
    "m",
  );
  const m = SRC.match(re);
  if (!m) throw new Error(`Section ${id} not found`);
  // Usuń tagi JSX, sklej spacjami — pozostaje sam tekst.
  return m[0].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

const EXPECTED: Record<string, string[]> = {
  os: [
    "błędnym kole mikrozapalenia",
    "microinflammation",
    "mieszka włosowego",
  ],
  srodowisko: [
    "M. restricta",
    "M. globosa",
    "lipofilne",
    "utraciły geny syntazy kwasów tłuszczowych",
    "paliwa",
  ],
  metabolizm: [
    "enzymy lipolityczne",
    "lipazy",
    "fosfolipazy",
    "trójglicerydy sebum",
    "nienasycone kwasy tłuszczowe",
    "kwas oleinowy",
    "barierę lipidową naskórka",
  ],
  kaskada: [
    "keratynocyty",
    "cytokin prozapalnych",
    "IL-1α",
    "IL-6",
    "IL-8",
  ],
  mieszek: [
    "anagenu",
    "katagen",
    "telogen",
    "telogenowe wypadanie włosów",
    "łysienia androgenowego",
    "AGA",
  ],
  "geny-lipazy": [
    "LIP1",
    "patogenności",
    "samonapędzający",
    "ekspresja lipaz",
    "wolnych kwasów tłuszczowych",
  ],
  tulowy: [
    "nie wykazują",
    "1927 nm",
    "woda",
    "nieablacyjnej fototermolizy frakcyjnej",
    "remodeling naskórka",
    "keratynizacji",
    "mikrokrążenia",
  ],
  ladd: [
    "mikrokanałów",
    "penetrację",
    "przeciwgrzybiczych",
    "azole",
    "cyklopiroks",
    "przeciwzapalnych",
    "minoksydyl",
    "PRP",
    "potęguje efektywność leczenia",
  ],
};

describe("Artykuł /wiedza/malassezia-lojotok-wlosy — porównanie z tekstem źródłowym", () => {
  for (const [id, phrases] of Object.entries(EXPECTED)) {
    describe(`sekcja #${id}`, () => {
      const text = sectionBlock(id);
      for (const phrase of phrases) {
        it(`zawiera frazę: "${phrase}"`, () => {
          expect(text).toContain(phrase);
        });
      }
    });
  }
});
