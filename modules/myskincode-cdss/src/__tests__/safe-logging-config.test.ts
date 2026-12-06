import { describe, it, expect } from "vitest";

import {
  SAFE_LOGGING_BY_ENV,
  SAFE_LOGGING_FORCE,
} from "@/config/safe-logging.config";
import {
  assertSafeLoggingConfig,
  collectSafeLoggingIssues,
} from "@/config/safe-logging.validate";

describe("SAFE_LOGGING configuration", () => {
  it("aktualna konfiguracja projektu jest poprawna", () => {
    expect(collectSafeLoggingIssues()).toEqual([]);
    expect(() => assertSafeLoggingConfig()).not.toThrow();
  });

  it("SAFE_LOGGING_FORCE musi być boolean lub null", () => {
    expect([true, false, null]).toContain(SAFE_LOGGING_FORCE);
  });

  it("SAFE_LOGGING_BY_ENV zawiera development/production/test jako boolean", () => {
    for (const key of ["development", "production", "test"] as const) {
      expect(typeof SAFE_LOGGING_BY_ENV[key]).toBe("boolean");
    }
  });

  it("odrzuca błędny SAFE_LOGGING_FORCE", () => {
    const issues = collectSafeLoggingIssues({ force: "true" });
    expect(issues.some((i) => i.field === "SAFE_LOGGING_FORCE")).toBe(true);
  });

  it("odrzuca brakujący klucz w SAFE_LOGGING_BY_ENV", () => {
    const issues = collectSafeLoggingIssues({
      byEnv: { development: false, production: true },
    });
    expect(issues.some((i) => i.field === "SAFE_LOGGING_BY_ENV.test")).toBe(true);
  });

  it("odrzuca nieboolean w SAFE_LOGGING_BY_ENV", () => {
    const issues = collectSafeLoggingIssues({
      byEnv: { development: "false", production: true, test: false },
    });
    expect(
      issues.some((i) => i.field === "SAFE_LOGGING_BY_ENV.development"),
    ).toBe(true);
  });

  it("odrzuca nieznane środowisko w SAFE_LOGGING_BY_ENV", () => {
    const issues = collectSafeLoggingIssues({
      byEnv: { development: false, production: true, test: false, staging: true },
    });
    expect(
      issues.some((i) => i.field === "SAFE_LOGGING_BY_ENV.staging"),
    ).toBe(true);
  });

  it("odrzuca błędne SAFE_LOGGING / VITE_SAFE_LOGGING", () => {
    const a = collectSafeLoggingIssues({ processEnv: "1" });
    expect(a.some((i) => i.field === "process.env.SAFE_LOGGING")).toBe(true);

    const b = collectSafeLoggingIssues({ viteEnv: "yes" });
    expect(
      b.some((i) => i.field === "import.meta.env.VITE_SAFE_LOGGING"),
    ).toBe(true);
  });

  it("akceptuje puste/niezdefiniowane env oraz 'true'/'false'", () => {
    expect(collectSafeLoggingIssues({ processEnv: undefined, viteEnv: "" })).toEqual([]);
    expect(collectSafeLoggingIssues({ processEnv: "true", viteEnv: "false" })).toEqual([]);
  });

  it("assertSafeLoggingConfig rzuca przy błędnej konfiguracji", () => {
    expect(() =>
      assertSafeLoggingConfig({ force: 1 as unknown as boolean }),
    ).toThrow(/Invalid SAFE_LOGGING configuration/);
  });
});
