/**
 * Server functions for listing and reading past skin-analysis sessions.
 *
 * Both functions are scoped to the authenticated caller via
 * `requireSupabaseAuth`. Reads go through the user-scoped Supabase client so
 * RLS on `public.skin_analysis_sessions` enforces ownership. The detail
 * endpoint additionally refreshes the private storage signed URL.
 */

import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { Database } from "@/integrations/supabase/types";
import type { SkinAnalysisResult } from "./skinAnalysis.server";

type SessionRow = Database["public"]["Tables"]["skin_analysis_sessions"]["Row"];

export type SkinAnalysisSessionSummary = {
  id: string;
  status: SessionRow["status"];
  source: string;
  createdAt: string;
  skinType: string | null;
  confidence: number | null;
  errorMessage: string | null;
};

export type SkinAnalysisSessionDetail = SkinAnalysisSessionSummary & {
  analysis: SkinAnalysisResult | null;
  imageUrl: string | null;
  imagePath: string | null;
  llmProvider: string | null;
  llmModel: string | null;
  totalLatencyMs: number | null;
  photoQualityScore: number | null;
  photoQualityStatus: string | null;
};

function toSummary(row: SessionRow): SkinAnalysisSessionSummary {
  const analysis = row.analysis as SkinAnalysisResult | null;
  return {
    id: row.id,
    status: row.status,
    source: row.source,
    createdAt: row.created_at,
    skinType: analysis?.skinType ?? null,
    confidence: analysis?.confidence ?? null,
    errorMessage: row.error_message,
  };
}

export const listSkinAnalysisSessionsFn = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<SkinAnalysisSessionSummary[]> => {
    const { data, error } = await context.supabase
      .from("skin_analysis_sessions")
      .select(
        "id, status, source, created_at, analysis, error_message",
      )
      .order("created_at", { ascending: false })
      .limit(50);
    if (error) throw new Error(error.message);
    return (data ?? []).map((row) => toSummary(row as SessionRow));
  });

export const getSkinAnalysisSessionFn = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { id: string }) =>
    z.object({ id: z.string().uuid() }).parse(input),
  )
  .handler(async ({ data, context }): Promise<SkinAnalysisSessionDetail | null> => {
    const { data: row, error } = await context.supabase
      .from("skin_analysis_sessions")
      .select("*")
      .eq("id", data.id)
      .maybeSingle();
    if (error) throw new Error(error.message);
    if (!row) return null;

    let imageUrl: string | null = null;
    if (row.image_path) {
      const { isOwnedSkinPath } = await import("./skinAnalysisHistory.server");
      if (isOwnedSkinPath(row.image_path, row.user_id)) {
        // Sign using the caller's RLS-scoped Supabase client so storage.objects RLS applies.
        const { data: signed } = await context.supabase.storage
          .from("skin-scans")
          .createSignedUrl(row.image_path, 60 * 15);
        imageUrl = signed?.signedUrl ?? null;
      }
    }

    const summary = toSummary(row as SessionRow);
    return {
      ...summary,
      analysis: (row.analysis as SkinAnalysisResult | null) ?? null,
      imageUrl,
      imagePath: row.image_path,
      llmProvider: row.llm_provider,
      llmModel: row.llm_model,
      totalLatencyMs: row.total_latency_ms,
      photoQualityScore: row.photo_quality_score,
      photoQualityStatus: row.photo_quality_status,
    };
  });

export const deleteSkinAnalysisSessionFn = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { id: string }) =>
    z.object({ id: z.string().uuid() }).parse(input),
  )
  .handler(async ({ data, context }): Promise<{ ok: true }> => {
    const { data: row, error } = await context.supabase
      .from("skin_analysis_sessions")
      .select("id, user_id, image_path, report_path")
      .eq("id", data.id)
      .eq("user_id", context.userId)
      .maybeSingle();
    if (error) throw new Error(error.message);
    if (!row) throw new Error("Nie znaleziono sesji lub brak uprawnień.");

    const { deleteSkinAnalysisSessionArtifacts } = await import(
      "./skinAnalysisHistory.server"
    );
    await deleteSkinAnalysisSessionArtifacts({
      sessionId: row.id,
      userId: context.userId,
      imagePath: row.image_path,
      reportPath: row.report_path,
    });
    return { ok: true };
  });
