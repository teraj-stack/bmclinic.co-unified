#!/usr/bin/env node
/**
 * Raport zgodności treści artykułu /wiedza/malassezia-lojotok-wlosy
 * z tekstem źródłowym użytkownika — "zgodna / niezgodna" dla każdej sekcji.
 *
 * Uruchomienie: node scripts/malassezia-content-report.mjs
 */
import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const FILE = resolve(__dirname, "..", "src", "routes", "wiedza.malassezia-lojotok-wlosy.tsx");
const SRC = readFileSync(FILE, "utf8");

function sectionBlock(id) {
  const re = new RegExp(`<Section id="${id}"[\\s\\S]*?(?=<Section id="|</main>)`, "m");
  const m = SRC.match(re);
  if (!m) return "";
  return m[0].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

const SECTIONS = [
  { id: "os", label: "Oś łojotok – Malassezia – wypadanie włosów", phrases: [
    "błędnym kole mikrozapalenia", "microinflammation", "mieszka włosowego",
  ]},
  { id: "srodowisko", label: "Środowisko", phrases: [
    "M. restricta", "M. globosa", "lipofilne",
    "utraciły geny syntazy kwasów tłuszczowych", "paliwa",
  ]},
  { id: "metabolizm", label: "Metabolizm i bariera naskórkowa", phrases: [
    "enzymy lipolityczne", "lipazy", "fosfolipazy", "trójglicerydy sebum",
    "nienasycone kwasy tłuszczowe", "kwas oleinowy", "barierę lipidową naskórka",
  ]},
  { id: "kaskada", label: "Kaskada zapalna", phrases: [
    "keratynocyty", "cytokin prozapalnych", "IL-1α", "IL-6", "IL-8",
  ]},
  { id: "mieszek", label: "Wpływ na mieszek włosowy", phrases: [
    "anagenu", "katagen", "telogen",
    "telogenowe wypadanie włosów", "łysienia androgenowego", "AGA",
  ]},
  { id: "geny-lipazy", label: "Geny lipazy", phrases: [
    "LIP1", "patogenności", "samonapędzający",
    "ekspresja lipaz", "wolnych kwasów tłuszczowych",
  ]},
  { id: "tulowy", label: "Tulowy 1927 nm", phrases: [
    "nie wykazują", "1927 nm", "woda", "nieablacyjnej fototermolizy frakcyjnej",
    "remodeling naskórka", "keratynizacji", "mikrokrążenia",
  ]},
  { id: "ladd", label: "LADD", phrases: [
    "mikrokanałów", "penetrację", "przeciwgrzybiczych", "azole", "cyklopiroks",
    "przeciwzapalnych", "minoksydyl", "PRP", "potęguje efektywność leczenia",
  ]},
];

const G = "\x1b[32m", R = "\x1b[31m", D = "\x1b[2m", X = "\x1b[0m", B = "\x1b[1m";

console.log(`\n${B}Raport zgodności — /wiedza/malassezia-lojotok-wlosy${X}\n`);
console.log("Sekcja".padEnd(42) + "Status".padEnd(14) + "Pokrycie");
console.log("-".repeat(72));

let okSections = 0;
const misses = [];

for (const s of SECTIONS) {
  const text = sectionBlock(s.id);
  const missing = s.phrases.filter((p) => !text.includes(p));
  const hit = s.phrases.length - missing.length;
  const ok = missing.length === 0;
  if (ok) okSections++;
  else misses.push({ label: s.label, missing });

  const status = ok ? `${G}✓ zgodna${X}` : `${R}✗ niezgodna${X}`;
  console.log(
    s.label.padEnd(42) +
      status.padEnd(14 + 9 /* ANSI */) +
      `${hit}/${s.phrases.length}`,
  );
}

console.log("-".repeat(72));
console.log(
  `\nWynik: ${okSections === SECTIONS.length ? G : R}${okSections}/${SECTIONS.length}${X} sekcji zgodnych.\n`,
);

if (misses.length) {
  console.log(`${B}Brakujące frazy:${X}`);
  for (const m of misses) {
    console.log(`  ${R}${m.label}${X}`);
    for (const p of m.missing) console.log(`    ${D}–${X} ${p}`);
  }
  console.log();
  process.exit(1);
}
