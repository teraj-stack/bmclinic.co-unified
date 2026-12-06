import { useEffect, useState, useCallback, useMemo } from "react";

/**
 * Wskaźniki HUD pomagające ustawić aparat:
 *  - DistanceBar — pozioma skala dystansu (cm) z zieloną strefą targetu.
 *  - LevelBubble — żyroskopowa „poziomica" 3D (wolna od blokady gimbala przy 90°!)
 *    pokazująca odchylenie telefonu od prostopadłości do badanej skóry:
 *      • Tryb PION (twarz / selfie, beta ≈ 90°) — domyślny przy trzymaniu telefonu przed twarzą,
 *      • Tryb POZIOM (kozetka / biała kartka na blacie, beta ≈ 0°),
 *      • Tryb AUTO — automatycznie rozpoznaje pozycję pionową (twarz) vs poziomą (kozetka),
 *      • Przycisk 1-klik „Zeruj kąt" — kalibruje dowolny kąt (np. fotel zabiegowy 45°, żuchwa, szyja).
 */

export type LevelReferenceMode = "auto" | "vertical" | "horizontal" | "custom";

type Vec3 = [number, number, number];

type Tilt = { beta: number; gamma: number; supported: boolean };

/** Przelicza kąty W3C DeviceOrientation (beta, gamma) na jednostkowy wektor „góry" w układzie ekranu — bez osobliwości Eulera przy 90°. */
export function orientationToUpVector(beta: number, gamma: number): Vec3 {
  const bRad = (beta * Math.PI) / 180;
  const gRad = (gamma * Math.PI) / 180;
  const ux = -Math.sin(gRad) * Math.cos(bRad);
  const uy = Math.sin(bRad);
  const uz = Math.cos(gRad) * Math.cos(bRad);
  const norm = Math.hypot(ux, uy, uz) || 1;
  return [ux / norm, uy / norm, uz / norm];
}

function normalizeVec3(v: Vec3): Vec3 {
  const n = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / n, v[1] / n, v[2] / n];
}

function crossVec3(a: Vec3, b: Vec3): Vec3 {
  return [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
}

function dotVec3(a: Vec3, b: Vec3): number {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}

/**
 * Oblicza odchylenie kątowe (w stopniach) między aktualnym wektorem orientacji `u`
 * a wektorem referencyjnym `ref` oraz składowe 2D (rollDeg, pitchDeg) dla kulki poziomicy.
 */
export function computePlaneDeviation(
  u: Vec3,
  ref: Vec3,
): { rollDeg: number; pitchDeg: number; totalDeg: number } {
  const dot = Math.max(-1, Math.min(1, dotVec3(u, ref)));
  const totalDeg = (Math.acos(dot) * 180) / Math.PI;

  // Budujemy lokalną bazę ortonormalną (eRight, ePitch) w płaszczyźnie stycznej do `ref`
  // tak, aby ruch w lewo/prawo na ekranie odpowiadał osi X (1,0,0).
  const seedX: Vec3 = Math.abs(ref[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0];
  const projX: Vec3 = [
    seedX[0] - dotVec3(seedX, ref) * ref[0],
    seedX[1] - dotVec3(seedX, ref) * ref[1],
    seedX[2] - dotVec3(seedX, ref) * ref[2],
  ];
  const eRight = normalizeVec3(projX);
  const ePitch = normalizeVec3(crossVec3(ref, eRight));

  const sinRoll = Math.max(-1, Math.min(1, dotVec3(u, eRight)));
  const sinPitch = Math.max(-1, Math.min(1, dotVec3(u, ePitch)));
  const rollDeg = (Math.asin(sinRoll) * 180) / Math.PI;
  const pitchDeg = (Math.asin(sinPitch) * 180) / Math.PI;

  return { rollDeg, pitchDeg, totalDeg };
}

/** Hook: nasłuchuje DeviceOrientation. Na iOS wystawia `request()` do aktywacji. */
export function useDeviceTilt(active: boolean): Tilt & { request: () => Promise<void>; needsPermission: boolean } {
  const [beta, setBeta] = useState(90);
  const [gamma, setGamma] = useState(0);
  const [supported, setSupported] = useState(false);

  const needsPermission =
    typeof window !== "undefined" &&
    typeof (window.DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> })
      ?.requestPermission === "function";

  const attach = useCallback(() => {
    const handler = (e: DeviceOrientationEvent) => {
      if (e.beta == null && e.gamma == null) return;
      setSupported(true);
      setBeta(e.beta ?? 90);
      setGamma(e.gamma ?? 0);
    };
    window.addEventListener("deviceorientation", handler, true);
    return () => window.removeEventListener("deviceorientation", handler, true);
  }, []);

  useEffect(() => {
    if (!active || typeof window === "undefined") return;
    if (needsPermission) return; // czekamy na user-gesture przez request()
    return attach();
  }, [active, needsPermission, attach]);

  const request = useCallback(async () => {
    const req = (window.DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> })
      ?.requestPermission;
    if (typeof req !== "function") return;
    try {
      const state = await req();
      if (state === "granted") attach();
    } catch {
      /* odrzucone — nic nie rób */
    }
  }, [attach]);

  return { beta, gamma, supported, request, needsPermission };
}

/**
 * Hook: nasłuchuje DeviceMotion i zwraca aktualną „nerwowość" telefonu
 * (peak modułu liniowego przyspieszenia w m/s² z ostatniego okna ~500 ms).
 */
export function useDeviceMotion(active: boolean, tolMs2 = 0.6) {
  const [peak, setPeak] = useState(0);
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    if (!active || typeof window === "undefined") return;
    const samples: Array<{ t: number; v: number }> = [];
    const handler = (e: DeviceMotionEvent) => {
      const a = e.acceleration ?? e.accelerationIncludingGravity;
      if (!a || (a.x == null && a.y == null && a.z == null)) return;
      setSupported(true);
      const v = Math.hypot(a.x ?? 0, a.y ?? 0, a.z ?? 0);
      const now = performance.now();
      samples.push({ t: now, v });
      while (samples.length && now - samples[0].t > 500) samples.shift();
      let p = 0;
      for (const s of samples) if (s.v > p) p = s.v;
      if (!e.acceleration) {
        let mn = Infinity;
        for (const s of samples) if (s.v < mn) mn = s.v;
        p = Math.max(0, p - mn);
      }
      setPeak(p);
    };
    window.addEventListener("devicemotion", handler, true);
    return () => window.removeEventListener("devicemotion", handler, true);
  }, [active, tolMs2]);

  return { peak, supported, stable: !supported || peak < tolMs2 };
}

/** Pozioma skala dystansu z zieloną strefą targetu i wskaźnikiem aktualnej wartości. */
export function DistanceBar({
  currentCm,
  minCm,
  maxCm,
  rangeMinCm = 5,
  rangeMaxCm = 80,
}: {
  currentCm: number | null | undefined;
  minCm: number;
  maxCm: number;
  rangeMinCm?: number;
  rangeMaxCm?: number;
}) {
  const span = rangeMaxCm - rangeMinCm;
  const pct = (cm: number) => Math.max(0, Math.min(100, ((cm - rangeMinCm) / span) * 100));
  const targetLeft = pct(minCm);
  const targetWidth = Math.max(2, pct(maxCm) - targetLeft);
  const hasReading = typeof currentCm === "number" && currentCm > 0;
  const cur = hasReading ? pct(currentCm!) : null;
  const inRange = hasReading && currentCm! >= minCm && currentCm! <= maxCm;
  const tooClose = hasReading && currentCm! < minCm;

  return (
    <div className="pointer-events-none absolute inset-x-3 bottom-3 select-none">
      <div className="flex items-center justify-between text-[10px] font-medium text-white drop-shadow">
        <span>Dystans</span>
        <span className={inRange ? "text-emerald-300" : "text-amber-300"}>
          {hasReading ? `~${currentCm} cm` : "—"}{" "}
          <span className="opacity-70">cel: {minCm}–{maxCm} cm</span>
        </span>
      </div>
      <div className="relative mt-1 h-2 rounded-full bg-black/55 ring-1 ring-white/25">
        <div
          className="absolute inset-y-0 rounded-full bg-emerald-500/70"
          style={{ left: `${targetLeft}%`, width: `${targetWidth}%` }}
        />
        {cur != null && (
          <div
            className={`absolute -top-1 h-4 w-1 rounded-sm shadow ${
              inRange ? "bg-emerald-300" : "bg-amber-300"
            }`}
            style={{ left: `calc(${cur}% - 2px)` }}
            aria-label={`Aktualny dystans ${currentCm} cm`}
          />
        )}
      </div>
      {hasReading && !inRange && (
        <p className="mt-1 text-center text-[11px] font-medium text-amber-200 drop-shadow">
          {tooClose ? "Odsuń telefon — za blisko" : "Przybliż telefon — za daleko"}
        </p>
      )}
    </div>
  );
}

/**
 * „Poziomica" 3D w stylu celownika klinicznego:
 *  - domyślnie rozpoznaje trzymanie telefonu PIONOWO przed twarzą (beta ≈ 90° → odchylenie 0°!)
 *    oraz POZIOMO nad skórą na kozetce / białą kartką (beta ≈ 0° → odchylenie 0°),
 *  - pozwala jednym dotknięciem „Zeruj kąt" zablokować bieżącą płaszczyznę (np. fotel pod kątem 45°).
 */
export function LevelBubble({
  beta,
  gamma,
  active,
  tolDeg = 7,
  size = 92,
  defaultMode = "auto",
}: {
  beta: number;
  gamma: number;
  active: boolean;
  tolDeg?: number;
  size?: number;
  defaultMode?: LevelReferenceMode;
}) {
  const [mode, setMode] = useState<LevelReferenceMode>(defaultMode);
  const [customRef, setCustomRef] = useState<Vec3 | null>(null);

  const currentUp = useMemo(() => orientationToUpVector(beta, gamma), [beta, gamma]);

  const { refVec, postureLabel } = useMemo((): { refVec: Vec3; postureLabel: string } => {
    if (mode === "custom" && customRef) {
      return { refVec: customRef, postureLabel: "Własny kąt (0°)" };
    }
    if (mode === "vertical") {
      return { refVec: [0, currentUp[1] < -0.2 ? -1 : 1, 0], postureLabel: "Pion (twarz)" };
    }
    if (mode === "horizontal") {
      return { refVec: [0, 0, currentUp[2] < -0.2 ? -1 : 1], postureLabel: "Poziom (kozetka)" };
    }
    // Tryb AUTO: jeśli telefon jest uniesiony powyżej ~42° (|uy| >= |uz| * 0.9), traktujemy jako PION do twarzy!
    if (Math.abs(currentUp[1]) >= Math.abs(currentUp[2]) * 0.9) {
      return {
        refVec: [0, currentUp[1] < 0 ? -1 : 1, 0],
        postureLabel: "Pion (twarz)",
      };
    }
    return {
      refVec: [0, 0, currentUp[2] < 0 ? -1 : 1],
      postureLabel: "Poziom (blat)",
    };
  }, [mode, customRef, currentUp]);

  if (!active) return null;

  const { rollDeg, pitchDeg, totalDeg } = computePlaneDeviation(currentUp, refVec);
  const clamp = (v: number) => Math.max(-30, Math.min(30, v));
  const dx = (clamp(rollDeg) / 30) * (size * 0.42);
  const dy = (clamp(pitchDeg) / 30) * (size * 0.42);
  const level = totalDeg <= tolDeg;

  const handleZeroHere = () => {
    setCustomRef(currentUp);
    setMode("custom");
  };

  const handleCycleMode = () => {
    if (mode === "custom") {
      setCustomRef(null);
      setMode("auto");
    } else if (mode === "auto") {
      setMode("vertical");
    } else if (mode === "vertical") {
      setMode("horizontal");
    } else {
      setMode("auto");
    }
  };

  return (
    <div className="pointer-events-auto absolute right-2.5 top-10 z-20 flex flex-col items-center gap-1 select-none">
      <div
        className="relative grid place-items-center rounded-full bg-black/65 ring-1 ring-white/30 backdrop-blur-md shadow-lg"
        style={{ width: size, height: size }}
        aria-label={`Poziom telefonu (${postureLabel}): ${level ? "prostopadle" : `odchylenie ${Math.round(totalDeg)} stopni`}`}
      >
        <div
          className={`absolute rounded-full border transition-colors ${
            level ? "border-emerald-400 bg-emerald-400/10" : "border-white/40"
          }`}
          style={{ width: size * 0.42, height: size * 0.42 }}
        />
        <div className="absolute h-px w-full bg-white/25" />
        <div className="absolute h-full w-px bg-white/25" />
        <div
          className={`relative h-3.5 w-3.5 rounded-full shadow ring-2 ring-black/40 transition-transform duration-75 ${
            level ? "bg-emerald-400" : "bg-amber-300"
          }`}
          style={{ transform: `translate(${dx}px, ${dy}px)` }}
        />
      </div>

      <span
        className={`rounded-full bg-black/70 px-2 py-0.5 text-[10px] font-semibold drop-shadow backdrop-blur-sm ${
          level ? "text-emerald-300 ring-1 ring-emerald-400/40" : "text-amber-200 ring-1 ring-amber-300/30"
        }`}
      >
        {level ? "Prostopadle ✓" : `Odchylenie ${Math.round(totalDeg)}°`}
      </span>

      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={handleZeroHere}
          title="Ustaw bieżący kąt trzymania telefonu jako idealnie prostopadły do skóry (0°)"
          className="rounded-full bg-black/75 px-2 py-0.5 text-[9px] font-semibold text-white ring-1 ring-white/30 hover:bg-emerald-600/80 active:scale-95"
        >
          ◎ Zeruj kąt
        </button>
        <button
          type="button"
          onClick={handleCycleMode}
          title="Przełącz płaszczyznę odniesienia poziomicy (Auto / Pion do twarzy / Poziom kozetka)"
          className="rounded-full bg-black/70 px-2 py-0.5 text-[9px] font-medium text-white/85 ring-1 ring-white/20 hover:bg-black/90 active:scale-95"
        >
          {postureLabel}
        </button>
      </div>
    </div>
  );
}

/** Przycisk aktywujący czujnik orientacji (wymagany na iOS). */
export function LevelPermissionButton({ onRequest }: { onRequest: () => void }) {
  return (
    <button
      type="button"
      onClick={onRequest}
      className="pointer-events-auto absolute right-3 top-10 z-20 rounded-full bg-black/75 px-3 py-1.5 text-[11px] font-semibold text-white ring-1 ring-white/35 hover:bg-black/90 shadow-md"
    >
      Włącz poziomicę 3D
    </button>
  );
}
