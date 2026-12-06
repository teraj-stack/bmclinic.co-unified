import jsPDF from "jspdf";
import { setupPdfFonts, PDF_FONT_FALLBACK, PDF_FONT_FAMILY } from "./pdf-fonts";

let FONT: string = PDF_FONT_FALLBACK;

export type SessionStepThresholds = {
  id: string;
  label: string;
  hint: string;
  guide: string;
  minY: number;
  maxY: number;
  minSharp: number;
  minContrast: number;
  maxWB: number;
  requireWhite?: boolean;
  distanceCm: { min: number; max: number };
};

export type SessionShot = {
  stepId: string;
  dataUrl: string;
  takenAt: number;
  metrics: {
    y: number;
    contrast: number;
    sharpness: number;
    rgGain: number;
    bgGain: number;
    faceFill?: number;
    distanceCm?: number;
  };
  qc: {
    ok: boolean;
    pass: {
      exposure: boolean;
      contrast: boolean;
      sharpness: boolean;
      wb: boolean;
      white: boolean;
      distance: boolean;
    };
    reasons: string[];
  };
};

export type SessionReportInput = {
  steps: SessionStepThresholds[];
  shots: SessionShot[];
  generatedAt?: Date;
  userAgent?: string | null;
  autoShoot?: boolean;
  /** Margines strony A4 w milimetrach (10–20). Domyślnie 14. */
  marginMm?: number;
};

const PAGE_W = 210;
const PAGE_H = 297;
let M = 14;

// jsPDF helvetica jest WinAnsi — niektóre polskie znaki (ł, ą, ę, …) renderują
// się jako "?". Zachowujemy spójność z resztą aplikacji (pico-pdf.ts).
// Mapujemy diakrytyki na warianty łacińskie, by raport był czytelny przy druku.
const ASCII_MAP: Record<string, string> = {
  ą: "a", ć: "c", ę: "e", ł: "l", ń: "n", ó: "o", ś: "s", ź: "z", ż: "z",
  Ą: "A", Ć: "C", Ę: "E", Ł: "L", Ń: "N", Ó: "O", Ś: "S", Ź: "Z", Ż: "Z",
};
const ascii = (s: string) => s.replace(/[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]/g, (c) => ASCII_MAP[c] ?? c);

function ensureSpace(doc: jsPDF, y: number, needed: number): number {
  if (y + needed > PAGE_H - M) {
    doc.addPage();
    return M;
  }
  return y;
}

function drawHeader(doc: jsPDF, input: SessionReportInput) {
  doc.setFont(FONT, "bold");
  doc.setFontSize(16);
  doc.text("MSC — Raport sesji zdjeciowej (QC)", M, M + 2);

  doc.setFont(FONT, "normal");
  doc.setFontSize(9);
  const stamp = (input.generatedAt ?? new Date()).toLocaleString("pl-PL");
  doc.text(ascii(`Wygenerowano: ${stamp}`), M, M + 8);
  doc.text(ascii(`Auto-shoot: ${input.autoShoot ? "wlaczony" : "wylaczony"}`), M, M + 12);
  if (input.userAgent) {
    const ua = ascii(input.userAgent).slice(0, 110);
    doc.text(`UA: ${ua}`, M, M + 16);
  }
  doc.setDrawColor(180);
  doc.line(M, M + 20, PAGE_W - M, M + 20);
}

function drawSummary(doc: jsPDF, input: SessionReportInput, yStart: number): number {
  let y = yStart;
  const done = input.shots.length;
  const total = input.steps.length;
  const okCount = input.shots.filter((s) => s.qc.ok).length;
  const warnCount = done - okCount;

  doc.setFont(FONT, "bold");
  doc.setFontSize(12);
  doc.text("Podsumowanie", M, y);
  y += 6;

  doc.setFont(FONT, "normal");
  doc.setFontSize(10);
  const lines = [
    `Zapisane ujecia: ${done} / ${total}`,
    `Spelnia progi QC: ${okCount}`,
    `Z ostrzezeniami QC: ${warnCount}`,
  ];
  for (const l of lines) {
    doc.text(ascii(l), M, y);
    y += 5;
  }

  // Per-step status table
  y += 3;
  doc.setFont(FONT, "bold");
  doc.setFontSize(10);
  doc.text("Status krokow:", M, y);
  y += 5;
  doc.setFont(FONT, "normal");
  doc.setFontSize(9);
  for (const st of input.steps) {
    const shot = input.shots.find((s) => s.stepId === st.id);
    const status = !shot ? "BRAK" : shot.qc.ok ? "OK" : "OSTRZEZENIE";
    y = ensureSpace(doc, y, 5);
    doc.text(ascii(`• ${st.label}  —  ${status}`), M, y);
    y += 5;
  }
  return y + 4;
}

function drawThresholds(doc: jsPDF, input: SessionReportInput, yStart: number): number {
  let y = ensureSpace(doc, yStart, 30);
  doc.setFont(FONT, "bold");
  doc.setFontSize(12);
  doc.text("Progi QC (per krok)", M, y);
  y += 6;

  doc.setFont(FONT, "bold");
  doc.setFontSize(8.5);
  const headers = ["Krok", "Y min/max", "minSharp", "minContr.", "maxWB", "Bial.", "Dyst. [cm]"];
  const cols = [M, M + 60, M + 90, M + 112, M + 134, M + 152, M + 165];
  headers.forEach((h, i) => doc.text(h, cols[i], y));
  y += 4;
  doc.setDrawColor(200);
  doc.line(M, y - 2, PAGE_W - M, y - 2);

  doc.setFont(FONT, "normal");
  for (const st of input.steps) {
    y = ensureSpace(doc, y, 6);
    const row = [
      ascii(st.label).slice(0, 38),
      `${st.minY}/${st.maxY}`,
      String(st.minSharp),
      String(st.minContrast),
      st.maxWB.toFixed(2),
      st.requireWhite ? "tak" : "nie",
      `${st.distanceCm.min}-${st.distanceCm.max}`,
    ];
    row.forEach((v, i) => doc.text(v, cols[i], y));
    y += 5;
  }
  return y + 4;
}

function drawShots(doc: jsPDF, input: SessionReportInput, yStart: number) {
  let y = ensureSpace(doc, yStart, 20);
  doc.setFont(FONT, "bold");
  doc.setFontSize(12);
  doc.text("Ujecia w sesji", M, y);
  y += 6;

  const thumbW = 46;
  const thumbH = 46;
  const rowH = thumbH + 6;

  for (const shot of input.shots) {
    y = ensureSpace(doc, y, rowH);
    const step = input.steps.find((s) => s.id === shot.stepId);

    // Thumb
    try {
      doc.addImage(shot.dataUrl, "JPEG", M, y, thumbW, thumbH, undefined, "FAST");
    } catch {
      doc.setDrawColor(180);
      doc.rect(M, y, thumbW, thumbH);
    }

    const tx = M + thumbW + 5;
    doc.setFont(FONT, "bold");
    doc.setFontSize(10);
    doc.text(ascii(step?.label ?? shot.stepId), tx, y + 5);

    doc.setFont(FONT, "normal");
    doc.setFontSize(8.5);
    const ts = new Date(shot.takenAt).toLocaleString("pl-PL");
    doc.text(ascii(`Zapisano: ${ts}`), tx, y + 10);

    const m = shot.metrics;
    const metricsLine =
      `Y=${m.y.toFixed(0)}  sigma=${m.contrast.toFixed(0)}  Lap=${m.sharpness.toFixed(0)}  ` +
      `R/G=${m.rgGain.toFixed(2)}  B/G=${m.bgGain.toFixed(2)}` +
      (m.distanceCm != null ? `  dyst.~${m.distanceCm}cm` : "");
    doc.text(metricsLine, tx, y + 15);

    // Pass badges
    const passes: Array<[string, boolean]> = [
      ["Eksp.", shot.qc.pass.exposure],
      ["Kontr.", shot.qc.pass.contrast],
      ["Ostr.", shot.qc.pass.sharpness],
      ["WB", shot.qc.pass.wb],
    ];
    if (step?.requireWhite) passes.push(["Biel", shot.qc.pass.white]);
    if (m.distanceCm != null) passes.push(["Dyst.", shot.qc.pass.distance]);

    let bx = tx;
    const by = y + 19;
    doc.setFontSize(8);
    for (const [label, ok] of passes) {
      const text = `${ok ? "OK" : "X"} ${label}`;
      const w = doc.getTextWidth(ascii(text)) + 3;
      if (ok) { doc.setFillColor(220, 252, 231); doc.setTextColor(22, 101, 52); }
      else { doc.setFillColor(254, 226, 226); doc.setTextColor(153, 27, 27); }
      doc.roundedRect(bx, by, w, 4.5, 1, 1, "F");
      doc.text(ascii(text), bx + 1.5, by + 3.3);
      bx += w + 2;
    }
    doc.setTextColor(0, 0, 0);

    if (shot.qc.reasons.length) {
      doc.setFontSize(8);
      doc.setTextColor(153, 27, 27);
      const wrap = doc.splitTextToSize(ascii("Uwagi: " + shot.qc.reasons.join("; ")), PAGE_W - tx - M);
      doc.text(wrap, tx, y + 28);
      doc.setTextColor(0, 0, 0);
    }

    y += rowH + 4;
  }
}

function drawFooter(doc: jsPDF) {
  const total = doc.getNumberOfPages();
  for (let p = 1; p <= total; p++) {
    doc.setPage(p);
    doc.setFont(FONT, "normal");
    doc.setFontSize(8);
    doc.setTextColor(120);
    doc.text(ascii(`MSC — raport sesji QC · strona ${p}/${total}`), PAGE_W / 2, PAGE_H - 6, { align: "center" });
    doc.setTextColor(0);
  }
}

export async function generateSessionPdf(input: SessionReportInput): Promise<jsPDF> {
  const requested = input.marginMm ?? 14;
  M = Math.max(8, Math.min(25, Math.round(requested)));
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  FONT = await setupPdfFonts(doc);
  drawHeader(doc, input);
  let y = M + 26;
  y = drawSummary(doc, input, y);
  y = drawThresholds(doc, input, y);
  drawShots(doc, input, y);
  drawFooter(doc);
  return doc;
}

