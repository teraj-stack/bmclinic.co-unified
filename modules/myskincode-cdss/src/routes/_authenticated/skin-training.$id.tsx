import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { getTrainingCase } from "@/lib/skin-training.functions";
import { TrainingCaseForm, EMPTY_FORM, type FormState } from "@/components/skin-training/TrainingCaseForm";

export const Route = createFileRoute("/_authenticated/skin-training/$id")({
  component: EditTrainingCasePage,
});

function EditTrainingCasePage() {
  const { id } = Route.useParams();
  const get = useServerFn(getTrainingCase);
  const { data, isLoading, error } = useQuery({
    queryKey: ["skin-training-case", id],
    queryFn: () => get({ data: { id } }),
  });

  if (isLoading) return <div className="container mx-auto py-10 text-muted-foreground">Ładowanie…</div>;
  if (error) return <div className="container mx-auto py-10 text-destructive">{(error as Error).message}</div>;
  if (!data) return null;

  const c = data.case as Record<string, unknown>;
  const initial: FormState = {
    ...EMPTY_FORM,
    id,
    title: (c.title as string) ?? "",
    status: (c.status as FormState["status"]) ?? "draft",
    fitzpatrick: c.fitzpatrick != null ? String(c.fitzpatrick) : "",
    location: (c.location as string) ?? "",
    main_problem: (c.main_problem as string) ?? "",
    symptoms: Array.isArray(c.symptoms) ? (c.symptoms as string[]) : [],
    duration_days: c.duration_days != null ? String(c.duration_days) : "",
    prior_treatments: (c.prior_treatments as string) ?? "",
    contraindications: Array.isArray(c.contraindications) ? (c.contraindications as string[]) : [],
    meds: Array.isArray(c.meds) ? (c.meds as string[]) : [],
    age: c.age != null ? String(c.age) : "",
    sex: ((c.sex as FormState["sex"]) ?? ""),
    season: ((c.season as FormState["season"]) ?? ""),
    free_text: (c.free_text as string) ?? "",
    gold_plan_text: c.gold_plan ? JSON.stringify(c.gold_plan, null, 2) : "",
    source_visit_id: (c.source_visit_id as string) ?? "",
    is_few_shot_example: Boolean(c.is_few_shot_example),
  };

  return <TrainingCaseForm initial={initial} />;
}
