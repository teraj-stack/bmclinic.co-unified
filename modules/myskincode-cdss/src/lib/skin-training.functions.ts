import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { performAdminCheck, type AdminGuardSupabase } from "./admin-guard.functions";

/**
 * Server functions for the skin-training module:
 * - CRUD for skin_training_cases
 * - embedding generation (calls Lovable AI Gateway /embeddings)
 * - RAG retrieval (match_skin_training_cases SQL function)
 *
 * Embedding helpers and the actual gateway call live in .server.ts files,
 * which we import lazily inside handlers to keep them out of the client bundle.
 */

const StatusEnum = z.enum(["draft", "validated", "gold"]);

const StringArray = z
  .array(z.string().trim().max(120))
  .max(50)
  .default([]);

const CaseInputSchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string().trim().max(200).optional().nullable(),
  status: StatusEnum.default("draft"),
  fitzpatrick: z.number().int().min(1).max(6).optional().nullable(),
  location: z.string().trim().max(200).optional().nullable(),
  main_problem: z.string().trim().max(200).optional().nullable(),
  symptoms: StringArray,
  duration_days: z.number().int().min(0).max(36500).optional().nullable(),
  prior_treatments: z.string().trim().max(4000).optional().nullable(),
  contraindications: StringArray,
  meds: StringArray,
  age: z.number().int().min(0).max(120).optional().nullable(),
  sex: z.enum(["F", "M", "X"]).optional().nullable(),
  season: z.enum(["spring", "summer", "autumn", "winter"]).optional().nullable(),
  free_text: z.string().trim().max(20_000).optional().nullable(),
  gold_plan: z.unknown().optional().nullable(),
  source_visit_id: z.string().uuid().optional().nullable(),
  scan_ids: z.array(z.string().uuid()).max(50).default([]),
  is_few_shot_example: z.boolean().default(false),
});

export type SkinTrainingCaseInput = z.infer<typeof CaseInputSchema>;

const FiltersSchema = z.object({
  status: StatusEnum.optional(),
  search: z.string().trim().max(200).optional(),
  fewShotOnly: z.boolean().optional(),
  limit: z.number().int().min(1).max(200).default(100),
}).default({ limit: 100 });

// ---- List ---------------------------------------------------------------

export const listTrainingCases = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => FiltersSchema.parse(input ?? {}))
  .handler(async ({ data, context }) => {
    let q = context.supabase
      .from("skin_training_cases")
      .select(
        "id, title, status, fitzpatrick, location, main_problem, age, sex, is_few_shot_example, embedded_at, created_at, updated_at",
      )
      .order("created_at", { ascending: false })
      .limit(data.limit);
    if (data.status) q = q.eq("status", data.status);
    if (data.fewShotOnly) q = q.eq("is_few_shot_example", true);
    if (data.search) {
      const clean = data.search.replace(/[%_(),.*"\\]/g, "").replace(/\s+/g, " ").trim();
      if (clean.length > 0) {
        const s = `%${clean}%`;
        q = q.or(
          `title.ilike.${s},main_problem.ilike.${s},location.ilike.${s},free_text.ilike.${s}`,
        );
      }
    }
    const { data: rows, error } = await q;
    if (error) throw new Error(error.message);
    return { cases: rows ?? [] };
  });

// ---- Get one ------------------------------------------------------------

export const getTrainingCase = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({ id: z.string().uuid() }).parse(input))
  .handler(async ({ data, context }) => {
    const { data: row, error } = await context.supabase
      .from("skin_training_cases")
      .select("*")
      .eq("id", data.id)
      .maybeSingle();
    if (error) throw new Error(error.message);
    if (!row) throw new Error("Nie znaleziono przypadku");
    return { case: row };
  });

// ---- Upsert -------------------------------------------------------------

export const upsertTrainingCase = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => CaseInputSchema.parse(input))
  .handler(async ({ data, context }) => {
    const { id, ...rest } = data;
    if (rest.status !== "draft") {
      const adminCheck = await performAdminCheck({
        supabase: context.supabase as unknown as AdminGuardSupabase,
        userId: context.userId,
      });
      if (!adminCheck.ok) {
        throw new Error("Tylko administrator może zatwierdzać przypadki jako validated lub gold.");
      }
    }
    // gold_plan comes in as unknown via zod; Supabase typings expect Json.
    const restJson = rest as unknown as Record<string, unknown>;
    const payload = {
      ...restJson,
      created_by: context.userId,
    };

    const { data: row, error } = id
      ? await context.supabase
          .from("skin_training_cases")
          .update(restJson as never)
          .eq("id", id)
          .select("*")
          .single()
      : await context.supabase
          .from("skin_training_cases")
          .insert(payload as never)
          .select("*")
          .single();
    if (error) throw new Error(error.message);

    // Generate embedding on save. Failure should not block save.
    let embedded = false;
    try {
      const { embedSkinText, buildEmbeddingText, SKIN_EMBED_MODEL } = await import(
        "./skin-training-embed.server"
      );
      const text = buildEmbeddingText(row);
      if (text.trim()) {
        const result = await embedSkinText(text);
        if ("vector" in result) {
          // pgvector accepts a string literal "[a,b,c]"
          const vecLit = `[${result.vector.join(",")}]`;
          const { error: updErr } = await context.supabase
            .from("skin_training_cases")
            .update({
              embedding: vecLit,
              embedding_text: text,
              embedding_model: SKIN_EMBED_MODEL,
              embedded_at: new Date().toISOString(),
            })
            .eq("id", row.id);
          if (!updErr) embedded = true;
          else console.error("[skin-training] embedding update failed:", updErr.message);
        } else {
          console.error("[skin-training] embed failed:", result);
        }
      }
    } catch (err) {
      console.error("[skin-training] embedding pipeline error:", err);
    }

    return { case: row, embedded };
  });

// ---- Status change ------------------------------------------------------

export const setTrainingCaseStatus = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) =>
    z.object({ id: z.string().uuid(), status: StatusEnum }).parse(input),
  )
  .handler(async ({ data, context }) => {
    if (data.status !== "draft") {
      const adminCheck = await performAdminCheck({
        supabase: context.supabase as unknown as AdminGuardSupabase,
        userId: context.userId,
      });
      if (!adminCheck.ok) {
        throw new Error("Tylko administrator może zatwierdzać przypadki jako validated lub gold.");
      }
    }
    const { error } = await context.supabase
      .from("skin_training_cases")
      .update({ status: data.status })
      .eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

// ---- Toggle few-shot ----------------------------------------------------

export const toggleFewShot = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) =>
    z.object({ id: z.string().uuid(), value: z.boolean() }).parse(input),
  )
  .handler(async ({ data, context }) => {
    const { error } = await context.supabase
      .from("skin_training_cases")
      .update({ is_few_shot_example: data.value })
      .eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

// ---- Delete -------------------------------------------------------------

export const deleteTrainingCase = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({ id: z.string().uuid() }).parse(input))
  .handler(async ({ data, context }) => {
    const { error } = await context.supabase
      .from("skin_training_cases")
      .delete()
      .eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

// ---- RAG retrieval ------------------------------------------------------

export const findSimilarCases = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) =>
    z
      .object({
        text: z.string().min(1).max(20_000),
        k: z.number().int().min(1).max(20).default(5),
        onlyGold: z.boolean().default(true),
        minSimilarity: z.number().min(0).max(1).default(0),
      })
      .parse(input),
  )
  .handler(async ({ data, context }) => {
    const { embedSkinText } = await import("./skin-training-embed.server");
    const emb = await embedSkinText(data.text);
    if (!("vector" in emb)) {
      return { matches: [], error: emb.error };
    }
    const { data: rows, error } = await context.supabase.rpc("match_skin_training_cases", {
      query_embedding: `[${emb.vector.join(",")}]`,
      match_count: data.k,
      only_gold: data.onlyGold,
      min_similarity: data.minSimilarity,
    });
    if (error) throw new Error(error.message);
    return { matches: rows ?? [] };
  });

// ---- Import from visit --------------------------------------------------

export const importFromVisit = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) =>
    z.object({ visitId: z.string().uuid() }).parse(input),
  )
  .handler(async ({ data, context }) => {
    const { data: visit, error } = await context.supabase
      .from("visits")
      .select("*")
      .eq("id", data.visitId)
      .maybeSingle();
    if (error) throw new Error(error.message);
    if (!visit) throw new Error("Nie znaleziono wizyty");

    type V = Record<string, unknown>;
    const v = visit as V;
    const get = (k: string) => v[k];

    const prefill = {
      title: typeof get("patient_name") === "string" ? (get("patient_name") as string) : null,
      status: "draft" as const,
      main_problem: typeof get("indication") === "string" ? (get("indication") as string) : null,
      free_text: typeof get("notes") === "string" ? (get("notes") as string) : null,
      gold_plan: get("plan") ?? get("treatment_plan") ?? null,
      source_visit_id: data.visitId,
      symptoms: [] as string[],
      contraindications: [] as string[],
      meds: [] as string[],
      scan_ids: [] as string[],
      is_few_shot_example: false,
    };

    return { prefill };
  });
