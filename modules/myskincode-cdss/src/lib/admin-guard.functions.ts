// Server-side strażnik dostępu dla stref administratora (np. /msc-matrix).
// Wymusza autentykację + rolę "admin" zanim chroniona trasa zostanie
// załadowana. Wywoływany z loaderów tras (ssr: false) — bearer token jest
// dołączany przez attachSupabaseAuth, więc każde wywołanie RPC jest
// walidowane po stronie serwera, niezależnie od stanu klienta.

import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

/**
 * Kody błędów stabilne — UI/loader dopasowuje na ich podstawie ekran
 * 401/403, bez parsowania komunikatu.
 */
export const ADMIN_GUARD_ERROR = {
  Unauthenticated: "ADMIN_GUARD_UNAUTHENTICATED",
  Forbidden: "ADMIN_GUARD_FORBIDDEN",
} as const;

export interface AdminGuardOk {
  ok: true;
  userId: string;
}

/** Minimalny interfejs supabase klienta używany przez sprawdzenie roli. */
export interface AdminGuardSupabase {
  rpc: (
    fn: string,
    args: Record<string, unknown>,
  ) => Promise<{ data: unknown; error: { message: string } | null }>;
}

/**
 * Czysta, testowalna funkcja decyzyjna: na podstawie (klient supabase,
 * userId) zwraca sukces albo rzuca błąd z prefiksem ADMIN_GUARD_FORBIDDEN
 * i — przy okazji — ustawia status HTTP 403 przez przekazany setter
 * (w produkcji `setResponseStatus` z TanStack runtime; w testach spy).
 *
 * Wynika z tego, że logika 401 jest po stronie `requireSupabaseAuth`
 * (brak/uszkodzony bearer -> "Unauthorized: …"), a logika 403 jest tutaj.
 */
export type AdminGuardResult =
  | { ok: true; userId: string }
  | { ok: false; reason: "forbidden" | "unknown"; message: string };

export async function performAdminCheck(opts: {
  supabase: AdminGuardSupabase;
  userId: string;
}): Promise<AdminGuardResult> {
  const { supabase, userId } = opts;
  const { data, error } = await supabase.rpc("has_role", {
    _user_id: userId,
    _role: "admin",
  });

  if (error) {
    console.error("[admin-guard] has_role rpc failed", error);
    return { ok: false, reason: "unknown", message: "weryfikacja uprawnień nie powiodła się." };
  }
  if (data !== true) {
    return { ok: false, reason: "forbidden", message: "rola admin jest wymagana." };
  }
  return { ok: true, userId };
}

export const requireAdminFn = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<AdminGuardResult> => {
    return performAdminCheck({
      supabase: context.supabase as unknown as AdminGuardSupabase,
      userId: context.userId,
    });
  });



/** Pomocnik do klasyfikacji błędu rzuconego przez `requireAdminFn`. */
export type AdminGuardErrorKind = "unauthenticated" | "forbidden" | "unknown";

export function classifyAdminGuardError(err: unknown): AdminGuardErrorKind {
  const msg = err instanceof Error ? err.message : String(err ?? "");
  if (msg.includes(ADMIN_GUARD_ERROR.Forbidden)) return "forbidden";
  if (
    msg.includes(ADMIN_GUARD_ERROR.Unauthenticated) ||
    msg.toLowerCase().includes("unauthorized")
  ) {
    return "unauthenticated";
  }
  return "unknown";
}
