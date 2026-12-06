import { jsPDF } from "jspdf";
import type { PicoRecommendation } from "./pico-recommend";
import { setupPdfFonts, PDF_FONT_FALLBACK, PDF_FONT_FAMILY } from "./pdf-fonts";

let FONT: string = PDF_FONT_FALLBACK;

// When the embedded NotoSans font loads, we keep diacritics as-is.
// Helvetica fallback path still transliterates so PL chars stay legible.
const PL_MAP: Record<string, string> = {
  ą: "a", ć: "c", ę: "e", ł: "l", ń: "n", ó: "o", ś: "s", ź: "z", ż: "z",
  Ą: "A", Ć: "C", Ę: "E", Ł: "L", Ń: "N", Ó: "O", Ś: "S", Ź: "Z", Ż: "Z",
};
const tr = (s: string) =>
  FONT === PDF_FONT_FAMILY ? s : s.replace(/[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]/g, (c) => PL_MAP[c] ?? c);

export async function exportPicoPdf(opts: {
  functionLabel: string;
  phototype: string;
  rec: PicoRecommendation;
  patientName?: string;
  patientId?: string;
}) {
  const { functionLabel, phototype, rec, patientName, patientId } = opts;
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  FONT = await setupPdfFonts(doc);
  const W = 210;
  const M = 18;
  let y = M;


  doc.setFont(FONT, "bold");
  doc.setFontSize(18);
  doc.text(tr("Pico EL950 — ustawienia zabiegowe"), M, y);
  y += 7;

  doc.setFont(FONT, "normal");
  doc.setFontSize(9);
  doc.setTextColor(120);
  doc.text(
    tr(`Wygenerowano: ${new Date().toLocaleString("pl-PL")}`),
    M,
    y,
  );
  y += 8;
  doc.setTextColor(0);

  // Context block
  doc.setDrawColor(200);
  doc.setLineWidth(0.2);
  doc.line(M, y, W - M, y);
  y += 6;

  if (patientName?.trim()) {
    doc.setFont(FONT, "bold");
    doc.setFontSize(11);
    doc.text(tr("Pacjent:"), M, y);
    doc.setFont(FONT, "normal");
    doc.text(tr(patientName.trim()), M + 32, y);
    y += 6;
  }

  if (patientId?.trim()) {
    doc.setFont(FONT, "bold");
    doc.setFontSize(11);
    doc.text(tr("Nr pacjenta:"), M, y);
    doc.setFont(FONT, "normal");
    doc.text(tr(patientId.trim()), M + 32, y);
    y += 6;
  }

  doc.setFont(FONT, "bold");
  doc.setFontSize(11);
  doc.text(tr("Wskazanie:"), M, y);
  doc.setFont(FONT, "normal");
  const wrappedFn = doc.splitTextToSize(tr(functionLabel), W - M * 2 - 32);
  doc.text(wrappedFn, M + 32, y);
  y += wrappedFn.length * 5 + 2;

  doc.setFont(FONT, "bold");
  doc.text(tr("Fototyp skory:"), M, y);
  doc.setFont(FONT, "normal");
  doc.text(phototype, M + 32, y);
  y += 8;

  doc.line(M, y, W - M, y);
  y += 6;

  // Parameters table
  doc.setFont(FONT, "bold");
  doc.setFontSize(13);
  doc.text(tr("Sugerowane ustawienia"), M, y);
  y += 7;

  const rows: [string, string][] = [
    ["Tryb", rec.modeLabel],
    ["Dlugosc fali", rec.wavelength],
    ["Sonda / glowica", rec.handpiece],
    ["Energia", rec.energy],
    ["Plamka", rec.spotSize],
    ["Czestotliwosc", rec.frequency],
    ["Odstep miedzy sesjami", rec.interval],
  ];

  doc.setFontSize(10);
  rows.forEach(([k, v]) => {
    doc.setFont(FONT, "bold");
    doc.text(tr(k) + ":", M, y);
    doc.setFont(FONT, "normal");
    const wrapped = doc.splitTextToSize(tr(v), W - M * 2 - 55);
    doc.text(wrapped, M + 55, y);
    y += wrapped.length * 5 + 1;
  });

  y += 4;
  doc.line(M, y, W - M, y);
  y += 7;

  // Safety / cautions
  doc.setFont(FONT, "bold");
  doc.setFontSize(13);
  doc.text(tr("Zalecenia bezpieczenstwa"), M, y);
  y += 7;

  doc.setFont(FONT, "normal");
  doc.setFontSize(10);
  rec.cautions.forEach((note) => {
    const wrapped = doc.splitTextToSize(tr("- " + note), W - M * 2);
    if (y + wrapped.length * 5 > 280) {
      doc.addPage();
      y = M;
    }
    doc.text(wrapped, M, y);
    y += wrapped.length * 5 + 2;
  });

  y += 6;
  if (y > 265) {
    doc.addPage();
    y = M;
  }
  doc.setDrawColor(200);
  doc.line(M, y, W - M, y);
  y += 6;
  doc.setFont(FONT, "italic");
  doc.setFontSize(8);
  doc.setTextColor(110);
  const disc = doc.splitTextToSize(
    tr(
      "Wartosci pochodza z fabrycznej tabeli EL950 (instrukcja, str. 12–14). " +
        "Kazdy zabieg wymaga testu plamki i indywidualnej oceny przez wykwalifikowany " +
        "personel. Zaczynaj od dolnej granicy energii i miareczkuj do oczekiwanego " +
        "efektu (rozjasnienie, frosting, rumien) bez bielenia ani oparzen naskorka.",
    ),
    W - M * 2,
  );
  doc.text(disc, M, y);

  const safeFn = tr(functionLabel)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 40);
  const safePatient = patientId?.trim()
    ? "-" +
      tr(patientId.trim())
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "")
        .slice(0, 30)
    : "";
  doc.save(`EL950${safePatient}-${safeFn}-fototyp-${phototype}.pdf`);
}
