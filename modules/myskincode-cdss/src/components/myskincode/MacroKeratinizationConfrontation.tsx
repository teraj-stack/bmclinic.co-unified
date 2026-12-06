import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Camera, CheckCircle2, Eye, Layers, RefreshCw, ShieldAlert, Sparkles, SwitchCamera, ZoomIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { toast } from "sonner";
import {
  buildMacroKeratinizationOverlayDataUrl,
  computeOpticalMscConfrontation,
  extractWhiteCardCalibrationFromRgba,
  loadWhiteCardCalibration,
  saveWhiteCardCalibration,
  type ChecklistConfrontationInput,
  type OpticalMscConfrontationResult,
  type WhiteCardCalibration,
} from "@/lib/mscOpticalConfrontation";
import { LevelBubble, LevelPermissionButton, useDeviceTilt } from "@/components/myskincode/CameraGuides";

type MacroZonePreset = "dedicated" | "leftCheek" | "rightCheek" | "noseWing" | "forehead" | "chin";

const MACRO_ZONE_BOXES: Record<Exclude<MacroZonePreset, "dedicated">, { label: string; x: number; y: number; size: number }> = {
  leftCheek: { label: "Lewy policzek", x: 0.16, y: 0.40, size: 0.24 },
  rightCheek: { label: "Prawy policzek", x: 0.60, y: 0.40, size: 0.24 },
  noseWing: { label: "Skrzydełko nosa / strefa T", x: 0.38, y: 0.42, size: 0.22 },
  forehead: { label: "Czoło", x: 0.36, y: 0.14, size: 0.26 },
  chin: { label: "Broda", x: 0.38, y: 0.68, size: 0.22 },
};

type VideoCaps = MediaTrackCapabilities & {
  zoom?: { min: number; max: number; step?: number };
  torch?: boolean;
};

interface Props {
  /** Pełna klatka główna (przed lub po kadrowaniu) do ekstrakcji 5 stref i lupy 1:1. */
  overviewImageUrl: string | null;
  /** Opcjonalne dedykowane zdjęcie zbliżenia makro (8–15 cm). */
  macroImageUrl: string | null;
  onMacroCapture: (dataUrl: string) => void;
  onClearMacro: () => void;
  checklist: ChecklistConfrontationInput;
  /** Callback pozwalający jednym kliknięciem zsynchronizować odczyt aparatu z formularzem objawów. */
  onSyncChecklistFromCamera?: (patch: { rumienCEA: number; addSymptoms: string[] }) => void;
  /** Callback przekazujący wyliczoną konfrontację optyczną do rodzica (do wysyłki AI i PDF). */
  onConfrontationComputed?: (res: OpticalMscConfrontationResult | null) => void;
}

function loadImg(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const im = new Image();
    im.onload = () => resolve(im);
    im.onerror = reject;
    im.src = src;
  });
}

export function MacroKeratinizationConfrontation({
  overviewImageUrl,
  macroImageUrl,
  onMacroCapture,
  onClearMacro,
  checklist,
  onSyncChecklistFromCamera,
  onConfrontationComputed,
}: Props) {
  const [calibration, setCalibration] = useState<WhiteCardCalibration | null>(() => loadWhiteCardCalibration());
  const [zonePreset, setZonePreset] = useState<MacroZonePreset>(macroImageUrl ? "dedicated" : "leftCheek");
  const [showFlakeMap, setShowFlakeMap] = useState<boolean>(true);
  const [naturalLoupeUrl, setNaturalLoupeUrl] = useState<string | null>(null);
  const [heatmapLoupeUrl, setHeatmapLoupeUrl] = useState<string | null>(null);
  const [confrontation, setConfrontation] = useState<OpticalMscConfrontationResult | null>(null);

  // Wbudowany aparat szybkiego zbliżenia MAKRO / białej kartki
  const [camMode, setCamMode] = useState<"off" | "macro" | "whitecard">("off");
  const [facing, setFacing] = useState<"environment" | "user">("environment");
  const [camZoom, setCamZoom] = useState<number>(2);
  const [camCaps, setCamCaps] = useState<VideoCaps | null>(null);
  const [torch, setTorch] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const tilt = useDeviceTilt(camMode !== "off");

  useEffect(() => {
    if (macroImageUrl) setZonePreset("dedicated");
  }, [macroImageUrl]);

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<WhiteCardCalibration>).detail;
      if (detail) setCalibration(detail);
      else setCalibration(loadWhiteCardCalibration());
    };
    window.addEventListener("msc:white-card-calibrated", handler);
    return () => window.removeEventListener("msc:white-card-calibrated", handler);
  }, []);

  const stopInlineCam = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setCamCaps(null);
    setTorch(false);
    setCamMode("off");
  }, []);

  useEffect(() => () => stopInlineCam(), [stopInlineCam]);

  const startInlineCam = useCallback(
    async (mode: "macro" | "whitecard", targetFacing: "environment" | "user" = facing) => {
      try {
        streamRef.current?.getTracks().forEach((t) => t.stop());
        let stream: MediaStream;
        try {
          stream = await navigator.mediaDevices.getUserMedia({
            audio: false,
            video: {
              facingMode: { exact: targetFacing },
              width: { ideal: 2560 },
              height: { ideal: 1440 },
            },
          });
        } catch {
          stream = await navigator.mediaDevices.getUserMedia({
            audio: false,
            video: {
              facingMode: { ideal: targetFacing },
              width: { ideal: 1920 },
              height: { ideal: 1080 },
            },
          });
        }
        streamRef.current = stream;
        setFacing(targetFacing);
        setCamMode(mode);

        requestAnimationFrame(async () => {
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
            await videoRef.current.play().catch(() => {});
          }
        });

        const track = stream.getVideoTracks()[0];
        const caps = (track.getCapabilities?.() ?? {}) as VideoCaps;
        setCamCaps(caps);
        if (mode === "macro" && caps.zoom) {
          const idealMacroZoom = Math.min(caps.zoom.max, Math.max(caps.zoom.min, 2.4));
          setCamZoom(idealMacroZoom);
          await track.applyConstraints({ advanced: [{ zoom: idealMacroZoom } as MediaTrackConstraintSet] }).catch(() => {});
        } else if (caps.zoom) {
          setCamZoom(caps.zoom.min);
        }
      } catch (err) {
        toast.error("Nie udało się otworzyć aparatu zbliżenia makro.", {
          description: (err as Error).message?.slice(0, 160),
        });
      }
    },
    [facing],
  );

  const applyInlineConstraint = useCallback(async (patch: Record<string, unknown>) => {
    const track = streamRef.current?.getVideoTracks()[0];
    if (!track) return;
    try {
      await track.applyConstraints({ advanced: [patch as MediaTrackConstraintSet] });
    } catch {
      /* ignore unsupported constraint */
    }
  }, []);

  const captureInlineFrame = useCallback(() => {
    const v = videoRef.current;
    if (!v || !v.videoWidth) {
      toast.error("Brak aktywnej klatki wideo.");
      return;
    }
    const c = document.createElement("canvas");
    c.width = v.videoWidth;
    c.height = v.videoHeight;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    if (facing === "user") {
      ctx.translate(c.width, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(v, 0, 0);
    if (facing === "user") ctx.setTransform(1, 0, 0, 1, 0, 0);

    if (camMode === "whitecard") {
      const img = ctx.getImageData(0, 0, c.width, c.height);
      const cal = extractWhiteCardCalibrationFromRgba(img.data, c.width, c.height);
      saveWhiteCardCalibration(cal);
      setCalibration(cal);
      toast.success("Zapisano kalibrację białej kartki!", { description: cal.summary });
      stopInlineCam();
      return;
    }

    // W trybie MAKRO zapisujemy wysokorozdzielczy centralny wycinek 1:1 (lupa naskórkowa)
    const side = Math.floor(Math.min(c.width, c.height) * 0.62);
    const sx = Math.floor((c.width - side) / 2);
    const sy = Math.floor((c.height - side) / 2);
    const macroCanvas = document.createElement("canvas");
    macroCanvas.width = Math.min(1024, side);
    macroCanvas.height = Math.min(1024, side);
    const mctx = macroCanvas.getContext("2d");
    if (!mctx) return;
    mctx.drawImage(c, sx, sy, side, side, 0, 0, macroCanvas.width, macroCanvas.height);
    const url = macroCanvas.toDataURL("image/jpeg", 0.94);
    onMacroCapture(url);
    setZonePreset("dedicated");
    toast.success("Zbliżenie MAKRO zapisane — przeliczam stopień keratynizacji i kod MySkinCode.");
    stopInlineCam();
  }, [camMode, facing, onMacroCapture, stopInlineCam]);

  // Główny efekt: przelicza lupę makro 1:1 + 3 parametry MySkinCode + przypisane procedury
  useEffect(() => {
    if (!overviewImageUrl) {
      setConfrontation(null);
      setNaturalLoupeUrl(null);
      setHeatmapLoupeUrl(null);
      onConfrontationComputed?.(null);
      return;
    }

    let cancelled = false;
    (async () => {
      try {
        const ovImg = await loadImg(overviewImageUrl);
        if (cancelled) return;

        // Klatka overview w rozdzielczości analitycznej (do 640 px dla 5 stref)
        const ovMax = 640;
        const ovScale = Math.min(1, ovMax / Math.max(ovImg.naturalWidth || 1, ovImg.naturalHeight || 1));
        const ow = Math.max(16, Math.round((ovImg.naturalWidth || 320) * ovScale));
        const oh = Math.max(16, Math.round((ovImg.naturalHeight || 320) * ovScale));
        const ovCanvas = document.createElement("canvas");
        ovCanvas.width = ow;
        ovCanvas.height = oh;
        const ovCtx = ovCanvas.getContext("2d");
        if (!ovCtx) return;
        ovCtx.drawImage(ovImg, 0, 0, ow, oh);
        const ovData = ovCtx.getImageData(0, 0, ow, oh);

        // Źródło MAKRO (dedykowane zdjęcie lub wycinek 1:1 z pełnej rozdzielczości matrycy!)
        const loupeCanvas = document.createElement("canvas");
        const loupeSize = 420;
        loupeCanvas.width = loupeSize;
        loupeCanvas.height = loupeSize;
        const lCtx = loupeCanvas.getContext("2d");
        if (!lCtx) return;

        let usedDedicatedMacro = false;
        if (zonePreset === "dedicated" && macroImageUrl) {
          const mImg = await loadImg(macroImageUrl);
          if (cancelled) return;
          const mSide = Math.min(mImg.naturalWidth || 420, mImg.naturalHeight || 420);
          const mx = Math.floor(((mImg.naturalWidth || mSide) - mSide) / 2);
          const my = Math.floor(((mImg.naturalHeight || mSide) - mSide) / 2);
          lCtx.drawImage(mImg, mx, my, mSide, mSide, 0, 0, loupeSize, loupeSize);
          usedDedicatedMacro = true;
        } else {
          const presetKey = zonePreset === "dedicated" ? "leftCheek" : zonePreset;
          const box = MACRO_ZONE_BOXES[presetKey];
          const nw = ovImg.naturalWidth || ow;
          const nh = ovImg.naturalHeight || oh;
          const cropW = Math.max(32, Math.floor(nw * box.size));
          const cropH = Math.max(32, Math.floor(nh * box.size));
          const cx = Math.min(nw - cropW, Math.max(0, Math.floor(nw * box.x)));
          const cy = Math.min(nh - cropH, Math.max(0, Math.floor(nh * box.y)));
          lCtx.drawImage(ovImg, cx, cy, cropW, cropH, 0, 0, loupeSize, loupeSize);
        }

        const macroImgData = lCtx.getImageData(0, 0, loupeSize, loupeSize);
        const natUrl = loupeCanvas.toDataURL("image/jpeg", 0.92);
        const heatUrl = buildMacroKeratinizationOverlayDataUrl(loupeCanvas, calibration?.gains);

        const result = computeOpticalMscConfrontation({
          overviewRgba: ovData.data,
          overviewWidth: ow,
          overviewHeight: oh,
          macroRgba: macroImgData.data,
          macroWidth: loupeSize,
          macroHeight: loupeSize,
          calibration,
          checklist,
        });
        // Oznaczamy czy pochodzi z osobnego ujęcia makro
        result.hasDedicatedMacroShot = usedDedicatedMacro;
        result.threeParameters.keratinization.metrics.fromDedicatedMacroShot = usedDedicatedMacro;

        if (!cancelled) {
          setNaturalLoupeUrl(natUrl);
          setHeatmapLoupeUrl(heatUrl);
          setConfrontation(result);
          onConfrontationComputed?.(result);
        }
      } catch (e) {
        console.error("[MacroKeratinizationConfrontation]", e);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [overviewImageUrl, macroImageUrl, zonePreset, calibration, checklist, onConfrontationComputed]);

  const gradeBadgeClass = (g: string) => {
    if (g === "G0") return "border-emerald-500/50 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300";
    if (g === "G1") return "border-sky-500/50 bg-sky-500/15 text-sky-700 dark:text-sky-300";
    if (g === "G2") return "border-amber-500/50 bg-amber-500/15 text-amber-700 dark:text-amber-300";
    return "border-rose-500/60 bg-rose-500/15 text-rose-700 dark:text-rose-300";
  };

  return (
    <section
      aria-label="Zbliżenie makro keratynizacji i konfrontacja 3 parametrów MySkinCode"
      className="rounded-2xl border-2 border-primary/35 bg-card p-5 shadow-sm space-y-5"
    >
      {/* Nagłówek + status białej kartki */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-primary">
            Krok 1B · Zbliżenie Makro &amp; Autorski Kod Skóry (3 Parametry MSC-MATRIX)
          </p>
          <h2 className="mt-1 font-display text-xl sm:text-2xl font-medium">
            Ocena keratynizacji (złuszczania / suchości) i konfrontacja z MySkinCode
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Po wykonaniu zdjęcia głównego wykonaj zbliżenie na skórę (8–15 cm) przy jednorodnym oświetleniu i kalibracji białą kartką.
            Aparat sczytuje 3 podstawowe parametry kodu skóry i dobiera procedury medyczne.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            size="sm"
            variant={calibration ? "outline" : "default"}
            onClick={() => void startInlineCam("whitecard", facing)}
          >
            🧻 {calibration ? "Powtórz białą kartkę" : "Kalibruj białą kartką"}
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={() => void startInlineCam("macro", facing)}
            className="gap-1.5"
          >
            <ZoomIn className="h-4 w-4" />
            {macroImageUrl ? "Powtórz zbliżenie MAKRO" : "Zrób zbliżenie MAKRO (8–15 cm)"}
          </Button>
        </div>
      </div>

      {/* Pasek statusu kalibracji białą kartką + jednorodności lampy */}
      <div
        className={`rounded-xl border px-3.5 py-2.5 text-xs flex flex-wrap items-center justify-between gap-2 ${
          calibration?.verdict === "calibrated"
            ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200"
            : calibration
              ? "border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-200"
              : "border-border bg-muted/40 text-muted-foreground"
        }`}
      >
        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>
            {calibration
              ? calibration.summary
              : "Brak kalibracji białą kartką w bieżącej sesji — przyłóż białą kartkę w jednorodnym oświetleniu lampy gabinetowej i kliknij „Kalibruj białą kartką”."}
          </span>
        </div>
        {calibration && (
          <button
            type="button"
            onClick={() => {
              window.localStorage.removeItem("msc:whiteCardCalibration.v1");
              setCalibration(null);
            }}
            className="underline opacity-75 hover:opacity-100"
          >
            Wyczyść kalibrację
          </button>
        )}
      </div>

      {/* Wbudowany wizjer aparatu do szybkiego Zbliżenia MAKRO lub Białej Kartki */}
      {camMode !== "off" && (
        <div className="rounded-xl border-2 border-primary/50 bg-black/95 p-3 text-white space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold text-emerald-300">
                {camMode === "macro"
                  ? "🔍 Tryb Zbliżenia MAKRO (8–15 cm od skóry — policzek / nos / czoło)"
                  : "🧻 Kalibracja Białą Kartką A4 (wypełnij środek kadru w jednorodnym świetle lampy)"}
              </p>
              <p className="text-[11px] text-white/75">
                {camMode === "macro"
                  ? "Ustaw ostrość na fakturze naskórka tak, aby widoczne były pory i ewentualne mikropłatki złuszczania."
                  : "Trzymaj matową białą kartkę równolegle do źródła światła bez cienia ręki lub telefonu."}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                size="sm"
                variant="secondary"
                onClick={() => {
                  const next = facing === "environment" ? "user" : "environment";
                  void startInlineCam(camMode, next);
                }}
                className="gap-1.5"
              >
                <SwitchCamera className="h-4 w-4" />
                {facing === "user" ? "Na tylną (Makro)" : "Na Selfie"}
              </Button>
              <Button type="button" size="sm" variant="outline" onClick={stopInlineCam} className="text-foreground">
                Zamknij
              </Button>
            </div>
          </div>

          <div className="relative mx-auto max-w-md aspect-square overflow-hidden rounded-xl border border-white/25 bg-black">
            <video
              ref={videoRef}
              playsInline
              muted
              className={`h-full w-full object-cover ${facing === "user" ? "-scale-x-100" : ""}`}
            />
            {/* Ramka celownika MAKRO */}
            <div className="pointer-events-none absolute inset-[19%] rounded-xl border-2 border-dashed border-emerald-400/90 shadow-[0_0_0_9999px_rgba(0,0,0,0.38)]" />
            <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-black/70 px-2.5 py-1 text-[10px] font-medium text-emerald-300 ring-1 ring-emerald-400/40">
              {camMode === "macro" ? `Obszar oceny keratynizacji · Zoom ${camZoom.toFixed(1)}×` : "Pole referencji bieli D65"}
            </span>
            {tilt.needsPermission && !tilt.supported && <LevelPermissionButton onRequest={tilt.request} />}
            <LevelBubble beta={tilt.beta} gamma={tilt.gamma} active={tilt.supported} size={84} />
          </div>

          <div className="mx-auto max-w-md space-y-3">
            {camCaps?.zoom && (
              <div>
                <Label className="text-xs text-white">
                  Powiększenie optyczne/matrycowe: {camZoom.toFixed(2)}× (max {camCaps.zoom.max}×)
                </Label>
                <Slider
                  value={[camZoom]}
                  min={camCaps.zoom.min}
                  max={camCaps.zoom.max}
                  step={camCaps.zoom.step ?? 0.1}
                  onValueChange={(v) => {
                    setCamZoom(v[0]);
                    void applyInlineConstraint({ zoom: v[0] });
                  }}
                  className="mt-1.5"
                />
              </div>
            )}
            <div className="flex flex-wrap items-center gap-2">
              <Button type="button" onClick={captureInlineFrame} className="flex-1 gap-1.5">
                <Camera className="h-4 w-4" />
                {camMode === "macro" ? "Przechwyć zbliżenie MAKRO skóry" : "Zatwierdź pomiar białej kartki"}
              </Button>
              {camCaps?.torch && (
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => {
                    const next = !torch;
                    setTorch(next);
                    void applyInlineConstraint({ torch: next });
                  }}
                >
                  {torch ? "Lampa LED: WŁ" : "Lampa LED"}
                </Button>
              )}
            </div>
          </div>
        </div>
      )}

      {!overviewImageUrl && (
        <div className="rounded-xl border border-dashed p-4 text-center text-xs text-muted-foreground">
          Wykonaj najpierw zdjęcie główne w sekcji powyżej („Zrób zdjęcie do oceny” lub „Sesja zdjęciowa MSC”),
          aby uruchomić lupę keratynizacji i automatyczną konfrontację z 3 parametrami MySkinCode.
        </div>
      )}

      {overviewImageUrl && confrontation && (
        <>
          {/* Sekcja Lupy Makro Keratynizacji */}
          <div className="rounded-xl border bg-muted/20 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-semibold flex items-center gap-1.5">
                  <Eye className="h-4 w-4 text-primary" />
                  Lupa Makro 4× — wizualizacja keratynizacji i złuszczania warstwy rogowej
                </h3>
                <p className="text-[11px] text-muted-foreground">
                  {confrontation.hasDedicatedMacroShot
                    ? "Źródło: dedykowane ujęcie zbliżenia MAKRO (zalecana dokładność kliniczna)."
                    : "Źródło: wycinek 1:1 z pełnej rozdzielczości zdjęcia głównego — dla jeszcze wyższej precyzji kliknij „Zrób zbliżenie MAKRO (8–15 cm)”."}
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <Button
                  type="button"
                  size="sm"
                  variant={!showFlakeMap ? "default" : "outline"}
                  onClick={() => setShowFlakeMap(false)}
                  className="h-7 text-xs"
                >
                  Obraz naturalny
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant={showFlakeMap ? "default" : "outline"}
                  onClick={() => setShowFlakeMap(true)}
                  className="h-7 text-xs gap-1"
                >
                  <Layers className="h-3.5 w-3.5" />
                  Mapa łusek (cyjan/bursztyn)
                </Button>
              </div>
            </div>

            {/* Wybór badanej strefy w lupie */}
            <div className="flex flex-wrap gap-1.5">
              {macroImageUrl && (
                <button
                  type="button"
                  onClick={() => setZonePreset("dedicated")}
                  className={`rounded-full border px-2.5 py-1 text-xs font-medium transition ${
                    zonePreset === "dedicated"
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background hover:border-primary/50"
                  }`}
                >
                  ★ Dedykowane ujęcie MAKRO
                </button>
              )}
              {(Object.keys(MACRO_ZONE_BOXES) as Array<Exclude<MacroZonePreset, "dedicated">>).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setZonePreset(key)}
                  className={`rounded-full border px-2.5 py-1 text-xs transition ${
                    zonePreset === key
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background hover:border-primary/50"
                  }`}
                >
                  Lupa: {MACRO_ZONE_BOXES[key].label}
                </button>
              ))}
              {macroImageUrl && (
                <button
                  type="button"
                  onClick={() => {
                    onClearMacro();
                    setZonePreset("leftCheek");
                  }}
                  className="ml-auto text-xs text-muted-foreground underline hover:text-foreground"
                >
                  Usuń ujęcie makro
                </button>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-[220px_1fr] items-center">
              <div className="relative mx-auto w-52 aspect-square overflow-hidden rounded-xl border-2 border-primary/40 bg-black shadow-inner">
                {(showFlakeMap ? heatmapLoupeUrl : naturalLoupeUrl) && (
                  <img
                    src={(showFlakeMap ? heatmapLoupeUrl : naturalLoupeUrl)!}
                    alt="Zbliżenie makro naskórka — ocena keratynizacji"
                    className="h-full w-full object-cover"
                  />
                )}
                <span className="absolute bottom-1.5 left-1.5 right-1.5 rounded bg-black/70 px-2 py-0.5 text-center text-[10px] text-white">
                  {showFlakeMap ? "Cyjan: sucha łuska (XER) · Bursztyn: czop łojowy (SEB)" : "Podgląd makro 1:1 bez wygładzania"}
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-sm">
                    Stopień keratynizacji / złuszczania:{" "}
                    <span className="text-primary">
                      {confrontation.threeParameters.keratinization.score}/100
                    </span>
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-xs font-mono font-semibold ${gradeBadgeClass(
                      confrontation.threeParameters.keratinization.grade,
                    )}`}
                  >
                    Oś BHL: {confrontation.threeParameters.keratinization.grade}
                  </span>
                </div>
                <p className="font-medium text-foreground">
                  {confrontation.threeParameters.keratinization.metrics.scaleLabelPl}
                </p>
                <p className="text-muted-foreground">
                  {confrontation.threeParameters.keratinization.metrics.tewlBarrierLabel}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                  <div className="rounded-lg border bg-background p-2">
                    <div className="text-[10px] text-muted-foreground">Mikropłatki rogowe</div>
                    <div className="font-mono font-semibold text-sm">
                      {confrontation.threeParameters.keratinization.metrics.desquamationFlakePct}%
                    </div>
                  </div>
                  <div className="rounded-lg border bg-background p-2">
                    <div className="text-[10px] text-muted-foreground">Kontrast GLCM</div>
                    <div className="font-mono font-semibold text-sm">
                      {confrontation.threeParameters.keratinization.metrics.glcmContrast}
                    </div>
                  </div>
                  <div className="rounded-lg border bg-background p-2">
                    <div className="text-[10px] text-muted-foreground">Jednorodność GLCM</div>
                    <div className="font-mono font-semibold text-sm">
                      {confrontation.threeParameters.keratinization.metrics.glcmHomogeneity}
                    </div>
                  </div>
                  <div className="rounded-lg border bg-background p-2">
                    <div className="text-[10px] text-muted-foreground">Turgor L* / Sebum</div>
                    <div className="font-mono font-semibold text-sm">
                      {confrontation.threeParameters.keratinization.metrics.meanLStar} /{" "}
                      {confrontation.threeParameters.keratinization.metrics.sebumSpecularPct}%
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Podstawowe Parametry Autorskiego Kodu MySkinCode */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-base sm:text-lg font-medium flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" />
                3 Podstawowe Parametry Kodu Skóry MySkinCode (odczyt z aparatu)
              </h3>
              {onSyncChecklistFromCamera && (
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  className="h-7 text-xs gap-1"
                  onClick={() => {
                    const addSymptoms: string[] = [];
                    if (confrontation.threeParameters.keratinization.score >= 22) {
                      addSymptoms.push("łuszczenie", "szorstkość");
                    }
                    if (confrontation.threeParameters.vascular.telangiectasiaRatio >= 0.12) {
                      addSymptoms.push("teleangiektazje");
                    }
                    if (confrontation.threeParameters.structure.sebumPoreScore >= 35) {
                      addSymptoms.push("łojotok / połysk");
                    }
                    if (confrontation.threeParameters.structure.dyschromiaScore >= 35) {
                      addSymptoms.push("przebarwienia");
                    }
                    onSyncChecklistFromCamera({
                      rumienCEA: confrontation.threeParameters.vascular.estimatedCea,
                      addSymptoms,
                    });
                    toast.success("Zsynchronizowano odczyty aparatu z checklistą objawów poniżej.");
                  }}
                >
                  <RefreshCw className="h-3 w-3" />
                  Przenieś odczyty do formularza
                </Button>
              )}
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {/* Karta Parametru 1: KER */}
              <div className="rounded-xl border bg-background p-3.5 space-y-2">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Parametr I · Oś BHL / XER-SEB
                  </span>
                  <span className={`rounded-full border px-2 py-0.5 text-[11px] font-mono font-bold ${gradeBadgeClass(confrontation.threeParameters.keratinization.grade)}`}>
                    {confrontation.threeParameters.keratinization.grade}
                  </span>
                </div>
                <p className="text-xs font-semibold">Keratynizacja / Złuszczanie / Suchość</p>
                <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full bg-primary transition-all"
                    style={{ width: `${Math.min(100, confrontation.threeParameters.keratinization.score)}%` }}
                  />
                </div>
                <p className="text-[11px] text-muted-foreground leading-snug">
                  Indeks: <strong>{confrontation.threeParameters.keratinization.score}/100</strong> · Płatki:{" "}
                  <strong>{confrontation.threeParameters.keratinization.metrics.desquamationFlakePct}%</strong> · GLCM:{" "}
                  <strong>{confrontation.threeParameters.keratinization.metrics.glcmContrast}</strong>
                </p>
              </div>

              {/* Karta Parametru 2: VAS */}
              <div className="rounded-xl border bg-background p-3.5 space-y-2">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Parametr II · Oś VAS / CEA
                  </span>
                  <span className={`rounded-full border px-2 py-0.5 text-[11px] font-mono font-bold ${gradeBadgeClass(confrontation.threeParameters.vascular.grade)}`}>
                    {confrontation.threeParameters.vascular.grade}
                  </span>
                </div>
                <p className="text-xs font-semibold">Rumień i Naczynia (CIELAB a*)</p>
                <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full bg-rose-500 transition-all"
                    style={{ width: `${Math.min(100, confrontation.threeParameters.vascular.score)}%` }}
                  />
                </div>
                <p className="text-[11px] text-muted-foreground leading-snug">
                  Indeks: <strong>{confrontation.threeParameters.vascular.score}/100</strong> · a* p95:{" "}
                  <strong>{confrontation.threeParameters.vascular.labAP95}</strong> · Skala:{" "}
                  <strong>CEA ≈ {confrontation.threeParameters.vascular.estimatedCea}</strong>
                </p>
              </div>

              {/* Karta Parametru 3: STR */}
              <div className="rounded-xl border bg-background p-3.5 space-y-2">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Parametr III · Oś STR / Macierz
                  </span>
                  <span className={`rounded-full border px-2 py-0.5 text-[11px] font-mono font-bold ${gradeBadgeClass(confrontation.threeParameters.structure.grade)}`}>
                    {confrontation.threeParameters.structure.grade}
                  </span>
                </div>
                <p className="text-xs font-semibold">Sebum/Pory · Dyschromia b* · Blizny</p>
                <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full bg-amber-500 transition-all"
                    style={{ width: `${Math.min(100, confrontation.threeParameters.structure.score)}%` }}
                  />
                </div>
                <p className="text-[11px] text-muted-foreground leading-snug">
                  SER/pory: <strong>{confrontation.threeParameters.structure.sebumPoreScore}</strong> · Dyschromia:{" "}
                  <strong>{confrontation.threeParameters.structure.dyschromiaScore}</strong> (ITA°{" "}
                  {confrontation.threeParameters.structure.itaAngleDeg}°) · Relief:{" "}
                  <strong>{confrontation.threeParameters.structure.scarWrinkleReliefScore}</strong>
                </p>
              </div>
            </div>
          </div>

          {/* Wyznaczony Kod Skóry MySkinCode + Przypisane Procedury Medyczne */}
          <div className="rounded-xl border-2 border-primary/50 bg-primary/5 p-4 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
                  Wynik konfrontacji optycznej MSC-MATRIX
                </span>
                <div className="mt-1 flex flex-wrap items-center gap-2.5">
                  <code className="rounded-lg border border-primary/40 bg-background px-3 py-1 font-mono text-xl sm:text-2xl font-bold text-primary">
                    {confrontation.code}
                  </code>
                  <span className="text-xs sm:text-sm font-medium text-foreground">
                    {confrontation.primary.plLabel} ({confrontation.primary.gradeLabel})
                    {confrontation.secondary
                      ? ` · modyfikator: ${confrontation.secondary.plLabel} (${confrontation.secondary.grade})`
                      : ""}
                  </span>
                </div>
              </div>
              <span className="rounded-full border border-border bg-background px-2.5 py-1 text-[11px] font-medium">
                Pewność pomiaru: {Math.round(confrontation.confidence * 100)}%
              </span>
            </div>

            <ul className="space-y-1 text-xs text-muted-foreground list-disc pl-5">
              {confrontation.confrontationFindings.map((item, idx) => (
                <li key={idx} className="leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>

            {confrontation.fillerExclusionApplied && (
              <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-3 text-xs text-destructive flex items-start gap-2">
                <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
                <span>
                  <strong>Filtr bezpieczeństwa HA / Botoks aktywny:</strong> wykluczono procedury pikosekundowe
                  (PicoKing EL950) i zastąpiono je bezpiecznymi technologiami warstwowymi (Laser tulowy 1927 nm / Secret 2.0 RF / HIFU).
                </span>
              </div>
            )}

            <div className="space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-foreground">
                Przypisane procedury medyczne dla kodu {confrontation.code}:
              </p>
              <div className="grid gap-2.5">
                {confrontation.assignedProcedures.map((proc) => (
                  <div
                    key={`${proc.stepOrder}-${proc.procedureName}`}
                    className="rounded-xl border border-border bg-background p-3.5 text-xs space-y-1.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-primary">{proc.phaseTitle}</span>
                      {proc.clinicLink && (
                        <Link
                          to={proc.clinicLink}
                          className="text-[11px] font-medium text-primary underline-offset-2 hover:underline"
                        >
                          Karta urządzenia →
                        </Link>
                      )}
                    </div>
                    <p className="text-sm font-medium text-foreground">{proc.procedureName}</p>
                    <p className="text-muted-foreground">
                      <strong className="text-foreground">Parametry bazowe:</strong> {proc.clinicalParameters}
                    </p>
                    <p className="text-muted-foreground">
                      <strong className="text-foreground">Mechanizm biofizyczny:</strong> {proc.biophysicalMechanism}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {confrontation.homeCareBarrierRules.length > 0 && (
              <div className="rounded-lg border border-border/70 bg-background/80 p-3 text-xs space-y-1">
                <p className="font-semibold text-foreground">Zalecenia barierowe BHL i modyfikatory bezpieczeństwa:</p>
                <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                  {confrontation.homeCareBarrierRules.map((rule, idx) => (
                    <li key={idx}>{rule}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </>
      )}
    </section>
  );
}
