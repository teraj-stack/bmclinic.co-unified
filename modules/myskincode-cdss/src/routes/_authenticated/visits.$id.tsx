import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import {
  enqueuePhoto,
  flushQueue,
  listQueuedForVisit,
  onQueueChange,
  onProgressChange,
  getAllProgress,
  getGlobalQueueStats,
  removeQueued,
  emitQueueChange,
  type QueuedPhoto,
  type UploadProgress,
  type GlobalQueueStats,
} from "@/lib/offline-photo-queue";
import { ALLOWED_PHOTO_ACCEPT, isAllowedPhotoType } from "@/lib/photo-types";
import { isThumbPath, thumbPathFor } from "@/lib/image-processing";
import { uploadProcessedPhoto } from "@/lib/photo-upload";
import { getCachedSignedUrl } from "@/lib/signed-url-cache";
import { VisitCard } from "@/components/visit-card";


type PhotoCategory = "device" | "skin" | "skin-0min" | "skin-10min" | "skin-20min";

interface PhotoItem {
  name: string;
  path: string;
  category: PhotoCategory;
  url: string;
  /** Signed URL of the small `.thumb.<ext>` sibling, when present. */
  thumbUrl?: string;
}



export const Route = createFileRoute("/_authenticated/visits/$id")({
  component: VisitDetail,
});

interface Reaction {
  redness: number;
  blanching: number;
  edema?: boolean;
  notes?: string;
}

interface VisitRow {
  id: string;
  client_name: string;
  client_notes: string | null;
  created_at: string;
  protocol_id: string | null;
  parameters: { notes?: string } | null;
  reaction_immediate: Reaction | null;
  reaction_10min: Reaction | null;
  reaction_20min: Reaction | null;
  share_token?: string | null;
  protocols?: { name: string } | null;
}

type Slot = "reaction_immediate" | "reaction_10min" | "reaction_20min";

const SLOT_LABELS: Record<Slot, { title: string; hint: string }> = {
  reaction_immediate: { title: "Natychmiast po zabiegu", hint: "0 min" },
  reaction_10min: { title: "Po 10 minutach", hint: "10 min" },
  reaction_20min: { title: "Po 20 minutach", hint: "20 min" },
};

function VisitDetail() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const [visit, setVisit] = useState<VisitRow | null>(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    const { data } = await supabase
      .from("visits")
      .select("*, protocols(name)")
      .eq("id", id)
      .maybeSingle();
    setVisit(data as unknown as VisitRow | null);
    setLoading(false);
  };
  useEffect(() => { void load(); }, [id]);

  const saveReaction = async (slot: Slot, reaction: Reaction) => {
    const patch = { [slot]: reaction } as unknown as Record<string, never>;
    const { error } = await supabase.from("visits").update(patch).eq("id", id);
    if (error) {
      console.error("saveReaction failed", error);
      toast.error("Nie zapisano reakcji", { description: "Spróbuj ponownie." });
    } else {
      toast.success("Zapisano reakcję", { description: SLOT_LABELS[slot].title });
      void load();
    }
  };

  if (loading) return <main className="p-12 text-center text-sm text-muted-foreground">Ładowanie…</main>;
  if (!visit) return <main className="p-12 text-center text-sm text-muted-foreground">Wizyta nie istnieje.</main>;

  return (
    <main className="mx-auto max-w-2xl px-4 py-8 pb-32">
      <GlobalQueueBanner />
      <button onClick={() => navigate({ to: "/visits" })} className="text-xs text-muted-foreground hover:text-primary">
        ← Lista wizyt
      </button>

      <h1 className="mt-2 font-display text-2xl gold-gradient">{visit.client_name}</h1>
      <p className="mt-1 text-xs text-muted-foreground">
        {visit.protocols?.name ?? "bez protokołu"} · {new Date(visit.created_at).toLocaleString("pl-PL")}
      </p>

      {visit.parameters?.notes && (
        <section className="mt-5 rounded-lg border border-border bg-card p-4">
          <div className="text-xs uppercase tracking-wide text-muted-foreground">Podpowiedzi</div>
          <p className="mt-2 whitespace-pre-wrap text-sm text-foreground">{visit.parameters.notes}</p>
        </section>
      )}

      {visit.client_notes && (
        <section className="mt-3 rounded-lg border border-border bg-card p-4">
          <div className="text-xs uppercase tracking-wide text-muted-foreground">Notatki</div>
          <p className="mt-2 whitespace-pre-wrap text-sm text-foreground">{visit.client_notes}</p>
        </section>
      )}

      <h2 className="mt-8 font-display text-lg">Reakcja skóry</h2>
      <div className="mt-3 space-y-3">
        {(["reaction_immediate", "reaction_10min", "reaction_20min"] as Slot[]).map((slot) => (
          <ReactionCard
            key={slot}
            slot={slot}
            value={visit[slot]}
            onSave={(r) => saveReaction(slot, r)}
          />
        ))}
      </div>

      <PhotosSection visitId={id} />

      <VisitCard
        visitId={visit.id}
        clientName={visit.client_name}
        createdAt={visit.created_at}
        protocolName={visit.protocols?.name ?? null}
        parametersNotes={visit.parameters?.notes}
        reactionImmediate={visit.reaction_immediate}
        reaction10min={visit.reaction_10min}
        reaction20min={visit.reaction_20min}
        shareToken={visit.share_token ?? null}
      />
    </main>
  );
}

function GlobalQueueBanner() {
  const [stats, setStats] = useState<GlobalQueueStats | null>(null);
  const [busy, setBusy] = useState(false);
  const [isOnline, setIsOnline] = useState(typeof navigator === "undefined" ? true : navigator.onLine);

  useEffect(() => {
    let cancelled = false;
    const refresh = async () => {
      const s = await getGlobalQueueStats();
      if (!cancelled) setStats(s);
    };
    void refresh();
    const offQ = onQueueChange(() => { void refresh(); });
    const offP = onProgressChange(() => { void refresh(); });
    const on = () => { setIsOnline(true); void refresh(); };
    const off = () => { setIsOnline(false); void refresh(); };
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => { cancelled = true; offQ(); offP(); window.removeEventListener("online", on); window.removeEventListener("offline", off); };
  }, []);

  if (!stats) return null;
  const { total, uploading, waiting, error, uploaded } = stats;
  if (total === 0 && uploaded === 0) return null;

  const done = uploaded;
  const inProgress = uploading + waiting;
  const totalTracked = total + uploaded;
  const pct = totalTracked > 0 ? Math.round((done / totalTracked) * 100) : 0;

  return (
    <div className="mb-3 rounded-lg border border-border bg-card p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Kolejka offline {isOnline ? "" : "· offline"}
        </div>
        <div className="flex items-center gap-2 text-[11px]">
          {total > 0 && isOnline && (
            <button
              onClick={() => { setBusy(true); void flushQueue().finally(() => setBusy(false)); }}
              disabled={busy}
              className="rounded-md border border-border bg-background px-2.5 py-1 text-xs hover:bg-muted disabled:opacity-50"
            >
              {busy ? "Wysyłanie…" : "Wyślij wszystko"}
            </button>
          )}
        </div>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
        <div className="h-full bg-primary transition-all" style={{ width: `${pct}%` }} />
      </div>
      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted-foreground">
        <span>Łącznie: <strong className="text-foreground">{totalTracked}</strong></span>
        <span>Ukończone: <strong className="text-foreground">{done}</strong></span>
        <span>W toku: <strong className="text-foreground">{inProgress}</strong></span>
        {error > 0 && <span className="text-destructive">Błędy: <strong>{error}</strong></span>}
        {total > 0 && <span>Pozostało: <strong className="text-foreground">{total}</strong></span>}
      </div>
    </div>
  );
}
interface PendingPhoto {
  id: string;
  file: File;
  previewUrl: string;
}

function PhotosSection({ visitId }: { visitId: string }) {
  const [photos, setPhotos] = useState<PhotoItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState<PhotoCategory | null>(null);
  const [pending, setPending] = useState<Record<PhotoCategory, PendingPhoto[]>>({ device: [], skin: [], "skin-0min": [], "skin-10min": [], "skin-20min": [] });
  const [queued, setQueued] = useState<QueuedPhoto[]>([]);
  const [queuedUrls, setQueuedUrls] = useState<Record<string, string>>({});
  const [online, setOnline] = useState(typeof navigator === "undefined" ? true : navigator.onLine);
  const [progress, setProgress] = useState<Record<string, UploadProgress>>({});
  const [now, setNow] = useState(() => Date.now());
  const deviceInput = useRef<HTMLInputElement>(null);
  const skinInput = useRef<HTMLInputElement>(null);
  const slot0Input = useRef<HTMLInputElement>(null);
  const slot10Input = useRef<HTMLInputElement>(null);
  const slot20Input = useRef<HTMLInputElement>(null);

  const loadQueued = async () => {
    const items = await listQueuedForVisit(visitId);
    setQueued(items);
    setQueuedUrls((prev) => {
      // revoke URLs for removed items
      const nextIds = new Set(items.map((i) => i.id));
      Object.entries(prev).forEach(([id, url]) => { if (!nextIds.has(id)) URL.revokeObjectURL(url); });
      const next: Record<string, string> = {};
      for (const it of items) {
        next[it.id] = prev[it.id] ?? URL.createObjectURL(it.file);
      }
      return next;
    });
  };

  useEffect(() => {
    void loadQueued();
    setProgress(getAllProgress());
    const off = onQueueChange((vid) => {
      if (!vid || vid === visitId) {
        void loadQueued();
        void load();
      }
    });
    const offProg = onProgressChange(() => setProgress(getAllProgress()));
    const goOnline = () => { setOnline(true); void flushQueue(); };
    const goOffline = () => setOnline(false);
    window.addEventListener("online", goOnline);
    window.addEventListener("offline", goOffline);
    return () => {
      off();
      offProg();
      window.removeEventListener("online", goOnline);
      window.removeEventListener("offline", goOffline);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visitId]);

  // Tick clock while any item is waiting for its next retry, for the ETA countdown.
  useEffect(() => {
    const hasWaiting = Object.values(progress).some((p) => p.status === "waiting" && p.nextRetryAt);
    if (!hasWaiting) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [progress]);

  // Revoke queued preview URLs on unmount
  useEffect(() => {
    return () => {
      Object.values(queuedUrls).forEach((u) => URL.revokeObjectURL(u));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);



  const load = async () => {
    setLoading(true);
    const cats: PhotoCategory[] = ["device", "skin", "skin-0min", "skin-10min", "skin-20min"];
    const all: PhotoItem[] = [];
    for (const cat of cats) {
      const prefix = `${visitId}/${cat}`;
      const { data, error } = await supabase.storage.from("visit-photos").list(prefix, {
        sortBy: { column: "created_at", order: "desc" },
      });
      if (error) continue;
      const files = (data ?? []).filter((f) => !isThumbPath(f.name));
      const thumbNames = new Set((data ?? []).filter((f) => isThumbPath(f.name)).map((f) => f.name));
      for (const f of files) {
        const path = `${prefix}/${f.name}`;
        const thumbName = thumbPathFor(f.name);
        const hasThumb = thumbNames.has(thumbName);
        const [signedUrl, thumbUrl] = await Promise.all([
          getCachedSignedUrl("visit-photos", path),
          hasThumb
            ? getCachedSignedUrl("visit-photos", `${prefix}/${thumbName}`)
            : Promise.resolve(null),
        ]);
        if (signedUrl) {
          all.push({
            name: f.name,
            path,
            category: cat,
            url: signedUrl,
            thumbUrl: thumbUrl ?? undefined,
          });
        }
      }
    }
    setPhotos(all);
    setLoading(false);
  };


  useEffect(() => { void load(); }, [visitId]);

  // Cleanup blob URLs on unmount
  useEffect(() => {
    return () => {
      setPending((cur) => {
        Object.values(cur).flat().forEach((p) => URL.revokeObjectURL(p.previewUrl));
        return cur;
      });
    };
  }, []);

  const addToPending = (cat: PhotoCategory, files: FileList | null) => {
    if (!files || files.length === 0) return;
    const next: PendingPhoto[] = [];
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
      });
    }
    if (next.length > 0) setPending((p) => ({ ...p, [cat]: [...p[cat], ...next] }));
  };

  const removePending = (cat: PhotoCategory, id: string) => {
    setPending((p) => {
      const item = p[cat].find((x) => x.id === id);
      if (item) URL.revokeObjectURL(item.previewUrl);
      return { ...p, [cat]: p[cat].filter((x) => x.id !== id) };
    });
  };

  const clearPending = (cat: PhotoCategory) => {
    setPending((p) => {
      p[cat].forEach((x) => URL.revokeObjectURL(x.previewUrl));
      return { ...p, [cat]: [] };
    });
  };

  const uploadPending = async (cat: PhotoCategory) => {
    const items = pending[cat];
    if (items.length === 0) return;
    setUploading(cat);
    let ok = 0;
    let queuedCount = 0;
    const isOnline = typeof navigator === "undefined" ? true : navigator.onLine;
    for (const item of items) {
      if (!isOnline) {
        await enqueuePhoto({ id: item.id, visitId, category: cat, file: item.file });
        queuedCount++;
        continue;
      }
      try {
        await uploadProcessedPhoto({
          bucket: "visit-photos",
          prefix: `${visitId}/${cat}`,
          file: item.file,
        });
        ok++;
      } catch (error) {
        const msg = (error as { message?: string })?.message?.toLowerCase() ?? "";
        const isNetwork = msg.includes("network") || msg.includes("fetch") || msg.includes("timeout") || msg.includes("failed");
        if (isNetwork) {
          await enqueuePhoto({ id: item.id, visitId, category: cat, file: item.file });
          queuedCount++;
        } else {
          console.error("photo upload failed", error);
          toast.error("Nie zapisano zdjęcia", { description: "Spróbuj ponownie." });
        }
      }
    }
    setUploading(null);
    if (ok > 0) toast.success(`Wysłano ${ok} ${ok === 1 ? "zdjęcie" : "zdjęć"}`);
    if (queuedCount > 0) {
      toast.message(`Zapisano offline: ${queuedCount}`, {
        description: "Wyślemy je automatycznie po przywróceniu połączenia.",
      });
    }
    if (ok > 0 || queuedCount > 0) {
      clearPending(cat);
      if (queuedCount > 0) emitQueueChange(visitId);
      if (ok > 0) await load();
    }
  };

  const discardQueued = async (id: string) => {
    if (!confirm("Usunąć zdjęcie z kolejki offline?")) return;
    await removeQueued(id);
    emitQueueChange(visitId);
  };

  const handleDelete = async (photo: PhotoItem) => {
    if (!confirm("Usunąć zdjęcie?")) return;
    const targets = [photo.path, thumbPathFor(photo.path)];
    const { error } = await supabase.storage.from("visit-photos").remove(targets);
    if (error) {
      console.error("photo delete failed", error);
      toast.error("Nie usunięto", { description: "Spróbuj ponownie." });
    } else {
      toast.success("Zdjęcie usunięte");
      setPhotos((p) => p.filter((x) => x.path !== photo.path));
    }
  };

  const renderGroup = (cat: PhotoCategory, label: string, inputRef: React.RefObject<HTMLInputElement | null>) => {
    const items = photos.filter((p) => p.category === cat);
    const queue = pending[cat];
    const offlineQueue = queued.filter((q) => q.category === cat);
    const isUploading = uploading === cat;
    return (
      <div className="mt-4 first:mt-0">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs uppercase tracking-wide text-muted-foreground">{label}</div>
          <button
            onClick={() => inputRef.current?.click()}
            disabled={uploading !== null}
            className="rounded-md border border-border bg-background px-3 py-2 text-xs font-medium text-foreground hover:bg-muted disabled:opacity-50"
          >
            + Wybierz zdjęcia
          </button>
          <input
            ref={inputRef}
            type="file"
            accept={ALLOWED_PHOTO_ACCEPT}
            multiple
            capture="environment"
            className="hidden"
            onChange={(e) => {
              addToPending(cat, e.target.files);
              e.target.value = "";
            }}
          />
        </div>

        {queue.length > 0 && (
          <div className="mt-3 rounded-md border border-dashed border-border bg-background p-3">
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs text-muted-foreground">
                Do wysłania: <strong className="text-foreground">{queue.length}</strong>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => clearPending(cat)}
                  disabled={isUploading}
                  className="rounded-md border border-border px-3 py-1.5 text-xs hover:bg-muted disabled:opacity-50"
                >
                  Wyczyść
                </button>
                <button
                  onClick={() => void uploadPending(cat)}
                  disabled={isUploading}
                  className="rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground disabled:opacity-50"
                >
                  {isUploading ? "Wysyłanie…" : `Wyślij ${queue.length}`}
                </button>
              </div>
            </div>
            <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-4">
              {queue.map((p) => (
                <div key={p.id} className="group relative aspect-square overflow-hidden rounded-md border border-border bg-muted">
                  <img src={p.previewUrl} alt="" className="h-full w-full object-cover" loading="lazy" decoding="async" />
                  <button
                    onClick={() => removePending(cat, p.id)}
                    disabled={isUploading}
                    className="absolute right-1 top-1 rounded-md bg-background/90 px-2 py-1 text-[10px] font-medium text-destructive disabled:opacity-50"
                    aria-label="Usuń z kolejki"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {offlineQueue.length > 0 && (
          <div className="mt-3 rounded-md border border-amber-500/40 bg-amber-500/5 p-3">
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs text-amber-400">
                ⏳ Czeka offline: <strong>{offlineQueue.length}</strong>
                {online ? " — trwa wysyłanie…" : " — wyślemy po połączeniu"}
              </div>
              {online && (
                <button
                  onClick={() => void flushQueue()}
                  className="rounded-md border border-border bg-background px-3 py-1.5 text-xs hover:bg-muted"
                >
                  Wyślij teraz
                </button>
              )}
            </div>
            <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-4">
              {offlineQueue.map((p) => {
                const prog = progress[p.id];
                const eta = prog?.status === "waiting" && prog.nextRetryAt
                  ? Math.max(0, Math.ceil((prog.nextRetryAt - now) / 1000))
                  : null;
                const statusLabel =
                  prog?.status === "uploading" ? `Próba ${prog.attempt}/${prog.maxAttempts}…`
                  : prog?.status === "waiting" ? `Próba ${prog.attempt}/${prog.maxAttempts} · ${eta}s`
                  : prog?.status === "error" ? `Błąd ${prog.attempt}/${prog.maxAttempts}`
                  : "offline";
                const barPct = prog ? Math.round((prog.attempt / prog.maxAttempts) * 100) : 0;
                const barColor = prog?.status === "error"
                  ? "bg-destructive"
                  : prog?.status === "uploading"
                  ? "bg-primary"
                  : "bg-amber-500";
                return (
                  <div key={p.id} className="group relative aspect-square overflow-hidden rounded-md border border-amber-500/40 bg-muted">
                    {queuedUrls[p.id] && (
                      <img src={queuedUrls[p.id]} alt="" className="h-full w-full object-cover opacity-80" loading="lazy" decoding="async" />
                    )}
                    {prog && (
                      <div className="absolute inset-x-0 top-0 h-1 bg-background/60">
                        <div className={`h-full ${barColor} transition-all`} style={{ width: `${barPct}%` }} />
                      </div>
                    )}
                    <div
                      className={`absolute inset-x-0 bottom-0 px-1 py-0.5 text-center text-[9px] uppercase tracking-wide ${
                        prog?.status === "error" ? "bg-destructive/85 text-destructive-foreground" : "bg-background/85 text-muted-foreground"
                      }`}
                      title={prog?.lastError}
                    >
                      {statusLabel}
                    </div>
                    <button
                      onClick={() => void discardQueued(p.id)}
                      className="absolute right-1 top-1.5 rounded-md bg-background/90 px-2 py-1 text-[10px] font-medium text-destructive opacity-0 transition group-hover:opacity-100"
                      aria-label="Usuń z kolejki offline"
                    >
                      ✕
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {items.length === 0 && queue.length === 0 && offlineQueue.length === 0 ? (
          <p className="mt-2 text-xs text-muted-foreground">Brak zdjęć.</p>
        ) : items.length > 0 ? (
          <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
            {items.map((p) => (
              <div key={p.path} className="group relative aspect-square overflow-hidden rounded-md border border-border bg-muted">
                <a href={p.url} target="_blank" rel="noreferrer">
                  <img src={p.thumbUrl ?? p.url} alt="" className="h-full w-full object-cover" loading="lazy" decoding="async" />
                </a>
                <button
                  onClick={() => handleDelete(p)}
                  className="absolute right-1 top-1 rounded-md bg-background/90 px-2 py-1 text-[10px] font-medium text-destructive opacity-0 transition group-hover:opacity-100"
                  aria-label="Usuń zdjęcie"
                >
                  Usuń
                </button>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    );
  };

  return (
    <section className="mt-8">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display text-lg">Zdjęcia</h2>
        {!online && (
          <span className="rounded-full border border-amber-500/40 bg-amber-500/10 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wide text-amber-400">
            Offline
          </span>
        )}
      </div>
      {loading ? (
        <p className="mt-3 text-xs text-muted-foreground">Ładowanie…</p>
      ) : (
        <div className="mt-1 rounded-lg border border-border bg-card p-4 space-y-6">
          {renderGroup("device", "Urządzenie / parametry", deviceInput)}
          {renderGroup("skin", "Skóra", skinInput)}
          {renderGroup("skin-0min", "Skóra · 0 min (natychmiast)", slot0Input)}
          {renderGroup("skin-10min", "Skóra · 10 min", slot10Input)}
          {renderGroup("skin-20min", "Skóra · 20 min", slot20Input)}
        </div>
      )}
    </section>
  );
}



function ReactionCard({
  slot, value, onSave,
}: { slot: Slot; value: Reaction | null; onSave: (r: Reaction) => Promise<void> }) {
  const [open, setOpen] = useState(!value);
  const [redness, setRedness] = useState(value?.redness ?? 0);
  const [blanching, setBlanching] = useState(value?.blanching ?? 0);
  const [edema, setEdema] = useState(value?.edema ?? false);
  const [notes, setNotes] = useState(value?.notes ?? "");
  const [saving, setSaving] = useState(false);

  const label = SLOT_LABELS[slot];

  return (
    <section className="rounded-lg border border-border bg-card p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-sm font-medium">{label.title}</div>
          <div className="text-[10px] uppercase tracking-wide text-muted-foreground">{label.hint}</div>
        </div>
        {value && !open && (
          <button onClick={() => setOpen(true)} className="text-xs text-primary underline-offset-4 hover:underline">
            Edytuj
          </button>
        )}
      </div>

      {value && !open ? (
        <div className="mt-3 text-sm text-foreground">
          Rumień: <strong>{value.redness}/5</strong> · Zblednięcie: <strong>{value.blanching}/5</strong>
          {value.edema && <> · Obrzęk</>}
          {value.notes && <p className="mt-2 whitespace-pre-wrap text-muted-foreground">{value.notes}</p>}
        </div>
      ) : (
        <div className="mt-4 space-y-4">
          <Slider label="Rumień (zaczerwienienie)" value={redness} onChange={setRedness} />
          <Slider label="Zblednięcie" value={blanching} onChange={setBlanching} />
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={edema} onChange={(e) => setEdema(e.target.checked)} />
            Obrzęk
          </label>
          <textarea
            rows={2}
            maxLength={1000}
            placeholder="Notatka kliniczna…"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="block w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
          />
          <button
            disabled={saving}
            onClick={async () => {
              setSaving(true);
              await onSave({ redness, blanching, edema, notes: notes.trim() || undefined });
              setSaving(false);
              setOpen(false);
            }}
            className="w-full rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground disabled:opacity-50"
          >
            {saving ? "Zapisywanie…" : "Zapisz reakcję"}
          </button>
        </div>
      )}
    </section>
  );
}

function Slider({ label, value, onChange }: { label: string; value: number; onChange: (n: number) => void }) {
  return (
    <div>
      <div className="flex items-center justify-between text-xs">
        <span className="uppercase tracking-wide text-muted-foreground">{label}</span>
        <span className="font-medium text-foreground">{value}/5</span>
      </div>
      <input
        type="range"
        min={0}
        max={5}
        step={1}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-1 w-full accent-primary"
      />
    </div>
  );
}
