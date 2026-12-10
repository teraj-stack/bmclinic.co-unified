'use client';

import { useEffect, useRef } from 'react';

interface AcousticTriangularMeshProps {
  className?: string;
  /** Wave displacement amplitude in px (default 17) */
  amplitude?: number;
  /** 'touch-only' triggers resonance exclusively on pointerdown/touch; 'all' also emits on hover and timer */
  triggerMode?: 'touch-only' | 'all';
  /** Auto-emit interval range in ms when triggerMode === 'all' */
  autoEmitMs?: [number, number];
}

export default function AcousticTriangularMesh({
  className = '',
  amplitude = 17,
  triggerMode = 'touch-only',
  autoEmitMs = [1500, 3000],
}: AcousticTriangularMeshProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const section = canvas.parentElement || canvas;
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let W = 0;
    let H = 0;
    let dpr = 1;
    let spacing = 72;
    let cols = 0;
    let rows = 0;
    let bx: number[] = [];
    let by: number[] = [];
    let ph: number[] = [];

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = Math.max(1, Math.round(rect.width));
      H = Math.max(1, Math.round(rect.height));
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      spacing = Math.max(60, Math.min(96, W / 18));
      cols = Math.ceil(W / spacing) + 4;
      rows = Math.ceil(H / spacing) + 4;
      bx = [];
      by = [];
      ph = [];

      const ox = (W - (cols - 1) * spacing) / 2;
      const oy = (H - (rows - 1) * spacing) / 2;
      const jit = spacing * 0.22;

      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          bx.push(ox + i * spacing + (Math.random() * 2 - 1) * jit);
          by.push(oy + j * spacing + (Math.random() * 2 - 1) * jit);
          ph.push(Math.random() * Math.PI * 2);
        }
      }
    };

    build();
    window.addEventListener('resize', build, { passive: true });
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => build());
      ro.observe(canvas);
    }

    const idx = (i: number, j: number) => j * cols + i;

    const ripples: Array<{ x: number; y: number; t0: number; boost: number }> = [];
    const LIFE = 3.0;
    const SPEED = 0.42;
    const WAVELEN = 60;
    const MAXR = 7;

    const emit = (x: number, y: number, boost = 1) => {
      ripples.push({ x, y, t0: performance.now(), boost });
      if (ripples.length > MAXR) ripples.shift();
    };

    let nextAuto = 0;
    let lastMove = 0;
    let rafId = 0;
    let running = false;

    const ensureLoop = () => {
      if (running || reducedMotion) return;
      running = true;
      rafId = requestAnimationFrame(rafLoop);
    };

    const onMove = (e: PointerEvent) => {
      if (reducedMotion || triggerMode === 'touch-only') return;
      const now = performance.now();
      if (now - lastMove < 80) return;
      lastMove = now;
      const rect = canvas.getBoundingClientRect();
      emit(e.clientX - rect.left, e.clientY - rect.top, 1);
      ensureLoop();
    };

    const onDown = (e: PointerEvent) => {
      if (reducedMotion) return;
      const rect = canvas.getBoundingClientRect();
      emit(e.clientX - rect.left, e.clientY - rect.top, 1.35);
      ensureLoop();
    };

    if (triggerMode !== 'touch-only') {
      section.addEventListener('pointermove', onMove, { passive: true });
    }
    section.addEventListener('pointerdown', onDown, { passive: true });

    const draw = (now: number) => {
      const vr = canvas.getBoundingClientRect();
      if (vr.bottom < -150 || vr.top > (window.innerHeight || 800) + 150) return;

      const trav = Math.min(W, H);
      if (triggerMode !== 'touch-only' && !reducedMotion && now > nextAuto) {
        const [minMs, maxMs] = autoEmitMs;
        nextAuto = now + minMs + Math.random() * Math.max(100, maxMs - minMs);
        emit(Math.random() * W, Math.random() * H, 1);
      }

      for (let i = ripples.length - 1; i >= 0; i--) {
        if ((now - ripples[i].t0) / 1000 > LIFE) ripples.splice(i, 1);
      }

      ctx.clearRect(0, 0, W, H);
      const N = cols * rows;
      const dx = new Float32Array(N);
      const dy = new Float32Array(N);
      const glow = new Float32Array(N);
      const bt = now / 1000;
      const idleDrift = triggerMode === 'touch-only' || reducedMotion ? 0 : 1.1;

      for (let k = 0; k < N; k++) {
        let ax = idleDrift ? Math.sin(bt * 0.6 + ph[k]) * idleDrift : 0;
        let ay = idleDrift ? Math.cos(bt * 0.5 + ph[k] * 1.3) * idleDrift : 0;
        let g = 0;
        const nx = bx[k];
        const ny = by[k];

        for (let r = 0; r < ripples.length; r++) {
          const age = (now - ripples[r].t0) / 1000;
          const radius = age * SPEED * trav;
          const ddx = nx - ripples[r].x;
          const ddy = ny - ripples[r].y;
          const d = Math.sqrt(ddx * ddx + ddy * ddy) + 0.0001;
          const off = d - radius;
          if (Math.abs(off) < WAVELEN) {
            const env = Math.max(0, 1 - age / LIFE);
            const crest = Math.cos((off / WAVELEN) * Math.PI * 0.5);
            const w = crest * crest * env * ripples[r].boost;
            const disp = w * amplitude;
            ax += (ddx / d) * disp;
            ay += (ddy / d) * disp;
            g += w;
          }
        }
        dx[k] = ax;
        dy[k] = ay;
        glow[k] = g > 1 ? 1 : g;
      }

      // Triangular mesh strands (silver -> warm gold at acoustic wave crest)
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const k = idx(i, j);
          const x1 = bx[k] + dx[k];
          const y1 = by[k] + dy[k];
          const neigh: number[] = [];
          if (i < cols - 1) neigh.push(idx(i + 1, j));
          if (j < rows - 1) neigh.push(idx(i, j + 1));
          if (i < cols - 1 && j < rows - 1) neigh.push(idx(i + 1, j + 1));

          for (let n = 0; n < neigh.length; n++) {
            const m = neigh[n];
            const x2 = bx[m] + dx[m];
            const y2 = by[m] + dy[m];
            const gg = (glow[k] + glow[m]) * 0.5;
            const a = 0.065 + gg * 0.48;
            const R = Math.round(150 + gg * 66);
            const G = Math.round(158 + gg * 44);
            const B = Math.round(170 - gg * 26);
            ctx.strokeStyle = `rgba(${R},${G},${B},${a.toFixed(3)})`;
            ctx.lineWidth = 0.55 + gg * 1.55;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
          }
        }
      }

      // Nodes with luminous acoustic crest halo
      for (let k = 0; k < N; k++) {
        const g = glow[k];
        const x = bx[k] + dx[k];
        const y = by[k] + dy[k];
        if (g > 0.02) {
          const rr = 0.9 + g * 2.6;
          const grd = ctx.createRadialGradient(x, y, 0, x, y, rr * 4);
          grd.addColorStop(0, `rgba(228,226,210,${(0.52 * g + 0.05).toFixed(3)})`);
          grd.addColorStop(1, 'rgba(228,226,210,0)');
          ctx.fillStyle = grd;
          ctx.beginPath();
          ctx.arc(x, y, rr * 4, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = `rgba(198,204,198,${(0.09 + g * 0.76).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, 0.8 + g * 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const rafLoop = (now: number) => {
      draw(now);
      if (reducedMotion || (triggerMode === 'touch-only' && ripples.length === 0)) {
        running = false;
        return;
      }
      rafId = requestAnimationFrame(rafLoop);
    };

    // Draw initial calm mesh frame; in 'all' mode start continuous loop
    draw(performance.now());
    if (triggerMode !== 'touch-only' && !reducedMotion) {
      ensureLoop();
    }

    const onResizeRedraw = () => {
      build();
      draw(performance.now());
    };
    window.removeEventListener('resize', build);
    window.addEventListener('resize', onResizeRedraw, { passive: true });
    if (ro) {
      ro.disconnect();
      ro = new ResizeObserver(() => onResizeRedraw());
      ro.observe(canvas);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResizeRedraw);
      if (ro) ro.disconnect();
      section.removeEventListener('pointermove', onMove);
      section.removeEventListener('pointerdown', onDown);
    };
  }, [amplitude, triggerMode, autoEmitMs]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
