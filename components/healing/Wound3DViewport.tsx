'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Camera, RefreshCw, Rotate3d } from 'lucide-react';
import type { Wound3DModelResult } from '@/lib/woundVolumetry3D';

export type Render3DMode = 'both' | 'pointcloud' | 'mesh';
type SurfaceColorMode = 'depth' | 'rgb';

function depthToRgb(depthMm: number, maxRef = 8): [number, number, number] {
  if (depthMm < -0.35) return [168, 85, 247]; // fiolet: wypukłość / obrzęk ponad ZERO
  if (depthMm <= 0.35) return [56, 189, 248]; // błękit: zdrowa skóra (punkt ZERO)
  const t = Math.max(0, Math.min(1, depthMm / Math.max(2, maxRef)));
  if (t < 0.35) {
    const s = t / 0.35;
    return [Math.round(56 + s * 194), Math.round(189 + s * 15), Math.round(248 - s * 220)];
  }
  if (t < 0.7) {
    const s = (t - 0.35) / 0.35;
    return [Math.round(250 - s * 12), Math.round(204 - s * 130), Math.round(28 + s * 24)];
  }
  const s = (t - 0.7) / 0.3;
  return [Math.round(238 - s * 36), Math.round(74 - s * 52), Math.round(52 + s * 30)];
}

interface Wound3DViewportProps {
  model: Wound3DModelResult | null;
  renderMode: Render3DMode;
  showZeroSurface: boolean;
  onChangeRenderMode?: (mode: Render3DMode) => void;
  onToggleZeroSurface?: (show: boolean) => void;
  compact?: boolean;
  tightMobile?: boolean;
  darkTheme?: boolean;
  livePreview?: boolean;
  scanQualityBadge?: { state: 'ready' | 'warning' | 'blocked'; text: string };
  onRequestCamera?: () => void;
  onRequestDepthSender?: () => void;
  depthLoading?: boolean;
}

/**
 * Przestrzenny widok 3D na HTML5 Canvas (bez ryzyka awarii WebGL na iOS Safari).
 * - Automatyczne centrowanie 3D (X, Y, Z) bez opadania siatki w dół
 * - Oświetlenie kierunkowe normalnych trójkątów (Lambert 3D)
 * - Rama przestrzenna 3D z osiami X / Y / Z (mm)
 * - Przełącznik: Chmura punktów | Siatka trójkątna | Oba | Punkt ZERO | Mapa głębokości / Kolor RGB
 */
export default function Wound3DViewport({
  model,
  renderMode,
  showZeroSurface,
  onChangeRenderMode,
  onToggleZeroSurface,
  compact = false,
  tightMobile = false,
  darkTheme = false,
  livePreview = false,
  scanQualityBadge,
  onRequestCamera,
  onRequestDepthSender,
  depthLoading = false,
}: Wound3DViewportProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [yaw, setYaw] = useState(-0.56);
  const [pitch, setPitch] = useState(0.54);
  const [zoom, setZoom] = useState(1.0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [colorMode, setColorMode] = useState<SurfaceColorMode>('depth');
  const dragRef = useRef<{ active: boolean; x: number; y: number }>({ active: false, x: 0, y: 0 });

  useEffect(() => {
    if (!autoRotate) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      if (!dragRef.current.active) {
        setYaw((y) => y + dt * 0.26);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [autoRotate]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    // Tło ciemnogranatowe laboratoryjne (skaner 3D LiDAR)
    const bg = ctx.createRadialGradient(W * 0.5, H * 0.45, 20, W * 0.5, H * 0.5, W * 0.72);
    bg.addColorStop(0, '#10243d');
    bg.addColorStop(1, '#050b14');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    const cosP = Math.cos(pitch);
    const sinP = Math.sin(pitch);

    const patchSpan = model ? Math.max(40, model.patchWidthMm, model.patchHeightMm) : 70;
    const half = patchSpan / 2;
    const scaleBase = (Math.min(W, H) * 0.54 * zoom) / patchSpan;

    // Prawoskrętna projekcja 3D: +Z skierowane w GÓRĘ (ku kamerze), -Z w GŁĄB (ubytek)
    const project = (xMm: number, yMm: number, zMm: number) => {
      const rx = xMm * cosY - yMm * sinY;
      const ry = xMm * sinY + yMm * cosY;
      // Obrót pitch wokół osi X: +Z idzie w górę ekranu (mniejsze sy)
      const camY = ry * sinP - zMm * cosP;
      const camDepth = ry * cosP + zMm * sinP;
      const persp = 480 / Math.max(120, 480 - camDepth);
      return {
        sx: W * 0.5 + rx * scaleBase * persp,
        sy: H * 0.53 + camY * scaleBase * persp,
        depth: camDepth,
        persp,
      };
    };

    // Pomocnicza funkcja rysowania przestrzennej ramki 3D + osi X / Y / Z (mm)
    const drawAxesAndFloor = (zFloor: number, zTop: number) => {
      const c00 = project(-half, -half, zFloor);
      const c10 = project(half, -half, zFloor);
      const c11 = project(half, half, zFloor);
      const c01 = project(-half, half, zFloor);

      // Podstawa pomiarowa 3D (płaska siatka odniesienia na spodzie bryły)
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.18)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(c00.sx, c00.sy);
      ctx.lineTo(c10.sx, c10.sy);
      ctx.lineTo(c11.sx, c11.sy);
      ctx.lineTo(c01.sx, c01.sy);
      ctx.closePath();
      ctx.stroke();

      // Pionowe narożniki sześcianu pomiarowego 3D
      const corners: Array<[number, number]> = [
        [-half, -half],
        [half, -half],
        [half, half],
        [-half, half],
      ];
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.22)';
      ctx.setLineDash([3, 3]);
      for (const [cx, cy] of corners) {
        const b = project(cx, cy, zFloor);
        const t = project(cx, cy, zTop);
        ctx.beginPath();
        ctx.moveTo(b.sx, b.sy);
        ctx.lineTo(t.sx, t.sy);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // Osie X (czerwona), Y (zielona), Z (błękitna) od narożnika (-half, -half, zFloor)
      const o = project(-half, -half, zFloor);
      const ax = project(-half + patchSpan * 0.34, -half, zFloor);
      const ay = project(-half, -half + patchSpan * 0.34, zFloor);
      const az = project(-half, -half, zTop + 4);

      const drawAxis = (end: { sx: number; sy: number }, color: string, label: string) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(o.sx, o.sy);
        ctx.lineTo(end.sx, end.sy);
        ctx.stroke();
        ctx.font = '700 9.5px ui-sans-serif, system-ui, sans-serif';
        ctx.fillStyle = color;
        ctx.fillText(label, end.sx + 3, end.sy + 3);
      };
      drawAxis(ax, '#f87171', `X (${Math.round(patchSpan)} mm)`);
      drawAxis(ay, '#34d399', 'Y');
      drawAxis(az, '#38bdf8', 'Z (+góra)');
    };

    // Stan oczekiwania (brak realnych danych): płaska, wycentrowana siatka referencyjna Z = 0 mm
    if (!model) {
      drawAxesAndFloor(-8, 8);
      const N = 13;
      const pts: Array<{ sx: number; sy: number; persp: number }> = [];
      for (let gy = 0; gy < N; gy++) {
        for (let gx = 0; gx < N; gx++) {
          const xMm = -half + (gx / (N - 1)) * patchSpan;
          const yMm = -half + (gy / (N - 1)) * patchSpan;
          pts.push(project(xMm, yMm, 0));
        }
      }

      if (renderMode === 'mesh' || renderMode === 'both') {
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.30)';
        ctx.lineWidth = 0.75;
        for (let gy = 0; gy < N - 1; gy++) {
          for (let gx = 0; gx < N - 1; gx++) {
            const a = pts[gy * N + gx];
            const b = pts[gy * N + gx + 1];
            const c = pts[(gy + 1) * N + gx + 1];
            const d = pts[(gy + 1) * N + gx];
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.lineTo(c.sx, c.sy);
            ctx.closePath();
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(c.sx, c.sy);
            ctx.lineTo(d.sx, d.sy);
            ctx.closePath();
            ctx.stroke();
          }
        }
      }

      if (renderMode === 'pointcloud' || renderMode === 'both') {
        for (const p of pts) {
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, 1.8 * Math.min(1.3, p.persp), 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(125, 211, 252, 0.68)';
          ctx.fill();
        }
      }

      ctx.font = '600 10.5px ui-sans-serif, system-ui, sans-serif';
      ctx.fillStyle = 'rgba(186, 230, 253, 0.92)';
      ctx.fillText(
        `Scena 3D (Z = 0 mm) · Tryb: ${
          renderMode === 'mesh'
            ? 'Siatka trójkątna (Mesh)'
            : renderMode === 'pointcloud'
              ? 'Chmura punktów (LiDAR)'
              : 'Chmura + Siatka trójkątna'
        }`,
        12,
        20
      );
      ctx.fillStyle = 'rgba(148, 163, 184, 0.88)';
      ctx.fillText('Brak aktywnego skanu — uruchom kamerę lub wczytaj surowy skan DepthSender.', 12, H - 12);
      return;
    }

    // Wycentruj model w osi Z wokół mediany/średniej zZeroMm, aby nigdy nie „opadał” w dół ekranu
    const N = model.gridSize;
    let sumZ0 = 0;
    for (let i = 0; i < model.points.length; i++) sumZ0 += model.points[i].zZeroMm;
    const meanZ0 = sumZ0 / Math.max(1, model.points.length);

    // Skalowanie reliefu: przy prawdziwym DepthSender (duży zakres Z w mm) zachowujemy proporcje 1:1;
    // przy drobnych ubytkach (<12 mm) delikatnie podbijamy tylko różnicę (defectDepthMm), bez wyginania całej płaszczyzny
    let minVisZ = Infinity;
    let maxVisZ = -Infinity;
    const visActual = model.points.map((p) => {
      const zZeroCentered = p.zZeroMm - meanZ0;
      const reliefGain = model.source === 'iphone_depthsender_lidar' ? 1.0 : 1.55;
      const zVis = zZeroCentered - p.defectDepthMm * reliefGain;
      if (zVis < minVisZ) minVisZ = zVis;
      if (zVis > maxVisZ) maxVisZ = zVis;
      return { x: p.xMm, y: p.yMm, z: zVis, zZero: zZeroCentered };
    });

    const zFloor = Math.min(-6, minVisZ - 2);
    const zTop = Math.max(6, maxVisZ + 2);
    drawAxesAndFloor(zFloor, zTop);

    const projectedActual = visActual.map((v) => project(v.x, v.y, v.z));
    const projectedZero = visActual.map((v) => project(v.x, v.y, v.zZero));

    // Kierunek światła 3D dla cieniowania normalnych (Lambertian shading)
    const lx = 0.42;
    const ly = -0.36;
    const lz = 0.83;

    // 1. SIATKA TRÓJKĄTNA (Triangular Mesh) z prawdziwym cieniowaniem 3D normalnych
    if (renderMode === 'mesh' || renderMode === 'both') {
      const tris: Array<{
        a: number;
        b: number;
        c: number;
        depth: number;
        avgDefect: number;
        shade: number;
        rgb: [number, number, number];
      }> = [];

      const pushTri = (a: number, b: number, c: number) => {
        const va = visActual[a];
        const vb = visActual[b];
        const vc = visActual[c];
        // Wektor normalny trójkąta: (vb - va) × (vc - va)
        const ux = vb.x - va.x, uy = vb.y - va.y, uz = vb.z - va.z;
        const vx = vc.x - va.x, vy = vc.y - va.y, vz = vc.z - va.z;
        let nx = uy * vz - uz * vy;
        let ny = uz * vx - ux * vz;
        let nz = ux * vy - uy * vx;
        if (nz < 0) {
          nx = -nx;
          ny = -ny;
          nz = -nz;
        }
        const nLen = Math.hypot(nx, ny, nz) || 1;
        const ndotl = Math.max(0, (nx * lx + ny * ly + nz * lz) / nLen);
        const shade = 0.42 + 0.68 * ndotl;

        const d = (projectedActual[a].depth + projectedActual[b].depth + projectedActual[c].depth) / 3;
        const avgDefect =
          (model.points[a].defectDepthMm + model.points[b].defectDepthMm + model.points[c].defectDepthMm) / 3;

        const rgb: [number, number, number] =
          colorMode === 'rgb'
            ? [
                Math.round((model.points[a].r + model.points[b].r + model.points[c].r) / 3),
                Math.round((model.points[a].g + model.points[b].g + model.points[c].g) / 3),
                Math.round((model.points[a].b + model.points[b].b + model.points[c].b) / 3),
              ]
            : depthToRgb(avgDefect, Math.max(4, model.maxDepthMm));

        tris.push({ a, b, c, depth: d, avgDefect, shade, rgb });
      };

      for (let gy = 0; gy < N - 1; gy++) {
        for (let gx = 0; gx < N - 1; gx++) {
          const i00 = gy * N + gx;
          const i10 = i00 + 1;
          const i01 = i00 + N;
          const i11 = i01 + 1;
          pushTri(i00, i10, i11);
          pushTri(i00, i11, i01);
        }
      }

      // Painter's algorithm (od najdalszych do najbliższych kamerze)
      tris.sort((u, v) => u.depth - v.depth);

      for (const t of tris) {
        const pa = projectedActual[t.a];
        const pb = projectedActual[t.b];
        const pc = projectedActual[t.c];
        const r = Math.min(255, Math.round(t.rgb[0] * t.shade));
        const g = Math.min(255, Math.round(t.rgb[1] * t.shade));
        const b = Math.min(255, Math.round(t.rgb[2] * t.shade));
        ctx.beginPath();
        ctx.moveTo(pa.sx, pa.sy);
        ctx.lineTo(pb.sx, pb.sy);
        ctx.lineTo(pc.sx, pc.sy);
        ctx.closePath();
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${renderMode === 'mesh' ? 0.88 : 0.62})`;
        ctx.fill();
        ctx.strokeStyle =
          colorMode === 'rgb'
            ? `rgba(186, 230, 253, ${renderMode === 'mesh' ? 0.36 : 0.22})`
            : `rgba(${Math.min(255, r + 40)}, ${Math.min(255, g + 40)}, ${Math.min(255, b + 40)}, ${renderMode === 'mesh' ? 0.72 : 0.42})`;
        ctx.lineWidth = renderMode === 'mesh' ? 0.85 : 0.55;
        ctx.stroke();
      }
    }

    // 2. KRZYWOLINIOWA POWIERZCHNIA ZERO (półprzezroczysta siatka zdrowej skóry)
    if (showZeroSurface) {
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.34)';
      ctx.lineWidth = 0.75;
      const step = 3;
      for (let gy = 0; gy < N; gy += step) {
        ctx.beginPath();
        for (let gx = 0; gx < N; gx++) {
          const p = projectedZero[gy * N + gx];
          if (gx === 0) ctx.moveTo(p.sx, p.sy);
          else ctx.lineTo(p.sx, p.sy);
        }
        ctx.stroke();
      }
      for (let gx = 0; gx < N; gx += step) {
        ctx.beginPath();
        for (let gy = 0; gy < N; gy++) {
          const p = projectedZero[gy * N + gx];
          if (gy === 0) ctx.moveTo(p.sx, p.sy);
          else ctx.lineTo(p.sx, p.sy);
        }
        ctx.stroke();
      }
    }

    // 3. CHMURA PUNKTÓW LiDAR
    if (renderMode === 'pointcloud' || renderMode === 'both') {
      const sortedPts = model.points
        .map((pt, idx) => ({ pt, idx, proj: projectedActual[idx] }))
        .sort((u, v) => u.proj.depth - v.proj.depth);

      for (const { pt, idx, proj } of sortedPts) {
        const [r, g, b] =
          colorMode === 'rgb'
            ? [pt.r, pt.g, pt.b]
            : depthToRgb(pt.defectDepthMm, Math.max(4, model.maxDepthMm));
        const radius = (pt.isWound ? 2.5 : 1.75) * Math.min(1.4, proj.persp);
        ctx.beginPath();
        ctx.arc(proj.sx, proj.sy, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${pt.isWound || colorMode === 'rgb' ? 0.96 : 0.76})`;
        ctx.fill();

        if (pt.isWound && pt.defectDepthMm > 0.8 && renderMode === 'pointcloud' && idx % 2 === 0) {
          const p0 = projectedZero[idx];
          ctx.beginPath();
          ctx.moveTo(p0.sx, p0.sy);
          ctx.lineTo(proj.sx, proj.sy);
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, 0.3)`;
          ctx.lineWidth = 0.75;
          ctx.stroke();
        }
      }
    }

    // Opis źródła i geometrii w górnym rogu canvasu (metryki mm³/mm/cm² wyświetlane poniżej jako ostry pasek Retina HUD)
    const sourceBadge =
      model.source === 'iphone_depthsender_lidar'
        ? 'LiDAR / TrueDepth (DepthSender mm)'
        : 'Relief 2.5D · Kamera';
    ctx.font = '600 10px ui-sans-serif, system-ui, sans-serif';
    ctx.fillStyle = 'rgba(226, 232, 240, 0.92)';
    ctx.fillText(
      `${sourceBadge} · ${N * N} pkt · ${(N - 1) * (N - 1) * 2} trójk.${livePreview ? ' · LIVE' : ''}`,
      10,
      17
    );
  }, [model, renderMode, showZeroSurface, yaw, pitch, zoom, livePreview, colorMode]);

  return (
    <div className="space-y-2">
      {/* Pasek przełączników trybu LiDAR (zawsze widoczny) */}
      {(onChangeRenderMode || onToggleZeroSurface) && (
        <div className="flex flex-wrap items-center gap-1.5">
          {onChangeRenderMode &&
            (
              [
                ['pointcloud', 'Chmura punktów (LiDAR)'],
                ['mesh', 'Siatka trójkątna (Mesh)'],
                ['both', 'Oba (Chmura + Siatka)'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => onChangeRenderMode(id)}
                className={`rounded-full px-2.5 py-1 text-[10.5px] font-bold cursor-pointer transition ${
                  renderMode === id
                    ? 'bg-sky-400 text-slate-950 shadow-sm'
                    : darkTheme
                      ? 'border border-[#486581]/70 bg-[#102a43]/85 text-slate-200 hover:bg-[#1b3a5c]'
                      : 'border border-indigo-200 bg-indigo-50/80 text-indigo-900 hover:bg-indigo-100'
                }`}
              >
                {label}
              </button>
            ))}

          <button
            type="button"
            onClick={() => setColorMode((c) => (c === 'depth' ? 'rgb' : 'depth'))}
            className={`rounded-full border px-2.5 py-1 text-[10.5px] font-bold cursor-pointer transition ${
              colorMode === 'rgb'
                ? 'border-amber-300 bg-amber-400 text-slate-950'
                : darkTheme
                  ? 'border-[#486581]/70 bg-[#102a43]/85 text-sky-200 hover:bg-[#1b3a5c]'
                  : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100'
            }`}
          >
            {colorMode === 'rgb' ? 'Kolor: RGB' : 'Kolor: Głębokość'}
          </button>

          {onToggleZeroSurface && (
            <label
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10.5px] font-bold cursor-pointer ${
                darkTheme
                  ? 'border-sky-400/45 bg-sky-500/15 text-sky-200'
                  : 'border-sky-200 bg-sky-50 text-sky-900'
              }`}
            >
              <input
                type="checkbox"
                checked={showZeroSurface}
                onChange={(e) => onToggleZeroSurface(e.target.checked)}
                className="accent-sky-500"
              />
              <span>Punkt ZERO</span>
            </label>
          )}
        </div>
      )}

      <div className="relative overflow-hidden rounded-2xl border border-[#334e68]/80 bg-[#050b14] shadow-inner">
        <canvas
          ref={canvasRef}
          width={640}
          height={tightMobile ? 280 : compact ? 320 : 380}
          onPointerDown={(e) => {
            dragRef.current = { active: true, x: e.clientX, y: e.clientY };
            setAutoRotate(false);
            (e.target as HTMLElement).setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (!dragRef.current.active) return;
            const dx = e.clientX - dragRef.current.x;
            const dy = e.clientY - dragRef.current.y;
            dragRef.current = { active: true, x: e.clientX, y: e.clientY };
            setYaw((v) => v + dx * 0.012);
            setPitch((v) => Math.max(-1.2, Math.min(1.45, v + dy * 0.01)));
          }}
          onPointerUp={() => {
            dragRef.current.active = false;
          }}
          className={`block w-full cursor-grab active:cursor-grabbing touch-none ${
            tightMobile
              ? 'h-[33dvh] min-h-[170px] max-h-[220px] sm:h-[245px] sm:max-h-none'
              : compact
                ? 'h-[220px] sm:h-[260px]'
                : 'h-[260px] sm:h-[320px]'
          }`}
        />

        {/* Pigułka jednoznacznego statusu prawidłowości skanu (lewy górny róg canvasu 3D) */}
        {scanQualityBadge && (
          <div
            className={`pointer-events-none absolute left-2 top-6 max-w-[68%] truncate rounded-full border px-2.5 py-0.5 text-[10px] font-bold backdrop-blur-md ${
              scanQualityBadge.state === 'ready'
                ? 'border-emerald-400/75 bg-emerald-950/75 text-emerald-100'
                : scanQualityBadge.state === 'warning'
                  ? 'border-amber-300/75 bg-amber-950/75 text-amber-100'
                  : 'border-rose-400/75 bg-rose-950/75 text-rose-100'
            }`}
          >
            {scanQualityBadge.text}
          </div>
        )}

        {/* Przyciski sterowania widokiem 3D */}
        <div className="absolute right-2 top-2 flex items-center gap-1">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.8, Number((z + 0.15).toFixed(2))))}
            className="rounded-lg border border-white/20 bg-slate-900/80 px-2 py-1 text-[11px] font-bold text-white hover:bg-slate-800 cursor-pointer"
            title="Przybliż model 3D"
          >
            +
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.65, Number((z - 0.15).toFixed(2))))}
            className="rounded-lg border border-white/20 bg-slate-900/80 px-2 py-1 text-[11px] font-bold text-white hover:bg-slate-800 cursor-pointer"
            title="Oddal model 3D"
          >
            −
          </button>
          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[10.5px] font-bold cursor-pointer ${
              autoRotate
                ? 'border-cyan-400/70 bg-cyan-500/20 text-cyan-200'
                : 'border-white/20 bg-slate-900/80 text-slate-300'
            }`}
          >
            <Rotate3d className="h-3 w-3" />
            <span>{autoRotate ? 'Auto' : 'Obróć'}</span>
          </button>
        </div>

        {/* Ostry pasek kluczowych parametrów 3D ZAWSZE w widocznym kadrze (Objętość / Głębokość / Pole) */}
        {model && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 grid grid-cols-3 divide-x divide-sky-400/20 border-t border-sky-400/25 bg-[#050b14]/84 px-2 py-1.5 backdrop-blur-md text-center">
            <div className="px-1">
              <div className="text-[9px] uppercase tracking-wider text-sky-300/85 font-semibold">Objętość</div>
              <div className="font-mono text-[11px] sm:text-xs font-extrabold text-white leading-tight">
                {model.volumeMm3} <span className="text-[9.5px] font-semibold text-sky-200">mm³</span>
                <span className="hidden sm:inline text-[9.5px] text-slate-300"> ({model.volumeMl} ml)</span>
              </div>
            </div>
            <div className="px-1">
              <div className="text-[9px] uppercase tracking-wider text-rose-300/90 font-semibold">Głębokość</div>
              <div className="font-mono text-[11px] sm:text-xs font-extrabold text-white leading-tight">
                {model.maxDepthMm.toFixed(1)} <span className="text-[9.5px] font-semibold text-rose-200">mm</span>
                <span className="hidden sm:inline text-[9.5px] text-slate-300"> (śr. {model.meanDepthMm})</span>
              </div>
            </div>
            <div className="px-1">
              <div className="text-[9px] uppercase tracking-wider text-emerald-300/90 font-semibold">Otwarcie</div>
              <div className="font-mono text-[11px] sm:text-xs font-extrabold text-white leading-tight">
                {model.openAreaCm2.toFixed(1)} <span className="text-[9.5px] font-semibold text-emerald-200">cm²</span>
              </div>
            </div>
          </div>
        )}

        {/* Gdy nie ma jeszcze realnych danych 3D: akcje na wierzchu viewportu */}
        {!model && (onRequestCamera || onRequestDepthSender) && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-4">
            <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-sky-400/35 bg-[#071426]/88 px-3.5 py-2.5 backdrop-blur-md shadow-lg">
              {onRequestCamera && (
                <button
                  type="button"
                  onClick={onRequestCamera}
                  className="inline-flex items-center gap-1.5 rounded-full bg-sky-400 px-3.5 py-1.5 text-[11px] font-bold text-slate-950 hover:bg-sky-300 cursor-pointer"
                >
                  <Camera className="h-3.5 w-3.5" />
                  <span>Uruchom kamerę (Live 3D)</span>
                </button>
              )}
              {onRequestDepthSender && (
                <button
                  type="button"
                  onClick={onRequestDepthSender}
                  disabled={depthLoading}
                  className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/55 bg-slate-900/95 px-3.5 py-1.5 text-[11px] font-bold text-cyan-200 hover:bg-slate-800 cursor-pointer disabled:opacity-60"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${depthLoading ? 'animate-spin' : ''}`} />
                  <span>{depthLoading ? 'Pobieram…' : 'Wczytaj LiDAR (DepthSender)'}</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>
      {!tightMobile && (
        <p className={`text-[10.5px] ${darkTheme ? 'text-[#9fb3c8]' : 'text-[#524A72]'}`}>
          Przeciągnij po bryle, aby obracać osie X/Y/Z. Przełącz „Kolor: Głębokość / RGB”, aby porównać mapę milimetrową z teksturą z kamery.
        </p>
      )}
    </div>
  );
}
