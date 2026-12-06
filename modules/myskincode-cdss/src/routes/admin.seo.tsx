import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { toast } from "sonner";
import {
  fetchGscStatusFn,
  type GscStatus,
} from "@/lib/gsc.functions";
import {
  listGscSubscribersFn,
  addGscSubscriberFn,
  removeGscSubscriberFn,
  toggleGscSubscriberFn,
  checkAndNotifyGscFn,
  listGscHistoryFn,
  type GscSubscriber,
  type GscHistoryEntry,
} from "@/lib/gsc-alerts.functions";
import {
  requireAdminFn,
  classifyAdminGuardError,
} from "@/lib/admin-guard.functions";
import { UnauthenticatedView, ForbiddenView } from "@/routes/msc-matrix";

export const Route = createFileRoute("/admin/seo")({
  ssr: false,
  loader: async (): Promise<{ guard: "ok" | "unauthenticated" | "forbidden" | "unknown" }> => {
    try {
      const res = await requireAdminFn();
      if (res.ok) return { guard: "ok" };
      return { guard: res.reason };
    } catch (err) {
      return { guard: classifyAdminGuardError(err) };
    }
  },
  head: () => ({
    meta: [
      { title: "Monitor Google Search Console — Admin" },
      { name: "description", content: "Panel monitoringu statusu weryfikacji, sitemapy, indeksowania i Search Analytics." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminSeoGuarded,
  pendingComponent: () => (
    <div className="mx-auto flex min-h-[50vh] max-w-3xl items-center justify-center px-4 py-16">
      <p className="text-sm text-muted-foreground">Sprawdzanie uprawnień…</p>
    </div>
  ),
});

function AdminSeoGuarded() {
  const { guard } = Route.useLoaderData();
  if (guard === "unauthenticated") return <UnauthenticatedView />;
  if (guard === "forbidden" || guard === "unknown") return <ForbiddenView />;
  return <AdminSeoPanel />;
}

function StatusDot({ ok }: { ok: boolean }) {
  return (
    <span
      aria-hidden
      className={`inline-block h-2.5 w-2.5 rounded-full ${ok ? "bg-emerald-500" : "bg-red-500"}`}
    />
  );
}

function fmt(n: number, digits = 0) {
  return n.toLocaleString("pl-PL", { maximumFractionDigits: digits });
}

function pct(n: number) {
  return `${(n * 100).toFixed(2)}%`;
}

function AdminSeoPanel() {
  const fetchStatus = useServerFn(fetchGscStatusFn);
  const query = useQuery({
    queryKey: ["gsc-status"],
    queryFn: () => fetchStatus(),
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });

  const data = query.data && !("error" in query.data) ? (query.data as GscStatus) : null;
  const errorMsg =
    query.data && "error" in query.data
      ? (query.data.error as string)
      : query.error
        ? query.error instanceof Error
          ? query.error.message
          : String(query.error)
        : null;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <header className="flex flex-wrap items-end justify-between gap-3 border-b border-border/60 pb-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Admin · SEO</p>
          <h1 className="mt-1 font-display text-3xl gold-gradient">Monitor Google Search Console</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Domena: <code className="rounded bg-muted/40 px-1.5 py-0.5">https://myskincode.ai/</code>
          </p>
        </div>
        <button
          onClick={() => query.refetch()}
          disabled={query.isFetching}
          className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-60"
        >
          {query.isFetching ? "Odświeżam…" : "Odśwież"}
        </button>
      </header>

      {data?.fetchedAt && (
        <p className="mt-3 text-xs text-muted-foreground">
          Ostatnia aktualizacja: {new Date(data.fetchedAt).toLocaleString("pl-PL")}
        </p>
      )}

      {errorMsg && (
        <div className="mt-6 rounded-md border border-red-500/40 bg-red-500/10 p-4 text-sm">
          <p className="font-medium">Błąd pobierania danych z GSC</p>
          <p className="mt-1 text-muted-foreground">{errorMsg}</p>
        </div>
      )}

      {query.isLoading && !data && (
        <p className="mt-10 text-sm text-muted-foreground">Pobieram dane z GSC…</p>
      )}

      {data && (
        <>
          {data.problems.length > 0 && (
            <div className="mt-6 rounded-md border border-amber-500/40 bg-amber-500/10 p-4">
              <p className="text-sm font-medium">Wykryto {data.problems.length} problemów</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                {data.problems.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Weryfikacja */}
          <section className="mt-8">
            <h2 className="flex items-center gap-2 text-lg font-semibold">
              <StatusDot ok={data.verification.verified} /> Weryfikacja domeny
            </h2>
            <dl className="mt-3 grid grid-cols-1 gap-2 rounded-md border border-border/60 p-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-muted-foreground">Status</dt>
                <dd>{data.verification.verified ? "Zweryfikowana" : "Niezweryfikowana"}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Permission level</dt>
                <dd>{data.verification.permissionLevel ?? "—"}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-muted-foreground">Właściciele</dt>
                <dd>{data.verification.owners.join(", ") || "—"}</dd>
              </div>
              {data.verification.error && (
                <div className="sm:col-span-2 text-red-400">{data.verification.error}</div>
              )}
            </dl>
          </section>

          {/* Sitemap */}
          <section className="mt-8">
            <h2 className="flex items-center gap-2 text-lg font-semibold">
              <StatusDot ok={data.sitemap.ok && !data.sitemap.error} /> Sitemap
            </h2>
            <dl className="mt-3 grid grid-cols-1 gap-2 rounded-md border border-border/60 p-4 text-sm sm:grid-cols-2">
              <div className="sm:col-span-2">
                <dt className="text-muted-foreground">URL</dt>
                <dd className="break-all">{data.sitemap.path ?? "https://myskincode.ai/sitemap.xml"}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Ostatnio zgłoszona</dt>
                <dd>{data.sitemap.lastSubmitted ? new Date(data.sitemap.lastSubmitted).toLocaleString("pl-PL") : "—"}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Ostatnio pobrana</dt>
                <dd>{data.sitemap.lastDownloaded ? new Date(data.sitemap.lastDownloaded).toLocaleString("pl-PL") : "—"}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Błędy</dt>
                <dd>{data.sitemap.errors ?? "0"}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Ostrzeżenia</dt>
                <dd>{data.sitemap.warnings ?? "0"}</dd>
              </div>
              {data.sitemap.contents && data.sitemap.contents.length > 0 && (
                <div className="sm:col-span-2">
                  <dt className="text-muted-foreground">Zawartość</dt>
                  <dd className="mt-1 space-y-1">
                    {data.sitemap.contents.map((c, i) => (
                      <div key={i} className="flex gap-3 text-xs">
                        <span className="rounded bg-muted/40 px-1.5 py-0.5">{c.type ?? "web"}</span>
                        <span>Zgłoszone: {c.submitted ?? "—"}</span>
                        <span>Zaindeksowane: {c.indexed ?? "—"}</span>
                      </div>
                    ))}
                  </dd>
                </div>
              )}
              {data.sitemap.error && (
                <div className="sm:col-span-2 text-red-400">{data.sitemap.error}</div>
              )}
            </dl>
          </section>

          {/* URL Inspection */}
          <section className="mt-8">
            <h2 className="text-lg font-semibold">Indeksowanie kluczowych URL</h2>
            <div className="mt-3 overflow-x-auto rounded-md border border-border/60">
              <table className="w-full text-left text-sm">
                <thead className="bg-muted/30 text-xs uppercase tracking-wider text-muted-foreground">
                  <tr>
                    <th className="px-3 py-2">URL</th>
                    <th className="px-3 py-2">Verdict</th>
                    <th className="px-3 py-2">Coverage</th>
                    <th className="px-3 py-2">Robots</th>
                    <th className="px-3 py-2">Ostatni crawl</th>
                  </tr>
                </thead>
                <tbody>
                  {data.urls.map((u) => (
                    <tr key={u.url} className="border-t border-border/40">
                      <td className="max-w-[260px] truncate px-3 py-2"><span title={u.url}>{u.url}</span></td>
                      <td className="px-3 py-2">
                        {u.error ? (
                          <span className="text-red-400">błąd</span>
                        ) : (
                          <span className="inline-flex items-center gap-2">
                            <StatusDot ok={u.verdict === "PASS"} /> {u.verdict ?? "—"}
                          </span>
                        )}
                      </td>
                      <td className="px-3 py-2 text-xs">{u.coverageState ?? "—"}</td>
                      <td className="px-3 py-2 text-xs">{u.robotsTxtState ?? "—"}</td>
                      <td className="px-3 py-2 text-xs">
                        {u.lastCrawlTime ? new Date(u.lastCrawlTime).toLocaleDateString("pl-PL") : "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Search Analytics */}
          <section className="mt-8">
            <h2 className="text-lg font-semibold">Search Analytics</h2>
            {data.searchAnalytics.ok ? (
              <>
                <p className="mt-1 text-xs text-muted-foreground">
                  Zakres: {data.searchAnalytics.range.startDate} → {data.searchAnalytics.range.endDate}
                </p>
                <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <Stat label="Kliknięcia" value={fmt(data.searchAnalytics.totals.clicks)} />
                  <Stat label="Wyświetlenia" value={fmt(data.searchAnalytics.totals.impressions)} />
                  <Stat label="CTR" value={pct(data.searchAnalytics.totals.ctr)} />
                  <Stat label="Średnia pozycja" value={fmt(data.searchAnalytics.totals.position, 1)} />
                </div>

                <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <RowsTable title="Top zapytania" rows={data.searchAnalytics.topQueries} label="Zapytanie" />
                  <RowsTable title="Top strony" rows={data.searchAnalytics.topPages} label="URL" />
                </div>
              </>
            ) : (
              <p className="mt-3 text-sm text-red-400">{data.searchAnalytics.error ?? "Brak danych."}</p>
            )}
          </section>

          <SubscribersSection />

          <HistorySection />


          <p className="mt-10 text-xs text-muted-foreground">
            <Link to="/msc-matrix" className="underline-offset-4 hover:underline">← Wróć do panelu admina</Link>
          </p>
        </>
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-border/60 p-3">
      <p className="text-xs uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="mt-1 font-display text-xl">{value}</p>
    </div>
  );
}

function RowsTable({
  title,
  rows,
  label,
}: {
  title: string;
  rows: Array<{ keys: string[]; clicks: number; impressions: number; ctr: number; position: number }>;
  label: string;
}) {
  return (
    <div className="rounded-md border border-border/60">
      <div className="border-b border-border/60 px-3 py-2 text-sm font-medium">{title}</div>
      <table className="w-full text-left text-xs">
        <thead className="text-muted-foreground">
          <tr>
            <th className="px-3 py-2">{label}</th>
            <th className="px-3 py-2 text-right">Klik.</th>
            <th className="px-3 py-2 text-right">Wyśw.</th>
            <th className="px-3 py-2 text-right">CTR</th>
            <th className="px-3 py-2 text-right">Poz.</th>
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 && (
            <tr><td colSpan={5} className="px-3 py-3 text-muted-foreground">Brak danych.</td></tr>
          )}
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-border/40">
              <td className="max-w-[280px] truncate px-3 py-2" title={r.keys[0]}>{r.keys[0]}</td>
              <td className="px-3 py-2 text-right">{fmt(r.clicks)}</td>
              <td className="px-3 py-2 text-right">{fmt(r.impressions)}</td>
              <td className="px-3 py-2 text-right">{pct(r.ctr)}</td>
              <td className="px-3 py-2 text-right">{fmt(r.position, 1)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SubscribersSection() {
  const qc = useQueryClient();
  const listFn = useServerFn(listGscSubscribersFn);
  const addFn = useServerFn(addGscSubscriberFn);
  const removeFn = useServerFn(removeGscSubscriberFn);
  const toggleFn = useServerFn(toggleGscSubscriberFn);
  const notifyFn = useServerFn(checkAndNotifyGscFn);

  const subs = useQuery({
    queryKey: ["gsc-subscribers"],
    queryFn: () => listFn(),
    staleTime: 60_000,
  });

  const [newEmail, setNewEmail] = useState("");

  const addMut = useMutation({
    mutationFn: (email: string) => addFn({ data: { email } }),
    onSuccess: () => {
      setNewEmail("");
      qc.invalidateQueries({ queryKey: ["gsc-subscribers"] });
      toast.success("Dodano subskrybenta");
    },
    onError: (e) => toast.error(e instanceof Error ? e.message : "Nie udało się dodać."),
  });

  const removeMut = useMutation({
    mutationFn: (id: string) => removeFn({ data: { id } }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["gsc-subscribers"] });
      toast.success("Usunięto.");
    },
    onError: (e) => toast.error(e instanceof Error ? e.message : "Nie udało się usunąć."),
  });

  const toggleMut = useMutation({
    mutationFn: (vars: { id: string; active: boolean }) => toggleFn({ data: vars }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["gsc-subscribers"] }),
  });

  const notifyMut = useMutation({
    mutationFn: () => notifyFn(),
    onSuccess: (res) => {
      if (!res.ok && res.error) {
        toast.error(`Błąd: ${res.error}`);
        return;
      }
      if (res.skipped) {
        toast.message(res.skipped);
        return;
      }
      const failedCount = res.failed?.length ?? 0;
      toast.success(
        `Wysłano ${res.notified} powiadomień${failedCount ? `, ${failedCount} nieudanych` : ""}.`,
      );
    },
    onError: (e) => toast.error(e instanceof Error ? e.message : "Błąd uruchomienia."),
  });

  return (
    <section className="mt-10 rounded-md border border-border/60 p-5">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">Powiadomienia e-mail o błędach GSC</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Mail trafia tylko gdy zestaw problemów się zmieni (nowe błędy weryfikacji, sitemap lub indeksowania).
            Szablon: <code className="rounded bg-muted/40 px-1 py-0.5">gsc-alert</code>.
          </p>
        </div>
        <button
          onClick={() => notifyMut.mutate()}
          disabled={notifyMut.isPending}
          className="rounded-md border border-amber-500/60 bg-amber-500/10 px-3 py-2 text-sm font-medium text-amber-200 hover:bg-amber-500/20 disabled:opacity-60"
        >
          {notifyMut.isPending ? "Sprawdzam…" : "Sprawdź i wyślij teraz"}
        </button>
      </header>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!newEmail.trim()) return;
          addMut.mutate(newEmail.trim());
        }}
        className="mt-5 flex flex-col gap-2 sm:flex-row"
      >
        <input
          type="email"
          required
          placeholder="adres@example.com"
          value={newEmail}
          onChange={(e) => setNewEmail(e.target.value)}
          className="flex-1 rounded-md border border-border/60 bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none"
        />
        <button
          type="submit"
          disabled={addMut.isPending}
          className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-60"
        >
          {addMut.isPending ? "Dodaję…" : "Dodaj odbiorcę"}
        </button>
      </form>

      <div className="mt-5">
        {subs.isLoading && <p className="text-sm text-muted-foreground">Ładowanie…</p>}
        {subs.data && subs.data.length === 0 && (
          <p className="text-sm text-muted-foreground">Brak subskrybentów. Dodaj pierwszy adres.</p>
        )}
        {subs.data && subs.data.length > 0 && (
          <ul className="divide-y divide-border/40 overflow-hidden rounded-md border border-border/60">
            {subs.data.map((s: GscSubscriber) => (
              <li key={s.id} className="flex flex-wrap items-center justify-between gap-3 px-3 py-2 text-sm">
                <div className="flex items-center gap-3">
                  <span
                    className={`inline-block h-2 w-2 rounded-full ${s.active ? "bg-emerald-500" : "bg-muted-foreground"}`}
                    aria-hidden
                  />
                  <span className={s.active ? "" : "text-muted-foreground line-through"}>{s.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleMut.mutate({ id: s.id, active: !s.active })}
                    className="rounded border border-border/60 px-2 py-1 text-xs hover:bg-muted/30"
                  >
                    {s.active ? "Wyłącz" : "Włącz"}
                  </button>
                  <button
                    onClick={() => {
                      if (confirm(`Usunąć ${s.email}?`)) removeMut.mutate(s.id);
                    }}
                    className="rounded border border-red-500/40 px-2 py-1 text-xs text-red-300 hover:bg-red-500/10"
                  >
                    Usuń
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <p className="mt-3 text-xs text-muted-foreground">
        Domena nadawcza: <code className="rounded bg-muted/40 px-1">notify.myskincode.pl</code>. Jeśli DNS nie jest jeszcze zweryfikowany, maile pojawią się dopiero po jego propagacji.
      </p>
    </section>
  );
}

function badgeFor(t: GscHistoryEntry["change_type"]) {
  if (t === "resolved")
    return "bg-emerald-500/15 text-emerald-300 border-emerald-500/40";
  if (t === "added") return "bg-red-500/15 text-red-300 border-red-500/40";
  if (t === "mixed") return "bg-amber-500/15 text-amber-300 border-amber-500/40";
  return "bg-muted/30 text-muted-foreground border-border/60";
}

function HistorySection() {
  const listFn = useServerFn(listGscHistoryFn);
  const q = useQuery({
    queryKey: ["gsc-history"],
    queryFn: () => listFn({ data: { limit: 30 } }),
    staleTime: 30_000,
  });

  return (
    <section className="mt-10 rounded-md border border-border/60 p-5">
      <header className="flex items-end justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">Historia zmian statusu GSC</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Każdy wpis to wykryta zmiana zestawu problemów (np. zweryfikowanie domeny lub nowy błąd indeksowania).
          </p>
        </div>
      </header>

      <div className="mt-5 overflow-x-auto rounded-md border border-border/60">
        <table className="w-full text-left text-sm">
          <thead className="bg-muted/30 text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-3 py-2">Czas</th>
              <th className="px-3 py-2">Typ</th>
              <th className="px-3 py-2">Rozwiązane</th>
              <th className="px-3 py-2">Nowe</th>
              <th className="px-3 py-2">Weryfikacja</th>
              <th className="px-3 py-2 text-right">Wysłane maile</th>
            </tr>
          </thead>
          <tbody>
            {q.isLoading && (
              <tr>
                <td colSpan={6} className="px-3 py-3 text-muted-foreground">
                  Ładowanie historii…
                </td>
              </tr>
            )}
            {q.data && q.data.length === 0 && (
              <tr>
                <td colSpan={6} className="px-3 py-3 text-muted-foreground">
                  Brak zarejestrowanych zmian. Pierwszy wpis pojawi się po wykryciu zmiany problemów.
                </td>
              </tr>
            )}
            {q.data?.map((h) => (
              <tr key={h.id} className="border-t border-border/40 align-top">
                <td className="whitespace-nowrap px-3 py-2 text-xs">
                  {new Date(h.occurred_at).toLocaleString("pl-PL")}
                </td>
                <td className="px-3 py-2">
                  <span
                    className={`inline-block rounded-full border px-2 py-0.5 text-[11px] uppercase tracking-wider ${badgeFor(h.change_type)}`}
                  >
                    {h.change_type}
                  </span>
                </td>
                <td className="px-3 py-2 text-xs text-emerald-300">
                  {h.resolved_problems.length === 0 ? (
                    <span className="text-muted-foreground">—</span>
                  ) : (
                    <ul className="space-y-0.5">
                      {h.resolved_problems.map((p, i) => (
                        <li key={i}>✓ {p}</li>
                      ))}
                    </ul>
                  )}
                </td>
                <td className="px-3 py-2 text-xs text-red-300">
                  {h.added_problems.length === 0 ? (
                    <span className="text-muted-foreground">—</span>
                  ) : (
                    <ul className="space-y-0.5">
                      {h.added_problems.map((p, i) => (
                        <li key={i}>• {p}</li>
                      ))}
                    </ul>
                  )}
                </td>
                <td className="px-3 py-2 text-xs">
                  {h.verified === true
                    ? "Zweryfikowana"
                    : h.verified === false
                      ? "Niezweryfikowana"
                      : "—"}
                </td>
                <td className="px-3 py-2 text-right text-xs">{h.notified_count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

