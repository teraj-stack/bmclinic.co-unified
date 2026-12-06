import { createFileRoute, useSearch } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { z } from "zod";
import { fallback, zodValidator } from "@tanstack/zod-adapter";
import { toast } from "sonner";
import { importFromVisit } from "@/lib/skin-training.functions";
import { TrainingCaseForm, EMPTY_FORM, type FormState } from "@/components/skin-training/TrainingCaseForm";

const searchSchema = z.object({
  visitId: fallback(z.string().uuid().optional(), undefined),
});

export const Route = createFileRoute("/_authenticated/skin-training/new")({
  validateSearch: zodValidator(searchSchema),
  component: NewTrainingCasePage,
});

function NewTrainingCasePage() {
  const { visitId } = useSearch({ from: Route.id });
  const importFn = useServerFn(importFromVisit);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [ready, setReady] = useState(!visitId);

  const { data: imported } = useQuery({
    queryKey: ["skin-training-import", visitId],
    enabled: !!visitId,
    queryFn: () => importFn({ data: { visitId: visitId! } }),
  });

  useEffect(() => {
    if (!imported) return;
    const p = imported.prefill;
    setForm({
      ...EMPTY_FORM,
      title: p.title ?? "",
      main_problem: p.main_problem ?? "",
      free_text: p.free_text ?? "",
      gold_plan_text: p.gold_plan ? JSON.stringify(p.gold_plan, null, 2) : "",
      source_visit_id: p.source_visit_id ?? "",
      symptoms: p.symptoms,
      contraindications: p.contraindications,
      meds: p.meds,
    });
    setReady(true);
    toast.success("Pre-fill z wizyty");
  }, [imported]);

  if (!ready) return <div className="container mx-auto py-10 text-muted-foreground">Ładowanie wizyty…</div>;
  return <TrainingCaseForm initial={form} />;
}
