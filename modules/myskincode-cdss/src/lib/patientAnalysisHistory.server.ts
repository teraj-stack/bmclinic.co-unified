/**
 * Patient analysis history — Supabase I/O (server-only).
 *
 * Read-path helpers for the patient portal timeline and the staff
 * dashboard. Source of truth: `consultation_shares.patient_uuid` +
 * `analysis_json` (jsonb). Comparisons are computed on-demand from
 * `analysis_json` rather than cached.
 *
 * Port note: Supabase `id` is uuid (not int); cursor pagination keys on
 * `created_at` (ISO timestamp) descending. `analysis_json` is jsonb so we
 * stringify it before passing to the snapshot extractor, which expects raw
 * JSON text.
 */

import { supabaseAdmin } from "@/integrations/supabase/client.server";
import {
  computeSkinAnalysisDelta,
  extractSnapshotFromPersistedAnalysisJson,
  type SkinAnalysisComparison,
  type SkinAnalysisSnapshot,
} from "./skinAnalysisComparison";

// ---------------------------------------------------------------------------
// Public types
// ---------------------------------------------------------------------------

export type PatientAnalysisSeriesEntry = {
  id: string;
  shareToken: string;
  createdAt: string;
  imageUrl: string;
  snapshot: SkinAnalysisSnapshot;
  deltaFromPrevious: SkinAnalysisComparison | null;
};

export type ListPatientAnalysisSeriesResult = {
  entries: PatientAnalysisSeriesEntry[];
  hasMore: boolean;
  /** ISO created_at of the last returned row; pass back as cursor for older. */
  nextCursor: string | null;
};

type RawRow = {
  id: string;
  share_token: string;
  created_at: string;
  image_url: string;
  analysis_json: unknown;
};

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function rowToEntryWithoutDelta(
  row: RawRow,
): Omit<PatientAnalysisSeriesEntry, "deltaFromPrevious"> | null {
  const raw =
    typeof row.analysis_json === "string"
      ? row.analysis_json
      : JSON.stringify(row.analysis_json ?? null);
  const snapshot = extractSnapshotFromPersistedAnalysisJson(raw);
  if (!snapshot) return null;
  return {
    id: row.id,
    shareToken: row.share_token,
    createdAt: row.created_at,
    imageUrl: row.image_url,
    snapshot,
  };
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

export async function listPatientAnalysisSeries(params: {
  patientUuid: string;
  limit?: number;
  cursor?: string | null;
  decoratePrevious?: boolean;
}): Promise<ListPatientAnalysisSeriesResult> {
  const limit = Math.max(1, Math.min(params.limit ?? 25, 200));
  const decoratePrevious = params.decoratePrevious ?? true;
  // limit + 1 detects hasMore; extra +1 pulls the row before the page's oldest entry
  // so its delta can be computed.
  const fetchCount = limit + (decoratePrevious ? 2 : 1);

  let query = supabaseAdmin
    .from("consultation_shares")
    .select("id, share_token, created_at, image_url, analysis_json")
    .eq("patient_uuid", params.patientUuid)
    .order("created_at", { ascending: false })
    .limit(fetchCount);

  if (params.cursor) query = query.lt("created_at", params.cursor);

  const { data, error } = await query;
  if (error) {
    console.error("[patientAnalysisHistory] list failed", error);
    return { entries: [], hasMore: false, nextCursor: null };
  }

  const parsedRows = ((data ?? []) as RawRow[])
    .map(rowToEntryWithoutDelta)
    .filter(
      (e): e is Omit<PatientAnalysisSeriesEntry, "deltaFromPrevious"> => e !== null,
    );

  const visible = parsedRows.slice(0, limit);
  const hasMore = parsedRows.length > limit;
  const nextCursor = hasMore ? visible[visible.length - 1]?.createdAt ?? null : null;

  const entries: PatientAnalysisSeriesEntry[] = visible.map((entry, index) => {
    const older = parsedRows[index + 1];
    const delta =
      older && decoratePrevious
        ? computeSkinAnalysisDelta({
            before: older.snapshot,
            after: entry.snapshot,
            beforeCreatedAt: new Date(older.createdAt),
            afterCreatedAt: new Date(entry.createdAt),
          })
        : null;
    return { ...entry, deltaFromPrevious: delta };
  });

  return { entries, hasMore, nextCursor };
}

export type PatientAnalysisSeriesEntryFull = PatientAnalysisSeriesEntry & {
  rawAnalysisJson: string;
};

export async function getAnalysisSeriesEntryByToken(
  shareToken: string,
): Promise<PatientAnalysisSeriesEntryFull | null> {
  const { data: row, error } = await supabaseAdmin
    .from("consultation_shares")
    .select("id, share_token, created_at, image_url, analysis_json, patient_uuid")
    .eq("share_token", shareToken)
    .maybeSingle();
  if (error || !row) {
    if (error) console.error("[patientAnalysisHistory] getByToken failed", error);
    return null;
  }

  const raw =
    typeof row.analysis_json === "string"
      ? row.analysis_json
      : JSON.stringify(row.analysis_json ?? null);
  const snapshot = extractSnapshotFromPersistedAnalysisJson(raw);
  if (!snapshot) return null;

  let deltaFromPrevious: SkinAnalysisComparison | null = null;
  if (row.patient_uuid) {
    const { data: prev } = await supabaseAdmin
      .from("consultation_shares")
      .select("created_at, analysis_json")
      .eq("patient_uuid", row.patient_uuid)
      .lt("created_at", row.created_at)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();
    if (prev) {
      const prevRaw =
        typeof prev.analysis_json === "string"
          ? prev.analysis_json
          : JSON.stringify(prev.analysis_json ?? null);
      const prevSnapshot = extractSnapshotFromPersistedAnalysisJson(prevRaw);
      if (prevSnapshot) {
        deltaFromPrevious = computeSkinAnalysisDelta({
          before: prevSnapshot,
          after: snapshot,
          beforeCreatedAt: new Date(prev.created_at),
          afterCreatedAt: new Date(row.created_at),
        });
      }
    }
  }

  return {
    id: row.id,
    shareToken: row.share_token,
    createdAt: row.created_at,
    imageUrl: row.image_url,
    snapshot,
    deltaFromPrevious,
    rawAnalysisJson: raw,
  };
}

export async function compareAnalysesByTokens(params: {
  fromToken: string;
  toToken: string;
}): Promise<{
  from: PatientAnalysisSeriesEntry;
  to: PatientAnalysisSeriesEntry;
  comparison: SkinAnalysisComparison;
} | null> {
  const { data, error } = await supabaseAdmin
    .from("consultation_shares")
    .select("id, share_token, created_at, image_url, analysis_json")
    .in("share_token", [params.fromToken, params.toToken])
    .limit(2);
  if (error || !data) {
    if (error) console.error("[patientAnalysisHistory] compare failed", error);
    return null;
  }

  const rows = data as RawRow[];
  const fromRow = rows.find((r) => r.share_token === params.fromToken);
  const toRow = rows.find((r) => r.share_token === params.toToken);
  if (!fromRow || !toRow) return null;

  const fromEntry = rowToEntryWithoutDelta(fromRow);
  const toEntry = rowToEntryWithoutDelta(toRow);
  if (!fromEntry || !toEntry) return null;

  const comparison = computeSkinAnalysisDelta({
    before: fromEntry.snapshot,
    after: toEntry.snapshot,
    beforeCreatedAt: new Date(fromEntry.createdAt),
    afterCreatedAt: new Date(toEntry.createdAt),
  });

  return {
    from: { ...fromEntry, deltaFromPrevious: null },
    to: { ...toEntry, deltaFromPrevious: null },
    comparison,
  };
}

/** Lookup the patient_uuid attached to a shareToken (used by patient-portal listByShareToken). */
export async function findPatientUuidByShareToken(
  shareToken: string,
): Promise<string | null> {
  const { data, error } = await supabaseAdmin
    .from("consultation_shares")
    .select("patient_uuid")
    .eq("share_token", shareToken)
    .maybeSingle();
  if (error || !data) return null;
  return data.patient_uuid;
}
