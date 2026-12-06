// Safe-logging mode — runtime resolver.
//
// Konfiguracja domyślna i opis trybu znajdują się w
// `src/config/safe-logging.config.ts`. Ten plik tylko czyta flagi
// (force → env → defaults per środowisko) i nie powinien być edytowany,
// żeby zmienić zachowanie — zmieniaj plik konfiguracyjny.

import {
  SAFE_LOGGING_BY_ENV,
  SAFE_LOGGING_FORCE,
  type SafeLoggingMode,
} from "@/config/safe-logging.config";

function readEnvFlag(): boolean | undefined {
  // Build-time / klient (Vite).
  try {
    const v = (import.meta as { env?: Record<string, string | undefined> })?.env
      ?.VITE_SAFE_LOGGING;
    if (v === "true") return true;
    if (v === "false") return false;
  } catch {
    /* ignore */
  }
  // Runtime serwera (Cloudflare Worker / Node).
  if (typeof process !== "undefined" && process.env) {
    const v = process.env.SAFE_LOGGING;
    if (v === "true") return true;
    if (v === "false") return false;
  }
  return undefined;
}

function detectMode(): SafeLoggingMode {
  try {
    const env = (import.meta as { env?: Record<string, unknown> })?.env;
    if (env) {
      if (env.MODE === "test") return "test";
      if (env.PROD === true) return "production";
      if (env.DEV === true) return "development";
      if (typeof env.MODE === "string") {
        return env.MODE === "production" ? "production" : "development";
      }
    }
  } catch {
    /* ignore */
  }
  if (typeof process !== "undefined" && process.env?.NODE_ENV) {
    const m = process.env.NODE_ENV;
    if (m === "test") return "test";
    if (m === "production") return "production";
    return "development";
  }
  return "production";
}

export function isSafeLoggingEnabled(): boolean {
  if (typeof SAFE_LOGGING_FORCE === "boolean") return SAFE_LOGGING_FORCE;
  const envFlag = readEnvFlag();
  if (typeof envFlag === "boolean") return envFlag;
  return SAFE_LOGGING_BY_ENV[detectMode()];
}

// Helper: zwraca wartość, kiedy safe-mode jest WYŁĄCZONY, w przeciwnym
// razie podany placeholder.
export function safeReveal<T>(value: T, placeholder: T): T {
  return isSafeLoggingEnabled() ? placeholder : value;
}

