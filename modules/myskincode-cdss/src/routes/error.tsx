import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";
import { useEffect } from "react";
import { redactSensitive } from "@/lib/error-redact";
import { isSafeLoggingEnabled } from "@/lib/safe-logging";

const errorSearchSchema = z.object({
  errorId: fallback(z.string().min(1).max(80), "").default(""),
  stage: fallback(z.string().min(1).max(60), "").default(""),
  path: fallback(z.string().min(1).max(300), "").default(""),
  message: fallback(z.string().min(1).max(500), "").default(""),
  timestamp: fallback(z.string().min(1).max(60), "").default(""),
});

export const Route = createFileRoute("/error")({
  validateSearch: zodValidator(errorSearchSchema),
  head: () => ({
    meta: [
      { title: "Szczegóły błędu — Bujok Medical" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: ErrorDetailsPage,
});

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[8rem_1fr] gap-3 text-sm">
      <span className="pt-0.5 text-[10px] uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      <span className="break-words text-foreground/90">{value}</span>
    </div>
  );
}

function ErrorDetailsPage() {
  const raw = Route.useSearch();
  const safeMode = isSafeLoggingEnabled();
  // Defense in depth: redact anything a caller put into the URL before display,
  // and in safe-mode drop every detail except the opaque errorId.
  const errorId = redactSensitive(raw.errorId);
  const stage = safeMode ? "" : redactSensitive(raw.stage);
  const path = safeMode ? "" : redactSensitive(raw.path);
  const message = safeMode ? "" : redactSensitive(raw.message);
  const timestamp = safeMode ? "" : redactSensitive(raw.timestamp);
  const router = useRouter();
  const hasAny = Boolean(errorId || stage || path || message);

  // Auto-scroll to #szczegoly when present in URL hash (or always if errorId given).
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.location.hash === "#szczegoly" || errorId) {
      requestAnimationFrame(() => {
        document.getElementById("szczegoly")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }, [errorId]);

  async function copyErrorId() {
    if (!errorId || typeof navigator === "undefined" || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(errorId);
    } catch {
      /* ignore */
    }
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <section className="border-b border-border/60 pb-6 text-center">
        <h1 className="font-display text-2xl gold-gradient">Szczegóły błędu SSR</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Ta strona nie renderuje aplikacji — pokazuje wyłącznie identyfikator i kontekst błędu,
          żebyś mógł/mogła odnaleźć go w logach.
        </p>
        {errorId && (
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/40 px-3 py-1.5 text-xs text-muted-foreground">
            Identyfikator błędu:
            <code className="font-mono font-semibold text-primary">{errorId}</code>
            <button
              type="button"
              onClick={copyErrorId}
              className="rounded-md border border-border/60 px-2 py-0.5 text-[10px] text-muted-foreground hover:border-primary/60 hover:text-primary"
            >
              Kopiuj
            </button>
          </div>
        )}
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => router.invalidate()}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
          >
            Spróbuj ponownie
          </button>
          <Link
            to="/"
            className="rounded-lg border border-border/60 px-4 py-2 text-sm text-muted-foreground hover:border-primary/60 hover:text-primary"
          >
            Wróć do strony głównej
          </Link>
          <a
            href="#szczegoly"
            className="rounded-lg px-4 py-2 text-sm text-muted-foreground underline-offset-4 hover:text-primary hover:underline"
          >
            Zobacz szczegóły ↓
          </a>
        </div>
      </section>

      <section
        id="szczegoly"
        className="mt-8 scroll-mt-6 rounded-xl border border-border/60 bg-card/40 p-5"
      >
        <h2 className="font-display text-sm uppercase tracking-wider text-foreground">
          Dane kontekstu
        </h2>
        {hasAny ? (
          <div className="mt-4 space-y-2">
            {errorId && <Row label="Error ID" value={errorId} />}
            {stage && <Row label="Etap" value={stage} />}
            {path && <Row label="Ścieżka" value={path} />}
            {timestamp && <Row label="Czas" value={timestamp} />}
            {message && <Row label="Wiadomość" value={message} />}
          </div>
        ) : (
          <p className="mt-3 text-sm text-muted-foreground">
            Brak parametrów w URL. Podaj je w query string, np.{" "}
            <code className="rounded bg-muted/40 px-1.5 py-0.5 font-mono text-xs">
              /error?errorId=ERR-XXX-YYY
            </code>
            .
          </p>
        )}

        <p className="mt-5 text-xs text-muted-foreground">
          {safeMode
            ? "Tryb bezpiecznego logowania jest włączony — szczegóły błędu nie są wysyłane do przeglądarki. Podaj identyfikator obsłudze, żeby odnaleźć incydent w logach serwera."
            : <>Pełny stack i payload znajdują się w logach serwera oraz w konsoli przeglądarki (prefix <code className="font-mono">[SSR ERROR]</code>). Identyfikator pomaga zlokalizować konkretny incydent.</>}
        </p>
      </section>
    </main>
  );
}
