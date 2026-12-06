/**
 * Server functions backing the RLS admin viewer (/rls-admin).
 *
 * They call Supabase via `context.supabase` from requireSupabaseAuth, so every
 * read passes through RLS as the current user. If the caller is not an admin,
 * the new policies (added in migration 20260625) return zero rows — which is
 * exactly what the admin page lets you verify in practice.
 */
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const TABLE_CONFIG = {
  consultation_shares: {
    columns: "id, share_token, branch_name, patient_uuid, created_at",
    searchColumn: "share_token",
  },
  patient_qualification_intakes: {
    columns: "id, phototype, risk_level, risk_score, patient_uuid, created_at",
    searchColumn: "risk_level",
  },
  photo_quality_audit_entries: {
    columns:
      "id, request_id, decision, source, provider, model, photo_quality_score, created_at",
    searchColumn: "request_id",
  },
} as const;

export type RlsAdminTable = keyof typeof TABLE_CONFIG;

const InputSchema = z.object({
  table: z.enum([
    "consultation_shares",
    "patient_qualification_intakes",
    "photo_quality_audit_entries",
  ]),
  page: z.number().int().min(1).max(10_000).default(1),
  pageSize: z.number().int().min(5).max(100).default(20),
  search: z.string().trim().max(200).optional(),
});

// JSON-serializable cell — Data API never returns Date/BigInt/etc. for these
// projections, so we keep the type narrow enough to cross the server-fn wire.
export type JsonCell = string | number | boolean | null | JsonCell[] | { [k: string]: JsonCell };

export interface RlsAdminResult {
  rows: Array<{ [k: string]: JsonCell }>;
  total: number;
  page: number;
  pageSize: number;
  table: RlsAdminTable;
  rlsScope: "admin" | "non-admin";
}

export const listRlsTable = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => InputSchema.parse(input))
  .handler(async ({ data, context }): Promise<RlsAdminResult> => {
    const { supabase, userId } = context;
    const cfg = TABLE_CONFIG[data.table];

    // Surface "what RLS sees" rather than blocking the request — the page
    // shows the effective row count, which is the actual policy proof.
    const { data: isAdmin } = await supabase.rpc("has_role", {
      _user_id: userId,
      _role: "admin",
    });

    const from = (data.page - 1) * data.pageSize;
    const to = from + data.pageSize - 1;

    // Column lists are typed string-literals at the call site (PostgREST DSL);
    // here we read them from a config map so we cast to `any` for the select.
    let query = supabase
      .from(data.table)
      .select(cfg.columns as unknown as "*", { count: "exact" })
      .order("created_at", { ascending: false })
      .range(from, to);

    if (data.search) {
      query = query.ilike(cfg.searchColumn, `%${data.search}%`);
    }

    const { data: rows, count, error } = await query;
    if (error) {
      // PostgREST permission errors bubble up so the admin can see them.
      throw new Error(`${data.table}: ${error.message}`);
    }

    return {
      rows: (rows ?? []) as unknown as Array<{ [k: string]: JsonCell }>,
      total: count ?? 0,
      page: data.page,
      pageSize: data.pageSize,
      table: data.table,
      rlsScope: isAdmin === true ? "admin" : "non-admin",
    };
  });
