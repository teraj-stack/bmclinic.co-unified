import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth-context";
import {
  readPrefill,
  clearPrefill,
  formatPrefillNotes,
  type CL300Prefill,
} from "@/lib/cl300-prefill";
import { ALLOWED_PHOTO_ACCEPT, isAllowedPhotoType } from "@/lib/photo-types";
import { enqueuePhoto, emitQueueChange, type PhotoCategory } from "@/lib/offline-photo-queue";
import { uploadProcessedPhoto } from "@/lib/photo-upload";

export const Route = createFileRoute("/_authenticated/visits/new")({
  component: NewVisit,
});

const SLOT_CATEGORIES: PhotoCategory[] = ["skin-0min", "skin-10min", "skin-20min"];
const SLOT_LABELS: Record<string, string> = {
  "skin-0min": "0 min",
  "skin-10min": "10 min",
  "skin-20min": "20 min",
};

interface PendingPhoto {
  id: string;
  file: File;
  previewUrl: string;
  slot: PhotoCategory;
}

interface Protocol {
  id: string;
  name: string;
  description: string | null;
}

function NewVisit() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [protocols, setProtocols] = useState<Protocol[]>([]);
  const [clientName, setClientName] = useState("");
  const [clientNotes, setClientNotes] = useState("");
  const [protocolId, setProtocolId] = useState<string>("");
  const [parameters, setParameters] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [prefill, setPrefill] = useState<CL300Prefill | null>(null);
  const [pending, setPending] = useState<PendingPhoto[]>([]);
  const photoInput = useRef<HTMLInputElement>(null);

  // Cleanup blob URLs on unmount
  useEffect(() => () => { pending.forEach((p) => URL.revokeObjectURL(p.previewUrl)); }, [pending]);

  const addPhotos = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setPending((prev) => {
      const next = [...prev];
      for (const file of Array.from(files)) {
        if (!isAllowedPhotoType(file.type)) {
          toast.error("Pominięto plik", { description: `${file.name} — dozwolone: JPG, PNG, WEBP, HEIC` });
          continue;
        }
        if (file.size > 10 * 1024 * 1024) {
          toast.error("Plik za duży", { description: `${file.name} > 10 MB` });
          continue;
        }
        next.push({
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          file,
          previewUrl: URL.createObjectURL(file),
          slot: SLOT_CATEGORIES[next.length % 3],
        });
      }
      return next;
    });
  };

  const removePhoto = (id: string) => {
    setPending((prev) => {
      const item = prev.find((p) => p.id === id);
      if (item) URL.revokeObjectURL(item.previewUrl);
      const filtered = prev.filter((p) => p.id !== id);
      // re-assign slots in order after removal
      return filtered.map((p, i) => ({ ...p, slot: SLOT_CATEGORIES[i % 3] }));
    });
  };

  const changeSlot = (id: string, slot: PhotoCategory) => {
    setPending((prev) => prev.map((p) => p.id === id ? { ...p, slot } : p));
  };

  useEffect(() => {
    supabase
      .from("protocols")
      .select("id, name, description")
      .order("name")
      .then(({ data }) => setProtocols((data ?? []) as Protocol[]));
  }, []);

  useEffect(() => {
    const p = readPrefill();
    if (!p) return;
    setPrefill(p);
    if (p.clientName) setClientName(p.clientName);
    setParameters(formatPrefillNotes(p));
    toast.success("Wczytano ustawienia z CL300", {
      description: "Pola wypełnione automatycznie — możesz je edytować.",
    });
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSubmitting(true);
    const parametersJson: Record<string, any> = {};
    if (parameters.trim()) parametersJson.notes = parameters.trim();
    if (prefill) {
      parametersJson.cl300 = {
        phototype: prefill.phototype,
        area: prefill.area,
        treatment: prefill.treatment,
        recommendation: prefill.recommendation,
        pulseMs: prefill.pulseMs,
        source: "cl300",
        savedAt: prefill.savedAt,
      };
    }
    const { data, error } = await supabase
      .from("visits")
      .insert({
        operator_id: user.id,
        client_name: clientName.trim(),
        client_notes: clientNotes.trim() || null,
        protocol_id: protocolId || null,
        parameters: parametersJson,
      })
      .select("id")
      .single();
    if (error || !data) {
      setSubmitting(false);
      console.error("create visit failed", error);
      toast.error("Nie udało się zapisać wizyty", { description: "Spróbuj ponownie." });
      return;
    }

    // Upload pending photos to slot folders. Fall back to offline queue on failure.
    let uploaded = 0;
    let queuedCount = 0;
    const isOnline = typeof navigator === "undefined" ? true : navigator.onLine;
    for (const item of pending) {
      if (!isOnline) {
        await enqueuePhoto({ id: item.id, visitId: data.id, category: item.slot, file: item.file });
        queuedCount++;
        continue;
      }
      try {
        await uploadProcessedPhoto({
          bucket: "visit-photos",
          prefix: `${data.id}/${item.slot}`,
          file: item.file,
        });
        uploaded++;
      } catch (upErr) {
        console.warn("photo upload failed, queuing offline", upErr);
        await enqueuePhoto({ id: item.id, visitId: data.id, category: item.slot, file: item.file });
        queuedCount++;
      }
    }
    if (queuedCount > 0) emitQueueChange(data.id);

    setSubmitting(false);
    clearPrefill();
    const desc = pending.length === 0
      ? "Możesz teraz zapisywać reakcję skóry."
      : `Zdjęć: wysłano ${uploaded}${queuedCount > 0 ? `, w kolejce ${queuedCount}` : ""}.`;
    toast.success("Wizyta utworzona", { description: desc });
    navigate({ to: "/visits/$id", params: { id: data.id } });
  };

  return (
    <main className="mx-auto max-w-2xl px-4 py-8 pb-32">
      <h1 className="font-display text-2xl gold-gradient">Nowa wizyta</h1>

      {prefill && (
        <div className="mt-4 rounded-lg border border-primary/40 bg-primary/5 p-3 text-sm">
          <div className="flex items-start gap-3">
            {prefill.photo && (
              <img
                src={prefill.photo}
                alt="Podgląd z CL300"
                className="h-16 w-16 shrink-0 rounded-md object-cover gold-border" loading="lazy" decoding="async"
              />
            )}
            <div className="min-w-0">
              <div className="font-medium text-primary">Wczytano z CL300</div>
              <p className="mt-0.5 text-muted-foreground">
                Parametry zostały wstawione w pole „Podpowiedzi". Po utworzeniu wizyty zapiszesz reakcje 0/10/20 min i kolejne zdjęcia.
              </p>
            </div>
            <button
              type="button"
              onClick={() => { clearPrefill(); setPrefill(null); setParameters(""); }}
              className="ml-auto shrink-0 text-xs text-muted-foreground underline"
            >
              Wyczyść
            </button>
          </div>
        </div>
      )}


      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <label className="block">
          <span className="text-xs uppercase tracking-wide text-muted-foreground">Imię klienta *</span>
          <input
            required
            maxLength={120}
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            className="mt-1 block w-full rounded-md border border-border bg-background px-3 py-3 text-base"
          />
        </label>

        <label className="block">
          <span className="text-xs uppercase tracking-wide text-muted-foreground">Protokół</span>
          <select
            value={protocolId}
            onChange={(e) => setProtocolId(e.target.value)}
            className="mt-1 block w-full rounded-md border border-border bg-background px-3 py-3 text-base"
          >
            <option value="">— bez protokołu —</option>
            {protocols.map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="text-xs uppercase tracking-wide text-muted-foreground">Podpowiedzi</span>
          <textarea
            rows={4}
            maxLength={2000}
            placeholder="np. CL300 755nm, fluence 18 J/cm², impuls 30 ms, spot 12 mm…"
            value={parameters}
            onChange={(e) => setParameters(e.target.value)}
            className="mt-1 block w-full rounded-md border border-border bg-background px-3 py-3 text-base"
          />
        </label>

        <label className="block">
          <span className="text-xs uppercase tracking-wide text-muted-foreground">Notatki kliniczne</span>
          <textarea
            rows={3}
            maxLength={2000}
            value={clientNotes}
            onChange={(e) => setClientNotes(e.target.value)}
            className="mt-1 block w-full rounded-md border border-border bg-background px-3 py-3 text-base"
          />
        </label>

        <div className="rounded-lg border border-border bg-card p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-sm font-medium">Zdjęcia skóry (0 / 10 / 20 min)</div>
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                Dodaj wiele zdjęć — przypiszemy je kolejno do slotów 0, 10 i 20 min. Slot możesz zmienić ręcznie.
              </p>
            </div>
            <button
              type="button"
              onClick={() => photoInput.current?.click()}
              className="rounded-md border border-border bg-background px-3 py-2 text-xs font-medium hover:bg-muted"
            >
              + Dodaj zdjęcia
            </button>
            <input
              ref={photoInput}
              type="file"
              accept={ALLOWED_PHOTO_ACCEPT}
              multiple
              capture="environment"
              className="hidden"
              onChange={(e) => { addPhotos(e.target.files); e.target.value = ""; }}
            />
          </div>

          {pending.length > 0 && (
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {pending.map((p) => (
                <div key={p.id} className="group relative overflow-hidden rounded-md border border-border bg-muted">
                  <div className="aspect-square">
                    <img src={p.previewUrl} alt="" className="h-full w-full object-cover" loading="lazy" decoding="async" />
                  </div>
                  <select
                    value={p.slot}
                    onChange={(e) => changeSlot(p.id, e.target.value as PhotoCategory)}
                    className="block w-full border-t border-border bg-background px-2 py-1 text-[11px]"
                  >
                    {SLOT_CATEGORIES.map((s) => (
                      <option key={s} value={s}>{SLOT_LABELS[s]}</option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => removePhoto(p.id)}
                    className="absolute right-1 top-1 rounded-md bg-background/90 px-2 py-1 text-[10px] font-medium text-destructive"
                    aria-label="Usuń"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>


        <button
          type="submit"
          disabled={submitting || !clientName.trim()}
          className="w-full rounded-md bg-primary px-4 py-3 text-sm font-medium text-primary-foreground disabled:opacity-50"
        >
          {submitting ? "Zapisywanie…" : "Utwórz wizytę"}
        </button>
      </form>
    </main>
  );
}
