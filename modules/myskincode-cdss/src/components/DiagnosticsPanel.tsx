import { useEffect, useState } from "react";
import {
  clearDiagnostics,
  getDiagnostics,
  subscribeDiagnostics,
  type DiagEntry,
} from "@/lib/diagnostics";

function formatTime(ts: number): string {
  const d = new Date(ts);
  return d.toLocaleTimeString("pl-PL", { hour12: false }) + "." + String(d.getMilliseconds()).padStart(3, "0");
}

type Props = {
  /** Wariant: "panel" — kafelek na stronie; "embedded" — wewnątrz ekranu awaryjnego. */
  variant?: "panel" | "embedded";
  title?: string;
};

export function DiagnosticsPanel({ variant = "panel", title = "Tryb diagnostyczny" }: Props) {
  const [entries, setEntries] = useState<DiagEntry[]>(() => getDiagnostics());

  useEffect(() => subscribeDiagnostics(setEntries), []);

  const errors = entries.filter((e) => e.kind === "error");
  const requests = entries.filter((e) => e.kind === "request");

  const wrapper =
    variant === "embedded"
      ? "mt-6 rounded-md border border-border/60 bg-card/40 p-4"
      : "rounded-xl border border-border/60 bg-card/40 p-5";

  return (
    <section className={wrapper} aria-label="Tryb diagnostyczny">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-medium">{title}</h3>
          <p className="text-[11px] text-muted-foreground">
            Ostatnie błędy runtime ({errors.length}) i nieudane requesty ({requests.length}). Maks. 50 zdarzeń.
          </p>
        </div>
        <button
          type="button"
          onClick={() => clearDiagnostics()}
          className="rounded-md border border-border/60 px-2.5 py-1 text-[11px] text-muted-foreground hover:text-primary"
        >
          Wyczyść
        </button>
      </div>

      {entries.length === 0 ? (
        <p className="mt-3 text-xs text-muted-foreground">Brak zarejestrowanych zdarzeń.</p>
      ) : (
        <ul className="mt-3 space-y-2 max-h-72 overflow-auto">
          {entries.map((e) => (
            <li
              key={e.id}
              className={`rounded-md border p-2 text-xs ${
                e.kind === "error"
                  ? "border-red-500/40 bg-red-500/5"
                  : "border-amber-500/40 bg-amber-500/5"
              }`}
            >
              <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-muted-foreground">
                <span>
                  {e.kind === "error" ? "ERROR" : `HTTP ${e.status ?? "—"} ${e.method}`}
                </span>
                <span>{formatTime(e.at)}</span>
              </div>
              {e.kind === "error" ? (
                <>
                  <div className="mt-1 break-words font-medium">{e.message}</div>
                  {e.source && <div className="mt-0.5 break-all text-[10px] text-muted-foreground">{e.source}</div>}
                  {e.stack && (
                    <details className="mt-1">
                      <summary className="cursor-pointer text-[10px] text-muted-foreground hover:text-foreground">Stos</summary>
                      <pre className="mt-1 max-h-40 overflow-auto whitespace-pre-wrap text-[10px]">{e.stack}</pre>
                    </details>
                  )}
                </>
              ) : (
                <>
                  <div className="mt-1 break-all">{e.url}</div>
                  {e.error && <div className="mt-0.5 text-[10px] text-red-400">{e.error}</div>}
                  {typeof e.durationMs === "number" && (
                    <div className="mt-0.5 text-[10px] text-muted-foreground">{e.durationMs} ms</div>
                  )}
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
