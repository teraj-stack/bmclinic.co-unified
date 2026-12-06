import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const reportSchema = z.object({
  source: z.string().min(1).max(64),
  code: z.string().max(64).nullable().optional(),
  context: z.record(z.string().min(1).max(128), z.unknown()).default({}),
  errorName: z.string().max(128).default("Error"),
  errorMessage: z.string().max(2000).default(""),
  errorStack: z.string().max(20000).default(""),
  stage: z.string().max(128).default(""),
  userAgent: z.string().max(512).default(""),
});

export const savePdfErrorReport = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input) => reportSchema.parse(input))
  .handler(async ({ data, context }) => {
    const { supabase, userId } = context;
    const { data: row, error } = await supabase
      .from("pdf_error_reports")
      .insert({
        user_id: userId,
        source: data.source,
        code: data.code ?? null,
        context: data.context as never,
        error_name: data.errorName,
        error_message: data.errorMessage,
        error_stack: data.errorStack,
        stage: data.stage,
        user_agent: data.userAgent,
      })
      .select("id, created_at")
      .single();
    if (error) {
      console.error("[pdf-error-reports] insert failed", error);
      throw new Error("Nie udało się zapisać raportu błędu.");
    }
    return { id: row.id as string, createdAt: row.created_at as string };
  });
