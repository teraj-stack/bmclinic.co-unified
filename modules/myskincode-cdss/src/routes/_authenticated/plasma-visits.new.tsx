import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth-context";
import type { PlasmaParams } from "@/lib/plasma.functions";

export const Route = createFileRoute("/_authenticated/plasma-visits/new")({
  component: NewPlasmaVisit,
});

const AREAS = [
  { id: "acne", label: "Trądzik / stany zapalne" },
  { id: "collagen", label: "Kolagen / antiaging" },
  { id: "repair", label: "Naprawa / regeneracja" },
  { id: "pigmentation", label: "Przebarwienia" },
  { id: "other", label: "Inne" },
] as const;

const CONTRA = [
  "Brak aktywnej infekcji skóry",
  "Brak rozrusznika / implantów elektronicznych",
  "Brak ciąży / karmienia",
  "Brak świeżej opalenizny",
  "Brak fotouczulaczy w ostatnich 48 h",
  "Zgoda pacjenta uzyskana",
];

function NewPlasmaVisit() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const [clientName, setClientName] = useState("");
  const [mode, setMode] = useState<"face" | "body">("face");
  const [areas, setAreas] = useState<string[]>([]);
  const [intensity, setIntensity] = useState(5);
  const [passes, setPasses] = useState(2);
  const [sonoforesis, setSonoforesis] = useState(false);
  const [cosmetics, setCosmetics] = useState("");
  const [durationMin, setDurationMin] = useState(20);

  const [laddPerformed, setLaddPerformed] = useState<null | boolean>(null);
  const [laddNotes, setLaddNotes] = useState("");

  const [contraOk, setContraOk] = useState(false);
  const [notes, setNotes] = useState("");
  const [clientNotes, setClientNotes] = useState("");

  const toggleArea = (id: string) =>
    setAreas((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (laddPerformed === null) {
      toast.error("Zaznacz, czy wykonano zabieg LADD");
      return;
    }
    if (!contraOk) {
      toast.error("Potwierdź checklistę przeciwwskazań");
      return;
    }
    setSubmitting(true);
    const parameters: PlasmaParams = {
      device: "plasma",
      mode,
      areas,
      intensity,
      passes,
      sonoforesis,
      cosmetics: cosmetics.trim() || undefined,
      duration_min: durationMin,
      ladd: { performed: laddPerformed, notes: laddNotes.trim() || undefined },
      contraindications_ok: contraOk,
      notes: notes.trim() || undefined,
    };
    const { data, error } = await supabase
      .from("visits")
      .insert({
        operator_id: user.id,
        client_name: clientName.trim(),
        client_notes: clientNotes.trim() || null,
        parameters: parameters as never,
      })
      .select("id")
      .single();
    setSubmitting(false);
    if (error || !data) {
      console.error("create plasma visit failed", error);
      toast.error("Nie udało się zapisać wizyty", { description: "Spróbuj ponownie." });
      return;
    }
    toast.success("Karta utworzona");
    navigate({ to: "/plasma-visits/$id", params: { id: data.id } });
  };

  return (
    <main className="mx-auto max-w-2xl px-4 py-8 pb-32">
      <h1 className="font-display text-2xl gold-gradient">Nowa karta — Plasma Fusion</h1>
      <p className="mt-1 text-xs text-muted-foreground">Pełna karta pacjenta z parametrami zabiegu</p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-6">
        <Field label="Imię klienta *">
          <input
            required
            maxLength={120}
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            className={inputCls}
          />
        </Field>

        <fieldset className="rounded-lg border border-border bg-card p-4">
          <legend className="px-2 text-xs uppercase tracking-wide text-muted-foreground">Tryb pracy</legend>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {(["face", "body"] as const).map((m) => (
              <button
                type="button"
                key={m}
                onClick={() => setMode(m)}
                className={`rounded-md border px-3 py-3 text-sm font-medium transition ${
                  mode === m
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-background text-foreground hover:bg-muted/40"
                }`}
              >
                {m === "face" ? "Twarz" : "Ciało"}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="rounded-lg border border-border bg-card p-4">
          <legend className="px-2 text-xs uppercase tracking-wide text-muted-foreground">Obszar zabiegu</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {AREAS.map((a) => {
              const on = areas.includes(a.id);
              return (
                <button
                  type="button"
                  key={a.id}
                  onClick={() => toggleArea(a.id)}
                  className={`rounded-full border px-3 py-1.5 text-xs transition ${
                    on
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-background text-muted-foreground hover:bg-muted/40"
                  }`}
                >
                  {a.label}
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="grid grid-cols-2 gap-3">
          <Field label={`Intensywność: ${intensity}`}>
            <input
              type="range"
              min={1}
              max={10}
              value={intensity}
              onChange={(e) => setIntensity(Number(e.target.value))}
              className="mt-2 w-full"
            />
          </Field>
          <Field label="Liczba przejść">
            <input
              type="number"
              min={1}
              max={20}
              value={passes}
              onChange={(e) => setPasses(Number(e.target.value))}
              className={inputCls}
            />
          </Field>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Field label="Czas zabiegu (min)">
            <input
              type="number"
              min={1}
              max={180}
              value={durationMin}
              onChange={(e) => setDurationMin(Number(e.target.value))}
              className={inputCls}
            />
          </Field>
          <Field label="Sonoforeza">
            <label className="mt-2 flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={sonoforesis}
                onChange={(e) => setSonoforesis(e.target.checked)}
                className="h-4 w-4"
              />
              Wykonano sonoforezę
            </label>
          </Field>
        </div>

        <Field label="Użyte kosmetyki / serum">
          <input
            maxLength={300}
            value={cosmetics}
            onChange={(e) => setCosmetics(e.target.value)}
            placeholder="np. ampułka z kwasem hialuronowym, retinol, peptydy…"
            className={inputCls}
          />
        </Field>

        {/* LADD — required */}
        <fieldset className="rounded-lg border-2 border-primary/40 bg-primary/5 p-4">
          <legend className="px-2 text-xs uppercase tracking-wide text-primary">
            LADD — zabieg dodatkowy *
          </legend>
          <p className="mt-1 text-sm text-foreground">
            Czy podczas wizyty wykonano dodatkowo zabieg LADD?
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {[
              { v: true, label: "Tak — wykonano LADD" },
              { v: false, label: "Nie" },
            ].map((opt) => (
              <button
                type="button"
                key={String(opt.v)}
                onClick={() => setLaddPerformed(opt.v)}
                className={`rounded-md border px-3 py-3 text-sm font-medium transition ${
                  laddPerformed === opt.v
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-foreground hover:bg-muted/40"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
          {laddPerformed === true && (
            <textarea
              rows={2}
              maxLength={500}
              value={laddNotes}
              onChange={(e) => setLaddNotes(e.target.value)}
              placeholder="Szczegóły LADD (czas, obszar, parametry)…"
              className={`${inputCls} mt-3`}
            />
          )}
        </fieldset>

        <fieldset className="rounded-lg border border-border bg-card p-4">
          <legend className="px-2 text-xs uppercase tracking-wide text-muted-foreground">
            Checklist przeciwwskazań
          </legend>
          <ul className="mt-2 space-y-1.5 text-sm">
            {CONTRA.map((c) => (
              <li key={c} className="flex gap-2">
                <span className="mt-1 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
          <label className="mt-3 flex items-center gap-2 text-sm font-medium">
            <input
              type="checkbox"
              checked={contraOk}
              onChange={(e) => setContraOk(e.target.checked)}
              className="h-4 w-4"
            />
            Potwierdzam, że wszystkie punkty zostały zweryfikowane
          </label>
        </fieldset>

        <Field label="Notatki z zabiegu (widoczne na karcie)">
          <textarea
            rows={3}
            maxLength={1500}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className={inputCls}
          />
        </Field>

        <Field label="Notatki kliniczne (wewnętrzne, nie na karcie publicznej)">
          <textarea
            rows={3}
            maxLength={1500}
            value={clientNotes}
            onChange={(e) => setClientNotes(e.target.value)}
            className={inputCls}
          />
        </Field>

        <button
          type="submit"
          disabled={submitting || !clientName.trim()}
          className="w-full rounded-md bg-primary px-4 py-3 text-sm font-medium text-primary-foreground disabled:opacity-50"
        >
          {submitting ? "Zapisywanie…" : "Utwórz kartę"}
        </button>
      </form>
    </main>
  );
}

const inputCls =
  "mt-1 block w-full rounded-md border border-border bg-background px-3 py-3 text-base focus:border-primary focus:outline-none";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-wide text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}
