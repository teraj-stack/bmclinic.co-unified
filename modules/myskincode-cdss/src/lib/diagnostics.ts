/**
 * Tryb diagnostyczny: bufor ostatnich błędów runtime i nieudanych requestów.
 * Działa wyłącznie po stronie klienta. Bezpieczny do wielokrotnego importu —
 * inicjalizacja jest idempotentna.
 */

export type DiagErrorEntry = {
  kind: "error";
  id: number;
  at: number;
  message: string;
  source?: string;
  stack?: string;
};

export type DiagRequestEntry = {
  kind: "request";
  id: number;
  at: number;
  url: string;
  method: string;
  status?: number;
  error?: string;
  durationMs?: number;
};

export type DiagEntry = DiagErrorEntry | DiagRequestEntry;

const MAX_ENTRIES = 50;

type Listener = (entries: DiagEntry[]) => void;

const state = {
  entries: [] as DiagEntry[],
  listeners: new Set<Listener>(),
  nextId: 1,
  installed: false,
};

function emit() {
  const snapshot = state.entries.slice();
  state.listeners.forEach((l) => {
    try {
      l(snapshot);
    } catch {
      /* noop */
    }
  });
}

function push(entry: DiagEntry) {
  state.entries.unshift(entry);
  if (state.entries.length > MAX_ENTRIES) state.entries.length = MAX_ENTRIES;
  emit();
}

export function getDiagnostics(): DiagEntry[] {
  return state.entries.slice();
}

export function subscribeDiagnostics(listener: Listener): () => void {
  state.listeners.add(listener);
  return () => {
    state.listeners.delete(listener);
  };
}

export function clearDiagnostics(): void {
  state.entries = [];
  emit();
}

export function installDiagnostics(): void {
  if (state.installed) return;
  if (typeof window === "undefined") return;
  state.installed = true;

  window.addEventListener("error", (event) => {
    const err = event.error ?? event;
    push({
      kind: "error",
      id: state.nextId++,
      at: Date.now(),
      message: String(event.message ?? (err as Error)?.message ?? "Unknown error"),
      source: event.filename ? `${event.filename}:${event.lineno}:${event.colno}` : undefined,
      stack: (err as Error)?.stack,
    });
  });

  window.addEventListener("unhandledrejection", (event) => {
    const reason: unknown = event.reason;
    const err = reason instanceof Error ? reason : undefined;
    push({
      kind: "error",
      id: state.nextId++,
      at: Date.now(),
      message: err?.message ?? `Unhandled rejection: ${String(reason)}`,
      stack: err?.stack,
    });
  });

  const originalFetch = window.fetch.bind(window);
  window.fetch = async (...args: Parameters<typeof fetch>) => {
    const [input, init] = args;
    const method = (init?.method ?? (typeof input !== "string" && "method" in (input as Request) ? (input as Request).method : "GET")) || "GET";
    const url = typeof input === "string" ? input : input instanceof URL ? input.toString() : (input as Request).url;
    const startedAt = performance.now();
    try {
      const res = await originalFetch(...args);
      if (!res.ok) {
        push({
          kind: "request",
          id: state.nextId++,
          at: Date.now(),
          url,
          method,
          status: res.status,
          durationMs: Math.round(performance.now() - startedAt),
        });
      }
      return res;
    } catch (e) {
      push({
        kind: "request",
        id: state.nextId++,
        at: Date.now(),
        url,
        method,
        error: e instanceof Error ? e.message : String(e),
        durationMs: Math.round(performance.now() - startedAt),
      });
      throw e;
    }
  };
}

const DIAG_KEY = "lovable.diagnostics.enabled";

export function isDiagnosticsEnabled(): boolean {
  if (typeof window === "undefined") return false;
  try {
    if (window.localStorage.getItem(DIAG_KEY) === "1") return true;
    const params = new URLSearchParams(window.location.search);
    return params.get("debug") === "1";
  } catch {
    return false;
  }
}

export function setDiagnosticsEnabled(enabled: boolean): void {
  if (typeof window === "undefined") return;
  try {
    if (enabled) window.localStorage.setItem(DIAG_KEY, "1");
    else window.localStorage.removeItem(DIAG_KEY);
  } catch {
    /* noop */
  }
}
