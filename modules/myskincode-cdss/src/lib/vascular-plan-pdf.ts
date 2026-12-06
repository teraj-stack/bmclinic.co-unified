import type { jsPDF as JsPDFType } from "jspdf";
import { DEVICES } from "@/lib/msc-devices";
import type { VascularPlan } from "@/lib/vascular-plan.functions";
import { setupPdfFonts, PDF_FONT_FALLBACK, PDF_FONT_FAMILY } from "@/lib/pdf-fonts";

let FONT: string = PDF_FONT_FALLBACK;

const PL_MAP: Record<string, string> = {
  ą: "a", ć: "c", ę: "e", ł: "l", ń: "n", ó: "o", ś: "s", ź: "z", ż: "z",
  Ą: "A", Ć: "C", Ę: "E", Ł: "L", Ń: "N", Ó: "O", Ś: "S", Ź: "Z", Ż: "Z",
};
const tr = (s: string) =>
  FONT === PDF_FONT_FAMILY ? s : (s ?? "").replace(/[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]/g, (c) => PL_MAP[c] ?? c);

function deviceName(id: string) {
  return DEVICES.find((d) => d.id === id)?.name ?? id;
}

export type VascularPdfTemplate = "short" | "standard" | "full";

export const PDF_TEMPLATE_LABELS: Record<VascularPdfTemplate, string> = {
  short: "Krótki",
  standard: "Standard",
  full: "Pełny",
};

export const PDF_TEMPLATE_DESCRIPTIONS: Record<VascularPdfTemplate, string> = {
  short: "Diagnoza + protokół zabiegowy + czerwone flagi",
  standard: "+ Post-Care 0–72h i tydz. 1–4, przeciwwskazania",
  full: "Wszystkie sekcje, w tym profilaktyka długoterminowa i zamienniki",
};

// Single source of truth for which sections each template includes.
// Mirrors the conditionals in `buildVascularPlanPdf` and is reused by the
// preview's diff view so it never drifts from the PDF output.
export const TEMPLATE_SECTIONS = [
  { key: "diagnosis", label: "Diagnoza" },
  { key: "pathophysiology", label: "Patofizjologia" },
  { key: "malassezia", label: "Eradykacja Malassezia (jeśli dotyczy)" },
  { key: "protocol", label: "Protokół zabiegowy — fazy i parametry" },
  { key: "deviceDetails", label: "Szczegóły urządzeń (cel, uzasadnienie, sekwencja)" },
  { key: "postCare72", label: "Post-Care 0–72h" },
  { key: "week1to4", label: "Post-Care tydz. 1–4" },
  { key: "week5to12", label: "Post-Care tydz. 5–12" },
  { key: "longTerm", label: "Profilaktyka długoterminowa" },
  { key: "substitutions", label: "Machine Matrix — zamienniki" },
  { key: "contraindications", label: "Przeciwwskazania" },
  { key: "redFlags", label: "Czerwone flagi pozabiegowe" },
] as const;

export type TemplateSectionKey = (typeof TEMPLATE_SECTIONS)[number]["key"];

export function getTemplateInclusion(
  template: VascularPdfTemplate,
): Record<TemplateSectionKey, boolean> {
  const isShort = template === "short";
  const isFull = template === "full";
  return {
    diagnosis: true,
    pathophysiology: !isShort,
    malassezia: true,
    protocol: true,
    deviceDetails: !isShort,
    postCare72: !isShort,
    week1to4: !isShort,
    week5to12: isFull,
    longTerm: isFull,
    substitutions: isFull,
    contraindications: !isShort,
    redFlags: true,
  };
}


export async function buildVascularPlanPdf(
  code: string,
  plan: VascularPlan,
  template: VascularPdfTemplate = "full",
  jsPDFCtor: typeof JsPDFType,
) {
  const doc = new jsPDFCtor({ unit: "mm", format: "a4" });
  FONT = await setupPdfFonts(doc);
  const W = 210;
  const H = 297;
  const M = 18;
  const maxW = W - M * 2;
  let y = M;

  const ensureSpace = (need: number) => {
    if (y + need > H - M) {
      doc.addPage();
      y = M;
    }
  };

  const writeText = (text: string, opts: { size?: number; bold?: boolean; color?: number; gap?: number } = {}) => {
    const { size = 10, bold = false, color = 0, gap = 1.5 } = opts;
    doc.setFont(FONT, bold ? "bold" : "normal");
    doc.setFontSize(size);
    doc.setTextColor(color);
    const lines = doc.splitTextToSize(tr(text), maxW) as string[];
    const lh = size * 0.45;
    ensureSpace(lines.length * lh + gap);
    for (const line of lines) {
      ensureSpace(lh);
      doc.text(line, M, y);
      y += lh;
    }
    y += gap;
  };

  const heading = (t: string) => {
    ensureSpace(10);
    y += 2;
    doc.setDrawColor(200);
    doc.line(M, y, W - M, y);
    y += 5;
    writeText(t, { size: 13, bold: true, gap: 2 });
  };

  const bullets = (items: string[]) => {
    if (!items?.length) {
      writeText("—", { size: 9, color: 130 });
      return;
    }
    for (const it of items) {
      const lines = doc.splitTextToSize(tr("• " + it), maxW - 4) as string[];
      const lh = 10 * 0.45;
      ensureSpace(lines.length * lh + 1);
      doc.setFont(FONT, "normal");
      doc.setFontSize(10);
      doc.setTextColor(30);
      for (const line of lines) {
        ensureSpace(lh);
        doc.text(line, M + 2, y);
        y += lh;
      }
      y += 1;
    }
    y += 1;
  };

  // Header
  doc.setFont(FONT, "bold");
  doc.setFontSize(18);
  doc.text(tr("Plan zabiegowy — Skóra naczyniowa"), M, y);
  y += 7;
  doc.setFont(FONT, "normal");
  doc.setFontSize(9);
  doc.setTextColor(120);
  doc.text(
    tr(
      `Kod: ${code}  •  Szablon: ${PDF_TEMPLATE_LABELS[template]}  •  Wygenerowano: ${new Date().toLocaleString("pl-PL")}`,
    ),
    M,
    y,
  );
  y += 6;
  doc.setTextColor(0);

  const inc = getTemplateInclusion(template);
  const includePathophys = inc.pathophysiology;
  const includeDeviceDetails = inc.deviceDetails;
  const includePostCare72 = inc.postCare72;
  const includeWeek1to4 = inc.week1to4;
  const includeWeek5to12 = inc.week5to12;
  const includeLongTerm = inc.longTerm;
  const includeSubstitutions = inc.substitutions;
  const includeContraindications = inc.contraindications;
  const includeMalassezia = inc.malassezia;
  const includeRedFlags = inc.redFlags;

  heading(`Diagnoza ${code}`);
  writeText(plan.diagnosis, { size: 10 });
  if (includePathophys && plan.pathophysiology) {
    writeText(plan.pathophysiology, { size: 9, color: 90 });
  }

  if (includeMalassezia && plan.malasseziaProtocol) {
    heading("Eradykacja Malassezia (warunek wstepny)");
    writeText(plan.malasseziaProtocol, { size: 10 });
  }

  heading("Protokol zabiegowy");
  if (!plan.protocol?.length) {
    writeText("Brak faz.", { size: 9, color: 130 });
  } else {
    plan.protocol.forEach((stage, i) => {
      ensureSpace(12);
      writeText(`${i + 1}. ${stage.name}  (${stage.timing})`, { size: 11, bold: true, gap: 1 });
      if (includeDeviceDetails) {
        writeText(`Cel: ${stage.goal}`, { size: 9, color: 80 });
      }
      stage.devices.forEach((d) => {
        writeText(deviceName(d.deviceId), { size: 10, bold: true, gap: 0.5 });
        writeText(`Parametry: ${d.parameters}`, { size: 9 });
        if (includeDeviceDetails) {
          writeText(`Uzasadnienie: ${d.rationale}`, { size: 9 });
          writeText(`Sekwencja: ${d.sequence}`, { size: 9, gap: 2 });
        } else {
          y += 1;
        }
      });
    });
  }

  if (includePostCare72) {
    heading("Post-Care 0–72h");
    bullets(plan.postCare.phase72h);
  }
  if (includeWeek1to4) {
    heading("Post-Care tydz. 1–4");
    bullets(plan.postCare.week1to4);
  }
  if (includeWeek5to12) {
    heading("Post-Care tydz. 5–12");
    bullets(plan.postCare.week5to12);
  }
  if (includeLongTerm) {
    heading("Profilaktyka dlugoterminowa");
    bullets(plan.postCare.longTerm);
  }

  if (includeSubstitutions && plan.substitutions?.length) {
    heading("Machine Matrix — zamienniki");
    bullets(plan.substitutions);
  }
  if (includeContraindications && plan.contraindications?.length) {
    heading("Przeciwwskazania");
    bullets(plan.contraindications);
  }
  if (includeRedFlags && plan.redFlags?.length) {
    heading("Czerwone flagi pozabiegowe");
    bullets(plan.redFlags);
  }

  // Footer page numbers
  const pages = doc.getNumberOfPages();
  for (let p = 1; p <= pages; p++) {
    doc.setPage(p);
    doc.setFont(FONT, "normal");
    doc.setFontSize(8);
    doc.setTextColor(140);
    doc.text(tr(`MySkinCode • Strona ${p}/${pages}`), W - M, H - 8, { align: "right" });
  }

  const filename = `plan-naczyniowy-${code}-${template}-${new Date().toISOString().slice(0, 10)}.pdf`;
  return { doc, filename };
}

export async function exportVascularPlanPdf(
  code: string,
  plan: VascularPlan,
  template: VascularPdfTemplate = "full",
) {
  const { jsPDF } = await import("jspdf");
  const { doc, filename } = await buildVascularPlanPdf(code, plan, template, jsPDF);
  doc.save(filename);
}

export async function getVascularPlanPdfBlobUrl(
  code: string,
  plan: VascularPlan,
  template: VascularPdfTemplate = "full",
) {
  const { jsPDF } = await import("jspdf");
  const { doc, filename } = await buildVascularPlanPdf(code, plan, template, jsPDF);
  const blob = doc.output("blob");
  const url = URL.createObjectURL(blob);
  return { url, filename, pages: doc.getNumberOfPages() };
}
