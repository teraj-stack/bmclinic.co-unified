import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { z } from "zod";
import Cropper, { type Area } from "react-easy-crop";
import { diagnoseSkin } from "@/lib/skin-diagnose.functions";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { toast } from "sonner";
import { CameraStudio } from "@/components/myskincode/CameraStudio";
import { MobileQrCard } from "@/components/myskincode/MobileQrCard";
import { computeSkinRoiMetrics, type SkinPixelMetrics } from "@/lib/skinPixelMetrics";
import { CameraSession } from "@/components/myskincode/CameraSession";
import { PhotoChecklist } from "@/components/myskincode/PhotoChecklist";
import { MacroKeratinizationConfrontation } from "@/components/myskincode/MacroKeratinizationConfrontation";
import { loadWhiteCardCalibration, type OpticalMscConfrontationResult } from "@/lib/mscOpticalConfrontation";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { uploadProcessedPhoto } from "@/lib/photo-upload";
import { ALLOWED_PHOTO_ACCEPT, isAllowedPhotoType } from "@/lib/photo-types";

type DermPhoto = {
  id: string;
  image_path: string;
  thumb_path: string | null;
  light: string | null;
  note: string | null;
  created_at: string;
  signedUrl?: string;
};

function dataUrlToBlob(dataUrl: string): Blob {
  const [head, b64] = dataUrl.split(",");
  const mime = /data:([^;]+)/.exec(head)?.[1] ?? "image/jpeg";
  const bin = atob(b64);
  const arr = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
  return new Blob([arr], { type: mime });
}

async function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const fr = new FileReader();
    fr.onload = () => resolve(fr.result as string);
    fr.onerror = reject;
    fr.readAsDataURL(blob);
  });
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function csvEscape(v: unknown): string {
  const s = v == null ? "" : String(v);
  return /[",\n;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

const searchSchema = z.object({ scan: z.string().uuid().optional() });




export const Route = createFileRoute("/_authenticated/myskincode-tool")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "MySkinCode — diagnoza skóry z aparatu telefonu" },
      {
        name: "description",
        content:
          "Zrób zdjęcie skóry telefonem, uzupełnij krótką checklistę objawów i otrzymaj wstępne rozpoznanie MSC z linkami do protokołów zabiegowych.",
      },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: MySkinCodeTool,
});

type DiagnosisResult = Awaited<ReturnType<typeof diagnoseSkin>>;

const LOCATIONS = [
  "policzki", "nos", "broda", "czoło", "skronie",
  "okolica oczu", "dekolt", "szyja", "owłosiona skóra głowy",
];
const SYMPTOMS = [
  "łuszczenie", "łojotok / połysk", "grudki", "krosty",
  "teleangiektazje", "flushing", "pieczenie", "ściągnięcie",
  "szorstkość", "zmarszczki statyczne", "wiotkość", "przebarwienia",
];
const TRIGGERS = [
  "słońce", "gorąco", "alkohol", "ostre potrawy", "stres",
  "kosmetyki z alkoholem", "retinoidy", "AHA/BHA", "wysiłek fizyczny",
];

const PROTOCOL_MAP: Record<string, { label: string; to: string; desc: string }[]> = {
  VAS: [
    { label: "CL300 — Nd:YAG 1064 nm Long-Pulse", to: "/cl300", desc: "Zamykanie naczyń + chłodzenie szafirowe" },
    { label: "Plan dla skóry naczyniowej", to: "/_authenticated/vascular-plan/new", desc: "Kreator 5-etapowy MSC" },
    { label: "LED PBM 630 / 850 nm", to: "/led", desc: "Wyciszenie rumienia i wzmocnienie ECM" },
  ],
  SEB: [
    { label: "Laser tulowo-erbowy 1927/1550 nm", to: "/tulowy", desc: "Hiperkeratoza retencyjna + obniżenie SER" },
    { label: "PicoKing — Carbon Peel 1064 nm", to: "/pico", desc: "Oczyszczanie ujść łojowych" },
    { label: "Platforma IPL 430 nm + LED 470 nm", to: "/platforma-laserowa", desc: "Fotoinaktywacja porfiryn Malassezia" },
    { label: "Generator protokołu MSC", to: "/msc", desc: "Pełna ścieżka łojotokowa" },
  ],
  OIL: [
    { label: "PicoKing — Hollywood Peel", to: "/pico", desc: "Sebostaza i zwężenie porów" },
    { label: "Laser tulowy 1927 nm (tryb nieinwazyjny)", to: "/tulowy", desc: "Kontrola łojotoku 5 W / 5 mJ" },
    { label: "Generator protokołu MSC", to: "/msc", desc: "Katalog procedur OIL" },
  ],
  XER: [
    { label: "Laser tulowy 1927 nm (LADD / 5–8 mJ)", to: "/tulowy", desc: "Mikro-deskwamacja parakeratotyczna + PRP" },
    { label: "LED PBM 660 / 850 nm", to: "/led", desc: "Restytucja bariery BHL bez ablacji" },
    { label: "Generator protokołu MSC", to: "/msc", desc: "Ścieżka barierowa XER" },
  ],
  AGE: [
    { label: "Laser hybrydowy 1550 / 1927 nm", to: "/tulowy", desc: "HSP47 remodeling + melanin shuttle" },
    { label: "Secret 2.0 RF mikroigłowa", to: "/secret-2", desc: "Zagęszczenie skóry właściwej" },
    { label: "HIFU SMAS (4,5 + 3,0 mm)", to: "/HIFU", desc: "Lifting wektorowy powięzi" },
    { label: "Generator protokołu MSC", to: "/msc", desc: "Plan przebudowy AGE" },
  ],
  CIC: [
    { label: "Secret 2.0 RF SmartCure", to: "/secret-2", desc: "Przebudowa blizn zanikowych 1–3 mm" },
    { label: "Frakcyjny Er:Glass 1550 nm", to: "/tulowy", desc: "Remodeling kolagenu w dnie blizn" },
    { label: "PicoKing — Golden 1064 nm fractional", to: "/pico", desc: "Faktura i PIH pozapalne" },
  ],
  MIX: [
    { label: "Laser tulowy 1927 nm + LED strefowo", to: "/tulowy", desc: "Sebostaza strefy T + odbudowa policzków" },
    { label: "Generator protokołu MSC", to: "/msc", desc: "Plan strefowy MIX" },
  ],
  NOR: [
    { label: "LED PBM — biostymulacja podtrzymująca", to: "/led", desc: "Profilaktyka MSC-NOR-G0" },
    { label: "Katalog MSC-MATRIX", to: "/msc", desc: "Zasady utrzymania równowagi" },
  ],
  REM: [
    { label: "LED PBM 660 / 850 nm", to: "/led", desc: "Konsolidacja po serii zabiegowej" },
    { label: "Plan utrzymania MSC-REM-G0", to: "/msc", desc: "Ochrona wypracowanego efektu" },
  ],
};

async function fileToDataUrl(file: File, maxDim = 2000, quality = 0.9): Promise<string> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
  const img = await loadImage(dataUrl);
  const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
  const w = Math.round(img.width * scale);
  const h = Math.round(img.height * scale);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas niedostępny");
  ctx.drawImage(img, 0, 0, w, h);
  return canvas.toDataURL("image/jpeg", quality);
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = reject;
    el.src = src;
  });
}

async function cropToDataUrl(src: string, area: Area, maxDim = 1280, quality = 0.85): Promise<string> {
  const img = await loadImage(src);
  const scale = Math.min(1, maxDim / Math.max(area.width, area.height));
  const w = Math.round(area.width * scale);
  const h = Math.round(area.height * scale);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas niedostępny");
  ctx.drawImage(img, area.x, area.y, area.width, area.height, 0, 0, w, h);
  return canvas.toDataURL("image/jpeg", quality);
}

type ScanRow = {
  id: string;
  image_path: string;
  created_at: string;
  result: { code?: string; phenotype?: string } | null;
};

type DiagHistoryRow = {
  id: string;
  created_at: string;
  code: string | null;
  phenotype: string | null;
  symptoms: {
    wiek?: number;
    swiad?: number;
    rumienCEA?: number;
    lokalizacje?: string[];
    objawy?: string[];
    wyzwalacze?: string[];
    uwagi?: string;
  } | null;
};

function MySkinCodeTool() {
  const diagnose = useServerFn(diagnoseSkin);
  const navigate = useNavigate();
  const search = Route.useSearch();
  const fileRef = useRef<HTMLInputElement>(null);
  const [rawImageUrl, setRawImageUrl] = useState<string | null>(null);
  const [rawImagePath, setRawImagePath] = useState<string | null>(null);
  const [imageDataUrl, setImageDataUrl] = useState<string | null>(null);
  const [cropping, setCropping] = useState(false);
  const [crop, setCrop] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const croppedAreaRef = useRef<Area | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [, setSaving] = useState(false);
  const [scanId, setScanId] = useState<string | null>(null);
  const [imagePath, setImagePath] = useState<string | null>(null);
  const [result, setResult] = useState<DiagnosisResult | null>(null);
  const [localPixelMetrics, setLocalPixelMetrics] = useState<SkinPixelMetrics | null>(null);
  const [macroImageUrl, setMacroImageUrl] = useState<string | null>(null);
  const [opticalConfrontation, setOpticalConfrontation] = useState<OpticalMscConfrontationResult | null>(null);
  const [scans, setScans] = useState<ScanRow[]>([]);
  const [scanThumbs, setScanThumbs] = useState<Record<string, string>>({});
  const [loadingScan, setLoadingScan] = useState(false);
  const [history, setHistory] = useState<DiagHistoryRow[]>([]);
  const [exportFrom, setExportFrom] = useState<string>("");
  const [exportTo, setExportTo] = useState<string>("");

  const [age, setAge] = useState<string>("");
  const [swiad, setSwiad] = useState<number>(0);
  const [cea, setCea] = useState<number>(0);
  const [lokalizacje, setLok] = useState<string[]>([]);
  const [objawy, setObjawy] = useState<string[]>([]);
  const [wyzwalacze, setWyz] = useState<string[]>([]);
  const [uwagi, setUwagi] = useState<string>("");
  const [fillers, setFillers] = useState<"yes" | "no" | null>(null);
  const [dermatoscopy, setDermatoscopy] = useState<"yes" | "no" | null>(null);
  const [dermLights, setDermLights] = useState<string[]>([]);
  const [dermNotes, setDermNotes] = useState<string>("");
  const [dermPhotos, setDermPhotos] = useState<DermPhoto[]>([]);
  const [dermUploading, setDermUploading] = useState(false);
  const [dermUploadLight, setDermUploadLight] = useState<string>("");
  const dermFileRef = useRef<HTMLInputElement | null>(null);
  const [pdfPreview, setPdfPreview] = useState<{ url: string; filename: string } | null>(null);
  const [pdfBusy, setPdfBusy] = useState<"preview" | "download" | null>(null);
  const PDF_DEVICES = [
    { value: "default", label: "MyskinCode (domyślne)" },
    { value: "cl300", label: "CL300 — laser naczyniowy" },
    { value: "tulowy", label: "Laser tulowy 1927 nm" },
    { value: "pico", label: "PicoKing" },
    { value: "hifu", label: "HIFU" },
    { value: "secret-rf", label: "Secret RF" },
    { value: "platforma", label: "Platforma laserowa" },
  ] as const;
  type PdfDevice = (typeof PDF_DEVICES)[number]["value"];
  type PdfFormat = "a4" | "a5" | "letter" | "legal";
  type PdfOrientation = "portrait" | "landscape";

  const [pdfDevice, setPdfDevice] = useState<PdfDevice>(() => {
    if (typeof window === "undefined") return "default";
    const v = window.localStorage.getItem("msc:pdfDevice");
    return (PDF_DEVICES.some((d) => d.value === v) ? v : "default") as PdfDevice;
  });

  const scaleModeKey = (d: PdfDevice) => `msc:pdfScaleMode:${d}`;
  const scaleCustomKey = (d: PdfDevice) => `msc:pdfScaleCustom:${d}`;
  const formatKey = (d: PdfDevice) => `msc:pdfFormat:${d}`;
  const orientationKey = (d: PdfDevice) => `msc:pdfOrientation:${d}`;

  const readScaleMode = (d: PdfDevice): "fit" | "100" | "custom" => {
    if (typeof window === "undefined") return "fit";
    const v = window.localStorage.getItem(scaleModeKey(d))
      ?? (d === "default" ? window.localStorage.getItem("msc:pdfScaleMode") : null); // migracja
    return v === "fit" || v === "100" || v === "custom" ? v : "fit";
  };
  const readScaleCustom = (d: PdfDevice): number => {
    if (typeof window === "undefined") return 125;
    const raw = window.localStorage.getItem(scaleCustomKey(d))
      ?? (d === "default" ? window.localStorage.getItem("msc:pdfScaleCustom") : null); // migracja
    const v = Number(raw);
    return Number.isFinite(v) && v >= 25 && v <= 400 ? v : 125;
  };
  const readFormat = (d: PdfDevice): PdfFormat => {
    if (typeof window === "undefined") return "a4";
    const v = window.localStorage.getItem(formatKey(d));
    return v === "a4" || v === "a5" || v === "letter" || v === "legal" ? v : "a4";
  };
  const readOrientation = (d: PdfDevice): PdfOrientation => {
    if (typeof window === "undefined") return "portrait";
    const v = window.localStorage.getItem(orientationKey(d));
    return v === "portrait" || v === "landscape" ? v : "portrait";
  };

  const initialDevice: PdfDevice =
    typeof window !== "undefined"
      ? (((window.localStorage.getItem("msc:pdfDevice") as PdfDevice) ?? "default"))
      : "default";

  const [pdfFormat, setPdfFormat] = useState<PdfFormat>(() => readFormat(initialDevice));
  const [pdfOrientation, setPdfOrientation] = useState<PdfOrientation>(() => readOrientation(initialDevice));
  const [pdfScaleMode, setPdfScaleMode] = useState<"fit" | "100" | "custom">(() => readScaleMode(initialDevice));
  const [pdfScaleCustom, setPdfScaleCustom] = useState<number>(() => readScaleCustom(initialDevice));

  // Zmiana urządzenia → wczytaj zapamiętane wartości dla nowego urządzenia.
  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem("msc:pdfDevice", pdfDevice);
    setPdfFormat(readFormat(pdfDevice));
    setPdfOrientation(readOrientation(pdfDevice));
    setPdfScaleMode(readScaleMode(pdfDevice));
    setPdfScaleCustom(readScaleCustom(pdfDevice));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pdfDevice]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(formatKey(pdfDevice), pdfFormat);
    }
  }, [pdfFormat, pdfDevice]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(orientationKey(pdfDevice), pdfOrientation);
    }
  }, [pdfOrientation, pdfDevice]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(scaleModeKey(pdfDevice), pdfScaleMode);
    }
  }, [pdfScaleMode, pdfDevice]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const pct = Math.max(25, Math.min(400, Math.round(pdfScaleCustom || 100)));
      window.localStorage.setItem(scaleCustomKey(pdfDevice), String(pct));
    }
  }, [pdfScaleCustom, pdfDevice]);

  // Buduje fragment URL z parametrami widoku PDF (skala) — czytany przez
  // przeglądarki obsługujące PDF Open Parameters (Chrome/Edge/Firefox/Safari).
  const buildPdfViewUrl = (baseUrl: string) => {
    let frag = "";
    if (pdfScaleMode === "fit") frag = "#view=FitH";
    else if (pdfScaleMode === "100") frag = "#zoom=100";
    else {
      const pct = Math.max(25, Math.min(400, Math.round(pdfScaleCustom || 100)));
      frag = `#zoom=${pct}`;
    }
    return `${baseUrl}${frag}`;
  };

  useEffect(() => {
    return () => {
      if (pdfPreview?.url) URL.revokeObjectURL(pdfPreview.url);
    };
  }, [pdfPreview?.url]);

  const toggle = (arr: string[], setArr: (v: string[]) => void, v: string) =>
    setArr(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  const openPicker = () => {
    if (fileRef.current) fileRef.current.value = "";
    fileRef.current?.click();
  };

  const refreshScans = useCallback(async () => {
    const { data, error } = await supabase
      .from("skin_scans")
      .select("id, image_path, created_at, result")
      .order("created_at", { ascending: false })
      .limit(12);
    if (error || !data) return;
    setScans(data as ScanRow[]);
    const paths = data.map((d) => d.image_path);
    if (paths.length) {
      const { data: signed } = await supabase.storage
        .from("skin-scans")
        .createSignedUrls(paths, 3600);
      if (signed) {
        const map: Record<string, string> = {};
        for (let i = 0; i < signed.length; i++) {
          if (signed[i].signedUrl) map[paths[i]] = signed[i].signedUrl as string;
        }
        setScanThumbs(map);
      }
    }
  }, []);

  const loadHistory = useCallback(async (id: string) => {
    const { data, error } = await supabase
      .from("skin_scan_diagnoses")
      .select("id, created_at, code, phenotype, symptoms")
      .eq("scan_id", id)
      .order("created_at", { ascending: false });
    if (error) {
      console.error("history", error);
      return;
    }
    setHistory((data ?? []) as DiagHistoryRow[]);
  }, []);

  const loadDermPhotos = useCallback(async (id: string) => {
    const { data, error } = await supabase
      .from("skin_dermatoscopy_photos")
      .select("id, image_path, thumb_path, light, note, created_at")
      .eq("scan_id", id)
      .order("created_at", { ascending: false });
    if (error) {
      console.error("derm photos", error);
      return;
    }
    const rows = (data ?? []) as DermPhoto[];
    const paths = rows.map((r) => r.thumb_path || r.image_path);
    let map: Record<string, string> = {};
    if (paths.length) {
      const { data: signed } = await supabase.storage
        .from("skin-scans")
        .createSignedUrls(paths, 3600);
      if (signed) {
        signed.forEach((s, i) => { if (s.signedUrl) map[paths[i]] = s.signedUrl; });
      }
    }
    setDermPhotos(rows.map((r) => ({ ...r, signedUrl: map[r.thumb_path || r.image_path] })));
  }, []);

  const uploadDermPhotos = useCallback(async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    if (!scanId) {
      toast.error("Najpierw zapisz kadr badania, aby powiązać zdjęcia.");
      return;
    }
    const { data: userData } = await supabase.auth.getUser();
    const uid = userData.user?.id;
    if (!uid) { toast.error("Brak sesji użytkownika."); return; }
    setDermUploading(true);
    let okCount = 0;
    try {
      for (const file of Array.from(files)) {
        if (!isAllowedPhotoType(file.type)) {
          toast.error(`Pominięto ${file.name} — nieobsługiwany format.`);
          continue;
        }
        try {
          const up = await uploadProcessedPhoto({
            bucket: "skin-scans",
            prefix: `dermatoscopy/${scanId}`,
            file,
          });
          const { error: insErr } = await supabase
            .from("skin_dermatoscopy_photos")
            .insert({
              user_id: uid,
              scan_id: scanId,
              image_path: up.mainPath,
              thumb_path: up.thumbPath,
              light: dermUploadLight || null,
              note: null,
            });
          if (insErr) throw insErr;
          okCount++;
        } catch (e) {
          console.error("derm upload", e);
          toast.error(`Nie udało się przesłać ${file.name}.`);
        }
      }
      if (okCount > 0) {
        toast.success(`Dodano zdjęć: ${okCount}.`);
        await loadDermPhotos(scanId);
      }
    } finally {
      setDermUploading(false);
      if (dermFileRef.current) dermFileRef.current.value = "";
    }
  }, [scanId, dermUploadLight, loadDermPhotos]);

  const deleteDermPhoto = useCallback(async (photo: DermPhoto) => {
    if (!confirm("Usunąć to zdjęcie dermatoskopowe?")) return;
    const { error } = await supabase
      .from("skin_dermatoscopy_photos")
      .delete()
      .eq("id", photo.id);
    if (error) { toast.error("Nie udało się usunąć."); return; }
    const paths = [photo.image_path, photo.thumb_path].filter(Boolean) as string[];
    if (paths.length) await supabase.storage.from("skin-scans").remove(paths).catch(() => {});
    setDermPhotos((prev) => prev.filter((p) => p.id !== photo.id));
  }, []);

  const updateDermPhotoNote = useCallback(async (photoId: string, note: string) => {
    const trimmed = note.trim().slice(0, 500);
    const { error } = await supabase
      .from("skin_dermatoscopy_photos")
      .update({ note: trimmed || null })
      .eq("id", photoId);
    if (error) { toast.error("Nie zapisano opisu."); return; }
    setDermPhotos((prev) => prev.map((p) => p.id === photoId ? { ...p, note: trimmed || null } : p));
  }, []);

  useEffect(() => { void refreshScans(); }, [refreshScans]);

  useEffect(() => {
    if (scanId) {
      void loadHistory(scanId);
      void loadDermPhotos(scanId);
    } else {
      setHistory([]);
      setDermPhotos([]);
    }
  }, [scanId, loadHistory, loadDermPhotos]);


  // Load a saved scan when ?scan=<id> is present — restore raw image and crop
  useEffect(() => {
    const id = search.scan;
    if (!id) return;
    let cancelled = false;
    setLoadingScan(true);
    (async () => {
      try {
        const { data, error } = await supabase
          .from("skin_scans")
          .select("*")
          .eq("id", id)
          .maybeSingle();
        if (error || !data) throw error ?? new Error("Nie znaleziono skanu.");
        if (cancelled) return;

        const rawPath = (data.raw_image_path as string | null) ?? null;
        if (!rawPath) {
          toast.error("Ten skan nie ma zapisanego oryginału — edycja kadru niemożliwa.");
          return;
        }
        const { data: dl, error: dlErr } = await supabase.storage
          .from("skin-scans")
          .download(rawPath);
        if (dlErr || !dl) throw dlErr ?? new Error("Nie udało się pobrać oryginału.");
        const url = await blobToDataUrl(dl);

        if (cancelled) return;
        setRawImageUrl(url);
        setRawImagePath(rawPath);
        setImageDataUrl(null);
        setCrop({ x: 0, y: 0 });
        setZoom(Number(data.zoom ?? 1) || 1);
        setRotation(Number(data.rotation ?? 0) || 0);
        croppedAreaRef.current = null;
        setCropping(true);
        setScanId(data.id as string);
        setImagePath(data.image_path as string);
        setResult(null);
        const sym = (data.symptoms ?? {}) as Record<string, unknown>;
        if (typeof sym.wiek === "number") setAge(String(sym.wiek));
        if (typeof sym.swiad === "number") setSwiad(sym.swiad);
        if (typeof sym.rumienCEA === "number") setCea(sym.rumienCEA);
        if (Array.isArray(sym.lokalizacje)) setLok(sym.lokalizacje as string[]);
        if (Array.isArray(sym.objawy)) setObjawy(sym.objawy as string[]);
        if (Array.isArray(sym.wyzwalacze)) setWyz(sym.wyzwalacze as string[]);
        if (typeof sym.uwagi === "string") setUwagi(sym.uwagi);
      } catch (e) {
        console.error(e);
        toast.error("Nie udało się wczytać skanu do edycji.");
      } finally {
        if (!cancelled) setLoadingScan(false);
      }
    })();
    return () => { cancelled = true; };
  }, [search.scan]);

  const onPick = useCallback(async (file: File | undefined) => {
    if (!file) return;
    try {
      const url = await fileToDataUrl(file);
      setRawImageUrl(url);
      setRawImagePath(null);
      setImageDataUrl(null);
      setCrop({ x: 0, y: 0 });
      setZoom(1);
      setRotation(0);
      croppedAreaRef.current = null;
      setCropping(true);
      setResult(null);
      setScanId(null);
      setImagePath(null);
    } catch {
      toast.error("Nie udało się wczytać zdjęcia.");
    }
  }, []);

  const onCameraCapture = useCallback((dataUrl: string) => {
    setRawImageUrl(dataUrl);
    setRawImagePath(null);
    setImageDataUrl(null);
    setCrop({ x: 0, y: 0 });
    setZoom(1);
    setRotation(0);
    croppedAreaRef.current = null;
    setCropping(true);
    setResult(null);
    setScanId(null);
    setImagePath(null);
  }, []);

  const onCropComplete = useCallback((_a: Area, pixels: Area) => {
    croppedAreaRef.current = pixels;
  }, []);

  const uploadRawIfNeeded = async (uid: string): Promise<string> => {
    if (rawImagePath) return rawImagePath;
    if (!rawImageUrl) throw new Error("Brak oryginału.");
    const blob = dataUrlToBlob(rawImageUrl);
    const path = `${uid}/raw-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`;
    const { error } = await supabase.storage
      .from("skin-scans")
      .upload(path, blob, { contentType: "image/jpeg", upsert: false });
    if (error) throw error;
    setRawImagePath(path);
    return path;
  };

  const persistScan = async (croppedUrl: string, area: Area) => {
    const { data: auth } = await supabase.auth.getUser();
    const uid = auth.user?.id;
    if (!uid) throw new Error("Brak sesji użytkownika.");
    const rawPath = await uploadRawIfNeeded(uid);

    const blob = dataUrlToBlob(croppedUrl);
    const path = `${uid}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`;
    const { error: upErr } = await supabase.storage
      .from("skin-scans")
      .upload(path, blob, { contentType: "image/jpeg", upsert: false });
    if (upErr) throw upErr;

    const rawImg = rawImageUrl
      ? await new Promise<{ w: number; h: number }>((res) => {
          const im = new Image();
          im.onload = () => res({ w: im.width, h: im.height });
          im.onerror = () => res({ w: 0, h: 0 });
          im.src = rawImageUrl;
        })
      : { w: 0, h: 0 };

    if (scanId) {
      // Update existing row, swap cropped image, delete old crop
      const oldPath = imagePath;
      const { error } = await supabase
        .from("skin_scans")
        .update({
          image_path: path,
          raw_image_path: rawPath,
          crop_x: area.x,
          crop_y: area.y,
          crop_width: area.width,
          crop_height: area.height,
          zoom,
          rotation,
          result: null,
        })
        .eq("id", scanId);
      if (error) throw error;
      if (oldPath && oldPath !== path) {
        await supabase.storage.from("skin-scans").remove([oldPath]).catch(() => {});
      }
      return { id: scanId, path };
    }

    const { data, error } = await supabase
      .from("skin_scans")
      .insert({
        user_id: uid,
        image_path: path,
        raw_image_path: rawPath,
        raw_width: rawImg.w || null,
        raw_height: rawImg.h || null,
        crop_x: area.x,
        crop_y: area.y,
        crop_width: area.width,
        crop_height: area.height,
        zoom,
        rotation,
      })
      .select("id")
      .single();
    if (error) throw error;
    return { id: data.id as string, path };
  };

  const confirmCrop = async () => {
    if (!rawImageUrl || !croppedAreaRef.current) {
      toast.error("Brak obszaru kadru.");
      return;
    }
    setSaving(true);
    try {
      const area = croppedAreaRef.current;
      const url = await cropToDataUrl(rawImageUrl, area);
      setImageDataUrl(url);
      setCropping(false);
      try {
        const saved = await persistScan(url, area);
        setScanId(saved.id);
        setImagePath(saved.path);
        toast.success(scanId ? "Kadr zaktualizowany." : "Kadr zapisany w bazie.");
        void refreshScans();
      } catch (e) {
        console.error(e);
        toast.error("Kadr gotowy, ale zapis do bazy się nie powiódł.");
      }
    } catch {
      toast.error("Nie udało się przyciąć zdjęcia.");
    } finally {
      setSaving(false);
    }
  };

  const editCrop = () => {
    if (!rawImageUrl) return;
    setCropping(true);
    setResult(null);
  };

  const retake = () => {
    setRawImageUrl(null);
    setRawImagePath(null);
    setImageDataUrl(null);
    setCropping(false);
    croppedAreaRef.current = null;
    setResult(null);
    setScanId(null);
    setImagePath(null);
    if (search.scan) navigate({ to: "/myskincode-tool", search: {} });
    openPicker();
  };

  const onSubmit = async () => {
    const effectiveImageUrl = imageDataUrl ?? rawImageUrl;
    if (!effectiveImageUrl) {
      toast.error("Najpierw zrób lub wybierz zdjęcie skóry.");
      return;
    }
    if (!imageDataUrl && rawImageUrl) {
      setImageDataUrl(rawImageUrl);
      setCropping(false);
    }
    setSubmitting(true);
    setResult(null);
    const symptoms = {
      wiek: age ? Number(age) : undefined,
      swiad,
      rumienCEA: cea,
      lokalizacje,
      objawy,
      wyzwalacze,
      uwagi,
      wypelniaczeBotox: fillers ?? undefined,
    };
    const opticalTelemetry = opticalConfrontation
      ? {
          code: opticalConfrontation.code,
          calibratedWithWhiteCard: opticalConfrontation.calibratedWithWhiteCard,
          calibrationSummary: opticalConfrontation.calibrationSummary,
          hasDedicatedMacroShot: opticalConfrontation.hasDedicatedMacroShot,
          kerScore: opticalConfrontation.threeParameters.keratinization.score,
          kerGrade: opticalConfrontation.threeParameters.keratinization.grade,
          flakePct: opticalConfrontation.threeParameters.keratinization.metrics.desquamationFlakePct,
          glcmContrast: opticalConfrontation.threeParameters.keratinization.metrics.glcmContrast,
          vasScore: opticalConfrontation.threeParameters.vascular.score,
          vasGrade: opticalConfrontation.threeParameters.vascular.grade,
          labAP95: opticalConfrontation.threeParameters.vascular.labAP95,
          strScore: opticalConfrontation.threeParameters.structure.score,
          strGrade: opticalConfrontation.threeParameters.structure.grade,
          sebumScore: opticalConfrontation.threeParameters.structure.sebumPoreScore,
          dyschromiaScore: opticalConfrontation.threeParameters.structure.dyschromiaScore,
          itaAngleDeg: opticalConfrontation.threeParameters.structure.itaAngleDeg,
        }
      : undefined;
    try {
      const res = await diagnose({
        data: {
          imageDataUrl: effectiveImageUrl,
          macroImageDataUrl: macroImageUrl ?? undefined,
          symptoms,
          opticalTelemetry,
        },
      });
      setResult(res);
      if (scanId) {
        const { error } = await supabase
          .from("skin_scans")
          .update({ symptoms: symptoms as never, result: res as never })
          .eq("id", scanId);
        if (error) console.error("update scan", error);

        const { data: auth } = await supabase.auth.getUser();
        const uid = auth.user?.id;
        if (uid) {
          const { error: histErr } = await supabase
            .from("skin_scan_diagnoses")
            .insert({
              scan_id: scanId,
              user_id: uid,
              symptoms: symptoms as never,
              result: res as never,
              code: res.code ?? null,
              phenotype: res.phenotype ?? null,
            });
          if (histErr) console.error("insert history", histErr);
          else void loadHistory(scanId);
        }
        void refreshScans();
      }
    } catch (e) {
      if (opticalConfrontation) {
        setResult({
          code: opticalConfrontation.code,
          phenotype: opticalConfrontation.primary.phenotype,
          secondaryPhenotype: opticalConfrontation.secondary?.phenotype ?? null,
          grade: opticalConfrontation.primary.grade,
          secondaryGrade: opticalConfrontation.secondary?.grade ?? null,
          confidence: opticalConfrontation.confidence,
          summary: `Rozpoznanie wyznaczone bezpośrednio z konfrontacji obrazu głównego i zbliżenia makro z 3 podstawowymi parametrami MySkinCode (${opticalConfrontation.code}). ${opticalConfrontation.calibrationSummary}`,
          visualFindings: [
            `Parametr I (Keratynizacja / BHL): ${opticalConfrontation.threeParameters.keratinization.score}/100 (${opticalConfrontation.threeParameters.keratinization.grade}) — ${opticalConfrontation.threeParameters.keratinization.metrics.scaleLabelPl}.`,
            `Parametr II (Rumień / Naczynia): ${opticalConfrontation.threeParameters.vascular.score}/100 (${opticalConfrontation.threeParameters.vascular.grade}), CIELAB a*_p95=${opticalConfrontation.threeParameters.vascular.labAP95}, CEA≈${opticalConfrontation.threeParameters.vascular.estimatedCea}.`,
            `Parametr III (Struktura / Sebum / Dyschromia): ${opticalConfrontation.threeParameters.structure.score}/100 (${opticalConfrontation.threeParameters.structure.grade}), SER=${opticalConfrontation.threeParameters.structure.sebumPoreScore}/100, ITA°=${opticalConfrontation.threeParameters.structure.itaAngleDeg}°.`,
            ...opticalConfrontation.confrontationFindings,
          ],
          matchedSymptoms: objawy.length > 0 ? objawy : ["Ocena przeprowadzona na bazie matrycy optycznej 3 parametrów"],
          recommendations: opticalConfrontation.assignedProcedures.map(
            (p) => `${p.phaseTitle}: ${p.procedureName} (${p.clinicalParameters})`,
          ),
          redFlags: opticalConfrontation.safetyWarnings.map((w) => `${w.title}: ${w.message}`),
        });
        toast.success(`Wyznaczono kod ${opticalConfrontation.code} i procedury medyczne z 3 parametrów optycznych MySkinCode.`);
      } else {
        const msg = (e as Error).message || "Nieznany błąd";
        toast.error(`Błąd rozpoznania: ${msg.slice(0, 240)}`);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const rangeError = useMemo<string | null>(() => {
    if (exportFrom && Number.isNaN(new Date(exportFrom + "T00:00:00").getTime())) {
      return "Niepoprawna data „Od\".";
    }
    if (exportTo && Number.isNaN(new Date(exportTo + "T23:59:59.999").getTime())) {
      return "Niepoprawna data „Do\".";
    }
    if (exportFrom && exportTo) {
      const f = new Date(exportFrom + "T00:00:00").getTime();
      const t = new Date(exportTo + "T23:59:59.999").getTime();
      if (f > t) return "Data „Od\" jest późniejsza niż „Do\".";
    }
    const todayEnd = new Date(); todayEnd.setHours(23, 59, 59, 999);
    if (exportFrom && new Date(exportFrom + "T00:00:00").getTime() > todayEnd.getTime()) {
      return "Data „Od\" jest w przyszłości.";
    }
    return null;
  }, [exportFrom, exportTo]);

  const filteredHistory = useMemo(() => {
    if (rangeError) return [];
    const fromTs = exportFrom ? new Date(exportFrom + "T00:00:00").getTime() : null;
    const toTs = exportTo ? new Date(exportTo + "T23:59:59.999").getTime() : null;
    return history.filter((h) => {
      const t = new Date(h.created_at).getTime();
      if (fromTs !== null && t < fromTs) return false;
      if (toTs !== null && t > toTs) return false;
      return true;
    });
  }, [history, exportFrom, exportTo, rangeError]);

  const canExport = !rangeError && filteredHistory.length > 0;

  const exportHistoryCsv = () => {
    if (rangeError) { toast.error(rangeError); return; }
    if (!filteredHistory.length) {
      toast.error("Brak diagnoz do wyeksportowania");
      return;
    }
    const headers = [
      "data", "kod", "fenotyp", "wiek", "swiad_NRS", "rumien_CEA",
      "lokalizacje", "objawy", "wyzwalacze", "uwagi",
    ];
    const lines = [headers.join(",")];
    for (const h of filteredHistory) {
      const s = h.symptoms ?? {};
      lines.push([
        new Date(h.created_at).toISOString(),
        h.code ?? "",
        h.phenotype ?? "",
        s.wiek ?? "",
        s.swiad ?? "",
        s.rumienCEA ?? "",
        (s.lokalizacje ?? []).join("; "),
        (s.objawy ?? []).join("; "),
        (s.wyzwalacze ?? []).join("; "),
        s.uwagi ?? "",
      ].map(csvEscape).join(","));
    }
    const csv = "\uFEFF" + lines.join("\r\n");
    const stamp = new Date().toISOString().slice(0, 10);
    downloadBlob(
      new Blob([csv], { type: "text/csv;charset=utf-8" }),
      `myskincode-historia-${scanId?.slice(0, 8) ?? "scan"}-${stamp}.csv`,
    );
  };

  const exportHistoryPdf = async () => {
    if (rangeError) { toast.error(rangeError); return; }
    if (!filteredHistory.length) {
      toast.error("Brak diagnoz do wyeksportowania");
      return;
    }
    const { default: jsPDF } = await import("jspdf");
    const { setupPdfFonts } = await import("@/lib/pdf-fonts");
    const doc = new jsPDF({ unit: "pt", format: "a4" });
    const FONT = await setupPdfFonts(doc);
    const pageW = doc.internal.pageSize.getWidth();
    const pageH = doc.internal.pageSize.getHeight();
    const margin = 40;
    let y = margin;

    doc.setFont(FONT, "bold");
    doc.setFontSize(16);
    doc.text("MySkinCode — historia diagnoz", margin, y);
    y += 18;
    doc.setFont(FONT, "normal");
    doc.setFontSize(9);
    doc.setTextColor(120);
    const rangeLabel = exportFrom || exportTo
      ? `  ·  Zakres: ${exportFrom || "…"} – ${exportTo || "…"}`
      : "";
    doc.text(
      `Skan: ${scanId ?? "-"}  ·  Wygenerowano: ${new Date().toLocaleString("pl-PL")}${rangeLabel}`,
      margin, y,
    );
    y += 18;
    doc.setTextColor(0);

    const wrap = (text: string, width: number, size = 10) => {
      doc.setFontSize(size);
      return doc.splitTextToSize(text, width) as string[];
    };
    const ensureSpace = (need: number) => {
      if (y + need > pageH - margin) {
        doc.addPage();
        y = margin;
      }
    };

    filteredHistory.forEach((h, idx) => {
      const s = h.symptoms ?? {};
      ensureSpace(80);
      doc.setDrawColor(220);
      doc.line(margin, y, pageW - margin, y);
      y += 12;

      doc.setFont(FONT, "bold");
      doc.setFontSize(11);
      doc.text(`#${filteredHistory.length - idx}  ${h.code ?? "—"}`, margin, y);
      const meta = `${new Date(h.created_at).toLocaleString("pl-PL")}${h.phenotype ? "  ·  " + h.phenotype : ""}`;
      const metaW = doc.getTextWidth(meta);
      doc.setFont(FONT, "normal");
      doc.setFontSize(9);
      doc.setTextColor(120);
      doc.text(meta, pageW - margin - metaW, y);
      doc.setTextColor(0);
      y += 14;

      doc.setFontSize(10);
      const base = `Świąd NRS ${s.swiad ?? 0}  ·  Rumień CEA ${s.rumienCEA ?? 0}${s.wiek ? "  ·  wiek " + s.wiek : ""}`;
      doc.text(base, margin, y); y += 14;

      const sections: Array<[string, string[]]> = [
        ["Lokalizacje", s.lokalizacje ?? []],
        ["Objawy", s.objawy ?? []],
        ["Wyzwalacze", s.wyzwalacze ?? []],
      ];
      for (const [label, arr] of sections) {
        if (!arr.length) continue;
        const lines = wrap(`${label}: ${arr.join(", ")}`, pageW - margin * 2, 10);
        ensureSpace(lines.length * 12 + 4);
        doc.text(lines, margin, y);
        y += lines.length * 12;
      }
      if (s.uwagi) {
        const lines = wrap(`Uwagi: ${s.uwagi}`, pageW - margin * 2, 10);
        ensureSpace(lines.length * 12 + 4);
        doc.setTextColor(80);
        doc.text(lines, margin, y);
        doc.setTextColor(0);
        y += lines.length * 12;
      }
      y += 6;
    });

    const stamp = new Date().toISOString().slice(0, 10);
    doc.save(`myskincode-historia-${scanId?.slice(0, 8) ?? "scan"}-${stamp}.pdf`);
  };

  const exportRecommendationPdf = async (mode: "download" | "preview" = "download") => {
    if (!result) {
      toast.error("Najpierw wykonaj rozpoznanie.");
      return;
    }
    if (pdfBusy) return;
    setPdfBusy(mode);
    const toastId = toast.loading(
      mode === "preview" ? "Generuję podgląd PDF…" : "Generuję protokół PDF…",
    );
    try {
    const { default: jsPDF } = await import("jspdf");
    const { setupPdfFonts } = await import("@/lib/pdf-fonts");
    const doc = new jsPDF({ unit: "pt", format: pdfFormat, orientation: pdfOrientation });
    const FONT = await setupPdfFonts(doc);
    const pageW = doc.internal.pageSize.getWidth();
    const pageH = doc.internal.pageSize.getHeight();
    const margin = 40;
    let y = margin;

    const wrap = (text: string, width: number, size = 10) => {
      doc.setFontSize(size);
      return doc.splitTextToSize(text, width) as string[];
    };
    const ensureSpace = (need: number) => {
      if (y + need > pageH - margin) {
        doc.addPage();
        y = margin;
      }
    };
    const writeLines = (lines: string[], size = 10, lineH = 13) => {
      doc.setFontSize(size);
      for (const ln of lines) {
        ensureSpace(lineH);
        doc.text(ln, margin, y);
        y += lineH;
      }
    };
    const writeBullets = (items: string[], size = 10, lineH = 13) => {
      for (const item of items) {
        const lines = wrap(`• ${item}`, pageW - margin * 2 - 8, size);
        ensureSpace(lines.length * lineH + 2);
        doc.text(lines, margin + 8, y);
        y += lines.length * lineH + 2;
      }
    };
    const section = (title: string) => {
      ensureSpace(28);
      y += 6;
      doc.setDrawColor(220);
      doc.line(margin, y, pageW - margin, y);
      y += 14;
      doc.setFont(FONT, "bold");
      doc.setFontSize(12);
      doc.text(title, margin, y);
      y += 16;
      doc.setFont(FONT, "normal");
    };

    // Header
    doc.setFont(FONT, "bold");
    doc.setFontSize(16);
    doc.text("MySkinCode — protokół z rekomendacją", margin, y);
    y += 20;
    doc.setFont(FONT, "normal");
    doc.setFontSize(9);
    doc.setTextColor(120);
    doc.text(
      `Skan: ${scanId ?? "-"}  ·  Wygenerowano: ${new Date().toLocaleString("pl-PL")}`,
      margin, y,
    );
    y += 16;
    doc.setTextColor(0);

    // Diagnosis
    doc.setFont(FONT, "bold");
    doc.setFontSize(14);
    doc.text(`Kod MSC: ${result.code}`, margin, y);
    y += 18;
    doc.setFont(FONT, "normal");
    doc.setFontSize(10);
    writeLines(wrap(
      `Fenotyp: ${result.phenotype}  ·  Pewność modelu: ${Math.round(result.confidence * 100)}%`,
      pageW - margin * 2, 10,
    ));
    writeLines(wrap(result.summary, pageW - margin * 2, 10));

    // Anamnesis: fillers
    section("Wywiad — wypełniacze / botoks");
    const fillersTxt =
      fillers === "yes"
        ? "TAK — pacjentka miała implantację kwasu hialuronowego lub botoksu."
        : fillers === "no"
          ? "NIE — brak wypełniaczy w wywiadzie."
          : "BRAK DANYCH — wywiad nieuzupełniony.";
    writeLines(wrap(fillersTxt, pageW - margin * 2, 10));

    // Recommendation
    section("Rekomendacja kliniczna");
    if (fillers === "yes") {
      writeLines(wrap(
        "Laser pikosekundowy WYKLUCZONY — ryzyko fragmentacji ksenobiotyków (HA/PLLA/PCL), spływu grawitacyjnego do oczodołu, migracji do okolicy ust i żuchwy oraz utraty aktywności botoksu.",
        pageW - margin * 2, 10,
      ));
      y += 4;
      writeLines(["Rekomendowane:"], 10);
      writeBullets([
        "Laser tulowy (1927 nm) — penetracja ~0,1 mm, energia zatrzymuje się w naskórku.",
        "Secret RF — mikronakłucia + RF; nie powoduje fragmentacji wypełniacza.",
        "HIFU — fala ultradźwiękowa działa głębiej (SMAS), omija warstwę implantów HA.",
      ]);
    } else if (fillers === "no") {
      writeLines(wrap(
        "Brak wypełniaczy w wywiadzie — pełna paleta laserów dostępna, w tym laser pikosekundowy wg fenotypu.",
        pageW - margin * 2, 10,
      ));
    } else {
      writeLines(wrap(
        "Uzupełnij wywiad o wypełniaczach/botoksie, aby otrzymać precyzyjną rekomendację doboru lasera.",
        pageW - margin * 2, 10,
      ));
    }

    // Checklist
    section(
      fillers === "yes"
        ? "Przeciwwskazania i ostrzeżenia"
        : "Standardowa checklista przed zabiegiem",
    );
    const checklist = fillers === "yes"
      ? [
          "NIE wykonywać lasera pikosekundowego (PicoKing) — ryzyko fragmentacji i migracji wypełniacza.",
          "NIE wykonywać IPL ani Nd:YAG długoimpulsowego nad obszarem z HA / PLLA / PCL.",
          "Odstęp od ostatniej iniekcji HA: min. 2 tygodnie przed jakimkolwiek zabiegiem energetycznym.",
          "Odstęp od botoksu: min. 2 tygodnie (RF/HIFU może osłabić efekt toksyny).",
          "Udokumentować lokalizację, rodzaj i datę wypełniacza (karta pacjenta + zgoda).",
          "Ostrzec pacjentkę: po RF/HIFU możliwe szybsze resorbowanie HA.",
          "Brak aktywnych ognisk zapalnych, opryszczki, ziarniniaków poiniekcyjnych w polu zabiegu.",
          "Tulowy: bezpieczny dla naskórka, ale unikać agresywnych parametrów nad świeżym HA.",
        ]
      : [
          "Brak ciąży i karmienia piersią.",
          "Brak fotouczulaczy w ostatnich 48 h (izotretynoina, doksycyklina, dziurawiec).",
          "Brak świeżej opalenizny / solarium (min. 4 tyg.).",
          "Brak aktywnej opryszczki, infekcji skóry, świeżych ran w polu zabiegu.",
          "Brak rozrusznika / aktywnych implantów elektronicznych (RF, HIFU).",
          "Potwierdzenie wywiadu o medycynie estetycznej w ostatnich 12 mies. (pytaj ponownie!).",
          "Zgoda pacjentki uzyskana, fototyp Fitzpatricka określony.",
          "Test plamkowy dla pacjentek z fototypem IV–VI.",
        ];
    writeBullets(checklist);

    // 3-Parameter Optical Confrontation & Assigned Medical Procedures
    if (opticalConfrontation) {
      section("Odczyt 3 podstawowych parametrów MySkinCode (matryca aparatu)");
      writeBullets([
        `Kalibracja oświetlenia: ${opticalConfrontation.calibrationSummary}`,
        `Parametr I — Keratynizacja / złuszczanie / suchość (BHL): ${opticalConfrontation.threeParameters.keratinization.score}/100 (${opticalConfrontation.threeParameters.keratinization.grade}), mikropłatki ${opticalConfrontation.threeParameters.keratinization.metrics.desquamationFlakePct}%, GLCM ${opticalConfrontation.threeParameters.keratinization.metrics.glcmContrast}.`,
        `Parametr II — Naczynia / rumień: ${opticalConfrontation.threeParameters.vascular.score}/100 (${opticalConfrontation.threeParameters.vascular.grade}), a*_p95=${opticalConfrontation.threeParameters.vascular.labAP95}, CEA≈${opticalConfrontation.threeParameters.vascular.estimatedCea}.`,
        `Parametr III — Struktura / sebum / dyschromia: ${opticalConfrontation.threeParameters.structure.score}/100 (${opticalConfrontation.threeParameters.structure.grade}), SER=${opticalConfrontation.threeParameters.structure.sebumPoreScore}/100, ITA°=${opticalConfrontation.threeParameters.structure.itaAngleDeg}°.`,
      ]);
      section(`Przypisane procedury medyczne dla ${opticalConfrontation.code}`);
      writeBullets(
        opticalConfrontation.assignedProcedures.map(
          (p) => `${p.phaseTitle}: ${p.procedureName} — ${p.clinicalParameters}`,
        ),
      );
    }

    // Protocols
    if (protocols.length) {
      section("Karty urządzeń i ścieżki MSC");
      writeBullets(protocols.map((p) => `${p.label} — ${p.desc}`));
    }

    // QR code — całe postępowanie zabiegowe zakodowane w prawym dolnym kwadrancie
    const { default: QRCode } = await import("qrcode");
    const qrPayload = {
      v: 1,
      app: "MySkinCode",
      generatedAt: new Date().toISOString(),
      scanId: scanId ?? null,
      msc: {
        code: result.code,
        phenotype: result.phenotype,
        secondaryPhenotype: result.secondaryPhenotype ?? null,
        grade: result.grade,
        confidence: result.confidence,
        summary: result.summary,
        visualFindings: result.visualFindings,
        matchedSymptoms: result.matchedSymptoms,
        recommendations: result.recommendations,
        redFlags: result.redFlags,
      },
      anamnesis: { fillers },
      recommendation:
        fillers === "yes"
          ? { laser: "EXCLUDED_PICO", options: ["tulowy-1927", "secret-rf", "hifu"] }
          : fillers === "no"
            ? { laser: "FULL_PALETTE", note: "wg fenotypu MSC" }
            : { laser: "PENDING", note: "wywiad nieuzupełniony" },
      checklist,
      protocols: protocols.map((p) => ({ label: p.label, desc: p.desc })),
    };
    const qrDataUrl = await QRCode.toDataURL(JSON.stringify(qrPayload), {
      errorCorrectionLevel: "M",
      margin: 1,
      width: 512,
    });
    doc.setPage(doc.getNumberOfPages());
    const qrSize = Math.min(pageW, pageH) * 0.28;
    const qrX = pageW - margin - qrSize;
    const qrY = pageH - margin - qrSize - 28;
    // Tło + ramka, by QR był czytelny niezależnie od treści powyżej
    doc.setFillColor(255, 255, 255);
    doc.rect(qrX - 6, qrY - 18, qrSize + 12, qrSize + 26, "F");
    doc.setDrawColor(200);
    doc.rect(qrX - 6, qrY - 18, qrSize + 12, qrSize + 26);
    doc.setFontSize(8);
    doc.setTextColor(80);
    doc.text("Kod QR — pełne postępowanie zabiegowe", qrX, qrY - 6);
    doc.addImage(qrDataUrl, "PNG", qrX, qrY, qrSize, qrSize);
    doc.setTextColor(0);

    // Footer
    const pageCount = doc.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.setTextColor(140);
      doc.text(
        "MySkinCode — narzędzie wspierające (CDSS). Nie zastępuje decyzji klinicznej.",
        margin, pageH - 20,
      );
      doc.text(`${i}/${pageCount}`, pageW - margin, pageH - 20, { align: "right" });
    }


    const stamp = new Date().toISOString().slice(0, 10);
    const filename = `myskincode-protokol-${result.code.replace(/[^\w-]/g, "_")}-${stamp}.pdf`;
    if (mode === "preview") {
      const blob = doc.output("blob");
      const url = URL.createObjectURL(blob);
      setPdfPreview((prev) => {
        if (prev?.url) URL.revokeObjectURL(prev.url);
        return { url, filename };
      });
      toast.success("Podgląd PDF gotowy.", { id: toastId });
    } else {
      doc.save(filename);
      toast.success("Protokół PDF pobrany.", { id: toastId });
    }
    } catch (err) {
      console.error("PDF generation failed", err);
      const msg = err instanceof Error ? err.message : "Nieznany błąd";
      toast.error(
        mode === "preview"
          ? `Nie udało się wygenerować podglądu PDF: ${msg}`
          : `Nie udało się pobrać PDF: ${msg}`,
        { id: toastId },
      );
    } finally {
      setPdfBusy(null);
    }
  };



  const SAFE_AFTER_FILLERS: { label: string; to: string; desc: string }[] = [
    { label: "Laser tulowy", to: "/tulowy", desc: "Płytka penetracja ~0,1 mm — bezpieczne nad wypełniaczami" },
    { label: "Secret RF", to: "/secret-2", desc: "Mikronakłucia RF — nie rozbija wypełniacza" },
    { label: "HIFU / lifting bezinwazyjny", to: "/platforma-laserowa", desc: "Energia skupiona w SMAS, nie rozbija HA" },
  ];

  const protocols = useMemo(
    () => {
      if (!result) return [];
      const base = PROTOCOL_MAP[result.phenotype] ?? PROTOCOL_MAP.MIX;
      if (fillers === "yes") {
        // Po implantacji HA / botoksu — wykluczamy pikosekundę (PicoKing /pico)
        const filtered = base.filter((p) => p.to !== "/pico");
        // Dokładamy bezpieczne alternatywy, deduplikując po `to`
        const seen = new Set(filtered.map((p) => p.to));
        for (const safe of SAFE_AFTER_FILLERS) {
          if (!seen.has(safe.to)) {
            filtered.push(safe);
            seen.add(safe.to);
          }
        }
        return filtered;
      }
      return base;
    },
    [result, fillers],
  );



  useEffect(() => {
    if (!imageDataUrl) {
      setLocalPixelMetrics(null);
      return;
    }
    let cancelled = false;
    const img = new Image();
    img.onload = () => {
      if (cancelled) return;
      const maxSide = 240;
      const scale = Math.min(1, maxSide / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
      const w = Math.max(8, Math.round((img.naturalWidth || 240) * scale));
      const h = Math.max(8, Math.round((img.naturalHeight || 240) * scale));
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, w, h);
      const imgData = ctx.getImageData(0, 0, w, h);
      const wc = loadWhiteCardCalibration();
      setLocalPixelMetrics(computeSkinRoiMetrics(imgData.data, w, h, { colorCardGains: wc?.gains }));
    };
    img.src = imageDataUrl;
    return () => { cancelled = true; };
  }, [imageDataUrl]);

  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 pb-20">
      <header className="pt-10 sm:pt-14">
        <p className="text-[10px] uppercase tracking-[0.3em] text-primary">MySkinCode</p>
        <h1 className="mt-3 font-display text-3xl sm:text-4xl font-light">
          Diagnoza skóry z aparatu telefonu
        </h1>
        <p className="mt-3 text-sm sm:text-base text-muted-foreground">
          Zrób zdjęcie wybranej strefy, uzupełnij checklistę objawów — AI zaproponuje wstępny
          kod MSC i ścieżkę protokołów. To narzędzie wspierające (CDSS), nie diagnostyczne.
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <a
            href="http://localhost:3000/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/55 bg-amber-400/15 px-3.5 py-1.5 text-xs font-semibold text-amber-200 hover:bg-amber-400/25 transition"
          >
            ← Wróć do Panelu Admina BM Clinic
          </a>
          <Link
            to="/msc"
            className="inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 px-3.5 py-1.5 text-xs font-semibold text-primary hover:bg-primary/20 transition"
          >
            📚 Otwórz pełną bibliotekę wszystkich kodów skóry i procedur MSC-MATRIX (/msc) →
          </Link>
        </div>
      </header>

      {search.scan && (
        <div className="mt-6 rounded-xl border border-primary/30 bg-primary/5 p-3 text-xs">
          {loadingScan
            ? "Wczytuję zapisany skan do edycji…"
            : "Edytujesz zapisany skan — popraw kadr i uruchom ponowną diagnozę."}
        </div>
      )}

      <section className="mt-8 space-y-6">

        <MobileQrCard targetPath="/myskincode-tool" compact />

        <PhotoChecklist />

        <CameraSession onSendToDiagnosis={onCameraCapture} onSendMacroToDiagnosis={setMacroImageUrl} />

        <CameraStudio onCapture={onCameraCapture} onMacroCapture={setMacroImageUrl} />


        <div className="rounded-2xl border bg-card p-5">
          <Label className="text-sm font-medium">1. Zdjęcie skóry</Label>
          <p className="mt-1 text-xs text-muted-foreground">
            Naturalne światło, ostrość, kadr 25–45 cm od twarzy. Bez filtrów.
            Po zrobieniu zdjęcia możesz przyciąć kadr lub powtórzyć ujęcie.
          </p>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={(e) => onPick(e.target.files?.[0])}
          />

          {!rawImageUrl && (
            <div className="mt-4">
              <Button type="button" onClick={openPicker}>
                Otwórz aparat / wybierz plik
              </Button>
            </div>
          )}

          {rawImageUrl && cropping && (
            <div className="mt-4 space-y-4">
              <div className="relative h-72 sm:h-96 w-full overflow-hidden rounded-xl border bg-black">
                <Cropper
                  image={rawImageUrl}
                  crop={crop}
                  zoom={zoom}
                  rotation={rotation}
                  aspect={1}
                  onCropChange={setCrop}
                  onZoomChange={setZoom}
                  onRotationChange={setRotation}
                  onCropComplete={onCropComplete}
                  restrictPosition
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <Label className="text-xs">Zoom: {zoom.toFixed(2)}x</Label>
                  <Slider
                    value={[zoom]}
                    min={1}
                    max={4}
                    step={0.05}
                    onValueChange={(v) => setZoom(v[0])}
                  />
                </div>
                <div>
                  <Label className="text-xs">Obrót: {rotation}°</Label>
                  <Slider
                    value={[rotation]}
                    min={0}
                    max={360}
                    step={1}
                    onValueChange={(v) => setRotation(v[0])}
                  />
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button type="button" onClick={confirmCrop}>
                  Zatwierdź kadr
                </Button>
                <Button type="button" variant="outline" onClick={retake}>
                  Zrób ponownie
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => {
                    setCrop({ x: 0, y: 0 });
                    setZoom(1);
                    setRotation(0);
                  }}
                >
                  Resetuj kadr
                </Button>
              </div>
            </div>
          )}

          {rawImageUrl && !cropping && imageDataUrl && (
            <div className="mt-4 space-y-3">
              <img
                src={imageDataUrl}
                alt="Podgląd skóry"
                className="max-h-72 rounded-xl border object-contain" loading="lazy" decoding="async"
              />
              {localPixelMetrics && (
                <div className="rounded-xl border bg-muted/20 p-3 text-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">Pomiar pikselowy 5 stref (na żywo w urządzeniu)</span>
                    <span className="text-muted-foreground">Szczyt rumienia: <strong>{localPixelMetrics.peakZone}</strong></span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                    <div>Rumień globalny: <strong>{localPixelMetrics.erythemaIndex.toFixed(1)}/100</strong> (a*={localPixelMetrics.labAStar.toFixed(1)})</div>
                    <div>Szczyt strefowy: <strong>{(localPixelMetrics.peakErythemaIndex ?? localPixelMetrics.erythemaIndex).toFixed(1)}/100</strong></div>
                    <div>Tekstura / pory: <strong>{localPixelMetrics.textureIndex.toFixed(1)}/100</strong></div>
                  </div>
                </div>
              )}
              <div className="flex flex-wrap gap-2">
                <Button type="button" variant="outline" onClick={editCrop}>
                  Popraw kadr
                </Button>
                <Button type="button" variant="outline" onClick={retake}>
                  Zrób ponownie
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => {
                    setRawImageUrl(null);
                    setImageDataUrl(null);
                    croppedAreaRef.current = null;
                    setResult(null);
                  }}
                >
                  Usuń
                </Button>
              </div>
            </div>
          )}
        </div>

        <MacroKeratinizationConfrontation
          overviewImageUrl={imageDataUrl ?? rawImageUrl}
          macroImageUrl={macroImageUrl}
          onMacroCapture={setMacroImageUrl}
          onClearMacro={() => setMacroImageUrl(null)}
          checklist={{
            wiek: age ? Number(age) : undefined,
            swiad,
            rumienCEA: cea,
            lokalizacje,
            objawy,
            fillers,
          }}
          onSyncChecklistFromCamera={({ rumienCEA, addSymptoms }) => {
            setCea(rumienCEA);
            if (addSymptoms.length > 0) {
              setObjawy((prev) => Array.from(new Set([...prev, ...addSymptoms])));
            }
          }}
          onConfrontationComputed={setOpticalConfrontation}
        />

        <div className="rounded-2xl border bg-card p-5 space-y-5">
          <Label className="text-sm font-medium">2. Checklist objawów</Label>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="age" className="text-xs">Wiek</Label>
              <Input
                id="age"
                type="number"
                inputMode="numeric"
                min={1}
                max={120}
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="np. 42"
              />
          </div>

          <fieldset className="rounded-xl border-2 border-amber-500/40 bg-amber-500/5 p-4">
            <legend className="px-2 text-xs font-medium uppercase tracking-wide text-amber-700 dark:text-amber-400">
              Kwas hialuronowy / botox — wywiad *
            </legend>
            <p className="mt-1 text-sm">
              Czy pacjentka miała kiedykolwiek podawany w okolice twarzy <strong>kwas hialuronowy</strong>,
              inny wypełniacz lub <strong>botoks</strong>?
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {([
                { v: "yes" as const, label: "Tak" },
                { v: "no" as const, label: "Nie" },
              ]).map((opt) => (
                <button
                  type="button"
                  key={opt.v}
                  onClick={() => setFillers(opt.v)}
                  className={`rounded-md border px-3 py-3 text-sm font-medium transition ${
                    fillers === opt.v
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-foreground hover:bg-muted/40"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            {fillers === "yes" && (
              <div className="mt-3 rounded-lg border border-destructive/50 bg-destructive/10 p-3 text-sm leading-relaxed">
                <p className="font-semibold text-destructive">
                  Uwaga — laser pikosekundowy PRZECIWWSKAZANY
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-foreground">
                  <li>
                    Pikosekunda rozbija zaimplantowane ksenobiotyki — wypełniacz spływa grawitacyjnie
                    z powiek górnych, dolnych i czoła do oczodołu.
                  </li>
                  <li>
                    Z pozostałych okolic widoczna migracja implantów w okolicę ust i żuchwy.
                  </li>
                  <li>
                    <strong>Botoks przestaje działać</strong> po zabiegu laserem pikosekundowym.
                  </li>
                </ul>
                <p className="mt-3 text-foreground">
                  <strong>Laser z wyboru:</strong> tulowy (penetracja ~0,1 mm), radiofrekwencja (RF) i HIFU.
                </p>
              </div>
            )}
          </fieldset>

          <fieldset className="rounded-xl border-2 border-sky-500/40 bg-sky-500/5 p-4">
            <legend className="px-2 text-xs font-medium uppercase tracking-wide text-sky-700 dark:text-sky-400">
              Dermatoskopia — wywiad
            </legend>
            <p className="mt-1 text-sm">
              Czy wykonano badanie <strong>dermatoskopem</strong> (światło białe / żółte / Wooda)?
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {([
                { v: "yes" as const, label: "Tak" },
                { v: "no" as const, label: "Nie" },
              ]).map((opt) => (
                <button
                  type="button"
                  key={opt.v}
                  onClick={() => setDermatoscopy(opt.v)}
                  className={`rounded-md border px-3 py-3 text-sm font-medium transition ${
                    dermatoscopy === opt.v
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-foreground hover:bg-muted/40"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            {dermatoscopy === "yes" && (
              <div className="mt-3 space-y-3">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Użyte światło
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {(["białe", "żółte", "Wooda"] as const).map((light) => {
                      const active = dermLights.includes(light);
                      return (
                        <button
                          type="button"
                          key={light}
                          onClick={() => toggle(dermLights, setDermLights, light)}
                          className={`rounded-full border px-3 py-1.5 text-sm transition ${
                            active
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-border bg-background text-foreground hover:bg-muted/40"
                          }`}
                        >
                          {light}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div>
                  <Label htmlFor="derm-notes" className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Obraz dermatoskopowy — opis zmian
                  </Label>
                  <Textarea
                    id="derm-notes"
                    rows={3}
                    value={dermNotes}
                    onChange={(e) => setDermNotes(e.target.value)}
                    placeholder="np. siateczka naczyniowa, polimorfizm naczyń, fluorescencja w świetle Wooda…"
                    className="mt-1"
                  />
                </div>

                <div className="rounded-lg border border-border/60 bg-background/60 p-3">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Zdjęcia dermatoskopowe
                  </p>
                  {!scanId ? (
                    <p className="mt-2 text-xs text-muted-foreground">
                      Zapisz najpierw kadr badania, aby móc dołączyć zdjęcia dermatoskopowe.
                    </p>
                  ) : (
                    <>
                      <div className="mt-2 flex flex-wrap items-end gap-2">
                        <div className="min-w-[140px]">
                          <Label htmlFor="derm-light-sel" className="text-[11px] text-muted-foreground">
                            Światło dla nowych zdjęć
                          </Label>
                          <Select value={dermUploadLight || "none"} onValueChange={(v) => setDermUploadLight(v === "none" ? "" : v)}>
                            <SelectTrigger id="derm-light-sel" className="mt-1 h-9">
                              <SelectValue placeholder="—" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="none">— (nie określono)</SelectItem>
                              <SelectItem value="białe">białe</SelectItem>
                              <SelectItem value="żółte">żółte</SelectItem>
                              <SelectItem value="Wooda">Wooda</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <input
                          ref={dermFileRef}
                          type="file"
                          accept={ALLOWED_PHOTO_ACCEPT}
                          multiple
                          className="hidden"
                          onChange={(e) => void uploadDermPhotos(e.target.files)}
                        />
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          disabled={dermUploading}
                          onClick={() => dermFileRef.current?.click()}
                        >
                          {dermUploading ? "Przesyłanie…" : "Dodaj zdjęcia"}
                        </Button>
                      </div>

                      {dermPhotos.length > 0 && (
                        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                          {dermPhotos.map((p) => (
                            <div key={p.id} className="group flex flex-col gap-1.5 rounded-md border border-border bg-muted/40 p-1.5">
                              <div className="relative overflow-hidden rounded">
                                {p.signedUrl ? (
                                  <img
                                    src={p.signedUrl}
                                    alt={p.note || (p.light ? `Dermatoskopia — światło ${p.light}` : "Dermatoskopia")}
                                    className="aspect-square h-auto w-full object-cover"
                                    loading="lazy" decoding="async"
                                  />
                                ) : (
                                  <div className="flex aspect-square items-center justify-center text-xs text-muted-foreground">…</div>
                                )}
                                {p.light && (
                                  <span className="absolute left-1 top-1 rounded bg-black/60 px-1.5 py-0.5 text-[10px] text-white">
                                    {p.light}
                                  </span>
                                )}
                                <button
                                  type="button"
                                  aria-label="Usuń zdjęcie"
                                  onClick={() => void deleteDermPhoto(p)}
                                  className="absolute right-1 top-1 rounded bg-black/60 px-1.5 py-0.5 text-[10px] text-white opacity-0 transition group-hover:opacity-100 focus:opacity-100"
                                >
                                  ✕
                                </button>
                              </div>
                              <Input
                                type="text"
                                defaultValue={p.note ?? ""}
                                maxLength={500}
                                placeholder="Opis / lokalizacja (np. zmiana 3, plecy)"
                                aria-label="Opis zdjęcia dermatoskopowego"
                                className="h-7 text-xs"
                                onBlur={(e) => {
                                  const v = e.target.value;
                                  if ((p.note ?? "") !== v.trim()) void updateDermPhotoNote(p.id, v);
                                }}
                                onKeyDown={(e) => {
                                  if (e.key === "Enter") (e.target as HTMLInputElement).blur();
                                }}
                              />
                            </div>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
            )}
          </fieldset>
          </div>


          <div>
            <Label className="text-xs">Świąd (NRS 0–10): {swiad}</Label>
            <Slider value={[swiad]} max={10} step={1} onValueChange={(v) => setSwiad(v[0])} />
          </div>
          <div>
            <Label className="text-xs">Rumień (CEA 0–4): {cea}</Label>
            <Slider value={[cea]} max={4} step={1} onValueChange={(v) => setCea(v[0])} />
          </div>

          <Group title="Lokalizacje" items={LOCATIONS} selected={lokalizacje}
            onToggle={(v) => toggle(lokalizacje, setLok, v)} />
          <Group title="Objawy" items={SYMPTOMS} selected={objawy}
            onToggle={(v) => toggle(objawy, setObjawy, v)} />
          <Group title="Wyzwalacze" items={TRIGGERS} selected={wyzwalacze}
            onToggle={(v) => toggle(wyzwalacze, setWyz, v)} />

          <div>
            <Label htmlFor="uwagi" className="text-xs">Dodatkowe uwagi</Label>
            <Textarea
              id="uwagi"
              value={uwagi}
              onChange={(e) => setUwagi(e.target.value)}
              placeholder="np. zaostrzenie po słońcu, nowy kosmetyk…"
              maxLength={800}
              rows={3}
            />
          </div>
        </div>

        <Button
          onClick={onSubmit}
          disabled={submitting || (!imageDataUrl && !rawImageUrl)}
          className="w-full sm:w-auto"
          size="lg"
        >
          {submitting ? "Analizuję…" : "Wykonaj wstępne rozpoznanie"}
        </Button>
      </section>

      {result && (
        <section className="mt-10 space-y-6">
          <div className="rounded-2xl border bg-card p-6">
            <p className="text-[10px] uppercase tracking-[0.3em] text-primary">Wynik wstępny</p>
            <h2 className="mt-2 font-display text-2xl">{result.code}</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Pewność modelu: {Math.round(result.confidence * 100)}%
            </p>
            <p className="mt-4 text-sm leading-relaxed">{result.summary}</p>

            <ResultList title="Obserwacje ze zdjęcia" items={result.visualFindings} />
            <ResultList title="Potwierdzone objawy" items={result.matchedSymptoms} />
            <ResultList title="Kierunki postępowania" items={result.recommendations} />
            {result.redFlags.length > 0 && (
              <div className="mt-4 rounded-lg border border-destructive/40 bg-destructive/5 p-3">
                <p className="text-xs font-medium text-destructive">Czerwone flagi / konsultacja</p>
                <ul className="mt-1 list-disc pl-5 text-sm">
                  {result.redFlags.map((r, i) => <li key={i}>{r}</li>)}
                </ul>
              </div>
            )}
          </div>

          <div className="rounded-2xl border bg-card p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-lg">Przejdź do protokołów</h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  Sugestie dobrane do fenotypu {result.phenotype}
                  {fillers === "yes" && " · wykluczono pikosekundę (HA / botoks w wywiadzie)"}
                  {fillers === "no" && " · brak wypełniaczy w wywiadzie"}.
                </p>
              </div>
              <div className="flex flex-wrap items-end gap-2">
              <div className="flex flex-col gap-1">
                  <Label className="text-xs text-muted-foreground">Urządzenie</Label>
                  <Select
                    value={pdfDevice}
                    onValueChange={(v) => setPdfDevice(v as PdfDevice)}
                    disabled={pdfBusy !== null}
                  >
                    <SelectTrigger className="h-9 w-[200px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {PDF_DEVICES.map((d) => (
                        <SelectItem key={d.value} value={d.value}>{d.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col gap-1">
                  <Label className="text-xs text-muted-foreground">Format</Label>
                  <Select
                    value={pdfFormat}
                    onValueChange={(v) => setPdfFormat(v as typeof pdfFormat)}
                    disabled={pdfBusy !== null}
                  >
                    <SelectTrigger className="h-9 w-[110px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="a4">A4</SelectItem>
                      <SelectItem value="a5">A5</SelectItem>
                      <SelectItem value="letter">Letter</SelectItem>
                      <SelectItem value="legal">Legal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col gap-1">
                  <Label className="text-xs text-muted-foreground">Orientacja</Label>
                  <Select
                    value={pdfOrientation}
                    onValueChange={(v) => setPdfOrientation(v as typeof pdfOrientation)}
                    disabled={pdfBusy !== null}
                  >
                    <SelectTrigger className="h-9 w-[130px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="portrait">Pionowa</SelectItem>
                      <SelectItem value="landscape">Pozioma</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col gap-1">
                  <Label className="text-xs text-muted-foreground">Skala</Label>
                  <Select
                    value={pdfScaleMode}
                    onValueChange={(v) => setPdfScaleMode(v as typeof pdfScaleMode)}
                    disabled={pdfBusy !== null}
                  >
                    <SelectTrigger className="h-9 w-[150px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fit">Dopasuj do strony</SelectItem>
                      <SelectItem value="100">100%</SelectItem>
                      <SelectItem value="custom">Własny %</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                {pdfScaleMode === "custom" && (
                  <div className="flex flex-col gap-1">
                    <Label className="text-xs text-muted-foreground" htmlFor="pdf-scale-custom">
                      %
                    </Label>
                    <Input
                      id="pdf-scale-custom"
                      type="number"
                      min={25}
                      max={400}
                      step={5}
                      value={pdfScaleCustom}
                      onChange={(e) => setPdfScaleCustom(Number(e.target.value) || 100)}
                      disabled={pdfBusy !== null}
                      className="h-9 w-[90px]"
                    />
                  </div>
                )}
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => exportRecommendationPdf("preview")}
                  disabled={pdfBusy !== null}
                  aria-busy={pdfBusy === "preview"}
                >
                  {pdfBusy === "preview" ? "Generuję podgląd…" : "Podgląd PDF"}
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => exportRecommendationPdf("download")}
                  disabled={pdfBusy !== null}
                  aria-busy={pdfBusy === "download"}
                >
                  {pdfBusy === "download" ? "Generuję PDF…" : "Pobierz protokół PDF"}
                </Button>
              </div>
            </div>


            {fillers === "yes" && (
              <div className="mt-4 rounded-lg border border-destructive/50 bg-destructive/10 p-3 text-sm">
                <p className="font-semibold text-destructive">Rekomendacja kliniczna</p>
                <p className="mt-1">
                  Pacjentka po implantacji HA / botoksu — laser pikosekundowy <strong>wykluczony</strong>.
                  Rekomendowane: <strong>laser tulowy</strong> (penetracja ~0,1 mm),
                  <strong> radiofrekwencja (Secret RF)</strong> i <strong>HIFU</strong>.
                </p>
                <details className="mt-3 group">
                  <summary className="cursor-pointer text-xs font-medium text-destructive underline-offset-2 hover:underline">
                    Dlaczego tak?
                  </summary>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed">
                    <li>
                      <strong>Pikosekunda (1064/532 nm)</strong> — impuls pikosekundowy rozbija
                      ksenobiotyki (HA, PLLA, PCL) na fragmenty molekularne. Skutek: grawitacyjny
                      spływ wypełniacza z powiek i czoła do oczodołu oraz migracja w okolicę
                      ust i żuchwy. Botoks po pikosekundzie traci aktywność biologiczną.
                    </li>
                    <li>
                      <strong>Laser tulowy (1927 nm)</strong> — woda jest dominującym chromoforem,
                      penetracja ~0,1 mm zatrzymuje energię w naskórku. Wypełniacze w skórze
                      właściwej i tkance podskórnej pozostają nienaruszone.
                    </li>
                    <li>
                      <strong>Secret RF (mikronakłucia + RF)</strong> — energia cieplna
                      uwalniana punktowo z igieł w skórze właściwej; nie powoduje fotomechanicznej
                      fragmentacji wypełniacza ani denaturacji toksyny botulinowej.
                    </li>
                    <li>
                      <strong>HIFU</strong> — skupiona fala ultradźwiękowa działa głębiej (SMAS),
                      omija warstwę implantów HA i nie zaburza struktury wypełniacza.
                    </li>
                  </ul>
                </details>
              </div>
            )}
            {fillers === "no" && (
              <div className="mt-4 rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-3 text-sm">
                <p className="font-semibold text-emerald-700 dark:text-emerald-400">
                  Rekomendacja kliniczna
                </p>
                <p className="mt-1">
                  Brak wypełniaczy w wywiadzie — pełna paleta laserów dostępna, w tym
                  <strong> laser pikosekundowy</strong> wg fenotypu.
                </p>
                <details className="mt-3 group">
                  <summary className="cursor-pointer text-xs font-medium text-emerald-700 dark:text-emerald-400 underline-offset-2 hover:underline">
                    Dlaczego tak?
                  </summary>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed">
                    <li>
                      Bez implantów HA / botoksu nie ma ryzyka fragmentacji ksenobiotyków
                      ani migracji wypełniacza — pikosekunda jest bezpieczna.
                    </li>
                    <li>
                      Wybór urządzenia opiera się wyłącznie na fenotypie MSC i wskazaniach
                      (przebarwienia, faktura, naczynia, łojotok).
                    </li>
                    <li>
                      Warto przed zabiegiem potwierdzić wywiad pisemnie — zabieg medycyny
                      estetycznej w ostatnich 6–12 mies. wymaga ponownego pytania.
                    </li>
                  </ul>
                </details>
              </div>
            )}
            {fillers === null && (
              <div className="mt-4 rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-xs">
                Uzupełnij wywiad o wypełniaczach/botoksie powyżej, aby otrzymać precyzyjną rekomendację doboru lasera.
              </div>
            )}

            {fillers === "yes" && (
              <div className="mt-4 rounded-lg border border-destructive/30 bg-background p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-destructive">
                  Przeciwwskazania i ostrzeżenia — zweryfikuj przed zabiegiem
                </p>
                <ul className="mt-3 space-y-2 text-sm">
                  {[
                    "NIE wykonywać lasera pikosekundowego (PicoKing) — ryzyko fragmentacji i migracji wypełniacza.",
                    "NIE wykonywać IPL ani Nd:YAG długoimpulsowego nad obszarem z HA / PLLA / PCL.",
                    "Odstęp od ostatniej iniekcji HA: min. 2 tygodnie przed jakimkolwiek zabiegiem energetycznym.",
                    "Odstęp od botoksu: min. 2 tygodnie (RF/HIFU może osłabić efekt toksyny).",
                    "Udokumentować lokalizację, rodzaj i datę wypełniacza (karta pacjenta + zgoda).",
                    "Ostrzec pacjentkę: po RF/HIFU możliwe szybsze resorbowanie HA.",
                    "Brak aktywnych ognisk zapalnych, opryszczki, ziarniniaków poiniekcyjnych w polu zabiegu.",
                    "Tulowy: bezpieczny dla naskórka, ale unikać agresywnych parametrów nad świeżym HA.",
                  ].map((c) => (
                    <li key={c} className="flex gap-2">
                      <span className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-destructive" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {fillers === "no" && (
              <div className="mt-4 rounded-lg border border-emerald-500/30 bg-background p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                  Standardowa checklista przed zabiegiem energetycznym
                </p>
                <ul className="mt-3 space-y-2 text-sm">
                  {[
                    "Brak ciąży i karmienia piersią.",
                    "Brak fotouczulaczy w ostatnich 48 h (izotretynoina, doksycyklina, dziurawiec).",
                    "Brak świeżej opalenizny / solarium (min. 4 tyg.).",
                    "Brak aktywnej opryszczki, infekcji skóry, świeżych ran w polu zabiegu.",
                    "Brak rozrusznika / aktywnych implantów elektronicznych (RF, HIFU).",
                    "Potwierdzenie wywiadu o medycynie estetycznej w ostatnich 12 mies. (pytaj ponownie!).",
                    "Zgoda pacjentki uzyskana, fototyp Fitzpatricka określony.",
                    "Test plamkowy dla pacjentek z fototypem IV–VI.",
                  ].map((c) => (
                    <li key={c} className="flex gap-2">
                      <span className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}




            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {protocols.map((p) => (
                <Link
                  key={p.to}
                  to={p.to}
                  className="rounded-xl border bg-background p-4 transition hover:border-primary hover:bg-primary/5"
                >
                  <p className="font-medium">{p.label}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{p.desc}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {scanId && history.length > 0 && (
        <section className="mt-12">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h3 className="font-display text-lg">Historia diagnoz tego skanu</h3>
              <p className="mt-1 text-xs text-muted-foreground">
                Każde uruchomienie analizy AI dla tego kadru — od najnowszego.
              </p>
            </div>
            <div className="flex flex-wrap items-end gap-2">
              <div className="flex flex-col">
                <label htmlFor="export-from" className="text-[10px] uppercase tracking-wider text-muted-foreground">Od</label>
                <input
                  id="export-from"
                  type="date"
                  value={exportFrom}
                  max={exportTo || undefined}
                  onChange={(e) => setExportFrom(e.target.value)}
                  className="h-9 rounded-md border bg-background px-2 text-sm"
                />
              </div>
              <div className="flex flex-col">
                <label htmlFor="export-to" className="text-[10px] uppercase tracking-wider text-muted-foreground">Do</label>
                <input
                  id="export-to"
                  type="date"
                  value={exportTo}
                  min={exportFrom || undefined}
                  onChange={(e) => setExportTo(e.target.value)}
                  className="h-9 rounded-md border bg-background px-2 text-sm"
                />
              </div>
              {(exportFrom || exportTo) && (
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={() => { setExportFrom(""); setExportTo(""); }}
                >
                  Wyczyść
                </Button>
              )}
              <span className="text-xs text-muted-foreground self-center">
                {filteredHistory.length} z {history.length}
              </span>
              <Button type="button" size="sm" variant="outline" onClick={exportHistoryCsv} disabled={!canExport} title={rangeError ?? undefined}>
                {exportFrom || exportTo ? "Eksport CSV" : "Eksportuj wszystko (CSV)"}
              </Button>
              <Button type="button" size="sm" variant="outline" onClick={exportHistoryPdf} disabled={!canExport} title={rangeError ?? undefined}>
                {exportFrom || exportTo ? "Eksport PDF" : "Eksportuj wszystko (PDF)"}
              </Button>
            </div>
          </div>

          {rangeError && (
            <div
              role="alert"
              className="mt-4 rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-xs text-destructive"
            >
              {rangeError} Popraw zakres dat, aby kontynuować eksport.
            </div>
          )}

          <div className="mt-4 rounded-lg border bg-muted/30 p-3 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-medium">
                Podgląd eksportu:{" "}
                <span className="text-primary">{filteredHistory.length}</span>{" "}
                {filteredHistory.length === 1 ? "wpis" : "wpisów"} trafi do CSV / PDF
                {exportFrom || exportTo ? (
                  <span className="text-muted-foreground"> (zakres {exportFrom || "…"} – {exportTo || "…"})</span>
                ) : (
                  <span className="text-muted-foreground"> (cała historia)</span>
                )}
              </div>
              {filteredHistory.length > 0 && (
                <div className="text-muted-foreground">
                  Najstarszy: {new Date(filteredHistory[filteredHistory.length - 1].created_at).toLocaleDateString("pl-PL")}
                  {" · "}
                  Najnowszy: {new Date(filteredHistory[0].created_at).toLocaleDateString("pl-PL")}
                </div>
              )}
            </div>
            {filteredHistory.length > 0 ? (
              <ul className="mt-2 max-h-32 overflow-y-auto space-y-1">
                {filteredHistory.slice(0, 10).map((h) => (
                  <li key={h.id} className="flex justify-between gap-3 text-muted-foreground">
                    <span>{new Date(h.created_at).toLocaleString("pl-PL")}</span>
                    <span className="truncate">{h.code ?? "—"}{h.phenotype ? ` · ${h.phenotype}` : ""}</span>
                  </li>
                ))}
                {filteredHistory.length > 10 && (
                  <li className="text-muted-foreground/70">…i jeszcze {filteredHistory.length - 10}</li>
                )}
              </ul>
            ) : (
              <p className="mt-2 text-muted-foreground">Brak wpisów w wybranym zakresie — zmień daty lub wyczyść filtr.</p>
            )}
          </div>

          <ol className="mt-4 relative border-l pl-5 space-y-5">

            {history.map((h, idx) => {
              const sym = h.symptoms ?? {};
              const chips = [
                ...(sym.lokalizacje ?? []),
                ...(sym.objawy ?? []),
                ...(sym.wyzwalacze ?? []),
              ];
              return (
                <li key={h.id} className="relative">
                  <span className="absolute -left-[26px] top-1.5 h-2.5 w-2.5 rounded-full bg-primary" />
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="text-[11px] uppercase tracking-wider text-muted-foreground">
                      {new Date(h.created_at).toLocaleString("pl-PL")}
                    </span>
                    {idx === 0 && (
                      <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] text-primary">
                        najnowsza
                      </span>
                    )}
                  </div>
                  <p className="mt-1 font-medium">
                    {h.code ?? "—"}{" "}
                    <span className="text-xs text-muted-foreground">
                      {h.phenotype ? `· ${h.phenotype}` : ""}
                    </span>
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Świąd NRS {sym.swiad ?? 0} · Rumień CEA {sym.rumienCEA ?? 0}
                    {sym.wiek ? ` · wiek ${sym.wiek}` : ""}
                  </p>
                  {chips.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {chips.map((c, i) => (
                        <span
                          key={`${h.id}-${i}`}
                          className="rounded-full border bg-background px-2 py-0.5 text-[11px] text-muted-foreground"
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  )}
                  {sym.uwagi && (
                    <p className="mt-2 text-xs italic text-muted-foreground">„{sym.uwagi}”</p>
                  )}
                </li>
              );
            })}
          </ol>
        </section>
      )}

      {scans.length > 0 && (

        <section className="mt-12">
          <h3 className="font-display text-lg">Moje skany</h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Kliknij „Edytuj kadr”, aby poprawić ujęcie i uruchomić diagnozę ponownie.
          </p>
          <div className="mt-4 grid gap-3 grid-cols-2 sm:grid-cols-3">
            {scans.map((s) => {
              const thumb = scanThumbs[s.image_path];
              const code = s.result?.code;
              return (
                <div key={s.id} className="rounded-xl border bg-card p-2">
                  {thumb ? (
                    <img
                      src={thumb}
                      alt="Skan skóry"
                      className="aspect-square w-full rounded-lg object-cover"
                      loading="lazy" decoding="async"
                    />
                  ) : (
                    <div className="aspect-square w-full rounded-lg bg-muted" />
                  )}
                  <div className="mt-2 text-[11px] text-muted-foreground">
                    {new Date(s.created_at).toLocaleString("pl-PL")}
                    {code ? ` · ${code}` : ""}
                  </div>
                  <Link
                    to="/myskincode-tool"
                    search={{ scan: s.id }}
                    className="mt-2 inline-block text-xs font-medium text-primary hover:underline"
                  >
                    Edytuj kadr →
                  </Link>
                </div>
              );
            })}
          </div>
        </section>
      )}

      <p className="mt-10 text-xs text-muted-foreground">
        Narzędzie wspomagające (CDSS). Nie diagnozuje chorób. Ostateczna decyzja należy do
        wykwalifikowanego operatora.
      </p>

      <Dialog
        open={!!pdfPreview}
        onOpenChange={(open) => {
          if (!open) {
            if (pdfPreview?.url) URL.revokeObjectURL(pdfPreview.url);
            setPdfPreview(null);
          }
        }}
      >
        <DialogContent className="max-w-5xl w-[95vw] h-[90vh] flex flex-col p-0 gap-0">
          <DialogHeader className="p-4 border-b">
            <DialogTitle>Podgląd protokołu PDF</DialogTitle>
          </DialogHeader>
          <div className="flex-1 min-h-0 bg-muted">
            {pdfPreview && (
              <iframe
                id="pdf-preview-frame"
                src={buildPdfViewUrl(pdfPreview.url)}
                title="Podgląd PDF"
                className="w-full h-full border-0"
              />
            )}
          </div>
          <DialogFooter className="p-3 border-t gap-2 sm:gap-2">
            <Button
              variant="outline"
              onClick={() => {
                if (pdfPreview?.url) URL.revokeObjectURL(pdfPreview.url);
                setPdfPreview(null);
              }}
            >
              Zamknij
            </Button>
            <Button
              variant="outline"
              onClick={async () => {
                if (!pdfPreview) return;
                const toastId = toast.loading("Przygotowuję wydruk…");
                try {
                  // Dedykowany ukryty iframe = drukowany jest WYŁĄCZNIE PDF,
                  // bez UI strony i bez układu kontenera dialogu.
                  const old = document.getElementById("pdf-print-frame");
                  if (old) old.remove();
                  const frame = document.createElement("iframe");
                  frame.id = "pdf-print-frame";
                  frame.setAttribute("aria-hidden", "true");
                  frame.style.position = "fixed";
                  frame.style.right = "0";
                  frame.style.bottom = "0";
                  frame.style.width = "0";
                  frame.style.height = "0";
                  frame.style.border = "0";
                  frame.style.opacity = "0";
                  frame.src = buildPdfViewUrl(pdfPreview.url);
                  document.body.appendChild(frame);

                  await new Promise<void>((resolve, reject) => {
                    const timer = setTimeout(
                      () => reject(new Error("Przekroczono czas ładowania PDF.")),
                      15000,
                    );
                    frame.addEventListener("load", () => {
                      clearTimeout(timer);
                      // Mały odstęp na render PDF wewnątrz iframe (Chrome/Edge).
                      setTimeout(() => resolve(), 250);
                    });
                    frame.addEventListener("error", () => {
                      clearTimeout(timer);
                      reject(new Error("Nie udało się załadować PDF do druku."));
                    });
                  });

                  const cw = frame.contentWindow;
                  if (!cw) throw new Error("Brak dostępu do okna wydruku.");
                  cw.focus();
                  cw.print();
                  toast.success("Otwarto okno wydruku.", { id: toastId });

                  // Sprzątanie po zamknięciu dialogu drukowania.
                  const cleanup = () => {
                    setTimeout(() => frame.remove(), 1000);
                    window.removeEventListener("focus", cleanup);
                  };
                  window.addEventListener("focus", cleanup);
                } catch (err) {
                  console.error("Print failed", err);
                  // Fallback: nowa karta z plikiem, użytkownik drukuje stamtąd.
                  const w = window.open(buildPdfViewUrl(pdfPreview.url), "_blank");
                  if (w) {
                    w.addEventListener("load", () => {
                      w.focus();
                      try { w.print(); } catch { /* ignore */ }
                    });
                    toast.message("Otwarto PDF w nowej karcie — użyj Drukuj.", { id: toastId });
                  } else {
                    toast.error(
                      err instanceof Error
                        ? `Nie udało się wydrukować: ${err.message}`
                        : "Nie udało się otworzyć okna wydruku.",
                      { id: toastId },
                    );
                  }
                }
              }}
            >
              Drukuj
            </Button>
            <Button
              onClick={() => {
                if (!pdfPreview) return;
                const a = document.createElement("a");
                a.href = pdfPreview.url;
                a.download = pdfPreview.filename;
                document.body.appendChild(a);
                a.click();
                a.remove();
                toast.success("Protokół PDF pobrany.");
              }}
            >
              Pobierz PDF
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </main>
  );
}


function Group({
  title, items, selected, onToggle,
}: {
  title: string; items: string[]; selected: string[]; onToggle: (v: string) => void;
}) {
  return (
    <div>
      <Label className="text-xs">{title}</Label>
      <div className="mt-2 flex flex-wrap gap-2">
        {items.map((it) => {
          const active = selected.includes(it);
          return (
            <button
              type="button"
              key={it}
              onClick={() => onToggle(it)}
              className={`rounded-full border px-3 py-1 text-xs transition ${
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background hover:border-primary/60"
              }`}
            >
              {it}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ResultList({ title, items }: { title: string; items: string[] }) {
  if (!items?.length) return null;
  return (
    <div className="mt-4">
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{title}</p>
      <ul className="mt-1 list-disc pl-5 text-sm space-y-1">
        {items.map((it, i) => <li key={i}>{it}</li>)}
      </ul>
    </div>
  );
}
