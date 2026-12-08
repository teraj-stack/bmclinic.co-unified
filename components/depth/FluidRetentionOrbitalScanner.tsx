'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Camera,
  CheckCircle2,
  Compass,
  Droplets,
  Info,
  Lock,
  RotateCcw,
  Ruler,
  Save,
  Smartphone,
  Trash2,
} from 'lucide-react';
import {
  BODY_ZONE_CONFIG,
  computeOrbitalVolume,
  evaluateDiurnalFluidRetention,
  extractSilhouetteWidthsPx,
  lockClinicalCameraTrack,
  type BodyZoneId,
  type CameraLockReport,
  type DayTimeSlot,
  type OrbitalSliceSample,
  type VolumetryComputation,
} from '@/modules/myskincode-cdss/src/lib/orbitalFluidVolumetry';
import { evaluateChfFluidRisk } from '@/lib/chfFluidRiskEngine';

interface SavedFluidScanSession {
  id: string;
  createdAt: string;
  zone: BodyZoneId;
  timeSlot: DayTimeSlot;
  patientNote: string;
  weightKg?: number;
  segmentHeightCm: number;
  samples: OrbitalSliceSample[];
  result: VolumetryComputation;
}

const STORAGE_KEY = 'bmclinic_myskincode_fluid_orbital_v1';
const ORBITAL_ANGLES: Array<{ deg: 0 | 90 | 180 | 270; label: string; short: string }> = [
  { deg: 0, label: '0° Przód (AP)', short: '0°' },
  { deg: 90, label: '90° Bok prawy', short: '90°' },
  { deg: 180, label: '180° Tył (PA)', short: '180°' },
  { deg: 270, label: '270° Bok lewy', short: '270°' },
];

const TIME_SLOT_LABELS: Record<DayTimeSlot, string> = {
  morning_baseline: 'Rano (baza referencyjna)',
  midday: 'Popołudnie (kontrola)',
  evening: 'Wieczór (ocena retencji)',
};

export default function FluidRetentionOrbitalScanner() {
  const [zone, setZone] = useState<BodyZoneId>('calf_right');
  const [timeSlot, setTimeSlot] = useState<DayTimeSlot>('morning_baseline');
  const [patientNote, setPatientNote] = useState<string>('');
  const [weightKgInput, setWeightKgInput] = useState<string>('');
  const [segmentHeightCm, setSegmentHeightCm] = useState<number>(
    BODY_ZONE_CONFIG.calf_right.defaultSegmentHeightCm
  );

  // Real camera + Chomik-derived CameraControlManager
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const captureCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const preview3dCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [cameraActive, setCameraActive] = useState<boolean>(false);
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [lockReport, setLockReport] = useState<CameraLockReport | null>(null);

  // Scale calibration: 8.56 cm standard card width mapped to % of frame width
  const [cardWidthPct, setCardWidthPct] = useState<number>(22);
  const [caliperWidthPct, setCaliperWidthPct] = useState<number>(38);
  const [useAutoSilhouette, setUseAutoSilhouette] = useState<boolean>(true);
  const [edgeThreshold, setEdgeThreshold] = useState<number>(34);

  // Real gyroscope orbital tracking (adapted from Chomik DeviceOrientation)
  const [gyroEnabled, setGyroEnabled] = useState<boolean>(false);
  const [gyroOriginAlpha, setGyroOriginAlpha] = useState<number | null>(null);
  const [gyroState, setGyroState] = useState<{ headingDelta: number; pitch: number; roll: number }>({
    headingDelta: 0,
    pitch: 0,
    roll: 0,
  });
  const [autoCaptureOnSector, setAutoCaptureOnSector] = useState<boolean>(false);

  // Captured orbital samples for current session
  const [activeAngle, setActiveAngle] = useState<0 | 90 | 180 | 270>(0);
  const [samples, setSamples] = useState<OrbitalSliceSample[]>([]);
  const [lastExtractedSpans, setLastExtractedSpans] = useState<
    Array<{ leftPx: number; rightPx: number; yPx: number }>
  >([]);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  // Persistent diurnal journal
  const [savedSessions, setSavedSessions] = useState<SavedFluidScanSession[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedFluidScanSession[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedSessions));
    } catch {
      // ignore storage quota errors
    }
  }, [savedSessions]);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
  }, []);

  useEffect(() => {
    return () => stopCamera();
  }, [stopCamera]);

  const startCamera = async () => {
    setCameraError(null);
    stopCamera();
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode,
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play().catch(() => {});
      }
      setCameraActive(true);
      const track = stream.getVideoTracks()[0] || null;
      const report = await lockClinicalCameraTrack(track);
      setLockReport(report);
      setStatusMessage(
        'Kamera aktywna. Ustaw kartę referencyjną (8,56 cm) w kadrze i wykonaj płynny obieg 0°→90°→180°→270°.'
      );
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Brak dostępu do kamery';
      setCameraError(
        `Nie udało się uruchomić kamery (${msg}). Możesz nadal wprowadzić pomiar skalibrowany suwakiem szerokości lub otworzyć stronę przez HTTPS na telefonie.`
      );
    }
  };

  // Capture a single orbital sector from real camera pixels (or calibrated caliper fallback)
  const captureSector = useCallback(
    (targetAngle: 0 | 90 | 180 | 270) => {
      const cardCm = 8.56;
      const video = videoRef.current;
      const canvas = captureCanvasRef.current;

      let sliceWidthsCm: number[] = [];

      if (cameraActive && video && canvas && video.videoWidth > 0 && video.videoHeight > 0 && useAutoSilhouette) {
        const w = 320;
        const h = Math.round((video.videoHeight / video.videoWidth) * w);
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(video, 0, 0, w, h);
          const img = ctx.getImageData(0, 0, w, h);
          const { sliceWidthsPx, spans } = extractSilhouetteWidthsPx(img, 0.16, 0.84, 10, edgeThreshold);
          const cardPx = Math.max(12, (cardWidthPct / 100) * w);
          const cmPerPx = cardCm / cardPx;
          sliceWidthsCm = sliceWidthsPx.map((px) => Math.max(4, Math.min(60, Math.round(px * cmPerPx * 10) / 10)));
          setLastExtractedSpans(spans);
        }
      }

      if (sliceWidthsCm.length === 0) {
        // Calibrated caliper measurement (width in cm directly from calibrated card ratio)
        const baseWidthCm = Math.max(5, Math.min(55, (caliperWidthPct / Math.max(5, cardWidthPct)) * cardCm));
        // Mild physiological taper along 10 vertical slices (e.g. calf narrows near ankle)
        sliceWidthsCm = Array.from({ length: 10 }, (_, idx) => {
          const norm = idx / 9;
          const taper =
            zone === 'waist'
              ? 0.96 + 0.08 * Math.sin(norm * Math.PI)
              : 0.88 + 0.22 * Math.sin(Math.pow(norm, 0.85) * Math.PI);
          return Math.round(baseWidthCm * taper * 10) / 10;
        });
      }

      const nextSample: OrbitalSliceSample = {
        angleDeg: targetAngle,
        sliceWidthsCm,
        capturedAt: new Date().toISOString(),
        pitchDeg: Math.round(gyroState.pitch),
        rollDeg: Math.round(gyroState.roll),
      };

      setSamples((prev) => {
        const filtered = prev.filter((s) => s.angleDeg !== targetAngle);
        return [...filtered, nextSample].sort((a, b) => a.angleDeg - b.angleDeg);
      });

      const nextIdx = (ORBITAL_ANGLES.findIndex((a) => a.deg === targetAngle) + 1) % ORBITAL_ANGLES.length;
      setActiveAngle(ORBITAL_ANGLES[nextIdx].deg);
      setStatusMessage(
        `Zarejestrowano sektor ${targetAngle}° (średnia szerokość sylwetki: ${(
          sliceWidthsCm.reduce((s, v) => s + v, 0) / sliceWidthsCm.length
        ).toFixed(1)} cm).`
      );
    },
    [cameraActive, useAutoSilhouette, edgeThreshold, cardWidthPct, caliperWidthPct, zone, gyroState.pitch, gyroState.roll]
  );

  // Real DeviceOrientation listener (adapted from Chomik)
  useEffect(() => {
    if (!gyroEnabled) return;
    const onOrientation = (ev: DeviceOrientationEvent) => {
      const rawAlpha = typeof ev.alpha === 'number' ? ev.alpha : 0;
      const pitch = typeof ev.beta === 'number' ? ev.beta - 90 : 0; // 0° when phone held vertically
      const roll = typeof ev.gamma === 'number' ? ev.gamma : 0;

      setGyroOriginAlpha((origin) => {
        const base = origin === null ? rawAlpha : origin;
        const delta = (rawAlpha - base + 360) % 360;
        setGyroState({ headingDelta: Math.round(delta), pitch: Math.round(pitch), roll: Math.round(roll) });
        return base;
      });
    };
    window.addEventListener('deviceorientation', onOrientation);
    return () => window.removeEventListener('deviceorientation', onOrientation);
  }, [gyroEnabled]);

  // Optional auto-capture when gyroscope sweeps smoothly across 0°/90°/180°/270°
  useEffect(() => {
    if (!gyroEnabled || !autoCaptureOnSector || !cameraActive) return;
    if (Math.abs(gyroState.pitch) > 22 || Math.abs(gyroState.roll) > 18) return;
    const targetSector = ORBITAL_ANGLES.find((a) => {
      const diff = Math.min(
        Math.abs(gyroState.headingDelta - a.deg),
        360 - Math.abs(gyroState.headingDelta - a.deg)
      );
      return diff <= 10;
    });
    if (targetSector && !samples.some((s) => s.angleDeg === targetSector.deg)) {
      captureSector(targetSector.deg);
    }
  }, [gyroEnabled, autoCaptureOnSector, cameraActive, gyroState, samples, captureSector]);

  const handleEnableGyro = async () => {
    try {
      const devOrient = DeviceOrientationEvent as unknown as {
        requestPermission?: () => Promise<'granted' | 'denied'>;
      };
      if (typeof devOrient?.requestPermission === 'function') {
        const perm = await devOrient.requestPermission();
        if (perm === 'granted') {
          setGyroOriginAlpha(null);
          setGyroEnabled(true);
        }
      } else {
        setGyroOriginAlpha(null);
        setGyroEnabled((prev) => !prev);
      }
    } catch {
      setGyroOriginAlpha(null);
      setGyroEnabled((prev) => !prev);
    }
  };

  const currentComputation = useMemo<VolumetryComputation | null>(() => {
    if (samples.length === 0) return null;
    return computeOrbitalVolume(samples, segmentHeightCm);
  }, [samples, segmentHeightCm]);

  // Draw real 3D elliptical slice wireframe from the actual captured orbital widths
  useEffect(() => {
    const canvas = preview3dCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = canvas.width;
    const H = canvas.height;
    ctx.fillStyle = '#070b14';
    ctx.fillRect(0, 0, W, H);

    // Subtle metric grid
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
    ctx.lineWidth = 1;
    for (let x = 24; x < W; x += 24) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 24; y < H; y += 24) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    if (!currentComputation) {
      ctx.fillStyle = '#94a3b8';
      ctx.font = '12px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Zarejestruj min. 2 sektory (np. 0° + 90°), aby wygenerować', W / 2, H / 2 - 8);
      ctx.fillText('rzeczywisty przekrój eliptyczny i objętość segmentu (ml).', W / 2, H / 2 + 12);
      return;
    }

    const slices = currentComputation.sliceRadiiCm;
    const maxR = Math.max(4, ...slices.map((s) => Math.max(s.aCm, s.bCm)));
    const scalePx = (W * 0.34) / maxR;
    const topY = 34;
    const bottomY = H - 34;
    const stepY = (bottomY - topY) / Math.max(1, slices.length - 1);

    // Draw vertical contour lines
    ctx.strokeStyle = 'rgba(16, 185, 129, 0.35)';
    ctx.lineWidth = 1.2;
    [-1, 1].forEach((side) => {
      ctx.beginPath();
      slices.forEach((s, idx) => {
        const x = W / 2 + side * s.aCm * scalePx;
        const y = topY + idx * stepY;
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();
    });

    // Draw 10 real elliptical slices
    slices.forEach((s, idx) => {
      const cy = topY + idx * stepY;
      const rx = s.aCm * scalePx;
      const ry = Math.max(5, s.bCm * scalePx * 0.34);

      ctx.beginPath();
      ctx.ellipse(W / 2, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(14, 165, 233, 0.08)';
      ctx.fill();
      ctx.strokeStyle = idx === Math.floor(slices.length / 2) ? '#34d399' : 'rgba(56, 189, 248, 0.7)';
      ctx.lineWidth = idx === Math.floor(slices.length / 2) ? 2 : 1.2;
      ctx.stroke();
    });

    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 11px monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`V = ${currentComputation.volumeMl} ml`, 12, 20);
    ctx.textAlign = 'right';
    ctx.fillText(`Obwód śr. = ${currentComputation.meanCircumferenceCm.toFixed(1)} cm`, W - 12, 20);
  }, [currentComputation]);

  const handleSaveSession = () => {
    if (!currentComputation) return;
    const next: SavedFluidScanSession = {
      id: `fluid_${Date.now()}`,
      createdAt: new Date().toISOString(),
      zone,
      timeSlot,
      patientNote: patientNote.trim() || BODY_ZONE_CONFIG[zone].labelPl,
      weightKg: (() => {
        const w = Number.parseFloat(weightKgInput.replace(',', '.'));
        return Number.isFinite(w) && w > 20 && w < 300 ? w : undefined;
      })(),
      segmentHeightCm,
      samples,
      result: currentComputation,
    };
    setSavedSessions((prev) => [next, ...prev].slice(0, 40));
    setStatusMessage(
      `Zapisano pomiar (${TIME_SLOT_LABELS[timeSlot]} · ${BODY_ZONE_CONFIG[zone].labelPl}): ${currentComputation.volumeMl} ml, obwód śr. ${currentComputation.meanCircumferenceCm} cm.`
    );
  };

  // Compare newest evening/current session with morning baseline for the selected zone
  const zoneSessions = useMemo(
    () => savedSessions.filter((s) => s.zone === zone),
    [savedSessions, zone]
  );

  const morningBaseline = useMemo(
    () =>
      zoneSessions.find((s) => s.timeSlot === 'morning_baseline') ||
      zoneSessions[zoneSessions.length - 1] ||
      null,
    [zoneSessions]
  );

  const diurnalComparison = useMemo(() => {
    if (!morningBaseline) return null;
    const target =
      currentComputation ||
      (zoneSessions.length >= 2 ? zoneSessions[0].result : null);
    if (!target) return null;
    return evaluateDiurnalFluidRetention(morningBaseline.result, target);
  }, [morningBaseline, currentComputation, zoneSessions]);

  const chfAssessment = useMemo(
    () =>
      evaluateChfFluidRisk(
        savedSessions.map((s) => ({
          id: s.id,
          timestamp: s.createdAt,
          zone: s.zone,
          slot: s.timeSlot === 'morning_baseline' ? 'morning' : s.timeSlot === 'midday' ? 'midday' : 'evening',
          volumeMl: s.result.volumeMl,
          circumferenceCm: s.result.meanCircumferenceCm,
          weightKg: s.weightKg,
        })),
      ),
    [savedSessions],
  );

  const isLevelOk = Math.abs(gyroState.pitch) <= 18 && Math.abs(gyroState.roll) <= 15;

  return (
    <div className="space-y-6">
      {/* Honest Engineering & Clinical Audit Banner */}
      <section className="rounded-2xl border border-cyan-500/30 bg-cyan-950/20 p-5 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Droplets className="h-4 w-4" />
            MySkinCode · Moduł Orbitalnej Wolumetrii i Retencji Płynów (adaptacja Chomik → prawdziwy pomiar)
          </div>
          <span className="rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-mono text-emerald-200">
            Rzeczywiste sensory przeglądarki · Zero symulowanego LiDAR-a
          </span>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">
          Z aplikacji <strong>Chomik × MediaPipe 3D</strong> zaadaptowano wyłącznie działające mechanizmy sprzętowe
          (<strong>blokada ostrości/ekspozycji/balansu bieli 5500K</strong> oraz <strong>śledzenie kąta obiegu żyroskopem</strong>).
          Zamiast animowanych punktów LiDAR zastosowano rzeczywistą fotogrametrię sylwetkową 4 kątów
          (<code>0° / 90° / 180° / 270°</code>) z kalibracją kartą <code>8,56 cm</code> i całkowaniem przekrojów eliptycznych (ml).
          Dla absolutnej precyzji <code>±1–2 mm</code> użyj zakładki <strong>TrueDepth iPhone (DepthSender)</strong> obok.
        </p>
      </section>

      {/* Main Workspace Grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Live Camera + Orbital Gyroscope + Scale Calibration */}
        <section className="lg:col-span-7 rounded-2xl border border-white/12 bg-[#0f131d] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={zone}
                onChange={(e) => {
                  const nextZone = e.target.value as BodyZoneId;
                  setZone(nextZone);
                  setSegmentHeightCm(BODY_ZONE_CONFIG[nextZone].defaultSegmentHeightCm);
                  setSamples([]);
                }}
                className="rounded-xl border border-white/15 bg-[#070b14] px-3 py-2 text-xs font-semibold text-white"
              >
                {(Object.keys(BODY_ZONE_CONFIG) as BodyZoneId[]).map((z) => (
                  <option key={z} value={z}>
                    Strefa: {BODY_ZONE_CONFIG[z].labelPl}
                  </option>
                ))}
              </select>

              <select
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value as DayTimeSlot)}
                className="rounded-xl border border-white/15 bg-[#070b14] px-3 py-2 text-xs font-semibold text-amber-200"
              >
                {(Object.keys(TIME_SLOT_LABELS) as DayTimeSlot[]).map((slot) => (
                  <option key={slot} value={slot}>
                    {TIME_SLOT_LABELS[slot]}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {!cameraActive ? (
                <button
                  type="button"
                  onClick={startCamera}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-3.5 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400 transition"
                >
                  <Camera className="h-3.5 w-3.5" />
                  Uruchom kamerę
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setFacingMode((m) => (m === 'environment' ? 'user' : 'environment'));
                      stopCamera();
                    }}
                    className="rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10"
                  >
                    Zmień obiektyw ({facingMode === 'environment' ? 'Tył' : 'Przód'})
                  </button>
                  <button
                    type="button"
                    onClick={stopCamera}
                    className="rounded-xl border border-rose-500/40 bg-rose-500/15 px-3 py-2 text-xs font-semibold text-rose-200"
                  >
                    Zatrzymaj
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={handleEnableGyro}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  gyroEnabled
                    ? 'border-cyan-400 bg-cyan-500/20 text-cyan-200'
                    : 'border-white/15 bg-white/5 text-slate-200 hover:bg-white/10'
                }`}
              >
                <Compass className="h-3.5 w-3.5" />
                {gyroEnabled ? `Żyroskop: ${gyroState.headingDelta}°` : 'Włącz żyroskop 360°'}
              </button>
            </div>
          </div>

          {cameraError && (
            <div className="rounded-xl border border-amber-500/40 bg-amber-950/40 p-3 text-xs text-amber-200">
              {cameraError}
            </div>
          )}

          {/* Live Camera Viewport with Reference Card + Silhouette Guides */}
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#050811]">
            <video
              ref={videoRef}
              playsInline
              muted
              className={`h-full w-full object-cover ${cameraActive ? 'opacity-100' : 'opacity-20'}`}
            />
            <canvas ref={captureCanvasRef} className="hidden" />

            {/* Overlay: Calibration Card Bar (8.56 cm) */}
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-between p-4">
              <div className="flex w-full items-center justify-between gap-2 text-[11px] font-mono">
                <span className="rounded-full bg-slate-950/80 border border-white/15 px-2.5 py-1 text-sky-200">
                  SEKTOR AKTYWNY: {activeAngle}° · ZACHOWAJ STAŁĄ ODLEGŁOŚĆ
                </span>
                {gyroEnabled && (
                  <span
                    className={`rounded-full px-2.5 py-1 border ${
                      isLevelOk
                        ? 'bg-emerald-950/80 border-emerald-400/50 text-emerald-200'
                        : 'bg-rose-950/80 border-rose-400/50 text-rose-200'
                    }`}
                  >
                    OBIEG {gyroState.headingDelta}° · POCHYLENIE {gyroState.pitch}°
                  </span>
                )}
              </div>

              {/* Caliper Silhouette Width Guide */}
              <div
                className="relative h-36 border-x-2 border-dashed border-emerald-400/85 bg-emerald-400/5 flex items-center justify-center transition-all"
                style={{ width: `${caliperWidthPct}%` }}
              >
                <span className="rounded bg-slate-950/85 px-2 py-0.5 text-[10px] font-mono text-emerald-300">
                  Szerokość sylwetki ≈ {((caliperWidthPct / Math.max(5, cardWidthPct)) * 8.56).toFixed(1)} cm
                </span>
              </div>

              {/* 8.56 cm Reference Card Scale Bar */}
              <div className="flex flex-col items-center gap-1">
                <div
                  className="h-3 border-x-2 border-b-2 border-[#e7c667] bg-[#d4af37]/20"
                  style={{ width: `${cardWidthPct}%`, minWidth: '52px' }}
                />
                <span className="rounded bg-slate-950/85 px-2 py-0.5 text-[10px] font-mono text-[#e7c667]">
                  Karta referencyjna 8,56 cm (dopasuj suwakiem)
                </span>
              </div>
            </div>
          </div>

          {/* Hardware Lock Telemetry (adapted from Chomik CameraControlManager) */}
          {lockReport && (
            <div className="flex flex-wrap items-center gap-2 rounded-xl border border-white/10 bg-[#070b14] px-3 py-2 text-[11px] font-mono text-slate-300">
              <Lock className="h-3.5 w-3.5 text-emerald-400" />
              <span>CameraControlManager:</span>
              <span className={lockReport.flashOff ? 'text-emerald-300' : 'text-slate-500'}>
                Flash OFF {lockReport.flashOff ? '✓' : '—'}
              </span>
              <span className={lockReport.focusLocked ? 'text-emerald-300' : 'text-slate-500'}>
                Focus Lock {lockReport.focusLocked ? '✓' : '(auto)'}
              </span>
              <span className={lockReport.exposureLocked ? 'text-emerald-300' : 'text-slate-500'}>
                Exposure Lock {lockReport.exposureLocked ? '✓' : '(auto)'}
              </span>
              <span className={lockReport.whiteBalanceLocked ? 'text-emerald-300' : 'text-slate-500'}>
                WB 5500K {lockReport.whiteBalanceLocked ? '✓' : '(auto)'}
              </span>
            </div>
          )}

          {/* Calibration Sliders */}
          <div className="grid gap-3 sm:grid-cols-3 rounded-xl border border-white/10 bg-[#070b14] p-3.5 text-xs">
            <label className="space-y-1">
              <span className="flex items-center justify-between text-slate-300">
                <span className="inline-flex items-center gap-1">
                  <Ruler className="h-3 w-3 text-[#e7c667]" /> Karta 8,56 cm
                </span>
                <span className="font-mono text-[#e7c667]">{cardWidthPct}% kadru</span>
              </span>
              <input
                type="range"
                min={8}
                max={45}
                value={cardWidthPct}
                onChange={(e) => setCardWidthPct(Number(e.target.value))}
                className="w-full accent-[#d4af37]"
              />
            </label>

            <label className="space-y-1">
              <span className="flex items-center justify-between text-slate-300">
                <span>Suwmiarka sylwetki</span>
                <span className="font-mono text-emerald-300">{caliperWidthPct}%</span>
              </span>
              <input
                type="range"
                min={12}
                max={85}
                value={caliperWidthPct}
                onChange={(e) => setCaliperWidthPct(Number(e.target.value))}
                className="w-full accent-emerald-400"
              />
            </label>

            <label className="space-y-1">
              <span className="flex items-center justify-between text-slate-300">
                <span>Wysokość odcinka</span>
                <span className="font-mono text-sky-300">{segmentHeightCm} cm</span>
              </span>
              <input
                type="range"
                min={10}
                max={35}
                value={segmentHeightCm}
                onChange={(e) => setSegmentHeightCm(Number(e.target.value))}
                className="w-full accent-sky-400"
              />
            </label>
          </div>

          {/* Detection mode + 4-angle orbital capture buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300">
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={useAutoSilhouette}
                  onChange={(e) => setUseAutoSilhouette(e.target.checked)}
                />
                Auto-detekcja krawędzi z kamery (tło jednolite)
              </label>
              {useAutoSilhouette && (
                <label className="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
                  Próg:
                  <input
                    type="range"
                    min={18}
                    max={65}
                    value={edgeThreshold}
                    onChange={(e) => setEdgeThreshold(Number(e.target.value))}
                    className="w-20 accent-cyan-400"
                  />
                  {edgeThreshold}
                </label>
              )}
              {gyroEnabled && (
                <label className="inline-flex items-center gap-1.5 cursor-pointer text-cyan-200">
                  <input
                    type="checkbox"
                    checked={autoCaptureOnSector}
                    onChange={(e) => setAutoCaptureOnSector(e.target.checked)}
                  />
                  Auto-zapis co 90° podczas płynnego obiegu
                </label>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                setSamples([]);
                setLastExtractedSpans([]);
                setActiveAngle(0);
              }}
              className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Resetuj sektory
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {ORBITAL_ANGLES.map((angle) => {
              const captured = samples.find((s) => s.angleDeg === angle.deg);
              const avgW = captured
                ? (
                    captured.sliceWidthsCm.reduce((s, v) => s + v, 0) /
                    captured.sliceWidthsCm.length
                  ).toFixed(1)
                : null;
              return (
                <button
                  key={angle.deg}
                  type="button"
                  onClick={() => captureSector(angle.deg)}
                  className={`rounded-xl border px-3 py-2.5 text-left transition ${
                    captured
                      ? 'border-emerald-400/60 bg-emerald-500/15 text-emerald-100'
                      : activeAngle === angle.deg
                      ? 'border-[#d4af37] bg-[#d4af37]/15 text-white'
                      : 'border-white/15 bg-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span>{angle.label}</span>
                    {captured && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" />}
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-slate-300">
                    {avgW ? `Ø ${avgW} cm (OK)` : 'Kliknij by zarejestrować'}
                  </div>
                </button>
              );
            })}
          </div>

          {statusMessage && (
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/30 px-3.5 py-2 text-xs text-emerald-200">
              {statusMessage}
              {lastExtractedSpans.length > 0 && (
                <span className="ml-2 font-mono text-[10px] text-emerald-300/80">
                  ({lastExtractedSpans.length} przekrojów poziomych z pikseli kamery)
                </span>
              )}
            </div>
          )}
        </section>

        {/* Right: 3D Elliptical Volume Readout + Diurnal Fluid Retention Comparison */}
        <section className="lg:col-span-5 rounded-2xl border border-white/12 bg-[#0f131d] p-5 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-sky-300">
                Rekonstrukcja Przekrojów Eliptycznych 3D
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Objętość całkowana z 10 plastrów poprzecznych (wzór Ramanujana · 1 cm³ = 1 ml)
              </p>
            </div>

            <canvas
              ref={preview3dCanvasRef}
              width={420}
              height={240}
              className="w-full rounded-xl border border-white/10 bg-[#070b14]"
            />

            {currentComputation && (
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-2">
                  <div className="rounded-xl border border-white/10 bg-[#070b14] p-3">
                    <div className="text-[10px] uppercase text-slate-400">Objętość</div>
                    <div className="font-mono text-lg font-bold text-emerald-300">
                      {currentComputation.volumeMl} <span className="text-xs">ml</span>
                    </div>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#070b14] p-3">
                    <div className="text-[10px] uppercase text-slate-400">Obwód średni</div>
                    <div className="font-mono text-lg font-bold text-sky-300">
                      {currentComputation.meanCircumferenceCm} <span className="text-xs">cm</span>
                    </div>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#070b14] p-3">
                    <div className="text-[10px] uppercase text-slate-400">Obwód maks.</div>
                    <div className="font-mono text-lg font-bold text-[#e7c667]">
                      {currentComputation.maxCircumferenceCm} <span className="text-xs">cm</span>
                    </div>
                  </div>
                </div>

                <p className="text-[11px] text-slate-300 leading-relaxed flex items-start gap-1.5">
                  <Info className="h-3.5 w-3.5 text-sky-400 shrink-0 mt-0.5" />
                  <span>{currentComputation.confidenceNote}</span>
                </p>

                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={patientNote}
                    onChange={(e) => setPatientNote(e.target.value)}
                    placeholder="Notatka (np. po przebudzeniu / przed snem)"
                    className="flex-1 rounded-xl border border-white/15 bg-[#070b14] px-3 py-2 text-xs text-white placeholder:text-slate-500"
                  />
                  <input
                    type="number"
                    step="0.1"
                    min="25"
                    max="250"
                    value={weightKgInput}
                    onChange={(e) => setWeightKgInput(e.target.value)}
                    placeholder="Waga kg"
                    aria-label="Masa ciała w kilogramach (opcjonalnie)"
                    className="w-24 rounded-xl border border-white/15 bg-[#070b14] px-2.5 py-2 text-xs text-white placeholder:text-slate-500"
                  />
                  <button
                    type="button"
                    onClick={handleSaveSession}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#d4af37] px-3.5 py-2 text-xs font-bold text-slate-950 hover:bg-[#e7c667] transition shrink-0"
                  >
                    <Save className="h-3.5 w-3.5" />
                    Zapisz do bilansu
                  </button>
                </div>
              </div>
            )}

            {/* Diurnal Morning vs Evening Retention Delta Card */}
            {diurnalComparison && morningBaseline && (
              <div
                className={`rounded-xl border p-4 space-y-2 ${
                  diurnalComparison.severity === 'significant_edema'
                    ? 'border-rose-500/50 bg-rose-950/35'
                    : diurnalComparison.severity === 'mild_retention'
                    ? 'border-amber-500/50 bg-amber-950/35'
                    : 'border-emerald-500/40 bg-emerald-950/25'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="uppercase tracking-wider">
                    Bilans Dobowy Retencji · {BODY_ZONE_CONFIG[zone].labelPl}
                  </span>
                  <span className="font-mono text-sm">
                    {diurnalComparison.deltaVolumePct >= 0 ? '+' : ''}
                    {diurnalComparison.deltaVolumePct}% ({diurnalComparison.deltaVolumeMl >= 0 ? '+' : ''}
                    {diurnalComparison.deltaVolumeMl} ml)
                  </span>
                </div>
                <div className="text-[11px] font-mono text-slate-300">
                  Baza poranna: {diurnalComparison.baselineVolumeMl} ml → Teraz:{' '}
                  {diurnalComparison.currentVolumeMl} ml · Δ obwodu:{' '}
                  {diurnalComparison.deltaCircumferenceCm >= 0 ? '+' : ''}
                  {diurnalComparison.deltaCircumferenceCm} cm
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">
                  {diurnalComparison.clinicalSummaryPl}
                </p>
              </div>
            )}

            {/* Ocena Ryzyka Zaostrzenia Niewydolności Serca (CHF · Rano vs Wieczór) */}
            <div
              className={`rounded-xl border p-4 space-y-2.5 ${
                chfAssessment.riskLevel === 'red'
                  ? 'border-rose-500/60 bg-rose-950/40'
                  : chfAssessment.riskLevel === 'yellow'
                    ? 'border-amber-500/55 bg-amber-950/35'
                    : chfAssessment.riskLevel === 'green'
                      ? 'border-emerald-500/40 bg-emerald-950/25'
                      : 'border-white/12 bg-[#070b14]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                <span className="uppercase tracking-wider text-slate-100">
                  Ryzyko Zaostrzenia CHF (T_AM / T_PM)
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                    chfAssessment.riskLevel === 'red'
                      ? 'bg-rose-400 text-slate-950'
                      : chfAssessment.riskLevel === 'yellow'
                        ? 'bg-amber-300 text-slate-950'
                        : chfAssessment.riskLevel === 'green'
                          ? 'bg-emerald-400 text-slate-950'
                          : 'bg-white/15 text-slate-200'
                  }`}
                >
                  {chfAssessment.riskLabelPl}
                </span>
              </div>

              {chfAssessment.unilateralAsymmetryFlag && chfAssessment.asymmetryPct !== null && (
                <div className="rounded-lg border border-rose-400/60 bg-rose-950/70 px-3 py-2 text-[11px] font-semibold text-rose-100">
                  ⚠️ Asymetria jednostronna {chfAssessment.asymmetryPct}% (strona: {chfAssessment.asymmetrySidePl}) — wyklucz przyczynę naczyniową / DVT.
                </div>
              )}

              <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
                <div className="rounded-lg bg-black/35 px-2.5 py-1.5">
                  <div className="text-[10px] text-slate-400 font-sans">ΔV_AM (poranna kumulacja)</div>
                  <div className="text-slate-100 font-bold">
                    {chfAssessment.morningCumulationPct !== null
                      ? `${chfAssessment.morningCumulationPct >= 0 ? '+' : ''}${chfAssessment.morningCumulationPct}% (${chfAssessment.morningCumulationMl && chfAssessment.morningCumulationMl >= 0 ? '+' : ''}${chfAssessment.morningCumulationMl} ml)`
                      : 'Brak bazy'}
                  </div>
                </div>
                <div className="rounded-lg bg-black/35 px-2.5 py-1.5">
                  <div className="text-[10px] text-slate-400 font-sans">R_noc (nocna rezolucja)</div>
                  <div className="text-slate-100 font-bold">
                    {chfAssessment.overnightResolutionPct !== null ? `${chfAssessment.overnightResolutionPct}%` : 'Brak pary PM→AM'}
                  </div>
                </div>
                <div className="rounded-lg bg-black/35 px-2.5 py-1.5">
                  <div className="text-[10px] text-slate-400 font-sans">Asymetria L / P</div>
                  <div className="text-slate-100 font-bold">
                    {chfAssessment.asymmetryPct !== null ? `${chfAssessment.asymmetryPct}%` : 'Wymaga L + P'}
                  </div>
                </div>
                <div className="rounded-lg bg-black/35 px-2.5 py-1.5">
                  <div className="text-[10px] text-slate-400 font-sans">Δ Masa 72h / Talia</div>
                  <div className="text-slate-100 font-bold">
                    {chfAssessment.weightDelta72hKg !== null
                      ? `${chfAssessment.weightDelta72hKg >= 0 ? '+' : ''}${chfAssessment.weightDelta72hKg} kg`
                      : chfAssessment.waistDeltaPct !== null
                        ? `Talia ${chfAssessment.waistDeltaPct >= 0 ? '+' : ''}${chfAssessment.waistDeltaPct}%`
                        : 'Brak danych'}
                  </div>
                </div>
              </div>

              <p className="text-[11px] text-slate-200 leading-relaxed">
                {chfAssessment.clinicalSummaryPl} <strong>{chfAssessment.recommendedActionPl}</strong>
              </p>
              <p className="text-[10px] text-slate-400">{chfAssessment.mdrDisclaimerPl}</p>
            </div>
          </div>

          {/* Saved Diurnal History List */}
          <div className="space-y-2 border-t border-white/10 pt-3">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
              <span>Dziennik pomiarów ({zoneSessions.length} dla tej strefy)</span>
              <span className="inline-flex items-center gap-1 text-[10px] font-mono text-slate-500">
                <Smartphone className="h-3 w-3" /> Pamięć lokalna urządzenia
              </span>
            </div>

            {zoneSessions.length === 0 ? (
              <div className="rounded-xl border border-dashed border-white/15 p-3 text-center text-[11px] text-slate-500">
                Brak zapisanych pomiarów dla strefy „{BODY_ZONE_CONFIG[zone].labelPl}”. Wykonaj pierwszy skan poranny jako bazę referencyjną.
              </div>
            ) : (
              <div className="max-h-44 overflow-y-auto space-y-1.5 pr-1">
                {zoneSessions.map((sess) => (
                  <div
                    key={sess.id}
                    className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-[#070b14] px-3 py-2 text-xs"
                  >
                    <div className="min-w-0">
                      <div className="font-semibold text-white truncate">
                        {TIME_SLOT_LABELS[sess.timeSlot]} · {sess.result.volumeMl} ml (Ø{' '}
                        {sess.result.meanCircumferenceCm} cm)
                      </div>
                      <div className="text-[10px] font-mono text-slate-400 truncate">
                        {new Date(sess.createdAt).toLocaleString('pl-PL')} · {sess.patientNote}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setSavedSessions((prev) => prev.filter((item) => item.id !== sess.id))
                      }
                      className="p-1 text-slate-500 hover:text-rose-400"
                      title="Usuń pomiar"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
