/**
 * Server fns for patient analysis history.
 *
 * Mirrors the source tRPC router (patientAnalysisHistoryRouter):
 *   - listByShareToken     → public (token is the capability)
 *   - listForStaff         → admin-only
 *   - compareByTokens      → public (both tokens are capabilities)
 *   - getByShareToken      → public
 *
 * "Public" still means same-origin via TanStack RPC, but no signed-in
 * user is required. The token gates access.
 *
 * Server-only modules (`*.server.ts`) are lazy-loaded inside handlers so
 * they never leak into client bundles via the route import graph.
 */

import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { PatientAnalysisSeriesEntry } from "./patientAnalysisHistory.server";

const tokenSchema = z.string().trim().min(8).max(64);

function encodeEntry(entry: PatientAnalysisSeriesEntry) {
  return {
    id: entry.id,
    shareToken: entry.shareToken,
    createdAt: entry.createdAt,
    imageUrl: entry.imageUrl,
    snapshot: entry.snapshot,
    deltaFromPrevious: entry.deltaFromPrevious,
  };
}

async function assertAdmin(context: { supabase: { rpc: Function }; userId: string }) {
  const { data, error } = await context.supabase.rpc("has_role", {
    _user_id: context.userId,
    _role: "admin",
  });
  if (error || data !== true) throw new Error("Forbidden: admin role required");
}

export const listAnalysisByShareTokenFn = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) =>
    z
      .object({
        shareToken: tokenSchema,
        limit: z.number().int().min(1).max(100).default(25),
        cursor: z.string().datetime().nullable().optional(),
      })
      .parse(input),
  )
  .handler(async ({ data }) => {
    const { findPatientUuidByShareToken, listPatientAnalysisSeries } = await import(
      "./patientAnalysisHistory.server"
    );
    const patientUuid = await findPatientUuidByShareToken(data.shareToken);
    if (!patientUuid) {
      return { entries: [], hasMore: false, nextCursor: null, patientUuid: null };
    }
    const result = await listPatientAnalysisSeries({
      patientUuid,
      limit: data.limit,
      cursor: data.cursor ?? null,
    });
    return {
      patientUuid,
      entries: result.entries.map(encodeEntry),
      hasMore: result.hasMore,
      nextCursor: result.nextCursor,
    };
  });

export const listAnalysisForStaffFn = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) =>
    z
      .object({
        patientUuid: z.string().trim().min(8).max(64),
        limit: z.number().int().min(1).max(200).default(50),
        cursor: z.string().datetime().nullable().optional(),
      })
      .parse(input),
  )
  .handler(async ({ data, context }) => {
    await assertAdmin(context as { supabase: { rpc: Function }; userId: string });
    const { listPatientAnalysisSeries } = await import(
      "./patientAnalysisHistory.server"
    );
    const result = await listPatientAnalysisSeries({
      patientUuid: data.patientUuid,
      limit: data.limit,
      cursor: data.cursor ?? null,
    });
    return {
      entries: result.entries.map(encodeEntry),
      hasMore: result.hasMore,
      nextCursor: result.nextCursor,
    };
  });

export const compareAnalysesByTokensFn = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) =>
    z.object({ fromToken: tokenSchema, toToken: tokenSchema }).parse(input),
  )
  .handler(async ({ data }) => {
    const { compareAnalysesByTokens } = await import(
      "./patientAnalysisHistory.server"
    );
    const result = await compareAnalysesByTokens({
      fromToken: data.fromToken,
      toToken: data.toToken,
    });
    if (!result) return null;
    return {
      from: encodeEntry(result.from),
      to: encodeEntry(result.to),
      comparison: result.comparison,
    };
  });

export const getAnalysisByShareTokenFn = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) =>
    z.object({ shareToken: tokenSchema }).parse(input),
  )
  .handler(async ({ data }) => {
    const { getAnalysisSeriesEntryByToken } = await import(
      "./patientAnalysisHistory.server"
    );
    const entry = await getAnalysisSeriesEntryByToken(data.shareToken);
    if (!entry) return null;
    return {
      id: entry.id,
      shareToken: entry.shareToken,
      createdAt: entry.createdAt,
      imageUrl: entry.imageUrl,
      snapshot: entry.snapshot,
      deltaFromPrevious: entry.deltaFromPrevious,
    };
  });
