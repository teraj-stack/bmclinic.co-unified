import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { listVascularPlans } from "@/lib/vascular-plan.functions";

export const Route = createFileRoute("/_authenticated/vascular-plan/")({
  component: VascularPlanIndex,
});

type Row = { id: string; code: string; grade: string; malassezia: string; created_at: string };

function VascularPlanIndex() {
  const list = useServerFn(listVascularPlans);
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    (async () => {
      try {
        const res = await list();
        setRows((res.plans as Row[]) ?? []);
      } finally {
        setLoading(false);
      }
    })();
  }, [list, router.state.location.pathname]);

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 pb-32">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl gold-gradient">Plany — skóra naczyniowa</h1>
          <p className="mt-1 text-sm text-muted-foreground">Krokowy kreator + AI generujące protokół hi-tech i Post-Care.</p>
        </div>
        <Link
          to="/vascular-plan/new"
          className="rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground"
        >
          + Nowy plan
        </Link>
      </div>

      {loading ? (
        <p className="mt-12 text-center text-sm text-muted-foreground">Ładowanie…</p>
      ) : rows.length === 0 ? (
        <p className="mt-12 text-center text-sm text-muted-foreground">Brak planów. Utwórz pierwszy.</p>
      ) : (
        <ul className="mt-6 space-y-2">
          {rows.map((r) => (
            <li key={r.id}>
              <Link
                to="/vascular-plan/$id"
                params={{ id: r.id }}
                className="block rounded-lg border border-border bg-card px-4 py-3 transition hover:border-primary/40"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="truncate font-medium text-foreground">{r.code}</div>
                    <div className="mt-0.5 truncate text-xs text-muted-foreground">
                      Stopień {r.grade} · Malassezia: {r.malassezia} · {new Date(r.created_at).toLocaleString("pl-PL")}
                    </div>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
