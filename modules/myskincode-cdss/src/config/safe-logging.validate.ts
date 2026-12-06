/**
 * Walidacja konfiguracji trybu bezpiecznego logowania.
 *
 * Sprawdza poprawność:
 *   • SAFE_LOGGING_FORCE           — musi być `true | false | null`,
 *   • SAFE_LOGGING_BY_ENV          — musi zawierać klucze
 *     `development | production | test`, każda wartość typu boolean,
 *   • process.env.SAFE_LOGGING     — opcjonalna, dozwolone: "true" | "false",
 *   • import.meta.env.VITE_SAFE_LOGGING — opcjonalna, dozwolone: "true" | "false".
 *
 * Każdy błąd jest twardy — `assertSafeLoggingConfig()` rzuca wyjątkiem,
 * który blokuje start aplikacji (DEV i PROD) oraz CI (test + skrypt
 * prebuild). Komunikat zawiera czytelną listę problemów, podzieloną na
 * "brakujące" i "nieprawidłowe", z podpowiedzią dozwolonych wartości
 * i przykładem poprawnej konfiguracji.
 */

import {
  SAFE_LOGGING_BY_ENV,
  SAFE_LOGGING_FORCE,
} from "./safe-logging.config";

const ALLOWED_MODES = ["development", "production", "test"] as const;
const ALLOWED_ENV_VALUES = ["true", "false"] as const;

export type SafeLoggingIssueKind = "missing" | "invalid";

export type SafeLoggingValidationIssue = {
  field: string;
  kind: SafeLoggingIssueKind;
  message: string;
  expected: string;
  received?: string;
  hint?: string;
};

function show(value: unknown): string {
  if (value === undefined) return "undefined";
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
}

function validateForce(force: unknown, issues: SafeLoggingValidationIssue[]) {
  if (force !== null && typeof force !== "boolean") {
    issues.push({
      field: "SAFE_LOGGING_FORCE",
      kind: "invalid",
      expected: "true | false | null",
      received: show(force),
      message: `nieprawidłowa wartość (oczekiwano boolean lub null)`,
      hint: "Ustaw w src/config/safe-logging.config.ts, np. `export const SAFE_LOGGING_FORCE: boolean | null = null;`",
    });
  }
}

function validateByEnv(byEnv: unknown, issues: SafeLoggingValidationIssue[]) {
  if (!byEnv || typeof byEnv !== "object") {
    issues.push({
      field: "SAFE_LOGGING_BY_ENV",
      kind: "invalid",
      expected: `obiekt z kluczami: ${ALLOWED_MODES.join(", ")}`,
      received: show(byEnv),
      message: "musi być obiektem z mapą środowisko → boolean",
      hint: "Przykład: { development: false, test: false, production: true }",
    });
    return;
  }
  const obj = byEnv as Record<string, unknown>;
  for (const mode of ALLOWED_MODES) {
    if (!(mode in obj)) {
      issues.push({
        field: `SAFE_LOGGING_BY_ENV.${mode}`,
        kind: "missing",
        expected: "boolean (true | false)",
        message: `brak wymaganego klucza "${mode}"`,
        hint: `Dopisz w SAFE_LOGGING_BY_ENV: ${mode}: ${mode === "production"}`,
      });
      continue;
    }
    if (typeof obj[mode] !== "boolean") {
      issues.push({
        field: `SAFE_LOGGING_BY_ENV.${mode}`,
        kind: "invalid",
        expected: "boolean (true | false)",
        received: show(obj[mode]),
        message: `wartość dla "${mode}" musi być typu boolean`,
        hint: 'Nie używaj stringów ("true"/"false") — bez cudzysłowów.',
      });
    }
  }
  for (const key of Object.keys(obj)) {
    if (!(ALLOWED_MODES as readonly string[]).includes(key)) {
      issues.push({
        field: `SAFE_LOGGING_BY_ENV.${key}`,
        kind: "invalid",
        expected: `jedno z: ${ALLOWED_MODES.join(", ")}`,
        received: `"${key}"`,
        message: `nieznane środowisko "${key}"`,
        hint: "Usuń ten klucz lub zmień na development/test/production.",
      });
    }
  }
}

function validateEnvFlag(
  name: string,
  value: unknown,
  issues: SafeLoggingValidationIssue[],
) {
  if (value === undefined || value === null || value === "") return;
  if (
    typeof value !== "string" ||
    !(ALLOWED_ENV_VALUES as readonly string[]).includes(value)
  ) {
    issues.push({
      field: name,
      kind: "invalid",
      expected: `"true" | "false" (string) lub brak`,
      received: show(value),
      message: `nieprawidłowa wartość zmiennej środowiskowej`,
      hint: `Ustaw ${name.split(".").pop()}=true albo =false (bez cudzysłowów w .env), albo usuń zmienną.`,
    });
  }
}

export function collectSafeLoggingIssues(input?: {
  force?: unknown;
  byEnv?: unknown;
  processEnv?: unknown;
  viteEnv?: unknown;
}): SafeLoggingValidationIssue[] {
  const issues: SafeLoggingValidationIssue[] = [];
  validateForce(input?.force ?? SAFE_LOGGING_FORCE, issues);
  validateByEnv(input?.byEnv ?? SAFE_LOGGING_BY_ENV, issues);
  validateEnvFlag("process.env.SAFE_LOGGING", input?.processEnv, issues);
  validateEnvFlag("import.meta.env.VITE_SAFE_LOGGING", input?.viteEnv, issues);
  return issues;
}

function formatIssue(i: SafeLoggingValidationIssue): string {
  const lines: string[] = [];
  lines.push(`  • ${i.field}`);
  lines.push(`      problem:    ${i.message}`);
  lines.push(`      oczekiwano: ${i.expected}`);
  if (i.received !== undefined) {
    lines.push(`      otrzymano:  ${i.received}`);
  }
  if (i.hint) {
    lines.push(`      podpowiedź: ${i.hint}`);
  }
  return lines.join("\n");
}

export function formatIssues(issues: SafeLoggingValidationIssue[]): string {
  const missing = issues.filter((i) => i.kind === "missing");
  const invalid = issues.filter((i) => i.kind === "invalid");
  const sections: string[] = [];
  if (missing.length > 0) {
    sections.push(
      `Brakujące wartości (${missing.length}):\n${missing.map(formatIssue).join("\n")}`,
    );
  }
  if (invalid.length > 0) {
    sections.push(
      `Nieprawidłowe wartości (${invalid.length}):\n${invalid.map(formatIssue).join("\n")}`,
    );
  }
  sections.push(
    [
      "Dokumentacja: README.md → sekcja \"Tryb bezpiecznego logowania (SAFE_LOGGING)\".",
      "Konfiguracja: src/config/safe-logging.config.ts",
      "Dozwolone wartości env (SAFE_LOGGING / VITE_SAFE_LOGGING): \"true\" | \"false\" lub brak.",
    ].join("\n"),
  );
  return sections.join("\n\n");
}

export function assertSafeLoggingConfig(
  input?: Parameters<typeof collectSafeLoggingIssues>[0],
) {
  const resolved = {
    force: input && "force" in input ? input.force : SAFE_LOGGING_FORCE,
    byEnv: input && "byEnv" in input ? input.byEnv : SAFE_LOGGING_BY_ENV,
    processEnv:
      input && "processEnv" in input
        ? input.processEnv
        : typeof process !== "undefined"
          ? process.env?.SAFE_LOGGING
          : undefined,
    viteEnv:
      input && "viteEnv" in input
        ? input.viteEnv
        : (() => {
            try {
              return (
                import.meta as { env?: Record<string, string | undefined> }
              )?.env?.VITE_SAFE_LOGGING;
            } catch {
              return undefined;
            }
          })(),
  };
  const issues = collectSafeLoggingIssues(resolved);
  if (issues.length > 0) {
    const header =
      "Invalid SAFE_LOGGING configuration — refusing to start.\n" +
      `Znaleziono ${issues.length} problem(ów) z konfiguracją trybu bezpiecznego logowania:`;
    const body = formatIssues(issues);
    // Wypisz do konsoli zanim rzucisz — w dev Vite czasem pokazuje
    // tylko message wyjątku bez nowych linii, więc duplikujemy
    // sformatowaną listę do stderr dla czytelności.
    if (typeof console !== "undefined") {
      console.error(`\n${header}\n\n${body}\n`);
    }
    throw new Error(`${header}\n\n${body}`);
  }
}
