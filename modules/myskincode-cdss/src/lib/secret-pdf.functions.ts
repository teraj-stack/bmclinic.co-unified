import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { performAdminCheck, type AdminGuardSupabase } from "@/lib/admin-guard.functions";

const BUCKET = "secret-docs";
const PATH = "rf-secret-2.0/pelny-tekst.pdf";
const EXPIRES_IN_SECONDS = 300; // 5 minutes

type AdminCheckOutcome = "ok" | "forbidden" | "unknown" | "skipped";

/**
 * Wpis do `secret_pdf_audit_log` — wyłącznie metadane.
 * Tokeny i podpisane URL-e NIGDY nie są przekazywane do logu.
 */
async function writeAuditLog(params: {
  userId: string | null;
  adminCheck: AdminCheckOutcome;
  success: boolean;
  errorCode?: string | null;
  ip?: string | null;
  userAgent?: string | null;
}): Promise<void> {
  try {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("secret_pdf_audit_log").insert({
      user_id: params.userId,
      admin_check: params.adminCheck,
      bucket: BUCKET,
      object_path: PATH,
      success: params.success,
      error_code: params.errorCode ?? null,
      ip_address: params.ip ?? null,
      user_agent: params.userAgent ?? null,
    });
    if (error) {
      // Audyt nie może wywrócić właściwej operacji — logujemy w konsoli serwera.
      console.error("[secret-pdf-audit] insert failed", error.message);
    }
  } catch (e) {
    console.error("[secret-pdf-audit] unexpected error", e);
  }
}

function getRequestMeta(): { ip: string | null; userAgent: string | null } {
  try {
    const req = getRequest();
    const headers = req.headers;
    const forwarded = headers.get("x-forwarded-for");
    const ip = forwarded?.split(",")[0]?.trim() || headers.get("x-real-ip") || null;
    const userAgent = headers.get("user-agent");
    return { ip: ip ?? null, userAgent: userAgent ?? null };
  } catch {
    return { ip: null, userAgent: null };
  }
}

export const getSecret2PdfSignedUrl = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { ip, userAgent } = getRequestMeta();
    const userId = context.userId;

    const guard = await performAdminCheck({
      supabase: context.supabase as unknown as AdminGuardSupabase,
      userId,
    });

    const adminCheck: AdminCheckOutcome = guard.ok
      ? "ok"
      : guard.reason === "forbidden"
        ? "forbidden"
        : "unknown";

    if (!guard.ok) {
      await writeAuditLog({
        userId,
        adminCheck,
        success: false,
        errorCode: adminCheck === "forbidden" ? "ADMIN_GUARD_FORBIDDEN" : "ADMIN_GUARD_UNKNOWN",
        ip,
        userAgent,
      });
      throw new Error(
        adminCheck === "forbidden"
          ? "ADMIN_GUARD_FORBIDDEN: rola admin jest wymagana."
          : "Weryfikacja uprawnień nie powiodła się.",
      );
    }

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data, error } = await supabaseAdmin.storage
      .from(BUCKET)
      .createSignedUrl(PATH, EXPIRES_IN_SECONDS, {
        download: "RF-Secret-2.0-pelny-tekst.pdf",
      });

    if (error || !data?.signedUrl) {
      await writeAuditLog({
        userId,
        adminCheck,
        success: false,
        errorCode: "SIGNED_URL_FAILED",
        ip,
        userAgent,
      });
      throw new Error(error?.message ?? "Nie udało się wygenerować linku.");
    }

    await writeAuditLog({
      userId,
      adminCheck,
      success: true,
      errorCode: null,
      ip,
      userAgent,
    });

    return {
      signedUrl: data.signedUrl,
      expiresAt: Date.now() + EXPIRES_IN_SECONDS * 1000,
      expiresInSeconds: EXPIRES_IN_SECONDS,
    };
  });

/**
 * Wariant dla zwykłych zalogowanych użytkowników (bez wymogu roli admin).
 * PDF jest objęty NDA tylko wobec anonimowych — zalogowani mają wgląd, ale
 * URL nie jest hardkodowany w bundle: za każdym razem generujemy świeży
 * short-lived signed URL z prywatnego bucketu `secret-docs`.
 */
export const getSecret2PdfSignedUrlForAuth = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { ip, userAgent } = getRequestMeta();
    const userId = context.userId;

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data, error } = await supabaseAdmin.storage
      .from(BUCKET)
      .createSignedUrl(PATH, EXPIRES_IN_SECONDS, {
        download: "RF-Secret-2.0-pelny-tekst.pdf",
      });

    if (error || !data?.signedUrl) {
      await writeAuditLog({
        userId,
        adminCheck: "skipped",
        success: false,
        errorCode: "SIGNED_URL_FAILED",
        ip,
        userAgent,
      });
      throw new Error(error?.message ?? "Nie udało się wygenerować linku.");
    }

    await writeAuditLog({
      userId,
      adminCheck: "skipped",
      success: true,
      errorCode: null,
      ip,
      userAgent,
    });

    return {
      signedUrl: data.signedUrl,
      expiresAt: Date.now() + EXPIRES_IN_SECONDS * 1000,
      expiresInSeconds: EXPIRES_IN_SECONDS,
    };
  });
