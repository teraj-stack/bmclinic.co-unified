import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { MultiStepVascularForm } from "@/components/vascular/MultiStepVascularForm";
import { generateVascularPlan, type VascularPlan, type VascularPlanInput } from "@/lib/vascular-plan.functions";

export const Route = createFileRoute("/_authenticated/vascular-plan/new")({
  component: NewVascularPlan,
});

function NewVascularPlan() {
  const gen = useServerFn(generateVascularPlan);
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ id: string; code: string; plan: VascularPlan } | null>(null);

  async function handleSubmit(input: VascularPlanInput) {
    setSubmitting(true);
    setError(null);
    try {
      const res = await gen({ data: input });
      setResult(res);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSubmitting(false);
    }
  }

  if (result) {
    // Po wygenerowaniu — od razu prowadzimy do pełnego widoku planu
    navigate({ to: "/vascular-plan/$id", params: { id: result.id } });
    return null;
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 pb-32">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-display text-2xl gold-gradient">Nowy plan — skóra naczyniowa</h1>
        <Link to="/vascular-plan" className="text-xs text-muted-foreground hover:text-primary">← Plany</Link>
      </div>

      {error && (
        <div className="mb-4 rounded-md border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {error}
        </div>
      )}

      <MultiStepVascularForm onSubmit={handleSubmit} submitting={submitting} />
    </main>
  );
}
