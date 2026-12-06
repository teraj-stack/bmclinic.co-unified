import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import {
  requireAdminFn,
  classifyAdminGuardError,
} from "@/lib/admin-guard.functions";
import { ForbiddenView, UnauthenticatedView } from "@/routes/msc-matrix";
import {
  listClientErrorsFn,
  updateClientErrorStatusFn,
  updateClientErrorStatusBulkFn,
  type ClientErrorListPayload,
  type ClientErrorRow,
} from "@/lib/client-errors.functions";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

type BulkStatus = "resolved" | "ignored" | "new";
const BULK_LABEL: Record<BulkStatus, string> = {
  resolved: "Oznacz jako rozwiązane",
  ignored: "Ignoruj",
  new: "Przywróć jako nowe",
};

type Guard = "ok" | "unauthenticated" | "forbidden" | "unknown";
type StatusFilter = "all" | "new" | "resolved" | "ignored";

export const Route = createFileRoute("/_authenticated/errors")({
  ssr: false,
  loader: async (): Promise<{ guard: Guard }> => {
    try {
      const res = await requireAdminFn();
      if (res.ok) return { guard: "ok" };
      return { guard: res.reason };
    } catch (err) {
      return { guard: classifyAdminGuardError(err) };
    }
  },
  component: ErrorsGuarded,
  pendingComponent: () => (
    <main className="mx-auto flex min-h-[50vh] max-w-3xl items-center justify-center px-4 py-16">
      <p className="text-sm text-muted-foreground">Sprawdzanie uprawnień…</p>
    </main>
  ),
  errorComponent: () => (
    <main className="mx-auto max-w-2xl px-4 py-20 text-center">
      <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Błąd</p>
      <h1 className="mt-3 text-2xl font-semibold sm:text-3xl">
        Nie udało się załadować panelu błędów
      </h1>
    </main>
  ),
  notFoundComponent: () => (
    <main className="mx-auto max-w-2xl px-4 py-20 text-center">
      <h1 className="text-2xl font-semibold">Nie znaleziono</h1>
    </main>
  ),
  head: () => ({
    meta: [
      { title: "Błędy klienta — MySkinCode" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
});

function ErrorsGuarded() {
  const { guard } = Route.useLoaderData();
  if (guard === "unauthenticated") return <UnauthenticatedView />;
  if (guard !== "ok") return <ForbiddenView />;
  return <ErrorsPanel />;
}

function StatusBadge({ status }: { status: ClientErrorRow["status"] }) {
  const cls =
    status === "new"
      ? "bg-rose-500/15 text-rose-700 dark:text-rose-300"
      : status === "resolved"
      ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
      : "bg-muted text-muted-foreground";
  const label = status === "new" ? "Nowy" : status === "resolved" ? "Rozwiązany" : "Zignorowany";
  return (
    <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide ${cls}`}>
      {label}
    </span>
  );
}

function ErrorsPanel() {
  const [filter, setFilter] = useState<StatusFilter>("new");
  const [data, setData] = useState<ClientErrorListPayload | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [bulkBusy, setBulkBusy] = useState(false);
  const [bulkMsg, setBulkMsg] = useState<string | null>(null);
  const [pendingBulk, setPendingBulk] = useState<BulkStatus | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await listClientErrorsFn({ data: { status: filter, limit: 200 } });
      setData(res);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Błąd ładowania");
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => { load(); }, [load]);
  useEffect(() => { setSelected(new Set()); }, [filter]);

  const setStatus = async (id: string, status: ClientErrorRow["status"]) => {
    await updateClientErrorStatusFn({ data: { id, status } });
    await load();
  };

  const toggleSelected = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  const bulkSetStatus = async (status: "resolved" | "ignored" | "new") => {
    if (selected.size === 0) return;
    setBulkBusy(true);
    setBulkMsg(null);
    try {
      const res = await updateClientErrorStatusBulkFn({
        data: { ids: Array.from(selected), status },
      });
      setBulkMsg(`Zaktualizowano ${res.updated} wpis(ów).`);
      setSelected(new Set());
      await load();
    } catch (e) {
      setBulkMsg(e instanceof Error ? e.message : "Błąd akcji zbiorczej");
    } finally {
      setBulkBusy(false);
    }
  };

  const [testing, setTesting] = useState<null | "ok" | "err">(null);
  const [testingBusy, setTestingBusy] = useState(false);
  const sendTestError = async () => {
    setTesting(null);
    setTestingBusy(true);
    try {
      const err = new Error(`[TEST] Ręczny błąd z panelu @ ${new Date().toISOString()}`);
      const res = await fetch("/api/public/client-error", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          message: err.message,
          stack: err.stack,
          source: "errors-panel:manual-test",
          route: window.location.pathname,
          release: (import.meta.env.VITE_APP_VERSION as string | undefined) ?? null,
        }),
      });
      setTesting(res.ok ? "ok" : "err");
      setFilter("new");
      await load();
    } catch {
      setTesting("err");
    } finally {
      setTestingBusy(false);
    }
  };

  const items = data?.items ?? [];

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <header className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Admin</p>
          <h1 className="mt-1 text-2xl font-semibold sm:text-3xl">Błędy klienta</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Błędy JavaScript z przeglądarek użytkowników (produkcja).
            Nowych: <strong className="text-foreground">{data?.newCount ?? 0}</strong>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {(["new", "all", "resolved", "ignored"] as StatusFilter[]).map((s) => (
            <Button
              key={s}
              size="sm"
              variant={filter === s ? "default" : "outline"}
              onClick={() => setFilter(s)}
            >
              {s === "new" ? "Nowe" : s === "all" ? "Wszystkie" : s === "resolved" ? "Rozwiązane" : "Zignorowane"}
            </Button>
          ))}
          <Button size="sm" variant="outline" onClick={load} disabled={loading}>
            {loading ? "Ładowanie…" : "Odśwież"}
          </Button>
          <Button size="sm" variant="secondary" onClick={sendTestError} disabled={testingBusy}>
            {testingBusy ? "Wysyłanie…" : "Wyślij testowy błąd"}
          </Button>
        </div>
      </header>

      {error && (
        <div className="mb-4 rounded-md border border-rose-500/30 bg-rose-500/10 p-3 text-sm text-rose-700 dark:text-rose-300">
          {error}
        </div>
      )}
      {testing === "ok" && (
        <div className="mb-4 rounded-md border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-emerald-700 dark:text-emerald-300">
          Testowy błąd wysłany. Powinien pojawić się na liście (filtr „Nowe").
        </div>
      )}
      {testing === "err" && (
        <div className="mb-4 rounded-md border border-rose-500/30 bg-rose-500/10 p-3 text-sm text-rose-700 dark:text-rose-300">
          Nie udało się wysłać testowego błędu — sprawdź konsolę / Network.
        </div>
      )}

      {items.length === 0 && !loading ? (
        <div className="rounded-lg border bg-card p-8 text-center text-sm text-muted-foreground">
          Brak błędów w tym widoku.
        </div>
      ) : (
        <>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border bg-card px-3 py-2">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                className="h-4 w-4 cursor-pointer accent-foreground"
                checked={items.length > 0 && selected.size === items.length}
                ref={(el) => {
                  if (el) el.indeterminate = selected.size > 0 && selected.size < items.length;
                }}
                onChange={(e) => {
                  if (e.target.checked) setSelected(new Set(items.map((r) => r.id)));
                  else setSelected(new Set());
                }}
              />
              <span className="text-muted-foreground">
                Zaznaczone: <strong className="text-foreground">{selected.size}</strong> / {items.length}
              </span>
            </label>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                size="sm"
                variant="outline"
                disabled={selected.size === 0 || bulkBusy}
                onClick={() => setPendingBulk("resolved")}
              >
                Oznacz jako rozwiązane
              </Button>
              <Button
                size="sm"
                variant="outline"
                disabled={selected.size === 0 || bulkBusy}
                onClick={() => setPendingBulk("ignored")}
              >
                Ignoruj
              </Button>
              <Button
                size="sm"
                variant="outline"
                disabled={selected.size === 0 || bulkBusy}
                onClick={() => setPendingBulk("new")}
              >
                Przywróć jako nowe
              </Button>
            </div>
          </div>
          {bulkMsg && (
            <div className="mb-3 rounded-md border bg-muted/40 px-3 py-2 text-xs text-muted-foreground">
              {bulkMsg}
            </div>
          )}
          <div className="space-y-2">
            {items.map((row) => {
              const isOpen = expanded === row.id;
              const isSelected = selected.has(row.id);
              return (
                <div
                  key={row.id}
                  className={`rounded-lg border bg-card ${isSelected ? "ring-2 ring-foreground/20" : ""}`}
                >
                  <div className="flex items-start gap-2 p-4">
                    <input
                      type="checkbox"
                      className="mt-1 h-4 w-4 cursor-pointer accent-foreground"
                      checked={isSelected}
                      onChange={() => toggleSelected(row.id)}
                      onClick={(e) => e.stopPropagation()}
                      aria-label="Zaznacz wpis"
                    />
                    <button
                      type="button"
                      onClick={() => setExpanded(isOpen ? null : row.id)}
                      className="flex min-w-0 flex-1 items-start justify-between gap-3 text-left"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <StatusBadge status={row.status} />
                          <span className="text-xs text-muted-foreground tabular-nums">
                            ×{row.occurrences}
                          </span>
                          {row.route && (
                            <span className="text-xs text-muted-foreground">{row.route}</span>
                          )}
                        </div>
                        <div className="mt-1 truncate text-sm font-medium">{row.message}</div>
                        <div className="mt-1 text-[11px] text-muted-foreground">
                          Ostatnio: {new Date(row.last_seen_at).toLocaleString("pl-PL")}
                          {row.user_agent && ` · ${row.user_agent.slice(0, 80)}`}
                        </div>
                      </div>
                    </button>
                  </div>

                {isOpen && (
                  <div className="border-t px-4 py-3 text-xs">
                    {row.source && (
                      <div className="mb-2"><span className="text-muted-foreground">Źródło: </span>{row.source}</div>
                    )}
                    {row.stack && (
                      <pre className="max-h-60 overflow-auto rounded bg-muted/50 p-2 font-mono text-[11px] leading-relaxed">
                        {row.stack}
                      </pre>
                    )}
                    <div className="mt-3 flex flex-wrap gap-2">
                      {row.status !== "resolved" && (
                        <Button size="sm" variant="outline" onClick={() => setStatus(row.id, "resolved")}>
                          Oznacz jako rozwiązany
                        </Button>
                      )}
                      {row.status !== "ignored" && (
                        <Button size="sm" variant="outline" onClick={() => setStatus(row.id, "ignored")}>
                          Ignoruj
                        </Button>
                      )}
                      {row.status !== "new" && (
                        <Button size="sm" variant="outline" onClick={() => setStatus(row.id, "new")}>
                          Przywróć jako nowy
                        </Button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
          </div>
        </>
      )}
      <AlertDialog
        open={pendingBulk !== null}
        onOpenChange={(open) => { if (!open && !bulkBusy) setPendingBulk(null); }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Potwierdź akcję zbiorczą</AlertDialogTitle>
            <AlertDialogDescription>
              {pendingBulk
                ? `Zamierzasz wykonać akcję „${BULK_LABEL[pendingBulk]}" na ${selected.size} wpis(ach). Kontynuować?`
                : null}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={bulkBusy}>Anuluj</AlertDialogCancel>
            <AlertDialogAction
              disabled={bulkBusy}
              onClick={async (e) => {
                e.preventDefault();
                const action = pendingBulk;
                if (!action) return;
                await bulkSetStatus(action);
                setPendingBulk(null);
              }}
            >
              {bulkBusy ? "Wykonywanie…" : "Potwierdź"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </main>
  );
}
