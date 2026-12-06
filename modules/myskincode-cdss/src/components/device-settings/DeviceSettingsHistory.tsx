/**
 * Lista wpisów historii ustawień urządzeń.
 *
 * Renderuje karty wpisów z parametrami (z presetu), opisem oraz miniaturkami
 * powiązanych zdjęć — uploadowane są podpisywane przez storage signed URL,
 * a referencje do zdjęć wizyt podlinkowują do bucketu `visit-photos`.
 */
import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { Loader2, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { getCachedSignedUrl } from "@/lib/signed-url-cache";
import { DEVICE_PRESETS, type DeviceKind } from "@/lib/device-presets";
import {
  deleteDeviceSettingsEntry,
  listDeviceSettingsEntries,
} from "@/lib/device-settings.functions";

type PhotoRow = {
  id: string;
  storage_path: string | null;
  visit_photo_ref: { visit_id?: string; path?: string; thumb_path?: string } | null;
  caption: string | null;
  sort_order: number;
};

type EntryRow = {
  id: string;
  visit_id: string | null;
  device_kind: DeviceKind;
  device_label: string | null;
  params: Record<string, unknown> | null;
  description: string | null;
  created_at: string;
  device_settings_photos: PhotoRow[];
};

type Props = {
  /** Filtruj do jednej wizyty (widok wbudowany w kartę wizyty). */
  visitId?: string;
  /** Sygnał zewnętrzny do refetchu (np. po dodaniu wpisu z formularza). */
  refreshKey?: number;
};

export function DeviceSettingsHistory({ visitId, refreshKey = 0 }: Props) {
  const [entries, setEntries] = useState<EntryRow[]>([]);
  const [photoUrls, setPhotoUrls] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const list = useServerFn(listDeviceSettingsEntries);
  const remove = useServerFn(deleteDeviceSettingsEntry);

  const load = async () => {
    setLoading(true);
    try {
      const res = await list({ data: { visit_id: visitId, limit: 100 } });
      const rows = (res.entries ?? []) as unknown as EntryRow[];
      setEntries(rows);

      // Resolve URL dla wszystkich zdjęć (uploadowanych i referencji).
      const urlMap: Record<string, string> = {};
      await Promise.all(
        rows.flatMap((entry) =>
          entry.device_settings_photos.map(async (ph) => {
            if (ph.storage_path) {
              const url = await getCachedSignedUrl("device-settings-photos", ph.storage_path);
              if (url) urlMap[ph.id] = url;
            } else if (ph.visit_photo_ref?.path) {
              const path = ph.visit_photo_ref.thumb_path ?? ph.visit_photo_ref.path;
              const url = await getCachedSignedUrl("visit-photos", path);
              if (url) urlMap[ph.id] = url;
            }
          }),
        ),
      );
      setPhotoUrls(urlMap);
    } catch (e) {
      toast.error("Nie udało się wczytać historii.", {
        description: (e as Error).message?.slice(0, 200),
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visitId, refreshKey]);

  const onDelete = async (id: string) => {
    try {
      await remove({ data: { id } });
      toast.success("Wpis usunięty.");
      setEntries((prev) => prev.filter((e) => e.id !== id));
    } catch (e) {
      toast.error("Nie udało się usunąć wpisu.", {
        description: (e as Error).message?.slice(0, 200),
      });
    }
  };

  if (loading) {
    return (
      <div className="flex items-center gap-2 rounded-2xl border bg-card p-5 text-sm text-muted-foreground">
        <Loader2 className="h-4 w-4 animate-spin" /> Wczytywanie historii…
      </div>
    );
  }

  if (entries.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed bg-card p-6 text-center text-sm text-muted-foreground">
        Brak wpisów w historii.
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {entries.map((entry) => {
        const preset = DEVICE_PRESETS[entry.device_kind];
        const params = (entry.params ?? {}) as Record<string, unknown>;
        return (
          <li key={entry.id} className="rounded-2xl border bg-card p-4">
            <header className="mb-3 flex flex-wrap items-start justify-between gap-2">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="secondary">{preset.label}</Badge>
                  {entry.device_label && (
                    <span className="text-sm font-medium">{entry.device_label}</span>
                  )}
                  {entry.visit_id && (
                    <Badge variant="outline" className="text-[10px]">
                      wizyta {entry.visit_id.slice(0, 8)}
                    </Badge>
                  )}
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {new Date(entry.created_at).toLocaleString("pl-PL")}
                </p>
              </div>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="ghost" size="sm" aria-label="Usuń wpis">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Usunąć wpis?</AlertDialogTitle>
                    <AlertDialogDescription>
                      Wpis i powiązane uploady zdjęć zostaną trwale usunięte. Referencje do
                      zdjęć wizyt pozostaną nienaruszone.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Anuluj</AlertDialogCancel>
                    <AlertDialogAction onClick={() => void onDelete(entry.id)}>
                      Usuń
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </header>

            {/* Parametry */}
            <dl className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs sm:grid-cols-3 md:grid-cols-4">
              {preset.fields.map((f) => {
                const v = params[f.key];
                if (v === undefined || v === null || v === "") return null;
                const unit = f.type === "number" && f.unit ? ` ${f.unit}` : "";
                return (
                  <div key={f.key} className="flex flex-col">
                    <dt className="text-[10px] uppercase tracking-wide text-muted-foreground">
                      {f.label}
                    </dt>
                    <dd className="font-medium">
                      {String(v)}
                      {unit}
                    </dd>
                  </div>
                );
              })}
            </dl>

            {entry.description && (
              <p className="mt-3 whitespace-pre-wrap rounded-lg bg-muted/40 p-3 text-sm">
                {entry.description}
              </p>
            )}

            {entry.device_settings_photos.length > 0 && (
              <ul className="mt-3 flex flex-wrap gap-2">
                {entry.device_settings_photos
                  .slice()
                  .sort((a, b) => a.sort_order - b.sort_order)
                  .map((ph) => {
                    const src = photoUrls[ph.id];
                    const isRef = !!ph.visit_photo_ref;
                    return (
                      <li key={ph.id} className="relative">
                        {src ? (
                          <img
                            src={src}
                            alt={ph.caption ?? ""}
                            className="h-20 w-20 rounded-lg border object-cover"
                            loading="lazy" decoding="async"
                          />
                        ) : (
                          <div className="flex h-20 w-20 items-center justify-center rounded-lg border bg-muted text-[10px] text-muted-foreground">
                            …
                          </div>
                        )}
                        {isRef && (
                          <span className="absolute left-1 top-1 rounded bg-black/60 px-1 py-0.5 text-[9px] font-medium text-white">
                            wizyta
                          </span>
                        )}
                        {ph.caption && (
                          <span className="absolute inset-x-0 bottom-0 truncate rounded-b-lg bg-black/60 px-1 py-0.5 text-[10px] text-white">
                            {ph.caption}
                          </span>
                        )}
                      </li>
                    );
                  })}
              </ul>
            )}
          </li>
        );
      })}
    </ul>
  );
}
