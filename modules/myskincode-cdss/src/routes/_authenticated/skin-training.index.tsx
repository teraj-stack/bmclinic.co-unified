import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import {
  listTrainingCases,
  deleteTrainingCase,
  setTrainingCaseStatus,
  toggleFewShot,
} from "@/lib/skin-training.functions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Plus, Sparkles, Trash2, Pencil } from "lucide-react";

export const Route = createFileRoute("/_authenticated/skin-training/")({
  component: TrainingListPage,
});

const STATUS_LABEL = {
  draft: "Szkic",
  validated: "Zwalidowany",
  gold: "Wzorzec (gold)",
} as const;

const STATUS_VARIANT = {
  draft: "secondary",
  validated: "default",
  gold: "default",
} as const;

function TrainingListPage() {
  const router = useRouter();
  const list = useServerFn(listTrainingCases);
  const del = useServerFn(deleteTrainingCase);
  const setStatus = useServerFn(setTrainingCaseStatus);
  const toggleShot = useServerFn(toggleFewShot);

  const [search, setSearch] = useState("");
  const [status, setStatus2] = useState<string>("all");
  const [fewShotOnly, setFewShotOnly] = useState(false);

  const { data, isLoading, refetch } = useQuery({
    queryKey: ["skin-training-cases", { search, status, fewShotOnly }],
    queryFn: () =>
      list({
        data: {
          search: search || undefined,
          status: status === "all" ? undefined : (status as "draft" | "validated" | "gold"),
          fewShotOnly: fewShotOnly || undefined,
          limit: 100,
        },
      }),
  });

  const cases = data?.cases ?? [];

  async function handleDelete(id: string) {
    if (!confirm("Usunąć ten przypadek? Operacja jest nieodwracalna.")) return;
    try {
      await del({ data: { id } });
      toast.success("Usunięto");
      refetch();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Błąd usuwania");
    }
  }

  async function handleStatus(id: string, value: "draft" | "validated" | "gold") {
    try {
      await setStatus({ data: { id, status: value } });
      toast.success(`Status: ${STATUS_LABEL[value]}`);
      refetch();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Błąd");
    }
  }

  async function handleToggleShot(id: string, value: boolean) {
    try {
      await toggleShot({ data: { id, value } });
      refetch();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Błąd");
    }
  }

  return (
    <div className="container mx-auto max-w-6xl py-6 space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-semibold">Przypadki treningowe MySkinCode</h1>
          <p className="text-sm text-muted-foreground">
            Dodawaj zweryfikowane opisy skóry z planami leczenia. Przypadki ze statusem{" "}
            <strong>Wzorzec (gold)</strong> są używane przez MySkinCode jako baza wiedzy (RAG)
            i do automatycznej ewaluacji.
          </p>
        </div>
        <Button onClick={() => router.navigate({ to: "/skin-training/new", search: { visitId: undefined } })}>
          <Plus className="mr-2 h-4 w-4" /> Nowy przypadek
        </Button>
      </div>

      <Card>
        <CardContent className="pt-6 flex flex-wrap items-end gap-3">
          <div className="flex-1 min-w-[200px]">
            <label className="text-xs text-muted-foreground">Szukaj</label>
            <Input
              placeholder="tytuł, problem, lokalizacja, opis…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="w-[200px]">
            <label className="text-xs text-muted-foreground">Status</label>
            <Select value={status} onValueChange={setStatus2}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Wszystkie</SelectItem>
                <SelectItem value="draft">Szkic</SelectItem>
                <SelectItem value="validated">Zwalidowany</SelectItem>
                <SelectItem value="gold">Wzorzec (gold)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <Switch id="fs" checked={fewShotOnly} onCheckedChange={setFewShotOnly} />
            <label htmlFor="fs" className="text-sm">Tylko few-shot</label>
          </div>
        </CardContent>
      </Card>

      {isLoading ? (
        <p className="text-sm text-muted-foreground">Ładowanie…</p>
      ) : cases.length === 0 ? (
        <Card>
          <CardContent className="py-10 text-center text-muted-foreground">
            Brak przypadków. Kliknij <em>Nowy przypadek</em>, aby dodać pierwszy opis skóry
            z planem leczenia.
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-3">
          {cases.map((c) => (
            <Card key={c.id}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-3 flex-wrap">
                  <div>
                    <CardTitle className="text-base">
                      <Link
                        to="/skin-training/$id"
                        params={{ id: c.id }}
                        className="hover:underline"
                      >
                        {c.title || c.main_problem || "(bez tytułu)"}
                      </Link>
                    </CardTitle>
                    <div className="text-xs text-muted-foreground mt-1 flex gap-3 flex-wrap">
                      {c.main_problem && <span>{c.main_problem}</span>}
                      {c.location && <span>· {c.location}</span>}
                      {c.fitzpatrick && <span>· Fitz {c.fitzpatrick}</span>}
                      {c.age && <span>· {c.age} l.</span>}
                      {c.sex && <span>· {c.sex}</span>}
                      <span>· {new Date(c.created_at).toLocaleDateString("pl-PL")}</span>
                      {c.embedded_at ? (
                        <span className="text-emerald-600">· wektor ✓</span>
                      ) : (
                        <span className="text-amber-600">· bez wektora</span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {c.is_few_shot_example && (
                      <Badge variant="outline" className="gap-1">
                        <Sparkles className="h-3 w-3" /> few-shot
                      </Badge>
                    )}
                    <Badge variant={STATUS_VARIANT[c.status as keyof typeof STATUS_VARIANT]}>
                      {STATUS_LABEL[c.status as keyof typeof STATUS_LABEL]}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex flex-wrap items-center justify-between gap-3 pt-0">
                <div className="flex items-center gap-2">
                  <Select
                    value={c.status as string}
                    onValueChange={(v) =>
                      handleStatus(c.id, v as "draft" | "validated" | "gold")
                    }
                  >
                    <SelectTrigger className="h-8 w-[160px]"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="draft">Szkic</SelectItem>
                      <SelectItem value="validated">Zwalidowany</SelectItem>
                      <SelectItem value="gold">Wzorzec (gold)</SelectItem>
                    </SelectContent>
                  </Select>
                  <div className="flex items-center gap-2 text-xs">
                    <Switch
                      checked={c.is_few_shot_example}
                      onCheckedChange={(v) => handleToggleShot(c.id, v)}
                    />
                    few-shot
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => router.navigate({ to: "/skin-training/$id", params: { id: c.id } })}
                  >
                    <Pencil className="mr-1 h-3 w-3" /> Edytuj
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-destructive"
                    onClick={() => handleDelete(c.id)}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
