import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/plasma-visits/")({
  component: PlasmaVisitsList,
});

interface VisitRow {
  id: string;
  client_name: string;
  created_at: string;
  parameters: { mode?: string; areas?: string[] } | null;
}

function PlasmaVisitsList() {
  const [visits, setVisits] = useState<VisitRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    void (async () => {
      const { data } = await supabase
        .from("visits")
        .select("id, client_name, created_at, parameters")
        .eq("parameters->>device", "plasma")
        .order("created_at", { ascending: false })
        .limit(200);
      setVisits((data ?? []) as VisitRow[]);
      setLoading(false);
    })();
  }, []);

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 pb-32">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl gold-gradient">Wizyty Plasma Fusion</h1>
          <p className="mt-1 text-xs text-muted-foreground">Karty pacjentów zabiegów plazmą fuzyjną</p>
        </div>
        <Link
          to="/plasma-visits/new"
          className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
        >
          + Nowa wizyta
        </Link>
      </div>

      {loading ? (
        <p className="mt-8 text-center text-sm text-muted-foreground">Ładowanie…</p>
      ) : visits.length === 0 ? (
        <div className="mt-10 rounded-lg border border-dashed border-border bg-card/30 p-8 text-center text-sm text-muted-foreground">
          Brak wizyt. Utwórz pierwszą kartę pacjenta Plasma Fusion.
        </div>
      ) : (
        <ul className="mt-6 divide-y divide-border rounded-lg border border-border bg-card">
          {visits.map((v) => (
            <li key={v.id}>
              <Link
                to="/plasma-visits/$id"
                params={{ id: v.id }}
                className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-muted/40"
              >
                <div className="min-w-0">
                  <div className="truncate font-medium">{v.client_name}</div>
                  <div className="mt-0.5 text-[11px] uppercase tracking-wide text-muted-foreground">
                    {v.parameters?.mode === "body" ? "Ciało" : v.parameters?.mode === "face" ? "Twarz" : "—"}
                    {v.parameters?.areas?.length ? ` · ${v.parameters.areas.length} obszar(y)` : ""}
                  </div>
                </div>
                <time className="shrink-0 text-xs text-muted-foreground">
                  {new Date(v.created_at).toLocaleString("pl-PL")}
                </time>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
