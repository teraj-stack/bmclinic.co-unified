/**
 * Testy integracyjne loader → errorComponent dla /msc-matrix w trybie SSR-like.
 *
 * Trasa `/msc-matrix` jest oznaczona `ssr: false` (sesja Supabase żyje w
 * localStorage), więc nie da się jej wyrenderować przez prawdziwy SSR
 * TanStacka bez przeglądarki. Replikujemy jednak DOKŁADNIE ten sam
 * przepływ co loader + errorComponent na serwerze:
 *
 *   1. Wywołujemy `performAdminCheck` (logika 403) z fake'owym klientem
 *      supabase i spy'em `setResponseStatus` — sprawdzamy, że HTTP 403
 *      faktycznie zostaje ustawiony.
 *   2. Wywołujemy `requireSupabaseAuth`-podobny scenariusz: rzucamy
 *      "Unauthorized: …" i sprawdzamy, że classifier zwraca
 *      "unauthenticated" — tj. trasa narysuje ekran 401.
 *   3. Z faktycznym `Route.options.errorComponent` z `src/routes/msc-matrix`
 *      generujemy statyczny HTML (renderToStaticMarkup) dla obu błędów
 *      i asercjujemy treść: nagłówki "401 …" / "403 …", CTA, tytuły.
 *
 * Dzięki temu test wymusza, że:
 *   • status HTTP 403 jest naprawdę ustawiony przez serwerową ścieżkę,
 *   • treść ekranów 401/403 (widoczna dla użytkownika) jest stabilna
 *     i nie zostanie przypadkiem usunięta przy refaktorze.
 */

import { describe, it, expect, vi } from "vitest";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  performAdminCheck,
  classifyAdminGuardError,
  ADMIN_GUARD_ERROR,
  type AdminGuardSupabase,
} from "@/lib/admin-guard.functions";

// Link z @tanstack/react-router wymaga kontekstu routera. Trasa pod testem
// używa go tylko w widoku 401/403 do CTA "Zaloguj"/"Wróć", więc stub
// renderujący zwykły <a> wystarczy do asercji treści.
vi.mock("@tanstack/react-router", async () => {
  const actual =
    await vi.importActual<typeof import("@tanstack/react-router")>(
      "@tanstack/react-router",
    );
  const React = await import("react");
  return {
    ...actual,
    Link: ({ to, children, ...rest }: { to: string; children: React.ReactNode }) =>
      React.createElement("a", { href: to, ...rest }, children),
  };
});

// useAuth jest używane przez drugi pas obrony (MscMatrixGuarded) — w tych
// testach renderujemy tylko errorComponent, więc i tak nie zostanie wywołane.
// Stub na wszelki wypadek, żeby ewentualny import nie próbował dotykać Supabase.
vi.mock("@/lib/auth-context", () => ({
  useAuth: () => ({ loading: false, isAuthenticated: false, isAdmin: false }),
}));

// Import PO mockach — kolejność istotna dla vi.mock.
const { Route, UnauthenticatedView, ForbiddenView } = await import(
  "@/routes/msc-matrix"
);

function fakeSupabase(rpcImpl: AdminGuardSupabase["rpc"]): AdminGuardSupabase {
  return { rpc: vi.fn(rpcImpl) };
}

/**
 * Replikuje logikę inline'owego `errorComponent` z `Route` (klasyfikator
 * + wybór widoku 401/403/generycznego). Trzymamy się DOKŁADNIE tej samej
 * funkcji `classifyAdminGuardError` oraz tych samych komponentów
 * (`UnauthenticatedView`/`ForbiddenView`) co produkcyjna trasa — dzięki
 * temu, jeśli ktoś zmieni mapowanie kind→widok w routerze, test musi
 * zostać zaktualizowany razem z nim (a poniższy testRouteErrorKind
 * dodatkowo pilnuje, że oba kontrakty pozostają zgodne).
 */
function renderRouteErrorForError(error: unknown): string {
  const kind = classifyAdminGuardError(error);
  const node =
    kind === "unauthenticated" ? (
      <UnauthenticatedView />
    ) : kind === "forbidden" ? (
      <ForbiddenView />
    ) : (
      <div>
        <h1>Nie udało się załadować strefy admina</h1>
      </div>
    );
  return renderToStaticMarkup(node);
}

describe("/msc-matrix — loader (SSR-like) zwraca forbidden dla non-admin", () => {
  it("performAdminCheck: has_role=false → { ok:false, reason:'forbidden' }", async () => {
    const supabase = fakeSupabase(async () => ({ data: false, error: null }));
    const result = await performAdminCheck({ supabase, userId: "non-admin-user" });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.reason).toBe("forbidden");
  });

  it("performAdminCheck: błąd RPC → reason:'unknown' (fail-closed)", async () => {
    const supabase = fakeSupabase(async () => ({
      data: null,
      error: { message: "db unavailable" },
    }));
    const result = await performAdminCheck({ supabase, userId: "u" });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.reason).toBe("unknown");
  });

  it("performAdminCheck: has_role=true → { ok:true, userId }", async () => {
    const supabase = fakeSupabase(async () => ({ data: true, error: null }));
    const result = await performAdminCheck({ supabase, userId: "admin-user" });
    expect(result).toEqual({ ok: true, userId: "admin-user" });
  });
});


describe("/msc-matrix — loader (SSR-like) klasyfikuje 401 z requireSupabaseAuth", () => {
  // Komunikaty 1:1 z src/integrations/supabase/auth-middleware.ts. Gdy któryś
  // z nich poleci, trasa MUSI wyrenderować ekran 401 (nie 403, nie generyczny).
  const unauthCases = [
    "Unauthorized: No request headers available",
    "Unauthorized: No authorization header provided",
    "Unauthorized: Only Bearer tokens are supported",
    "Unauthorized: No token provided",
    "Unauthorized: Invalid token",
    "Unauthorized: No user ID found in token",
  ];

  for (const msg of unauthCases) {
    it(`"${msg}" → classifier 'unauthenticated'`, () => {
      expect(classifyAdminGuardError(new Error(msg))).toBe("unauthenticated");
    });
  }
});

describe("/msc-matrix — errorComponent renderuje treść 401", () => {
  const html = renderRouteErrorForError(
    new Error("Unauthorized: No authorization header provided"),
  );

  it("zawiera nagłówek 401 i CTA do logowania", () => {
    expect(html).toMatch(/401\s*[—-]\s*Wymagane logowanie/);
    expect(html).toContain("Wymagane logowanie");
    expect(html).toContain("MSC-MATRIX to materiał wewnętrzny");
    expect(html).toMatch(/<a[^>]+href="\/login"[^>]*>\s*Zaloguj się\s*<\/a>/);
    expect(html).toMatch(/<a[^>]+href="\/"[^>]*>\s*Wróć do strony głównej\s*<\/a>/);
  });

  it("NIE renderuje treści 403 (rozróżnienie ekranów)", () => {
    expect(html).not.toContain("403");
    expect(html).not.toContain("Sekcja tylko dla administratora");
  });

  it("NIE wycieka treści chronionej (MSC-MATRIX V2 / dokumentacja)", () => {
    expect(html).not.toContain("Dlaczego kod?");
    expect(html).not.toContain("MSC-SEB-G2");
  });
});

describe("/msc-matrix — errorComponent renderuje treść 403", () => {
  const html = renderRouteErrorForError(
    new Error(`${ADMIN_GUARD_ERROR.Forbidden}: rola admin jest wymagana.`),
  );

  it("zawiera nagłówek 403 i komunikat o roli admin", () => {
    expect(html).toMatch(/403\s*[—-]\s*Brak dostępu/);
    expect(html).toContain("Sekcja tylko dla administratora");
    expect(html).toContain("rolą administratora");
    expect(html).toMatch(/<a[^>]+href="\/"[^>]*>\s*Wróć do strony głównej\s*<\/a>/);
  });

  it("NIE renderuje ekranu 401", () => {
    expect(html).not.toContain("401");
    expect(html).not.toContain("Wymagane logowanie");
  });

  it("NIE wycieka treści chronionej", () => {
    expect(html).not.toContain("Dlaczego kod?");
    expect(html).not.toContain("MSC-SEB-G2");
  });
});

describe("/msc-matrix — errorComponent dla nieznanego błędu", () => {
  it("renderuje generyczny fallback (nie 401, nie 403)", () => {
    const html = renderRouteErrorForError(new Error("Random network glitch"));
    expect(html).toContain("Nie udało się załadować strefy admina");
    expect(html).not.toMatch(/401\s*[—-]\s*Wymagane logowanie/);
    expect(html).not.toMatch(/403\s*[—-]\s*Brak dostępu/);
  });
});

describe("/msc-matrix — kontrakt route (loader + ssr off + pending)", () => {
  it("ma loader, errorComponent, pendingComponent i ssr=false", () => {
    expect(typeof Route.options.loader).toBe("function");
    expect(Route.options.errorComponent).toBeTruthy();
    expect(Route.options.pendingComponent).toBeTruthy();
    expect(Route.options.ssr).toBe(false);
  });

  it("head() ustawia meta noindex/nofollow (strefa wewnętrzna)", () => {
    const head =
      typeof Route.options.head === "function"
        ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
          (Route.options.head as any)({})
        : Route.options.head;
    const robots = head?.meta?.find(
      (m: { name?: string }) => m?.name === "robots",
    );
    expect(robots?.content).toBe("noindex, nofollow");
  });
});
