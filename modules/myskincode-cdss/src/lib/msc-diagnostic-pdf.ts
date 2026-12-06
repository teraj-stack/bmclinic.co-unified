import jsPDF from "jspdf";
import type { generateMscCode } from "./msc-generate.functions";
import { setupPdfFonts, PDF_FONT_FALLBACK, PDF_FONT_FAMILY } from "./pdf-fonts";

type Result = Awaited<ReturnType<typeof generateMscCode>>;

const PAGE_W = 210;
const PAGE_H = 297;
const M = 14;

let FONT: string = PDF_FONT_FALLBACK;

const ASCII_MAP: Record<string, string> = {
  ą: "a", ć: "c", ę: "e", ł: "l", ń: "n", ó: "o", ś: "s", ź: "z", ż: "z",
  Ą: "A", Ć: "C", Ę: "E", Ł: "L", Ń: "N", Ó: "O", Ś: "S", Ź: "Z", Ż: "Z",
};
const ascii = (s: string) =>
  FONT === PDF_FONT_FAMILY ? s : s.replace(/[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]/g, (c) => ASCII_MAP[c] ?? c);

function ensure(doc: jsPDF, y: number, needed: number): number {
  if (y + needed > PAGE_H - M) {
    doc.addPage();
    return M;
  }
  return y;
}

function heading(doc: jsPDF, text: string, y: number, accent = false): number {
  y = ensure(doc, y, 10);
  if (accent) {
    doc.setFillColor(230, 240, 255);
    doc.rect(M, y - 4, PAGE_W - 2 * M, 7, "F");
  }
  doc.setFont(FONT, "bold");
  doc.setFontSize(12);
  doc.setTextColor(accent ? 30 : 0, accent ? 60 : 0, accent ? 140 : 0);
  doc.text(ascii(text), M, y + 1);
  doc.setTextColor(0, 0, 0);
  return y + 6;
}

function paragraph(doc: jsPDF, text: string, y: number): number {
  doc.setFont(FONT, "normal");
  doc.setFontSize(10);
  const wrapped = doc.splitTextToSize(ascii(text), PAGE_W - 2 * M);
  for (const line of wrapped) {
    y = ensure(doc, y, 5);
    doc.text(line, M, y);
    y += 5;
  }
  return y + 2;
}

function bulletList(
  doc: jsPDF,
  items: string[],
  y: number,
  bullet: "disc" | "num" = "disc",
): number {
  doc.setFont(FONT, "normal");
  doc.setFontSize(10);
  const indent = 6;
  items.forEach((item, i) => {
    const prefix = bullet === "num" ? `${i + 1}. ` : "• ";
    const wrapped = doc.splitTextToSize(ascii(item), PAGE_W - 2 * M - indent);
    wrapped.forEach((line: string, idx: number) => {
      y = ensure(doc, y, 5);
      doc.text(idx === 0 ? prefix + line : "    " + line, M, y);
      y += 5;
    });
    y += 1;
  });
  return y + 2;
}

export async function generateMscDiagnosticPdf(result: Result, generatedAt = new Date()): Promise<jsPDF> {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  FONT = await setupPdfFonts(doc);



  // Header
  doc.setFont(FONT, "bold");
  doc.setFontSize(16);
  doc.text("MSC-MATRIX — Wynik diagnostyczny", M, M + 2);

  doc.setFont(FONT, "normal");
  doc.setFontSize(9);
  doc.text(ascii(`Wygenerowano: ${generatedAt.toLocaleString("pl-PL")}`), M, M + 8);
  doc.setDrawColor(180);
  doc.line(M, M + 12, PAGE_W - M, M + 12);

  let y = M + 20;

  // Code
  doc.setFont(FONT, "bold");
  doc.setFontSize(20);
  doc.setTextColor(20, 60, 140);
  doc.text(ascii(result.code), M, y);
  doc.setTextColor(0, 0, 0);
  y += 8;

  doc.setFont(FONT, "normal");
  doc.setFontSize(10);
  const primary = `Fenotyp pierwotny: ${result.primary.phenotype} (${result.primary.grade})`;
  const secondary = result.secondary
    ? `Fenotyp wtorny: ${result.secondary.phenotype} (${result.secondary.grade})`
    : "Fenotyp wtorny: brak";
  doc.text(ascii(primary), M, y); y += 5;
  doc.text(ascii(secondary), M, y); y += 8;

  if (result.rationale?.trim()) {
    y = heading(doc, "Uzasadnienie kliniczne", y);
    y = paragraph(doc, result.rationale, y);
  }

  if (result.reasoning?.trim()) {
    y = heading(doc, "Dlaczego ten kod — uzasadnienie diagnostyczne", y, true);
    y = paragraph(doc, result.reasoning, y);
  }

  if (result.causalChain?.length) {
    y = heading(doc, "Tok przyczynowo-skutkowy", y, true);
    y = bulletList(doc, result.causalChain, y, "num");
  }

  if (result.pathognomonic?.length) {
    y = heading(doc, "Objawy patognomoniczne / rozstrzygajace", y, true);
    y = bulletList(doc, result.pathognomonic, y);
  }

  if (result.features?.length) {
    y = heading(doc, "Kluczowe cechy", y);
    y = bulletList(doc, result.features, y);
  }

  if (result.recommendations?.length) {
    y = heading(doc, "Proponowane kierunki", y);
    y = bulletList(doc, result.recommendations, y);
  }

  if (result.devicePlan?.length) {
    y = heading(doc, `Plan urzadzeniowy (${result.devicePlan.length})`, y);
    for (const d of result.devicePlan) {
      y = ensure(doc, y, 18);
      doc.setFont(FONT, "bold");
      doc.setFontSize(11);
      doc.text(ascii(`${d.deviceName} — ${d.category}`), M, y);
      y += 5;
      doc.setFont(FONT, "normal");
      doc.setFontSize(9.5);
      y = paragraph(doc, `Sekwencja: ${d.sequence}`, y);
      y = paragraph(doc, `Parametry: ${d.parameters}`, y);
      y = paragraph(doc, `Uzasadnienie: ${d.rationale}`, y);
      y += 2;
    }
  }

  // Footer
  const total = doc.getNumberOfPages();
  for (let p = 1; p <= total; p++) {
    doc.setPage(p);
    doc.setFont(FONT, "normal");
    doc.setFontSize(8);
    doc.setTextColor(120);
    doc.text(
      ascii(`MSC-MATRIX · ${result.code} · strona ${p}/${total}`),
      PAGE_W / 2,
      PAGE_H - 6,
      { align: "center" },
    );
    doc.setTextColor(0);
  }

  return doc;
}
