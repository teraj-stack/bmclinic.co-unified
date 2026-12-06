import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth-context";
import { DEVICES } from "@/lib/msc-devices";
import { refreshDeviceBrands, useDeviceBrands } from "@/hooks/use-device-brands";
import { sanitizeSvg, svgStringToDataUrl } from "@/lib/sanitize-svg";
import {
  MAX_LOGO_BYTES,
  sanitizeBrandName,
  validateLogoFile,
  validateLogoSignature,
} from "@/lib/logo-upload";
import { generateLogoThumbnail } from "@/lib/logo-thumbnail";

export const Route = createFileRoute("/_authenticated/device-brands")({
  component: DeviceBrandsPage,
});

async function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onerror = () => reject(r.error);
    r.onload = () => resolve(r.result as string);
    r.readAsDataURL(file);
  });
}

async function readFileAsText(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onerror = () => reject(r.error);
    r.onload = () => resolve(r.result as string);
    r.readAsText(file);
  });
}



function DeviceBrandsPage() {
  const { isAdmin } = useAuth();
  const overrides = useDeviceBrands();
  const [busyId, setBusyId] = useState<string | null>(null);

  useEffect(() => {
    void refreshDeviceBrands();
  }, []);

  if (!isAdmin) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-12">
        <p className="text-sm text-muted-foreground">Dostęp tylko dla administratora.</p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 pb-32">
      <h1 className="font-display text-2xl gold-gradient">Marki urządzeń</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Domyślnie wszystkie urządzenia są oznaczone marką <strong>Bujok Medical</strong>.
        Wgraj własne logo (PNG/JPG/SVG, max 200 KB) i opcjonalnie zmień nazwę marki, aby
        nadpisać domyślną prezentację karty urządzenia w kreatorach i na stronie /msc.
      </p>

      <ul className="mt-6 space-y-3">
        {DEVICES.map((d) => {
          const ov = overrides[d.id];
          const logoSrc = ov?.logoUrl ?? d.brand?.logoUrl ?? "";
          const brandName = ov?.brandName ?? d.brand?.name ?? "";

          return (
            <li key={d.id} className="rounded-lg border border-border bg-card p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="font-medium text-foreground">{d.name}</div>
                  <div className="text-xs text-muted-foreground">{d.short}</div>
                </div>
                {logoSrc && (
                  <img
                    src={logoSrc}
                    alt={brandName}
                    title={brandName}
                    className="h-8 w-auto shrink-0 rounded bg-background object-contain p-1" loading="lazy" decoding="async"
                  />
                )}
              </div>

              <BrandEditor
                deviceId={d.id}
                currentName={brandName}
                hasOverride={!!ov}
                busy={busyId === d.id}
                setBusy={(b) => setBusyId(b ? d.id : null)}
              />
            </li>
          );
        })}
      </ul>
    </main>
  );
}

function BrandEditor({
  deviceId,
  currentName,
  hasOverride,
  busy,
  setBusy,
}: {
  deviceId: string;
  currentName: string;
  hasOverride: boolean;
  busy: boolean;
  setBusy: (b: boolean) => void;
}) {
  const [name, setName] = useState(currentName);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setName(currentName);
  }, [currentName]);

  const upload = async (file: File) => {
    const v = validateLogoFile(file);
    if (!v.ok) {
      const msg: Record<typeof v.error, { title: string; description?: string }> = {
        "invalid-extension": {
          title: "Nieprawidłowe rozszerzenie",
          description: "Dozwolone: PNG, JPG, WEBP, SVG.",
        },
        "invalid-mime": {
          title: "Nieprawidłowy typ pliku",
          description: "Dozwolone: PNG, JPG, WEBP, SVG.",
        },
        empty: { title: "Pusty plik" },
        "too-large": {
          title: "Plik za duży",
          description: `Maksymalnie ${Math.round(MAX_LOGO_BYTES / 1024)} KB.`,
        },
        "signature-mismatch": {
          title: "Zawartość pliku nie pasuje do typu",
          description: "Plik nie jest prawidłowym PNG/JPG/WEBP.",
        },
      };
      const { title, description } = msg[v.error];
      toast.error(title, description ? { description } : undefined);
      return;
    }
    const { safeName, isSvg } = v;
    setBusy(true);
    try {
      let dataUrl: string;
      if (isSvg) {
        const raw = await readFileAsText(file);
        const clean = sanitizeSvg(raw);
        if (!clean) {
          toast.error("Nieprawidłowy plik SVG", {
            description: "Nie udało się odczytać/zwalidować zawartości.",
          });
          return;
        }
        dataUrl = svgStringToDataUrl(clean);
      } else {
        // sniff magic bytes BEFORE encoding to data URL
        const buf = new Uint8Array(await file.arrayBuffer());
        const sig = validateLogoSignature(file.type, buf);
        if (!sig.ok) {
          toast.error("Zawartość pliku nie pasuje do typu", {
            description: "Plik nie jest prawidłowym PNG/JPG/WEBP.",
          });
          return;
        }
        dataUrl = await fileToDataUrl(file);
      }
      // Miniatura generowana DOPIERO po pełnej walidacji (sygnatura
      // dla rastrów / sanitizeSvg dla SVG). `<img>` ładujący data: URL
      // SVG nie wykonuje skryptów (HTML spec), a wynik to czysty raster —
      // ewentualne ukryte elementy SVG nie trafiają dalej w wykonywalnej formie.
      let thumbDataUrl = dataUrl;
      try {
        thumbDataUrl = await generateLogoThumbnail(dataUrl);
      } catch (thumbErr) {
        // Fallback do oryginału (już zwalidowanego/sanityzowanego) —
        // nigdy nie zapisujemy wejścia, które nie przeszło walidacji.
        console.warn("logo thumbnail generation failed, using sanitized original", thumbErr);
      }
      const cleanName = sanitizeBrandName(name) || "Bujok Medical";
      const { error } = await supabase.from("device_brands").upsert({
        device_id: deviceId,
        brand_name: cleanName,
        logo_data_url: thumbDataUrl,
      });
      if (error) throw error;
      await refreshDeviceBrands();
      toast.success("Logo zapisane", { description: safeName });
    } catch (e) {
      console.error("upload logo failed", e);
      toast.error("Nie zapisano", { description: "Spróbuj ponownie." });
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const saveName = async () => {
    const cleanName = sanitizeBrandName(name);
    if (!cleanName) {
      toast.error("Podaj nazwę marki");
      return;
    }
    setBusy(true);
    try {
      const { error } = await supabase.from("device_brands").upsert({
        device_id: deviceId,
        brand_name: cleanName,
      });
      if (error) throw error;
      await refreshDeviceBrands();
      toast.success("Zapisano nazwę marki");
    } catch (e) {
      console.error("save brand name failed", e);
      toast.error("Nie zapisano", { description: "Spróbuj ponownie." });
    } finally {
      setBusy(false);
    }
  };

  const reset = async () => {
    if (!confirm("Przywrócić domyślną markę (Bujok Medical)?")) return;
    setBusy(true);
    const { error } = await supabase.from("device_brands").delete().eq("device_id", deviceId);
    setBusy(false);
    if (error) {
      console.error("delete brand failed", error);
      toast.error("Nie usunięto");
      return;
    }
    await refreshDeviceBrands();
    toast.success("Przywrócono domyślną markę");
  };

  return (
    <div className="mt-3 flex flex-wrap items-center gap-2">
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Nazwa marki"
        maxLength={80}
        className="min-w-[12rem] flex-1 rounded-md border border-border bg-background px-3 py-2 text-sm"
      />
      <button
        type="button"
        onClick={() => void saveName()}
        disabled={busy || !name.trim()}
        className="rounded-md border border-border px-3 py-2 text-xs disabled:opacity-50"
      >
        Zapisz nazwę
      </button>
      <input
        ref={fileRef}
        type="file"
        accept=".png,.jpg,.jpeg,.webp,.svg,image/png,image/jpeg,image/webp,image/svg+xml"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) void upload(f);
        }}
        disabled={busy}
        className="text-xs"
      />
      {hasOverride && (
        <button
          type="button"
          onClick={() => void reset()}
          disabled={busy}
          className="rounded-md border border-destructive px-3 py-2 text-xs text-destructive disabled:opacity-50"
        >
          Przywróć domyślne
        </button>
      )}
    </div>
  );
}
