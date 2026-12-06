import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth-context";
import { SymptomFlareCurve } from "@/components/SymptomFlareCurve";

export const Route = createFileRoute("/_authenticated/protocols")({
  component: ProtocolsPage,
});

interface Step { label: string; details?: string }
interface Protocol {
  id: string;
  name: string;
  description: string | null;
  sequence: Step[];
}

function ProtocolsPage() {
  const { isAdmin } = useAuth();
  const [items, setItems] = useState<Protocol[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Protocol | null>(null);

  const load = async () => {
    const { data } = await supabase.from("protocols").select("*").order("name");
    setItems((data as unknown as Protocol[]) ?? []);
    setLoading(false);
  };
  useEffect(() => { void load(); }, []);

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 pb-32">
      <div className="flex items-center justify-between gap-3">
        <h1 className="font-display text-2xl gold-gradient">Protokoły</h1>
        {isAdmin && (
          <button
            onClick={() => setEditing({ id: "", name: "", description: "", sequence: [] })}
            className="rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground"
          >
            + Nowy protokół
          </button>
        )}
      </div>

      {loading ? (
        <p className="mt-12 text-center text-sm text-muted-foreground">Ładowanie…</p>
      ) : items.length === 0 ? (
        <p className="mt-12 text-center text-sm text-muted-foreground">Brak protokołów.</p>
      ) : (
        <ul className="mt-6 space-y-3">
          {items.map((p) => (
            <li key={p.id} className="rounded-lg border border-border bg-card p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="font-medium text-foreground">{p.name}</div>
                  {p.description && <p className="mt-1 text-sm text-muted-foreground">{p.description}</p>}
                </div>
                {isAdmin && (
                  <button onClick={() => setEditing(p)} className="text-xs text-primary hover:underline">
                    Edytuj
                  </button>
                )}
              </div>
              {p.sequence?.length > 0 && (
                <>
                  <ol className="mt-3 space-y-1 text-sm text-foreground">
                    {p.sequence.map((s, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="text-muted-foreground">{i + 1}.</span>
                        <span>
                          <strong>{s.label}</strong>
                          {s.details && <span className="text-muted-foreground"> — {s.details}</span>}
                        </span>
                      </li>
                    ))}
                  </ol>
                  <SymptomFlareCurve steps={p.sequence} className="mt-4" />
                </>
              )}
            </li>
          ))}
        </ul>
      )}

      {editing && (
        <ProtocolEditor
          protocol={editing}
          onClose={() => setEditing(null)}
          onSaved={() => { setEditing(null); void load(); }}
        />
      )}
    </main>
  );
}

function ProtocolEditor({
  protocol, onClose, onSaved,
}: { protocol: Protocol; onClose: () => void; onSaved: () => void }) {
  const [name, setName] = useState(protocol.name);
  const [description, setDescription] = useState(protocol.description ?? "");
  const [steps, setSteps] = useState<Step[]>(protocol.sequence ?? []);
  const [saving, setSaving] = useState(false);

  const update = (i: number, patch: Partial<Step>) => {
    setSteps(steps.map((s, idx) => (idx === i ? { ...s, ...patch } : s)));
  };

  const save = async () => {
    if (!name.trim()) return;
    setSaving(true);
    const payload = {
      name: name.trim(),
      description: description.trim() || null,
      sequence: steps.filter((s) => s.label.trim()) as unknown as never,
    };
    const { error } = protocol.id
      ? await supabase.from("protocols").update(payload).eq("id", protocol.id)
      : await supabase.from("protocols").insert(payload);
    setSaving(false);
    if (error) { console.error("save protocol failed", error); toast.error("Nie zapisano", { description: "Spróbuj ponownie." }); }
    else { toast.success("Zapisano protokół"); onSaved(); }
  };

  const remove = async () => {
    if (!protocol.id) return;
    if (!confirm("Usunąć ten protokół?")) return;
    const { error } = await supabase.from("protocols").delete().eq("id", protocol.id);
    if (error) { console.error("delete protocol failed", error); toast.error("Nie usunięto", { description: "Spróbuj ponownie." }); }
    else { toast.success("Usunięto"); onSaved(); }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end bg-foreground/30 backdrop-blur-sm sm:items-center sm:justify-center">
      <div className="max-h-[90vh] w-full overflow-y-auto rounded-t-2xl bg-background p-5 sm:max-w-2xl sm:rounded-2xl">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg">{protocol.id ? "Edytuj protokół" : "Nowy protokół"}</h2>
          <button onClick={onClose} className="text-sm text-muted-foreground">Zamknij</button>
        </div>

        <div className="mt-4 space-y-3">
          <input
            placeholder="Nazwa"
            maxLength={120}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="block w-full rounded-md border border-border bg-background px-3 py-3 text-base"
          />
          <textarea
            rows={2}
            maxLength={500}
            placeholder="Opis"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="block w-full rounded-md border border-border bg-background px-3 py-3 text-base"
          />

          <div className="text-xs uppercase tracking-wide text-muted-foreground">Sekwencja kroków</div>
          {steps.map((s, i) => (
            <div key={i} className="rounded-md border border-border p-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Krok {i + 1}</span>
                <button onClick={() => setSteps(steps.filter((_, idx) => idx !== i))} className="text-destructive">
                  Usuń
                </button>
              </div>
              <input
                placeholder="Nazwa kroku (np. CL300 — twarz)"
                maxLength={120}
                value={s.label}
                onChange={(e) => update(i, { label: e.target.value })}
                className="mt-2 block w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
              />
              <textarea
                rows={2}
                maxLength={500}
                placeholder="Podpowiedzi / notatki"
                value={s.details ?? ""}
                onChange={(e) => update(i, { details: e.target.value })}
                className="mt-2 block w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
              />
            </div>
          ))}
          <button
            onClick={() => setSteps([...steps, { label: "", details: "" }])}
            className="w-full rounded-md border border-dashed border-border px-3 py-2 text-sm text-muted-foreground hover:text-primary"
          >
            + Dodaj krok
          </button>
        </div>

        <div className="mt-5 flex gap-2">
          <button
            disabled={saving || !name.trim()}
            onClick={save}
            className="flex-1 rounded-md bg-primary px-4 py-3 text-sm font-medium text-primary-foreground disabled:opacity-50"
          >
            {saving ? "Zapisywanie…" : "Zapisz"}
          </button>
          {protocol.id && (
            <button onClick={remove} className="rounded-md border border-destructive px-4 py-3 text-sm text-destructive">
              Usuń
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
