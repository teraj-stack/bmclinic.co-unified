import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import QRCode from "qrcode";
import { supabase } from "@/integrations/supabase/client";
import { ALLOWED_PHOTO_ACCEPT, isAllowedPhotoType } from "@/lib/photo-types";
import { isThumbPath, thumbPathFor } from "@/lib/image-processing";
import { uploadProcessedPhoto } from "@/lib/photo-upload";
import { getCachedSignedUrl } from "@/lib/signed-url-cache";
import type { PlasmaParams } from "@/lib/plasma.functions";

export const Route = createFileRoute("/_authenticated/plasma-visits/$id")({
  component: PlasmaVisitDetail,
});

interface VisitRow {
  id: string;
  client_name: string;
  client_notes: string | null;
  created_at: string;
  parameters: PlasmaParams | null;
  share_token: string;
}

interface PhotoItem {
  name: string;
  path: string;
  url: string;
  thumbUrl?: string;
  category: "device" | "skin";
}


const AREA_LABELS: Record<string, string> = {
  acne: "Trądzik",
  collagen: "Kolagen",
  repair: "Naprawa",
  pigmentation: "Przebarwienia",
  other: "Inne",
};

function PlasmaVisitDetail() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const [visit, setVisit] = useState<VisitRow | null>(null);
  const [loading, setLoading] = useState(true);
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const [publicUrl, setPublicUrl] = useState<string>("");

  useEffect(() => {
    void (async () => {
      const { data } = await supabase
        .from("visits")
        .select("id, client_name, client_notes, created_at, parameters, share_token")
        .eq("id", id)
        .maybeSingle();
      setVisit(data as unknown as VisitRow | null);
      setLoading(false);
    })();
  }, [id]);

  useEffect(() => {
    if (typeof window === "undefined" || !visit?.share_token) return;
    const url = `${window.location.origin}/p/${id}/${visit.share_token}`;
    setPublicUrl(url);
    void QRCode.toDataURL(url, {
      width: 320,
      margin: 1,
      color: { dark: "#000000", light: "#ffffff" },
    }).then(setQrDataUrl);
  }, [id, visit?.share_token]);

  if (loading) return <main className="p-12 text-center text-sm text-muted-foreground">Ładowanie…</main>;
  if (!visit || visit.parameters?.device !== "plasma") {
    return (
      <main className="p-12 text-center text-sm text-muted-foreground">
        Karta nie istnieje.{" "}
        <Link to="/plasma-visits" className="text-primary underline">
          ← Lista
        </Link>
      </main>
    );
  }

  const p = visit.parameters ?? {};

  return (
    <main className="mx-auto max-w-2xl px-4 py-8 pb-32">
      <button
        onClick={() => navigate({ to: "/plasma-visits" })}
        className="text-xs text-muted-foreground hover:text-primary"
      >
        ← Lista kart Plasma
      </button>

      <h1 className="mt-2 font-display text-2xl gold-gradient">{visit.client_name}</h1>
      <p className="mt-1 text-xs text-muted-foreground">
        Plasma Fusion · {new Date(visit.created_at).toLocaleString("pl-PL")}
      </p>

      {/* QR section */}
      <section className="mt-6 rounded-lg border-2 border-primary/40 bg-primary/5 p-4">
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-start">
          {qrDataUrl ? (
            <img
              src={qrDataUrl}
              alt="Kod QR karty pacjenta"
              className="h-40 w-40 rounded-md bg-white p-2 shadow" loading="lazy" decoding="async"
            />
          ) : (
            <div className="h-40 w-40 animate-pulse rounded-md bg-muted" />
          )}
          <div className="flex-1 text-center sm:text-left">
            <div className="text-xs uppercase tracking-wide text-primary">Karta klienta · QR</div>
            <p className="mt-1 text-sm text-foreground">
              Zeskanuj kod, aby otworzyć publiczną kartę zabiegu (bez logowania).
            </p>
            <a
              href={publicUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-block break-all text-xs text-primary underline-offset-4 hover:underline"
            >
              {publicUrl}
            </a>
            <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
              <button
                onClick={() => {
                  void navigator.clipboard.writeText(publicUrl);
                  toast.success("Skopiowano link");
                }}
                className="rounded-md border border-border bg-background px-3 py-1.5 text-xs hover:bg-muted/40"
              >
                Kopiuj link
              </button>
              {qrDataUrl && (
                <a
                  href={qrDataUrl}
                  download={`karta-${visit.client_name.replace(/\s+/g, "_")}.png`}
                  className="rounded-md border border-border bg-background px-3 py-1.5 text-xs hover:bg-muted/40"
                >
                  Pobierz QR
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Parameters summary */}
      <section className="mt-5 rounded-lg border border-border bg-card p-4">
        <h2 className="font-display text-base">Parametry zabiegu</h2>
        <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
          <Row k="Tryb" v={p.mode === "body" ? "Ciało" : p.mode === "face" ? "Twarz" : "—"} />
          <Row k="Intensywność" v={p.intensity ? `${p.intensity}/10` : "—"} />
          <Row k="Przejść" v={p.passes ?? "—"} />
          <Row k="Czas" v={p.duration_min ? `${p.duration_min} min` : "—"} />
          <Row k="Sonoforeza" v={p.sonoforesis ? "Tak" : "Nie"} />
          <Row k="LADD" v={p.ladd?.performed ? "Tak" : "Nie"} highlight={p.ladd?.performed} />
        </dl>
        {p.areas && p.areas.length > 0 && (
          <div className="mt-3">
            <div className="text-xs uppercase tracking-wide text-muted-foreground">Obszary</div>
            <div className="mt-1 flex flex-wrap gap-1.5">
              {p.areas.map((a) => (
                <span key={a} className="rounded-full bg-muted px-2.5 py-0.5 text-xs">
                  {AREA_LABELS[a] ?? a}
                </span>
              ))}
            </div>
          </div>
        )}
        {p.cosmetics && (
          <div className="mt-3">
            <div className="text-xs uppercase tracking-wide text-muted-foreground">Kosmetyki</div>
            <p className="mt-1 text-sm">{p.cosmetics}</p>
          </div>
        )}
        {p.ladd?.performed && p.ladd?.notes && (
          <div className="mt-3 rounded-md bg-primary/10 p-3">
            <div className="text-xs uppercase tracking-wide text-primary">LADD — notatki</div>
            <p className="mt-1 text-sm">{p.ladd.notes}</p>
          </div>
        )}
        {p.notes && (
          <div className="mt-3">
            <div className="text-xs uppercase tracking-wide text-muted-foreground">Notatki z zabiegu</div>
            <p className="mt-1 whitespace-pre-wrap text-sm">{p.notes}</p>
          </div>
        )}
      </section>

      {visit.client_notes && (
        <section className="mt-3 rounded-lg border border-dashed border-border bg-card/60 p-4">
          <div className="text-xs uppercase tracking-wide text-muted-foreground">
            Notatki kliniczne (wewnętrzne)
          </div>
          <p className="mt-2 whitespace-pre-wrap text-sm text-foreground">{visit.client_notes}</p>
        </section>
      )}

      <PhotosSection visitId={id} />
    </main>
  );
}

function Row({ k, v, highlight }: { k: string; v: React.ReactNode; highlight?: boolean }) {
  return (
    <>
      <dt className="text-xs uppercase tracking-wide text-muted-foreground">{k}</dt>
      <dd className={`text-sm font-medium ${highlight ? "text-primary" : "text-foreground"}`}>{v}</dd>
    </>
  );
}

function PhotosSection({ visitId }: { visitId: string }) {
  const [photos, setPhotos] = useState<PhotoItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState<"skin" | "device" | null>(null);
  const skinInput = useRef<HTMLInputElement>(null);
  const deviceInput = useRef<HTMLInputElement>(null);

  const load = async () => {
    setLoading(true);
    const all: PhotoItem[] = [];
    for (const cat of ["skin", "device"] as const) {
      const prefix = `${visitId}/${cat}`;
      const { data } = await supabase.storage.from("visit-photos").list(prefix, {
        sortBy: { column: "created_at", order: "desc" },
      });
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
            url: signedUrl,
            thumbUrl: thumbUrl ?? undefined,
            category: cat,
          });
        }
      }
    }
    setPhotos(all);
    setLoading(false);
  };

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visitId]);

  const handleFiles = async (cat: "skin" | "device", files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(cat);
    let ok = 0;
    for (const file of Array.from(files)) {
      if (!isAllowedPhotoType(file.type)) {
        toast.error("Pominięto plik", { description: `${file.name} — dozwolone: JPG, PNG, WEBP, HEIC` });
        continue;
      }
      if (file.size > 10 * 1024 * 1024) {
        toast.error("Plik za duży", { description: `${file.name} > 10 MB` });
        continue;
      }
      try {
        await uploadProcessedPhoto({
          bucket: "visit-photos",
          prefix: `${visitId}/${cat}`,
          file,
        });
        ok++;
      } catch (error) {
        console.error("plasma photo upload failed", error);
        toast.error("Błąd przesyłania", { description: "Spróbuj ponownie." });
      }
    }
    setUploading(null);
    if (ok > 0) {
      toast.success(`Wysłano ${ok} ${ok === 1 ? "zdjęcie" : "zdjęć"}`);
      await load();
    }
  };

  const handleDelete = async (photo: PhotoItem) => {
    if (!confirm("Usunąć zdjęcie?")) return;
    const targets = [photo.path, thumbPathFor(photo.path)];
    const { error } = await supabase.storage.from("visit-photos").remove(targets);
    if (error) {
      console.error("plasma photo delete failed", error);
      toast.error("Nie usunięto", { description: "Spróbuj ponownie." });
    } else {
      setPhotos((p) => p.filter((x) => x.path !== photo.path));
    }
  };

  const renderGroup = (cat: "skin" | "device", label: string, hint: string, ref: React.RefObject<HTMLInputElement | null>) => {
    const items = photos.filter((p) => p.category === cat);
    const isUploading = uploading === cat;
    return (
      <div>
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="text-xs uppercase tracking-wide text-muted-foreground">{label}</div>
            <div className="text-[11px] text-muted-foreground/80">{hint}</div>
          </div>
          <button
            onClick={() => ref.current?.click()}
            disabled={uploading !== null}
            className="rounded-md border border-border bg-background px-3 py-2 text-xs font-medium hover:bg-muted/40 disabled:opacity-50"
          >
            {isUploading ? "Wysyłanie…" : "+ Zrób / dodaj zdjęcie"}
          </button>
          <input
            ref={ref}
            type="file"
            accept={ALLOWED_PHOTO_ACCEPT}
            multiple
            capture="environment"
            className="hidden"
            onChange={(e) => {
              void handleFiles(cat, e.target.files);
              e.target.value = "";
            }}
          />
        </div>
        {items.length > 0 ? (
          <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
            {items.map((ph) => (
              <div key={ph.path} className="group relative aspect-square overflow-hidden rounded-md border border-border bg-muted">
                <img src={ph.thumbUrl ?? ph.url} alt="" className="h-full w-full object-cover" loading="lazy" decoding="async" />
                <button
                  onClick={() => void handleDelete(ph)}
                  className="absolute right-1 top-1 rounded-md bg-background/90 px-2 py-1 text-[10px] font-medium text-destructive"
                  aria-label="Usuń"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-3 rounded-md border border-dashed border-border bg-background/40 p-4 text-center text-xs text-muted-foreground">
            Brak zdjęć — dodaj pierwsze z aparatu telefonu
          </p>
        )}
      </div>
    );
  };

  return (
    <section className="mt-8">
      <h2 className="font-display text-lg">Zdjęcia</h2>
      {loading ? (
        <p className="mt-3 text-sm text-muted-foreground">Ładowanie…</p>
      ) : (
        <div className="mt-4 space-y-6">
          {renderGroup("skin", "Skóra pacjenta", "Widoczne na karcie publicznej", skinInput)}
          {renderGroup("device", "Ustawienia urządzenia", "Tylko do wglądu wewnętrznego", deviceInput)}
        </div>
      )}
    </section>
  );
}
