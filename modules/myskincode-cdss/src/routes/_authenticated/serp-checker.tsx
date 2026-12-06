// SERP checker — wpisz urządzenie i wskazanie, otrzymujesz TOP stron
// z Semrush (baza .pl domyślnie): domena, URL, przybliżona pozycja.

import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  requireAdminFn,
  classifyAdminGuardError,
} from "@/lib/admin-guard.functions";
import { ForbiddenView, UnauthenticatedView } from "@/routes/msc-matrix";
import { runSerpCheckFn, type SerpCheckResult } from "@/lib/serp-checker.functions";
import { Button } from "@/components/ui/button";
import { DEVICES } from "@/lib/msc-devices";

type Guard = "ok" | "unauthenticated" | "forbidden" | "unknown";

const DEVICE_SUGGESTIONS: string[] = [
  "laser pikosekundowy",
  "laser aleksandrytowy",
  "laser Nd:YAG",
  "laser CO2",
  "laser tulowy",
  "IPL",
  "radiofrekwencja mikroigłowa",
  "HIFU",
  "plazma",
  "LED PBM",
];

const INDICATION_SUGGESTIONS: string[] = [
  "usuwanie tatuażu",
  "melasma",
  "blizny potrądzikowe",
  "rozstępy",
  "depilacja laserowa",
  "naczynka",
  "fotoodmładzanie",
  "trądzik",
  "rumień",
  "zmarszczki",
];

const DATABASES: { code: string; label: string }[] = [
  { code: "pl", label: "Polska (pl)" },
  { code: "us", label: "USA (us)" },
  { code: "uk", label: "Wielka Brytania (uk)" },
  { code: "de", label: "Niemcy (de)" },
  { code: "fr", label: "Francja (fr)" },
  { code: "es", label: "Hiszpania (es)" },
  { code: "it", label: "Włochy (it)" },
];

export const Route = createFileRoute("/_authenticated/serp-checker")({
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
  component: SerpCheckerGuarded,
  pendingComponent: () => (
    <main className="mx-auto flex min-h-[50vh] max-w-3xl items-center justify-center px-4 py-16">
      <p className="text-sm text-muted-foreground">Sprawdzanie uprawnień…</p>
    </main>
  ),
  errorComponent: () => (
    <main className="mx-auto max-w-2xl px-4 py-20 text-center">
      <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Błąd</p>
      <h1 className="mt-3 text-2xl font-semibold">Nie udało się załadować SERP checkera</h1>
    </main>
  ),
  head: () => ({
    meta: [
      { title: "SERP checker — urządzenie × wskazanie" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
});

function SerpCheckerGuarded() {
  const { guard } = Route.useLoaderData();
  if (guard === "unauthenticated") return <UnauthenticatedView />;
  if (guard !== "ok") return <ForbiddenView />;
  return <SerpCheckerPanel />;
}

function SerpCheckerPanel() {
  const [device, setDevice] = useState("");
  const [indication, setIndication] = useState("");
  const [database, setDatabase] = useState("pl");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SerpCheckResult | null>(null);

  const projectDevices = DEVICES.map((d) => d.name);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await runSerpCheckFn({ data: { device, indication, database, limit: 20 } });
      setResult(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Nie udało się pobrać SERP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <header className="mb-8">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">SEO / Konkurencja</p>
        <h1 className="mt-1 text-3xl font-semibold sm:text-4xl">SERP checker</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Wpisz urządzenie i wskazanie — zwrócimy TOP stron z Semrush, domeny rywali i przybliżone pozycje.
        </p>
      </header>

      <form onSubmit={submit} className="mb-8 grid gap-4 rounded-lg border bg-card p-5 sm:grid-cols-2">
        <Field label="Urządzenie" hint="np. laser pikosekundowy, IPL, HIFU">
          <input
            list="serp-devices"
            value={device}
            onChange={(e) => setDevice(e.target.value)}
            placeholder="laser pikosekundowy"
            className="w-full rounded-md border bg-background px-3 py-2 text-sm"
            maxLength={100}
          />
          <datalist id="serp-devices">
            {[...new Set([...DEVICE_SUGGESTIONS, ...projectDevices])].map((d) => (
              <option key={d} value={d} />
            ))}
          </datalist>
        </Field>

        <Field label="Wskazanie" hint="np. melasma, usuwanie tatuażu, blizny">
          <input
            list="serp-indications"
            value={indication}
            onChange={(e) => setIndication(e.target.value)}
            placeholder="melasma"
            className="w-full rounded-md border bg-background px-3 py-2 text-sm"
            maxLength={100}
          />
          <datalist id="serp-indications">
            {INDICATION_SUGGESTIONS.map((d) => (
              <option key={d} value={d} />
            ))}
          </datalist>
        </Field>

        <Field label="Baza (rynek)">
          <select
            value={database}
            onChange={(e) => setDatabase(e.target.value)}
            className="w-full rounded-md border bg-background px-3 py-2 text-sm"
          >
            {DATABASES.map((d) => (
              <option key={d.code} value={d.code}>{d.label}</option>
            ))}
          </select>
        </Field>

        <div className="flex items-end">
          <Button type="submit" disabled={loading || (!device.trim() && !indication.trim())}>
            {loading ? "Pobieram SERP…" : "Sprawdź TOP"}
          </Button>
        </div>
      </form>

      {error && (
        <div className="mb-6 rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          {error}
        </div>
      )}

      {result && <ResultBlock result={result} />}
    </main>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block text-sm">
      <span className="mb-1 block font-medium">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-muted-foreground">{hint}</span>}
    </label>
  );
}

function fmt(v: number | null, digits = 0, suffix = "") {
  if (v === null || v === undefined) return "—";
  return `${v.toFixed(digits)}${suffix}`;
}

function ResultBlock({ result }: { result: SerpCheckResult }) {
  return (
    <section>
      <div className="mb-4 rounded-lg border bg-muted/30 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Fraza wynikowa</p>
            <p className="mt-1 text-lg font-semibold">{result.phrase}</p>
          </div>
          <span
            className={
              "rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide " +
              (result.source === "semrush"
                ? "bg-emerald-100 text-emerald-800"
                : "bg-amber-100 text-amber-800")
            }
            title={result.fallback_used ? "Semrush nie miał SERP-a — użyto Firecrawl (live Google)" : "Wyniki z indeksu Semrush"}
          >
            Źródło: {result.source}{result.fallback_used ? " (fallback)" : ""}
          </span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3 text-sm sm:grid-cols-5">
          <Meta label="Baza" value={result.database} />
          <Meta label="Wolumen / m-c" value={fmt(result.volume)} />
          <Meta label="CPC" value={fmt(result.cpc, 2, " $")} />
          <Meta label="Konkurencja" value={fmt(result.competition, 2)} />
          <Meta label="KDI" value={fmt(result.difficulty, 0)} />
        </div>
        {result.warning && (
          <p className="mt-3 text-xs text-amber-700">⚠ {result.warning}</p>
        )}
      </div>

      <div className="overflow-hidden rounded-lg border">
        <table className="w-full text-sm">
          <thead className="bg-muted/60 text-xs uppercase tracking-wide">
            <tr>
              <th className="w-16 px-3 py-2 text-left">Poz.</th>
              <th className="px-3 py-2 text-left">Domena</th>
              <th className="px-3 py-2 text-left">Wynik</th>
            </tr>
          </thead>
          <tbody>
            {result.competitors.length === 0 ? (
              <tr>
                <td colSpan={3} className="px-3 py-6 text-center text-muted-foreground">
                  Brak wyników SERP dla tej frazy w bazie <code>{result.database}</code>.
                </td>
              </tr>
            ) : (
              result.competitors.map((c) => (
                <tr key={`${c.position}-${c.url}`} className="border-t align-top">
                  <td className="px-3 py-2 font-mono text-xs">{c.position}</td>
                  <td className="px-3 py-2 font-medium">{c.domain || "—"}</td>
                  <td className="px-3 py-2">
                    {c.title && (
                      <p className="font-medium text-foreground">{c.title}</p>
                    )}
                    {c.url ? (
                      <a
                        href={c.url}
                        target="_blank"
                        rel="noopener noreferrer nofollow"
                        className="text-primary hover:underline break-all text-xs"
                      >
                        {c.url}
                      </a>
                    ) : "—"}
                    {c.snippet && (
                      <p className="mt-1 text-xs text-muted-foreground">{c.snippet}</p>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <p className="mt-3 text-xs text-muted-foreground">
        {result.source === "semrush"
          ? "Pozycja to kolejność zwrócona przez Semrush (przybliżona — indeks odświeżany co kilka dni; TOP 20 organicznie)."
          : "Wyniki z Firecrawl (live Google) — używane, gdy Semrush nie ma zebranego SERP-a dla frazy. Kolejność odpowiada Google w danym kraju."}
      </p>
    </section>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[10px] uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="mt-0.5 font-semibold">{value}</p>
    </div>
  );
}
