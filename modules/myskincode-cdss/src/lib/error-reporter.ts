/**
 * Wysyłka błędów JS z przeglądarki do backendu (/api/public/client-error).
 * Aktywne tylko w produkcji. Throttling po fingerprintcie (klient + serwer).
 */

const ENDPOINT = "/api/public/client-error";
const CLIENT_THROTTLE_MS = 10_000;
const sent = new Map<string, number>();
let installed = false;

function fingerprint(message: string, stack: string | undefined, route: string) {
  const first = (stack ?? "").split("\n").slice(0, 3).join("\n");
  return `${message}|${first}|${route}`;
}

async function report(payload: {
  message: string;
  stack?: string;
  source?: string;
}) {
  try {
    const route = typeof window !== "undefined" ? window.location.pathname : "";
    const fp = fingerprint(payload.message, payload.stack, route);
    const now = Date.now();
    const last = sent.get(fp);
    if (last && now - last < CLIENT_THROTTLE_MS) return;
    sent.set(fp, now);

    // userId NIE jest wysyłany z klienta — endpoint jest publiczny i każdy
    // mógłby podszyć się pod cudze konto. Atrybucja użytkownika wymagałaby
    // bearer tokena i ekstrakcji ID po stronie serwera.
    const body = {
      message: payload.message.slice(0, 2000),
      stack: payload.stack?.slice(0, 8000),
      source: payload.source?.slice(0, 500),
      route,
      release: (import.meta.env.VITE_APP_VERSION as string | undefined) ?? null,
    };

    // keepalive — pozwala dokończyć wysyłkę przy nawigacji/zamknięciu karty
    await fetch(ENDPOINT, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
      keepalive: true,
    }).catch(() => {});
  } catch {
    /* noop */
  }
}

export function installErrorReporter(): void {
  if (installed) return;
  if (typeof window === "undefined") return;
  // Tylko produkcja
  if (!import.meta.env.PROD) return;
  installed = true;


  window.addEventListener("error", (event) => {
    const err = event.error as Error | undefined;
    const message =
      err?.message ?? (typeof event.message === "string" ? event.message : "Unknown error");
    // Pomiń znane „szumy" przeglądarkowe
    if (/ResizeObserver loop|Script error\.?$/i.test(message)) return;
    void report({
      message,
      stack: err?.stack,
      source: event.filename
        ? `${event.filename}:${event.lineno}:${event.colno}`
        : undefined,
    });
  });

  window.addEventListener("unhandledrejection", (event) => {
    const reason: unknown = event.reason;
    const err = reason instanceof Error ? reason : undefined;
    const message = err?.message ?? `Unhandled rejection: ${String(reason)}`;
    void report({ message, stack: err?.stack });
  });
}
