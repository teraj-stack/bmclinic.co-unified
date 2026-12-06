/**
 * Photo-quality audit log — pure helpers (no DB).
 *
 * Persists per-request observability data for the skin-analysis pipeline:
 *   - client-side live-guidance snapshot at capture time,
 *   - server-side photoQuality heuristic score,
 *   - LLM routing (provider/tier/model) and per-stage latency,
 *   - the resolved decision (accepted / rejected_* with a reason code),
 *   - request metadata for correlation with rate-limit bans / browser bugs.
 *
 * Splits cleanly: this file = pure (build values, encode/decode, Zod);
 * `photoQualityAudit.server.ts` = DB I/O via supabaseAdmin.
 *
 * Port note (vs. MySQL/Drizzle source): Supabase stores `colorCardDetected`
 * as native bool and the `*Json` columns as jsonb (object/array, not string),
 * so the INSERT shape uses Supabase column names + native types.
 */

import { z } from "zod";
import type { Database } from "@/integrations/supabase/types";

// ---------------------------------------------------------------------------
// Enums (mirrors of MySQL mysqlEnum declarations from drizzle/schema.ts)
// ---------------------------------------------------------------------------

export const photoQualityAuditDecisions = [
  "accepted",
  "rejected_photo_quality",
  "rejected_consent",
  "rejected_cosmetics_review",
  "rejected_llm_error",
  "rejected_other",
] as const;

export const photoQualityAuditSources = ["camera", "upload"] as const;
export const photoQualityAuditTiers = ["default", "premium"] as const;

export type PhotoQualityAuditDecision = (typeof photoQualityAuditDecisions)[number];
export type PhotoQualityAuditSource = (typeof photoQualityAuditSources)[number];
export type PhotoQualityAuditTier = (typeof photoQualityAuditTiers)[number];

export type PhotoQualityAuditRow =
  Database["public"]["Tables"]["photo_quality_audit_entries"]["Row"];
export type PhotoQualityAuditInsert =
  Database["public"]["Tables"]["photo_quality_audit_entries"]["Insert"];

// ---------------------------------------------------------------------------
// Zod schemas
// ---------------------------------------------------------------------------

/**
 * Client-side snapshot of live guidance at capture time. All fields
 * optional: old clients (or the upload path, where there's no live camera)
 * don't populate it, and we still want to record those audits.
 */
export const photoQualityAuditClientSnapshotSchema = z
  .object({
    liveGuidanceScore: z.number().int().min(0).max(100).optional(),
    distanceCm: z.number().int().min(0).max(300).optional(),
    poseYawDegrees: z.number().min(-180).max(180).optional(),
    posePitchDegrees: z.number().min(-180).max(180).optional(),
    poseRollDegrees: z.number().min(-180).max(180).optional(),
    cosmeticsConfidence: z.number().min(0).max(1).optional(),
    cosmeticsDetectedKinds: z.array(z.string().min(1).max(48)).max(16).optional(),
    colorTemperatureKelvin: z.number().int().min(1000).max(20000).optional(),
    colorCardDetected: z.boolean().optional(),
  })
  .optional();

export type PhotoQualityAuditClientSnapshot = z.infer<
  typeof photoQualityAuditClientSnapshotSchema
>;

export type RecordPhotoQualityAuditInput = {
  requestId: string;
  decision: PhotoQualityAuditDecision;
  source: PhotoQualityAuditSource;
  provider?: string | null;
  tier?: PhotoQualityAuditTier | null;
  model?: string | null;

  photoQualityScore?: number | null;
  photoQualityStatus?: string | null;
  photoQualityIssues?: Array<{ key: string; level: string }> | null;

  clientSnapshot?: PhotoQualityAuditClientSnapshot;

  preLlmLatencyMs?: number | null;
  llmLatencyMs?: number | null;
  totalLatencyMs?: number | null;

  errorMessage?: string | null;
  clientIdentifier?: string | null;
  userAgent?: string | null;
  forwardedFor?: string | null;
  path?: string | null;
};

// ---------------------------------------------------------------------------
// Encoding helpers (scale floats → ints for compact storage)
// ---------------------------------------------------------------------------

const encodeAngleDeciDegrees = (value: number | undefined | null): number | null => {
  if (value === null || value === undefined || !Number.isFinite(value)) return null;
  return Math.round(value * 10);
};

const encodeConfidenceMilli = (value: number | undefined | null): number | null => {
  if (value === null || value === undefined || !Number.isFinite(value)) return null;
  return Math.round(value * 1000);
};

export const decodeAngleDeciDegrees = (stored: number | null | undefined): number | null =>
  stored === null || stored === undefined ? null : stored / 10;

export const decodeConfidenceMilli = (stored: number | null | undefined): number | null =>
  stored === null || stored === undefined ? null : stored / 1000;

// ---------------------------------------------------------------------------
// Build the INSERT payload (Supabase snake_case + native types)
// ---------------------------------------------------------------------------

export function buildAuditInsertValues(
  input: RecordPhotoQualityAuditInput
): PhotoQualityAuditInsert {
  const snapshot = input.clientSnapshot ?? {};
  return {
    request_id: input.requestId,
    decision: input.decision,
    source: input.source,
    provider: input.provider ?? null,
    tier: input.tier ?? null,
    model: input.model ?? null,

    photo_quality_score: input.photoQualityScore ?? null,
    photo_quality_status: input.photoQualityStatus ?? null,
    photo_quality_issues: input.photoQualityIssues ?? null,

    live_guidance_score: snapshot.liveGuidanceScore ?? null,
    distance_cm: snapshot.distanceCm ?? null,
    pose_yaw_degrees: encodeAngleDeciDegrees(snapshot.poseYawDegrees),
    pose_pitch_degrees: encodeAngleDeciDegrees(snapshot.posePitchDegrees),
    pose_roll_degrees: encodeAngleDeciDegrees(snapshot.poseRollDegrees),
    cosmetics_confidence: encodeConfidenceMilli(snapshot.cosmeticsConfidence),
    cosmetics_detected_kinds: snapshot.cosmeticsDetectedKinds ?? null,
    color_temperature_kelvin: snapshot.colorTemperatureKelvin ?? null,
    color_card_detected:
      snapshot.colorCardDetected === undefined ? null : snapshot.colorCardDetected,

    pre_llm_latency_ms: input.preLlmLatencyMs ?? null,
    llm_latency_ms: input.llmLatencyMs ?? null,
    total_latency_ms: input.totalLatencyMs ?? null,

    error_message: input.errorMessage ?? null,
    client_identifier: input.clientIdentifier ?? null,
    user_agent: input.userAgent ?? null,
    forwarded_for: input.forwardedFor ?? null,
    path: input.path ?? null,
  };
}

// ---------------------------------------------------------------------------
// Read-side helpers (decoded shape returned by the admin router)
// ---------------------------------------------------------------------------

export type DecodedPhotoQualityAuditEntry = {
  id: string;
  requestId: string;
  createdAt: string;
  decision: PhotoQualityAuditDecision;
  errorMessage: string | null;

  source: PhotoQualityAuditSource;
  provider: string | null;
  tier: PhotoQualityAuditTier | null;
  model: string | null;

  photoQualityScore: number | null;
  photoQualityStatus: string | null;
  photoQualityIssues: Array<{ key: string; level: string }>;


  liveGuidanceScore: number | null;
  distanceCm: number | null;
  poseYawDegrees: number | null;
  posePitchDegrees: number | null;
  poseRollDegrees: number | null;
  cosmeticsConfidence: number | null;
  cosmeticsDetectedKinds: string[];
  colorTemperatureKelvin: number | null;
  colorCardDetected: boolean | null;

  preLlmLatencyMs: number | null;
  llmLatencyMs: number | null;
  totalLatencyMs: number | null;

  clientIdentifier: string | null;
  userAgent: string | null;
  forwardedFor: string | null;
  path: string | null;
};

const safeIssues = (value: unknown): Array<{ key: string; level: string }> => {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    if (item && typeof item === "object" && "key" in item && "level" in item) {
      const k = (item as { key: unknown }).key;
      const l = (item as { level: unknown }).level;
      if (typeof k === "string" && typeof l === "string") return [{ key: k, level: l }];
    }
    return [];
  });
};

const safeStringArray = (value: unknown): string[] =>
  Array.isArray(value) ? value.filter((v): v is string => typeof v === "string") : [];

export function decodeEntry(row: PhotoQualityAuditRow): DecodedPhotoQualityAuditEntry {
  return {
    id: row.id,
    requestId: row.request_id,
    createdAt: row.created_at,
    decision: row.decision as PhotoQualityAuditDecision,
    errorMessage: row.error_message,

    source: row.source as PhotoQualityAuditSource,
    provider: row.provider,
    tier: row.tier as PhotoQualityAuditTier | null,
    model: row.model,

    photoQualityScore: row.photo_quality_score,
    photoQualityStatus: row.photo_quality_status,
    photoQualityIssues: safeIssues(row.photo_quality_issues),

    liveGuidanceScore: row.live_guidance_score,
    distanceCm: row.distance_cm,
    poseYawDegrees: decodeAngleDeciDegrees(row.pose_yaw_degrees),
    posePitchDegrees: decodeAngleDeciDegrees(row.pose_pitch_degrees),
    poseRollDegrees: decodeAngleDeciDegrees(row.pose_roll_degrees),
    cosmeticsConfidence: decodeConfidenceMilli(row.cosmetics_confidence),
    cosmeticsDetectedKinds: safeStringArray(row.cosmetics_detected_kinds),
    colorTemperatureKelvin: row.color_temperature_kelvin,
    colorCardDetected: row.color_card_detected,

    preLlmLatencyMs: row.pre_llm_latency_ms,
    llmLatencyMs: row.llm_latency_ms,
    totalLatencyMs: row.total_latency_ms,

    clientIdentifier: row.client_identifier,
    userAgent: row.user_agent,
    forwardedFor: row.forwarded_for,
    path: row.path,
  };
}

// ---------------------------------------------------------------------------
// Filters / pagination types (shared with router + .server.ts)
// ---------------------------------------------------------------------------

export type ListPhotoQualityAuditFilters = {
  decision?: PhotoQualityAuditDecision;
  provider?: string;
  tier?: PhotoQualityAuditTier;
  sinceIso?: string;
};

export type ListPhotoQualityAuditResult = {
  entries: PhotoQualityAuditRow[];
  hasMore: boolean;
  /** ISO timestamp of the last returned row's created_at; pass back to fetch older rows. */
  nextCursor: string | null;
};

export type DecisionAggregate = {
  decision: PhotoQualityAuditDecision;
  count: number;
};
