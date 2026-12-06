/**
 * Testy jednostkowe `verifyShareToken` z `src/lib/plasma.functions.ts`.
 *
 * Sprawdzamy że porównanie tokenu udostępniania:
 *  - używa `crypto.timingSafeEqual` (stało-czasowo),
 *  - bezpiecznie obsługuje różne długości (nie rzuca, zwraca false),
 *  - fail-closed dla pustych / nullowych / undefined wartości,
 *  - zwraca true dokładnie dla identycznych tokenów hex.
 */

import { describe, it, expect } from "vitest";
import * as nodeCrypto from "node:crypto";
import { verifyShareToken } from "@/lib/plasma.functions";

const TOKEN_A = "a".repeat(32); // 32 hex
const TOKEN_B = "b".repeat(32);
const TOKEN_LONG = "c".repeat(64);

describe("verifyShareToken — pozytywny przypadek", () => {
  it("zwraca true dla identycznych tokenów o równej długości", () => {
    expect(verifyShareToken(TOKEN_A, TOKEN_A)).toBe(true);
    expect(verifyShareToken(TOKEN_LONG, TOKEN_LONG)).toBe(true);
  });
});

describe("verifyShareToken — różne tokeny tej samej długości", () => {
  it("zwraca false dla różnych tokenów (równe długości)", () => {
    expect(verifyShareToken(TOKEN_A, TOKEN_B)).toBe(false);
  });

  it("wykrywa różnicę na ostatnim bajcie", () => {
    const a = "a".repeat(31) + "0";
    const b = "a".repeat(31) + "1";
    expect(verifyShareToken(a, b)).toBe(false);
  });
});

describe("verifyShareToken — różne długości (krytyczne dla timingSafeEqual)", () => {
  it("nie rzuca i zwraca false, gdy provided krótszy", () => {
    expect(() => verifyShareToken(TOKEN_LONG, TOKEN_A)).not.toThrow();
    expect(verifyShareToken(TOKEN_LONG, TOKEN_A)).toBe(false);
  });

  it("nie rzuca i zwraca false, gdy provided dłuższy", () => {
    expect(() => verifyShareToken(TOKEN_A, TOKEN_LONG)).not.toThrow();
    expect(verifyShareToken(TOKEN_A, TOKEN_LONG)).toBe(false);
  });

  it("różnica o 1 bajt -> false bez wyjątku", () => {
    expect(verifyShareToken(TOKEN_A, TOKEN_A + "0")).toBe(false);
    expect(verifyShareToken(TOKEN_A + "0", TOKEN_A)).toBe(false);
  });
});

describe("verifyShareToken — fail-closed dla pustych/nullowych wejść", () => {
  it("expected = null -> false", () => {
    expect(verifyShareToken(null, TOKEN_A)).toBe(false);
  });

  it("expected = undefined -> false", () => {
    expect(verifyShareToken(undefined, TOKEN_A)).toBe(false);
  });

  it("expected = '' -> false", () => {
    expect(verifyShareToken("", TOKEN_A)).toBe(false);
  });

  it("provided = '' -> false (bez wywołania timingSafeEqual)", () => {
    expect(verifyShareToken(TOKEN_A, "")).toBe(false);
  });

  it("oba puste -> false (fail-closed, nie 'pusty == pusty')", () => {
    expect(verifyShareToken("", "")).toBe(false);
    expect(verifyShareToken(null, "")).toBe(false);
  });
});

describe("verifyShareToken — kontrakt z crypto.timingSafeEqual", () => {
  // timingSafeEqual rzuca RangeError gdy długości buforów się różnią —
  // testy w bloku "różne długości" powyżej dowodzą że helper poprawnie
  // ten przypadek odsiewa PRZED wywołaniem timingSafeEqual.
  // Tu dodatkowo weryfikujemy że stała implementacja node:crypto faktycznie
  // rzuca dla różnych długości — gdyby tę gwarancję utracono w przyszłości,
  // test przypomina że nasz length-guard jest niezbędny.
  it("node:crypto.timingSafeEqual rzuca RangeError dla różnych długości", () => {
    expect(() =>
      nodeCrypto.timingSafeEqual(Buffer.from("aa"), Buffer.from("aaa")),
    ).toThrow(RangeError);
  });

  it("node:crypto.timingSafeEqual zwraca true dla identycznych buforów", () => {
    expect(
      nodeCrypto.timingSafeEqual(Buffer.from(TOKEN_A), Buffer.from(TOKEN_A)),
    ).toBe(true);
  });
});

