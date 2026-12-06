import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, useMemo } from "react";
import {
  requireAdminFn,
  classifyAdminGuardError,
} from "@/lib/admin-guard.functions";
import { ForbiddenView, UnauthenticatedView } from "@/routes/msc-matrix";
import { getSeoDashboardFn, type SeoDashboardPayload, type SeoKeywordTrend } from "@/lib/seo-dashboard.functions";
import { Button } from "@/components/ui/button";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

type Guard = "ok" | "unauthenticated" | "forbidden" | "unknown";

export const Route = createFileRoute("/_authenticated/seo-dashboard")({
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
  component: SeoDashboardGuarded,
  pendingComponent: () => (
    <main className="mx-auto flex min-h-[50vh] max-w-3xl items-center justify-center px-4 py-16">
      <p className="text-sm text-muted-foreground">Sprawdzanie uprawnień…</p>
    </main>
  ),
  errorComponent: () => (
    <main className="mx-auto max-w-2xl px-4 py-20 text-center">
      <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Błąd</p>
      <h1 className="mt-3 text-2xl font-semibold sm:text-3xl">
        Nie udało się załadować dashboardu SEO
      </h1>
      <p className="mt-3 text-sm text-muted-foreground">
        Spróbuj odświeżyć stronę. Jeśli problem się powtarza, wyloguj się i zaloguj ponownie.
      </p>
    </main>
  ),
  head: () => ({
    meta: [
      { title: "Dashboard SEO — Klinika Promedian (Bielany)" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
});

function SeoDashboardGuarded() {
  const { guard } = Route.useLoaderData();
  if (guard === "unauthenticated") return <UnauthenticatedView />;
  if (guard !== "ok") return <ForbiddenView />;
  return <SeoDashboardPanel />;
}

function fmtDelta(v: number | null, opts: { digits?: number; suffix?: string } = {}) {
  if (v === null || v === undefined || Number.isNaN(v)) return <span className="text-muted-foreground">—</span>;
  const digits = opts.digits ?? 0;
  const suffix = opts.suffix ?? "";
  if (v === 0) return <span className="text-muted-foreground">= 0{suffix}</span>;
  const sign = v > 0 ? "▲" : "▼";
  const cls = v > 0 ? "text-emerald-600" : "text-red-600";
  return (
    <span className={cls}>
      {sign} {Math.abs(v).toFixed(digits)}{suffix}
    </span>
  );
}

function fmtNum(v: number | null, digits = 0, suffix = "") {
  if (v === null || v === undefined) return <span className="text-muted-foreground">—</span>;
  return <>{v.toFixed(digits)}{suffix}</>;
}

function SeoDashboardPanel() {
  const [payload, setPayload] = useState<SeoDashboardPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [days, setDays] = useState(30);
  const [selected, setSelected] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await getSeoDashboardFn({ data: { days } });
      setPayload(res);
      if (!selected && res.keywords[0]) setSelected(res.keywords[0].keyword);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Nie udało się pobrać danych");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [days]);

  const chartData = useMemo(() => {
    if (!payload || !selected) return [];
    const kw = payload.keywords.find((k) => k.keyword === selected);
    return kw?.history ?? [];
  }, [payload, selected]);

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">SEO / Klinika Promedian</p>
          <h1 className="mt-1 text-3xl font-semibold sm:text-4xl">Dashboard trendów fraz</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Bielany, Wójcickiego 4 · źródło: Semrush (baza <code>pl</code>) · porównanie dzień do dnia
          </p>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-sm text-muted-foreground">Zakres:</label>
          <select
            value={days}
            onChange={(e) => setDays(Number(e.target.value))}
            className="rounded-md border bg-background px-2 py-1 text-sm"
          >
            <option value={7}>7 dni</option>
            <option value={14}>14 dni</option>
            <option value={30}>30 dni</option>
            <option value={90}>90 dni</option>
          </select>
          <Button size="sm" variant="outline" onClick={() => void load()} disabled={loading}>
            {loading ? "Ładowanie…" : "Odśwież"}
          </Button>
        </div>
      </header>

      {error && (
        <div className="mb-6 rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-800">{error}</div>
      )}

      {payload && (
        <>
          <section className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <StatCard label="Zapisane frazy" value={String(payload.total_keywords)} />
            <StatCard label="Ostatni snapshot" value={payload.latest_date ?? "—"} />
            <StatCard label="Poprzedni snapshot" value={payload.previous_date ?? "—"} />
            <StatCard label="Dni w zakresie" value={String(payload.distinct_dates.length)} />
          </section>

          {payload.total_keywords === 0 ? (
            <div className="rounded-md border border-dashed p-8 text-center text-sm text-muted-foreground">
              Brak snapshotów w tym zakresie. Pierwszy raport zostanie zapisany po najbliższym uruchomieniu crona
              <code className="mx-1">seo-daily-report-promedian</code> (codziennie 06:00 UTC).
            </div>
          ) : (
            <>
              <section className="mb-8 overflow-hidden rounded-lg border">
                <div className="max-h-[520px] overflow-auto">
                  <table className="w-full text-sm">
                    <thead className="sticky top-0 bg-muted/60 text-xs uppercase tracking-wide">
                      <tr>
                        <th className="px-3 py-2 text-left">Fraza</th>
                        <th className="px-3 py-2 text-right">Wolumen</th>
                        <th className="px-3 py-2 text-right">Δ Wolumen</th>
                        <th className="px-3 py-2 text-right">CPC ($)</th>
                        <th className="px-3 py-2 text-right">Δ CPC</th>
                        <th className="px-3 py-2 text-right">KDI</th>
                        <th className="px-3 py-2 text-right">Δ KDI</th>
                      </tr>
                    </thead>
                    <tbody>
                      {payload.keywords.map((k) => (
                        <tr
                          key={k.keyword}
                          onClick={() => setSelected(k.keyword)}
                          className={`cursor-pointer border-t hover:bg-muted/40 ${
                            selected === k.keyword ? "bg-muted/50" : ""
                          }`}
                        >
                          <td className="px-3 py-2 font-medium">{k.keyword}</td>
                          <td className="px-3 py-2 text-right">{fmtNum(k.volume)}</td>
                          <td className="px-3 py-2 text-right">{fmtDelta(k.volume_delta)}</td>
                          <td className="px-3 py-2 text-right">{fmtNum(k.cpc, 2)}</td>
                          <td className="px-3 py-2 text-right">{fmtDelta(k.cpc_delta, { digits: 2 })}</td>
                          <td className="px-3 py-2 text-right">{fmtNum(k.difficulty, 0)}</td>
                          <td className="px-3 py-2 text-right">{fmtDelta(k.difficulty_delta)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {selected && (
                <section className="rounded-lg border p-4">
                  <h2 className="mb-4 text-lg font-semibold">
                    Trend — <span className="text-primary">{selected}</span>
                  </h2>
                  {chartData.length < 2 ? (
                    <p className="text-sm text-muted-foreground">
                      Potrzeba co najmniej 2 snapshotów, żeby narysować trend. Wróć jutro po następnym cronie.
                    </p>
                  ) : (
                    <KeywordChart data={chartData} />
                  )}
                </section>
              )}
            </>
          )}
        </>
      )}
    </main>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border bg-card p-4">
      <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="mt-1 text-2xl font-semibold tabular-nums">{value}</p>
    </div>
  );
}

function KeywordChart({ data }: { data: SeoKeywordTrend["history"] }) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <ChartBlock title="Wolumen (searches/mo)">
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
            <XAxis dataKey="date" fontSize={11} />
            <YAxis fontSize={11} />
            <Tooltip />
            <Line type="monotone" dataKey="volume" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </ChartBlock>
      <ChartBlock title="CPC ($)">
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
            <XAxis dataKey="date" fontSize={11} />
            <YAxis fontSize={11} />
            <Tooltip />
            <Line type="monotone" dataKey="cpc" stroke="#10b981" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </ChartBlock>
      <ChartBlock title="KDI (difficulty)">
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
            <XAxis dataKey="date" fontSize={11} />
            <YAxis fontSize={11} domain={[0, 100]} />
            <Tooltip />
            <Line type="monotone" dataKey="difficulty" stroke="#f59e0b" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </ChartBlock>
    </div>
  );
}

function ChartBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-2 text-xs uppercase tracking-wide text-muted-foreground">{title}</p>
      {children}
    </div>
  );
}
