/**
 * Server-side generation of skin-analysis PDF reports.
 *
 * Loads a saved session, renders a PDF via jsPDF (pure JS — works on
 * Cloudflare Workers), uploads it to the private `skin-analysis-reports`
 * bucket, persists the path on the row and returns a fresh signed URL.
 */

import { jsPDF } from "jspdf";

import { supabaseAdmin } from "@/integrations/supabase/client.server";
import type { Database } from "@/integrations/supabase/types";
import type { SkinAnalysisResult } from "./skinAnalysis.server";

type SessionRow = Database["public"]["Tables"]["skin_analysis_sessions"]["Row"];

const REPORT_BUCKET = "skin-analysis-reports";
const REPORT_SIGNED_URL_TTL = 5 * 60; // 5 minutes — short-lived download link
const MARGIN = 14;
const LINE_HEIGHT = 5.5;

export type SkinAnalysisReportResult = {
  sessionId: string;
  reportPath: string;
  signedUrl: string;
  signedUrlExpiresAt: string;
};

function renderPdf(session: SessionRow, analysis: SkinAnalysisResult): Uint8Array {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const contentWidth = pageWidth - MARGIN * 2;
  let y = MARGIN;

  const ensureSpace = (needed: number) => {
    if (y + needed > pageHeight - MARGIN) {
      doc.addPage();
      y = MARGIN;
    }
  };

  const text = (
    str: string,
    opts: { size?: number; bold?: boolean; color?: [number, number, number] } = {},
  ) => {
    const { size = 10, bold = false, color = [20, 20, 20] } = opts;
    doc.setFont("helvetica", bold ? "bold" : "normal");
    doc.setFontSize(size);
    doc.setTextColor(color[0], color[1], color[2]);
    const lines = doc.splitTextToSize(str, contentWidth) as string[];
    for (const line of lines) {
      ensureSpace(LINE_HEIGHT);
      doc.text(line, MARGIN, y);
      y += LINE_HEIGHT;
    }
  };

  const heading = (str: string) => {
    y += 2;
    ensureSpace(8);
    text(str, { size: 13, bold: true });
    y += 1;
  };

  text("Raport analizy skóry (CDSS)", { size: 18, bold: true });
  const created = new Date(session.created_at).toLocaleString("pl-PL");
  text(`Sesja: ${session.id}`, { size: 9, color: [110, 110, 110] });
  text(`Wykonano: ${created}`, { size: 9, color: [110, 110, 110] });
  text(
    "Raport ma charakter konsultacyjny (CDSS) i nie zastępuje diagnozy lekarskiej.",
    { size: 9, color: [110, 110, 110] },
  );

  heading("Typ skóry");
  text(`${analysis.skinType} — pewność ${Math.round(analysis.confidence * 100)}%`);

  heading("Podsumowanie");
  text(analysis.summary);

  if (analysis.observedCharacteristics.length) {
    heading("Obserwacje");
    for (const c of analysis.observedCharacteristics) {
      text(`• ${c.label} (${c.severity}, ${c.zone})`, { bold: true });
      text(`  ${c.evidence}`);
    }
  }

  if (analysis.routineRecommendations.length) {
    heading("Rekomendacje pielęgnacyjne");
    analysis.routineRecommendations.forEach((r, i) => {
      text(`${i + 1}. ${r.title}`, { bold: true });
      text(`   ${r.reason}`);
      text(`   ${r.howToApply}`, { color: [90, 90, 90] });
    });
  }

  if (analysis.cautionNotes.length) {
    heading("Środki ostrożności");
    for (const n of analysis.cautionNotes) text(`• ${n}`);
  }

  if (analysis.analysisLimitations.length) {
    heading("Ograniczenia analizy");
    for (const n of analysis.analysisLimitations) text(`• ${n}`, { color: [90, 90, 90] });
  }

  if (analysis.advancedTreatments.length) {
    heading("Sugerowane technologie hi-tech");
    for (const t of analysis.advancedTreatments) {
      text(`• ${t.label}`, { bold: true });
      text(`  ${t.reason}`);
      text(`  ${t.caution}`, { color: [90, 90, 90] });
    }
    if (analysis.advancedTreatmentsDisclaimer) {
      y += 1;
      text(analysis.advancedTreatmentsDisclaimer, { size: 8, color: [110, 110, 110] });
    }
  }

  const total = doc.getNumberOfPages();
  for (let i = 1; i <= total; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(130, 130, 130);
    doc.text(
      `MySkinCode · ${session.id.slice(0, 8)} · str. ${i}/${total}`,
      pageWidth - MARGIN,
      pageHeight - 6,
      { align: "right" },
    );
  }

  const out = doc.output("arraybuffer");
  return new Uint8Array(out);
}

export async function generateSkinAnalysisReport(params: {
  sessionId: string;
  userId: string;
}): Promise<SkinAnalysisReportResult> {
  const { data: session, error: loadError } = await supabaseAdmin
    .from("skin_analysis_sessions")
    .select("*")
    .eq("id", params.sessionId)
    .maybeSingle();

  if (loadError) throw new Error(loadError.message);
  if (!session) throw new Error("Nie znaleziono sesji analizy.");
  if (session.user_id !== params.userId) {
    throw new Error("Brak dostępu do tej sesji.");
  }
  if (session.status !== "completed" || !session.analysis) {
    throw new Error("Sesja nie zawiera ukończonego wyniku do wygenerowania raportu.");
  }

  const analysis = session.analysis as unknown as SkinAnalysisResult;
  const bytes = renderPdf(session as SessionRow, analysis);

  const reportPath = `${params.userId}/${session.id}.pdf`;
  const { error: uploadError } = await supabaseAdmin.storage
    .from(REPORT_BUCKET)
    .upload(reportPath, bytes, {
      contentType: "application/pdf",
      upsert: true,
    });
  if (uploadError) throw new Error(`Nie udało się zapisać raportu: ${uploadError.message}`);

  const generatedAt = new Date().toISOString();
  const { error: updateError } = await supabaseAdmin
    .from("skin_analysis_sessions")
    .update({ report_path: reportPath, report_generated_at: generatedAt })
    .eq("id", session.id);
  if (updateError) {
    console.warn("[skin-analysis-report] update row failed", updateError.message);
  }

  const { data: signed, error: signError } = await supabaseAdmin.storage
    .from(REPORT_BUCKET)
    .createSignedUrl(reportPath, REPORT_SIGNED_URL_TTL);
  if (signError || !signed?.signedUrl) {
    throw new Error(`Nie udało się wygenerować linku: ${signError?.message ?? "brak URL"}`);
  }

  const expiresAt = new Date(Date.now() + REPORT_SIGNED_URL_TTL * 1000).toISOString();
  return {
    sessionId: session.id,
    reportPath,
    signedUrl: signed.signedUrl,
    signedUrlExpiresAt: expiresAt,
  };
}
