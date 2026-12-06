import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { SwitchCamera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { toast } from "sonner";
import type { SessionStepThresholds, SessionShot } from "@/lib/msc-session-pdf";
// generateSessionPdf jest importowany dynamicznie przy podglądzie/eksporcie PDF.
import cameraLensAsset from "@/assets/msc/msc-portrait-3.webp.asset.json";
import {
  useDeviceTilt,
  useDeviceMotion,
  DistanceBar,
  LevelBubble,
  LevelPermissionButton,
} from "@/components/myskincode/CameraGuides";
import { CloudSyncPanel } from "@/components/myskincode/CloudSyncPanel";
import { trackEvent, Events } from "@/lib/analytics";
import { extractWhiteCardCalibrationFromRgba, saveWhiteCardCalibration } from "@/lib/mscOpticalConfrontation";


/**
 * Tryb sesji zdjęciowej MSC — zestaw ujęć (kalibracja + ROI) z automatyczną
 * weryfikacją jakości w locie: ostrość (Laplacian), ekspozycja, kontrast,
 * balans bieli i szacunek dystansu. Ujęcie auto-shoot po 1,2 s stabilnych
 * zielonych metryk (lub ręcznie).
 */

type Caps = MediaTrackCapabilities & {
  zoom?: { min: number; max: number; step?: number };
  torch?: boolean;
  exposureCompensation?: { min: number; max: number; step?: number };
};
type Patch = MediaTrackConstraintSet & { zoom?: number; torch?: boolean; exposureCompensation?: number };

type Guide = "box" | "boxClose" | "oval" | "macroLoupe";

type Step = {
  id: string;
  label: string;
  hint: string;
  guide: Guide;
  /** Wymagane jasności Y (0-255). */
  minY: number; maxY: number;
  /** Minimalna ostrość (Laplacian variance na grayscale 200x200). */
  minSharp: number;
  /** Minimalny kontrast (std dev Y). */
  minContrast: number;
  /** Maks. odchylenie balansu bieli |R/G-1| i |B/G-1|. */
  maxWB: number;
  /** Czy wymagać białej powierzchni (kalibracja). */
  requireWhite?: boolean;
  /** Oczekiwany dystans cm (do hintu i oceny przez wielkość twarzy). */
  distanceCm: { min: number; max: number };
  /** Maks. % pikseli skrajnie jasnych (Y>=250) lub skrajnie ciemnych (Y<=5). */
  maxClipPct?: number;
};

const STEPS: Step[] = [
  {
    id: "white-card",
    label: "1. Kalibracja — biała kartka A4",
    hint: "Wypełnij kadr białą kartką, równo oświetloną, bez cienia. Trzymaj 20–30 cm od obiektywu.",
    guide: "box",
    minY: 170, maxY: 240, minSharp: 30, minContrast: 0, maxWB: 0.08, requireWhite: true,
    distanceCm: { min: 15, max: 35 },
  },
  {
    id: "overview",
    label: "2. Widok ogólny twarzy",
    hint: "Cała twarz w owalu, oczy na linii górnej trzeciej. Dystans ~45–55 cm.",
    guide: "oval",
    minY: 110, maxY: 230, minSharp: 70, minContrast: 18, maxWB: 0.12,
    distanceCm: { min: 40, max: 60 },
  },
  {
    id: "cheek-left",
    label: "3. Lewy policzek",
    hint: "Policzek wypełnia ramkę, dystans 20–30 cm, bez cieni z jednej strony.",
    guide: "boxClose",
    minY: 120, maxY: 225, minSharp: 110, minContrast: 16, maxWB: 0.12,
    distanceCm: { min: 18, max: 32 },
  },
  {
    id: "cheek-right",
    label: "4. Prawy policzek",
    hint: "Policzek wypełnia ramkę, dystans 20–30 cm.",
    guide: "boxClose",
    minY: 120, maxY: 225, minSharp: 110, minContrast: 16, maxWB: 0.12,
    distanceCm: { min: 18, max: 32 },
  },
  {
    id: "forehead",
    label: "5. Czoło",
    hint: "Czoło wypełnia ramkę — odgarnij włosy. Dystans 20–30 cm.",
    guide: "boxClose",
    minY: 120, maxY: 225, minSharp: 110, minContrast: 16, maxWB: 0.12,
    distanceCm: { min: 18, max: 32 },
  },
  {
    id: "nose",
    label: "6. Nos / strefa T",
    hint: "Środkowa partia nosa w ramce, dystans 18–25 cm.",
    guide: "boxClose",
    minY: 120, maxY: 225, minSharp: 110, minContrast: 16, maxWB: 0.12,
    distanceCm: { min: 16, max: 28 },
  },
  {
    id: "macro-keratinization",
    label: "7. Zbliżenie MAKRO — keratynizacja / złuszczanie",
    hint: "Przybliż obiektyw na 8–15 cm w jednorodnym świetle — uchwyć mikropłatki złuszczania i suchość BHL.",
    guide: "macroLoupe",
    minY: 112, maxY: 234, minSharp: 120, minContrast: 13, maxWB: 0.14,
    distanceCm: { min: 8, max: 16 },
  },
];

type Metrics = {
  y: number;          // mean luminance
  contrast: number;   // std dev of Y
  sharpness: number;  // Laplacian variance
  rgGain: number;
  bgGain: number;
  faceFill?: number;  // 0..1 (FaceDetector heuristic)
  distanceCm?: number;
  /** Procent pikseli z Y>=250 (prześwietlenie/odbicie błysku). */
  clipHigh: number;
  /** Procent pikseli z Y<=5 (zmiażdżone czernie). */
  clipLow: number;
};

type CheckResult = {
  ok: boolean;
  pass: { exposure: boolean; contrast: boolean; sharpness: boolean; wb: boolean; white: boolean; distance: boolean; clip: boolean };
  reasons: string[];
};

type Shot = {
  stepId: string;
  dataUrl: string;
  metrics: Metrics;
  takenAt: number;
};

type FaceDetectorLike = new (opts?: { maxDetectedFaces?: number; fastMode?: boolean }) => {
  detect: (src: CanvasImageSource) => Promise<Array<{ boundingBox: DOMRectReadOnly }>>;
};

function evalStep(step: Step, m: Metrics): CheckResult {
  const reasons: string[] = [];
  const exposure = m.y >= step.minY && m.y <= step.maxY;
  if (!exposure) reasons.push(m.y < step.minY ? `Za ciemno (Y=${m.y.toFixed(0)})` : `Prześwietlenie (Y=${m.y.toFixed(0)})`);
  const contrast = m.contrast >= step.minContrast;
  if (!contrast) reasons.push(`Niski kontrast (σ=${m.contrast.toFixed(0)})`);
  const sharpness = m.sharpness >= step.minSharp;
  if (!sharpness) reasons.push(`Rozmazanie (Lap=${m.sharpness.toFixed(0)})`);
  const wb = Math.abs(m.rgGain - 1) <= step.maxWB && Math.abs(m.bgGain - 1) <= step.maxWB;
  if (!wb) reasons.push(`WB odchylony (R/G=${m.rgGain.toFixed(2)}, B/G=${m.bgGain.toFixed(2)})`);
  const white = !step.requireWhite || (m.y > 180 && Math.abs(m.rgGain - 1) < 0.06 && Math.abs(m.bgGain - 1) < 0.06);
  if (!white) reasons.push("Powierzchnia nie wygląda jak neutralna biel");
  let distance = true;
  if (m.distanceCm != null) {
    distance = m.distanceCm >= step.distanceCm.min && m.distanceCm <= step.distanceCm.max;
    if (!distance) {
      reasons.push(m.distanceCm < step.distanceCm.min
        ? `Zbyt blisko (~${m.distanceCm.toFixed(0)} cm)` : `Zbyt daleko (~${m.distanceCm.toFixed(0)} cm)`);
    }
  }
  const maxClip = step.maxClipPct ?? (step.requireWhite ? 8 : 3);
  const clip = m.clipHigh <= maxClip && m.clipLow <= maxClip;
  if (!clip) {
    if (m.clipHigh > maxClip) reasons.push(`Odbicie/prześwietlenie (${m.clipHigh.toFixed(1)}% Y≥250)`);
    if (m.clipLow > maxClip) reasons.push(`Czarne plamy (${m.clipLow.toFixed(1)}% Y≤5)`);
  }
  const ok = exposure && contrast && sharpness && wb && white && distance && clip;
  return { ok, pass: { exposure, contrast, sharpness, wb, white, distance, clip }, reasons };
}

function computeMetrics(canvas: HTMLCanvasElement): Metrics {
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return { y: 0, contrast: 0, sharpness: 0, rgGain: 1, bgGain: 1, clipHigh: 0, clipLow: 0 };
  const W = canvas.width, H = canvas.height;
  // Sample center 60% area
  const sx = Math.floor(W * 0.2), sy = Math.floor(H * 0.2);
  const sw = Math.floor(W * 0.6), sh = Math.floor(H * 0.6);
  const img = ctx.getImageData(sx, sy, sw, sh);
  const d = img.data;
  let sR = 0, sG = 0, sB = 0, sY = 0, sY2 = 0;
  let cHi = 0, cLo = 0;
  const n = d.length / 4;
  for (let i = 0; i < d.length; i += 4) {
    const r = d[i], g = d[i + 1], b = d[i + 2];
    sR += r; sG += g; sB += b;
    const y = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    sY += y; sY2 += y * y;
    if (y >= 250) cHi++;
    else if (y <= 5) cLo++;
  }
  const meanR = sR / n, meanG = sG / n, meanB = sB / n;
  const meanY = sY / n;
  const stdY = Math.sqrt(Math.max(0, sY2 / n - meanY * meanY));

  // Laplacian variance on grayscale downsampled to 160 wide
  const targetW = 160;
  const scale = targetW / sw;
  const tH = Math.max(1, Math.floor(sh * scale));
  const tmp = document.createElement("canvas");
  tmp.width = targetW; tmp.height = tH;
  const tctx = tmp.getContext("2d", { willReadFrequently: true })!;
  tctx.drawImage(canvas, sx, sy, sw, sh, 0, 0, targetW, tH);
  const g = tctx.getImageData(0, 0, targetW, tH).data;
  const gray = new Float32Array(targetW * tH);
  for (let i = 0, j = 0; i < g.length; i += 4, j++) {
    gray[j] = 0.2126 * g[i] + 0.7152 * g[i + 1] + 0.0722 * g[i + 2];
  }
  let sL = 0, sL2 = 0, ln = 0;
  for (let y = 1; y < tH - 1; y++) {
    for (let x = 1; x < targetW - 1; x++) {
      const idx = y * targetW + x;
      const v = -gray[idx - targetW] - gray[idx - 1] + 4 * gray[idx] - gray[idx + 1] - gray[idx + targetW];
      sL += v; sL2 += v * v; ln++;
    }
  }
  const meanL = sL / Math.max(1, ln);
  const lapVar = sL2 / Math.max(1, ln) - meanL * meanL;

  return {
    y: meanY,
    contrast: stdY,
    sharpness: lapVar,
    rgGain: meanR / Math.max(1, meanG),
    bgGain: meanB / Math.max(1, meanG),
    clipHigh: (cHi / n) * 100,
    clipLow: (cLo / n) * 100,
  };
}

/** Szacuje dystans z szerokości twarzy w pikselach (FaceDetector). Kalibracja przybliżona. */
function estimateDistanceFromFace(faceW: number, frameW: number): number {
  // Przy ~14 cm szerokości twarzy i dystansie 30 cm twarz zajmuje ~40% kadru.
  // distance ∝ 1 / faceW. Stała kalibracyjna dobrana empirycznie.
  if (faceW <= 0) return 0;
  const ratio = faceW / frameW;
  return Math.round(12 / Math.max(0.05, ratio));
}

export function CameraSession({ onSendToDiagnosis, onSendMacroToDiagnosis }: { onSendToDiagnosis: (dataUrl: string) => void; onSendMacroToDiagnosis?: (dataUrl: string) => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const probeCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);
  const stableSinceRef = useRef<number | null>(null);
  const faceDetectorRef = useRef<InstanceType<FaceDetectorLike> | null>(null);

  const [active, setActive] = useState(false);
  const [busy, setBusy] = useState(false);
  const [caps, setCaps] = useState<Caps | null>(null);
  const [zoom, setZoom] = useState<number | null>(null);
  const [ev, setEv] = useState<number | null>(null);
  const [torch, setTorch] = useState(false);
  const [autoShoot, setAutoShoot] = useState(true);
  const [stepIdx, setStepIdx] = useState(0);
  const [metrics, setMetrics] = useState<Metrics | null>(null);
  const [check, setCheck] = useState<CheckResult | null>(null);
  const [shots, setShots] = useState<Shot[]>([]);

  // Trwały status zrobionych ujęć per cel (stepId) — przeżywa odświeżenie strony.
  // Trzymamy tylko lekkie metadane (bez dataUrl), żeby nie wypełnić localStorage.
  type StepStatus = { takenAt: number; y: number; sharpness: number; contrast: number; stepLabel?: string };
  const STATUS_KEY = "msc.session.stepStatus.v1"; // klucz historyczny — zostawiamy by nie zerwać zapisanych sesji
  const STATUS_KIND = "msc.session.stepStatus";
  const CURRENT_STATUS_VERSION = 2;

  // ——— Migracje formatu eksportu/importu JSON ———
  // Każda funkcja podnosi wersję n → n+1. Dzięki temu pliki zapisane w starszym
  // formacie nadal działają po aktualizacjach narzędzia.
  type AnyFile = { kind?: string; version?: number; exportedAt?: string; status?: Record<string, unknown> } & Record<string, unknown>;
  const statusMigrations: Record<number, (f: AnyFile) => AnyFile> = {
    // v1 → v2: dodano opcjonalne pole `stepLabel` w każdym wpisie (uzupełniane z STEPS, jeśli się da).
    1: (f) => {
      const status: Record<string, unknown> = {};
      const labelById = new Map(STEPS.map((s) => [s.id, s.label]));
      for (const [k, v] of Object.entries(f.status ?? {})) {
        const s = (v ?? {}) as Record<string, unknown>;
        status[k] = { ...s, stepLabel: typeof s.stepLabel === "string" ? s.stepLabel : labelById.get(k) };
      }
      return { ...f, version: 2, status };
    },
  };

  // ——— Walidacja pól wpisu statusu ———
  type FieldIssue = {
    field: "takenAt" | "y" | "sharpness" | "contrast" | "stepLabel" | "_root";
    reason: string;
    received?: string;
  };
  type StepIssue = { stepId: string; known: boolean; issues: FieldIssue[] };
  function describe(v: unknown): string {
    if (v === null) return "null";
    if (v === undefined) return "undefined";
    const t = typeof v;
    if (t === "number") return Number.isNaN(v as number) ? "NaN" : String(v);
    if (t === "string") {
      const s = v as string;
      return `"${s.length > 24 ? s.slice(0, 24) + "…" : s}"`;
    }
    if (t === "object") return Array.isArray(v) ? "array" : "object";
    return t;
  }
  function isFiniteNumber(v: unknown): v is number {
    return typeof v === "number" && Number.isFinite(v);
  }
  function validateEntry(stepId: string, raw: unknown, validIds: Set<string>): { ok: true; value: StepStatus } | { ok: false; issue: StepIssue } {
    const issues: FieldIssue[] = [];
    const known = validIds.has(stepId);
    if (!known) {
      issues.push({ field: "_root", reason: "nieznany stepId (nie ma takiego celu w bieżącej wersji narzędzia)" });
    }
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
      issues.push({ field: "_root", reason: "wpis musi być obiektem", received: describe(raw) });
      return { ok: false, issue: { stepId, known, issues } };
    }
    const s = raw as Record<string, unknown>;
    const now = Date.now();
    if (!isFiniteNumber(s.takenAt)) {
      issues.push({ field: "takenAt", reason: "wymagana skończona liczba (timestamp ms)", received: describe(s.takenAt) });
    } else if ((s.takenAt as number) <= 0 || (s.takenAt as number) > now + 24 * 3600_000) {
      issues.push({ field: "takenAt", reason: "timestamp poza zakresem (>0 i nie z odległej przyszłości)", received: describe(s.takenAt) });
    }
    if (!isFiniteNumber(s.y)) {
      issues.push({ field: "y", reason: "wymagana skończona liczba", received: describe(s.y) });
    } else if ((s.y as number) < 0 || (s.y as number) > 255) {
      issues.push({ field: "y", reason: "poza zakresem 0..255", received: describe(s.y) });
    }
    if (!isFiniteNumber(s.sharpness)) {
      issues.push({ field: "sharpness", reason: "wymagana skończona liczba", received: describe(s.sharpness) });
    } else if ((s.sharpness as number) < 0) {
      issues.push({ field: "sharpness", reason: "musi być >= 0", received: describe(s.sharpness) });
    }
    if (!isFiniteNumber(s.contrast)) {
      issues.push({ field: "contrast", reason: "wymagana skończona liczba", received: describe(s.contrast) });
    } else if ((s.contrast as number) < 0 || (s.contrast as number) > 255) {
      issues.push({ field: "contrast", reason: "poza zakresem 0..255", received: describe(s.contrast) });
    }
    if (s.stepLabel !== undefined && typeof s.stepLabel !== "string") {
      issues.push({ field: "stepLabel", reason: "jeśli obecne, musi być stringiem", received: describe(s.stepLabel) });
    }
    if (issues.length > 0 || !known) return { ok: false, issue: { stepId, known, issues } };
    return {
      ok: true,
      value: {
        takenAt: s.takenAt as number,
        y: s.y as number,
        sharpness: s.sharpness as number,
        contrast: s.contrast as number,
        ...(typeof s.stepLabel === "string" ? { stepLabel: s.stepLabel } : {}),
      },
    };
  }

  /** Rozpoznaje wejście (plik lub surowy mapping), migruje do bieżącej wersji i waliduje wpisy. */
  const normalizeStatusInput = useCallback(
    (raw: unknown): { entries: Record<string, StepStatus>; fromVersion: number; skipped: number; migratedThrough: number[]; issues: StepIssue[] } => {
      let file: AnyFile;
      if (raw && typeof raw === "object" && !("kind" in (raw as object)) && !("version" in (raw as object))) {
        file = { kind: STATUS_KIND, version: 1, status: raw as Record<string, unknown> };
      } else {
        file = (raw ?? {}) as AnyFile;
      }
      if (!file || file.kind !== STATUS_KIND) throw new Error("Nieprawidłowy format pliku (brak/zły `kind`).");
      const fromVersion = typeof file.version === "number" ? file.version : 1;
      if (fromVersion > CURRENT_STATUS_VERSION) {
        throw new Error(`Plik pochodzi z nowszej wersji (${fromVersion}) niż obsługiwana (${CURRENT_STATUS_VERSION}).`);
      }
      if (file.status !== undefined && (typeof file.status !== "object" || Array.isArray(file.status))) {
        throw new Error("Pole `status` musi być obiektem mapującym stepId → wpis.");
      }
      const migratedThrough: number[] = [];
      let cur = file;
      let v = fromVersion;
      while (v < CURRENT_STATUS_VERSION) {
        const migrate = statusMigrations[v];
        if (!migrate) throw new Error(`Brak migracji z wersji ${v} → ${v + 1}.`);
        cur = migrate(cur);
        v += 1;
        migratedThrough.push(v);
      }
      const validIds = new Set(STEPS.map((s) => s.id));
      const entries: Record<string, StepStatus> = {};
      const issues: StepIssue[] = [];
      for (const [k, val] of Object.entries(cur.status ?? {})) {
        const res = validateEntry(k, val, validIds);
        if (res.ok) entries[k] = res.value;
        else issues.push(res.issue);
      }
      return { entries, fromVersion, skipped: issues.length, migratedThrough, issues };
    },
    [],
  );

  const [persistedStatus, setPersistedStatus] = useState<Record<string, StepStatus>>(() => {
    if (typeof window === "undefined") return {};
    try {
      const raw = window.localStorage.getItem(STATUS_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      // localStorage historycznie trzymał surowy mapping albo opakowany plik — normalize obsłuży oba.
      return normalizeStatusInput(parsed).entries;
    } catch {
      return {};
    }
  });
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(STATUS_KEY, JSON.stringify(persistedStatus));
    } catch {
      /* quota / private mode — ignoruj */
    }
  }, [persistedStatus]);
  const recordStepStatus = useCallback((stepId: string, m: Metrics, takenAt: number) => {
    setPersistedStatus((prev) => ({
      ...prev,
      [stepId]: {
        takenAt,
        y: m.y,
        sharpness: m.sharpness,
        contrast: m.contrast,
        stepLabel: STEPS.find((s) => s.id === stepId)?.label,
      },
    }));
  }, []);
  const clearStepStatus = useCallback((stepId: string) => {
    setPersistedStatus((prev) => {
      if (!(stepId in prev)) return prev;
      const next = { ...prev };
      delete next[stepId];
      return next;
    });
  }, []);
  const clearAllStatus = useCallback(() => setPersistedStatus({}), []);

  const importStatusInputRef = useRef<HTMLInputElement | null>(null);
  const [importReport, setImportReport] = useState<{
    issues: StepIssue[];
    importedCount: number;
    skipped: number;
    fromVersion: number;
    migratedThrough: number[];
    fileName: string;
    at: number;
  } | null>(null);
  const exportStatus = useCallback(() => {
    try {
      const payload = {
        kind: STATUS_KIND,
        version: CURRENT_STATUS_VERSION,
        exportedAt: new Date().toISOString(),
        status: persistedStatus,
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const ts = new Date().toISOString().replace(/[:.]/g, "-");
      a.href = url;
      a.download = `msc-session-status-v${CURRENT_STATUS_VERSION}-${ts}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      toast.success("Wyeksportowano status sesji do pliku JSON.");
    } catch (e) {
      toast.error("Nie udało się wyeksportować statusu.", { description: (e as Error).message?.slice(0, 200) });
    }
  }, [persistedStatus]);
  const importStatus = useCallback(
    async (file: File) => {
      try {
        trackEvent(Events.ImportStart, { mode: "apply", size: file.size });
        if (file.size > 1_000_000) throw new Error("Plik jest zbyt duży (limit 1 MB).");
        const text = await file.text();
        const parsed = JSON.parse(text) as unknown;
        const { entries, fromVersion, skipped, migratedThrough, issues } = normalizeStatusInput(parsed);
        setPersistedStatus((prev) => ({ ...prev, ...entries }));
        const count = Object.keys(entries).length;
        if (issues.length > 0) trackEvent(Events.ImportValidationError, { count: issues.length, skipped });
        trackEvent(Events.ImportMerge, { applied: count, skipped, fromVersion, migrated: migratedThrough.length });
        const descParts: string[] = [];
        if (migratedThrough.length > 0) {
          descParts.push(`Zmigrowano format v${fromVersion} → v${CURRENT_STATUS_VERSION}.`);
        }
        if (issues.length > 0) {
          // Pełny raport per krok do konsoli — łatwo skopiować przy zgłoszeniu.
          console.warn("[myskincode] Import statusu — pominięte wpisy:", issues);
          setImportReport({
            issues,
            importedCount: count,
            skipped,
            fromVersion,
            migratedThrough,
            fileName: file.name,
            at: Date.now(),
          });
          toast.warning(`Pominięto nieprawidłowe wpisy: ${skipped}.`, {
            description: `Kliknij „Pokaż szczegóły", aby zobaczyć listę kroków i pól z błędami.`,
            duration: 10000,
            action: {
              label: "Pokaż szczegóły",
              onClick: () => {
                setImportReport((curr) =>
                  curr ??
                  ({
                    issues,
                    importedCount: count,
                    skipped,
                    fromVersion,
                    migratedThrough,
                    fileName: file.name,
                    at: Date.now(),
                  }),
                );
              },
            },
          });
        }
        toast.success(`Zaimportowano statusy: ${count}.`, {
          description: descParts.join(" ") || undefined,
        });
      } catch (e) {
        toast.error("Nie udało się zaimportować pliku.", { description: (e as Error).message?.slice(0, 200) });
      }
    },
    [normalizeStatusInput],
  );

  // ——— Dry-run: podgląd importu z wyborem wpisów i strategią scalania ———
  type MergeStrategy = "overwrite" | "keep-newer" | "only-missing";
  const [importPreview, setImportPreview] = useState<{
    entries: Record<string, StepStatus>;
    issues: StepIssue[];
    fromVersion: number;
    migratedThrough: number[];
    fileName: string;
    at: number;
    selected: Record<string, boolean>;
    strategy: MergeStrategy;
  } | null>(null);
  const importPreviewInputRef = useRef<HTMLInputElement | null>(null);

  const previewImport = useCallback(
    async (file: File) => {
      try {
        trackEvent(Events.ImportStart, { mode: "dry-run", size: file.size });
        if (file.size > 1_000_000) throw new Error("Plik jest zbyt duży (limit 1 MB).");
        const text = await file.text();
        const parsed = JSON.parse(text) as unknown;
        const { entries, fromVersion, migratedThrough, issues } = normalizeStatusInput(parsed);
        trackEvent(Events.ImportDryRun, { entries: Object.keys(entries).length, issues: issues.length, fromVersion });
        if (issues.length > 0) trackEvent(Events.ImportValidationError, { count: issues.length });
        const selected: Record<string, boolean> = {};
        for (const k of Object.keys(entries)) selected[k] = true;
        setImportPreview({
          entries,
          issues,
          fromVersion,
          migratedThrough,
          fileName: file.name,
          at: Date.now(),
          selected,
          strategy: "overwrite",
        });
        if (Object.keys(entries).length === 0 && issues.length === 0) {
          toast.info("Plik nie zawiera żadnych wpisów do importu.");
        }
      } catch (e) {
        toast.error("Nie udało się odczytać pliku.", { description: (e as Error).message?.slice(0, 200) });
      }
    },
    [normalizeStatusInput],
  );

  /** Decyduje, czy dany wpis ma trafić do persistedStatus zgodnie ze strategią scalania. */
  function shouldApply(stepId: string, incoming: StepStatus, prev: Record<string, StepStatus>, strategy: MergeStrategy): boolean {
    const existing = prev[stepId];
    if (!existing) return true;
    if (strategy === "overwrite") return true;
    if (strategy === "only-missing") return false;
    // keep-newer: tylko jeśli incoming.takenAt > existing.takenAt
    return incoming.takenAt > existing.takenAt;
  }

  const commitImportPreview = useCallback(() => {
    setImportPreview((curr) => {
      if (!curr) return curr;
      let appliedCount = 0;
      let skippedByStrategy = 0;
      let skippedByUnchecked = 0;
      setPersistedStatus((prev) => {
        const next = { ...prev };
        for (const [k, v] of Object.entries(curr.entries)) {
          if (!curr.selected[k]) { skippedByUnchecked += 1; continue; }
          if (shouldApply(k, v, prev, curr.strategy)) {
            next[k] = v;
            appliedCount += 1;
          } else {
            skippedByStrategy += 1;
          }
        }
        return next;
      });
      const desc: string[] = [];
      if (curr.migratedThrough.length > 0) desc.push(`Migracja v${curr.fromVersion} → v${CURRENT_STATUS_VERSION}.`);
      if (skippedByUnchecked > 0) desc.push(`Odznaczone: ${skippedByUnchecked}.`);
      if (skippedByStrategy > 0) desc.push(`Pominięte przez strategię: ${skippedByStrategy}.`);
      if (curr.issues.length > 0) desc.push(`Wpisy z błędami (nieimportowane): ${curr.issues.length}.`);
      toast.success(`Scalono wpisy: ${appliedCount}.`, { description: desc.join(" ") || undefined });
      trackEvent(Events.ImportMerge, { applied: appliedCount, skippedStrategy: skippedByStrategy, skippedUnchecked: skippedByUnchecked, strategy: curr.strategy });
      return null;
    });
  }, []);

  const [pdfPreview, setPdfPreview] = useState<{ url: string; filename: string } | null>(null);
  const [pdfViewMode, setPdfViewMode] = useState<"fit" | "a4">("fit");
  const [marginMm, setMarginMm] = useState<number>(14);
  const [showMarginGuides, setShowMarginGuides] = useState<boolean>(true);
  const [autoOpenExportedPdf, setAutoOpenExportedPdf] = useState<boolean>(() => {
    if (typeof window === "undefined") return true;
    try {
      const stored = window.localStorage.getItem("msc.autoOpenExportedPdf");
      return stored === null ? true : stored === "1";
    } catch {
      return true;
    }
  });
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem("msc.autoOpenExportedPdf", autoOpenExportedPdf ? "1" : "0");
    } catch {
      /* ignore */
    }
  }, [autoOpenExportedPdf]);
  const pdfInputRef = useRef<{ steps: SessionStepThresholds[]; shots: SessionShot[]; generatedAt: Date; userAgent: string | null; autoShoot: boolean; baseFilename: string } | null>(null);
  const printIframeRef = useRef<HTMLIFrameElement | null>(null);

  const closePdfPreview = useCallback(() => {
    setPdfPreview((prev) => {
      if (prev) URL.revokeObjectURL(prev.url);
      return null;
    });
    pdfInputRef.current = null;
  }, []);

  useEffect(() => () => { if (pdfPreview) URL.revokeObjectURL(pdfPreview.url); }, [pdfPreview]);

  const rebuildPdf = useCallback(async (mm: number) => {
    const src = pdfInputRef.current;
    if (!src) return;
    try {
      const { generateSessionPdf } = await import("@/lib/msc-session-pdf");
      const doc = await generateSessionPdf({
        steps: src.steps, shots: src.shots, generatedAt: src.generatedAt,
        userAgent: src.userAgent, autoShoot: src.autoShoot, marginMm: mm,
      });
      const blob = doc.output("blob");
      const url = URL.createObjectURL(blob);
      setPdfPreview((prev) => {
        if (prev) URL.revokeObjectURL(prev.url);
        return { url, filename: src.baseFilename };
      });
    } catch (e) {
      toast.error("Nie udało się zaktualizować podglądu PDF.", { description: (e as Error).message?.slice(0, 200) });
    }
  }, []);


  const [holdMs, setHoldMs] = useState(0);

  // ——— Edytowalne profile celów (tylko zakres dystansu cm) ———
  // Domyślnie używamy wartości z STEPS; użytkownik może je nadpisać przez
  // dialog „Profile celów". Override trzymamy w localStorage, by przeżyło reload.
  const PROFILE_KEY = "msc.session.profileOverrides.v1";
  type ProfileOverride = { distMin: number; distMax: number };
  const [profileOverrides, setProfileOverrides] = useState<Record<string, ProfileOverride>>(() => {
    if (typeof window === "undefined") return {};
    try {
      const raw = window.localStorage.getItem(PROFILE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw) as unknown;
      if (!parsed || typeof parsed !== "object") return {};
      const out: Record<string, ProfileOverride> = {};
      for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
        const o = v as Record<string, unknown>;
        const a = Number(o?.distMin), b = Number(o?.distMax);
        if (Number.isFinite(a) && Number.isFinite(b) && a >= 1 && b > a && b <= 200) {
          out[k] = { distMin: a, distMax: b };
        }
      }
      return out;
    } catch {
      return {};
    }
  });
  useEffect(() => {
    if (typeof window === "undefined") return;
    try { window.localStorage.setItem(PROFILE_KEY, JSON.stringify(profileOverrides)); }
    catch { /* ignore */ }
  }, [profileOverrides]);
  const stepsEff = useMemo<Step[]>(
    () =>
      STEPS.map((s) => {
        const o = profileOverrides[s.id];
        return o ? { ...s, distanceCm: { min: o.distMin, max: o.distMax } } : s;
      }),
    [profileOverrides],
  );
  const [profileEditorOpen, setProfileEditorOpen] = useState(false);

  const step = stepsEff[stepIdx];
  const tilt = useDeviceTilt(active);
  const motion = useDeviceMotion(active, 0.7);
  const showLevelPermission = active && tilt.needsPermission && !tilt.supported;


  const stop = useCallback(() => {
    if (rafRef.current) { cancelAnimationFrame(rafRef.current); rafRef.current = null; }
    const wasActive = streamRef.current !== null;
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setActive(false); setCaps(null);
    if (wasActive) trackEvent(Events.CameraSessionEnd);
  }, []);

  useEffect(() => () => stop(), [stop]);

  const applyPatch = useCallback(async (p: Patch) => {
    const t = streamRef.current?.getVideoTracks()[0];
    if (!t) return;
    try { await t.applyConstraints({ advanced: [p as MediaTrackConstraintSet] }); }
    catch { /* unsupported */ }
  }, []);

  const [facingMode, setFacingMode] = useState<"environment" | "user">(() => {
    if (typeof window === "undefined") return "user";
    try {
      const saved = window.localStorage.getItem("msc_camera_facing");
      if (saved === "environment" || saved === "user") return saved;
    } catch {}
    return "user";
  });

  const startWithFacing = useCallback(async (targetFacing: "environment" | "user") => {
    setBusy(true);
    try {
      stop();
      setTorch(false);
      let stream: MediaStream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          audio: false,
          video: { facingMode: { exact: targetFacing }, width: { ideal: 1920 }, height: { ideal: 1080 } },
        });
      } catch {
        stream = await navigator.mediaDevices.getUserMedia({
          audio: false,
          video: { facingMode: { ideal: targetFacing }, width: { ideal: 1920 }, height: { ideal: 1080 } },
        });
      }
      setFacingMode(targetFacing);
      try { window.localStorage.setItem("msc_camera_facing", targetFacing); } catch {}
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play().catch(() => {});
      }
      const track = stream.getVideoTracks()[0];
      const c = (track.getCapabilities?.() ?? {}) as Caps;
      setCaps(c);
      const s = track.getSettings() as Patch;
      if (typeof s.zoom === "number") setZoom(s.zoom);
      if (typeof s.exposureCompensation === "number") setEv(s.exposureCompensation);

      const FD = (window as unknown as { FaceDetector?: FaceDetectorLike }).FaceDetector;
      if (FD) {
        try { faceDetectorRef.current = new FD({ maxDetectedFaces: 1, fastMode: true }); }
        catch { faceDetectorRef.current = null; }
      }
      setActive(true);
      const settings = track.getSettings?.() ?? {};
      trackEvent(Events.CameraSessionStart, {
        facing: (settings as { facingMode?: string }).facingMode ?? "unknown",
        width: (settings as { width?: number }).width ?? null,
        height: (settings as { height?: number }).height ?? null,
      });
    } catch (e) {
      const err = e as Error;
      toast.error("Nie udało się uruchomić aparatu.", { description: err.message?.slice(0, 200) });
      trackEvent(Events.CameraError, { phase: "start", name: err.name || "Error", message: err.message?.slice(0, 80) });
    } finally {
      setBusy(false);
    }
  }, [stop]);

  const start = useCallback(() => startWithFacing(facingMode), [startWithFacing, facingMode]);

  const toggleFacingMode = useCallback(() => {
    const next: "environment" | "user" = facingMode === "user" ? "environment" : "user";
    setFacingMode(next);
    try { window.localStorage.setItem("msc_camera_facing", next); } catch {}
    if (active) {
      void startWithFacing(next);
    }
  }, [facingMode, active, startWithFacing]);

  const grabFrameCanvas = useCallback((): HTMLCanvasElement | null => {
    const v = videoRef.current;
    if (!v || !v.videoWidth) return null;
    let c = probeCanvasRef.current;
    if (!c) { c = document.createElement("canvas"); probeCanvasRef.current = c; }
    // Probe at smaller size for speed
    const w = Math.min(640, v.videoWidth);
    const h = Math.round(v.videoHeight * (w / v.videoWidth));
    c.width = w; c.height = h;
    const ctx = c.getContext("2d");
    if (!ctx) return null;
    ctx.drawImage(v, 0, 0, w, h);
    return c;
  }, []);

  const captureFullCanvas = useCallback((): HTMLCanvasElement | null => {
    const v = videoRef.current;
    if (!v || !v.videoWidth) return null;
    const c = document.createElement("canvas");
    c.width = v.videoWidth; c.height = v.videoHeight;
    const ctx = c.getContext("2d");
    if (!ctx) return null;
    if (facingMode === "user") {
      ctx.translate(c.width, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(v, 0, 0);
    if (facingMode === "user") ctx.setTransform(1, 0, 0, 1, 0, 0);
    return c;
  }, [facingMode]);

  const acceptShot = useCallback(() => {
    if (!metrics) return;
    const fullCanvas = captureFullCanvas();
    if (!fullCanvas) { toast.error("Brak klatki."); return; }
    const url = fullCanvas.toDataURL("image/jpeg", 0.93);
    const takenAt = Date.now();

    if (step.id === "white-card") {
      const ctx = fullCanvas.getContext("2d");
      if (ctx) {
        const img = ctx.getImageData(0, 0, fullCanvas.width, fullCanvas.height);
        const cal = extractWhiteCardCalibrationFromRgba(img.data, fullCanvas.width, fullCanvas.height);
        saveWhiteCardCalibration(cal);
        toast.success("Skalibrowano białą kartkę!", { description: cal.summary });
      }
    } else if (step.id === "macro-keratinization" && onSendMacroToDiagnosis) {
      const side = Math.floor(Math.min(fullCanvas.width, fullCanvas.height) * 0.6);
      const sx = Math.floor((fullCanvas.width - side) / 2);
      const sy = Math.floor((fullCanvas.height - side) / 2);
      const mc = document.createElement("canvas");
      mc.width = Math.min(1024, side);
      mc.height = Math.min(1024, side);
      const mctx = mc.getContext("2d");
      if (mctx) {
        mctx.drawImage(fullCanvas, sx, sy, side, side, 0, 0, mc.width, mc.height);
        onSendMacroToDiagnosis(mc.toDataURL("image/jpeg", 0.94));
      }
    }

    setShots((prev) => {
      const without = prev.filter((s) => s.stepId !== step.id);
      return [...without, { stepId: step.id, dataUrl: url, metrics, takenAt }];
    });
    recordStepStatus(step.id, metrics, takenAt);
    if (step.id !== "white-card") toast.success(`Zapisano: ${step.label}`);
    trackEvent(Events.CameraCapture, { stepId: step.id });
    stableSinceRef.current = null;
    setHoldMs(0);
    if (stepIdx < STEPS.length - 1) setStepIdx(stepIdx + 1);
  }, [metrics, captureFullCanvas, step, stepIdx, recordStepStatus, onSendMacroToDiagnosis]);


  // Probe loop
  useEffect(() => {
    if (!active) return;
    let cancelled = false;
    let lastProbe = 0;
    let lastFaceProbe = 0;
    let lastFaceWidth = 0;

    const tick = async (ts: number) => {
      if (cancelled) return;
      if (ts - lastProbe > 220) {
        lastProbe = ts;
        const canvas = grabFrameCanvas();
        if (canvas) {
          const m = computeMetrics(canvas);
          if (faceDetectorRef.current && ts - lastFaceProbe > 500) {
            lastFaceProbe = ts;
            try {
              const faces = await faceDetectorRef.current.detect(canvas);
              if (faces.length) lastFaceWidth = faces[0].boundingBox.width;
              else lastFaceWidth = 0;
            } catch { /* ignore */ }
          }
          if (lastFaceWidth > 0) {
            m.faceFill = lastFaceWidth / canvas.width;
            m.distanceCm = estimateDistanceFromFace(lastFaceWidth, canvas.width);
          }
          const r = evalStep(step, m);
          setMetrics(m);
          setCheck(r);

          if (r.ok) {
            if (stableSinceRef.current == null) stableSinceRef.current = ts;
            const held = ts - stableSinceRef.current;
            setHoldMs(held);
            // Blokujemy auto-shoot jeśli telefon się trzęsie — DeviceMotion peak
            // > 0.7 m/s² oznacza widoczne rozmycie ruchu na czasie ekspozycji.
            if (autoShoot && held >= 1200 && motion.stable) {
              stableSinceRef.current = null;
              setHoldMs(0);
              acceptShot();
            }
          } else {
            stableSinceRef.current = null;
            setHoldMs(0);
          }
        }
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => { cancelled = true; if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [active, step, autoShoot, motion.stable, grabFrameCanvas, acceptShot]);

  // Reset stability on step change
  useEffect(() => {
    stableSinceRef.current = null;
    setHoldMs(0);
    if (active && caps?.zoom) {
      if (step.id === "macro-keratinization") {
        const targetZ = Math.min(caps.zoom.max, Math.max(caps.zoom.min, 2.3));
        setZoom(targetZ);
        void applyPatch({ zoom: targetZ });
      } else if (step.id === "overview" || step.id === "white-card") {
        setZoom(caps.zoom.min);
        void applyPatch({ zoom: caps.zoom.min });
      }
    }
  }, [stepIdx, active, caps, step.id, applyPatch]);

  // ——— Skróty klawiaturowe (gdy aparat aktywny) ———
  // Space = zapisz ujęcie, ←/→ = poprzedni/następny krok, T = latarka,
  // A = przełącz auto-shoot. Ignorujemy gdy focus na polu edycyjnym lub
  // gdy otwarty jest modal (importu/PDF/profili).
  useEffect(() => {
    if (!active) return;
    const handler = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      const tag = t?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || t?.isContentEditable) return;
      if (importReport || importPreview || pdfPreview || profileEditorOpen) return;
      switch (e.key) {
        case " ":
        case "Spacebar":
          e.preventDefault();
          if (metrics) acceptShot();
          break;
        case "ArrowLeft":
          e.preventDefault();
          setStepIdx((i) => Math.max(0, i - 1));
          break;
        case "ArrowRight":
          e.preventDefault();
          setStepIdx((i) => Math.min(STEPS.length - 1, i + 1));
          break;
        case "a":
        case "A":
          setAutoShoot((v) => !v);
          break;
        case "t":
        case "T":
          if (caps?.torch) { const n = !torch; setTorch(n); void applyPatch({ torch: n }); }
          break;
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [active, metrics, acceptShot, importReport, importPreview, pdfPreview, profileEditorOpen, caps?.torch, torch, applyPatch]);


  const progress = useMemo(() => {
    const done = new Set(shots.map((s) => s.stepId));
    return { done: done.size, total: STEPS.length };
  }, [shots]);

  const overlay = (
    <div
      className="pointer-events-none absolute inset-0"
      role="img"
      aria-label={`Kadr referencyjny: ${step.label}. ${step.hint} Oczekiwany dystans ${step.distanceCm.min}–${step.distanceCm.max} cm.`}
    >
      {step.guide === "oval" && (
        <div className="absolute left-1/2 top-1/2 h-[70%] w-[55%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border-2 border-dashed border-primary/80" />
      )}
      {step.guide === "box" && (
        <div className="absolute left-[15%] top-[15%] h-[70%] w-[70%] border-2 border-dashed border-primary/80" />
      )}
      {step.guide === "boxClose" && (
        <div className="absolute left-[10%] top-[20%] h-[60%] w-[80%] rounded-md border-2 border-dashed border-primary/80" />
      )}
      {step.guide === "macroLoupe" && (
        <div className="absolute left-1/2 top-1/2 h-[54%] aspect-square -translate-x-1/2 -translate-y-1/2 rounded-2xl border-2 border-emerald-400 shadow-[0_0_0_9999px_rgba(0,0,0,0.42)]">
          <span className="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-emerald-500/90 px-2.5 py-0.5 text-[10px] font-semibold text-black">
            MAKRO 8–15 cm · Keratynizacja / Złuszczanie
          </span>
        </div>
      )}
      <div className="absolute inset-y-0 left-1/3 w-px bg-white/20" />
      <div className="absolute inset-y-0 left-2/3 w-px bg-white/20" />
      <div className="absolute inset-x-0 top-1/3 h-px bg-white/20" />
      <div className="absolute inset-x-0 top-2/3 h-px bg-white/20" />
    </div>
  );

  const indicator = (label: string, ok: boolean) => (
    <span className={`rounded-full border px-2 py-0.5 text-[10px] ${ok ? "border-emerald-500/60 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" : "border-destructive/60 bg-destructive/10 text-destructive"}`}>
      {ok ? "✓" : "✗"} {label}
    </span>
  );

  const stepShot = shots.find((s) => s.stepId === step.id);

  return (
    <div className="silver-tile rounded-2xl p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <Label className="text-sm font-medium">Sesja zdjęciowa MSC (auto-QC)</Label>
          <p className="mt-1 text-xs text-muted-foreground">
            Wykonaj zestaw {STEPS.length} zdjęć z automatyczną kontrolą światła, kontrastu, ostrości i dystansu.
            Sesja blokuje wysyłkę do AI, dopóki kadr nie spełni wymagań.
          </p>
        </div>
        {!active ? (
          <button
            type="button"
            onClick={start}
            disabled={busy}
            aria-label={busy ? "Uruchamiam sesję" : "Rozpocznij sesję — naciśnij obiektyw"}
            title={busy ? "Uruchamiam…" : "Rozpocznij sesję"}
            className="group relative h-20 w-20 shrink-0 rounded-full transition-transform duration-200 hover:scale-105 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <span
              className="pointer-events-none absolute -inset-1 rounded-full opacity-70 blur-md transition-opacity group-hover:opacity-100"
              style={{
                background:
                  "radial-gradient(closest-side, oklch(0.82 0.12 245 / 0.55), transparent 70%)",
              }}
            />
            <img
              src={cameraLensAsset.url}
              alt=""
              width={160}
              height={160}
              loading="lazy"
              className="relative h-full w-full rounded-full object-contain drop-shadow-[0_4px_14px_rgba(0,0,0,0.55)]" decoding="async"
            />
            {busy && (
              <span className="absolute inset-0 flex items-center justify-center rounded-full bg-background/40 text-[10px] font-medium">
                …
              </span>
            )}
          </button>
        ) : (
          <div className="flex items-center gap-2 shrink-0">
            <Button
              size="sm"
              variant="secondary"
              type="button"
              disabled={busy}
              onClick={toggleFacingMode}
              className="gap-1.5 font-semibold"
            >
              <SwitchCamera className="h-4 w-4" />
              {facingMode === "user" ? "Selfie (Przód)" : "Tylna"}
            </Button>
            <Button size="sm" variant="outline" type="button" onClick={stop}>Zakończ</Button>
          </div>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
        <span className="rounded-full bg-muted px-2 py-1">
          Krok {stepIdx + 1}/{STEPS.length} · {step.label}
        </span>
        <span className="rounded-full bg-muted px-2 py-1">Zapisane: {progress.done}/{progress.total}</span>
        <button
          type="button"
          disabled={busy}
          onClick={toggleFacingMode}
          className="inline-flex items-center gap-1 rounded-full border border-primary/45 bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary hover:bg-primary/20 transition-colors"
        >
          <SwitchCamera className="h-3.5 w-3.5" />
          <span>{facingMode === "user" ? "Kamera: Selfie (Przód)" : "Kamera: Tylna"}</span>
        </button>
        {active && motion.supported && (
          <span
            className={`rounded-full px-2 py-1 ${motion.stable ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : "bg-amber-500/15 text-amber-700 dark:text-amber-300"}`}
            title={`Ruch telefonu (peak): ${motion.peak.toFixed(2)} m/s². Auto-shoot wymaga < 0.7.`}
          >
            {motion.stable ? "✓ Stabilnie" : `Ruch ${motion.peak.toFixed(1)} m/s²`}
          </span>
        )}
        <Button size="sm" variant="ghost" type="button" onClick={() => setProfileEditorOpen(true)} className="h-7 px-2 text-xs">
          ⚙ Profile celów
        </Button>
        <label className="ml-auto flex items-center gap-1">
          <input type="checkbox" checked={autoShoot} onChange={(e) => setAutoShoot(e.target.checked)} />
          Auto-shoot (1,2 s stabilności)
        </label>
      </div>
      {active && (
        <p className="mt-1 text-[10px] text-muted-foreground">
          Skróty: <kbd className="rounded border px-1">Space</kbd> zapisz · <kbd className="rounded border px-1">←</kbd>/<kbd className="rounded border px-1">→</kbd> krok · <kbd className="rounded border px-1">A</kbd> auto-shoot{caps?.torch ? " · " : ""}{caps?.torch && <kbd className="rounded border px-1">T</kbd>}{caps?.torch ? " latarka" : ""}
        </p>
      )}

      {/* Wybór celu zdjęcia — chip per krok. Klik ustawia stepIdx i tym samym
          zakres dystansu, oczekiwaną ostrość/kontrast i kształt ramki overlay. */}
      <div
        role="tablist"
        aria-label="Wybierz cel zdjęcia (strefę)"
        className="mt-3 flex flex-wrap gap-1.5"
      >
        {stepsEff.map((s, i) => {
          const isActive = i === stepIdx;
          const inSession = shots.some((sh) => sh.stepId === s.id);
          const stored = persistedStatus[s.id];
          const isDone = inSession || Boolean(stored);
          const orphanPersisted = !inSession && Boolean(stored);
          const ts = stored ? new Date(stored.takenAt).toLocaleString("pl-PL") : null;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setStepIdx(i);
                stableSinceRef.current = null;
                setHoldMs(0);
              }}
              title={
                isDone && ts
                  ? `${s.label} · dystans ${s.distanceCm.min}–${s.distanceCm.max} cm\nZapisane: ${ts}${orphanPersisted ? " (poprzednia sesja — zrób ponownie by powiązać podgląd)" : ""}`
                  : `${s.label} · dystans ${s.distanceCm.min}–${s.distanceCm.max} cm`
              }
              className={[
                "rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors",
                isActive
                  ? "border-primary bg-primary text-primary-foreground"
                  : isDone
                  ? "border-emerald-500/60 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20"
                  : "border-border bg-card text-foreground hover:bg-muted",
              ].join(" ")}
            >
              {isDone && !isActive ? "✓ " : ""}
              {s.label.replace(/^\d+\.\s*/, "")}
              <span className="ml-1 opacity-60">
                {s.distanceCm.min}–{s.distanceCm.max} cm
              </span>
              {orphanPersisted && (
                <span
                  aria-hidden
                  className="ml-1 inline-block align-middle rounded-sm bg-emerald-600/20 px-1 text-[9px] uppercase tracking-wide"
                >
                  zapisane
                </span>
              )}
            </button>
          );
        })}
      </div>

      <p className="mt-2 text-xs text-muted-foreground">{step.hint}</p>


      <div className="relative mt-3 aspect-[3/4] overflow-hidden rounded-xl border bg-black">
        <video
          ref={videoRef}
          playsInline
          muted
          className={`h-full w-full object-cover ${facingMode === "user" ? "-scale-x-100" : ""}`}
        />
        {active && (
          <button
            type="button"
            disabled={busy}
            onClick={toggleFacingMode}
            aria-label="Przełącz kamerę przód / tył (selfie)"
            className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/35 bg-black/70 px-3.5 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur-md active:scale-95"
          >
            <SwitchCamera className="h-4 w-4 text-emerald-400" />
            <span>{facingMode === "user" ? "Na tylną" : "Selfie"}</span>
          </button>
        )}
        {active && overlay}
        {!active && (
          <div className="absolute inset-0 grid place-items-center text-xs text-white/70">Aparat wyłączony</div>
        )}
        {active && check && (
          <div className="absolute left-2 right-2 top-2 flex flex-wrap gap-1">
            {indicator("Ekspozycja", check.pass.exposure)}
            {indicator("Kontrast", check.pass.contrast)}
            {indicator("Ostrość", check.pass.sharpness)}
            {indicator("WB", check.pass.wb)}
            {step.requireWhite && indicator("Biel", check.pass.white)}
            {metrics?.distanceCm != null && indicator(`Dystans ~${metrics.distanceCm}cm`, check.pass.distance)}
            {metrics && indicator(`Histogram (klipping ${(metrics.clipHigh + metrics.clipLow).toFixed(1)}%)`, check.pass.clip)}
            {motion.supported && indicator(motion.stable ? "Stabilnie" : `Drgania ${motion.peak.toFixed(1)}`, motion.stable)}
          </div>
        )}
        {active && check?.ok && (
          <div className="absolute inset-x-0 bottom-0 h-1 bg-emerald-500/30">
            <div className="h-full bg-emerald-500 transition-[width]" style={{ width: `${Math.min(100, (holdMs / 1200) * 100)}%` }} />
          </div>
        )}
        {active && (
          <DistanceBar
            currentCm={metrics?.distanceCm ?? null}
            minCm={step.distanceCm.min}
            maxCm={step.distanceCm.max}
          />
        )}
        {showLevelPermission && <LevelPermissionButton onRequest={tilt.request} />}
        <LevelBubble beta={tilt.beta} gamma={tilt.gamma} active={active && tilt.supported} />
      </div>


      {active && (
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {caps?.exposureCompensation && (
            <div>
              <Label className="text-xs">EV: {ev ?? 0}</Label>
              <Slider value={[ev ?? 0]} min={caps.exposureCompensation.min} max={caps.exposureCompensation.max}
                step={caps.exposureCompensation.step ?? 0.33}
                onValueChange={(v) => { setEv(v[0]); void applyPatch({ exposureCompensation: v[0] }); }} />
            </div>
          )}
          {caps?.zoom && (
            <div>
              <Label className="text-xs">Zoom: {zoom?.toFixed(2) ?? "—"}x</Label>
              <Slider value={[zoom ?? caps.zoom.min]} min={caps.zoom.min} max={caps.zoom.max}
                step={caps.zoom.step ?? 0.1}
                onValueChange={(v) => { setZoom(v[0]); void applyPatch({ zoom: v[0] }); }} />
            </div>
          )}
        </div>
      )}

      {active && (
        <div className="mt-3 flex flex-wrap gap-2">
          {caps?.torch && (
            <Button size="sm" type="button" variant={torch ? "default" : "outline"}
              onClick={() => { const n = !torch; setTorch(n); void applyPatch({ torch: n }); }}>
              {torch ? "Latarka: WŁ" : "Latarka"}
            </Button>
          )}
          <Button size="sm" type="button" variant="outline" onClick={toggleFacingMode} disabled={busy} className="gap-1.5">
            <SwitchCamera className="h-4 w-4" />
            {facingMode === "user" ? "Przełącz na tylną kamerę" : "Przełącz na Selfie (przód)"}
          </Button>
          <Button size="sm" type="button" onClick={acceptShot} disabled={!metrics}>
            📷 Zapisz ujęcie ręcznie
          </Button>
          <Button size="sm" variant="outline" type="button" onClick={() => setStepIdx((i) => Math.max(0, i - 1))} disabled={stepIdx === 0}>
            ← Poprzedni
          </Button>
          <Button size="sm" variant="outline" type="button" onClick={() => setStepIdx((i) => Math.min(STEPS.length - 1, i + 1))} disabled={stepIdx === STEPS.length - 1}>
            Pomiń →
          </Button>
        </div>
      )}

      {active && check && !check.ok && check.reasons.length > 0 && (
        <ul className="mt-3 list-disc pl-5 text-xs text-destructive">
          {check.reasons.map((r, i) => <li key={i}>{r}</li>)}
        </ul>
      )}

      {stepShot && (
        <div className="mt-3 flex items-center gap-3 rounded-md border bg-muted/30 p-2 text-xs">
          <img src={stepShot.dataUrl} alt="" className="h-14 w-14 rounded object-cover" loading="lazy" decoding="async" />
          <div className="min-w-0 flex-1">
            <p className="font-medium">Ujęcie zapisane w tym kroku</p>
            <p className="opacity-75">Y={stepShot.metrics.y.toFixed(0)} · Lap={stepShot.metrics.sharpness.toFixed(0)} · σ={stepShot.metrics.contrast.toFixed(0)}</p>
          </div>
          <Button size="sm" variant="ghost" type="button"
            onClick={() => { setShots((p) => p.filter((s) => s.stepId !== step.id)); clearStepStatus(step.id); }}>
            Powtórz
          </Button>
        </div>
      )}

      {shots.length > 0 && (
        <div className="mt-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-medium">Galeria sesji ({shots.length})</p>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" type="button" onClick={() => {
                const bundle = {
                  exported_at: new Date().toISOString(),
                  user_agent: typeof navigator !== "undefined" ? navigator.userAgent : null,
                  auto_shoot: autoShoot,
                  current_metrics: metrics,
                  current_check: check,
                  steps: STEPS.map((st) => ({
                    id: st.id,
                    label: st.label,
                    hint: st.hint,
                    guide: st.guide,
                    thresholds: {
                      y: { min: st.minY, max: st.maxY },
                      minSharpness: st.minSharp,
                      minContrast: st.minContrast,
                      maxWbDeviation: st.maxWB,
                      requireWhite: !!st.requireWhite,
                      distanceCm: st.distanceCm,
                    },
                  })),
                  shots: shots.map((s) => {
                    const meta = STEPS.find((x) => x.id === s.stepId);
                    return {
                      stepId: s.stepId,
                      stepLabel: meta?.label ?? s.stepId,
                      takenAt: new Date(s.takenAt).toISOString(),
                      metrics: s.metrics,
                      qcResult: meta ? evalStep(meta, s.metrics) : null,
                      preview: s.dataUrl,
                    };
                  }),
                };
                try {
                  const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: "application/json" });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement("a");
                  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
                  a.href = url; a.download = `msc-session-${stamp}.json`;
                  document.body.appendChild(a); a.click(); a.remove();
                  setTimeout(() => URL.revokeObjectURL(url), 1000);
                  toast.success("Sesja wyeksportowana.");
                } catch (e) {
                  toast.error("Nie udało się wyeksportować sesji.", { description: (e as Error).message?.slice(0, 200) });
                }
              }}>
                Eksportuj sesję
              </Button>
              <Button size="sm" variant="outline" type="button" onClick={() => {
                try {
                  const esc = (v: unknown) => {
                    if (v == null) return "";
                    const s = typeof v === "number" ? (Number.isFinite(v) ? String(Math.round(v * 100) / 100) : "") : String(v);
                    return /[",;\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
                  };
                  const lines: string[] = [];
                  lines.push("# Progi QC (per krok)");
                  lines.push([
                    "stepId","label","guide","minY","maxY","minSharpness","minContrast",
                    "maxWbDeviation","requireWhite","distanceMinCm","distanceMaxCm",
                  ].join(","));
                  for (const st of STEPS) {
                    lines.push([
                      st.id, st.label, st.guide, st.minY, st.maxY, st.minSharp, st.minContrast,
                      st.maxWB, st.requireWhite ? "true" : "false", st.distanceCm.min, st.distanceCm.max,
                    ].map(esc).join(","));
                  }
                  lines.push("");
                  lines.push("# Metryki ujęć");
                  lines.push([
                    "stepId","label","takenAt","Y","contrast","sharpness","rgGain","bgGain",
                    "faceFill","distanceCm","pass_exposure","pass_contrast","pass_sharpness",
                    "pass_wb","pass_white","pass_distance","ok","reasons",
                  ].join(","));
                  for (const s of shots) {
                    const meta = STEPS.find((x) => x.id === s.stepId);
                    const r = meta ? evalStep(meta, s.metrics) : null;
                    lines.push([
                      s.stepId, meta?.label ?? s.stepId, new Date(s.takenAt).toISOString(),
                      s.metrics.y, s.metrics.contrast, s.metrics.sharpness,
                      s.metrics.rgGain, s.metrics.bgGain, s.metrics.faceFill ?? "",
                      s.metrics.distanceCm ?? "",
                      r ? (r.pass.exposure ? "1" : "0") : "",
                      r ? (r.pass.contrast ? "1" : "0") : "",
                      r ? (r.pass.sharpness ? "1" : "0") : "",
                      r ? (r.pass.wb ? "1" : "0") : "",
                      r ? (r.pass.white ? "1" : "0") : "",
                      r ? (r.pass.distance ? "1" : "0") : "",
                      r ? (r.ok ? "1" : "0") : "",
                      r ? r.reasons.join(" | ") : "",
                    ].map(esc).join(","));
                  }
                  if (metrics) {
                    lines.push("");
                    lines.push("# Bieżący pomiar (live)");
                    lines.push("stepId,Y,contrast,sharpness,rgGain,bgGain,faceFill,distanceCm,ok");
                    lines.push([
                      step.id, metrics.y, metrics.contrast, metrics.sharpness,
                      metrics.rgGain, metrics.bgGain, metrics.faceFill ?? "",
                      metrics.distanceCm ?? "", check ? (check.ok ? "1" : "0") : "",
                    ].map(esc).join(","));
                  }
                  const csv = "\ufeff" + lines.join("\r\n");
                  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement("a");
                  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
                  a.href = url; a.download = `msc-session-${stamp}.csv`;
                  document.body.appendChild(a); a.click(); a.remove();
                  setTimeout(() => URL.revokeObjectURL(url), 1000);
                  toast.success("Metryki QC wyeksportowane do CSV.");
                } catch (e) {
                  toast.error("Nie udało się wyeksportować CSV.", { description: (e as Error).message?.slice(0, 200) });
                }
              }}>
                Eksportuj CSV
              </Button>
              <Button size="sm" variant="outline" type="button" onClick={async () => {
                try {
                  const steps: SessionStepThresholds[] = STEPS.map((st) => ({
                    id: st.id, label: st.label, hint: st.hint, guide: st.guide,
                    minY: st.minY, maxY: st.maxY, minSharp: st.minSharp, minContrast: st.minContrast,
                    maxWB: st.maxWB, requireWhite: st.requireWhite, distanceCm: st.distanceCm,
                  }));
                  const shotsForPdf: SessionShot[] = shots.map((s) => {
                    const meta = STEPS.find((x) => x.id === s.stepId)!;
                    const qc = evalStep(meta, s.metrics);
                    return { stepId: s.stepId, dataUrl: s.dataUrl, takenAt: s.takenAt, metrics: s.metrics, qc };
                  });
                  const generatedAt = new Date();
                  const userAgent = typeof navigator !== "undefined" ? navigator.userAgent : null;
                  const stamp = generatedAt.toISOString().replace(/[:.]/g, "-");
                  const baseFilename = `msc-session-${stamp}.pdf`;
                  const { generateSessionPdf } = await import("@/lib/msc-session-pdf");
                  const doc = await generateSessionPdf({
                    steps, shots: shotsForPdf, generatedAt, userAgent, autoShoot, marginMm,
                  });
                  const blob = doc.output("blob");
                  const url = URL.createObjectURL(blob);
                  closePdfPreview();
                  pdfInputRef.current = { steps, shots: shotsForPdf, generatedAt, userAgent, autoShoot, baseFilename };
                  setPdfPreview({ url, filename: baseFilename });
                } catch (e) {
                  toast.error("Nie udało się wygenerować PDF.", { description: (e as Error).message?.slice(0, 200) });
                }
              }}>
                Podgląd PDF
              </Button>
              <Button size="sm" variant="ghost" type="button" onClick={() => { setShots([]); setStepIdx(0); clearAllStatus(); }}>
                Wyczyść sesję
              </Button>
              <Button size="sm" variant="outline" type="button" onClick={exportStatus}
                disabled={Object.keys(persistedStatus).length === 0}
                title="Pobierz plik JSON ze statusami zrobionych kroków">
                Eksport JSON
              </Button>
              <Button size="sm" variant="outline" type="button" onClick={() => importStatusInputRef.current?.click()}
                title="Wczytaj plik JSON ze statusami i scal z bieżącą sesją">
                Import JSON
              </Button>
              <Button size="sm" variant="outline" type="button" onClick={() => importPreviewInputRef.current?.click()}
                title="Tryb suchy: pokaż raport i wybierz wpisy do scalenia bez modyfikacji zapisanych danych">
                Import JSON (podgląd)
              </Button>
              <input
                ref={importStatusInputRef}
                type="file"
                accept="application/json,.json"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) void importStatus(f);
                  e.target.value = "";
                }}
              />
              <input
                ref={importPreviewInputRef}
                type="file"
                accept="application/json,.json"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) void previewImport(f);
                  e.target.value = "";
                }}
              />

            </div>
          </div>
          <div className="mt-3">
            <CloudSyncPanel
              persistedStatus={persistedStatus}
              shots={shots.map((s) => ({ stepId: s.stepId, dataUrl: s.dataUrl, takenAt: s.takenAt }))}
              onMerge={(entries) => setPersistedStatus((prev) => ({ ...prev, ...entries }))}
              onRemove={(stepId) => clearStepStatus(stepId)}
            />
          </div>
          <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-4">
            {shots.map((s) => {
              const meta = STEPS.find((x) => x.id === s.stepId);
              return (
                <div key={s.stepId} className="overflow-hidden rounded-md border">
                  <img src={s.dataUrl} alt={meta?.label ?? s.stepId} className="aspect-square w-full object-cover" loading="lazy" decoding="async" />
                  <div className="p-1.5">
                    <p className="truncate text-[10px] font-medium">{meta?.label ?? s.stepId}</p>
                    <Button size="sm" variant="outline" type="button" className="mt-1 h-7 w-full text-[10px]"
                      onClick={() => { onSendToDiagnosis(s.dataUrl); toast.success("Ujęcie przekazane jako zdjęcie główne."); }}>
                      Zdjęcie główne
                    </Button>
                    {onSendMacroToDiagnosis && (
                      <Button size="sm" variant="secondary" type="button" className="mt-1 h-7 w-full text-[10px]"
                        onClick={() => { onSendMacroToDiagnosis(s.dataUrl); toast.success("Ujęcie przekazane do oceny keratynizacji (MAKRO)."); }}>
                        Jako zbliżenie MAKRO
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <Dialog open={!!pdfPreview} onOpenChange={(o) => { if (!o) closePdfPreview(); }}>
        <DialogContent className="max-w-5xl">
          <DialogHeader>
            <DialogTitle>Podgląd raportu PDF</DialogTitle>
          </DialogHeader>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-muted-foreground mr-1">Widok:</span>
            <Button
              type="button"
              size="sm"
              variant={pdfViewMode === "fit" ? "default" : "outline"}
              onClick={() => setPdfViewMode("fit")}
            >
              Standardowy
            </Button>
            <Button
              type="button"
              size="sm"
              variant={pdfViewMode === "a4" ? "default" : "outline"}
              onClick={() => setPdfViewMode("a4")}
            >
              A4 — gotowe do druku
            </Button>
            {pdfViewMode === "a4" && (
              <span className="text-muted-foreground ml-1">
                Skala 1:1 do strony A4 (210 × 297 mm), marginesy {marginMm} mm.
              </span>
            )}
          </div>

          {pdfViewMode === "a4" && (
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <label htmlFor="msc-pdf-margin" className="text-muted-foreground">
                Marginesy: <span className="font-medium text-foreground">{marginMm} mm</span>
              </label>
              <input
                id="msc-pdf-margin"
                type="range"
                min={10}
                max={20}
                step={1}
                value={marginMm}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setMarginMm(v);
                  rebuildPdf(v);
                }}
                className="h-2 w-48 cursor-pointer"
              />
              <div className="flex gap-1">
                {[10, 12, 14, 16, 18, 20].map((v) => (
                  <Button
                    key={v}
                    type="button"
                    size="sm"
                    variant={marginMm === v ? "default" : "outline"}
                    className="h-6 px-2 text-[11px]"
                    onClick={() => { setMarginMm(v); rebuildPdf(v); }}
                  >
                    {v}
                  </Button>
                ))}
              </div>
              <span className="text-muted-foreground">
                Podgląd i podział stron aktualizują się w locie.
              </span>
              <label className="ml-auto inline-flex cursor-pointer items-center gap-2 text-muted-foreground">
                <input
                  type="checkbox"
                  className="h-3.5 w-3.5 cursor-pointer accent-sky-500"
                  checked={showMarginGuides}
                  onChange={(e) => setShowMarginGuides(e.target.checked)}
                />
                <span>Pokaż niebieskie prowadnice marginesów</span>
              </label>
            </div>
          )}

          {pdfPreview && pdfViewMode === "fit" && (
            <div className="h-[70vh] w-full overflow-hidden rounded border bg-muted">
              <iframe
                src={`${pdfPreview.url}#toolbar=1&navpanes=0`}
                title="Podgląd PDF"
                className="h-full w-full"
              />
            </div>
          )}

          {pdfPreview && pdfViewMode === "a4" && (
            <div className="h-[70vh] w-full overflow-auto rounded border bg-neutral-800/40 p-4">
              <div className="mx-auto flex justify-center">
                <div
                  className="relative bg-white shadow-2xl ring-1 ring-black/10"
                  style={{ width: "min(100%, calc((70vh - 2rem) * 210 / 297))", aspectRatio: "210 / 297" }}
                >
                  {/* Margin guides — proporcjonalnie do szerokości / wysokości A4 (mm). */}
                  {showMarginGuides && (
                    <div
                      className="pointer-events-none absolute border border-dashed border-sky-400/60"
                      style={{
                        top: `${(marginMm / 297) * 100}%`,
                        bottom: `${(marginMm / 297) * 100}%`,
                        left: `${(marginMm / 210) * 100}%`,
                        right: `${(marginMm / 210) * 100}%`,
                      }}
                      aria-hidden
                    />
                  )}
                  <iframe
                    src={`${pdfPreview.url}#view=Fit&toolbar=0&navpanes=0&scrollbar=0`}
                    title="Podgląd A4"
                    className="absolute inset-0 h-full w-full"
                  />
                </div>
              </div>
            </div>
          )}

          <p className="text-xs text-muted-foreground">
            {pdfViewMode === "a4"
              ? `${showMarginGuides ? `Niebieska przerywana ramka pokazuje obszar druku (marginesy ${marginMm} mm).` : `Prowadnice marginesów ukryte — podgląd odpowiada eksportowanemu PDF (marginesy ${marginMm} mm zachowane).`} Prowadnice są tylko w podglądzie i nie są zapisywane w pliku PDF.`
              : "Sprawdź układ stron i miniatury ujęć. Jeśli wszystko gra — pobierz lub wydrukuj raport."}
          </p>

          {/* Hidden iframe used to trigger print without leaving the dialog. */}
          {pdfPreview && (
            <iframe
              ref={printIframeRef}
              src={pdfPreview.url}
              title="Druk PDF"
              style={{ position: "absolute", width: 0, height: 0, border: 0, visibility: "hidden" }}
              aria-hidden
            />
          )}

          {pdfPreview && (
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
              <label className="flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  className="h-3.5 w-3.5 cursor-pointer accent-sky-500"
                  checked={autoOpenExportedPdf}
                  onChange={(e) => setAutoOpenExportedPdf(e.target.checked)}
                />
                <span>Automatycznie otwieraj wyeksportowany PDF w nowej karcie</span>
              </label>
              <button
                type="button"
                className="rounded-md border border-border px-2 py-1 text-xs hover:bg-muted"
                onClick={() => {
                  try {
                    window.localStorage.removeItem("msc.autoOpenExportedPdf");
                  } catch {
                    /* ignore */
                  }
                  setAutoOpenExportedPdf(true);
                  toast.success("Przywrócono domyślne ustawienie (automatyczne otwieranie włączone).");
                }}
              >
                Przywróć domyślne
              </button>
            </div>
          )}


          <DialogFooter className="gap-2 sm:gap-2">
            <Button type="button" variant="outline" onClick={closePdfPreview}>Zamknij</Button>
            {pdfPreview && (
              <>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    const win = printIframeRef.current?.contentWindow;
                    if (!win) { toast.error("Nie udało się otworzyć okna druku."); return; }
                    try { win.focus(); win.print(); }
                    catch { window.open(pdfPreview.url, "_blank", "noopener"); }
                  }}
                >
                  Drukuj
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => { if (pdfPreview) window.open(pdfPreview.url, "_blank", "noopener"); }}
                >
                  Otwórz w nowej karcie
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    if (!pdfPreview) return;
                    const a = document.createElement("a");
                    a.href = pdfPreview.url; a.download = pdfPreview.filename;
                    document.body.appendChild(a); a.click(); a.remove();
                    if (autoOpenExportedPdf) {
                      window.open(pdfPreview.url, "_blank", "noopener");
                      toast.success("Raport PDF pobrany — otwarto w nowej karcie do weryfikacji.");
                    } else {
                      toast.success("Raport PDF pobrany.");
                    }
                  }}
                >
                  Pobierz PDF
                </Button>
                <Button
                  type="button"
                  onClick={() => {
                    if (!pdfPreview) return;
                    const base = pdfPreview.filename.replace(/\.pdf$/i, "");
                    const filename = `${base}-A4-m${marginMm}mm.pdf`;
                    const a = document.createElement("a");
                    a.href = pdfPreview.url; a.download = filename;
                    document.body.appendChild(a); a.click(); a.remove();
                    if (autoOpenExportedPdf) {
                      window.open(pdfPreview.url, "_blank", "noopener");
                      toast.success(`Wyeksportowano PDF (A4, marginesy ${marginMm} mm) — otwarto w nowej karcie.`);
                    } else {
                      toast.success(`Wyeksportowano PDF (A4, marginesy ${marginMm} mm).`);
                    }
                  }}
                >
                  Eksportuj PDF (A4 z marginesami)
                </Button>


              </>
            )}
          </DialogFooter>

        </DialogContent>
      </Dialog>

      <Dialog open={!!importReport} onOpenChange={(o) => { if (!o) setImportReport(null); }}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Raport importu statusów</DialogTitle>
          </DialogHeader>
          {importReport && (
            <div className="space-y-3 text-sm">
              <div className="rounded-md border border-border/60 bg-card/40 p-3 text-xs text-muted-foreground">
                <div><span className="font-medium text-foreground">Plik:</span> {importReport.fileName}</div>
                <div>
                  <span className="font-medium text-foreground">Zaimportowane wpisy:</span> {importReport.importedCount}
                  {" · "}
                  <span className="font-medium text-foreground">Pominięte:</span> {importReport.skipped}
                  {" · "}
                  <span className="font-medium text-foreground">Z błędami:</span> {importReport.issues.length}
                </div>
                {importReport.migratedThrough.length > 0 && (
                  <div>
                    <span className="font-medium text-foreground">Migracja:</span> v{importReport.fromVersion} → v{CURRENT_STATUS_VERSION}
                    {" (kroki: " + importReport.migratedThrough.map((v) => `v${v}`).join(" → ") + ")"}
                  </div>
                )}
              </div>

              <div className="max-h-[55vh] overflow-auto rounded-md border border-border/60">
                <ul className="divide-y divide-border/60">
                  {importReport.issues.map((it, idx) => {
                    const stepLabel = STEPS.find((s) => s.id === it.stepId)?.label;
                    return (
                      <li key={`${it.stepId}-${idx}`} className="p-3">
                        <div className="flex items-baseline justify-between gap-2">
                          <div className="font-medium">
                            {stepLabel ?? it.stepId}
                            <span className="ml-2 font-mono text-[11px] text-muted-foreground">{it.stepId}</span>
                          </div>
                          {!it.known && (
                            <span className="rounded-full border border-amber-500/40 bg-amber-500/10 px-2 py-0.5 text-[10px] text-amber-700 dark:text-amber-300">
                              krok nieznany
                            </span>
                          )}
                        </div>
                        {it.issues.length > 0 ? (
                          <ul className="mt-2 space-y-1">
                            {it.issues.map((f, fIdx) => (
                              <li key={fIdx} className="rounded-md bg-red-500/5 px-2 py-1 text-xs">
                                <span className="font-mono font-semibold text-red-600 dark:text-red-400">{f.field}</span>
                                {": "}
                                <span className="text-foreground">{f.reason}</span>
                                {f.received !== undefined && (
                                  <span className="text-muted-foreground">
                                    {" — otrzymano: "}
                                    <code className="font-mono">{typeof f.received === "string" ? `"${f.received}"` : String(f.received)}</code>
                                  </span>
                                )}
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="mt-2 text-xs text-muted-foreground">Brak szczegółów pola.</p>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                if (!importReport) return;
                try {
                  const blob = new Blob([JSON.stringify(importReport, null, 2)], { type: "application/json" });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement("a");
                  a.href = url;
                  a.download = `msc-import-report-${new Date(importReport.at).toISOString().replace(/[:.]/g, "-")}.json`;
                  document.body.appendChild(a);
                  a.click();
                  a.remove();
                  setTimeout(() => URL.revokeObjectURL(url), 1000);
                } catch (e) {
                  toast.error("Nie udało się pobrać raportu.", { description: (e as Error).message?.slice(0, 200) });
                }
              }}
            >
              Pobierz raport JSON
            </Button>
            <Button type="button" size="sm" onClick={() => setImportReport(null)}>Zamknij</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!importPreview} onOpenChange={(o) => { if (!o) setImportPreview(null); }}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Podgląd importu (tryb suchy)</DialogTitle>
          </DialogHeader>
          {importPreview && (() => {
            const entryIds = Object.keys(importPreview.entries);
            const selectedIds = entryIds.filter((k) => importPreview.selected[k]);
            const conflicts = selectedIds.filter((k) => k in persistedStatus).length;
            return (
              <div className="space-y-3 text-sm">
                <div className="rounded-md border border-border/60 bg-card/40 p-3 text-xs text-muted-foreground">
                  <div><span className="font-medium text-foreground">Plik:</span> {importPreview.fileName}</div>
                  <div>
                    <span className="font-medium text-foreground">Wpisy poprawne:</span> {entryIds.length}
                    {" · "}
                    <span className="font-medium text-foreground">Zaznaczone:</span> {selectedIds.length}
                    {" · "}
                    <span className="font-medium text-foreground">Konflikty z istniejącymi:</span> {conflicts}
                    {" · "}
                    <span className="font-medium text-foreground">Wpisy z błędami:</span> {importPreview.issues.length}
                  </div>
                  {importPreview.migratedThrough.length > 0 && (
                    <div>
                      <span className="font-medium text-foreground">Migracja:</span> v{importPreview.fromVersion} → v{CURRENT_STATUS_VERSION}
                    </div>
                  )}
                  <div className="mt-1 italic">Dane zapisane nie są modyfikowane, dopóki nie klikniesz „Scal wybrane".</div>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="font-medium">Strategia scalania:</span>
                  {([
                    { v: "overwrite", l: "Nadpisz wszystkie" },
                    { v: "keep-newer", l: "Zachowaj nowsze" },
                    { v: "only-missing", l: "Tylko brakujące" },
                  ] as { v: MergeStrategy; l: string }[]).map((opt) => (
                    <label key={opt.v} className="inline-flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="radio"
                        name="msc-merge-strategy"
                        checked={importPreview.strategy === opt.v}
                        onChange={() => setImportPreview((p) => p ? { ...p, strategy: opt.v } : p)}
                      />
                      {opt.l}
                    </label>
                  ))}
                  <span className="ml-auto flex gap-2">
                    <button
                      type="button"
                      className="rounded-md border border-border/60 px-2 py-0.5 hover:text-primary"
                      onClick={() => setImportPreview((p) => {
                        if (!p) return p;
                        const sel: Record<string, boolean> = {};
                        for (const k of Object.keys(p.entries)) sel[k] = true;
                        return { ...p, selected: sel };
                      })}
                    >
                      Zaznacz wszystkie
                    </button>
                    <button
                      type="button"
                      className="rounded-md border border-border/60 px-2 py-0.5 hover:text-primary"
                      onClick={() => setImportPreview((p) => {
                        if (!p) return p;
                        const sel: Record<string, boolean> = {};
                        for (const k of Object.keys(p.entries)) sel[k] = false;
                        return { ...p, selected: sel };
                      })}
                    >
                      Odznacz wszystkie
                    </button>
                  </span>
                </div>

                <div className="max-h-[45vh] overflow-auto rounded-md border border-border/60">
                  {entryIds.length === 0 ? (
                    <p className="p-3 text-xs text-muted-foreground">Brak poprawnych wpisów w pliku.</p>
                  ) : (
                    <ul className="divide-y divide-border/60">
                      {entryIds.map((k) => {
                        const incoming = importPreview.entries[k];
                        const existing = persistedStatus[k];
                        const stepLabel = STEPS.find((s) => s.id === k)?.label ?? incoming.stepLabel ?? k;
                        const fmtTs = (ts: number) => new Date(ts).toLocaleString("pl-PL");
                        return (
                          <li key={k} className="p-2.5">
                            <label className="flex items-start gap-2 cursor-pointer">
                              <input
                                type="checkbox"
                                className="mt-1"
                                checked={!!importPreview.selected[k]}
                                onChange={(e) => setImportPreview((p) => p ? { ...p, selected: { ...p.selected, [k]: e.target.checked } } : p)}
                              />
                              <div className="flex-1 min-w-0">
                                <div className="flex items-baseline justify-between gap-2">
                                  <div className="font-medium truncate">
                                    {stepLabel}
                                    <span className="ml-2 font-mono text-[11px] text-muted-foreground">{k}</span>
                                  </div>
                                  {existing && (
                                    <span className="rounded-full border border-amber-500/40 bg-amber-500/10 px-2 py-0.5 text-[10px] text-amber-700 dark:text-amber-300">
                                      konflikt
                                    </span>
                                  )}
                                </div>
                                <div className="mt-1 grid grid-cols-2 gap-2 text-[11px] text-muted-foreground">
                                  <div>
                                    <div className="font-medium text-foreground/80">Z pliku</div>
                                    <div>czas: {fmtTs(incoming.takenAt)}</div>
                                    <div>Y: {incoming.y.toFixed(1)} · ostrość: {incoming.sharpness.toFixed(1)} · kontrast: {incoming.contrast.toFixed(1)}</div>
                                  </div>
                                  <div>
                                    <div className="font-medium text-foreground/80">Obecne</div>
                                    {existing ? (
                                      <>
                                        <div>czas: {fmtTs(existing.takenAt)}</div>
                                        <div>Y: {existing.y.toFixed(1)} · ostrość: {existing.sharpness.toFixed(1)} · kontrast: {existing.contrast.toFixed(1)}</div>
                                      </>
                                    ) : (
                                      <div className="italic">brak</div>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </label>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>

                {importPreview.issues.length > 0 && (
                  <details className="rounded-md border border-red-500/30 bg-red-500/5 p-2 text-xs">
                    <summary className="cursor-pointer font-medium text-red-700 dark:text-red-400">
                      Wpisy z błędami: {importPreview.issues.length} (nie zostaną zaimportowane)
                    </summary>
                    <ul className="mt-2 space-y-1.5">
                      {importPreview.issues.map((it, idx) => (
                        <li key={`${it.stepId}-${idx}`}>
                          <div className="font-mono text-[11px]">{it.stepId}{it.known ? "" : " [nieznany]"}</div>
                          <ul className="ml-3 list-disc">
                            {it.issues.map((f, fIdx) => (
                              <li key={fIdx} className="text-[11px]">
                                <span className="font-mono font-semibold">{f.field}</span>: {f.reason}
                                {f.received !== undefined && <span className="text-muted-foreground"> (otrzymano {f.received})</span>}
                              </li>
                            ))}
                          </ul>
                        </li>
                      ))}
                    </ul>
                  </details>
                )}
              </div>
            );
          })()}
          <DialogFooter>
            <Button type="button" variant="ghost" size="sm" onClick={() => setImportPreview(null)}>
              Anuluj
            </Button>
            <Button
              type="button"
              size="sm"
              onClick={commitImportPreview}
              disabled={!importPreview || Object.values(importPreview.selected).every((v) => !v)}
            >
              Scal wybrane
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ——— Edytor profili celów: nadpisanie domyślnego zakresu dystansu ——— */}
      <Dialog open={profileEditorOpen} onOpenChange={(o) => !o && setProfileEditorOpen(false)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Profile celów zdjęciowych</DialogTitle>
          </DialogHeader>
          <p className="text-xs text-muted-foreground">
            Dostosuj zakres oczekiwanego dystansu (cm) per krok. Zmiany zapisują się
            lokalnie w przeglądarce. „Resetuj" przywraca wartość domyślną z STEPS.
          </p>
          <div className="mt-2 max-h-[55vh] space-y-2 overflow-auto pr-1">
            {STEPS.map((s) => {
              const eff = stepsEff.find((x) => x.id === s.id)!;
              const overridden = !!profileOverrides[s.id];
              return (
                <div key={s.id} className="rounded-md border p-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-xs font-medium">{s.label}</div>
                    {overridden && (
                      <button
                        type="button"
                        className="text-[10px] underline opacity-70 hover:opacity-100"
                        onClick={() =>
                          setProfileOverrides((p) => {
                            const n = { ...p };
                            delete n[s.id];
                            return n;
                          })
                        }
                      >
                        Resetuj ({s.distanceCm.min}–{s.distanceCm.max} cm)
                      </button>
                    )}
                  </div>
                  <div className="mt-1 grid grid-cols-2 gap-2 text-xs">
                    <label className="flex items-center gap-1">
                      min cm
                      <input
                        type="number"
                        min={1}
                        max={199}
                        value={eff.distanceCm.min}
                        onChange={(e) => {
                          const v = Math.max(1, Math.min(199, Number(e.target.value) || 1));
                          setProfileOverrides((p) => ({
                            ...p,
                            [s.id]: { distMin: v, distMax: Math.max(v + 1, eff.distanceCm.max) },
                          }));
                        }}
                        className="w-full rounded border bg-background px-1.5 py-0.5"
                      />
                    </label>
                    <label className="flex items-center gap-1">
                      max cm
                      <input
                        type="number"
                        min={2}
                        max={200}
                        value={eff.distanceCm.max}
                        onChange={(e) => {
                          const v = Math.max(2, Math.min(200, Number(e.target.value) || 2));
                          setProfileOverrides((p) => ({
                            ...p,
                            [s.id]: { distMin: Math.min(eff.distanceCm.min, v - 1), distMax: v },
                          }));
                        }}
                        className="w-full rounded border bg-background px-1.5 py-0.5"
                      />
                    </label>
                  </div>
                </div>
              );
            })}
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setProfileOverrides({})}
              disabled={Object.keys(profileOverrides).length === 0}
            >
              Resetuj wszystkie
            </Button>
            <Button type="button" size="sm" onClick={() => setProfileEditorOpen(false)}>
              Gotowe
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>


  );
}
