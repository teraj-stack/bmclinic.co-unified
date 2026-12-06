#!/usr/bin/env node
/**
 * Pre-build / CI guard — waliduje konfigurację SAFE_LOGGING
 * (SAFE_LOGGING_FORCE, SAFE_LOGGING_BY_ENV) oraz zmienne env
 * (SAFE_LOGGING, VITE_SAFE_LOGGING). Błędna konfiguracja → exit 1.
 */
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

async function loadTs(file) {
  const url = pathToFileURL(resolve(file)).href;
  // Bun / tsx-able runtime obsługuje TS bezpośrednio; w innym przypadku
  // skrypt jest uruchamiany przez `bun` (patrz package.json).
  return import(url);
}

try {
  const { collectSafeLoggingIssues, formatIssues } = await loadTs(
    "src/config/safe-logging.validate.ts",
  );
  const issues = collectSafeLoggingIssues({
    processEnv: process.env.SAFE_LOGGING,
    viteEnv: process.env.VITE_SAFE_LOGGING,
  });
  if (issues.length > 0) {
    console.error(
      "Invalid SAFE_LOGGING configuration — refusing to build:\n" +
        formatIssues(issues),
    );
    process.exit(1);
  }
  console.log("SAFE_LOGGING configuration OK");
} catch (err) {
  console.error("SAFE_LOGGING validation failed:", err);
  process.exit(1);
}
