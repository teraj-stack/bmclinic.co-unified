/**
 * Formularz dodawania wpisu do historii ustawień urządzeń.
 *
 * Renderuje pola dynamicznie z `DEVICE_PRESETS` w zależności od wybranego
 * urządzenia. Obsługuje:
 *  - upload nowych zdjęć do bucketu `device-settings-photos` (prefix
 *    `<auth.uid()>/` jest wymagany przez politykę RLS),
 *  - wybór istniejących zdjęć wizyt (visit_photo_ref → tabela
 *    `device_settings_photos`).
 *
 * Po sukcesie woła `onCreated` i resetuje formularz.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { GripVertical, Loader2, Trash2, Upload, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import {
  DEVICE_PRESETS,
  buildParamsSchema,
  listDeviceKinds,
  type DeviceKind,
} from "@/lib/device-presets";
import {
  createDeviceSettingsEntry,
  type CreateEntryInput,
} from "@/lib/device-settings.functions";
import { getCachedSignedUrl } from "@/lib/signed-url-cache";

type ExistingVisitPhoto = {
  visit_id: string;
  path: string;
  thumb_path?: string;
  thumbUrl?: string;
  caption?: string;
  /** Bucket Cloud Storage dla `thumb_path` — wymagany jeśli `thumbUrl` nie jest dostarczony. */
  bucket?: string;
};

type UploadedPreview = {
  storage_path: string;
  previewUrl: string;
  caption: string;
};

/**
 * Centralny tuning UX dla touch drag-and-drop w panelu „Do zapisania".
 * Wszystkie wartości w jednym miejscu — łatwo dostroić bez polowania po kodzie.
 */
export type DragTuning = {
  /** Ile ms trzeba przytrzymać uchwyt „grip" zanim ruszy drag. */
  longPressMs: number;
  /** Ruch palca w px przed aktywacją, który anuluje long-press (zapobiega kolizji ze scrollem). */
  cancelMovePx: number;
  /** Szerokość strefy autoscrollu liczona od krawędzi okna. */
  autoScrollEdgePx: number;
  /** Minimalna prędkość autoscrollu (px / klatka rAF). */
  autoScrollMinSpeed: number;
  /** Maksymalna prędkość autoscrollu przy samej krawędzi (px / klatka rAF). */
  autoScrollMaxSpeed: number;
  /** Czas wibracji potwierdzającej aktywację (0 = wyłącz). */
  hapticMs: number;
};

export const DEFAULT_DRAG_TUNING: DragTuning = {
  longPressMs: 350,
  cancelMovePx: 8,
  autoScrollEdgePx: 110,
  autoScrollMinSpeed: 2,
  autoScrollMaxSpeed: 28,
  hapticMs: 15,
};

// Persystencja live-tuningu uchwytu „grip" w localStorage (przeżywa odświeżenie).
const DRAG_TUNING_STORAGE_KEY = "device-settings-form.drag-tuning.v1";
type PersistedTuning = Partial<Pick<DragTuning, "longPressMs" | "cancelMovePx">>;

function readPersistedTuning(): PersistedTuning {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(DRAG_TUNING_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as PersistedTuning;
    const out: PersistedTuning = {};
    if (typeof parsed.longPressMs === "number" && parsed.longPressMs >= 0) {
      out.longPressMs = parsed.longPressMs;
    }
    if (typeof parsed.cancelMovePx === "number" && parsed.cancelMovePx >= 0) {
      out.cancelMovePx = parsed.cancelMovePx;
    }
    return out;
  } catch {
    return {};
  }
}

function writePersistedTuning(value: PersistedTuning) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(DRAG_TUNING_STORAGE_KEY, JSON.stringify(value));
  } catch {
    /* quota / private mode — ignoruj */
  }
}

function clearPersistedTuning() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(DRAG_TUNING_STORAGE_KEY);
  } catch {
    /* ignoruj */
  }
}

type Props = {
  /** Opcjonalne wstępne ID wizyty do powiązania (np. z karty wizyty). */
  visitId?: string;
  /** Lista istniejących zdjęć wizyty do wyboru (puste w trybie globalnym). */
  visitPhotos?: ExistingVisitPhoto[];
  onCreated?: (entryId: string) => void;
  /** Override pojedynczych parametrów drag UX (mergowane z DEFAULT_DRAG_TUNING). */
  dragTuning?: Partial<DragTuning>;
};

const MAX_FILES = 10;
const MAX_FILE_BYTES = 8 * 1024 * 1024; // 8 MB
const ALLOWED_MIME = ["image/png", "image/jpeg", "image/webp"];

export function DeviceSettingsForm({
  visitId,
  visitPhotos = [],
  onCreated,
  dragTuning,
}: Props) {
  const baseTuning = useMemo<DragTuning>(
    () => ({ ...DEFAULT_DRAG_TUNING, ...dragTuning }),
    [dragTuning],
  );
  // Live overrides z panelu — zmieniają zachowanie uchwytu „grip" w locie,
  // persystowane w localStorage (przeżywa odświeżenie strony).
  const [liveLongPressMs, setLiveLongPressMs] = useState<number>(
    () => readPersistedTuning().longPressMs ?? baseTuning.longPressMs,
  );
  const [liveCancelMovePx, setLiveCancelMovePx] = useState<number>(
    () => readPersistedTuning().cancelMovePx ?? baseTuning.cancelMovePx,
  );
  const [tuningOpen, setTuningOpen] = useState(false);
  const tuningFileInputRef = useRef<HTMLInputElement>(null);
  const applyTuningJson = useCallback((raw: string) => {
    if (!raw.trim()) return;
    try {
      const parsed = JSON.parse(raw) as PersistedTuning;
      const lp = Number(parsed.longPressMs);
      const cm = Number(parsed.cancelMovePx);
      if (!Number.isFinite(lp) || !Number.isFinite(cm) || lp < 0 || cm < 0) {
        throw new Error("Pola longPressMs i cancelMovePx muszą być liczbami ≥ 0.");
      }
      setLiveLongPressMs(Math.min(lp, 5000));
      setLiveCancelMovePx(Math.min(cm, 200));
      toast.success("Zaimportowano ustawienia.");
    } catch (err) {
      toast.error("Niepoprawny JSON.", {
        description: (err as Error).message?.slice(0, 200),
      });
    }
  }, []);
  useEffect(() => {
    writePersistedTuning({ longPressMs: liveLongPressMs, cancelMovePx: liveCancelMovePx });
  }, [liveLongPressMs, liveCancelMovePx]);
  const tuning = useMemo<DragTuning>(
    () => ({ ...baseTuning, longPressMs: liveLongPressMs, cancelMovePx: liveCancelMovePx }),
    [baseTuning, liveLongPressMs, liveCancelMovePx],
  );
  const [kind, setKind] = useState<DeviceKind>("cl300");
  const [deviceLabel, setDeviceLabel] = useState("");
  const [description, setDescription] = useState("");
  const [params, setParams] = useState<Record<string, string>>({});
  const [uploads, setUploads] = useState<UploadedPreview[]>([]);
  const [selectedVisitPhotos, setSelectedVisitPhotos] = useState<Set<string>>(new Set());
  // Wspólna kolejność dla panelu „Do zapisania". Klucze: `up:<storage_path>` lub `vp:<path>`.
  const [previewOrder, setPreviewOrder] = useState<string[]>([]);
  const [dragKey, setDragKey] = useState<string | null>(null);
  const [dragOverKey, setDragOverKey] = useState<string | null>(null);
  // Cache rozwiązanych signed URL dla miniatur wizyt + zbiór już rozgrzanych podglądów
  // (uniknięcie ponownego pobierania obrazka, gdy użytkownik zaczyna przeciąganie).
  const [resolvedThumbs, setResolvedThumbs] = useState<Record<string, string>>({});
  const prefetchedKeys = useRef<Set<string>>(new Set());
  // Autoscroll — pętla rAF, prędkość rośnie kwadratowo w miarę zbliżania do krawędzi.
  const autoScrollRaf = useRef<number | null>(null);
  const lastClientY = useRef<number>(0);
  const dragOverHandler = useRef<((e: DragEvent) => void) | null>(null);

  const stopAutoScroll = () => {
    if (autoScrollRaf.current != null) {
      cancelAnimationFrame(autoScrollRaf.current);
      autoScrollRaf.current = null;
    }
    if (dragOverHandler.current) {
      window.removeEventListener("dragover", dragOverHandler.current);
      dragOverHandler.current = null;
    }
  };

  const startAutoScroll = () => {
    if (autoScrollRaf.current != null) return;
    const EDGE = tuning.autoScrollEdgePx;
    const MAX_SPEED = tuning.autoScrollMaxSpeed;
    const MIN_SPEED = tuning.autoScrollMinSpeed;
    const handler = (e: DragEvent) => {
      lastClientY.current = e.clientY;
    };
    dragOverHandler.current = handler;
    window.addEventListener("dragover", handler, { passive: true });

    const tick = () => {
      const y = lastClientY.current;
      const h = window.innerHeight;
      let delta = 0;
      if (y > 0 && y < EDGE) {
        const t = 1 - y / EDGE; // 0..1, rośnie przy krawędzi
        delta = -(MIN_SPEED + (MAX_SPEED - MIN_SPEED) * t * t);
      } else if (y > h - EDGE && y < h) {
        const t = 1 - (h - y) / EDGE;
        delta = MIN_SPEED + (MAX_SPEED - MIN_SPEED) * t * t;
      }
      if (delta !== 0) window.scrollBy(0, delta);
      autoScrollRaf.current = requestAnimationFrame(tick);
    };
    autoScrollRaf.current = requestAnimationFrame(tick);
  };

  useEffect(() => stopAutoScroll, []);

  // Long-press na uchwycie „grip" uruchamia drag dopiero po przytrzymaniu,
  // żeby przypadkowe stuknięcia / scroll palcem nie inicjowały zmiany kolejności.
  // Parametry pochodzą z `tuning` (DEFAULT_DRAG_TUNING + override z propsa).
  const [pendingDragKey, setPendingDragKey] = useState<string | null>(null);

  const beginActiveDrag = (key: string, startY: number) => {
    setDragKey(key);
    lastClientY.current = startY;
    startAutoScroll();
    // dragover nie strzela na touch — czyścimy globalny listener z myszy
    if (dragOverHandler.current) {
      window.removeEventListener("dragover", dragOverHandler.current);
      dragOverHandler.current = null;
    }
    const findKeyAt = (x: number, y: number): string | null => {
      const el = document.elementFromPoint(x, y);
      const li = el?.closest("[data-drag-key]") as HTMLElement | null;
      return li?.dataset.dragKey ?? null;
    };
    const move = (ev: PointerEvent) => {
      lastClientY.current = ev.clientY;
      const overKey = findKeyAt(ev.clientX, ev.clientY);
      setDragOverKey(overKey && overKey !== key ? overKey : null);
    };
    const finish = (ev: PointerEvent, commit: boolean) => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerup", up);
      document.removeEventListener("pointercancel", cancel);
      if (commit) {
        const target = findKeyAt(ev.clientX, ev.clientY);
        if (target && target !== key) reorderPreview(key, target);
      }
      setDragKey(null);
      setDragOverKey(null);
      stopAutoScroll();
    };
    const up = (ev: PointerEvent) => finish(ev, true);
    const cancel = (ev: PointerEvent) => finish(ev, false);
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerup", up);
    document.addEventListener("pointercancel", cancel);
  };

  // Pointer-events fallback dla touch (HTML5 DnD nie działa na tabletach/telefonach).
  // Wymagane przytrzymanie ~350 ms; ruch > 8 px lub puszczenie wcześniej anuluje.
  const startPointerDrag = (e: React.PointerEvent, key: string) => {
    if (e.pointerType === "mouse") return; // mysz → natywne HTML5 DnD
    e.preventDefault();
    e.stopPropagation();
    const startX = e.clientX;
    const startY = e.clientY;
    setPendingDragKey(key);
    let armed = true;
    const cleanupWait = () => {
      clearTimeout(timer);
      document.removeEventListener("pointermove", onWaitMove);
      document.removeEventListener("pointerup", onWaitEnd);
      document.removeEventListener("pointercancel", onWaitEnd);
      setPendingDragKey(null);
    };
    const onWaitMove = (ev: PointerEvent) => {
      if (!armed) return;
      if (Math.hypot(ev.clientX - startX, ev.clientY - startY) > tuning.cancelMovePx) {
        armed = false;
        cleanupWait();
      }
    };
    const onWaitEnd = () => {
      if (!armed) return;
      armed = false;
      cleanupWait();
    };
    const timer = window.setTimeout(() => {
      if (!armed) return;
      armed = false;
      document.removeEventListener("pointermove", onWaitMove);
      document.removeEventListener("pointerup", onWaitEnd);
      document.removeEventListener("pointercancel", onWaitEnd);
      setPendingDragKey(null);
      if (tuning.hapticMs > 0) navigator.vibrate?.(tuning.hapticMs);
      beginActiveDrag(key, startY);
    }, tuning.longPressMs);
    document.addEventListener("pointermove", onWaitMove, { passive: true });
    document.addEventListener("pointerup", onWaitEnd);
    document.addEventListener("pointercancel", onWaitEnd);
  };


  const [submitting, setSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const create = useServerFn(createDeviceSettingsEntry);
  const preset = DEVICE_PRESETS[kind];

  // Reset pól przy zmianie urządzenia (klucze inne).
  useEffect(() => {
    setParams({});
  }, [kind]);

  // Cleanup blob URL dla podglądu uploadów
  useEffect(() => {
    return () => {
      uploads.forEach((u) => URL.revokeObjectURL(u.previewUrl));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Prefetch + warm cache podglądów dla pozycji panelu „Do zapisania".
  // Uploady: blob URL już lokalny — wystarczy decode(). Wizyty: jeśli `thumbUrl`
  // brak, a mamy `bucket` + `thumb_path` — rozwiązujemy przez localStorage cache
  // signed URL i zapamiętujemy, aby kolejne re-rendery (np. podczas dragowania)
  // używały już tej samej, gotowej do natychmiastowego wyświetlenia URL.
  useEffect(() => {
    let cancelled = false;
    void (async () => {
      for (const key of previewOrder) {
        if (prefetchedKeys.current.has(key)) continue;
        let url: string | undefined;
        if (key.startsWith("up:")) {
          url = uploads.find((u) => u.storage_path === key.slice(3))?.previewUrl;
        } else {
          const path = key.slice(3);
          const ref = visitPhotos.find((p) => p.path === path);
          url = resolvedThumbs[path] ?? ref?.thumbUrl;
          if (!url && ref?.thumb_path && ref?.bucket) {
            const signed = await getCachedSignedUrl(ref.bucket, ref.thumb_path);
            if (cancelled) return;
            if (signed) {
              url = signed;
              setResolvedThumbs((prev) =>
                prev[path] === signed ? prev : { ...prev, [path]: signed },
              );
            }
          }
        }
        if (!url) continue;
        const img = new Image();
        img.decoding = "async";
        img.src = url;
        img.decode?.().catch(() => {
          /* ignoruj — wystarczy że jest w cache HTTP */
        });
        prefetchedKeys.current.add(key);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [previewOrder, uploads, visitPhotos, resolvedThumbs]);

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    if (uploads.length + files.length > MAX_FILES) {
      toast.error(`Maks. ${MAX_FILES} zdjęć na wpis.`);
      return;
    }
    const { data: sessionData } = await supabase.auth.getSession();
    const userId = sessionData.session?.user.id;
    if (!userId) {
      toast.error("Brak sesji — zaloguj się ponownie.");
      return;
    }
    setUploading(true);
    const added: UploadedPreview[] = [];
    try {
      for (const file of Array.from(files)) {
        if (!ALLOWED_MIME.includes(file.type)) {
          toast.error(`Pomijam ${file.name}: dozwolone tylko PNG/JPEG/WEBP.`);
          continue;
        }
        if (file.size === 0 || file.size > MAX_FILE_BYTES) {
          toast.error(`Pomijam ${file.name}: rozmiar 1 B – 8 MB.`);
          continue;
        }
        const ext = file.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || "bin";
        const path = `${userId}/${crypto.randomUUID()}.${ext}`;
        const { error } = await supabase.storage
          .from("device-settings-photos")
          .upload(path, file, { contentType: file.type, upsert: false });
        if (error) {
          toast.error(`Upload ${file.name}: ${error.message}`);
          continue;
        }
        added.push({
          storage_path: path,
          previewUrl: URL.createObjectURL(file),
          caption: "",
        });
      }
      setUploads((prev) => [...prev, ...added]);
      setPreviewOrder((prev) => [...prev, ...added.map((a) => `up:${a.storage_path}`)]);
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const removeUpload = async (path: string) => {
    const target = uploads.find((u) => u.storage_path === path);
    if (target) URL.revokeObjectURL(target.previewUrl);
    setUploads((prev) => prev.filter((u) => u.storage_path !== path));
    setPreviewOrder((prev) => prev.filter((k) => k !== `up:${path}`));
    await supabase.storage.from("device-settings-photos").remove([path]);
  };

  const toggleVisitPhoto = (path: string) => {
    const key = `vp:${path}`;
    setSelectedVisitPhotos((prev) => {
      const next = new Set(prev);
      if (next.has(path)) next.delete(path);
      else next.add(path);
      return next;
    });
    setPreviewOrder((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key],
    );
  };

  const reorderPreview = (fromKey: string, toKey: string) => {
    if (fromKey === toKey) return;
    setPreviewOrder((prev) => {
      const from = prev.indexOf(fromKey);
      const to = prev.indexOf(toKey);
      if (from < 0 || to < 0) return prev;
      const next = prev.slice();
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      return next;
    });
  };

  const validatedParams = useMemo(() => {
    const schema = buildParamsSchema(kind);
    // Konwertuj puste stringi na undefined, liczby z inputów na number
    const parsed: Record<string, unknown> = {};
    for (const f of preset.fields) {
      const raw = params[f.key];
      if (raw === undefined || raw === "") continue;
      parsed[f.key] = f.type === "number" ? Number(raw) : raw;
    }
    const res = schema.safeParse(parsed);
    return res.success ? { ok: true as const, value: res.data } : { ok: false as const, error: res.error };
  }, [params, preset, kind]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validatedParams.ok) {
      toast.error("Sprawdź wartości pól.", {
        description: validatedParams.error.issues[0]?.message,
      });
      return;
    }
    setSubmitting(true);
    try {
      const photos: CreateEntryInput["photos"] = [];
      // Zachowaj kolejność z panelu „Do zapisania".
      for (const key of previewOrder) {
        if (key.startsWith("up:")) {
          const path = key.slice(3);
          const u = uploads.find((it) => it.storage_path === path);
          if (!u) continue;
          photos.push({ storage_path: u.storage_path, caption: u.caption || undefined });
        } else if (key.startsWith("vp:")) {
          const path = key.slice(3);
          if (!selectedVisitPhotos.has(path)) continue;
          const ref = visitPhotos.find((p) => p.path === path);
          if (!ref) continue;
          photos.push({
            visit_photo_ref: {
              visit_id: ref.visit_id,
              path: ref.path,
              thumb_path: ref.thumb_path,
            },
          });
        }
      }
      const res = await create({
        data: {
          device_kind: kind,
          device_label: deviceLabel.trim() || undefined,
          visit_id: visitId,
          params: validatedParams.value as Record<string, unknown>,
          description: description.trim() || undefined,
          photos,
        },
      });
      toast.success("Wpis zapisany w historii.");
      // reset
      setDeviceLabel("");
      setDescription("");
      setParams({});
      uploads.forEach((u) => URL.revokeObjectURL(u.previewUrl));
      setUploads([]);
      setSelectedVisitPhotos(new Set());
      setPreviewOrder([]);
      onCreated?.(res.id);
    } catch (err) {
      toast.error("Nie udało się zapisać wpisu.", {
        description: (err as Error).message?.slice(0, 200),
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-5 rounded-2xl border bg-card p-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="dse-kind">Urządzenie</Label>
          <Select value={kind} onValueChange={(v) => setKind(v as DeviceKind)}>
            <SelectTrigger id="dse-kind">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {listDeviceKinds().map((k) => (
                <SelectItem key={k} value={k}>
                  {DEVICE_PRESETS[k].label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className="mt-1 text-xs text-muted-foreground">{preset.description}</p>
        </div>
        <div>
          <Label htmlFor="dse-label">Etykieta (opcjonalna)</Label>
          <Input
            id="dse-label"
            value={deviceLabel}
            onChange={(e) => setDeviceLabel(e.target.value.slice(0, 120))}
            placeholder="np. CL300 #2 — protokół naczyniowy"
          />
        </div>
      </div>

      <fieldset className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <legend className="col-span-full text-sm font-medium">Parametry</legend>
        {preset.fields.map((f) => {
          const id = `dse-${kind}-${f.key}`;
          if (f.type === "select") {
            return (
              <div key={f.key}>
                <Label htmlFor={id}>{f.label}</Label>
                <Select
                  value={params[f.key] ?? ""}
                  onValueChange={(v) => setParams((p) => ({ ...p, [f.key]: v }))}
                >
                  <SelectTrigger id={id}>
                    <SelectValue placeholder="—" />
                  </SelectTrigger>
                  <SelectContent>
                    {f.options.map((o) => (
                      <SelectItem key={o} value={o}>
                        {o}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            );
          }
          return (
            <div key={f.key}>
              <Label htmlFor={id}>
                {f.label}
                {f.type === "number" && f.unit ? (
                  <span className="ml-1 text-xs text-muted-foreground">[{f.unit}]</span>
                ) : null}
              </Label>
              <Input
                id={id}
                type={f.type === "number" ? "number" : "text"}
                inputMode={f.type === "number" ? "decimal" : "text"}
                step={f.type === "number" ? f.step : undefined}
                min={f.type === "number" ? f.min : undefined}
                max={f.type === "number" ? f.max : undefined}
                value={params[f.key] ?? ""}
                onChange={(e) => setParams((p) => ({ ...p, [f.key]: e.target.value }))}
              />
            </div>
          );
        })}
      </fieldset>

      <div>
        <Label htmlFor="dse-desc">Opis / obserwacje</Label>
        <Textarea
          id="dse-desc"
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value.slice(0, 4000))}
          placeholder="Cel zabiegu, reakcja skóry, uwagi…"
        />
        <p className="mt-1 text-xs text-muted-foreground">{description.length}/4000</p>
      </div>

      {/* Upload nowych zdjęć */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label>Zdjęcia (upload)</Label>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading || uploads.length >= MAX_FILES}
          >
            {uploading ? (
              <Loader2 className="mr-1 h-3.5 w-3.5 animate-spin" />
            ) : (
              <Upload className="mr-1 h-3.5 w-3.5" />
            )}
            Wgraj plik
          </Button>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          multiple
          className="hidden"
          onChange={(e) => void handleFiles(e.target.files)}
        />
        {uploads.length === 0 ? (
          <p className="text-xs text-muted-foreground">PNG/JPEG/WEBP, do 8 MB. Maks. {MAX_FILES} plików.</p>
        ) : (
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
            {uploads.map((u) => (
              <li key={u.storage_path} className="relative rounded-lg border bg-background p-1">
                <img
                  src={u.previewUrl}
                  alt=""
                  className="h-24 w-full rounded object-cover"
                  draggable={false} loading="lazy" decoding="async"
                />
                <Input
                  className="mt-1 h-7 text-xs"
                  placeholder="Podpis (opcjonalnie)"
                  value={u.caption}
                  onChange={(e) =>
                    setUploads((prev) =>
                      prev.map((it) =>
                        it.storage_path === u.storage_path
                          ? { ...it, caption: e.target.value.slice(0, 200) }
                          : it,
                      ),
                    )
                  }
                />
                <button
                  type="button"
                  onClick={() => void removeUpload(u.storage_path)}
                  className="absolute -right-1 -top-1 rounded-full bg-destructive p-1 text-destructive-foreground shadow"
                  aria-label="Usuń"
                >
                  <X className="h-3 w-3" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Wybór istniejących zdjęć wizyty */}
      {visitPhotos.length > 0 && (
        <div className="space-y-2">
          <Label>Powiąż istniejące zdjęcia wizyty</Label>
          <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
            {visitPhotos.map((p) => {
              const selected = selectedVisitPhotos.has(p.path);
              return (
                <li key={p.path}>
                  <button
                    type="button"
                    onClick={() => toggleVisitPhoto(p.path)}
                    className={`relative block w-full overflow-hidden rounded-lg border-2 transition ${
                      selected
                        ? "border-primary ring-2 ring-primary/40"
                        : "border-transparent hover:border-muted-foreground/40"
                    }`}
                    aria-pressed={selected}
                  >
                    {p.thumbUrl ? (
                      <img src={p.thumbUrl} alt="" className="h-20 w-full object-cover" loading="lazy" decoding="async" />
                    ) : (
                      <div className="flex h-20 w-full items-center justify-center bg-muted text-[10px] text-muted-foreground">
                        {p.path.split("/").pop()}
                      </div>
                    )}
                    {selected && (
                      <span className="absolute right-1 top-1 rounded-full bg-primary px-1.5 py-0.5 text-[10px] font-semibold text-primary-foreground">
                        ✓
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* Wspólny podgląd „do zapisania" z drag & drop */}
      {previewOrder.length > 0 && (
        <div className="space-y-2 rounded-xl border border-dashed bg-muted/30 p-3">
          <div className="flex items-center justify-between gap-2">
            <Label className="text-sm">Do zapisania ({previewOrder.length})</Label>
            <div className="flex items-center gap-2">
              <p className="hidden text-xs text-muted-foreground sm:block">
                Przeciągnij · numer = pozycja · ✕ usuwa
              </p>
              <Button
                type="button"
                size="sm"
                variant={tuningOpen ? "secondary" : "ghost"}
                onClick={() => setTuningOpen((v) => !v)}
                aria-expanded={tuningOpen}
                aria-controls="drag-tuning-panel"
              >
                Tuning drag
              </Button>
            </div>
          </div>

          {tuningOpen && (
            <div
              id="drag-tuning-panel"
              className="grid gap-3 rounded-lg border bg-background/60 p-3 sm:grid-cols-2"
            >
              <div className="space-y-1">
                <div className="flex items-baseline justify-between">
                  <Label htmlFor="tuning-longpress" className="text-xs font-medium">
                    Long-press
                  </Label>
                  <span className="text-xs tabular-nums text-muted-foreground">
                    {liveLongPressMs} ms
                  </span>
                </div>
                <input
                  id="tuning-longpress"
                  type="range"
                  min={0}
                  max={1200}
                  step={25}
                  value={liveLongPressMs}
                  onChange={(e) => setLiveLongPressMs(Number(e.target.value))}
                  className="w-full accent-primary"
                />
                <p className="text-[11px] text-muted-foreground">
                  0 = natychmiast, &gt; 600 ms = wymaga długiego przytrzymania.
                </p>
              </div>
              <div className="space-y-1">
                <div className="flex items-baseline justify-between">
                  <Label htmlFor="tuning-cancel" className="text-xs font-medium">
                    Próg anulowania
                  </Label>
                  <span className="text-xs tabular-nums text-muted-foreground">
                    {liveCancelMovePx} px
                  </span>
                </div>
                <input
                  id="tuning-cancel"
                  type="range"
                  min={0}
                  max={40}
                  step={1}
                  value={liveCancelMovePx}
                  onChange={(e) => setLiveCancelMovePx(Number(e.target.value))}
                  className="w-full accent-primary"
                />
                <p className="text-[11px] text-muted-foreground">
                  Ruch palca powyżej tej wartości przed startem przerwie long-press.
                </p>
              </div>
              <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-2 border-t pt-2">
                <p className="text-[11px] text-muted-foreground">
                  Domyślnie: {baseTuning.longPressMs} ms / {baseTuning.cancelMovePx} px ·
                  zmiany działają od razu na uchwycie „grip".
                </p>
                <div className="flex flex-wrap items-center gap-1">
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={async () => {
                      const json = JSON.stringify(
                        { longPressMs: liveLongPressMs, cancelMovePx: liveCancelMovePx },
                        null,
                        2,
                      );
                      try {
                        await navigator.clipboard.writeText(json);
                        toast.success("Skopiowano JSON do schowka.");
                      } catch {
                        // fallback — pokaż JSON w prompt do ręcznego skopiowania
                        window.prompt("Skopiuj JSON ręcznie:", json);
                      }
                    }}
                  >
                    Eksport (schowek)
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      const blob = new Blob(
                        [
                          JSON.stringify(
                            { longPressMs: liveLongPressMs, cancelMovePx: liveCancelMovePx },
                            null,
                            2,
                          ),
                        ],
                        { type: "application/json" },
                      );
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement("a");
                      a.href = url;
                      a.download = "drag-tuning.json";
                      document.body.appendChild(a);
                      a.click();
                      a.remove();
                      URL.revokeObjectURL(url);
                    }}
                  >
                    Pobierz .json
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={async () => {
                      let raw: string | null = null;
                      try {
                        raw = await navigator.clipboard.readText();
                      } catch {
                        /* brak permission — przejdź do prompt */
                      }
                      if (!raw) raw = window.prompt("Wklej JSON z ustawieniami:") ?? "";
                      applyTuningJson(raw);
                    }}
                  >
                    Import
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() => tuningFileInputRef.current?.click()}
                  >
                    Import z pliku
                  </Button>
                  <input
                    ref={tuningFileInputRef}
                    type="file"
                    accept="application/json,.json"
                    className="hidden"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      e.target.value = "";
                      if (!file) return;
                      try {
                        const text = await file.text();
                        applyTuningJson(text);
                      } catch (err) {
                        toast.error("Nie udało się odczytać pliku.", {
                          description: (err as Error).message?.slice(0, 200),
                        });
                      }
                    }}
                  />

                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      setLiveLongPressMs(baseTuning.longPressMs);
                      setLiveCancelMovePx(baseTuning.cancelMovePx);
                      clearPersistedTuning();
                    }}
                  >
                    Reset
                  </Button>
                </div>
              </div>
            </div>
          )}
          <ul
            className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6"
            onDragOver={(e) => e.preventDefault()}
          >
            {previewOrder.map((key, idx) => {
              const isUpload = key.startsWith("up:");
              const path = key.slice(3);
              const upload = isUpload
                ? uploads.find((u) => u.storage_path === path)
                : undefined;
              const visit = !isUpload
                ? visitPhotos.find((p) => p.path === path)
                : undefined;
              if (isUpload && !upload) return null;
              if (!isUpload && !selectedVisitPhotos.has(path)) return null;
              const isDragged = dragKey === key;
              const isOver = dragOverKey === key && dragKey !== key;
              const draggedIdx = dragKey ? previewOrder.indexOf(dragKey) : -1;
              const insertBefore = isOver && draggedIdx > idx;
              const insertAfter = isOver && draggedIdx >= 0 && draggedIdx < idx;
              return (
                <li
                  key={key}
                  draggable
                  onDragStart={(e) => {
                    setDragKey(key);
                    e.dataTransfer.effectAllowed = "move";
                    e.dataTransfer.setData("text/plain", key);
                    lastClientY.current = e.clientY;
                    startAutoScroll();
                  }}
                  onDragEnter={() => setDragOverKey(key)}
                  onDragOver={(e) => {
                    e.preventDefault();
                    e.dataTransfer.dropEffect = "move";
                  }}
                  onDragLeave={(e) => {
                    if (e.currentTarget === e.target) setDragOverKey(null);
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    const from = e.dataTransfer.getData("text/plain") || dragKey;
                    if (from) reorderPreview(from, key);
                    setDragKey(null);
                    setDragOverKey(null);
                    stopAutoScroll();
                  }}
                  onDragEnd={() => {
                    setDragKey(null);
                    setDragOverKey(null);
                    stopAutoScroll();
                  }}
                  className={`relative cursor-grab overflow-visible rounded-lg border bg-background transition-all duration-150 active:cursor-grabbing ${
                    isDragged
                      ? "scale-95 rotate-1 opacity-30 ring-2 ring-primary/60 shadow-lg"
                      : isOver
                        ? "scale-[1.03] ring-2 ring-primary shadow-md"
                        : "hover:ring-1 hover:ring-muted-foreground/40"
                  }`}
                  aria-grabbed={isDragged}
                  data-drag-key={key}
                >
                  {/* Wskaźniki miejsca docelowego (linie wstawienia) */}
                  {insertBefore && (
                    <span className="pointer-events-none absolute -left-1.5 top-0 bottom-0 w-1 rounded-full bg-primary shadow-[0_0_8px] shadow-primary/60" />
                  )}
                  {insertAfter && (
                    <span className="pointer-events-none absolute -right-1.5 top-0 bottom-0 w-1 rounded-full bg-primary shadow-[0_0_8px] shadow-primary/60" />
                  )}
                  <div className="overflow-hidden rounded-md">
                    {isUpload && upload ? (
                      <img
                        src={upload.previewUrl}
                        alt=""
                        loading="eager"
                        decoding="async"
                        className="h-20 w-full object-cover"
                        draggable={false}
                      />
                    ) : (() => {
                      const thumbSrc = (!isUpload ? resolvedThumbs[path] : undefined) ?? visit?.thumbUrl;
                      return thumbSrc ? (
                        <img
                          src={thumbSrc}
                          alt=""
                          loading="eager"
                          decoding="async"
                          className="h-20 w-full object-cover"
                          draggable={false}
                        />
                      ) : (
                        <div className="flex h-20 w-full items-center justify-center bg-muted text-[10px] text-muted-foreground">
                          {path.split("/").pop()}
                        </div>
                      );
                    })()}
                  </div>
                  {/* Numer pozycji */}
                  <span
                    className={`absolute -left-1.5 -top-1.5 flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold tabular-nums shadow ring-2 ring-background ${
                      isDragged
                        ? "bg-primary text-primary-foreground"
                        : "bg-foreground text-background"
                    }`}
                    aria-label={`Pozycja ${idx + 1}`}
                  >
                    {idx + 1}
                  </span>
                  <span
                    className={`absolute left-7 top-1 rounded px-1.5 py-0.5 text-[10px] font-medium ${
                      isUpload
                        ? "bg-emerald-600/90 text-white"
                        : "bg-primary/90 text-primary-foreground"
                    }`}
                  >
                    {isUpload ? "upload" : "wizyta"}
                  </span>
                  <button
                    type="button"
                    onPointerDown={(e) => startPointerDrag(e, key)}
                    onContextMenu={(e) => e.preventDefault()}
                    className={`absolute bottom-1 left-1 flex h-7 w-7 touch-none items-center justify-center rounded-md shadow-sm ring-1 transition-colors ${
                      pendingDragKey === key
                        ? "scale-110 bg-primary/20 text-primary ring-primary animate-pulse"
                        : "bg-background/90 text-muted-foreground ring-border active:bg-primary/20 active:text-primary"
                    }`}
                    aria-label="Uchwyt do przeciągania — przytrzymaj, aby przeciągnąć"
                    title="Przytrzymaj, aby zacząć przeciąganie"
                    style={{ touchAction: "none" }}
                  >
                    <GripVertical className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      isUpload ? void removeUpload(path) : toggleVisitPhoto(path)
                    }
                    className="absolute -right-1 -top-1 rounded-full bg-destructive p-1 text-destructive-foreground shadow"
                    aria-label={isUpload ? "Usuń upload" : "Odepnij zdjęcie wizyty"}
                  >
                    <X className="h-3 w-3" />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <div className="flex items-center justify-end gap-2 border-t pt-3">
        {uploads.length > 0 && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => {
              uploads.forEach((u) => {
                URL.revokeObjectURL(u.previewUrl);
                void supabase.storage.from("device-settings-photos").remove([u.storage_path]);
              });
              setUploads([]);
            }}
          >
            <Trash2 className="mr-1 h-3.5 w-3.5" /> Wyczyść uploady
          </Button>
        )}
        <Button type="submit" disabled={submitting || uploading}>
          {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Zapisz w historii
        </Button>
      </div>
    </form>
  );
}
