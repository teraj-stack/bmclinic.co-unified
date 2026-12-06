import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { toast } from "sonner";
import { SwitchCamera, ZoomIn } from "lucide-react";
import eyeIcon from "@/assets/msc/oko-eye-icon-2.png.asset.json";
import { LevelBubble, LevelPermissionButton, useDeviceTilt } from "@/components/myskincode/CameraGuides";
import { extractWhiteCardCalibrationFromRgba, saveWhiteCardCalibration } from "@/lib/mscOpticalConfrontation";

/**
 * Studio aparatu MSC — pełen panel sterowania kamerą telefonu (getUserMedia)
 * z funkcją kalibracji światła białą kartką pod kątem oceny przebarwień i rumienia.
 */

type Caps = MediaTrackCapabilities & {
  zoom?: { min: number; max: number; step?: number };
  torch?: boolean;
  focusMode?: string[];
  exposureMode?: string[];
  whiteBalanceMode?: string[];
  exposureCompensation?: { min: number; max: number; step?: number };
  iso?: { min: number; max: number; step?: number };
  colorTemperature?: { min: number; max: number; step?: number };
  focusDistance?: { min: number; max: number; step?: number };
  pointsOfInterest?: boolean;
};

type Constraints = MediaTrackConstraintSet & {
  zoom?: number;
  torch?: boolean;
  focusMode?: string;
  exposureMode?: string;
  whiteBalanceMode?: string;
  exposureCompensation?: number;
  iso?: number;
  colorTemperature?: number;
  focusDistance?: number;
  pointsOfInterest?: Array<{ x: number; y: number }>;
};

type LightCheck = {
  meanR: number;
  meanG: number;
  meanB: number;
  luminance: number;
  cct: number;
  uniformity: number;
  saturated: number;
  rgGain: number;
  bgGain: number;
  verdict: "ok" | "warn" | "bad";
  reasons: string[];
  tips: string[];
};

function srgbToLinear(c: number): number {
  const x = c / 255;
  return x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
}

/** Estymacja CCT z RGB metodą McCamy (sRGB → XYZ → xy → CCT). */
function estimateCCT(r: number, g: number, b: number): number {
  const R = srgbToLinear(r);
  const G = srgbToLinear(g);
  const B = srgbToLinear(b);
  const X = 0.4124564 * R + 0.3575761 * G + 0.1804375 * B;
  const Y = 0.2126729 * R + 0.7151522 * G + 0.072175 * B;
  const Z = 0.0193339 * R + 0.119192 * G + 0.9503041 * B;
  const sum = X + Y + Z || 1e-9;
  const x = X / sum;
  const y = Y / sum;
  const n = (x - 0.332) / (0.1858 - y || 1e-9);
  const cct = 449 * n ** 3 + 3525 * n ** 2 + 6823.3 * n + 5520.33;
  return Math.max(1500, Math.min(20000, cct));
}

function analyzeLight(data: Uint8ClampedArray): LightCheck {
  let sumR = 0, sumG = 0, sumB = 0, sumY = 0, sumY2 = 0, sat = 0;
  const n = data.length / 4;
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    sumR += r; sumG += g; sumB += b;
    const y = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    sumY += y; sumY2 += y * y;
    if (r >= 250 && g >= 250 && b >= 250) sat++;
  }
  const meanR = sumR / n, meanG = sumG / n, meanB = sumB / n;
  const meanY = sumY / n;
  const varY = Math.max(0, sumY2 / n - meanY * meanY);
  const stdY = Math.sqrt(varY);
  const uniformity = meanY > 1 ? stdY / meanY : 1;
  const saturated = sat / n;
  const cct = estimateCCT(meanR, meanG, meanB);
  const rgGain = meanR / Math.max(1, meanG);
  const bgGain = meanB / Math.max(1, meanG);

  const reasons: string[] = [];
  const tips: string[] = [];
  let score: "ok" | "warn" | "bad" = "ok";
  const worsen = (v: "warn" | "bad") => { if (score === "bad") return; if (v === "bad" || score === "ok") score = v; };

  if (meanY < 110) {
    worsen("bad");
    reasons.push(`Za ciemno (Y=${meanY.toFixed(0)} < 110).`);
    tips.push("Zwiększ ekspozycję lub przejdź bliżej okna / lampy.");
  } else if (meanY > 235) {
    worsen("bad");
    reasons.push(`Prześwietlenie (Y=${meanY.toFixed(0)} > 235).`);
    tips.push("Zmniejsz ekspozycję, odsuń lampę lub wyłącz latarkę.");
  } else if (meanY < 140 || meanY > 220) {
    worsen("warn");
    reasons.push(`Jasność na granicy (Y=${meanY.toFixed(0)}).`);
  }

  if (saturated > 0.01) {
    worsen("bad");
    reasons.push(`Przepalenia w kadrze (${(saturated * 100).toFixed(1)}%).`);
    tips.push("Zmniejsz EV o 0,3–1 stop lub odsuń źródło światła.");
  }

  if (uniformity > 0.08) {
    worsen("warn");
    reasons.push(`Niejednorodne oświetlenie (σ/μ=${(uniformity * 100).toFixed(1)}%).`);
    tips.push("Ustaw światło z dwóch stron lub użyj rozproszonego (okno, softbox, biała ściana).");
  }

  if (cct < 4500) {
    worsen("warn");
    reasons.push(`Światło zbyt ciepłe (CCT≈${cct.toFixed(0)} K).`);
    tips.push("Żarówka żółta zaniża rumień i wzmacnia przebarwienia żółto-brązowe — użyj światła dziennego (5000–6500 K).");
  } else if (cct > 7500) {
    worsen("warn");
    reasons.push(`Światło zbyt zimne (CCT≈${cct.toFixed(0)} K).`);
    tips.push("Niebieskawe światło zawyża rumień. Dobierz źródło 5000–6500 K (D50–D65).");
  }

  const dR = Math.abs(rgGain - 1), dB = Math.abs(bgGain - 1);
  if (dR > 0.08 || dB > 0.08) {
    worsen("warn");
    reasons.push(`Balans bieli odchylony (R/G=${rgGain.toFixed(2)}, B/G=${bgGain.toFixed(2)}).`);
    tips.push("Włącz tryb WB „daylight” lub wykonaj custom WB na białej kartce.");
  }

  if (score === "ok") {
    tips.push("Warunki dobre do oceny rumienia (a*) i pigmentacji (b*). Trzymaj kadr ~30 cm.");
  }

  return {
    meanR, meanG, meanB,
    luminance: meanY,
    cct,
    uniformity,
    saturated,
    rgGain, bgGain,
    verdict: score,
    reasons,
    tips,
  };
}

function fmt(n: number, d = 0) { return n.toFixed(d); }

export function CameraStudio({ onCapture, onMacroCapture }: { onCapture: (dataUrl: string) => void; onMacroCapture?: (dataUrl: string) => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [active, setActive] = useState(false);
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
  const [deviceId, setDeviceId] = useState<string>("");
  const [facing, setFacing] = useState<"environment" | "user">("environment");
  const [resolution, setResolution] = useState<"1080" | "1440" | "2160" | "max">("1080");
  const [caps, setCaps] = useState<Caps | null>(null);
  const [zoom, setZoom] = useState<number | null>(null);
  const [torch, setTorch] = useState(false);
  const [focusMode, setFocusMode] = useState<string>("continuous");
  const [exposureMode, setExposureMode] = useState<string>("continuous");
  const [whiteBalanceMode, setWhiteBalanceMode] = useState<string>("continuous");
  const [ev, setEv] = useState<number | null>(null);
  const [iso, setIso] = useState<number | null>(null);
  const [colorTemp, setColorTemp] = useState<number | null>(null);
  const [grid, setGrid] = useState(true);
  const [mirror, setMirror] = useState(false);
  const [lightCheck, setLightCheck] = useState<LightCheck | null>(null);
  const [busy, setBusy] = useState(false);
  type Phase = "idle" | "starting" | "running" | "stopping";
  const [phase, setPhase] = useState<Phase>("idle");
  const tilt = useDeviceTilt(active);

  const stopStream = useCallback(async () => {
    setPhase("stopping");
    setBusy(true);
    try {
      streamRef.current?.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
      setCaps(null);
      // krótka pauza wizualna, żeby stan "zatrzymywany" był widoczny
      await new Promise((r) => setTimeout(r, 300));
      setActive(false);
    } finally {
      setPhase("idle");
      setBusy(false);
    }
  }, []);

  useEffect(() => () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  }, []);



  const resHeight = useMemo(() => {
    if (resolution === "max") return 4320;
    return parseInt(resolution, 10);
  }, [resolution]);

  const start = useCallback(async () => {
    setPhase("starting");
    setBusy(true);
    try {
      streamRef.current?.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
      const constraints: MediaStreamConstraints = {
        audio: false,
        video: {
          facingMode: deviceId ? undefined : { ideal: facing },
          deviceId: deviceId ? { exact: deviceId } : undefined,
          width: { ideal: Math.round((resHeight * 16) / 9) },
          height: { ideal: resHeight },
        },
      };
      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play().catch(() => {});
      }
      const track = stream.getVideoTracks()[0];
      const c = (track.getCapabilities?.() ?? {}) as Caps;
      setCaps(c);
      const s = track.getSettings() as Constraints;
      if (typeof s.zoom === "number") setZoom(s.zoom);
      if (typeof s.exposureCompensation === "number") setEv(s.exposureCompensation);
      if (typeof s.iso === "number") setIso(s.iso);
      if (typeof s.colorTemperature === "number") setColorTemp(s.colorTemperature);
      if (typeof s.focusMode === "string") setFocusMode(s.focusMode);
      if (typeof s.exposureMode === "string") setExposureMode(s.exposureMode);
      if (typeof s.whiteBalanceMode === "string") setWhiteBalanceMode(s.whiteBalanceMode);

      // enumerate devices once permission is granted
      const list = await navigator.mediaDevices.enumerateDevices();
      setDevices(list.filter((d) => d.kind === "videoinput"));
      setActive(true);
      setPhase("running");
    } catch (e) {
      console.error(e);
      toast.error("Nie udało się uruchomić aparatu.", {
        description: (e as Error).message?.slice(0, 200),
      });
      setPhase("idle");
    } finally {
      setBusy(false);
    }
  }, [deviceId, facing, resHeight]);


  const applyConstraint = useCallback(async (patch: Constraints) => {
    const track = streamRef.current?.getVideoTracks()[0];
    if (!track) return;
    try {
      await track.applyConstraints({ advanced: [patch as MediaTrackConstraintSet] });
    } catch (e) {
      console.warn("applyConstraints failed", patch, e);
      toast.error("Telefon nie obsługuje tego parametru.");
    }
  }, []);

  const captureFrame = useCallback((): { canvas: HTMLCanvasElement; data: Uint8ClampedArray } | null => {
    const v = videoRef.current;
    if (!v || !v.videoWidth) return null;
    const canvas = document.createElement("canvas");
    canvas.width = v.videoWidth;
    canvas.height = v.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    if (mirror) {
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(v, 0, 0);
    if (mirror) ctx.setTransform(1, 0, 0, 1, 0, 0);
    // Center ROI ~50% box
    const w = Math.floor(canvas.width * 0.5);
    const h = Math.floor(canvas.height * 0.5);
    const x = Math.floor((canvas.width - w) / 2);
    const y = Math.floor((canvas.height - h) / 2);
    const img = ctx.getImageData(x, y, w, h);
    return { canvas, data: img.data };
  }, [mirror]);

  const onShoot = useCallback(() => {
    const f = captureFrame();
    if (!f) {
      toast.error("Brak klatki z aparatu.");
      return;
    }
    const url = f.canvas.toDataURL("image/jpeg", 0.92);
    onCapture(url);
    toast.success("Zdjęcie przechwycone.");
  }, [captureFrame, onCapture]);

  const onMacroShoot = useCallback(() => {
    const f = captureFrame();
    if (!f) {
      toast.error("Brak klatki z aparatu.");
      return;
    }
    const side = Math.floor(Math.min(f.canvas.width, f.canvas.height) * 0.56);
    const sx = Math.floor((f.canvas.width - side) / 2);
    const sy = Math.floor((f.canvas.height - side) / 2);
    const mc = document.createElement("canvas");
    mc.width = Math.min(1024, side);
    mc.height = Math.min(1024, side);
    const mctx = mc.getContext("2d");
    if (!mctx) return;
    mctx.drawImage(f.canvas, sx, sy, side, side, 0, 0, mc.width, mc.height);
    const url = mc.toDataURL("image/jpeg", 0.94);
    if (onMacroCapture) {
      onMacroCapture(url);
      toast.success("Zbliżenie MAKRO zapisane do oceny keratynizacji i złuszczania!");
    } else {
      onCapture(url);
      toast.success("Zbliżenie MAKRO przechwycone.");
    }
  }, [captureFrame, onMacroCapture, onCapture]);

  const onLightCheck = useCallback(() => {
    const f = captureFrame();
    if (!f) {
      toast.error("Brak klatki z aparatu.");
      return;
    }
    const result = analyzeLight(f.data);
    setLightCheck(result);
    const fullCtx = f.canvas.getContext("2d");
    if (fullCtx) {
      const fullImg = fullCtx.getImageData(0, 0, f.canvas.width, f.canvas.height);
      const cal = extractWhiteCardCalibrationFromRgba(fullImg.data, f.canvas.width, f.canvas.height);
      saveWhiteCardCalibration(cal);
      toast.success("Kalibracja białej kartki zapisana!", { description: cal.summary });
    }
  }, [captureFrame]);

  const verdictColor = lightCheck
    ? lightCheck.verdict === "ok"
      ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
      : lightCheck.verdict === "warn"
      ? "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300"
      : "border-destructive/40 bg-destructive/10 text-destructive"
    : "";

  return (
    <div className="rounded-2xl border bg-card p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <Label className="text-sm font-medium">Studio aparatu MSC</Label>
          <p className="mt-1 text-xs text-muted-foreground">
            Pełna kontrola ostrości, ekspozycji, balansu bieli, latarki i zoomu.
            Po zrobieniu zdjęcia trafi ono do kadrowania niżej.
          </p>
        </div>
        <div className="flex flex-col items-center gap-1.5">
          {(() => {
            const starting = phase === "starting";
            const stopping = phase === "stopping";
            const transitioning = starting || stopping;
            const label = starting
              ? "Uruchamiam aparat…"
              : stopping
              ? "Zatrzymuję aparat…"
              : active
              ? "Wyłącz aparat"
              : "Włącz aparat";
            const badge = starting
              ? "URUCHAMIANIE…"
              : stopping
              ? "ZATRZYMYWANIE…"
              : active
              ? "● ON"
              : "○ OFF";
            return (
              <>
                <button
                  type="button"
                  onClick={active ? stopStream : start}
                  disabled={busy}
                  aria-pressed={active}
                  aria-busy={transitioning}
                  aria-label={label}
                  title={label}
                  className={`group relative inline-flex h-11 w-11 shrink-0 items-center justify-center overflow-visible rounded-full border bg-background p-[3px] shadow-sm transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-wait disabled:opacity-80 sm:h-14 sm:w-14 sm:p-1 ${
                    starting
                      ? "border-amber-500/70 ring-2 ring-amber-500/60 shadow-[0_0_0_4px_rgba(245,158,11,0.18)]"
                      : stopping
                      ? "border-rose-500/70 ring-2 ring-rose-500/60 shadow-[0_0_0_4px_rgba(244,63,94,0.18)]"
                      : active
                      ? "border-emerald-500/70 ring-2 ring-emerald-500/60 shadow-[0_0_0_4px_rgba(16,185,129,0.15)] hover:ring-emerald-400"
                      : "border-primary/40 ring-1 ring-primary/20 hover:ring-2 hover:ring-primary/60"
                  }`}
                >
                  <img
                    src={eyeIcon.url}
                    alt=""
                    style={{
                      transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
                      transitionDuration: "600ms",
                      transitionProperty: "transform, filter, opacity",
                      filter: starting
                        ? "drop-shadow(0 0 8px rgba(245,158,11,0.6)) drop-shadow(0 4px 10px rgba(0,0,0,0.4))"
                        : stopping
                        ? "grayscale(0.4) drop-shadow(0 0 8px rgba(244,63,94,0.55)) drop-shadow(0 4px 10px rgba(0,0,0,0.4))"
                        : active
                        ? "drop-shadow(0 0 8px rgba(16,185,129,0.55)) drop-shadow(0 4px 10px rgba(0,0,0,0.4))"
                        : "grayscale(0.6) opacity(0.85) drop-shadow(0 4px 10px rgba(0,0,0,0.45)) drop-shadow(0 2px 4px rgba(0,0,0,0.3))",
                    }}
                    className={`h-full w-full rounded-full object-cover object-center will-change-transform ${
                      transitioning
                        ? "animate-pulse"
                        : active
                        ? "scale-105"
                        : "group-hover:-rotate-12 group-hover:scale-125 group-focus-visible:-rotate-12 group-focus-visible:scale-125"
                    }`}
                    draggable={false} loading="lazy" decoding="async"
                  />
                  {transitioning && (
                    <span
                      aria-hidden
                      className={`pointer-events-none absolute inset-0 rounded-full border-2 border-transparent animate-spin ${
                        starting ? "border-t-amber-500" : "border-t-rose-500"
                      }`}
                      style={{ animationDuration: "0.9s" }}
                    />
                  )}
                  <span
                    aria-hidden
                    className={`absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-background transition-colors ${
                      starting
                        ? "bg-amber-500 animate-pulse shadow-[0_0_8px_rgba(245,158,11,0.9)]"
                        : stopping
                        ? "bg-rose-500 animate-pulse shadow-[0_0_8px_rgba(244,63,94,0.9)]"
                        : active
                        ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.9)] animate-pulse"
                        : "bg-muted-foreground/60"
                    }`}
                  />
                </button>
                <span
                  role="status"
                  aria-live="polite"
                  className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider transition-colors ${
                    starting
                      ? "bg-amber-500/15 text-amber-600 dark:text-amber-400"
                      : stopping
                      ? "bg-rose-500/15 text-rose-600 dark:text-rose-400"
                      : active
                      ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {badge}
                </span>
              </>
            );
          })()}
        </div>
      </div>


      <div className="relative mt-4 overflow-hidden rounded-xl border bg-black aspect-[3/4]">
        <video
          ref={videoRef}
          playsInline
          muted
          className={`h-full w-full object-cover ${mirror ? "scale-x-[-1]" : ""}`}
        />
        {active && grid && (
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute inset-y-0 left-1/3 w-px bg-white/30" />
            <div className="absolute inset-y-0 left-2/3 w-px bg-white/30" />
            <div className="absolute inset-x-0 top-1/3 h-px bg-white/30" />
            <div className="absolute inset-x-0 top-2/3 h-px bg-white/30" />
            <div className="absolute left-1/4 top-1/4 h-1/2 w-1/2 border-2 border-dashed border-primary/60" />
          </div>
        )}
        {active && (
          <>
            {tilt.needsPermission && !tilt.supported && <LevelPermissionButton onRequest={tilt.request} />}
            <LevelBubble beta={tilt.beta} gamma={tilt.gamma} active={tilt.supported} />
            <button
              type="button"
              disabled={busy}
              onClick={() => {
                const next = facing === "user" ? "environment" : "user";
                setFacing(next);
                setMirror(next === "user");
                setDeviceId("");
                setTimeout(() => { void start(); }, 20);
              }}
              className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/35 bg-black/70 px-3.5 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur-md active:scale-95"
            >
              <SwitchCamera className="h-4 w-4 text-emerald-400" />
              <span>{facing === "user" ? "Na tylną" : "Selfie"}</span>
            </button>
          </>
        )}
        {!active && (
          <div className="absolute inset-0 grid place-items-center text-xs text-white/70">
            Aparat wyłączony
          </div>
        )}
      </div>

      {active && (
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <Label className="text-xs">Kamera</Label>
            <select
              className="mt-1 h-9 w-full rounded-md border bg-background px-2 text-sm"
              value={deviceId}
              onChange={(e) => { setDeviceId(e.target.value); void start(); }}
            >
              <option value="">Auto ({facing === "environment" ? "tylna" : "przednia"})</option>
              {devices.map((d) => (
                <option key={d.deviceId} value={d.deviceId}>{d.label || "Kamera"}</option>
              ))}
            </select>
          </div>
          <div>
            <Label className="text-xs">Strona</Label>
            <div className="mt-1 flex gap-2">
              <Button type="button" size="sm" variant={facing === "environment" ? "default" : "outline"}
                onClick={() => { setFacing("environment"); setMirror(false); setDeviceId(""); void start(); }}>Tylna</Button>
              <Button type="button" size="sm" variant={facing === "user" ? "default" : "outline"}
                onClick={() => { setFacing("user"); setMirror(true); setDeviceId(""); void start(); }}>Przednia (Selfie)</Button>
            </div>
          </div>
          <div>
            <Label className="text-xs">Rozdzielczość</Label>
            <select
              className="mt-1 h-9 w-full rounded-md border bg-background px-2 text-sm"
              value={resolution}
              onChange={(e) => { setResolution(e.target.value as typeof resolution); void start(); }}
            >
              <option value="1080">1080p (FullHD)</option>
              <option value="1440">1440p (QHD)</option>
              <option value="2160">2160p (4K)</option>
              <option value="max">Maks. (do 8K)</option>
            </select>
          </div>
          <div>
            <Label className="text-xs">Tryb ostrości</Label>
            <select
              className="mt-1 h-9 w-full rounded-md border bg-background px-2 text-sm"
              value={focusMode}
              onChange={(e) => { setFocusMode(e.target.value); void applyConstraint({ focusMode: e.target.value }); }}
            >
              {(caps?.focusMode ?? ["continuous", "single-shot", "manual"]).map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>
          <div>
            <Label className="text-xs">Tryb ekspozycji</Label>
            <select
              className="mt-1 h-9 w-full rounded-md border bg-background px-2 text-sm"
              value={exposureMode}
              onChange={(e) => { setExposureMode(e.target.value); void applyConstraint({ exposureMode: e.target.value }); }}
            >
              {(caps?.exposureMode ?? ["continuous", "manual"]).map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>
          <div>
            <Label className="text-xs">Balans bieli</Label>
            <select
              className="mt-1 h-9 w-full rounded-md border bg-background px-2 text-sm"
              value={whiteBalanceMode}
              onChange={(e) => { setWhiteBalanceMode(e.target.value); void applyConstraint({ whiteBalanceMode: e.target.value }); }}
            >
              {(caps?.whiteBalanceMode ?? ["continuous", "manual"]).map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>

          {caps?.zoom && (
            <div className="sm:col-span-2">
              <Label className="text-xs">
                Zoom: {zoom?.toFixed(2) ?? "—"}x (max {caps.zoom.max}x)
              </Label>
              <Slider
                value={[zoom ?? caps.zoom.min]}
                min={caps.zoom.min}
                max={caps.zoom.max}
                step={caps.zoom.step ?? 0.1}
                onValueChange={(v) => { setZoom(v[0]); void applyConstraint({ zoom: v[0] }); }}
              />
            </div>
          )}

          {caps?.exposureCompensation && (
            <div>
              <Label className="text-xs">EV: {ev ?? 0}</Label>
              <Slider
                value={[ev ?? 0]}
                min={caps.exposureCompensation.min}
                max={caps.exposureCompensation.max}
                step={caps.exposureCompensation.step ?? 0.33}
                onValueChange={(v) => { setEv(v[0]); void applyConstraint({ exposureCompensation: v[0] }); }}
              />
            </div>
          )}

          {caps?.iso && exposureMode === "manual" && (
            <div>
              <Label className="text-xs">ISO: {iso ?? caps.iso.min}</Label>
              <Slider
                value={[iso ?? caps.iso.min]}
                min={caps.iso.min}
                max={caps.iso.max}
                step={caps.iso.step ?? 50}
                onValueChange={(v) => { setIso(v[0]); void applyConstraint({ iso: v[0] }); }}
              />
            </div>
          )}

          {caps?.colorTemperature && whiteBalanceMode === "manual" && (
            <div>
              <Label className="text-xs">CCT: {colorTemp ?? caps.colorTemperature.min} K</Label>
              <Slider
                value={[colorTemp ?? caps.colorTemperature.min]}
                min={caps.colorTemperature.min}
                max={caps.colorTemperature.max}
                step={caps.colorTemperature.step ?? 100}
                onValueChange={(v) => { setColorTemp(v[0]); void applyConstraint({ colorTemperature: v[0] }); }}
              />
            </div>
          )}

          {caps?.focusDistance && focusMode === "manual" && (
            <div>
              <Label className="text-xs">Dystans ostrości</Label>
              <Slider
                value={[caps.focusDistance.min]}
                min={caps.focusDistance.min}
                max={caps.focusDistance.max}
                step={caps.focusDistance.step ?? 0.01}
                onValueChange={(v) => { void applyConstraint({ focusDistance: v[0] }); }}
              />
            </div>
          )}

          <div className="sm:col-span-2 flex flex-wrap gap-2">
            {caps?.torch && (
              <Button type="button" size="sm" variant={torch ? "default" : "outline"}
                onClick={() => { const next = !torch; setTorch(next); void applyConstraint({ torch: next }); }}>
                {torch ? "Latarka: WŁ" : "Latarka"}
              </Button>
            )}
            <Button type="button" size="sm" variant={grid ? "default" : "outline"} onClick={() => setGrid((v) => !v)}>
              Siatka 3×3
            </Button>
            <Button type="button" size="sm" variant={mirror ? "default" : "outline"} onClick={() => setMirror((v) => !v)}>
              Lustro
            </Button>
            <Button type="button" size="sm" variant="outline"
              onClick={() => { setEv(0); void applyConstraint({ exposureCompensation: 0 }); }}>
              Reset EV
            </Button>
          </div>
        </div>
      )}

      {active && (
        <div className="mt-5 flex flex-wrap gap-2">
          <Button type="button" onClick={onShoot}>📷 Zrób zdjęcie do oceny</Button>
          <Button type="button" variant="secondary" onClick={onMacroShoot} className="gap-1.5">
            <ZoomIn className="h-4 w-4" />
            Zrób zbliżenie MAKRO (keratynizacja)
          </Button>
          {caps?.zoom && (
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                const targetZ = zoom && zoom > caps.zoom!.min + 0.3
                  ? caps.zoom!.min
                  : Math.min(caps.zoom!.max, Math.max(caps.zoom!.min, 2.4));
                setZoom(targetZ);
                void applyConstraint({ zoom: targetZ });
              }}
            >
              🔍 {zoom && zoom > caps.zoom.min + 0.3 ? "Zoom 1× (twarz)" : "Zoom MAKRO ~2.5×"}
            </Button>
          )}
          <Button type="button" variant="outline" onClick={onLightCheck}>
            🧻 Kalibruj światło białą kartką
          </Button>
        </div>
      )}

      {lightCheck && (
        <div className={`mt-4 rounded-xl border p-4 text-sm ${verdictColor}`}>
          <p className="font-medium">
            {lightCheck.verdict === "ok" && "✅ Światło OK do oceny skóry"}
            {lightCheck.verdict === "warn" && "⚠️ Światło na granicy — wynik AI może być zniekształcony"}
            {lightCheck.verdict === "bad" && "⛔ Światło nieodpowiednie — popraw zanim wykonasz analizę"}
          </p>
          <ul className="mt-2 grid gap-1 text-xs sm:grid-cols-2">
            <li>Luminancja Y: <b>{fmt(lightCheck.luminance)}</b> / 255</li>
            <li>CCT (temp. barwowa): <b>{fmt(lightCheck.cct)} K</b></li>
            <li>R/G: <b>{fmt(lightCheck.rgGain, 2)}</b> · B/G: <b>{fmt(lightCheck.bgGain, 2)}</b></li>
            <li>Jednorodność σ/μ: <b>{fmt(lightCheck.uniformity * 100, 1)}%</b></li>
            <li>Przepalenia: <b>{fmt(lightCheck.saturated * 100, 2)}%</b></li>
            <li>Średnie RGB: {fmt(lightCheck.meanR)}, {fmt(lightCheck.meanG)}, {fmt(lightCheck.meanB)}</li>
          </ul>
          {lightCheck.reasons.length > 0 && (
            <ul className="mt-3 list-disc pl-5 text-xs">
              {lightCheck.reasons.map((r, i) => <li key={i}>{r}</li>)}
            </ul>
          )}
          {lightCheck.tips.length > 0 && (
            <div className="mt-3 rounded-md bg-background/40 p-2 text-xs">
              <p className="font-medium">Wskazówki:</p>
              <ul className="mt-1 list-disc pl-5">
                {lightCheck.tips.map((t, i) => <li key={i}>{t}</li>)}
              </ul>
            </div>
          )}
          <p className="mt-3 text-[11px] opacity-80">
            Pomiar wykonany w centralnym obszarze kadru (~50%). Trzymaj białą kartkę A4 płasko,
            wypełniając środek pola widzenia, bez cienia.
          </p>
        </div>
      )}
    </div>
  );
}
