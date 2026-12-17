'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Activity,
  AlertTriangle,
  Camera,
  CheckCircle2,
  Compass,
  Droplets,
  Layers,
  QrCode,
  Radio,
  RefreshCw,
  ScanLine,
  Smartphone,
  Sparkles,
  Trash2,
} from 'lucide-react';
import Wound3DViewport, { type Render3DMode } from '@/components/healing/Wound3DViewport';
import {
  CURVATURE_PRESETS,
  buildWoundModelFromCameraFrame,
  buildWoundModelFromDepthCloud,
  evaluateHealingChannel,
  type AnatomicalCurvaturePreset,
  type DailyWoundScanRecord,
  type Wound3DModelResult,
} from '@/lib/woundVolumetry3D';
import { evaluateChfFluidRisk, type ChfScanSample } from '@/lib/chfFluidRiskEngine';

export interface EmbeddedScanTransferPayload {
  photoDataUrl: string;
  model: Wound3DModelResult;
  channelStatus: string;
  channelHeadline: string;
  summaryText: string;
  suggestUrgent: boolean;
}

interface Props {
  dayNumber: number;
  compactMobile?: boolean;
  onAttachScanToReport: (payload: EmbeddedScanTransferPayload) => void;
}

type EmbeddedTab = 'wound3d' | 'fluid';

interface ImuTelemetry {
  supported: boolean;
  permissionState: 'idle' | 'granted' | 'denied' | 'unsupported';
  alpha: number;
  beta: number;
  gamma: number;
  rotRateDegPerSec: number;
  accelMag: number;
  lastUpdatedAt: number;
}

interface LiveCameraGate {
  distanceState: 'ok' | 'too_close' | 'too_far';
  distanceCmEst: number;
  fillPct: number;
  lightingOk: boolean;
  sharpnessOk: boolean;
  opticalMotionScore: number;
  motionSmoothness: 'static' | 'smooth' | 'too_fast';
  hint: string;
}

interface DepthSenderStatusSummary {
  listening: boolean;
  port: number;
  macIPs: string[];
  hasLiveFrame: boolean;
  latestSessionId: string | null;
}

interface FluidEntry {
  id: string;
  dateIso: string;
  slot: 'morning' | 'evening';
  zone: 'calf_left' | 'calf_right' | 'waist';
  circumferenceCm: number;
  estimatedVolumeCm3: number;
  weightKg?: number;
}

const DAILY_WOUND_KEY = 'bmclinic_wound3d_daily_v1';
const FLUID_KEY = 'bmclinic_embedded_fluid_v1';

const SECTOR_LABELS = ['0°', '45°', '90°', '135°', '180°', '225°', '270°', '315°'];

export default function EmbeddedWound3DScanner({
  dayNumber,
  compactMobile = false,
  onAttachScanToReport,
}: Props) {
  const [activeTab, setActiveTab] = useState<EmbeddedTab>('wound3d');

  // QR kod dla iPhone (domyślnie schowany na małych ekranach, aby nie zabierać miejsca kamerze + 3D)
  const [qrOpen, setQrOpen] = useState(false);
  const [fullscreenMobile, setFullscreenMobile] = useState(false);
  const [qrLoading, setQrLoading] = useState(false);
  const [qrData, setQrData] = useState<{ mobileUrl: string; svg: string; tunnelHealthy?: boolean } | null>(null);

  // Parametry skanu 3D
  const [curvaturePreset, setCurvaturePreset] = useState<AnatomicalCurvaturePreset>('calf');
  const [patchWidthMm, setPatchWidthMm] = useState(70);
  const [renderMode, setRenderMode] = useState<Render3DMode>('both');
  const [showZeroSurface, setShowZeroSurface] = useState(true);

  // Kamera, IMU iPhone i trajektoria elipsoidalna (8 sektorów)
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const workCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const prevLumaGridRef = useRef<Float32Array | null>(null);
  const anchorOrientationRef = useRef<{ beta: number; gamma: number } | null>(null);
  const sweepFramesRef = useRef<Array<{ rgba: Uint8ClampedArray; w: number; h: number; dataUrl: string }>>([]);
  const live3DTickRef = useRef(0);

  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [sweepActive, setSweepActive] = useState(false);
  const [sectorsDone, setSectorsDone] = useState<boolean[]>([false, false, false, false, false, false, false, false]);
  const [parallaxAccumulator, setParallaxAccumulator] = useState(0);

  const [imu, setImu] = useState<ImuTelemetry>({
    supported: false,
    permissionState: 'idle',
    alpha: 0,
    beta: 0,
    gamma: 0,
    rotRateDegPerSec: 0,
    accelMag: 0,
    lastUpdatedAt: 0,
  });

  const [liveGate, setLiveGate] = useState<LiveCameraGate>({
    distanceState: 'ok',
    distanceCmEst: 18,
    fillPct: 46,
    lightingOk: true,
    sharpnessOk: true,
    opticalMotionScore: 0,
    motionSmoothness: 'static',
    hint: 'Uruchom kamerę i wykonaj płynny ruch elipsoidalny wokół rany (8 sektorów).',
  });

  // Status mostka iOS DepthSender (surowy LiDAR / TrueDepth TCP)
  const [depthStatus, setDepthStatus] = useState<DepthSenderStatusSummary | null>(null);
  const [depthLoading, setDepthLoading] = useState(false);
  const [depthError, setDepthError] = useState<string | null>(null);

  // Wyliczony model 3D (zatwierdzony + podgląd na żywo z kamery) i historia dzienna (kanał wzrostowy)
  const [currentModel, setCurrentModel] = useState<Wound3DModelResult | null>(null);
  const [livePreviewModel, setLivePreviewModel] = useState<Wound3DModelResult | null>(null);
  const [capturedPhotoUrl, setCapturedPhotoUrl] = useState<string>('');
  const [dailyHistory, setDailyHistory] = useState<DailyWoundScanRecord[]>([]);
  const [attachedNotice, setAttachedNotice] = useState(false);

  // Zakładka 2: Retencja płynów i obrzęki kończyn (DVT / po EVLT)
  const [fluidZone, setFluidZone] = useState<'calf_left' | 'calf_right' | 'waist'>('calf_right');
  const [fluidSlot, setFluidSlot] = useState<'morning' | 'evening'>('morning');
  const [fluidCircCm, setFluidCircCm] = useState('36.5');
  const [fluidWeightKg, setFluidWeightKg] = useState('');
  const [fluidEntries, setFluidEntries] = useState<FluidEntry[]>([]);

  // Wczytaj QR kod i historię z localStorage przy starcie
  useEffect(() => {
    let active = true;
    setQrLoading(true);
    fetch('/api/mobile-qr?path=/prowadzenie-gojenia/rany-i-oparzenia', { cache: 'no-store' })
      .then((r) => r.json())
      .then((d) => {
        if (active && d?.ok && d?.svg) {
          setQrData({
            mobileUrl: d.mobileUrl || d.url,
            svg: d.svg,
            tunnelHealthy: Boolean(d.tunnelHealthy || d.isPublicHost),
          });
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setQrLoading(false);
      });

    fetch('/api/depth-sender/status', { cache: 'no-store' })
      .then((r) => r.json())
      .then((d) => {
        if (active && d && typeof d.listening === 'boolean') {
          setDepthStatus({
            listening: d.listening,
            port: d.port ?? 9876,
            macIPs: Array.isArray(d.macIPs) ? d.macIPs : [],
            hasLiveFrame: Boolean(d.hasLiveFrame),
            latestSessionId: d.latestFrameMeta?.sessionId ?? d.savedSessions?.[0]?.id ?? null,
          });
        }
      })
      .catch(() => {});

    try {
      const savedW = localStorage.getItem(DAILY_WOUND_KEY);
      if (savedW) setDailyHistory(JSON.parse(savedW));
      const savedF = localStorage.getItem(FLUID_KEY);
      if (savedF) setFluidEntries(JSON.parse(savedF));
    } catch {}

    return () => {
      active = false;
    };
  }, []);

  // Czyszczenie strumienia kamery przy odmontowaniu
  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  // Obsługa czujników IMU iPhone (DeviceOrientation + DeviceMotion)
  useEffect(() => {
    if (typeof window === 'undefined' || imu.permissionState !== 'granted') return;

    const onOrient = (ev: DeviceOrientationEvent) => {
      const alpha = Number((ev.alpha ?? 0).toFixed(1));
      const beta = Number((ev.beta ?? 0).toFixed(1));
      const gamma = Number((ev.gamma ?? 0).toFixed(1));
      setImu((prev) => ({
        ...prev,
        supported: true,
        alpha,
        beta,
        gamma,
        lastUpdatedAt: Date.now(),
      }));
    };

    const onMotion = (ev: DeviceMotionEvent) => {
      const rr = ev.rotationRate;
      const rotRate = rr
        ? Math.hypot(rr.alpha ?? 0, rr.beta ?? 0, rr.gamma ?? 0)
        : 0;
      const acc = ev.acceleration;
      const accelMag = acc
        ? Math.hypot(acc.x ?? 0, acc.y ?? 0, acc.z ?? 0)
        : 0;
      setImu((prev) => ({
        ...prev,
        supported: true,
        rotRateDegPerSec: Number(rotRate.toFixed(1)),
        accelMag: Number(accelMag.toFixed(2)),
        lastUpdatedAt: Date.now(),
      }));
    };

    window.addEventListener('deviceorientation', onOrient);
    window.addEventListener('devicemotion', onMotion);
    return () => {
      window.removeEventListener('deviceorientation', onOrient);
      window.removeEventListener('devicemotion', onMotion);
    };
  }, [imu.permissionState]);

  const stopCamera = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
    setCameraActive(false);
    setSweepActive(false);
    setFullscreenMobile(false);
  }, []);

  const activateIphoneCameraAndSensors = async () => {
    setCameraError(null);
    // 1. iOS 13+ wymaga jawnego requestPermission() w kliknięciu użytkownika dla żyroskopu i akcelerometru
    if (typeof window !== 'undefined') {
      const OrientCtor = window.DeviceOrientationEvent as unknown as {
        requestPermission?: () => Promise<'granted' | 'denied'>;
      };
      const MotionCtor = window.DeviceMotionEvent as unknown as {
        requestPermission?: () => Promise<'granted' | 'denied'>;
      };
      try {
        let state: 'granted' | 'denied' | 'unsupported' = 'granted';
        if (typeof OrientCtor?.requestPermission === 'function') {
          const r1 = await OrientCtor.requestPermission();
          state = r1 === 'granted' ? 'granted' : 'denied';
        }
        if (typeof MotionCtor?.requestPermission === 'function') {
          const r2 = await MotionCtor.requestPermission();
          if (r2 !== 'granted') state = 'denied';
        }
        if (!('DeviceOrientationEvent' in window)) state = 'unsupported';
        setImu((prev) => ({ ...prev, permissionState: state }));
      } catch {
        setImu((prev) => ({ ...prev, permissionState: 'denied' }));
      }
    }

    // 2. Tylna kamera iPhone w wysokiej rozdzielczości (1080p)
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: 'environment' },
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      prevLumaGridRef.current = null;
      anchorOrientationRef.current = null;
      sweepFramesRef.current = [];
      setSectorsDone([false, false, false, false, false, false, false, false]);
      setParallaxAccumulator(0);
      setCameraActive(true);
      if (typeof window !== 'undefined' && window.innerWidth < 768) {
        setFullscreenMobile(true);
      }
    } catch (err) {
      setCameraError(
        err instanceof Error
          ? `Brak dostępu do kamery (${err.message}). Na iPhonie zeskanuj kod QR powyżej, aby otworzyć stronę po HTTPS.`
          : 'Nie udało się uruchomić kamery.'
      );
    }
  };

  // Analiza w czasie rzeczywistym: odległość, ostrość, oświetlenie, przepływ optyczny i trajektoria elipsoidalna (8 sektorów)
  useEffect(() => {
    if (!cameraActive) return;
    const timer = window.setInterval(() => {
      const video = videoRef.current;
      if (!video || video.videoWidth < 80 || video.videoHeight < 80) return;

      if (!workCanvasRef.current) {
        workCanvasRef.current = document.createElement('canvas');
      }
      const c = workCanvasRef.current;
      const w = 160;
      const h = Math.round((video.videoHeight / video.videoWidth) * w);
      c.width = w;
      c.height = h;
      const ctx = c.getContext('2d', { willReadFrequently: true });
      if (!ctx) return;
      ctx.drawImage(video, 0, 0, w, h);
      const img = ctx.getImageData(0, 0, w, h);
      const d = img.data;

      // 1. Oświetlenie, ostrość, wypełnienie obiektu (odległość) + siatka luminancji 16×16 do przepływu optycznego
      let sumLuma = 0;
      let sharpSum = 0;
      let fgHits = 0;
      let cnt = 0;
      const curGrid = new Float32Array(256);

      const x0 = Math.floor(w * 0.2);
      const x1 = Math.floor(w * 0.8);
      const y0 = Math.floor(h * 0.2);
      const y1 = Math.floor(h * 0.8);

      for (let y = y0; y < y1; y += 2) {
        for (let x = x0; x < x1; x += 2) {
          const i = (y * w + x) * 4;
          const r = d[i], g = d[i + 1], b = d[i + 2];
          const luma = 0.299 * r + 0.587 * g + 0.114 * b;
          sumLuma += luma;
          cnt++;
          // Detekcja centralnej kontrastowej strefy (rana / obiekt w celowniku)
          if (r > 70 && (r - b > 14 || luma < 140)) fgHits++;
          if (x + 2 < x1) {
            const ni = (y * w + (x + 2)) * 4;
            const nl = 0.299 * d[ni] + 0.587 * d[ni + 1] + 0.114 * d[ni + 2];
            sharpSum += Math.abs(luma - nl);
          }
        }
      }

      for (let gy = 0; gy < 16; gy++) {
        for (let gx = 0; gx < 16; gx++) {
          const px = Math.floor((gx / 16) * w);
          const py = Math.floor((gy / 16) * h);
          const i = (py * w + px) * 4;
          curGrid[gy * 16 + gx] = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
        }
      }

      let opticalDiff = 0;
      if (prevLumaGridRef.current) {
        for (let k = 0; k < 256; k++) {
          opticalDiff += Math.abs(curGrid[k] - prevLumaGridRef.current[k]);
        }
        opticalDiff /= 256;
      }
      prevLumaGridRef.current = curGrid;

      const avgLuma = sumLuma / Math.max(1, cnt);
      const avgSharp = sharpSum / Math.max(1, cnt);
      const fillPct = Math.round((fgHits / Math.max(1, cnt)) * 100);
      const lightingOk = avgLuma >= 55 && avgLuma <= 235;
      const sharpnessOk = avgSharp >= 4.2;

      // Estymacja odległości z wypełnienia kadru (optymalnie 15–22 cm = 24%–76% kadru)
      let distanceState: 'ok' | 'too_close' | 'too_far' = 'ok';
      let distanceCmEst = 18;
      if (fillPct > 84) {
        distanceState = 'too_close';
        distanceCmEst = 10;
      } else if (fillPct < 14) {
        distanceState = 'too_far';
        distanceCmEst = 31;
      } else {
        distanceCmEst = Math.round(28 - (fillPct / 100) * 18);
      }

      // Ocena płynności ruchu (IMU + przepływ optyczny)
      const hasLiveImu = imu.supported && Date.now() - imu.lastUpdatedAt < 1800;
      const rot = imu.rotRateDegPerSec;
      let motionSmoothness: 'static' | 'smooth' | 'too_fast' = 'static';
      if (hasLiveImu) {
        if (rot > 110 || opticalDiff > 26) motionSmoothness = 'too_fast';
        else if (rot >= 3.5 || opticalDiff >= 2.2) motionSmoothness = 'smooth';
      } else {
        if (opticalDiff > 26) motionSmoothness = 'too_fast';
        else if (opticalDiff >= 2.0) motionSmoothness = 'smooth';
      }

      let hint = 'Poruszaj telefonem płynnym ruchem elipsoidalnym wokół rany (ok. 15–22 cm).';
      if (!lightingOk) hint = avgLuma < 55 ? 'Za ciemno — doświetl ranę światłem dziennym lub lampą.' : 'Zbyt mocny odblask — lekko zmień kąt.';
      else if (distanceState === 'too_close') hint = 'Za blisko (< 13 cm) — lekko odsuń iPhone od rany.';
      else if (distanceState === 'too_far') hint = 'Za daleko (> 26 cm) — przysuń telefon bliżej rany (ok. 18 cm).';
      else if (!sharpnessOk) hint = 'Obraz lekko nieostry — ustabilizuj rękę i zwolnij ruch.';
      else if (motionSmoothness === 'too_fast') hint = 'Ruch za szybki — zwolnij, prowadząc telefon płynną elipsą.';
      else if (sweepActive && motionSmoothness === 'static')
        hint = 'Kamera stoi w miejscu! Przesuwaj iPhone po elipsie wokół rany, by zebrać 8 kątów.';
      else if (sweepActive && motionSmoothness === 'smooth')
        hint = 'Świetny płynny ruch elipsoidalny — zbieranie punktów z kolejnych sektorów…';

      setLiveGate({
        distanceState,
        distanceCmEst,
        fillPct,
        lightingOk,
        sharpnessOk,
        opticalMotionScore: Number(opticalDiff.toFixed(1)),
        motionSmoothness,
        hint,
      });

      // Aktualizacja chmury punktów 3D i siatki trójkątnej NA ŻYWO z kamery (~1 Hz)
      live3DTickRef.current += 1;
      if (live3DTickRef.current % 4 === 1) {
        const liveM = buildWoundModelFromCameraFrame(
          d,
          w,
          h,
          curvaturePreset,
          patchWidthMm,
          Math.max(1, sectorsDone.filter(Boolean).length),
          Math.min(1.2, opticalDiff / 18),
          sweepActive ? 'iphone_safari_imu_ellipsoidal' : 'camera_single_frame'
        );
        setLivePreviewModel(liveM);
      }

      // Aktualizacja 8 sektorów trajektorii elipsoidalnej w trakcie aktywnego skanu
      if (sweepActive && lightingOk && distanceState === 'ok' && motionSmoothness === 'smooth') {
        let sectorIdx = -1;
        if (hasLiveImu) {
          if (!anchorOrientationRef.current) {
            anchorOrientationRef.current = { beta: imu.beta, gamma: imu.gamma };
          }
          const dGamma = imu.gamma - anchorOrientationRef.current.gamma;
          const dBeta = imu.beta - anchorOrientationRef.current.beta;
          const tiltRadius = Math.hypot(dGamma, dBeta);
          if (tiltRadius >= 4.5) {
            const angleDeg = ((Math.atan2(dBeta, dGamma) * 180) / Math.PI + 360) % 360;
            sectorIdx = Math.floor(angleDeg / 45) % 8;
          }
        } else if (opticalDiff >= 2.4) {
          // Na urządzeniu bez żyroskopu (np. Mac) kolejne płynne przesunięcia paralaksy odhaczają kolejne sektory
          const nextIdx = sectorsDone.findIndex((done) => !done);
          if (nextIdx >= 0) sectorIdx = nextIdx;
        }

        if (sectorIdx >= 0 && !sectorsDone[sectorIdx]) {
          // Zapisz realną klatkę w wyższej rozdzielczości dla tego sektora
          const cap = document.createElement('canvas');
          const cw = 360;
          const ch = Math.round((video.videoHeight / video.videoWidth) * cw);
          cap.width = cw;
          cap.height = ch;
          const cctx = cap.getContext('2d');
          if (cctx) {
            cctx.drawImage(video, 0, 0, cw, ch);
            const frameImg = cctx.getImageData(0, 0, cw, ch);
            sweepFramesRef.current.push({
              rgba: frameImg.data,
              w: cw,
              h: ch,
              dataUrl: cap.toDataURL('image/jpeg', 0.8),
            });
          }
          setParallaxAccumulator((p) => p + opticalDiff);
          setSectorsDone((prev) => {
            const next = [...prev];
            next[sectorIdx] = true;
            return next;
          });
        }
      }
    }, 240);

    return () => window.clearInterval(timer);
  }, [cameraActive, sweepActive, imu, sectorsDone, curvaturePreset, patchWidthMm]);

  const completedSectorsCount = sectorsDone.filter(Boolean).length;

  const persistDailyScan = useCallback(
    (model: Wound3DModelResult) => {
      const record: DailyWoundScanRecord = {
        id: `w3d_${Date.now()}`,
        dayNumber,
        dateIso: new Date().toISOString().slice(0, 10),
        volumeMm3: model.volumeMm3,
        volumeMl: model.volumeMl,
        maxDepthMm: model.maxDepthMm,
        openAreaCm2: model.openAreaCm2,
        swellingAboveZeroMm3: model.swellingAboveZeroMm3,
        whi: model.params6.whi,
        cei: model.params6.cei,
        source: model.source,
        capturedAngles: model.capturedAngles,
      };
      setDailyHistory((prev) => {
        const next = [...prev, record].slice(-30);
        try {
          localStorage.setItem(DAILY_WOUND_KEY, JSON.stringify(next));
        } catch {}
        return next;
      });
    },
    [dayNumber]
  );

  const finalizeEllipsoidalScan = useCallback(
    (singleFrameFallback = false) => {
      const video = videoRef.current;
      let targetFrame = sweepFramesRef.current[Math.floor(sweepFramesRef.current.length / 2)];
      if (!targetFrame && video && video.videoWidth > 60) {
        const cap = document.createElement('canvas');
        const cw = 360;
        const ch = Math.round((video.videoHeight / video.videoWidth) * cw);
        cap.width = cw;
        cap.height = ch;
        const cctx = cap.getContext('2d');
        if (cctx) {
          cctx.drawImage(video, 0, 0, cw, ch);
          const fImg = cctx.getImageData(0, 0, cw, ch);
          targetFrame = {
            rgba: fImg.data,
            w: cw,
            h: ch,
            dataUrl: cap.toDataURL('image/jpeg', 0.8),
          };
        }
      }
      if (!targetFrame) return;

      // Uśrednij kanały RGB ze wszystkich klatek elipsoidy (redukcja szumu i odblasków)
      const frames = sweepFramesRef.current;
      const merged = new Uint8ClampedArray(targetFrame.rgba.length);
      if (!singleFrameFallback && frames.length >= 2) {
        for (let i = 0; i < merged.length; i++) {
          let sum = 0;
          let count = 0;
          for (const f of frames) {
            if (i < f.rgba.length) {
              sum += f.rgba[i];
              count++;
            }
          }
          merged[i] = Math.round(sum / Math.max(1, count));
        }
      } else {
        merged.set(targetFrame.rgba);
      }

      const angles = singleFrameFallback ? 1 : Math.max(1, frames.length);
      const parallaxBoost = singleFrameFallback ? 0.15 : Math.min(1.4, parallaxAccumulator / 40);
      const model = buildWoundModelFromCameraFrame(
        merged,
        targetFrame.w,
        targetFrame.h,
        curvaturePreset,
        patchWidthMm,
        angles,
        parallaxBoost,
        singleFrameFallback ? 'camera_single_frame' : 'iphone_safari_imu_ellipsoidal'
      );

      setCurrentModel(model);
      setCapturedPhotoUrl(targetFrame.dataUrl);
      setSweepActive(false);
      setAttachedNotice(false);
      persistDailyScan(model);
    },
    [curvaturePreset, patchWidthMm, parallaxAccumulator, persistDailyScan]
  );

  // Auto-finalizacja po skompletowaniu wszystkich 8 sektorów elipsy
  useEffect(() => {
    if (sweepActive && completedSectorsCount >= 8) {
      finalizeEllipsoidalScan(false);
    }
  }, [sweepActive, completedSectorsCount, finalizeEllipsoidalScan]);

  const handleLoadDepthSenderCloud = async () => {
    setDepthLoading(true);
    setDepthError(null);
    try {
      const stRes = await fetch('/api/depth-sender/status', { cache: 'no-store' });
      const st = await stRes.json();
      const sessionId = st?.latestFrameMeta?.sessionId || st?.savedSessions?.[0]?.id;
      if (!sessionId) {
        setDepthError(
          'Brak odebranej klatki LiDAR / TrueDepth z aplikacji iOS DepthSender. Połącz iPhone z portem TCP 9876 na stronie /diagnostyka-3d.'
        );
        return;
      }
      const pcRes = await fetch(
        `/api/depth-sender/frame?session=${encodeURIComponent(sessionId)}&frame=0&kind=pointcloud&step=4`,
        { cache: 'no-store' }
      );
      if (!pcRes.ok) {
        setDepthError('Nie udało się odczytać chmury punktów z ostatniej sesji DepthSender.');
        return;
      }
      const pc = await pcRes.json();
      const model = buildWoundModelFromDepthCloud(pc.points || [], curvaturePreset, 8);
      if (!model) {
        setDepthError('Za mało prawidłowych punktów głębi w klatce DepthSender.');
        return;
      }
      setCurrentModel(model);
      setCapturedPhotoUrl(`/api/depth-sender/frame?session=${encodeURIComponent(sessionId)}&frame=0&kind=rgb`);
      setAttachedNotice(false);
      persistDailyScan(model);
    } catch {
      setDepthError('Błąd komunikacji z lokalnym mostkiem DepthSender (/api/depth-sender).');
    } finally {
      setDepthLoading(false);
    }
  };

  const channelEval = useMemo(() => evaluateHealingChannel(dailyHistory), [dailyHistory]);

  const handleAttachCurrentToForm = () => {
    if (!currentModel) return;
    const summaryText = [
      `[Skan 3D rany · ${
        currentModel.source === 'iphone_depthsender_lidar'
          ? 'iPhone LiDAR/DepthSender'
          : currentModel.source === 'iphone_safari_imu_ellipsoidal'
            ? `Skan elipsoidalny (${currentModel.capturedAngles} kątów, IMU)`
            : 'Pojedynczy kadr kamerowy'
      }]`,
      `Objętość ubytku poniżej ZERO: ${currentModel.volumeMm3} mm³ (${currentModel.volumeMl} ml)`,
      `Głębokość maks.: ${currentModel.maxDepthMm} mm (śr. ${currentModel.meanDepthMm} mm)`,
      `Powierzchnia otwarta: ${currentModel.openAreaCm2} cm² (${currentModel.openWidthMm}×${currentModel.openLengthMm} mm)`,
      `Obrzęk ponad ZERO: ${currentModel.swellingAboveZeroMm3} mm³`,
      `RYB: martwica ${currentModel.params6.necrosisPct}% / włóknik ${currentModel.params6.fibrinPct}% / ziarnina ${currentModel.params6.granulationPct}% · WHI ${currentModel.params6.whi} · CEI ${currentModel.params6.cei}`,
      `Kanał gojenia: ${channelEval.headline}`,
    ].join(' | ');

    onAttachScanToReport({
      photoDataUrl: capturedPhotoUrl,
      model: currentModel,
      channelStatus: channelEval.status,
      channelHeadline: channelEval.headline,
      summaryText,
      suggestUrgent: channelEval.status === 'edema_infection_alert',
    });
    setAttachedNotice(true);
  };

  // Obliczenia zakładki 2: Retencja płynów i obrzęki kończyn dolnych (DVT / po EVLT)
  const addFluidEntry = () => {
    const circ = Number(fluidCircCm.replace(',', '.'));
    if (!Number.isFinite(circ) || circ < 15 || circ > 160) return;
    const segHeightCm = fluidZone === 'waist' ? 14 : 20;
    const radius = circ / (2 * Math.PI);
    const volCm3 = Math.round(Math.PI * radius * radius * segHeightCm);
    const weight = Number(fluidWeightKg.replace(',', '.'));

    const item: FluidEntry = {
      id: `fl_${Date.now()}`,
      dateIso: new Date().toISOString().slice(0, 10),
      slot: fluidSlot,
      zone: fluidZone,
      circumferenceCm: Number(circ.toFixed(1)),
      estimatedVolumeCm3: volCm3,
      weightKg: Number.isFinite(weight) && weight > 30 ? Number(weight.toFixed(1)) : undefined,
    };
    setFluidEntries((prev) => {
      const next = [item, ...prev].slice(0, 30);
      try {
        localStorage.setItem(FLUID_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const fluidAssessment = useMemo(() => {
    const latestLeft = fluidEntries.find((e) => e.zone === 'calf_left');
    const latestRight = fluidEntries.find((e) => e.zone === 'calf_right');
    const asymmetryCm =
      latestLeft && latestRight
        ? Number(Math.abs(latestLeft.circumferenceCm - latestRight.circumferenceCm).toFixed(1))
        : null;

    const latestMorning = fluidEntries.find((e) => e.zone === fluidZone && e.slot === 'morning');
    const latestEvening = fluidEntries.find((e) => e.zone === fluidZone && e.slot === 'evening');
    const diurnalDeltaPct =
      latestMorning && latestEvening && latestMorning.estimatedVolumeCm3 > 0
        ? Number(
            (
              ((latestEvening.estimatedVolumeCm3 - latestMorning.estimatedVolumeCm3) /
                latestMorning.estimatedVolumeCm3) *
              100
            ).toFixed(1)
          )
        : null;

    const chfSamples: ChfScanSample[] = fluidEntries.map((e) => ({
      id: e.id,
      timestamp: `${e.dateIso}T${e.slot === 'morning' ? '08:00:00' : '20:00:00'}.000Z`,
      zone: e.zone,
      slot: e.slot,
      volumeMl: e.estimatedVolumeCm3,
      circumferenceCm: e.circumferenceCm,
      weightKg: e.weightKg,
    }));
    const chf = evaluateChfFluidRisk(chfSamples);

    return { latestLeft, latestRight, asymmetryCm, diurnalDeltaPct, chf };
  }, [fluidEntries, fluidZone]);

  return (
    <div className="rounded-[26px] border-2 border-[#C4B5FD]/85 bg-gradient-to-br from-[#F7F5FF] via-[#F2F7FF] to-[#EFFBF5] p-4 sm:p-6 shadow-[0_14px_38px_-14px_rgba(67,56,202,0.18)] space-y-4">
      {/* Nagłówek + przełącznik 2 trybów + przycisk QR na iPhone */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1 max-w-2xl">
          <div className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-indigo-200 bg-white/90 px-3 py-1 text-[10.5px] font-bold uppercase tracking-wider text-indigo-800">
            <ScanLine className="h-3.5 w-3.5 text-indigo-600" />
            <span>Skaner 3D Ran (LiDAR / iPhone IMU) + Retencja Płynów</span>
          </div>
          <h3 className="font-[family-name:var(--font-fraunces)] text-lg sm:text-2xl font-semibold text-[#1E1638]">
            Model 3D ubytku tkanki i monitorowanie obrzęków
          </h3>
          <p className="text-xs text-[#4A426A] leading-relaxed">
            Wyznacza krzywą powierzchnię ZERO (zdrowa skóra), oblicza objętość i głębokość ubytku (mm / mm³) w chmurze punktów i siatce trójkątnej, bada 6 parametrów tkankowych (RYB, WHI, CEI) oraz śledzi obrzęki kończyn dolnych.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setQrOpen((v) => !v)}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-indigo-300 bg-white px-4 py-1.5 text-xs font-bold text-indigo-900 shadow-sm hover:bg-indigo-50 cursor-pointer shrink-0"
        >
          <QrCode className="h-4 w-4 text-indigo-600" />
          <span>{qrOpen ? 'Ukryj kod QR na iPhone' : 'Pokaż kod QR na iPhone'}</span>
        </button>
      </div>

      {/* Kod QR do natychmiastowego testu aparatem iPhone po HTTPS */}
      {qrOpen && (
        <div className="rounded-2xl border border-indigo-200/90 bg-white/92 p-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
          <div className="space-y-1.5 text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-indigo-700">
              <Smartphone className="h-3.5 w-3.5" />
              <span>Zeskanuj aparatem iPhone — natychmiastowy test skanera</span>
            </div>
            <p className="text-xs text-[#37305A] leading-relaxed max-w-xl">
              Otwiera bezpośrednio zakładkę <strong>Rany i oparzenia</strong> z tylną kamerą iPhone i czujnikami żyroskopu / akcelerometru (wymagany adres HTTPS).
            </p>
            {qrData?.mobileUrl ? (
              <div className="space-y-1">
                <a
                  href={qrData.mobileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-[11px] font-mono text-indigo-700 underline break-all"
                >
                  {qrData.mobileUrl}
                </a>
                {qrData.tunnelHealthy === false && (
                  <p className="text-[10.5px] font-semibold text-amber-800">
                    Uwaga: zewnętrzny tunel trycloudflare.com nie publikuje teraz DNS, więc QR używa lokalnej sieci Wi-Fi (HTTP). Safari na iPhonie wymaga HTTPS do uruchomienia kamery — po wypchnięciu na https://www.bmclinic.co kamera zadziała bez tunelu.
                  </p>
                )}
              </div>
            ) : (
              <span className="text-xs text-slate-500">
                {qrLoading ? 'Generuję kod QR HTTPS…' : 'Brak aktywnego adresu QR.'}
              </span>
            )}
          </div>
          {qrData?.svg && (
            <div
              className="h-32 w-32 shrink-0 rounded-2xl border border-indigo-100 bg-white p-1.5 shadow-sm [&>svg]:h-full [&>svg]:w-full"
              dangerouslySetInnerHTML={{ __html: qrData.svg }}
            />
          )}
        </div>
      )}

      {/* Zakładki: Skaner Ran 3D vs Retencja płynów / obrzęki kończyn */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => setActiveTab('wound3d')}
          className={`flex items-center justify-center gap-2 rounded-2xl border px-4 py-2.5 text-xs sm:text-sm font-bold transition cursor-pointer ${
            activeTab === 'wound3d'
              ? 'border-indigo-500 bg-[#2E1A6B] text-white shadow-md'
              : 'border-white bg-white/85 text-[#2B224B] hover:bg-white'
          }`}
        >
          <Layers className="h-4 w-4" />
          <span>1. Skaner Ran 3D (Ubytek + 6 param.)</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('fluid')}
          className={`flex items-center justify-center gap-2 rounded-2xl border px-4 py-2.5 text-xs sm:text-sm font-bold transition cursor-pointer ${
            activeTab === 'fluid'
              ? 'border-emerald-600 bg-[#145338] text-white shadow-md'
              : 'border-white bg-white/85 text-[#2B224B] hover:bg-white'
          }`}
        >
          <Droplets className="h-4 w-4" />
          <span>2. Retencja płynów i obrzęki nóg (DVT / po EVLT)</span>
        </button>
      </div>

      {/* ====================================================================
          ZAKŁADKA 1: SKANER RAN 3D (UBYTEK TKANKI + CHMURA PUNKTÓW + SIATKA)
         ==================================================================== */}
      {activeTab === 'wound3d' && (
        <div className="space-y-4">
          {/* Uczciwa informacja sprzętowa o LiDAR w iOS Safari vs DepthSender */}
          <div className="rounded-2xl border border-sky-200 bg-sky-50/85 px-3.5 py-2.5 text-[11px] leading-relaxed text-sky-950 flex items-start gap-2">
            <Radio className="h-4 w-4 shrink-0 text-sky-700 mt-0.5" />
            <div>
              <strong>Status sprzętowy LiDAR (iPhone):</strong> Przeglądarka Safari iOS daje bezpośredni dostęp do{' '}
              <strong>tylnej kamery HD, żyroskopu i akcelerometru (6-DOF IMU)</strong>, natomiast Apple nie udostępnia surowej matrycy LiDAR w JavaScript. W Safari wykonujesz skan elipsoidalny (kamera + IMU), a dla <strong>surowej chmury LiDAR / TrueDepth w milimetrach</strong> użyj przycisku <strong>„Pobierz chmurę LiDAR (DepthSender)”</strong> (mostek TCP :{depthStatus?.port ?? 9876}{' '}
              {depthStatus?.listening ? '— nasłuchuje' : '— sprawdź /diagnostyka-3d'}).
            </div>
          </div>

          {/* Krok A: Wybór krzywizny wyjściowej (Punkt ZERO) i szerokości kadru */}
          <div className="rounded-2xl border border-white bg-white/85 p-3.5 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[#21193C]">
              <span>Wyjściowy kształt powierzchni ZERO (zdrowa tkanka wokół rany):</span>
              <span className="text-[11px] font-semibold text-indigo-700">
                Szerokość pola skanu: {patchWidthMm} mm
              </span>
            </div>
            <div className={`grid gap-2 ${compactMobile ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-4'}`}>
              {CURVATURE_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setCurvaturePreset(p.id)}
                  className={`rounded-xl border px-3 py-2 text-left transition cursor-pointer ${
                    curvaturePreset === p.id
                      ? 'border-indigo-500 bg-indigo-50 text-indigo-950 shadow-sm'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300'
                  }`}
                >
                  <div className="text-xs font-bold">{p.label}</div>
                  <div className="text-[10px] text-slate-500">{p.desc}</div>
                </button>
              ))}
            </div>
            <div className="flex items-center gap-3 pt-1">
              <label htmlFor="wound-patch-mm" className="text-[11px] font-semibold text-slate-600 shrink-0">
                Kalibracja kadru (mm):
              </label>
              <input
                id="wound-patch-mm"
                type="range"
                min={45}
                max={110}
                step={5}
                value={patchWidthMm}
                onChange={(e) => setPatchWidthMm(Number(e.target.value))}
                className="flex-1 accent-indigo-600"
              />
              <span className="text-xs font-mono font-bold text-indigo-900 w-12 text-right">{patchWidthMm} mm</span>
            </div>
          </div>

          {/* Krok B: Przyciski uruchomienia skanu na iPhone lub pobrania surowej chmury LiDAR */}
          <div className="flex flex-wrap items-center gap-2.5">
            {!cameraActive ? (
              <button
                type="button"
                onClick={activateIphoneCameraAndSensors}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-gradient-to-r from-[#5b21b6] via-[#4f46e5] to-[#2563eb] px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-md hover:brightness-110 transition cursor-pointer"
              >
                <Camera className="h-4 w-4" />
                <span>Uruchom kamerę i czujniki iPhone (IMU + elipsa)</span>
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => {
                    anchorOrientationRef.current = null;
                    sweepFramesRef.current = [];
                    setSectorsDone([false, false, false, false, false, false, false, false]);
                    setParallaxAccumulator(0);
                    setSweepActive(true);
                  }}
                  disabled={sweepActive}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-gradient-to-r from-[#059669] to-[#10b981] px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-md hover:brightness-110 transition cursor-pointer disabled:opacity-60"
                >
                  <Compass className="h-4 w-4" />
                  <span>
                    {sweepActive
                      ? `Skanowanie elipsoidalne (${completedSectorsCount}/8)…`
                      : 'Rozpocznij ruch elipsoidalny (8 kątów)'}
                  </span>
                </button>
                {sweepActive && completedSectorsCount >= 3 && (
                  <button
                    type="button"
                    onClick={() => finalizeEllipsoidalScan(false)}
                    className="rounded-full border border-emerald-500 bg-emerald-600 px-4 py-2 text-xs font-bold text-white cursor-pointer"
                  >
                    Zakończ teraz ({completedSectorsCount}/8)
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => finalizeEllipsoidalScan(true)}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-indigo-200 bg-white px-4 py-2 text-xs font-bold text-[#1E1638] shadow-sm hover:bg-indigo-50 transition cursor-pointer"
                  title="Szybszy, ale mniej dokładny pomiar z jednego punktu"
                >
                  <span>Szybki 1 kadr (orientacyjny)</span>
                </button>
                <button
                  type="button"
                  onClick={stopCamera}
                  className="rounded-full border border-rose-200 bg-white px-3.5 py-2 text-xs font-bold text-rose-700 cursor-pointer"
                >
                  Wyłącz kamerę
                </button>
              </>
            )}

            <button
              type="button"
              onClick={handleLoadDepthSenderCloud}
              disabled={depthLoading}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-cyan-500/60 bg-slate-900 px-4 py-2 text-xs font-bold text-cyan-200 hover:bg-slate-800 cursor-pointer disabled:opacity-60"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${depthLoading ? 'animate-spin' : ''}`} />
              <span>
                {depthLoading ? 'Pobieram chmurę LiDAR…' : 'Pobierz surową chmurę LiDAR (DepthSender)'}
              </span>
            </button>
          </div>

          {cameraError && (
            <div className="rounded-xl border border-rose-300 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-900">
              {cameraError}
            </div>
          )}
          {depthError && (
            <div className="rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs font-semibold text-amber-950 flex flex-wrap items-center justify-between gap-2">
              <span>{depthError}</span>
              <Link href="/diagnostyka-3d" className="underline font-bold text-indigo-800">
                Otwórz /diagnostyka-3d →
              </Link>
            </div>
          )}

          {/* Podgląd kamery + Model 3D bezpośrednio pod spodem (na mobile automatycznie pełnoekranowy interfejs 100dvh) */}
          <div
            className={
              fullscreenMobile
                ? 'fixed inset-0 z-[95] flex flex-col gap-1.5 overflow-y-auto bg-[#050b14] p-2 pt-[max(8px,env(safe-area-inset-top))] pb-[max(10px,env(safe-area-inset-bottom))]'
                : 'space-y-3'
            }
          >
            {fullscreenMobile && (
              <div className="flex items-center justify-between gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setFullscreenMobile(false)}
                  className="rounded-full border border-white/25 bg-[#0f243d] px-3 py-1 text-[11px] font-bold text-white cursor-pointer"
                >
                  ← Wróć
                </button>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      anchorOrientationRef.current = null;
                      sweepFramesRef.current = [];
                      setSectorsDone([false, false, false, false, false, false, false, false]);
                      setParallaxAccumulator(0);
                      setSweepActive(true);
                    }}
                    disabled={sweepActive}
                    className="rounded-full bg-emerald-500 px-3 py-1 text-[11px] font-bold text-slate-950 disabled:opacity-60 cursor-pointer"
                  >
                    {sweepActive ? `Elipsa ${completedSectorsCount}/8…` : 'Skan 8 kątów'}
                  </button>
                  <button
                    type="button"
                    onClick={() => finalizeEllipsoidalScan(true)}
                    className="rounded-full bg-sky-400 px-3 py-1 text-[11px] font-bold text-slate-950 cursor-pointer"
                  >
                    Zapisz 3D
                  </button>
                </div>
              </div>
            )}

            {cameraActive && (
              <div className="relative overflow-hidden rounded-2xl border-2 border-indigo-400/80 bg-black shadow-lg shrink-0">
                <video
                  ref={videoRef}
                  playsInline
                  muted
                  className={`block w-full object-cover ${
                    fullscreenMobile ? 'h-[36dvh] min-h-[190px] max-h-[260px]' : 'h-[205px] sm:h-[290px]'
                  }`}
                />

                {/* Celownik AR z 8 sektorami trajektorii elipsoidalnej */}
                <svg
                  viewBox="0 0 320 220"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  {SECTOR_LABELS.map((_, idx) => {
                    const a0 = ((idx * 45 - 20) * Math.PI) / 180;
                    const a1 = ((idx * 45 + 20) * Math.PI) / 180;
                    const rx = 104;
                    const ry = 76;
                    const x0 = 160 + rx * Math.cos(a0);
                    const y0 = 110 + ry * Math.sin(a0);
                    const x1 = 160 + rx * Math.cos(a1);
                    const y1 = 110 + ry * Math.sin(a1);
                    const done = sectorsDone[idx];
                    return (
                      <path
                        key={idx}
                        d={`M ${x0} ${y0} A ${rx} ${ry} 0 0 1 ${x1} ${y1}`}
                        fill="none"
                        stroke={done ? '#34D399' : sweepActive ? '#38BDF8' : 'rgba(255,255,255,0.45)'}
                        strokeWidth={done ? 6 : 3.5}
                        strokeLinecap="round"
                      />
                    );
                  })}
                  {/* Wewnętrzny krzyż i punkt celowania */}
                  <ellipse
                    cx="160"
                    cy="110"
                    rx="52"
                    ry="38"
                    fill="none"
                    stroke={liveGate.distanceState === 'ok' ? 'rgba(52,211,153,0.75)' : 'rgba(251,191,36,0.85)'}
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  {/* Wskaźnik przechylenia żyroskopu na elipsie */}
                  {imu.supported && anchorOrientationRef.current && (
                    <circle
                      cx={160 + Math.max(-95, Math.min(95, (imu.gamma - anchorOrientationRef.current.gamma) * 4))}
                      cy={110 + Math.max(-70, Math.min(70, (imu.beta - anchorOrientationRef.current.beta) * 4))}
                      r="6"
                      fill="#FACC15"
                      stroke="#0F172A"
                      strokeWidth="2"
                    />
                  )}
                </svg>

                {/* Górne pigułki statusu AR (odległość + ruch + Wyłącz kamerę) */}
                <div className="absolute left-2.5 right-2.5 top-2.5 flex flex-wrap items-center justify-between gap-1.5 text-[10.5px] font-bold">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`rounded-full px-2.5 py-1 backdrop-blur-md ${
                        liveGate.distanceState === 'ok'
                          ? 'bg-emerald-500/85 text-white'
                          : 'bg-amber-500/90 text-slate-950'
                      }`}
                    >
                      Odległość: ~{liveGate.distanceCmEst} cm ({liveGate.distanceState === 'ok' ? 'OK' : liveGate.distanceState === 'too_close' ? 'za blisko' : 'za daleko'})
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-1 backdrop-blur-md ${
                        liveGate.motionSmoothness === 'smooth'
                          ? 'bg-cyan-500/85 text-slate-950'
                          : liveGate.motionSmoothness === 'too_fast'
                            ? 'bg-rose-500/90 text-white'
                            : 'bg-slate-900/80 text-slate-200'
                      }`}
                    >
                      Ruch elipsoidalny: {completedSectorsCount}/8 ·{' '}
                      {liveGate.motionSmoothness === 'smooth'
                        ? 'Płynny OK'
                        : liveGate.motionSmoothness === 'too_fast'
                          ? 'Zwolnij'
                          : 'Przesuń kamerę'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={stopCamera}
                    className="rounded-full bg-rose-600 border border-rose-200/80 px-3 py-1 text-[10.5px] font-extrabold text-white shadow hover:bg-rose-500 cursor-pointer"
                  >
                    Wyłącz kamerę ✕
                  </button>
                </div>

              {/* Dolny komunikat prowadzący na żywo */}
              <div className="absolute inset-x-2.5 bottom-2 rounded-xl bg-slate-950/80 px-2.5 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md text-center">
                {liveGate.hint}
              </div>
            </div>
          )}

          {/* Krok C: ZAWSZE widoczny interaktywny model 3D BEZPOŚREDNIO pod kamerą (oba na 1 ekranie telefonu) */}
          {(() => {
            const displayModel = currentModel ?? livePreviewModel;
            const isLiveOnly = !currentModel && Boolean(livePreviewModel);
            const scanReady =
              liveGate.lightingOk &&
              liveGate.sharpnessOk &&
              liveGate.distanceState === 'ok' &&
              liveGate.motionSmoothness !== 'too_fast';
            return (
              <div
                className={
                  fullscreenMobile
                    ? 'rounded-2xl border border-[#334e68]/80 bg-[#081629] p-2.5 space-y-2 text-slate-100'
                    : 'rounded-2xl border border-indigo-200 bg-white/95 p-3 sm:p-4 space-y-3 shadow-sm'
                }
              >
                {!fullscreenMobile && (
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-indigo-700">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>
                        {displayModel
                          ? isLiveOnly
                            ? 'Podgląd 3D NA ŻYWO pod kamerą (Chmura + Siatka)'
                            : `Źródło: ${
                                displayModel.source === 'iphone_depthsender_lidar'
                                  ? 'iPhone LiDAR / TrueDepth (DepthSender)'
                                  : displayModel.source === 'iphone_safari_imu_ellipsoidal'
                                    ? `Skan elipsoidalny iPhone (${displayModel.capturedAngles} kątów)`
                                    : 'Pojedynczy kadr orientacyjny'
                              }`
                          : 'Model 3D LiDAR · Chmura punktów i Siatka trójkątna'}
                      </span>
                    </div>
                    {cameraActive && (
                      <button
                        type="button"
                        onClick={() => setFullscreenMobile(true)}
                        className="rounded-full bg-[#102a43] px-3 py-1 text-[10.5px] font-bold text-sky-200 cursor-pointer"
                      >
                        Pełny ekran (Kamera + 3D)
                      </button>
                    )}
                  </div>
                )}

                <Wound3DViewport
                  model={displayModel}
                  renderMode={renderMode}
                  showZeroSurface={showZeroSurface}
                  onChangeRenderMode={setRenderMode}
                  onToggleZeroSurface={setShowZeroSurface}
                  compact
                  tightMobile
                  darkTheme={fullscreenMobile}
                  livePreview={isLiveOnly}
                  scanQualityBadge={
                    cameraActive
                      ? {
                          state: scanReady ? 'ready' : !liveGate.lightingOk || liveGate.distanceState !== 'ok' ? 'blocked' : 'warning',
                          text: scanReady
                            ? `POZYCJA OK (~${liveGate.distanceCmEst} cm) · sektory ${completedSectorsCount}/8`
                            : `KORYGUJ: ${liveGate.hint}`,
                        }
                      : undefined
                  }
                  onRequestCamera={!cameraActive ? activateIphoneCameraAndSensors : undefined}
                  onRequestDepthSender={handleLoadDepthSenderCloud}
                  depthLoading={depthLoading}
                />

                {/* Telemetria na żywo z czujników iPhone (6-DOF IMU) przeniesiona POD model 3D, by nie rozdzielać kamery i LiDAR */}
                {cameraActive && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                    <div className="rounded-xl border border-slate-200 bg-slate-50/90 px-3 py-2">
                      <div className="text-[10px] font-bold text-slate-500">Żyroskop (α / β / γ)</div>
                      <div className="font-mono font-bold text-indigo-950">
                        {imu.supported ? `${imu.alpha}° / ${imu.beta}° / ${imu.gamma}°` : 'Tryb optyczny (brak IMU)'}
                      </div>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-slate-50/90 px-3 py-2">
                      <div className="text-[10px] font-bold text-slate-500">Prędkość kątowa</div>
                      <div className="font-mono font-bold text-indigo-950">{imu.rotRateDegPerSec} °/s</div>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-slate-50/90 px-3 py-2">
                      <div className="text-[10px] font-bold text-slate-500">Akcelerometr / Paralaksa</div>
                      <div className="font-mono font-bold text-indigo-950">
                        {imu.accelMag} m/s² · Δ{liveGate.opticalMotionScore}
                      </div>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-slate-50/90 px-3 py-2">
                      <div className="text-[10px] font-bold text-slate-500">Bramka ostrości / światła</div>
                      <div className="font-bold text-emerald-700">
                        {liveGate.lightingOk ? 'Światło OK' : 'Popraw światło'} · {liveGate.sharpnessOk ? 'Ostro OK' : 'Poruszone'}
                      </div>
                    </div>
                  </div>
                )}

                {displayModel && (
                  <>
                    {/* Dokładne parametry geometryczne ubytku (mm / mm³ / cm²) */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      <div className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-3">
                        <div className="text-[10.5px] font-bold text-indigo-800">Objętość ubytku</div>
                        <div className="text-lg font-extrabold text-[#1E1638]">
                          {displayModel.volumeMm3} <span className="text-xs font-bold">mm³</span>
                        </div>
                        <div className="text-[10.5px] text-indigo-700">({displayModel.volumeMl} ml do wypełnienia)</div>
                      </div>
                      <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-3">
                        <div className="text-[10.5px] font-bold text-rose-800">Głębokość poniżej ZERO</div>
                        <div className="text-lg font-extrabold text-rose-950">
                          {displayModel.maxDepthMm} <span className="text-xs font-bold">mm</span>
                        </div>
                        <div className="text-[10.5px] text-rose-700">śr. {displayModel.meanDepthMm} mm</div>
                      </div>
                      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3">
                        <div className="text-[10.5px] font-bold text-emerald-800">Otwarcie rany</div>
                        <div className="text-lg font-extrabold text-emerald-950">
                          {displayModel.openAreaCm2} <span className="text-xs font-bold">cm²</span>
                        </div>
                        <div className="text-[10.5px] text-emerald-700">
                          {displayModel.openWidthMm} × {displayModel.openLengthMm} mm
                        </div>
                      </div>
                      <div className="rounded-2xl border border-purple-200 bg-purple-50/70 p-3">
                        <div className="text-[10.5px] font-bold text-purple-800">Obrzęk ponad ZERO</div>
                        <div className="text-lg font-extrabold text-purple-950">
                          {displayModel.swellingAboveZeroMm3} <span className="text-xs font-bold">mm³</span>
                        </div>
                        <div className="text-[10.5px] text-purple-700">uniesienie brzegów rany</div>
                      </div>
                    </div>

                    {/* 6 parametrów tkankowych (RYB, perfuzja, gładkość, obkurczanie, wilgotność, WHI/CEI) */}
                    <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[#1E1638]">
                        <span>6 parametrów oceny tkanki rany (MySkinCode):</span>
                        <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-[11px] text-indigo-900">
                          WHI {displayModel.params6.whi} · CEI {displayModel.params6.cei}
                        </span>
                      </div>
                      <div className="h-3 w-full overflow-hidden rounded-full flex bg-slate-200">
                        <div
                          style={{ width: `${displayModel.params6.necrosisPct}%` }}
                          className="bg-slate-700"
                          title="Martwica"
                        />
                        <div
                          style={{ width: `${displayModel.params6.fibrinPct}%` }}
                          className="bg-amber-400"
                          title="Włóknik"
                        />
                        <div
                          style={{ width: `${displayModel.params6.granulationPct}%` }}
                          className="bg-rose-500"
                          title="Ziarnina"
                        />
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px] text-slate-700">
                        <div>
                          <strong>RYB:</strong> martw. {displayModel.params6.necrosisPct}% · włókn. {displayModel.params6.fibrinPct}% · ziarn. {displayModel.params6.granulationPct}%
                        </div>
                        <div>
                          <strong>Perfuzja:</strong> {displayModel.params6.perfusionIndex}/100
                        </div>
                        <div>
                          <strong>Gładkość:</strong> {displayModel.params6.smoothness}/100
                        </div>
                        <div>
                          <strong>Obkurczanie brzegów:</strong> {displayModel.params6.edgeContraction}/100
                        </div>
                        <div>
                          <strong>Wilgotność / wysięk:</strong> {displayModel.params6.moistureSpecular}/100
                        </div>
                        <div>
                          <strong>Relief 3D:</strong> {displayModel.params6.opticalReliefMm} mm
                        </div>
                      </div>
                    </div>

                    {/* Przycisk przepisania zatwierdzonego skanu 3D + zdjęcia do zgłoszenia lekarza */}
                    {currentModel && (
                      <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
                        <button
                          type="button"
                          onClick={handleAttachCurrentToForm}
                          className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-gradient-to-r from-[#059669] to-[#10b981] px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-md hover:brightness-110 transition cursor-pointer"
                        >
                          <CheckCircle2 className="h-4 w-4" />
                          <span>
                            {attachedNotice
                              ? 'Przepisano skan 3D i zdjęcie do zgłoszenia lekarza ✓'
                              : 'Przepisz wynik 3D i zdjęcie do zgłoszenia lekarza ↓'}
                          </span>
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            );
          })()}
          </div>

          {/* Krok D: Kanał wzrostowy wypełniania ubytku i alert obrzęku / infekcji */}
          <div
            className={`rounded-2xl border p-4 space-y-3 ${
              channelEval.status === 'edema_infection_alert'
                ? 'border-rose-400 bg-rose-50/90 text-rose-950'
                : channelEval.status === 'slow_healing'
                  ? 'border-amber-300 bg-amber-50/90 text-amber-950'
                  : 'border-emerald-200 bg-white/90 text-[#1E1638]'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-bold">
                {channelEval.status === 'edema_infection_alert' ? (
                  <AlertTriangle className="h-4 w-4 text-rose-600 shrink-0" />
                ) : (
                  <Activity className="h-4 w-4 text-emerald-700 shrink-0" />
                )}
                <span>{channelEval.headline}</span>
              </div>
              {dailyHistory.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setDailyHistory([]);
                    try {
                      localStorage.removeItem(DAILY_WOUND_KEY);
                    } catch {}
                  }}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-rose-600 cursor-pointer"
                >
                  <Trash2 className="h-3 w-3" />
                  <span>Wyczyść serię ({dailyHistory.length})</span>
                </button>
              )}
            </div>

            <p className="text-xs leading-relaxed opacity-90">{channelEval.explanation}</p>

            {/* Wykres SVG kanału wzrostowego wypełniania ubytku */}
            {dailyHistory.length > 0 && (
              <div className="rounded-xl border border-slate-200/80 bg-white p-2.5">
                <svg viewBox="0 0 420 120" className="w-full h-28" aria-label="Kanał wzrostowy wypełniania ubytku tkanki">
                  {/* Strefa ostrzegawcza (nagłe wypełnienie = obrzęk / infekcja) */}
                  <polygon points="36,12 400,12 400,26 36,78" fill="rgba(244,63,94,0.10)" />
                  {/* Fizjologiczny kanał wzrostowy ziarninowania */}
                  <polygon points="36,78 400,26 400,56 36,104" fill="rgba(16,185,129,0.18)" />
                  <line x1="36" y1="104" x2="400" y2="104" stroke="#CBD5E1" strokeWidth="1" />
                  <line x1="36" y1="12" x2="36" y2="104" stroke="#CBD5E1" strokeWidth="1" />
                  <text x="42" y="23" fontSize="8.5" fill="#BE123C" fontWeight="700">
                    Strefa nagłego skoku (obrzęk / podejrzenie infekcji)
                  </text>
                  <text x="230" y="54" fontSize="8.5" fill="#047857" fontWeight="700">
                    Kanał wzrostowy gojenia
                  </text>
                  {(() => {
                    const sorted = [...dailyHistory].sort((a, b) => a.dayNumber - b.dayNumber);
                    const baseVol = Math.max(1, sorted[0].volumeMm3);
                    const maxDay = Math.max(14, sorted[sorted.length - 1].dayNumber);
                    const pts = sorted.map((rec) => {
                      const fillPct = Math.max(-10, Math.min(100, ((baseVol - rec.volumeMm3) / baseVol) * 100));
                      const x = 36 + (rec.dayNumber / maxDay) * 356;
                      const y = 100 - (fillPct / 100) * 84;
                      return { x, y, rec, fillPct };
                    });
                    const poly = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
                    return (
                      <>
                        {pts.length > 1 && (
                          <polyline
                            points={poly}
                            fill="none"
                            stroke={channelEval.status === 'edema_infection_alert' ? '#E11D48' : '#059669'}
                            strokeWidth="2.5"
                          />
                        )}
                        {pts.map((p) => (
                          <g key={p.rec.id}>
                            <circle
                              cx={p.x}
                              cy={p.y}
                              r="4"
                              fill={channelEval.status === 'edema_infection_alert' ? '#E11D48' : '#059669'}
                              stroke="#FFFFFF"
                              strokeWidth="1.5"
                            />
                            <text x={p.x} y={115} fontSize="8" fill="#475569" textAnchor="middle">
                              D{p.rec.dayNumber}
                            </text>
                          </g>
                        ))}
                      </>
                    );
                  })()}
                </svg>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ====================================================================
          ZAKŁADKA 2: KOMPAKTOWY MODUŁ RETENCJI PŁYNÓW I OBRZĘKÓW KOŃCZYN
         ==================================================================== */}
      {activeTab === 'fluid' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-white bg-white/90 p-4 space-y-3">
            <div className="space-y-1">
              <h4 className="text-sm sm:text-base font-bold text-[#1E1638]">
                Monitorowanie obrzęku kończyn dolnych i retencji płynów
              </h4>
              <p className="text-xs text-[#4A426A] leading-relaxed">
                Pomiar poranny i wieczorny obwodu oraz objętości segmentu łydki lub talii — pozwala wcześnie wychwycić narastający obrzęk jednostronny (np. podejrzenie zakrzepicy żył głębokich) lub obrzęk w trakcie gojenia po zabiegu na żylaki (EVLT).
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
              <label className="space-y-1 text-[11px] font-bold text-slate-600">
                <span>Strefa pomiaru</span>
                <select
                  value={fluidZone}
                  onChange={(e) => setFluidZone(e.target.value as 'calf_left' | 'calf_right' | 'waist')}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#1E1638]"
                >
                  <option value="calf_right">Prawa łydka (PKD)</option>
                  <option value="calf_left">Lewa łydka (LKD)</option>
                  <option value="waist">Talia (retencja ogólna)</option>
                </select>
              </label>

              <label className="space-y-1 text-[11px] font-bold text-slate-600">
                <span>Pora pomiaru</span>
                <select
                  value={fluidSlot}
                  onChange={(e) => setFluidSlot(e.target.value as 'morning' | 'evening')}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#1E1638]"
                >
                  <option value="morning">Rano (punkt bazowy)</option>
                  <option value="evening">Wieczór (przyrost dobowy)</option>
                </select>
              </label>

              <label className="space-y-1 text-[11px] font-bold text-slate-600">
                <span>Obwód (cm)</span>
                <input
                  type="text"
                  inputMode="decimal"
                  value={fluidCircCm}
                  onChange={(e) => setFluidCircCm(e.target.value)}
                  placeholder="np. 36.5"
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-[#1E1638]"
                />
              </label>

              <label className="space-y-1 text-[11px] font-bold text-slate-600">
                <span>Masa ciała (kg, opcj.)</span>
                <input
                  type="text"
                  inputMode="decimal"
                  value={fluidWeightKg}
                  onChange={(e) => setFluidWeightKg(e.target.value)}
                  placeholder="np. 76.2"
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#1E1638]"
                />
              </label>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={addFluidEntry}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-gradient-to-r from-[#059669] to-[#10b981] px-5 py-2 text-xs font-bold text-white shadow-md hover:brightness-110 transition cursor-pointer"
              >
                <Droplets className="h-4 w-4" />
                <span>Zapisz pomiar obwodu i objętości</span>
              </button>
              <Link
                href="/skaner?mode=retention"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-indigo-200 bg-white px-4 py-2 text-xs font-bold text-[#1E1638] shadow-sm hover:bg-indigo-50 transition no-underline"
              >
                <span>Pełny skaner kamerowy retencji (/skaner) ↗</span>
              </Link>
            </div>
          </div>

          {/* Alerty kliniczne: asymetria DVT oraz przyrost dobowy */}
          {fluidAssessment.asymmetryCm !== null && fluidAssessment.asymmetryCm >= 2.0 && (
            <div className="rounded-2xl border-2 border-rose-400 bg-rose-50 px-4 py-3 text-xs font-bold text-rose-950 flex items-start gap-2">
              <AlertTriangle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
              <span>
                UWAGA: Asymetria obwodu łydek wynosi {fluidAssessment.asymmetryCm} cm (lewa {fluidAssessment.latestLeft?.circumferenceCm} cm vs prawa {fluidAssessment.latestRight?.circumferenceCm} cm). Jednostronny obrzęk ≥ 2 cm wymaga pilnej konsultacji i USG Doppler żył w kierunku zakrzepicy!
              </span>
            </div>
          )}

          <div className="rounded-2xl border border-emerald-200 bg-white/90 p-4 space-y-2 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <strong className="text-[#1E1638]">
                Ocena retencji (silnik CHF / obrzęki): {fluidAssessment.chf.riskLabelPl}
              </strong>
              {fluidAssessment.diurnalDeltaPct !== null && (
                <span className="rounded-full bg-indigo-50 border border-indigo-200 px-2.5 py-0.5 font-bold text-indigo-900">
                  Przyrost rano → wieczór: {fluidAssessment.diurnalDeltaPct > 0 ? `+${fluidAssessment.diurnalDeltaPct}%` : `${fluidAssessment.diurnalDeltaPct}%`}
                </span>
              )}
            </div>
            <p className="text-[#21193C] font-medium leading-relaxed">{fluidAssessment.chf.clinicalSummaryPl}</p>
            <p className="text-[#4A426A] leading-relaxed">{fluidAssessment.chf.recommendedActionPl}</p>

            {fluidEntries.length > 0 && (
              <div className="pt-2 space-y-1.5 max-h-44 overflow-y-auto">
                {fluidEntries.slice(0, 8).map((entry) => (
                  <div
                    key={entry.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50 px-3 py-1.5 text-[11px]"
                  >
                    <span className="font-bold text-[#1E1638]">
                      {entry.dateIso} · {entry.slot === 'morning' ? 'Rano' : 'Wieczór'} ·{' '}
                      {entry.zone === 'calf_left' ? 'Lewa łydka' : entry.zone === 'calf_right' ? 'Prawa łydka' : 'Talia'}
                    </span>
                    <span className="font-mono font-bold text-emerald-800">
                      {entry.circumferenceCm} cm · ok. {entry.estimatedVolumeCm3} cm³
                      {entry.weightKg ? ` · ${entry.weightKg} kg` : ''}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
