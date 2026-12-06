/**
 * Server function: generate (or refresh) a PDF report for a saved
 * skin-analysis session, store it in private Supabase Storage and return
 * a freshly signed sharing URL.
 */

import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { SkinAnalysisReportResult } from "./skinAnalysisReport.server";

export type { SkinAnalysisReportResult } from "./skinAnalysisReport.server";

export const generateSkinAnalysisReportFn = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { sessionId: string }) =>
    z.object({ sessionId: z.string().uuid() }).parse(input),
  )
  .handler(async ({ data, context }): Promise<SkinAnalysisReportResult> => {
    // RLS-scoped existence check first so an arbitrary UUID can't reach the
    // service-role path; admin client is used only for storage write + signed URL.
    const { data: owned, error } = await context.supabase
      .from("skin_analysis_sessions")
      .select("id")
      .eq("id", data.sessionId)
      .maybeSingle();
    if (error) throw new Error(error.message);
    if (!owned) throw new Error("Brak dostępu do tej sesji.");

    const { generateSkinAnalysisReport } = await import("./skinAnalysisReport.server");
    return generateSkinAnalysisReport({
      sessionId: data.sessionId,
      userId: context.userId,
    });
  });
