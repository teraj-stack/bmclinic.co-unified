/**
 * Safe-logging configuration — JEDNO miejsce do sterowania trybem
 * bezpiecznego logowania błędów SSR/CLIENT.
 *
 * Tryb bezpiecznego logowania, gdy WŁĄCZONY:
 *   • konsola przeglądarki dostaje wyłącznie krótki nagłówek
 *     [SSR ERROR :: stage :: errorId] (safe-mode: details suppressed)
 *     — bez wiadomości, stack trace, component stack, URL czy nagłówków,
 *   • HTML fallback (`renderErrorPage`), root `errorComponent`,
 *     `SsrErrorBoundary` i strona `/error` nie pokazują szczegółów —
 *     widoczny jest tylko `errorId`, który można podać obsłudze,
 *   • logi serwera również nie zawierają zmaskowanych wiadomości
 *     ani stack trace — wyłącznie sam identyfikator + etap.
 *
 * Tryb bezpiecznego logowania, gdy WYŁĄCZONY:
 *   • do konsoli i logów trafia pełny (ale zmaskowany przez
 *     `redactSensitive`) payload — wiadomość, stack, ścieżka,
 *     component stack — przydatne w trakcie diagnostyki.
 *
 * Kolejność rozstrzygania (pierwszy zdefiniowany wygrywa):
 *   1. `process.env.SAFE_LOGGING`         — runtime serwera (Worker)
 *   2. `import.meta.env.VITE_SAFE_LOGGING` — build-time / klient
 *   3. `SAFE_LOGGING_BY_ENV[mode]`        — ustawienia poniżej
 *
 * Wartości env: "true" | "false" (string).
 *
 * Aby przełączyć tryb dla danego środowiska bez zmiany kodu — ustaw
 * VITE_SAFE_LOGGING=true|false (klient) lub SAFE_LOGGING=true|false
 * (serwer). Aby zmienić wartości domyślne — edytuj poniższą mapę.
 */

export type SafeLoggingMode = "development" | "production" | "test";

/**
 * Domyślne ustawienia trybu bezpiecznego logowania per środowisko.
 * Edytuj tutaj, żeby zmienić zachowanie bez ruszania kodu aplikacji.
 */
export const SAFE_LOGGING_BY_ENV: Record<SafeLoggingMode, boolean> = {
  // Dev: pełne szczegóły — chcemy widzieć stack/message w konsoli.
  development: false,
  // Test: pełne szczegóły — ułatwia debugowanie testów.
  test: false,
  // Prod: tryb bezpieczny — żadne sekrety/szczegóły nie lecą do przeglądarki.
  production: true,
};

/**
 * Globalny override — jeśli ustawisz na `true`/`false`, wymusi tryb
 * niezależnie od środowiska i zmiennych env. Zostaw `null`, żeby
 * pozwolić działać normalnej kolejności rozstrzygania.
 */
export const SAFE_LOGGING_FORCE: boolean | null = null;
