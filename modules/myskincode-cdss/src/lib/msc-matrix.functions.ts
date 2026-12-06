import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { performAdminCheck, type AdminGuardSupabase } from "./admin-guard.functions";
import type { MscMatrixDocPayload } from "./msc-matrix-doc.server";

export type { MscBlock, MscMatrixDocPayload, MscSectionData, MscTextSpan } from "./msc-matrix-doc.server";

export type MscMatrixLoaderResult =
  | { ok: true; doc: MscMatrixDocPayload }
  | { ok: false; reason: "unauthenticated" | "forbidden" | "unknown" };

export const getMscMatrixDocFn = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<MscMatrixLoaderResult> => {
    const check = await performAdminCheck({
      supabase: context.supabase as unknown as AdminGuardSupabase,
      userId: context.userId,
    });
    if (!check.ok) {
      return { ok: false, reason: check.reason };
    }
    // Dynamic server-only import keeps internal documentation out of client bundles.
    const { MSC_MATRIX_DOC } = await import("./msc-matrix-doc.server");
    return { ok: true, doc: MSC_MATRIX_DOC };
  });