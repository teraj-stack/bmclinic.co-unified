import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, useCallback, Fragment } from "react";
import {
  requireAdminFn,
  classifyAdminGuardError,
} from "@/lib/admin-guard.functions";
import { ForbiddenView, UnauthenticatedView } from "@/routes/msc-matrix";
import { getEmailStatusFn, type EmailStatusPayload } from "@/lib/email-status.functions";
import { getEmailDlqFn, retryEmailDlqFn, type EmailDlqPayload, type EmailDlqItem } from "@/lib/email-dlq.functions";
import { Button } from "@/components/ui/button";

type Guard = "ok" | "unauthenticated" | "forbidden" | "unknown";

export const Route = createFileRoute("/_authenticated/email-status")({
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
  component: EmailStatusGuarded,
  pendingComponent: () => (
    <main className="mx-auto flex min-h-[50vh] max-w-3xl items-center justify-center px-4 py-16">
      <p className="text-sm text-muted-foreground">Sprawdzanie uprawnień…</p>
    </main>
  ),
  errorComponent: () => (
    <main className="mx-auto max-w-2xl px-4 py-20 text-center">
      <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Błąd</p>
      <h1 className="mt-3 text-2xl font-semibold sm:text-3xl">
        Nie udało się załadować panelu statusu emaili
      </h1>
      <p className="mt-3 text-sm text-muted-foreground">
        Spróbuj odświeżyć stronę. Jeśli problem się powtarza, wyloguj się i zaloguj ponownie.
      </p>
    </main>
  ),
  head: () => ({
    meta: [
      { title: "Status wysyłki emaili — MySkinCode" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
});

function EmailStatusGuarded() {
  const { guard } = Route.useLoaderData();
  if (guard === "unauthenticated") return <UnauthenticatedView />;
  if (guard !== "ok") return <ForbiddenView />;
  return <EmailStatusPanel />;
}

const STATUS_LABEL: Record<string, string> = {
  pending: "Oczekuje",
  sent: "Wysłany",
  failed: "Błąd",
  dlq: "DLQ",
  suppressed: "Zablokowany",
  bounced: "Odbity",
  complained: "Skarga",
};

function StatusBadge({ status }: { status: string }) {
  const cls =
    status === "sent"
      ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
      : status === "pending"
      ? "bg-amber-500/15 text-amber-700 dark:text-amber-300"
      : status === "failed" || status === "dlq" || status === "bounced"
      ? "bg-rose-500/15 text-rose-700 dark:text-rose-300"
      : status === "suppressed" || status === "complained"
      ? "bg-yellow-500/15 text-yellow-700 dark:text-yellow-300"
      : "bg-muted text-muted-foreground";
  return (
    <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide ${cls}`}>
      {STATUS_LABEL[status] ?? status}
    </span>
  );
}

function StatCard({ label, value, tone }: { label: string; value: number; tone?: "ok" | "warn" | "bad" | "info" }) {
  const toneCls =
    tone === "ok"
      ? "text-emerald-600 dark:text-emerald-400"
      : tone === "warn"
      ? "text-amber-600 dark:text-amber-400"
      : tone === "bad"
      ? "text-rose-600 dark:text-rose-400"
      : "text-foreground";
  return (
    <div className="rounded-lg border bg-card p-4">
      <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{label}</div>
      <div className={`mt-1 text-2xl font-semibold tabular-nums ${toneCls}`}>{value}</div>
    </div>
  );
}

function EmailStatusPanel() {
  const [hours, setHours] = useState(24);
  const [data, setData] = useState<EmailStatusPayload | null>(null);
  const [dlq, setDlq] = useState<EmailDlqPayload | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [autoRefresh, setAutoRefresh] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [statusPayload, dlqPayload] = await Promise.all([
        getEmailStatusFn({ data: { hours, limit: 50 } }),
        getEmailDlqFn({ data: { limit: 100 } }),
      ]);
      setData(statusPayload);
      setDlq(dlqPayload);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Nie udało się pobrać danych");
    } finally {
      setLoading(false);
    }
  }, [hours]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    if (!autoRefresh) return;
    const id = setInterval(load, 15_000);
    return () => clearInterval(id);
  }, [autoRefresh, load]);

  const stats = data?.stats;
  const queues = data?.queues ?? [];
  const queueTotal = queues
    .filter((q) => !q.queue_name.endsWith("_dlq"))
    .reduce((sum, q) => sum + Number(q.queue_length ?? 0), 0);
  const dlqTotal = queues
    .filter((q) => q.queue_name.endsWith("_dlq"))
    .reduce((sum, q) => sum + Number(q.queue_length ?? 0), 0);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <header className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Admin</p>
          <h1 className="mt-1 text-2xl font-semibold sm:text-3xl">Status wysyłki emaili</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Domena nadawcy: <span className="font-medium text-foreground">notify.myskincode.pl</span>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <label className="flex items-center gap-2 text-xs text-muted-foreground">
            Zakres:
            <select
              value={hours}
              onChange={(e) => setHours(Number(e.target.value))}
              className="h-9 rounded-md border bg-background px-2 text-sm"
            >
              <option value={1}>1 godz.</option>
              <option value={6}>6 godz.</option>
              <option value={24}>24 godz.</option>
              <option value={24 * 7}>7 dni</option>
              <option value={24 * 30}>30 dni</option>
            </select>
          </label>
          <label className="flex items-center gap-2 text-xs text-muted-foreground">
            <input
              type="checkbox"
              checked={autoRefresh}
              onChange={(e) => setAutoRefresh(e.target.checked)}
            />
            Auto-odświeżanie (15 s)
          </label>
          <Button size="sm" variant="outline" onClick={load} disabled={loading}>
            {loading ? "Ładuję…" : "Odśwież"}
          </Button>
        </div>
      </header>

      {error && (
        <div role="alert" className="mb-4 rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">
          {error}
        </div>
      )}

      <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <StatCard label="W kolejce" value={queueTotal} tone={queueTotal > 0 ? "warn" : "info"} />
        <StatCard label="DLQ" value={dlqTotal} tone={dlqTotal > 0 ? "bad" : "info"} />
        <StatCard label="Wysłane" value={stats?.sent ?? 0} tone="ok" />
        <StatCard label="Oczekujące" value={stats?.pending ?? 0} tone="warn" />
        <StatCard label="Błędy" value={stats?.failed ?? 0} tone={(stats?.failed ?? 0) > 0 ? "bad" : "info"} />
        <StatCard label="Zablokowane" value={(stats?.suppressed ?? 0) + (stats?.bounced ?? 0) + (stats?.complained ?? 0)} tone="warn" />
      </section>

      <section className="mt-8 grid gap-4 lg:grid-cols-2">
        <div className="rounded-lg border bg-card">
          <div className="border-b px-4 py-3">
            <h2 className="text-sm font-semibold">Kolejki pgmq</h2>
            <p className="text-xs text-muted-foreground">Bieżąca długość kolejek i sumy historyczne.</p>
          </div>
          <table className="w-full text-sm">
            <thead className="text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-2 text-left font-medium">Kolejka</th>
                <th className="px-4 py-2 text-right font-medium">Oczekuje</th>
                <th className="px-4 py-2 text-right font-medium">Łącznie</th>
              </tr>
            </thead>
            <tbody>
              {queues.map((q) => (
                <tr key={q.queue_name} className="border-t">
                  <td className="px-4 py-2 font-mono text-xs">{q.queue_name}</td>
                  <td className="px-4 py-2 text-right tabular-nums">{q.queue_length}</td>
                  <td className="px-4 py-2 text-right tabular-nums text-muted-foreground">{q.total_messages}</td>
                </tr>
              ))}
              {queues.length === 0 && (
                <tr><td colSpan={3} className="px-4 py-6 text-center text-xs text-muted-foreground">Brak danych</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="rounded-lg border bg-card">
          <div className="border-b px-4 py-3">
            <h2 className="text-sm font-semibold">Cron procesujący kolejkę</h2>
            {data?.cron_job ? (
              <p className="text-xs text-muted-foreground">
                <span className="font-mono">{data.cron_job.jobname}</span> · co{" "}
                <span className="font-mono">{data.cron_job.schedule}</span>
                {" · "}
                {data.cron_job.active ? (
                  <span className="text-emerald-600 dark:text-emerald-400">aktywny</span>
                ) : (
                  <span className="text-rose-600 dark:text-rose-400">nieaktywny</span>
                )}
              </p>
            ) : (
              <p className="text-xs text-muted-foreground">Brak zarejestrowanego cron-a.</p>
            )}
          </div>
          <ul className="max-h-72 overflow-y-auto divide-y text-xs">
            {(data?.cron_runs ?? []).map((r, i) => (
              <li key={`${r.start_time}-${i}`} className="flex items-center justify-between gap-3 px-4 py-2">
                <span className="tabular-nums text-muted-foreground">
                  {new Date(r.start_time).toLocaleString("pl-PL")}
                </span>
                <span className="flex-1 truncate text-muted-foreground/80">{r.return_message ?? "—"}</span>
                <span
                  className={
                    r.status === "succeeded"
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-rose-600 dark:text-rose-400"
                  }
                >
                  {r.status}
                </span>
              </li>
            ))}
            {(!data?.cron_runs || data.cron_runs.length === 0) && (
              <li className="px-4 py-6 text-center text-muted-foreground">Brak uruchomień w historii.</li>
            )}
          </ul>
        </div>
      </section>

      <DlqSection items={dlq?.items ?? []} onChanged={load} />

      <section className="mt-8 rounded-lg border bg-card">
        <div className="border-b px-4 py-3">
          <h2 className="text-sm font-semibold">Ostatnie wpisy w logu wysyłek</h2>
          <p className="text-xs text-muted-foreground">
            Deduplikacja po identyfikatorze wiadomości — pokazywany jest najnowszy status każdego maila
            w wybranym oknie czasu.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-2 text-left font-medium">Czas</th>
                <th className="px-4 py-2 text-left font-medium">Szablon</th>
                <th className="px-4 py-2 text-left font-medium">Odbiorca</th>
                <th className="px-4 py-2 text-left font-medium">Status</th>
                <th className="px-4 py-2 text-left font-medium">Błąd</th>
              </tr>
            </thead>
            <tbody>
              {(data?.recent ?? []).map((row) => (
                <tr key={row.message_id} className="border-t">
                  <td className="px-4 py-2 tabular-nums text-muted-foreground">
                    {new Date(row.created_at).toLocaleString("pl-PL")}
                  </td>
                  <td className="px-4 py-2 font-mono text-xs">{row.template_name ?? "—"}</td>
                  <td className="px-4 py-2">{row.recipient_email ?? "—"}</td>
                  <td className="px-4 py-2"><StatusBadge status={row.status} /></td>
                  <td className="px-4 py-2 text-xs text-rose-600 dark:text-rose-400">
                    {row.error_message ?? ""}
                  </td>
                </tr>
              ))}
              {(!data?.recent || data.recent.length === 0) && (
                <tr><td colSpan={5} className="px-4 py-8 text-center text-xs text-muted-foreground">
                  Brak wpisów w wybranym oknie czasu.
                </td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {data?.generated_at && (
        <p className="mt-4 text-right text-[10px] text-muted-foreground">
          Wygenerowano: {new Date(data.generated_at).toLocaleString("pl-PL")}
        </p>
      )}
    </main>
  );
}

function DlqSection({ items, onChanged }: { items: EmailDlqItem[]; onChanged: () => void }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [notice, setNotice] = useState<{ kind: "ok" | "err"; text: string } | null>(null);

  const handleRetry = async (it: EmailDlqItem) => {
    const key = `${it.queue_name}-${it.msg_id}`;
    if (busyKey) return;
    setBusyKey(key);
    setNotice(null);
    try {
      const res = await retryEmailDlqFn({
        data: { queue_name: it.queue_name, msg_id: it.msg_id },
      });
      setNotice({
        kind: "ok",
        text: `Wiadomość przeniesiona do "${res.source_queue}" (msg_id ${res.new_msg_id}).`,
      });
      onChanged();
    } catch (err) {
      setNotice({
        kind: "err",
        text: err instanceof Error ? err.message : "Nie udało się ponowić wysyłki",
      });
    } finally {
      setBusyKey(null);
    }
  };
  return (
    <section className="mt-8 rounded-lg border bg-card">
      <div className="border-b px-4 py-3 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 className="text-sm font-semibold">Dead-letter queue (DLQ)</h2>
          <p className="text-xs text-muted-foreground">
            Wiadomości, których nie udało się dostarczyć po wszystkich próbach. Powód błędu pochodzi
            z ostatniego wpisu w logu wysyłek dla danego identyfikatora.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => exportDlqBundle(items)}
            disabled={items.length === 0}
            className="rounded-md border border-border bg-background px-2 py-1 text-xs font-medium text-foreground hover:bg-muted disabled:opacity-50"
            title="Pobierz wszystkie rekordy DLQ jako jeden plik JSON"
          >
            Eksportuj całą DLQ
          </button>
          <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
            items.length > 0
              ? "bg-rose-500/15 text-rose-700 dark:text-rose-300"
              : "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
          }`}>
            {items.length} {items.length === 1 ? "wiadomość" : "wiadomości"}
          </span>
        </div>
      </div>
      {notice && (
        <div
          role="status"
          className={`border-b px-4 py-2 text-xs ${
            notice.kind === "ok"
              ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
              : "bg-rose-500/10 text-rose-700 dark:text-rose-300"
          }`}
        >
          {notice.text}
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-4 py-2 text-left font-medium">Kolejka</th>
              <th className="px-4 py-2 text-left font-medium">Czas</th>
              <th className="px-4 py-2 text-left font-medium">Szablon</th>
              <th className="px-4 py-2 text-left font-medium">Odbiorca</th>
              <th className="px-4 py-2 text-right font-medium">Próby</th>
              <th className="px-4 py-2 text-left font-medium">Powód</th>
              <th className="px-4 py-2 text-right font-medium"></th>
            </tr>
          </thead>
          <tbody>
            {items.map((it) => {
              const key = `${it.queue_name}-${it.msg_id}`;
              const isOpen = expanded === key;
              return (
                <Fragment key={key}>
                  <tr className="border-t align-top">
                    <td className="px-4 py-2 font-mono text-[11px]">{it.queue_name}</td>
                    <td className="px-4 py-2 tabular-nums text-xs text-muted-foreground">
                      {new Date(it.enqueued_at).toLocaleString("pl-PL")}
                    </td>
                    <td className="px-4 py-2 font-mono text-xs">{it.template_name ?? "—"}</td>
                    <td className="px-4 py-2 text-xs">{it.recipient_email ?? "—"}</td>
                    <td className="px-4 py-2 text-right tabular-nums">{it.read_ct}</td>
                    <td className="px-4 py-2 text-xs max-w-md">
                      <div className="line-clamp-2 text-rose-600 dark:text-rose-400">{it.last_error ?? "Brak wpisu w logu — przekroczony TTL lub powtarzający się błąd transportowy."}</div>
                      {it.correlation_id && (
                        <div className="mt-1 flex items-center gap-1 text-[10px] text-muted-foreground">
                          <span className="uppercase tracking-wider">corr:</span>
                          <code className="font-mono break-all">{it.correlation_id}</code>
                          <CopyButton value={it.correlation_id} label="Kopiuj identyfikator korelacji" />
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-2 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => handleRetry(it)}
                          disabled={busyKey === key}
                          className="rounded-md border border-primary/40 bg-primary/10 px-2 py-1 text-xs font-medium text-primary hover:bg-primary/20 disabled:opacity-50"
                        >
                          {busyKey === key ? "Ponawiam…" : "Ponów"}
                        </button>
                        <button
                          type="button"
                          onClick={() => exportDlqItem(it)}
                          className="rounded-md border border-border bg-background px-2 py-1 text-xs font-medium text-foreground hover:bg-muted"
                          title="Pobierz pełny pakiet błędu jako JSON"
                        >
                          Eksportuj
                        </button>
                        <button
                          type="button"
                          onClick={() => setExpanded(isOpen ? null : key)}
                          className="text-xs text-muted-foreground underline-offset-2 hover:underline"
                        >
                          {isOpen ? "Ukryj" : "Szczegóły"}
                        </button>
                      </div>
                    </td>
                  </tr>
                  {isOpen && (
                    <tr className="border-t bg-muted/30">
                      <td colSpan={7} className="px-4 py-3 text-xs">
                        <dl className="grid gap-1 sm:grid-cols-2">
                          <div><dt className="text-muted-foreground inline">msg_id:</dt> <dd className="font-mono inline">{it.msg_id}</dd></div>
                          <div>
                            <dt className="text-muted-foreground inline">message_id:</dt>{" "}
                            <dd className="font-mono inline break-all">{it.message_id ?? "—"}</dd>
                            {it.message_id && <CopyButton value={it.message_id} label="Kopiuj message_id" />}
                          </div>
                          <div>
                            <dt className="text-muted-foreground inline">correlation_id:</dt>{" "}
                            <dd className="font-mono inline break-all">{it.correlation_id ?? "—"}</dd>
                            {it.correlation_id && <CopyButton value={it.correlation_id} label="Kopiuj correlation_id" />}
                          </div>
                          <div><dt className="text-muted-foreground inline">temat:</dt> <dd className="inline">{it.subject ?? "—"}</dd></div>
                          <div className="sm:col-span-2"><dt className="text-muted-foreground inline">ostatni status:</dt> <dd className="inline">{it.last_status ?? "—"} {it.last_status_at ? `(${new Date(it.last_status_at).toLocaleString("pl-PL")})` : ""}</dd></div>
                        </dl>

                        <ErrorDetails error={it.last_error} metadata={it.last_metadata} />

                        <details className="mt-3 rounded border bg-background/60">
                          <summary className="cursor-pointer select-none px-2 py-1 text-[11px] font-medium text-muted-foreground">Metadane logu</summary>
                          <pre className="max-h-60 overflow-auto px-2 py-2 font-mono text-[11px] text-muted-foreground">{it.last_metadata ? JSON.stringify(it.last_metadata, null, 2) : "—"}</pre>
                        </details>

                        <details className="mt-2 rounded border bg-background/60">
                          <summary className="cursor-pointer select-none px-2 py-1 text-[11px] font-medium text-muted-foreground">Payload wiadomości</summary>
                          <pre className="max-h-72 overflow-auto px-2 py-2 font-mono text-[11px] text-muted-foreground">{it.payload ? JSON.stringify(it.payload, null, 2) : (it.payload_preview ?? "—")}</pre>
                        </details>
                      </td>
                    </tr>
                  )}
                </Fragment>
              );
            })}
            {items.length === 0 && (
              <tr><td colSpan={7} className="px-4 py-8 text-center text-xs text-muted-foreground">
                Brak wiadomości w DLQ — wszystkie maile zostały dostarczone lub są w trakcie ponawiania.
              </td></tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function buildDlqExportEntry(it: EmailDlqItem) {
  const meta = (it.last_metadata && typeof it.last_metadata === "object"
    ? (it.last_metadata as Record<string, unknown>)
    : {}) as Record<string, unknown>;
  const responseLike =
    (meta.response as Record<string, unknown> | undefined) ??
    (meta.provider_response as Record<string, unknown> | undefined) ??
    null;
  const errorJson = parseMaybeJson(it.last_error);
  const firstNewline = it.last_error ? it.last_error.indexOf("\n") : -1;
  const stack = it.last_error && firstNewline > -1 ? it.last_error.slice(firstNewline + 1) : null;
  return {
    queue_name: it.queue_name,
    msg_id: it.msg_id,
    read_ct: it.read_ct,
    enqueued_at: it.enqueued_at,
    message_id: it.message_id,
    correlation_id: it.correlation_id,
    template_name: it.template_name,
    recipient_email: it.recipient_email,
    subject: it.subject,
    last_status: it.last_status,
    last_status_at: it.last_status_at,
    error: { message: it.last_error, stack, parsed: errorJson },
    metadata: {
      raw: it.last_metadata,
      response: responseLike,
      status: meta.status ?? meta.status_code ?? responseLike?.status ?? null,
      status_text: meta.status_text ?? responseLike?.statusText ?? null,
      body: meta.body ?? meta.response_body ?? responseLike?.body ?? null,
    },
    payload: it.payload,
  };
}

function triggerJsonDownload(filename: string, data: unknown) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function exportDlqItem(it: EmailDlqItem) {
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const safeId = (it.message_id ?? String(it.msg_id)).replace(/[^a-zA-Z0-9_-]+/g, "_").slice(0, 80);
  triggerJsonDownload(`dlq-${it.queue_name}-${safeId}-${stamp}.json`, {
    exported_at: new Date().toISOString(),
    ...buildDlqExportEntry(it),
  });
}

function exportDlqBundle(items: EmailDlqItem[]) {
  if (items.length === 0) return;
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  triggerJsonDownload(`dlq-bundle-${stamp}.json`, {
    exported_at: new Date().toISOString(),
    count: items.length,
    items: items.map(buildDlqExportEntry),
  });
}

function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={async (e) => {
        e.preventDefault();
        e.stopPropagation();
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        } catch {
          /* noop */
        }
      }}
      className="ml-1 inline-flex items-center rounded border border-border/60 bg-background px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground hover:bg-muted"
    >
      {copied ? "Skopiowano" : "Kopiuj"}
    </button>
  );
}

function parseMaybeJson(text: string | null): unknown {
  if (!text) return null;
  const trimmed = text.trim();
  if (!trimmed.startsWith("{") && !trimmed.startsWith("[")) return null;
  try {
    return JSON.parse(trimmed);
  } catch {
    return null;
  }
}

function ErrorDetails({
  error,
  metadata,
}: {
  error: string | null;
  metadata: unknown;
}) {
  if (!error && !metadata) return null;

  // Spróbuj rozbić error na linię nagłówkową + stack trace (po pierwszym \n).
  const firstNewline = error ? error.indexOf("\n") : -1;
  const headline = error && firstNewline > -1 ? error.slice(0, firstNewline) : error;
  const stack = error && firstNewline > -1 ? error.slice(firstNewline + 1) : null;

  const errorJson = parseMaybeJson(error);

  // Wyciągnij typowe pola odpowiedzi providera z metadata.
  const meta = (metadata && typeof metadata === "object" ? metadata : {}) as Record<string, unknown>;
  const responseLike =
    (meta.response as Record<string, unknown> | undefined) ??
    (meta.provider_response as Record<string, unknown> | undefined) ??
    null;
  const status = (meta.status ?? meta.status_code ?? responseLike?.status) as
    | number
    | string
    | undefined;
  const statusText = (meta.status_text ?? responseLike?.statusText) as string | undefined;
  const body =
    (meta.body as unknown) ??
    (meta.response_body as unknown) ??
    (responseLike?.body as unknown) ??
    null;

  return (
    <div className="mt-3 space-y-2 rounded border border-rose-500/20 bg-rose-500/5 p-2">
      {headline && (
        <div className="text-xs font-medium text-rose-700 dark:text-rose-300">
          <span className="mr-1 text-[10px] uppercase tracking-wider text-rose-600/70">Błąd:</span>
          <span className="break-words">{headline}</span>
          <CopyButton value={error ?? ""} label="Kopiuj pełny błąd" />
        </div>
      )}
      {(status !== undefined || statusText) && (
        <div className="text-[11px] text-muted-foreground">
          <span className="uppercase tracking-wider">Odpowiedź:</span>{" "}
          <code className="font-mono">{String(status ?? "")} {statusText ?? ""}</code>
        </div>
      )}
      {body !== null && body !== undefined && (
        <details open className="rounded bg-background/70">
          <summary className="cursor-pointer select-none px-2 py-1 text-[11px] font-medium text-muted-foreground">
            Treść odpowiedzi providera
          </summary>
          <pre className="max-h-48 overflow-auto px-2 py-2 font-mono text-[11px] text-muted-foreground">
            {typeof body === "string" ? body : JSON.stringify(body, null, 2)}
          </pre>
        </details>
      )}
      {errorJson !== null && (
        <details className="rounded bg-background/70">
          <summary className="cursor-pointer select-none px-2 py-1 text-[11px] font-medium text-muted-foreground">
            Błąd jako JSON
          </summary>
          <pre className="max-h-48 overflow-auto px-2 py-2 font-mono text-[11px] text-muted-foreground">
            {JSON.stringify(errorJson, null, 2)}
          </pre>
        </details>
      )}
      {stack && (
        <details className="rounded bg-background/70">
          <summary className="cursor-pointer select-none px-2 py-1 text-[11px] font-medium text-muted-foreground">
            Stack trace
          </summary>
          <pre className="max-h-60 overflow-auto px-2 py-2 font-mono text-[11px] text-muted-foreground whitespace-pre-wrap">
            {stack}
          </pre>
        </details>
      )}
    </div>
  );
}
