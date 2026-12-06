import { useEffect, useState } from "react";
import {
  CONSENT_EVENT,
  getAnalyticsConsent,
  setAnalyticsConsent,
  type ConsentStatus,
} from "@/lib/analytics";
import { Link } from "@tanstack/react-router";

/**
 * Baner zgody RODO na analitykę (Plausible, bez ciasteczek).
 *
 * - Pokazuje się tylko gdy status === "unset".
 * - Po akceptacji lub odrzuceniu zapisuje wybór w localStorage
 *   i emituje `msc:analytics-consent-changed`.
 * - Można ponownie wywołać preferencje z `/settings` (osobny przycisk
 *   `<AnalyticsConsentResetButton />` do dodania w przyszłości).
 */
export function AnalyticsConsentBanner() {
  const [status, setStatus] = useState<ConsentStatus>("unset");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setStatus(getAnalyticsConsent());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<ConsentStatus>).detail;
      setStatus(detail ?? getAnalyticsConsent());
    };
    window.addEventListener(CONSENT_EVENT, onChange as EventListener);
    return () => window.removeEventListener(CONSENT_EVENT, onChange as EventListener);
  }, []);

  if (!mounted) return null;
  if (status !== "unset") return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Zgoda na analitykę"
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-3xl rounded-lg border border-border/70 bg-background/95 p-4 shadow-lg backdrop-blur-md sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-4">
        <div className="min-w-0 flex-1 text-sm text-foreground">
          <p className="font-medium">Analityka anonimowa (bez ciasteczek)</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Używamy Plausible Analytics do liczenia anonimowych wizyt i błędów kamery/synchronizacji.
            Nie zapisujemy ciasteczek ani danych osobowych. Możesz odmówić — aplikacja działa tak samo.
            Wybór zmienisz w{" "}
            <Link to="/settings" className="text-primary underline-offset-4 hover:underline">
              Ustawieniach
            </Link>
            .
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => setAnalyticsConsent("denied")}
            className="rounded-md border border-border px-3 py-1.5 text-xs font-medium hover:bg-muted"
          >
            Odmów
          </button>
          <button
            type="button"
            onClick={() => setAnalyticsConsent("granted")}
            className="rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:opacity-90"
          >
            Akceptuję
          </button>
        </div>
      </div>
    </div>
  );
}
