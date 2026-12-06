import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { DEVICE_TAGS, TREATMENT_TYPES } from "@/lib/skin-doc-filters";

const TYPE_IDS = new Set(TREATMENT_TYPES.map((t) => t.id));
const DEVICE_IDS = new Set(DEVICE_TAGS.map((d) => d.id));

const inputSchema = z.object({
  search: z.string().max(200).default(""),
  searchMode: z.enum(["and", "or"]).default("and"),
  treatmentTypeIds: z.array(z.string().max(32)).max(32).default([]),
  deviceIds: z.array(z.string().max(32)).max(32).default([]),
  limit: z.number().int().min(1).max(500).default(200),
});

export type SearchSkinDocsInput = z.input<typeof inputSchema>;

export interface SkinDocRow {
  id: string;
  title: string;
  description: string | null;
  storage_path: string;
  file_name: string;
  mime_type: string | null;
  size_bytes: number | null;
  created_at: string;
}

// Sanitize ILIKE pattern for PostgREST `.or()`. PostgREST treats `,` as
// list separator and `()` as grouping. Quoting the value with double quotes
// allows commas and dots, so we just need to:
// 1. Strip backslashes, quotes and parentheses (would break .or() syntax)
// 2. Escape ILIKE wildcards `%` and `_` so user-typed `%` is literal
// 3. Wrap in `%...%` and double-quote inside the .or() string
function buildIlikePattern(raw: string): string {
  const cleaned = raw
    .replace(/[\\"()]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!cleaned) return "";
  const escaped = cleaned.replace(/%/g, "\\%").replace(/_/g, "\\_");
  return `%${escaped}%`;
}

const TEXT_COLUMNS = ["title", "description", "file_name"] as const;

// Build an `.or()` clause like:
//   title.ilike."%foo%",description.ilike."%foo%",file_name.ilike."%foo%"
// Covering every keyword from every selected tag id.
function buildOrClause(keywords: string[]): string {
  const parts: string[] = [];
  for (const kw of keywords) {
    const pat = buildIlikePattern(kw);
    if (!pat) continue;
    for (const col of TEXT_COLUMNS) {
      parts.push(`${col}.ilike."${pat}"`);
    }
  }
  return parts.join(",");
}

export const searchSkinDocuments = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) => inputSchema.parse(data))
  .handler(async ({ data, context }): Promise<SkinDocRow[]> => {
    const { supabase } = context;

    let query = supabase
      .from("skin_documents")
      .select(
        "id, title, description, storage_path, file_name, mime_type, size_bytes, created_at",
      )
      .order("created_at", { ascending: false })
      .limit(data.limit);

    // Free-text search across title/description/file_name.
    // AND mode: split phrase into tokens, each token must appear in at least
    //   one text column (per-token .or() chained = AND across tokens).
    // OR mode: any token may match — single .or() with all token×column combos.
    const tokens = data.search
      .split(/\s+/)
      .map((t) => t.trim())
      .filter(Boolean);
    if (tokens.length > 0) {
      if (data.searchMode === "and") {
        for (const tok of tokens) {
          const pat = buildIlikePattern(tok);
          if (!pat) continue;
          query = query.or(
            TEXT_COLUMNS.map((c) => `${c}.ilike."${pat}"`).join(","),
          );
        }
      } else {
        const clause = buildOrClause(tokens);
        if (clause) query = query.or(clause);
      }
    }

    // Treatment-type filters: collect keywords from each selected type,
    // then OR them all. Multiple selected types = union of matches.
    const typeKeywords = data.treatmentTypeIds
      .filter((id) => TYPE_IDS.has(id))
      .flatMap((id) => TREATMENT_TYPES.find((t) => t.id === id)?.keywords ?? []);
    if (typeKeywords.length > 0) {
      const clause = buildOrClause(typeKeywords);
      if (clause) query = query.or(clause);
    }

    // Device filters: same pattern.
    const deviceKeywords = data.deviceIds
      .filter((id) => DEVICE_IDS.has(id))
      .flatMap((id) => DEVICE_TAGS.find((d) => d.id === id)?.keywords ?? []);
    if (deviceKeywords.length > 0) {
      const clause = buildOrClause(deviceKeywords);
      if (clause) query = query.or(clause);
    }

    const { data: rows, error } = await query;
    if (error) {
      console.error("searchSkinDocuments failed", error);
      throw new Error("Nie udało się wczytać dokumentów");
    }
    return (rows ?? []) as SkinDocRow[];
  });
