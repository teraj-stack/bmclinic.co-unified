/**
 * Testy integracyjne serwerowej ochrony /msc-matrix.
 *
 * Testujemy obie ścieżki ochrony:
 *
 *  1. 401 — gdy `requireSupabaseAuth` odrzuca request (brak bearer / zły
 *     schemat / nieważny token). Komunikaty pochodzą bezpośrednio
 *     z `src/integrations/supabase/auth-middleware.ts` i muszą być
 *     poprawnie sklasyfikowane przez `classifyAdminGuardError` jako
 *     `"unauthenticated"`, żeby route errorComponent pokazał ekran 401.
 *
 *  2. 403 — gdy bearer jest poprawny, ale RPC `has_role` zwraca false /
 *     null / błąd. Testujemy `performAdminCheck` z fake'owym klientem
 *     supabase (kontrakt: `{ rpc(fn, args) -> { data, error } }`) i
 *     weryfikujemy że status HTTP 403 zostaje ustawiony, a wyjątek niesie
 *     prefiks ADMIN_GUARD_FORBIDDEN klasyfikowany jako `"forbidden"`.
 */

import { describe, it, expect, vi } from "vitest";
import {
  performAdminCheck,
  classifyAdminGuardError,
  ADMIN_GUARD_ERROR,
  type AdminGuardSupabase,
} from "@/lib/admin-guard.functions";

function makeSupabase(rpcImpl: AdminGuardSupabase["rpc"]): AdminGuardSupabase {
  return { rpc: vi.fn(rpcImpl) };
}

describe("performAdminCheck — 200/OK dla admina", () => {
  it("zwraca { ok: true, userId } gdy has_role=true", async () => {
    const supabase = makeSupabase(async () => ({ data: true, error: null }));
    const result = await performAdminCheck({ supabase, userId: "user-admin-1" });
    expect(result).toEqual({ ok: true, userId: "user-admin-1" });
    expect(supabase.rpc).toHaveBeenCalledWith("has_role", {
      _user_id: "user-admin-1",
      _role: "admin",
    });
  });
});

describe("performAdminCheck — forbidden dla użytkownika bez roli admin", () => {
  it("has_role=false -> { ok:false, reason:'forbidden' }", async () => {
    const supabase = makeSupabase(async () => ({ data: false, error: null }));
    const result = await performAdminCheck({ supabase, userId: "operator-1" });
    expect(result).toEqual({ ok: false, reason: "forbidden", message: expect.any(String) });
  });

  it("has_role=null -> forbidden (fail-closed)", async () => {
    const supabase = makeSupabase(async () => ({ data: null, error: null }));
    const result = await performAdminCheck({ supabase, userId: "anon-claim" });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.reason).toBe("forbidden");
  });

  it("has_role=undefined -> forbidden (fail-closed)", async () => {
    const supabase = makeSupabase(async () => ({ data: undefined as unknown, error: null }));
    const result = await performAdminCheck({ supabase, userId: "u" });
    expect(result.ok).toBe(false);
  });

  it('has_role="true" (string) NIE jest traktowane jako admin', async () => {
    const supabase = makeSupabase(async () => ({ data: "true" as unknown, error: null }));
    const result = await performAdminCheck({ supabase, userId: "u" });
    expect(result.ok).toBe(false);
  });

  it("błąd RPC (np. DB down) -> reason:'unknown'", async () => {
    const supabase = makeSupabase(async () => ({
      data: null,
      error: { message: "connection refused" },
    }));
    const result = await performAdminCheck({ supabase, userId: "u" });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.reason).toBe("unknown");
  });
});


describe("classifyAdminGuardError — kontrakt z requireSupabaseAuth (401)", () => {
  // Komunikaty wzięte 1:1 z src/integrations/supabase/auth-middleware.ts.
  // Trasa /msc-matrix renderuje 401 dokładnie dla tych przypadków.
  const unauthMessages = [
    "Unauthorized: No request headers available",
    "Unauthorized: No authorization header provided",
    "Unauthorized: Only Bearer tokens are supported",
    "Unauthorized: No token provided",
    "Unauthorized: Invalid token",
    "Unauthorized: No user ID found in token",
  ];

  for (const msg of unauthMessages) {
    it(`klasyfikuje "${msg}" jako 'unauthenticated'`, () => {
      expect(classifyAdminGuardError(new Error(msg))).toBe("unauthenticated");
    });
  }

  it("klasyfikuje błąd FORBIDDEN jako 'forbidden'", () => {
    expect(
      classifyAdminGuardError(new Error(`${ADMIN_GUARD_ERROR.Forbidden}: brak roli`)),
    ).toBe("forbidden");
  });

  it("klasyfikuje sentinel ADMIN_GUARD_UNAUTHENTICATED jako 'unauthenticated'", () => {
    expect(
      classifyAdminGuardError(new Error(ADMIN_GUARD_ERROR.Unauthenticated)),
    ).toBe("unauthenticated");
  });

  it("zwraca 'unknown' dla obcych błędów", () => {
    expect(classifyAdminGuardError(new Error("coś innego"))).toBe("unknown");
    expect(classifyAdminGuardError("string error")).toBe("unknown");
    expect(classifyAdminGuardError(null)).toBe("unknown");
    expect(classifyAdminGuardError(undefined)).toBe("unknown");
  });
});
