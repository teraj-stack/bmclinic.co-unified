# Bujok Medical — Podpowiedzi do urządzeń

Aplikacja do szybkiego doboru parametrów zabiegowych. Zbudowana na TanStack Start + Lovable Cloud.

## Tryb bezpiecznego logowania (SAFE_LOGGING)

Aplikacja ma globalny przełącznik, który decyduje, ile informacji o błędach SSR/CLIENT trafia do **konsoli przeglądarki** oraz do **fallbackowego UI błędu** (`renderErrorPage`, root `errorComponent`, `SsrErrorBoundary`, strona `/error`).

- **Włączony** — w konsoli pojawia się wyłącznie krótki nagłówek `[SSR ERROR :: stage :: errorId] (safe-mode: details suppressed)`. UI błędu pokazuje tylko `errorId`. Wiadomości, stack trace, component stack, URL ani nagłówki nie trafiają do przeglądarki.
- **Wyłączony** — do konsoli i UI trafia pełny payload (zawsze przepuszczony przez `redactSensitive`, więc cookies/Authorization/klucze są maskowane) — przydatne podczas diagnostyki.

### Jedno miejsce konfiguracji

Domyślne ustawienia per środowisko żyją w [`src/config/safe-logging.config.ts`](./src/config/safe-logging.config.ts):

```ts
export const SAFE_LOGGING_BY_ENV: Record<SafeLoggingMode, boolean> = {
  development: false, // dev: pełne szczegóły w konsoli
  test: false,        // testy: pełne szczegóły
  production: true,   // prod: tryb bezpieczny
};

// Twardy override — wymuś tryb niezależnie od środowiska i env.
export const SAFE_LOGGING_FORCE: boolean | null = null;
```

### Kolejność rozstrzygania

`isSafeLoggingEnabled()` sprawdza po kolei (pierwsza zdefiniowana wartość wygrywa):

1. **`SAFE_LOGGING_FORCE`** w `safe-logging.config.ts` — `true` / `false` wymusza tryb globalnie.
2. **Zmienne środowiskowe**:
   - `process.env.SAFE_LOGGING` — runtime serwera (Cloudflare Worker / Node).
   - `import.meta.env.VITE_SAFE_LOGGING` — build-time / klient (Vite).
   - Akceptowane wartości: `"true"` lub `"false"` (string).
3. **`SAFE_LOGGING_BY_ENV[mode]`** — domyślna wartość dla aktualnego trybu (`development` / `test` / `production`).

### Przykłady wartości

**Dev (lokalnie, pełne szczegóły)** — nic nie ustawiaj, domyślne `SAFE_LOGGING_BY_ENV.development = false` wystarczy. Jeśli chcesz mieć pewność:

```bash
# .env.local
VITE_SAFE_LOGGING=false
SAFE_LOGGING=false
```

**Prod (tryb bezpieczny, brak sekretów w przeglądarce)** — domyślnie aktywne, ale można wymusić jawnie:

```bash
# .env.production (lub w panelu hostingu)
VITE_SAFE_LOGGING=true
SAFE_LOGGING=true
```

**Tymczasowa diagnostyka na produkcji** — włącz pełne logi z poziomu konfigu lub env:

```bash
SAFE_LOGGING=false
VITE_SAFE_LOGGING=false
```

…albo punktowo, twardy override w kodzie (po pracach przywróć `null`):

```ts
// src/config/safe-logging.config.ts
export const SAFE_LOGGING_FORCE: boolean | null = false;
```

**Wymuszenie trybu bezpiecznego wszędzie** (np. w środowisku staging dostępnym publicznie):

```ts
export const SAFE_LOGGING_FORCE: boolean | null = true;
```

> Niezależnie od trybu, identyfikator `errorId` (`ERR-…`) jest zawsze widoczny — podaj go obsłudze, żeby zlokalizować incydent w logach serwera.
