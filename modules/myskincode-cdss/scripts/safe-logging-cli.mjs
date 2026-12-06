#!/usr/bin/env bun
/**
 * CLI: walidacja konfiguracji SAFE_LOGGING.
 *
 * Uruchamia wyłącznie walidator (`collectSafeLoggingIssues` /
 * `formatIssues` z `src/config/safe-logging.validate.ts`) i drukuje
 * te same czytelne komunikaty, których używa pre-build / start aplikacji.
 *
 * Użycie:
 *   bun run safe-logging:check
 *   bun run safe-logging:check --safe-logging=true --vite-safe-logging=false
 *   SAFE_LOGGING=true VITE_SAFE_LOGGING=false bun scripts/safe-logging-cli.mjs
 *
 * Flagi (mają pierwszeństwo nad zmiennymi środowiskowymi):
 *   --safe-logging=<true|false|unset>        → process.env.SAFE_LOGGING
 *   --vite-safe-logging=<true|false|unset>   → import.meta.env.VITE_SAFE_LOGGING
 *   --json                                   → wypisz raport jako JSON
 *   -h, --help                               → pomoc
 *
 * Exit code: 0 gdy konfiguracja poprawna, 1 gdy są błędy.
 */
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

function printHelp() {
  console.log(`safe-logging-cli — walidator konfiguracji SAFE_LOGGING

Użycie:
  bun scripts/safe-logging-cli.mjs [opcje]

Opcje:
  --safe-logging=<true|false|unset>       nadpisuje process.env.SAFE_LOGGING
  --vite-safe-logging=<true|false|unset>  nadpisuje import.meta.env.VITE_SAFE_LOGGING
  --json                                  wypisz wynik jako JSON (issues + ok)
  -h, --help                              ta pomoc

Wartości:
  true    → traktowane jak ustawiona zmienna "true"
  false   → traktowane jak ustawiona zmienna "false"
  unset   → wymuś brak zmiennej (do testu konfiguracji domyślnej)

Exit code: 0 gdy OK, 1 gdy znaleziono problemy.`);
}

function parseArgs(argv) {
  const out = { json: false, help: false, processEnv: undefined, viteEnv: undefined };
  let processEnvSet = false;
  let viteEnvSet = false;
  for (const arg of argv) {
    if (arg === "-h" || arg === "--help") out.help = true;
    else if (arg === "--json") out.json = true;
    else if (arg.startsWith("--safe-logging=")) {
      const v = arg.slice("--safe-logging=".length);
      processEnvSet = true;
      out.processEnv = v === "unset" ? undefined : v;
    } else if (arg.startsWith("--vite-safe-logging=")) {
      const v = arg.slice("--vite-safe-logging=".length);
      viteEnvSet = true;
      out.viteEnv = v === "unset" ? undefined : v;
    } else {
      console.error(`Nieznana opcja: ${arg}`);
      console.error(`Użyj --help, aby zobaczyć dostępne opcje.`);
      process.exit(2);
    }
  }
  // Jeśli flagi nie podano — weź z process.env.
  if (!processEnvSet) out.processEnv = process.env.SAFE_LOGGING;
  if (!viteEnvSet) out.viteEnv = process.env.VITE_SAFE_LOGGING;
  return out;
}

const args = parseArgs(process.argv.slice(2));
if (args.help) {
  printHelp();
  process.exit(0);
}

try {
  const url = pathToFileURL(resolve("src/config/safe-logging.validate.ts")).href;
  const { collectSafeLoggingIssues, formatIssues } = await import(url);
  const issues = collectSafeLoggingIssues({
    processEnv: args.processEnv,
    viteEnv: args.viteEnv,
  });

  if (args.json) {
    console.log(
      JSON.stringify(
        { ok: issues.length === 0, issues, input: { processEnv: args.processEnv, viteEnv: args.viteEnv } },
        null,
        2,
      ),
    );
    process.exit(issues.length === 0 ? 0 : 1);
  }

  if (issues.length === 0) {
    console.log("SAFE_LOGGING configuration OK");
    process.exit(0);
  }

  console.error(
    `Invalid SAFE_LOGGING configuration — znaleziono ${issues.length} problem(ów):\n\n` +
      formatIssues(issues),
  );
  process.exit(1);
} catch (err) {
  console.error("SAFE_LOGGING CLI failed:", err);
  process.exit(1);
}
