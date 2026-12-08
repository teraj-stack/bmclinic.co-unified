'use client';
import BioelectricWaitingRoomBadge from '@/components/pacjent/BioelectricWaitingRoomBadge';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Expand,
  Minimize2,
  Sparkles,
  Volume2,
  VolumeX,
  Wind,
} from 'lucide-react';

type RelaxModeId = 'rozladowanie' | 'spokoj' | 'wyciszenie';

interface RelaxModeConfig {
  id: RelaxModeId;
  label: string;
  shortLabel: string;
  subtitle: string;
  bgInner: string;
  bgOuter: string;
  primaryRgb: [number, number, number];
  secondaryRgb: [number, number, number];
  accentHex: string;
  baseSpeed: number;
  baseFreqHz: number;
  harmonyHz: number;
}

const RELAX_MODES: Record<RelaxModeId, RelaxModeConfig> = {
  rozladowanie: {
    id: 'rozladowanie',
    label: 'Rozładowanie',
    shortLabel: 'Rozładowanie',
    subtitle:
      'Dotykaj ekranu, aby rozproszyć napięcie przed wizytą — ciepłe impulsy zamieniają stres w łagodną falę.',
    bgInner: '#1a1109',
    bgOuter: '#060508',
    primaryRgb: [245, 184, 78],
    secondaryRgb: [232, 114, 92],
    accentHex: '#f5b84e',
    baseSpeed: 1.25,
    baseFreqHz: 174,
    harmonyHz: 261.63,
  },
  spokoj: {
    id: 'spokoj',
    label: 'Spokój',
    shortLabel: 'Spokój',
    subtitle:
      'Równowaga i miarowy rytm układu nerwowego — podążaj wzrokiem za spokojnym pulsem światła.',
    bgInner: '#08182a',
    bgOuter: '#03060d',
    primaryRgb: [86, 198, 255],
    secondaryRgb: [110, 154, 255],
    accentHex: '#56c6ff',
    baseSpeed: 0.85,
    baseFreqHz: 144,
    harmonyHz: 216,
  },
  wyciszenie: {
    id: 'wyciszenie',
    label: 'Wyciszenie',
    shortLabel: 'Wyciszenie',
    subtitle:
      'Głęboki, powolny rytm medytacyjny — pozwala wyciszyć myśli i oddech podczas oczekiwania w poczekalni.',
    bgInner: '#110d24',
    bgOuter: '#03030a',
    primaryRgb: [167, 139, 250],
    secondaryRgb: [96, 165, 250],
    accentHex: '#a78bfa',
    baseSpeed: 0.52,
    baseFreqHz: 128,
    harmonyHz: 192,
  },
};

interface BioNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: number;
  radius: number;
  charge: number;
}

interface RippleWave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

interface BreathPhase {
  label: string;
  hint: string;
  scale: number;
  remainingSec: number;
}

// 4s inhale -> 2s hold -> 6s slow exhale (12s total parasympathetic breathing cycle)
function computeBreathPhase(elapsedSec: number): BreathPhase {
  const cycle = 12;
  const t = ((elapsedSec % cycle) + cycle) % cycle;
  if (t < 4) {
    const p = t / 4;
    const eased = 0.5 - 0.5 * Math.cos(p * Math.PI);
    return {
      label: 'Wdech',
      hint: 'Powoli nabierz powietrza nosem',
      scale: 0.72 + eased * 0.42,
      remainingSec: Math.ceil(4 - t),
    };
  }
  if (t < 6) {
    return {
      label: 'Zatrzymaj',
      hint: 'Rozluźnij barki i szczękę',
      scale: 1.14,
      remainingSec: Math.ceil(6 - t),
    };
  }
  const p = (t - 6) / 6;
  const eased = 0.5 + 0.5 * Math.cos(p * Math.PI);
  return {
    label: 'Wydech',
    hint: 'Wypuść powietrze spokojnie i długo',
    scale: 0.72 + eased * 0.42,
    remainingSec: Math.ceil(12 - t),
  };
}

export default function BioRelaxCanvas() {
  const [modeId, setModeId] = useState<RelaxModeId>('spokoj');
  const [intensity, setIntensity] = useState<number>(68);
  const [tempo, setTempo] = useState<number>(55);
  const [breathGuide, setBreathGuide] = useState<boolean>(true);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [zenMode, setZenMode] = useState<boolean>(false);
  const [touchCount, setTouchCount] = useState<number>(0);
  const [breathState, setBreathState] = useState<BreathPhase>(() =>
    computeBreathPhase(0)
  );

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const nodesRef = useRef<BioNode[]>([]);
  const ripplesRef = useRef<RippleWave[]>([]);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
  const settingsRef = useRef({
    modeId,
    intensity,
    tempo,
    breathGuide,
    soundEnabled,
  });

  // Procedural Web Audio API synth (100% browser-native, zero external audio assets)
  const audioCtxRef = useRef<AudioContext | null>(null);
  const droneGainRef = useRef<GainNode | null>(null);
  const oscPrimaryRef = useRef<OscillatorNode | null>(null);
  const oscHarmonyRef = useRef<OscillatorNode | null>(null);

  useEffect(() => {
    settingsRef.current = {
      modeId,
      intensity,
      tempo,
      breathGuide,
      soundEnabled,
    };

    const mode = RELAX_MODES[modeId];
    if (audioCtxRef.current && oscPrimaryRef.current && oscHarmonyRef.current) {
      const now = audioCtxRef.current.currentTime;
      oscPrimaryRef.current.frequency.setTargetAtTime(mode.baseFreqHz, now, 0.35);
      oscHarmonyRef.current.frequency.setTargetAtTime(mode.harmonyHz, now, 0.35);
    }
    if (audioCtxRef.current && droneGainRef.current) {
      const now = audioCtxRef.current.currentTime;
      const targetGain = soundEnabled ? 0.035 + (intensity / 100) * 0.03 : 0.0001;
      droneGainRef.current.gain.setTargetAtTime(targetGain, now, 0.25);
    }
  }, [modeId, intensity, tempo, breathGuide, soundEnabled]);

  const stopAudio = useCallback(() => {
    if (audioCtxRef.current) {
      try {
        oscPrimaryRef.current?.stop();
        oscHarmonyRef.current?.stop();
        void audioCtxRef.current.close();
      } catch {
        // ignore audio teardown errors
      }
      audioCtxRef.current = null;
      droneGainRef.current = null;
      oscPrimaryRef.current = null;
      oscHarmonyRef.current = null;
    }
  }, []);

  const toggleSound = useCallback(() => {
    if (soundEnabled) {
      setSoundEnabled(false);
      stopAudio();
      return;
    }
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;

      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.value = 0.0001;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 520;

      const mode = RELAX_MODES[settingsRef.current.modeId];
      const osc1 = ctx.createOscillator();
      osc1.type = 'sine';
      osc1.frequency.value = mode.baseFreqHz;

      const osc2 = ctx.createOscillator();
      osc2.type = 'triangle';
      osc2.frequency.value = mode.harmonyHz;

      const osc2Gain = ctx.createGain();
      osc2Gain.gain.value = 0.3;

      osc1.connect(filter);
      osc2.connect(osc2Gain);
      osc2Gain.connect(filter);
      filter.connect(master);
      master.connect(ctx.destination);

      osc1.start();
      osc2.start();

      master.gain.setTargetAtTime(0.05, ctx.currentTime, 0.6);

      audioCtxRef.current = ctx;
      droneGainRef.current = master;
      oscPrimaryRef.current = osc1;
      oscHarmonyRef.current = osc2;
      setSoundEnabled(true);
    } catch {
      setSoundEnabled(false);
    }
  }, [soundEnabled, stopAudio]);

  const playTouchChime = useCallback((normalizedX: number) => {
    const ctx = audioCtxRef.current;
    if (!ctx || !settingsRef.current.soundEnabled) return;
    try {
      // Soft pentatonic intervals for calming tactile feedback
      const pentatonic = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25];
      const idx = Math.min(
        pentatonic.length - 1,
        Math.max(0, Math.floor(normalizedX * pentatonic.length))
      );
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(pentatonic[idx], now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.045, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.95);
    } catch {
      // ignore audio glitches
    }
  }, []);

  useEffect(() => {
    return () => {
      stopAudio();
    };
  }, [stopAudio]);

  const emitRipple = useCallback(
    (clientX: number, clientY: number, chime: boolean) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      ripplesRef.current.push({
        x,
        y,
        radius: 6,
        maxRadius: Math.min(rect.width, rect.height) * 0.42 + 90,
        alpha: 0.92,
      });
      if (ripplesRef.current.length > 14) {
        ripplesRef.current.shift();
      }

      // Gently energize nearby bio-nodes
      for (const node of nodesRef.current) {
        const dx = node.x - x;
        const dy = node.y - y;
        const dist = Math.hypot(dx, dy);
        if (dist < 220 && dist > 1) {
          const boost = (1 - dist / 220) * 0.95;
          node.charge = Math.min(1, node.charge + boost);
          node.vx += (dx / dist) * boost * 0.65;
          node.vy += (dy / dist) * boost * 0.65;
        }
      }

      if (chime) {
        setTouchCount((c) => c + 1);
        playTouchChime(rect.width > 0 ? x / rect.width : 0.5);
      }
    },
    [playTouchChime]
  );

  // Sync breathing UI label smoothly every 200ms when enabled
  useEffect(() => {
    if (!breathGuide) return;
    const start = performance.now();
    const timer = window.setInterval(() => {
      setBreathState(computeBreathPhase((performance.now() - start) / 1000));
    }, 200);
    return () => window.clearInterval(timer);
  }, [breathGuide]);

  // Main 60fps procedural bioenergetic canvas engine
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let paused = false;
    let lastTime = performance.now();
    let elapsed = 0;

    const initNodes = (w: number, h: number) => {
      const count = w < 640 ? 44 : 72;
      const arr: BioNode[] = [];
      for (let i = 0; i < count; i++) {
        arr.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.55,
          vy: (Math.random() - 0.5) * 0.55,
          phase: Math.random() * Math.PI * 2,
          radius: 1.8 + Math.random() * 2.4,
          charge: Math.random() * 0.35,
        });
      }
      nodesRef.current = arr;
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(300, Math.floor(rect.width));
      height = Math.max(420, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (nodesRef.current.length === 0) {
        initNodes(width, height);
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const onVisibility = () => {
      paused = document.hidden;
      if (!paused) {
        lastTime = performance.now();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    const render = (now: number) => {
      rafId = window.requestAnimationFrame(render);
      if (paused) return;

      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const { modeId: activeMode, intensity: intVal, tempo: tmpVal, breathGuide: showBreath } =
        settingsRef.current;
      const cfg = RELAX_MODES[activeMode];
      const speedFactor =
        (reducedMotion ? 0.25 : 1) * cfg.baseSpeed * (0.35 + (tmpVal / 100) * 1.35);
      const powerFactor = 0.35 + (intVal / 100) * 0.95;

      elapsed += dt * speedFactor;

      const [r1, g1, b1] = cfg.primaryRgb;
      const [r2, g2, b2] = cfg.secondaryRgb;
      const cx = width * 0.5;
      const cy = height * 0.46;

      // 1. Deep radial backdrop
      const bgGrad = ctx.createRadialGradient(
        cx,
        cy,
        20,
        cx,
        cy,
        Math.max(width, height) * 0.78
      );
      bgGrad.addColorStop(0, cfg.bgInner);
      bgGrad.addColorStop(1, cfg.bgOuter);
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // 2. Soft harmonic interference ribbons
      const breath = showBreath ? computeBreathPhase(now / 1000) : null;
      const breathMod = breath ? breath.scale : 0.92 + Math.sin(elapsed * 0.85) * 0.1;

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let wIdx = 0; wIdx < 3; wIdx++) {
        ctx.beginPath();
        const yBase = cy + (wIdx - 1) * (height * 0.085);
        const amp = (18 + wIdx * 11) * powerFactor * breathMod;
        for (let x = 0; x <= width; x += 24) {
          const norm = x / width;
          const envelope = Math.sin(norm * Math.PI);
          const y =
            yBase +
            Math.sin(norm * 6.2 + elapsed * (1.1 + wIdx * 0.25) + wIdx * 1.4) *
              amp *
              envelope +
            Math.cos(norm * 11 - elapsed * 0.7) * (amp * 0.28) * envelope;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle =
          wIdx % 2 === 0
            ? `rgba(${r1},${g1},${b1},${0.13 * powerFactor})`
            : `rgba(${r2},${g2},${b2},${0.11 * powerFactor})`;
        ctx.lineWidth = 1.6 + wIdx * 0.5;
        ctx.stroke();
      }

      // 3. Central luminous bioenergetic orb synchronized with breath
      const orbRadius = Math.min(width, height) * 0.16 * breathMod;
      const orbGrad = ctx.createRadialGradient(
        cx,
        cy,
        orbRadius * 0.08,
        cx,
        cy,
        orbRadius * 2.1
      );
      orbGrad.addColorStop(0, `rgba(${r1},${g1},${b1},${0.36 * powerFactor})`);
      orbGrad.addColorStop(0.45, `rgba(${r2},${g2},${b2},${0.15 * powerFactor})`);
      orbGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = orbGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, orbRadius * 2.1, 0, Math.PI * 2);
      ctx.fill();

      // Subtle geometric breathing ring
      if (showBreath) {
        ctx.beginPath();
        ctx.arc(cx, cy, orbRadius * 0.92, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${r1},${g1},${b1},${0.45 * powerFactor})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(cx, cy, orbRadius * 1.18, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${r2},${g2},${b2},${0.2 * powerFactor})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // 4. Update & draw organic bio-nodes and synaptic connections
      const nodes = nodesRef.current;
      const linkDist = width < 640 ? 125 : 155;
      const ptr = pointerRef.current;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.phase += dt * (1.2 + speedFactor * 0.8);
        n.charge = Math.max(0, n.charge - dt * 0.42);

        // Gentle orbital drift around center
        const toCx = (cx - n.x) * 0.000045;
        const toCy = (cy - n.y) * 0.000045;
        n.vx = (n.vx + toCx + Math.cos(n.phase) * 0.012) * 0.988;
        n.vy = (n.vy + toCy + Math.sin(n.phase) * 0.012) * 0.988;

        if (ptr.active) {
          const dx = ptr.x - n.x;
          const dy = ptr.y - n.y;
          const d = Math.hypot(dx, dy);
          if (d < 170 && d > 8) {
            n.vx += (dx / d) * 0.045;
            n.vy += (dy / d) * 0.045;
            n.charge = Math.min(1, n.charge + dt * 1.3);
          }
        }

        n.x += n.vx * (1 + speedFactor * 0.65);
        n.y += n.vy * (1 + speedFactor * 0.65);

        if (n.x < -20) n.x = width + 20;
        if (n.x > width + 20) n.x = -20;
        if (n.y < -20) n.y = height + 20;
        if (n.y > height + 20) n.y = -20;
      }

      // Draw synaptic filaments
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            const closeness = 1 - dist / linkDist;
            const energy = Math.min(1, 0.25 + (a.charge + b.charge) * 0.6);
            const alpha = closeness * energy * 0.42 * powerFactor;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle =
              a.charge + b.charge > 0.55
                ? `rgba(${r1},${g1},${b1},${alpha})`
                : `rgba(${r2},${g2},${b2},${alpha * 0.85})`;
            ctx.lineWidth = 0.7 + (a.charge + b.charge) * 0.9;
            ctx.stroke();
          }
        }
      }

      // Draw luminous node cores
      for (const n of nodes) {
        const pulse = 0.7 + 0.3 * Math.sin(n.phase * 1.6);
        const rad = n.radius * (1 + n.charge * 1.1) * pulse;
        const glow = rad * 4.2;
        const ng = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, glow);
        ng.addColorStop(
          0,
          `rgba(255,255,255,${Math.min(0.95, (0.45 + n.charge * 0.5) * powerFactor)})`
        );
        ng.addColorStop(
          0.35,
          `rgba(${r1},${g1},${b1},${Math.min(0.8, (0.32 + n.charge * 0.48) * powerFactor)})`
        );
        ng.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = ng;
        ctx.beginPath();
        ctx.arc(n.x, n.y, glow, 0, Math.PI * 2);
        ctx.fill();
      }

      // 5. Interactive touch/click bio-ripples
      const activeRipples: RippleWave[] = [];
      for (const rp of ripplesRef.current) {
        rp.radius += dt * (150 + speedFactor * 90);
        rp.alpha = Math.max(0, 1 - rp.radius / rp.maxRadius);
        if (rp.alpha > 0.02) {
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${r1},${g1},${b1},${rp.alpha * 0.7 * powerFactor})`;
          ctx.lineWidth = 2.1 * rp.alpha + 0.6;
          ctx.stroke();
          activeRipples.push(rp);
        }
      }
      ripplesRef.current = activeRipples;

      ctx.restore();
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  const activeConfig = RELAX_MODES[modeId];

  return (
    <div
      ref={containerRef}
      className={
        zenMode
          ? 'fixed inset-0 z-50 h-screen w-screen overflow-hidden bg-[#03060d] text-white select-none'
          : 'relative h-[calc(100vh-76px)] min-h-[640px] w-full overflow-hidden bg-[#03060d] text-white select-none'
      }
    >
      {/* Full-bleed interactive canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full touch-none cursor-crosshair"
        aria-label="Interaktywne pole bioenergetyczne do relaksacji w poczekalni BM Clinic"
        onPointerDown={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          pointerRef.current = {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
            active: true,
          };
          emitRipple(e.clientX, e.clientY, true);
        }}
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          pointerRef.current.x = e.clientX - rect.left;
          pointerRef.current.y = e.clientY - rect.top;
          if (pointerRef.current.active && Math.random() < 0.16) {
            emitRipple(e.clientX, e.clientY, false);
          }
        }}
        onPointerUp={() => {
          pointerRef.current.active = false;
        }}
        onPointerLeave={() => {
          pointerRef.current.active = false;
        }}
      />

      {/* Top HUD bar */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex flex-wrap items-center justify-between gap-3 p-4 sm:p-6">
        <div className="pointer-events-auto flex items-center gap-2.5">
          {!zenMode && (
            <Link
              href="/strefa-pacjenta"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/45 px-3.5 py-2 text-xs font-medium text-white/90 backdrop-blur-md transition hover:border-white/35 hover:bg-black/65 no-underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Strefa Pacjenta</span>
            </Link>
          )}
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-3.5 py-2 text-xs font-medium text-white/90 backdrop-blur-md">
            <Sparkles
              className="h-3.5 w-3.5"
              style={{ color: activeConfig.accentHex }}
            />
            <span>BM Clinic · Strefa Spokoju w Poczekalni</span>
          </div>
          <BioelectricWaitingRoomBadge variant="hud" />
        </div>

        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => setBreathGuide((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium backdrop-blur-md transition ${
              breathGuide
                ? 'border-sky-300/45 bg-sky-500/20 text-white'
                : 'border-white/15 bg-black/45 text-white/75 hover:border-white/35'
            }`}
            aria-pressed={breathGuide}
          >
            <Wind className="h-3.5 w-3.5" />
            <span>Oddech 4-2-6</span>
          </button>

          <button
            type="button"
            onClick={toggleSound}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium backdrop-blur-md transition ${
              soundEnabled
                ? 'border-emerald-300/45 bg-emerald-500/20 text-white'
                : 'border-white/15 bg-black/45 text-white/75 hover:border-white/35'
            }`}
            aria-pressed={soundEnabled}
            title="Kojący dźwięk (zalecane słuchawki w poczekalni)"
          >
            {soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">
              {soundEnabled ? 'Dźwięk wł.' : 'Dźwięk (słuchawki)'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setZenMode((z) => !z)}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/45 px-3.5 py-2 text-xs font-medium text-white/85 backdrop-blur-md transition hover:border-white/35 hover:bg-black/65"
            aria-label={zenMode ? 'Wyjdź z pełnego ekranu' : 'Tryb pełnoekranowy'}
          >
            {zenMode ? (
              <Minimize2 className="h-3.5 w-3.5" />
            ) : (
              <Expand className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">
              {zenMode ? 'Zamknij' : 'Pełny ekran'}
            </span>
          </button>
        </div>
      </div>

      {/* Central breathing guide cue (non-blocking pointer events) */}
      {breathGuide && (
        <div className="pointer-events-none absolute inset-x-0 top-[46%] z-10 -translate-y-1/2 text-center">
          <div className="inline-flex flex-col items-center gap-1 px-4">
            <span
              className="text-xs font-semibold uppercase tracking-[0.26em] opacity-85"
              style={{ color: activeConfig.accentHex }}
            >
              {breathState.label} · {breathState.remainingSec}s
            </span>
            <span className="text-xs sm:text-sm font-light text-white/75 drop-shadow">
              {breathState.hint}
            </span>
          </div>
        </div>
      )}

      {/* Bottom tactile glass control dock */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-col items-center gap-2.5 p-4 sm:p-6">
        <div className="pointer-events-auto w-full max-w-xl rounded-3xl border border-white/15 bg-black/50 p-4 sm:p-5 shadow-[0_20px_50px_rgba(0,0,0,0.55)] backdrop-blur-xl">
          {/* Mode selector */}
          <div
            className="grid grid-cols-3 gap-2"
            role="tablist"
            aria-label="Tryb relaksacji"
          >
            {(Object.values(RELAX_MODES) as RelaxModeConfig[]).map((m) => {
              const active = m.id === modeId;
              return (
                <button
                  key={m.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setModeId(m.id)}
                  className={`relative rounded-2xl px-3 py-2.5 text-xs sm:text-sm font-medium tracking-wide transition ${
                    active
                      ? 'bg-white/14 text-white shadow-inner'
                      : 'bg-white/[0.03] text-white/65 hover:bg-white/[0.08] hover:text-white'
                  }`}
                >
                  <span>{m.shortLabel}</span>
                  <span
                    className="mx-auto mt-1.5 block h-0.5 w-10 rounded-full transition-opacity"
                    style={{
                      backgroundColor: m.accentHex,
                      opacity: active ? 1 : 0.15,
                    }}
                  />
                </button>
              );
            })}
          </div>

          <p className="mt-3 text-center text-xs leading-relaxed text-white/75">
            {activeConfig.subtitle}
          </p>

          {/* Sliders */}
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="flex flex-col gap-1.5 text-[11px] uppercase tracking-[0.14em] text-white/70">
              <span className="flex items-center justify-between">
                <span>Moc pola</span>
                <span className="font-mono text-white/90">{intensity}%</span>
              </span>
              <input
                type="range"
                min={20}
                max={100}
                value={intensity}
                onChange={(e) => setIntensity(Number(e.target.value))}
                className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-sky-300"
              />
            </label>

            <label className="flex flex-col gap-1.5 text-[11px] uppercase tracking-[0.14em] text-white/70">
              <span className="flex items-center justify-between">
                <span>Tempo fali</span>
                <span className="font-mono text-white/90">{tempo}%</span>
              </span>
              <input
                type="range"
                min={20}
                max={100}
                value={tempo}
                onChange={(e) => setTempo(Number(e.target.value))}
                className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-sky-300"
              />
            </label>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-2.5 text-[11px] text-white/55">
            <span>
              Dotknij lub przesuń palcem po ekranie, aby wysłać falę ukojenia
              {touchCount > 0 ? ` · Impulsy: ${touchCount}` : ''}
            </span>
            <span>Narzędzie relaksacyjne · nie stanowi wyrobu medycznego</span>
          </div>
        </div>
      </div>
    </div>
  );
}
