import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { getVascularPlan, type VascularPlan } from "@/lib/vascular-plan.functions";
import { VascularPlanView } from "@/components/vascular/VascularPlanView";

export const Route = createFileRoute("/_authenticated/vascular-plan/$id")({
  component: VascularPlanDetail,
});

type Row = {
  id: string;
  code: string;
  grade: string;
  malassezia: string;
  input: unknown;
  plan: VascularPlan;
  created_at: string;
};

function VascularPlanDetail() {
  const { id } = Route.useParams();
  const get = useServerFn(getVascularPlan);
  const [row, setRow] = useState<Row | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await get({ data: { id } });
        setRow(res.row as Row);
      } catch (e) {
        setError((e as Error).message);
      } finally {
        setLoading(false);
      }
    })();
  }, [get, id]);

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 pb-32">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-display text-2xl gold-gradient">Plan zabiegowy</h1>
        <Link to="/vascular-plan" className="text-xs text-muted-foreground hover:text-primary">← Plany</Link>
      </div>

      {loading && <p className="text-sm text-muted-foreground">Ładowanie…</p>}
      {error && (
        <div className="rounded-md border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {error}
        </div>
      )}
      {row && <VascularPlanView code={row.code} plan={row.plan} />}
    </main>
  );
}
