/**
 * Persistence helpers for skin-analysis sessions.
 *
 * Server-only: uses the service-role client to insert rows linked to the
 * authenticated user. RLS on `public.skin_analysis_sessions` still scopes
 * reads to the owner (see migration).
 */

import { supabaseAdmin } from "@/integrations/supabase/client.server";
import type { Database } from "@/integrations/supabase/types";

type SessionRow = Database["public"]["Tables"]["skin_analysis_sessions"]["Row"];
type SessionInsert = Database["public"]["Tables"]["skin_analysis_sessions"]["Insert"];

export type RecordSkinAnalysisSessionInput = Omit<SessionInsert, "id" | "created_at" | "updated_at">;

const SIGNED_URL_TTL_SECONDS = 60 * 60;

export async function recordSkinAnalysisSession(
  input: RecordSkinAnalysisSessionInput,
): Promise<SessionRow | null> {
  try {
    const { data, error } = await supabaseAdmin
      .from("skin_analysis_sessions")
      .insert(input)
      .select("*")
      .single();
    if (error) {
      console.warn("[skin-analysis-history] insert failed", error.message);
      return null;
    }
    return data;
  } catch (err) {
    console.warn(
      "[skin-analysis-history] insert threw",
      err instanceof Error ? err.message : String(err),
    );
    return null;
  }
}

export function isOwnedSkinPath(path: string, ownerUserId: string): boolean {
  if (!path || path.includes("..") || path.startsWith("/")) return false;
  return path.startsWith(`${ownerUserId}/`);
}

export async function deleteSkinAnalysisSessionArtifacts(params: {
  sessionId: string;
  userId: string;
  imagePath: string | null;
  reportPath: string | null;
}): Promise<void> {
  if (params.reportPath && isOwnedSkinPath(params.reportPath, params.userId)) {
    await supabaseAdmin.storage.from("skin-analysis-reports").remove([params.reportPath]);
  }
  if (params.imagePath && isOwnedSkinPath(params.imagePath, params.userId)) {
    await supabaseAdmin.storage.from("skin-scans").remove([params.imagePath]);
  }
  const { error } = await supabaseAdmin
    .from("skin_analysis_sessions")
    .delete()
    .eq("id", params.sessionId)
    .eq("user_id", params.userId);
  if (error) throw new Error(error.message);
}
