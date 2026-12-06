/**
 * Lekka warstwa analityki oparta o Plausible (myskincode.ai).
 *
 * Założenia:
 * - Bez ciasteczek, bez PII. Tylko nazwy zdarzeń + krótkie własności
 *   (np. strategia konfliktu, kategoria zdjęcia, kod błędu kamery).
 * - Skrypt ładujemy tylko w przeglądarce, poza iframe (Lovable preview)
 *   i tylko gdy host pasuje do produkcyjnych domen MySkinCode.
 * - **RODO**: skrypt NIE jest wstrzykiwany ani jedno zdarzenie nie jest
 *   wysłane, dopóki użytkownik nie wyrazi zgody (status === "granted").
 *   Zgoda jest przechowywana w `localStorage` pod `CONSENT_STORAGE_KEY`
 *   i można ją w każdej chwili wycofać (`setAnalyticsConsent("denied")`),
 *   co usuwa skrypt i przełącza `trackEvent` w no-op.
 *
 * Lista wszystkich zdarzeń w `Events` (literal union) — żaden komponent
 * nie wymyśla swoich nazw poza tą listą.
 */

const PLAUSIBLE_DOMAIN = "myskincode.ai";
const PLAUSIBLE_SRC = "https://plausible.io/js/script.tagged-events.outbound-links.js";

export const CONSENT_STORAGE_KEY = "msc.analytics.consent";
export const CONSENT_EVENT = "msc:analytics-consent-changed";

export type ConsentStatus = "granted" | "denied" | "unset";

export const Events = {
  // Kamera (CameraSession)
  CameraSessionStart: "camera_session_start",
  CameraSessionEnd: "camera_session_end",
  CameraCapture: "camera_capture",
  CameraSwitch: "camera_switch",
  CameraError: "camera_error",

  // Synchronizacja chmury (CloudSyncPanel)
  SyncPull: "sync_pull",
  SyncPush: "sync_push",
  SyncRealtimeUpdate: "sync_realtime_update",
  SyncConflictDetected: "sync_conflict_detected",
  SyncConflictResolved: "sync_conflict_resolved",

  // Import JSON
  ImportStart: "import_start",
  ImportDryRun: "import_dry_run",
  ImportValidationError: "import_validation_error",
  ImportMerge: "import_merge",

  // Offline queue (zdjęcia wizyt)
  OfflineQueueAdd: "offline_queue_add",
  OfflineQueueFlushSuccess: "offline_queue_flush_success",
  OfflineQueueFlushError: "offline_queue_flush_error",
} as const;

export type EventName = (typeof Events)[keyof typeof Events];
export type EventProps = Record<string, string | number | boolean | null | undefined>;

type PlausibleFn = (event: string, opts?: { props?: EventProps; callback?: () => void }) => void;

declare global {
  interface Window {
    plausible?: PlausibleFn & { q?: unknown[] };
  }
}

let installed = false;

function isHostAllowed(): boolean {
  if (typeof window === "undefined") return false;
  try {
    if (window.self !== window.top) return false;
  } catch {
    return false;
  }
  const host = window.location.hostname;
  if (
    host === "localhost" ||
    host.endsWith(".lovable.app") ||
    host.endsWith(".lovable.dev") ||
    host.startsWith("127.") ||
    host.startsWith("192.168.")
  ) {
    return false;
  }
  return /myskincode\.(ai|pl|tech|app|dev|org)$/i.test(host);
}

export function getAnalyticsConsent(): ConsentStatus {
  if (typeof window === "undefined") return "unset";
  try {
    const v = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (v === "granted" || v === "denied") return v;
    return "unset";
  } catch {
    return "unset";
  }
}

export function setAnalyticsConsent(status: ConsentStatus): void {
  if (typeof window === "undefined") return;
  try {
    if (status === "unset") {
      window.localStorage.removeItem(CONSENT_STORAGE_KEY);
    } else {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, status);
    }
  } catch {
    /* ignore */
  }
  try {
    window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: status }));
  } catch {
    /* ignore */
  }
  if (status === "granted") {
    installAnalytics();
  } else {
    uninstallAnalytics();
  }
}

function uninstallAnalytics(): void {
  if (typeof document !== "undefined") {
    document
      .querySelectorAll(`script[data-domain="${PLAUSIBLE_DOMAIN}"]`)
      .forEach((s) => s.remove());
  }
  if (typeof window !== "undefined") {
    try {
      delete window.plausible;
    } catch {
      window.plausible = undefined;
    }
  }
  installed = false;
}

export function installAnalytics(): void {
  if (installed) return;
  if (!isHostAllowed()) return;
  if (getAnalyticsConsent() !== "granted") return;
  installed = true;

  // Plausible inicjuje window.plausible jeszcze przed załadowaniem skryptu
  // (kolejka). Dzięki temu trackEvent działa nawet w pierwszych ms.
  if (!window.plausible) {
    const q: unknown[] = [];
    const stub = ((event: string, opts?: { props?: EventProps; callback?: () => void }) => {
      q.push([event, opts]);
    }) as PlausibleFn & { q?: unknown[] };
    stub.q = q;
    window.plausible = stub;
  }

  const s = document.createElement("script");
  s.defer = true;
  s.setAttribute("data-domain", PLAUSIBLE_DOMAIN);
  s.src = PLAUSIBLE_SRC;
  document.head.appendChild(s);
}

/**
 * Bezpieczne wysłanie zdarzenia. Nigdy nie rzuca i nie blokuje wątku UI.
 * Brak zgody → no-op (RODO).
 */
export function trackEvent(name: EventName, props?: EventProps): void {
  if (typeof window === "undefined") return;
  if (getAnalyticsConsent() !== "granted") return;
  try {
    const fn = window.plausible;
    if (!fn) return;
    let clean: EventProps | undefined;
    if (props) {
      clean = {};
      for (const [k, v] of Object.entries(props)) {
        if (v === undefined || v === null || v === "") continue;
        clean[k] = v;
      }
      if (Object.keys(clean).length === 0) clean = undefined;
    }
    fn(name, clean ? { props: clean } : undefined);
  } catch {
    /* noop — analityka nigdy nie blokuje aplikacji */
  }
}
