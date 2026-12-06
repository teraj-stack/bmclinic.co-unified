/**
 * Server fns for the photo quality audit log (admin-only).
 *
 * Maps the source tRPC router (photoQualityAuditRouter) onto TanStack
 * Start serverFn. Three procedures:
 *   - listRecent      → keyset-paginated rows (latest first)
 *   - aggregateWindow → decision counts over a time window
 *   - schemaInfo      → current enum values, for filter dropdowns
 *
 * Auth: every procedure requires a signed-in user with role='admin'.
 * DB I/O lives in `photoQualityAudit.server.ts`; this module imports it
 * INSIDE the handler so the server-only module doesn't leak into the
 * client bundle of any route file that re-exports these fns.
 */

import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import {
  decodeEntry,
  photoQualityAuditDecisions,
  photoQualityAuditTiers,
  type DecodedPhotoQualityAuditEntry,
  type DecisionAggregate,
  type PhotoQualityAuditDecision,
} from "./photoQualityAudit";

async function assertAdmin(context: { supabase: { rpc: Function }; userId: string }) {
  const { data, error } = await context.supabase.rpc("has_role", {
    _user_id: context.userId,
    _role: "admin",
  });
  if (error || data !== true) {
    throw new Error("Forbidden: admin role required");
  }
}

const filtersSchema = z
  .object({
    decision: z.enum(photoQualityAuditDecisions).optional(),
    provider: z.string().trim().min(1).max(32).optional(),
    tier: z.enum(photoQualityAuditTiers).optional(),
    sinceIso: z.string().datetime().optional(),
  })
  .optional();

export const listRecentPhotoQualityAuditFn = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) =>
    z
      .object({
        limit: z.number().int().min(1).max(200).default(50),
        cursor: z.string().datetime().nullable().optional(),
        filters: filtersSchema,
      })
      .parse(input),
  )
  .handler(async ({ data, context }) => {
    await assertAdmin(context as { supabase: { rpc: Function }; userId: string });
    const { listRecentPhotoQualityAuditEntries } = await import(
      "./photoQualityAudit.server"
    );
    const result = await listRecentPhotoQualityAuditEntries({
      limit: data.limit,
      cursor: data.cursor ?? null,
      filters: data.filters,
    });
    return {
      entries: result.entries.map(decodeEntry) as DecodedPhotoQualityAuditEntry[],
      hasMore: result.hasMore,
      nextCursor: result.nextCursor,
    };
  });

export const aggregatePhotoQualityWindowFn = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) =>
    z
      .object({
        windowHours: z.number().int().min(1).max(24 * 30).default(24),
      })
      .parse(input),
  )
  .handler(async ({ data, context }) => {
    await assertAdmin(context as { supabase: { rpc: Function }; userId: string });
    const { aggregateRecentPhotoQualityDecisions } = await import(
      "./photoQualityAudit.server"
    );
    const aggregates: DecisionAggregate[] = await aggregateRecentPhotoQualityDecisions(
      data.windowHours,
    );
    // Zero-fill so the UI can render stable axes even on days with no rejections.
    const filled = photoQualityAuditDecisions.map((decision: PhotoQualityAuditDecision) => {
      const match = aggregates.find((a) => a.decision === decision);
      return { decision, count: match?.count ?? 0 };
    });
    return {
      windowHours: data.windowHours,
      windowStart: new Date(
        Date.now() - data.windowHours * 60 * 60 * 1000,
      ).toISOString(),
      decisions: filled,
      total: filled.reduce((sum, e) => sum + e.count, 0),
    };
  });

export const photoQualityAuditSchemaInfoFn = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await assertAdmin(context as { supabase: { rpc: Function }; userId: string });
    return {
      decisions: [...photoQualityAuditDecisions],
      tiers: [...photoQualityAuditTiers],
    };
  });
