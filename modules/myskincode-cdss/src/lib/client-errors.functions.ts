// Admin-only panel błędów klienta. RLS chroni `client_error_reports`
// (tylko admin może SELECT/UPDATE).

import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export interface ClientErrorRow {
  id: string;
  fingerprint: string;
  message: string;
  stack: string | null;
  source: string | null;
  route: string | null;
  user_agent: string | null;
  release: string | null;
  user_id: string | null;
  occurrences: number;
  status: "new" | "resolved" | "ignored";
  first_seen_at: string;
  last_seen_at: string;
}

export interface ClientErrorListPayload {
  items: ClientErrorRow[];
  newCount: number;
}

export const listClientErrorsFn = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: { status?: "new" | "resolved" | "ignored" | "all"; limit?: number } | undefined) => data ?? {})
  .handler(async ({ data, context }): Promise<ClientErrorListPayload> => {
    const limit = Math.min(Math.max(data.limit ?? 100, 1), 500);
    let query = context.supabase
      .from("client_error_reports")
      .select("*")
      .order("last_seen_at", { ascending: false })
      .limit(limit);
    if (data.status && data.status !== "all") query = query.eq("status", data.status);
    const { data: rows, error } = await query;
    if (error) throw new Error(error.message);

    const { count } = await context.supabase
      .from("client_error_reports")
      .select("id", { count: "exact", head: true })
      .eq("status", "new");

    return {
      items: (rows ?? []) as ClientErrorRow[],
      newCount: count ?? 0,
    };
  });

export const updateClientErrorStatusFn = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: { id: string; status: "new" | "resolved" | "ignored" }) => data)
  .handler(async ({ data, context }) => {
    const { error } = await context.supabase
      .from("client_error_reports")
      .update({ status: data.status })
      .eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const updateClientErrorStatusBulkFn = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: { ids: string[]; status: "new" | "resolved" | "ignored" }) => {
    if (!Array.isArray(data.ids) || data.ids.length === 0) {
      throw new Error("Brak elementów do zaktualizowania");
    }
    if (data.ids.length > 500) throw new Error("Za dużo elementów (max 500)");
    return data;
  })
  .handler(async ({ data, context }) => {
    const { error, count } = await context.supabase
      .from("client_error_reports")
      .update({ status: data.status }, { count: "exact" })
      .in("id", data.ids);
    if (error) throw new Error(error.message);
    return { ok: true, updated: count ?? 0 };
  });
