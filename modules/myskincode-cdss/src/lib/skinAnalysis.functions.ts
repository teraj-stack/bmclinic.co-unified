/**
 * Public serverFn wrapper for the skin-analysis pipeline.
 *
 * Requires an authenticated session — `requireSupabaseAuth` rejects
 * anonymous calls before the heavy LLM path runs. The actual pipeline
 * lives in `skinAnalysis.server.ts` and is loaded dynamically so its
 * service-role imports never leak into the client bundle.
 */

import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";

import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

import type { AnalyzeSkinImageInput, SkinAnalysisResult } from "./skinAnalysis.server";

export type AnalyzeSkinImageOutput = {
  analysis: SkinAnalysisResult;
  imageUrl: string;
  photoGuidelines: readonly string[];
  sessionId: string | null;
};

export const analyzeSkinImageFn = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: AnalyzeSkinImageInput) => data)
  .handler(async ({ data, context }): Promise<AnalyzeSkinImageOutput> => {
    const { analyzeSkinImage } = await import("./skinAnalysis.server");
    const userAgent = getRequestHeader("user-agent") ?? null;
    const forwardedFor = getRequestHeader("x-forwarded-for") ?? null;
    const result = await analyzeSkinImage(data, {
      path: "/api/skin-analysis/analyze",
      clientIdentifier: context.userId,
      userId: context.userId,
      userAgent,
      forwardedFor,
    });
    return {
      analysis: result.analysis,
      imageUrl: result.imageUrl,
      photoGuidelines: result.photoGuidelines,
      sessionId: result.sessionId,
    };
  });

