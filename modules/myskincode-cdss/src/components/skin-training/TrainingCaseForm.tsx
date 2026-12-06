import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useRouter, Link } from "@tanstack/react-router";
import { toast } from "sonner";
import {
  upsertTrainingCase,
  type SkinTrainingCaseInput,
} from "@/lib/skin-training.functions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, X, Save } from "lucide-react";

type Status = "draft" | "validated" | "gold";

export type FormState = {
  id?: string;
  title: string;
  status: Status;
  fitzpatrick: string;
  location: string;
  main_problem: string;
  symptoms: string[];
  duration_days: string;
  prior_treatments: string;
  contraindications: string[];
  meds: string[];
  age: string;
  sex: "" | "F" | "M" | "X";
  season: "" | "spring" | "summer" | "autumn" | "winter";
  free_text: string;
  gold_plan_text: string;
  source_visit_id: string;
  is_few_shot_example: boolean;
};

export const EMPTY_FORM: FormState = {
  title: "",
  status: "draft",
  fitzpatrick: "",
  location: "",
  main_problem: "",
  symptoms: [],
  duration_days: "",
  prior_treatments: "",
  contraindications: [],
  meds: [],
  age: "",
  sex: "",
  season: "",
  free_text: "",
  gold_plan_text: "",
  source_visit_id: "",
  is_few_shot_example: false,
};

export function formToInput(f: FormState): SkinTrainingCaseInput {
  let gold_plan: unknown = null;
  if (f.gold_plan_text.trim()) {
    try {
      gold_plan = JSON.parse(f.gold_plan_text);
    } catch {
      // store as raw text wrapped — eval engine will skip non-structured
      gold_plan = { _raw: f.gold_plan_text };
    }
  }
  return {
    id: f.id,
    title: f.title || null,
    status: f.status,
    fitzpatrick: f.fitzpatrick ? Number(f.fitzpatrick) : null,
    location: f.location || null,
    main_problem: f.main_problem || null,
    symptoms: f.symptoms,
    duration_days: f.duration_days ? Number(f.duration_days) : null,
    prior_treatments: f.prior_treatments || null,
    contraindications: f.contraindications,
    meds: f.meds,
    age: f.age ? Number(f.age) : null,
    sex: f.sex || null,
    season: f.season || null,
    free_text: f.free_text || null,
    gold_plan,
    source_visit_id: f.source_visit_id || null,
    scan_ids: [],
    is_few_shot_example: f.is_few_shot_example,
  };
}

export function TrainingCaseForm({ initial }: { initial: FormState }) {
  const [form, setForm] = useState<FormState>(initial);
  const [saving, setSaving] = useState(false);
  const upsert = useServerFn(upsertTrainingCase);
  const router = useRouter();
  const isEdit = !!initial.id;

  function set<K extends keyof FormState>(k: K, v: FormState[K]) {
    setForm((p) => ({ ...p, [k]: v }));
  }

  async function handleSave(closeAfter: boolean) {
    setSaving(true);
    try {
      const res = await upsert({ data: formToInput(form) });
      toast.success(
        res.embedded ? "Zapisano i wygenerowano wektor" : "Zapisano (wektor: błąd, zobacz logi)",
      );
      if (closeAfter) {
        router.navigate({ to: "/skin-training" });
      } else if (!isEdit) {
        router.navigate({ to: "/skin-training/$id", params: { id: res.case.id } });
      }
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Błąd zapisu");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="container mx-auto max-w-4xl py-6 space-y-6">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" asChild>
            <Link to="/skin-training"><ArrowLeft className="mr-1 h-4 w-4" /> Wróć</Link>
          </Button>
          <h1 className="text-2xl font-semibold">
            {isEdit ? "Edytuj przypadek" : "Nowy przypadek treningowy"}
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" disabled={saving} onClick={() => handleSave(false)}>
            <Save className="mr-1 h-4 w-4" /> Zapisz
          </Button>
          <Button disabled={saving} onClick={() => handleSave(true)}>
            Zapisz i wróć
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Dane podstawowe</CardTitle>
          <CardDescription>
            Krótki opis przypadku. Tytuł pomaga w wyszukiwaniu, ale nie jest wymagany.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <Label>Tytuł roboczy</Label>
            <Input value={form.title} onChange={(e) => set("title", e.target.value)}
              placeholder="np. Pacjentka 42 l., łojotokowa T-strefa, lampa Wooda +" />
          </div>
          <div>
            <Label>Status</Label>
            <Select value={form.status} onValueChange={(v) => set("status", v as Status)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="draft">Szkic</SelectItem>
                <SelectItem value="validated">Zwalidowany</SelectItem>
                <SelectItem value="gold">Wzorzec (gold)</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground mt-1">
              Tylko <strong>gold</strong> trafia do RAG i ewaluacji.
            </p>
          </div>
          <div className="flex items-end gap-2">
            <div className="flex items-center gap-2">
              <Switch
                id="fs"
                checked={form.is_few_shot_example}
                onCheckedChange={(v) => set("is_few_shot_example", v)}
              />
              <Label htmlFor="fs">Few-shot example</Label>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Charakterystyka pacjenta i zmiany</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <Label>Fototyp Fitzpatrick (1-6)</Label>
            <Input type="number" min={1} max={6} value={form.fitzpatrick}
              onChange={(e) => set("fitzpatrick", e.target.value)} />
          </div>
          <div>
            <Label>Wiek</Label>
            <Input type="number" min={0} max={120} value={form.age}
              onChange={(e) => set("age", e.target.value)} />
          </div>
          <div>
            <Label>Płeć</Label>
            <Select value={form.sex || "none"} onValueChange={(v) => set("sex", v === "none" ? "" : (v as "F" | "M" | "X"))}>
              <SelectTrigger><SelectValue placeholder="—" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="none">—</SelectItem>
                <SelectItem value="F">Kobieta</SelectItem>
                <SelectItem value="M">Mężczyzna</SelectItem>
                <SelectItem value="X">Inna / niezdefiniowana</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Lokalizacja</Label>
            <Input value={form.location} onChange={(e) => set("location", e.target.value)}
              placeholder="np. strefa T, policzki, dekolt" />
          </div>
          <div>
            <Label>Problem główny</Label>
            <Input value={form.main_problem} onChange={(e) => set("main_problem", e.target.value)}
              placeholder="np. łojotok + teleangiektazje" />
          </div>
          <div>
            <Label>Czas trwania (dni)</Label>
            <Input type="number" min={0} value={form.duration_days}
              onChange={(e) => set("duration_days", e.target.value)} />
          </div>
          <div>
            <Label>Sezon planowanego zabiegu</Label>
            <Select value={form.season || "none"} onValueChange={(v) => set("season", v === "none" ? "" : (v as FormState["season"]))}>
              <SelectTrigger><SelectValue placeholder="—" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="none">—</SelectItem>
                <SelectItem value="spring">Wiosna</SelectItem>
                <SelectItem value="summer">Lato</SelectItem>
                <SelectItem value="autumn">Jesień</SelectItem>
                <SelectItem value="winter">Zima</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Objawy, przeciwwskazania, leki</CardTitle>
          <CardDescription>Każdy element jako osobny tag — dodaj Enterem.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <TagInput label="Objawy" tags={form.symptoms} onChange={(v) => set("symptoms", v)} />
          <TagInput label="Przeciwwskazania" tags={form.contraindications} onChange={(v) => set("contraindications", v)} />
          <TagInput label="Leki / suplementy" tags={form.meds} onChange={(v) => set("meds", v)} />
          <div>
            <Label>Wcześniejsze leczenie</Label>
            <Textarea rows={3} value={form.prior_treatments}
              onChange={(e) => set("prior_treatments", e.target.value)} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Opis przypadku (free text)</CardTitle>
          <CardDescription>
            Główne źródło dla wyszukiwania semantycznego — opisz tak, jak opisałbyś przypadek
            koleżance po fachu.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Textarea rows={8} value={form.free_text} onChange={(e) => set("free_text", e.target.value)} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Zatwierdzony plan leczenia (gold plan)</CardTitle>
          <CardDescription>
            JSON w tym samym kształcie, co output MySkinCode (urządzenia, parametry, kolejność,
            odstępy, uwagi). Jeśli wkleisz zwykły tekst, zostanie zapisany jako notatka — eval
            engine pominie go w metrykach strukturalnych.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Textarea
            rows={10}
            className="font-mono text-xs"
            value={form.gold_plan_text}
            onChange={(e) => set("gold_plan_text", e.target.value)}
            placeholder={`{\n  "steps": [\n    { "device": "pico", "params": { "fluence": 0.4 }, "session": 1 }\n  ]\n}`}
          />
        </CardContent>
      </Card>
    </div>
  );
}

function TagInput({
  label,
  tags,
  onChange,
}: {
  label: string;
  tags: string[];
  onChange: (v: string[]) => void;
}) {
  const [draft, setDraft] = useState("");
  function add() {
    const v = draft.trim();
    if (!v) return;
    if (tags.includes(v)) return;
    onChange([...tags, v]);
    setDraft("");
  }
  return (
    <div>
      <Label>{label}</Label>
      <div className="flex gap-2">
        <Input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") { e.preventDefault(); add(); }
          }}
          placeholder="dodaj i Enter"
        />
        <Button type="button" variant="outline" onClick={add}>Dodaj</Button>
      </div>
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-2">
          {tags.map((t) => (
            <Badge key={t} variant="secondary" className="gap-1">
              {t}
              <button
                type="button"
                onClick={() => onChange(tags.filter((x) => x !== t))}
                className="ml-1 hover:text-destructive"
                aria-label={`Usuń ${t}`}
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}
