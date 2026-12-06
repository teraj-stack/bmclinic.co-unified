import { jsPDF } from "jspdf";
import QRCode from "qrcode";
import { inferMSC, severityScore, type Reaction } from "./msc-grade";
import { setupPdfFonts, PDF_FONT_FALLBACK, PDF_FONT_FAMILY } from "./pdf-fonts";

let FONT: string = PDF_FONT_FALLBACK;

const PL_MAP: Record<string, string> = {
  ą: "a", ć: "c", ę: "e", ł: "l", ń: "n", ó: "o", ś: "s", ź: "z", ż: "z",
  Ą: "A", Ć: "C", Ę: "E", Ł: "L", Ń: "N", Ó: "O", Ś: "S", Ź: "Z", Ż: "Z",
};
const tr = (s: string) =>
  FONT === PDF_FONT_FAMILY ? s : s.replace(/[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]/g, (c) => PL_MAP[c] ?? c);

export interface VisitCardPdfInput {
  visitId: string;
  clientName: string;
  createdAt: string;
  protocolName?: string | null;
  parametersNotes?: string;
  reactionImmediate: Reaction | null;
  reaction10min: Reaction | null;
  reaction20min: Reaction | null;
  shareToken?: string | null;
}

export async function exportVisitCardPdf(input: VisitCardPdfInput) {
  const {
    visitId, clientName, createdAt, protocolName, parametersNotes,
    reactionImmediate, reaction10min, reaction20min, shareToken,
  } = input;

  const msc = inferMSC([reactionImmediate, reaction10min, reaction20min]);
  const prevMsc = inferMSC([reactionImmediate]);

  const slots: Array<{ label: string; r: Reaction | null }> = [
    { label: "0 min", r: reactionImmediate },
    { label: "10 min", r: reaction10min },
    { label: "20 min", r: reaction20min },
  ];

  const qrPayload = {
    v: 1,
    id: visitId,
    date: createdAt,
    client: clientName,
    protocol: protocolName ?? null,
    notes: parametersNotes ?? null,
    msc: msc.code,
    prev_msc: prevMsc.code,
    reactions: {
      "0min": reactionImmediate,
      "10min": reaction10min,
      "20min": reaction20min,
    },
    ...(shareToken ? { share: shareToken } : {}),
  };
  const qrDataUrl = await QRCode.toDataURL(JSON.stringify(qrPayload), {
    errorCorrectionLevel: "M",
    margin: 1,
    width: 512,
    color: { dark: "#0a0a0a", light: "#ffffff" },
  });

  const doc = new jsPDF({ unit: "mm", format: "a4" });
  FONT = await setupPdfFonts(doc);
  const W = 210;
  const M = 18;
  let y = M;

  doc.setFont(FONT, "bold");
  doc.setFontSize(18);
  doc.text(tr("Karta wizyty — MySkinCode"), M, y);
  y += 7;

  doc.setFont(FONT, "normal");
  doc.setFontSize(9);
  doc.setTextColor(120);
  doc.text(tr(`Wygenerowano: ${new Date().toLocaleString("pl-PL")}`), M, y);
  y += 8;
  doc.setTextColor(0);
  doc.setDrawColor(200);
  doc.line(M, y, W - M, y);
  y += 6;

  // Header: client + MSC badge
  doc.setFont(FONT, "bold");
  doc.setFontSize(14);
  doc.text(tr(clientName), M, y);
  doc.setFont(FONT, "normal");
  doc.setFontSize(10);
  doc.setTextColor(110);
  doc.text(
    tr(`${protocolName ?? "bez protokolu"} · ${new Date(createdAt).toLocaleString("pl-PL")}`),
    M, y + 5,
  );
  doc.setTextColor(0);

  // MSC box top-right
  const boxX = W - M - 55;
  const boxY = y - 5;
  doc.setDrawColor(180);
  doc.roundedRect(boxX, boxY, 55, 16, 2, 2);
  doc.setFontSize(8);
  doc.setTextColor(110);
  doc.text(tr("Kod MSC"), boxX + 3, boxY + 4);
  doc.setFont(FONT, "bold");
  doc.setFontSize(13);
  doc.setTextColor(0);
  doc.text(msc.code, boxX + 3, boxY + 10);
  doc.setFont(FONT, "normal");
  doc.setFontSize(8);
  doc.setTextColor(110);
  doc.text(tr(msc.label), boxX + 3, boxY + 14);
  doc.setTextColor(0);

  y += 14;
  doc.line(M, y, W - M, y);
  y += 8;

  // Chart
  doc.setFont(FONT, "bold");
  doc.setFontSize(12);
  doc.text(tr("Zaawansowanie zmian skornych (0 / 10 / 20 min)"), M, y);
  y += 6;

  const chartX = M;
  const chartY = y;
  const chartW = W - 2 * M;
  const chartH = 55;
  const padL = 10;
  const padB = 8;
  const innerX = chartX + padL;
  const innerY = chartY;
  const innerW = chartW - padL;
  const innerH = chartH - padB;
  const maxVal = 6;

  // Axes
  doc.setDrawColor(220);
  doc.setLineWidth(0.2);
  for (let v = 0; v <= maxVal; v++) {
    const yy = innerY + innerH - (v / maxVal) * innerH;
    doc.line(innerX, yy, innerX + innerW, yy);
    doc.setFontSize(7);
    doc.setTextColor(140);
    doc.text(String(v), chartX, yy + 1);
  }
  doc.setTextColor(0);

  // G2 / G3 reference lines
  const drawRef = (v: number, color: [number, number, number], label: string) => {
    const yy = innerY + innerH - (v / maxVal) * innerH;
    doc.setDrawColor(...color);
    doc.setLineDashPattern([1, 1], 0);
    doc.line(innerX, yy, innerX + innerW, yy);
    doc.setLineDashPattern([], 0);
    doc.setFontSize(7);
    doc.setTextColor(...color);
    doc.text(label, innerX + innerW - 6, yy - 0.6);
    doc.setTextColor(0);
  };
  drawRef(3, [217, 119, 6], "G2");
  drawRef(4, [220, 38, 38], "G3");

  // Grouped bars
  const groupW = innerW / slots.length;
  const barW = 5;
  const gap = 2;
  const series: Array<{ key: keyof typeof colors; label: string; get: (r: Reaction | null) => number }> = [
    { key: "redness", label: "Rumien", get: (r) => r?.redness ?? 0 },
    { key: "blanching", label: "Zblednie", get: (r) => r?.blanching ?? 0 },
    { key: "edema", label: "Obrzek", get: (r) => (r?.edema ? 1 : 0) },
  ];
  const colors = {
    redness: [220, 38, 38] as [number, number, number],
    blanching: [148, 163, 184] as [number, number, number],
    edema: [234, 88, 12] as [number, number, number],
  };

  slots.forEach((slot, i) => {
    const gx = innerX + i * groupW + (groupW - (barW * series.length + gap * (series.length - 1))) / 2;
    series.forEach((s, j) => {
      const v = s.get(slot.r);
      const h = (v / maxVal) * innerH;
      const bx = gx + j * (barW + gap);
      const by = innerY + innerH - h;
      doc.setFillColor(...colors[s.key]);
      doc.rect(bx, by, barW, h, "F");
    });
    doc.setFontSize(8);
    doc.setTextColor(80);
    doc.text(slot.label, innerX + i * groupW + groupW / 2, innerY + innerH + 5, { align: "center" });
    const total = severityScore(slot.r);
    doc.setFontSize(7);
    doc.setTextColor(120);
    doc.text(tr(`suma ${total}`), innerX + i * groupW + groupW / 2, innerY + innerH + 8, { align: "center" });
    doc.setTextColor(0);
  });

  y = chartY + chartH + 6;

  // Legend
  doc.setFontSize(8);
  let lx = M;
  series.forEach((s) => {
    doc.setFillColor(...colors[s.key]);
    doc.rect(lx, y - 3, 3, 3, "F");
    doc.setTextColor(60);
    doc.text(tr(s.label), lx + 4.5, y - 0.5);
    lx += 25;
  });
  doc.setTextColor(0);
  y += 4;

  // Immediate reaction + QR
  y += 4;
  const colW = (W - 2 * M - 8) / 2;
  const leftX = M;
  const rightX = M + colW + 8;
  const blockY = y;
  const blockH = 50;

  // Left block — reakcja 0 min
  doc.setDrawColor(200);
  doc.roundedRect(leftX, blockY, colW, blockH, 2, 2);
  doc.setFontSize(8);
  doc.setTextColor(110);
  doc.text(tr("Reakcja bezposrednio po zabiegu (0 min)"), leftX + 3, blockY + 5);
  doc.setTextColor(0);
  if (reactionImmediate) {
    doc.setFont(FONT, "bold");
    doc.setFontSize(10);
    doc.text(tr(`Rumien: ${reactionImmediate.redness}/5`), leftX + 3, blockY + 13);
    doc.text(tr(`Zblednie: ${reactionImmediate.blanching}/5`), leftX + 3, blockY + 19);
    doc.text(tr(`Obrzek: ${reactionImmediate.edema ? "Tak" : "Nie"}`), leftX + 3, blockY + 25);
    doc.setFont(FONT, "normal");
    doc.setFontSize(8);
    doc.setTextColor(110);
    doc.text(tr(`Stopien wstepny: ${prevMsc.code}`), leftX + 3, blockY + 31);
    doc.setTextColor(0);
    if (reactionImmediate.notes) {
      const w = doc.splitTextToSize(tr(reactionImmediate.notes), colW - 6);
      doc.setFontSize(8);
      doc.text(w.slice(0, 3), leftX + 3, blockY + 37);
    }
  } else {
    doc.setFontSize(9);
    doc.setTextColor(140);
    doc.text(tr("Brak zapisu."), leftX + 3, blockY + 13);
    doc.setTextColor(0);
  }

  // Right block — QR
  doc.roundedRect(rightX, blockY, colW, blockH, 2, 2);
  const qrSize = 38;
  const qrX = rightX + (colW - qrSize) / 2;
  const qrY = blockY + 4;
  doc.addImage(qrDataUrl, "PNG", qrX, qrY, qrSize, qrSize);
  doc.setFontSize(7);
  doc.setTextColor(110);
  doc.text(tr("Skan: data · zabieg · reakcje"), rightX + colW / 2, blockY + blockH - 3, { align: "center" });
  doc.setTextColor(0);

  y = blockY + blockH + 6;

  // Description
  doc.setFontSize(9);
  doc.setTextColor(80);
  const desc = doc.splitTextToSize(tr(msc.description), W - 2 * M);
  doc.text(desc, M, y);
  y += desc.length * 4 + 2;

  if (parametersNotes) {
    y += 3;
    doc.setFont(FONT, "bold");
    doc.setFontSize(10);
    doc.setTextColor(0);
    doc.text(tr("Parametry zabiegu"), M, y);
    y += 5;
    doc.setFont(FONT, "normal");
    doc.setFontSize(9);
    doc.setTextColor(60);
    const lines = doc.splitTextToSize(tr(parametersNotes), W - 2 * M);
    doc.text(lines, M, y);
    y += lines.length * 4;
  }

  // Footer
  if (y > 275) { doc.addPage(); y = M; }
  doc.setDrawColor(220);
  doc.line(M, 285, W - M, 285);
  doc.setFont(FONT, "italic");
  doc.setFontSize(8);
  doc.setTextColor(120);
  doc.text(tr(`ID wizyty: ${visitId}`), M, 290);
  doc.text(tr("MySkinCode · MSC-MATRIX V2"), W - M, 290, { align: "right" });

  const safeName = tr(clientName).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 40) || "wizyta";
  const dateStr = new Date(createdAt).toISOString().slice(0, 10);
  doc.save(`karta-wizyty-${safeName}-${dateStr}.pdf`);
}
