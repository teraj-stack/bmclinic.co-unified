/**
 * Photo-quality audit log — Supabase I/O (server-only).
 *
 * Uses `supabaseAdmin` (service_role) because the table grants no access
 * to anon/authenticated — writes happen from server fns/routes that
 * already authorize the caller upstream, and the admin reads are gated
 * by `requireSupabaseAuth` + has_role('admin') in the .functions.ts file.
 */

import { supabaseAdmin } from "@/integrations/supabase/client.server";
import {
  buildAuditInsertValues,
  type DecisionAggregate,
  type ListPhotoQualityAuditFilters,
  type ListPhotoQualityAuditResult,
  type PhotoQualityAuditDecision,
  type PhotoQualityAuditRow,
  type RecordPhotoQualityAuditInput,
} from "./photoQualityAudit";

/**
 * Insert an audit entry. Best-effort: losing an audit row is far better
 * than failing the user-facing analysis request, so we log and swallow
 * errors instead of propagating.
 */
export async function recordPhotoQualityAuditEntry(
  input: RecordPhotoQualityAuditInput,
): Promise<PhotoQualityAuditRow | null> {
  const values = buildAuditInsertValues(input);
  try {
    const { data, error } = await supabaseAdmin
      .from("photo_quality_audit_entries")
      .insert(values)
      .select("*")
      .single();
    if (error) {
      console.error("[photoQualityAudit] insert failed", error);
      return null;
    }
    return data as PhotoQualityAuditRow;
  } catch (err) {
    console.error("[photoQualityAudit] insert threw", err);
    return null;
  }
}

/**
 * Keyset pagination by descending created_at (latest first). `cursor` is
 * the ISO created_at of the last returned row; pass back to fetch older.
 */
export async function listRecentPhotoQualityAuditEntries(params: {
  limit?: number;
  cursor?: string | null;
  filters?: ListPhotoQualityAuditFilters;
}): Promise<ListPhotoQualityAuditResult> {
  const limit = Math.max(1, Math.min(params.limit ?? 50, 200));
  let query = supabaseAdmin
    .from("photo_quality_audit_entries")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(limit + 1);

  if (params.cursor) query = query.lt("created_at", params.cursor);
  if (params.filters?.decision) query = query.eq("decision", params.filters.decision);
  if (params.filters?.provider) query = query.eq("provider", params.filters.provider);
  if (params.filters?.tier) query = query.eq("tier", params.filters.tier);
  if (params.filters?.sinceIso) query = query.gte("created_at", params.filters.sinceIso);

  const { data, error } = await query;
  if (error) {
    console.error("[photoQualityAudit] list failed", error);
    return { entries: [], hasMore: false, nextCursor: null };
  }
  const rows = (data ?? []) as PhotoQualityAuditRow[];
  const hasMore = rows.length > limit;
  const entries = hasMore ? rows.slice(0, limit) : rows;
  const nextCursor = hasMore ? entries[entries.length - 1]?.created_at ?? null : null;
  return { entries, hasMore, nextCursor };
}

/** Count rows per decision over the last `windowHours` — for the admin dashboard. */
export async function aggregateRecentPhotoQualityDecisions(
  windowHours: number,
): Promise<DecisionAggregate[]> {
  const since = new Date(Date.now() - windowHours * 60 * 60 * 1000).toISOString();
  const { data, error } = await supabaseAdmin
    .from("photo_quality_audit_entries")
    .select("decision")
    .gte("created_at", since);
  if (error) {
    console.error("[photoQualityAudit] aggregate failed", error);
    return [];
  }
  const counts = new Map<PhotoQualityAuditDecision, number>();
  for (const row of (data ?? []) as Array<{ decision: string }>) {
    const d = row.decision as PhotoQualityAuditDecision;
    counts.set(d, (counts.get(d) ?? 0) + 1);
  }
  return Array.from(counts, ([decision, count]) => ({ decision, count }));
}
