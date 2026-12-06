import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth-context";

export const Route = createFileRoute("/_authenticated/visits/")({
  component: VisitsList,
});

interface VisitRow {
  id: string;
  client_name: string;
  created_at: string;
  protocol_id: string | null;
  reaction_immediate: unknown;
  reaction_10min: unknown;
  reaction_20min: unknown;
  protocols?: { name: string } | null;
}

function VisitsList() {
  const { isAdmin } = useAuth();
  const [visits, setVisits] = useState<VisitRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from("visits")
        .select(
          "id, client_name, created_at, protocol_id, reaction_immediate, reaction_10min, reaction_20min, protocols(name)"
        )
        .order("created_at", { ascending: false })
        .limit(200);
      setVisits((data as unknown as VisitRow[]) ?? []);
      setLoading(false);
    })();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return visits;
    return visits.filter(
      (v) =>
        v.client_name.toLowerCase().includes(q) ||
        (v.protocols?.name ?? "").toLowerCase().includes(q)
    );
  }, [visits, query]);

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 pb-32">
      {/* Header */}
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl gold-gradient">Wizyty</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {isAdmin ? "Wszystkie wizyty w pracowni." : "Twoje wizyty."}
          </p>
        </div>
        <Link
          to="/visits/new"
          className="rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground"
        >
          + Nowa wizyta
        </Link>
      </header>

      {/* Quick links */}
      <div className="mt-6 flex flex-wrap gap-2 text-xs">
        <Link to="/protocols" className="rounded-md border border-border px-3 py-2 text-muted-foreground hover:text-primary">
          Protokoły
        </Link>
        <Link to="/skin-docs" className="rounded-md border border-border px-3 py-2 text-muted-foreground hover:text-primary">
          Opisy skóry
        </Link>
        <Link to="/vascular-plan" className="rounded-md border border-border px-3 py-2 text-muted-foreground hover:text-primary">
          Plan naczyniowy
        </Link>
        {isAdmin && (
          <Link to="/team" className="rounded-md border border-border px-3 py-2 text-muted-foreground hover:text-primary">
            Zespół
          </Link>
        )}
      </div>

      {/* Search */}
      <div className="mt-6">
        <label htmlFor="visits-search" className="sr-only">
          Szukaj wizyty
        </label>
        <input
          id="visits-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Szukaj po kliencie lub protokole…"
          className="w-full rounded-md border border-border bg-card px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
        />
        {!loading && (
          <p className="mt-2 text-xs text-muted-foreground">
            {filtered.length} z {visits.length} wizyt
          </p>
        )}
      </div>

      {/* Table */}
      {loading ? (
        <p className="mt-12 text-center text-sm text-muted-foreground">Ładowanie…</p>
      ) : filtered.length === 0 ? (
        <p className="mt-12 text-center text-sm text-muted-foreground">
          {visits.length === 0 ? "Brak wizyt. Dodaj pierwszą." : "Brak wyników dla wyszukiwania."}
        </p>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-lg border border-border">
          <table className="w-full border-collapse text-sm">
            <thead className="bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Klient</th>
                <th className="px-4 py-3 text-left font-medium">Protokół</th>
                <th className="px-4 py-3 text-left font-medium">Data</th>
                <th className="px-4 py-3 text-left font-medium">Reakcje</th>
                <th className="px-4 py-3 text-right font-medium">Akcja</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((v) => {
                const checks = [v.reaction_immediate, v.reaction_10min, v.reaction_20min].filter(Boolean).length;
                return (
                  <tr key={v.id} className="border-t border-border hover:bg-muted/20">
                    <td className="px-4 py-3 font-medium text-foreground">{v.client_name}</td>
                    <td className="px-4 py-3 text-muted-foreground">{v.protocols?.name ?? "—"}</td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {new Date(v.created_at).toLocaleString("pl-PL")}
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-muted px-2 py-1 text-[10px] uppercase tracking-wide text-muted-foreground">
                        {checks}/3
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Link
                        to="/visits/$id"
                        params={{ id: v.id }}
                        className="text-xs font-medium text-primary hover:underline"
                      >
                        Otwórz →
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
