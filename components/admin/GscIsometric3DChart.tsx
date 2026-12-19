'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Layers, Sparkles } from 'lucide-react';

export interface IsoDailyPoint {
  date: string;
  clicks: number;
  impressions: number;
  ctrPct: number;
  position: number;
}

export interface IsoQueryRow {
  query: string;
  clicks: number;
  impressions: number;
  ctrPct: number;
  position: number;
}

export interface IsoSpecialtyGroup {
  key: 'proktologia' | 'flebologia' | 'chirurgia' | 'estetyka';
  label: string;
  totalClicks: number;
  totalImpressions: number;
  devices: Array<{ device: string; clicks: number; impressions: number }>;
}

interface GscIsometric3DChartProps {
  dailyTrend: IsoDailyPoint[];
  topQueries: IsoQueryRow[];
  devicesBySpecialty: IsoSpecialtyGroup[];
  totalClicks: number;
  totalImpressions: number;
  avgCtrPct: number;
  avgPosition: number;
  confirmedVisits28d: number;
}

type LayerKey = 'all' | 'queries' | 'trend' | 'specialties';

interface HoverTarget {
  id: string;
  layer: 'queries' | 'trend' | 'specialties';
  title: string;
  subtitle: string;
  metrics: string;
  accent: string;
  sx: number;
  sy: number;
  r: number;
}

const W = 1260;
const H = 560;

// Clean isometric / oblique 2.5D projection matching Image 1's angled glass telemetry table
// u in [0..1] sweeps left-back -> right-front; v in [0..1] sweeps right-back -> left-front; z in [0..150] rises straight up
function isoProject(u: number, v: number, z = 0): { x: number; y: number } {
  const originX = 630;
  const originY = 122;
  const spanU = 515;
  const spanV = 475;
  const x = originX + (u - 0.5) * spanU * 1.04 - (v - 0.5) * spanV * 0.96;
  const y = originY + u * 184 + v * 168 - z;
  return { x, y };
}

function drawIsoPrism(
  ctx: CanvasRenderingContext2D,
  u: number,
  v: number,
  du: number,
  dv: number,
  height: number,
  topColor: string,
  leftColor: string,
  rightColor: string,
  glowColor: string,
  alpha: number,
  highlighted: boolean
) {
  const h = Math.max(3, height);
  // Base 4 corners (clockwise around isometric diamond: back, right, front, left)
  const bBack = isoProject(u, v, 0);
  const bRight = isoProject(u + du, v, 0);
  const bFront = isoProject(u + du, v + dv, 0);
  const bLeft = isoProject(u, v + dv, 0);

  // Top 4 corners raised by h
  const tBack = isoProject(u, v, h);
  const tRight = isoProject(u + du, v, h);
  const tFront = isoProject(u + du, v + dv, h);
  const tLeft = isoProject(u, v + dv, h);

  ctx.save();
  ctx.globalAlpha = alpha;

  // Soft floor neon glow footprint
  if (h > 6 || highlighted) {
    const fc = isoProject(u + du / 2, v + dv / 2, 0);
    const rg = ctx.createRadialGradient(fc.x, fc.y, 2, fc.x, fc.y, highlighted ? 42 : 28);
    rg.addColorStop(0, glowColor);
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.ellipse(fc.x, fc.y, highlighted ? 40 : 26, highlighted ? 20 : 13, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Left visible face (bLeft -> bFront -> tFront -> tLeft)
  ctx.beginPath();
  ctx.moveTo(bLeft.x, bLeft.y);
  ctx.lineTo(bFront.x, bFront.y);
  ctx.lineTo(tFront.x, tFront.y);
  ctx.lineTo(tLeft.x, tLeft.y);
  ctx.closePath();
  ctx.fillStyle = leftColor;
  ctx.fill();
  ctx.strokeStyle = highlighted ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.22)';
  ctx.lineWidth = highlighted ? 1.5 : 0.8;
  ctx.stroke();

  // Right visible face (bFront -> bRight -> tRight -> tFront)
  ctx.beginPath();
  ctx.moveTo(bFront.x, bFront.y);
  ctx.lineTo(bRight.x, bRight.y);
  ctx.lineTo(tRight.x, tRight.y);
  ctx.lineTo(tFront.x, tFront.y);
  ctx.closePath();
  ctx.fillStyle = rightColor;
  ctx.fill();
  ctx.strokeStyle = highlighted ? 'rgba(255,255,255,0.75)' : 'rgba(255,255,255,0.16)';
  ctx.lineWidth = highlighted ? 1.4 : 0.7;
  ctx.stroke();

  // Top illuminated cap (tBack -> tRight -> tFront -> tLeft)
  ctx.beginPath();
  ctx.moveTo(tBack.x, tBack.y);
  ctx.lineTo(tRight.x, tRight.y);
  ctx.lineTo(tFront.x, tFront.y);
  ctx.lineTo(tLeft.x, tLeft.y);
  ctx.closePath();
  ctx.fillStyle = highlighted ? '#ffffff' : topColor;
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.65)';
  ctx.lineWidth = highlighted ? 1.6 : 0.9;
  ctx.stroke();

  ctx.restore();
}

export default function GscIsometric3DChart({
  dailyTrend,
  topQueries,
  devicesBySpecialty,
  totalClicks,
  totalImpressions,
  avgCtrPct,
  avgPosition,
  confirmedVisits28d,
}: GscIsometric3DChartProps) {
  const [activeLayer, setActiveLayer] = useState<LayerKey>('all');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const queriesSlice = useMemo(() => topQueries.slice(0, 8), [topQueries]);
  const trendSlice = useMemo(() => dailyTrend.slice(-16), [dailyTrend]);

  const maxQueryImp = useMemo(
    () => Math.max(1, ...queriesSlice.map((q) => q.impressions)),
    [queriesSlice]
  );
  const maxTrendImp = useMemo(
    () => Math.max(1, ...trendSlice.map((d) => d.impressions)),
    [trendSlice]
  );
  const maxSpecSignal = useMemo(
    () =>
      Math.max(
        1,
        ...devicesBySpecialty.map((sp) => sp.totalImpressions + sp.totalClicks * 4)
      ),
    [devicesBySpecialty]
  );

  // Build interactive SVG hit targets matching exact 3D canvas geometry
  const hitTargets = useMemo<HoverTarget[]>(() => {
    const items: HoverTarget[] = [];

    // Lane 1 (Front-Left crimson/magenta prisms): Top Queries SEO
    const qCount = Math.max(queriesSlice.length, 6);
    for (let i = 0; i < queriesSlice.length; i++) {
      const q = queriesSlice[i];
      const u = 0.08 + (i / Math.max(1, qCount - 1)) * 0.36;
      const v = 0.68 + (i % 2) * 0.14;
      const h = Math.max(14, (q.impressions / maxQueryImp) * 116);
      const top = isoProject(u + 0.024, v + 0.032, h);
      items.push({
        id: `q-${i}`,
        layer: 'queries',
        title: `Zapytanie #${i + 1}: „${q.query}”`,
        subtitle: `Pozycja w Google: #${q.position} · CTR ${q.ctrPct}%`,
        metrics: `${q.impressions} wyśw. · ${q.clicks} kl.`,
        accent: '#ff1e56',
        sx: top.x,
        sy: top.y,
        r: 18,
      });
    }

    // Lane 2 (Center glowing 3D terrain wave): Last 16 days trend
    trendSlice.forEach((d, i) => {
      const u = 0.1 + (i / Math.max(1, trendSlice.length - 1)) * 0.8;
      const v = 0.44;
      const h = d.impressions > 0 ? 12 + (d.impressions / maxTrendImp) * 108 : 3;
      const top = isoProject(u, v, h);
      items.push({
        id: `t-${i}`,
        layer: 'trend',
        title: `Trend dzienny · ${d.date}`,
        subtitle: `Pozycja: ${d.position || '—'} · CTR: ${d.ctrPct}%`,
        metrics: `${d.impressions} wyśw. · ${d.clicks} kl.`,
        accent: '#ec4899',
        sx: top.x,
        sy: top.y,
        r: 15,
      });
    });

    // Lane 3 (Back-Right electric cyan prisms): 4 Specialties + Mobile/Desktop split
    devicesBySpecialty.forEach((sp, i) => {
      const u = 0.56 + (i / 3) * 0.32;
      const v = 0.14 + (i % 2) * 0.12;
      const sig = sp.totalImpressions + sp.totalClicks * 4;
      const h = sig > 0 ? 18 + (sig / maxSpecSignal) * 112 : 12;
      const top = isoProject(u + 0.03, v + 0.035, h);
      const mob = sp.devices.find((d) => d.device === 'MOBILE');
      const desk = sp.devices.find((d) => d.device === 'DESKTOP');
      items.push({
        id: `sp-${sp.key}`,
        layer: 'specialties',
        title: `Specjalizacja: ${sp.label}`,
        subtitle: `Mobile: ${mob?.impressions ?? 0} wyśw. · Desktop: ${desk?.impressions ?? 0} wyśw.`,
        metrics: `${sp.totalClicks} kl. · ${sp.totalImpressions} wyśw.`,
        accent: '#00e5ff',
        sx: top.x,
        sy: top.y,
        r: 22,
      });
    });

    return items;
  }, [queriesSlice, trendSlice, devicesBySpecialty, maxQueryImp, maxTrendImp, maxSpecSignal]);

  const activeHover = useMemo(
    () => hitTargets.find((t) => t.id === hoveredId) ?? null,
    [hitTargets, hoveredId]
  );

  // Render the oblique 2.5D isometric holographic glass deck on high-DPI Retina Canvas
  useEffect(() => {
    const draw = () => {
      const cv = canvasRef.current;
      const stage = stageRef.current;
      if (!cv || !stage) return;

      const rect = stage.getBoundingClientRect();
      if (rect.width < 20 || rect.height < 20) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(rect.width * dpr);
      cv.height = Math.round(rect.height * dpr);
      const ctx = cv.getContext('2d');
      if (!ctx) return;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, cv.width, cv.height);
      const scale = Math.min(rect.width / W, rect.height / H);
      const offsetX = (rect.width - W * scale) / 2;
      const offsetY = (rect.height - H * scale) / 2;
      ctx.setTransform(dpr * scale, 0, 0, dpr * scale, dpr * offsetX, dpr * offsetY);

      // 1) Oblique 3D Obsidian Glass Slab Deck (top + beveled front thickness)
      const c00 = isoProject(0, 0, 0);
      const c10 = isoProject(1, 0, 0);
      const c11 = isoProject(1, 1, 0);
      const c01 = isoProject(0, 1, 0);
      const thick = 22;

      // Ambient radial neon underglow underneath the floating angled deck
      ctx.save();
      const underLeft = ctx.createRadialGradient(340, 390, 10, 340, 390, 290);
      underLeft.addColorStop(0, 'rgba(255, 30, 86, 0.28)');
      underLeft.addColorStop(1, 'rgba(255, 30, 86, 0)');
      ctx.fillStyle = underLeft;
      ctx.fillRect(0, 0, W, H);

      const underRight = ctx.createRadialGradient(920, 370, 10, 920, 370, 310);
      underRight.addColorStop(0, 'rgba(0, 229, 255, 0.25)');
      underRight.addColorStop(1, 'rgba(0, 229, 255, 0)');
      ctx.fillStyle = underRight;
      ctx.fillRect(0, 0, W, H);

      // Front-left bevel slab wall (c01 -> c11)
      ctx.beginPath();
      ctx.moveTo(c01.x, c01.y);
      ctx.lineTo(c11.x, c11.y);
      ctx.lineTo(c11.x, c11.y + thick);
      ctx.lineTo(c01.x, c01.y + thick);
      ctx.closePath();
      const bevelL = ctx.createLinearGradient(c01.x, c01.y, c11.x, c11.y);
      bevelL.addColorStop(0, '#2a0a24');
      bevelL.addColorStop(1, '#10183a');
      ctx.fillStyle = bevelL;
      ctx.fill();
      ctx.strokeStyle = 'rgba(236, 72, 153, 0.45)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Front-right bevel slab wall (c11 -> c10)
      ctx.beginPath();
      ctx.moveTo(c11.x, c11.y);
      ctx.lineTo(c10.x, c10.y);
      ctx.lineTo(c10.x, c10.y + thick);
      ctx.lineTo(c11.x, c11.y + thick);
      ctx.closePath();
      const bevelR = ctx.createLinearGradient(c11.x, c11.y, c10.x, c10.y);
      bevelR.addColorStop(0, '#0d1a3d');
      bevelR.addColorStop(1, '#07243b');
      ctx.fillStyle = bevelR;
      ctx.fill();
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.48)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Top obsidian deck surface
      ctx.beginPath();
      ctx.moveTo(c00.x, c00.y);
      ctx.lineTo(c10.x, c10.y);
      ctx.lineTo(c11.x, c11.y);
      ctx.lineTo(c01.x, c01.y);
      ctx.closePath();
      const deckGrad = ctx.createLinearGradient(c01.x, c01.y, c10.x, c10.y);
      deckGrad.addColorStop(0, 'rgba(38, 10, 34, 0.94)');
      deckGrad.addColorStop(0.48, 'rgba(7, 13, 34, 0.96)');
      deckGrad.addColorStop(1, 'rgba(6, 26, 48, 0.94)');
      ctx.fillStyle = deckGrad;
      ctx.fill();

      // Glowing rim outline around the top deck
      const rimGrad = ctx.createLinearGradient(c01.x, c01.y, c10.x, c10.y);
      rimGrad.addColorStop(0, '#ff1e56');
      rimGrad.addColorStop(0.5, '#7c3aed');
      rimGrad.addColorStop(1, '#00e5ff');
      ctx.strokeStyle = rimGrad;
      ctx.lineWidth = 2;
      ctx.stroke();

      // 2) Perspective Isometric Gridlines on Deck Floor
      for (let i = 1; i < 10; i++) {
        const t = i / 10;
        const p1 = isoProject(t, 0, 0);
        const p2 = isoProject(t, 1, 0);
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.14)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      }
      for (let j = 1; j < 8; j++) {
        const t = j / 8;
        const p1 = isoProject(0, t, 0);
        const p2 = isoProject(1, t, 0);
        ctx.strokeStyle =
          j === 3 || j === 5 ? 'rgba(236, 72, 153, 0.28)' : 'rgba(148, 163, 184, 0.12)';
        ctx.lineWidth = j === 3 || j === 5 ? 1.2 : 1;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      }
      ctx.restore();

      // Draw back-to-front (painter's order: small v -> large v) so 3D overlapping is physically accurate!

      // 3) BACK-RIGHT LANE: 4 Sub-Specialties Electric Cyan / Cobalt 3D Prisms (v = 0.14..0.28)
      const specAlpha = activeLayer === 'all' || activeLayer === 'specialties' ? 1 : 0.2;
      devicesBySpecialty.forEach((sp, i) => {
        const u = 0.56 + (i / 3) * 0.32;
        const v = 0.14 + (i % 2) * 0.12;
        const sig = sp.totalImpressions + sp.totalClicks * 4;
        const h = sig > 0 ? 18 + (sig / maxSpecSignal) * 112 : 12;
        const isHov = hoveredId === `sp-${sp.key}`;

        // Outer translucent wireframe halo tower (exact Image 1 right-side holographic cyan buildings!)
        drawIsoPrism(
          ctx,
          u - 0.008,
          v - 0.008,
          0.076,
          0.086,
          h + 12,
          'rgba(0, 229, 255, 0.16)',
          'rgba(0, 229, 255, 0.08)',
          'rgba(37, 99, 235, 0.08)',
          'rgba(0, 229, 255, 0.32)',
          specAlpha * 0.7,
          false
        );

        drawIsoPrism(
          ctx,
          u,
          v,
          0.06,
          0.07,
          h,
          '#67e8f9',
          'rgba(0, 229, 255, 0.72)',
          'rgba(37, 99, 235, 0.78)',
          'rgba(0, 229, 255, 0.52)',
          specAlpha,
          isHov
        );
      });

      // 4) CENTER LANE: Sculpted 3D Extruded Translucent Neon Mountain Ribbon (Trend 28 dni: Impressions + Clicks)
      const trendAlpha = activeLayer === 'all' || activeLayer === 'trend' ? 1 : 0.18;
      if (trendSlice.length > 1) {
        ctx.save();
        ctx.globalAlpha = trendAlpha;

        // Rear depth ridge (v = 0.405) + Front ridge (v = 0.475) for true 3D volumetric wave thickness
        const impPts = trendSlice.map((d, i) => {
          const u = 0.1 + (i / (trendSlice.length - 1)) * 0.8;
          const h = d.impressions > 0 ? 14 + (d.impressions / maxTrendImp) * 108 : 3;
          return {
            backBase: isoProject(u, 0.405, 0),
            backTop: isoProject(u, 0.405, h),
            base: isoProject(u, 0.475, 0),
            top: isoProject(u, 0.475, h),
            d,
            i,
          };
        });

        // 4A) Rear dark-violet depth wall behind the 3D wave
        ctx.beginPath();
        ctx.moveTo(impPts[0].backBase.x, impPts[0].backBase.y);
        impPts.forEach((pt) => ctx.lineTo(pt.backTop.x, pt.backTop.y));
        ctx.lineTo(impPts[impPts.length - 1].backBase.x, impPts[impPts.length - 1].backBase.y);
        ctx.closePath();
        const rearWallGrad = ctx.createLinearGradient(0, 140, 0, 390);
        rearWallGrad.addColorStop(0, 'rgba(124, 58, 237, 0.44)');
        rearWallGrad.addColorStop(0.6, 'rgba(37, 99, 235, 0.22)');
        rearWallGrad.addColorStop(1, 'rgba(4, 7, 20, 0.04)');
        ctx.fillStyle = rearWallGrad;
        ctx.fill();

        // 4B) Glossy 3D slanted top surface ribbon connecting backTop -> frontTop
        for (let i = 0; i < impPts.length - 1; i++) {
          const a = impPts[i];
          const b = impPts[i + 1];
          const segT = i / Math.max(1, impPts.length - 2);
          ctx.beginPath();
          ctx.moveTo(a.backTop.x, a.backTop.y);
          ctx.lineTo(b.backTop.x, b.backTop.y);
          ctx.lineTo(b.top.x, b.top.y);
          ctx.lineTo(a.top.x, a.top.y);
          ctx.closePath();
          const topRibbonGrad = ctx.createLinearGradient(a.backTop.x, a.backTop.y, b.top.x, b.top.y);
          if (segT < 0.35) {
            topRibbonGrad.addColorStop(0, 'rgba(103, 232, 249, 0.85)');
            topRibbonGrad.addColorStop(1, 'rgba(59, 130, 246, 0.72)');
          } else if (segT < 0.7) {
            topRibbonGrad.addColorStop(0, 'rgba(167, 139, 250, 0.85)');
            topRibbonGrad.addColorStop(1, 'rgba(236, 72, 153, 0.78)');
          } else {
            topRibbonGrad.addColorStop(0, 'rgba(244, 114, 182, 0.88)');
            topRibbonGrad.addColorStop(1, 'rgba(255, 30, 86, 0.82)');
          }
          ctx.fillStyle = topRibbonGrad;
          ctx.fill();
        }

        // 4C) Front translucent luminous 3D glass curtain fading down to the isometric floor
        ctx.beginPath();
        ctx.moveTo(impPts[0].base.x, impPts[0].base.y);
        impPts.forEach((pt) => ctx.lineTo(pt.top.x, pt.top.y));
        ctx.lineTo(impPts[impPts.length - 1].base.x, impPts[impPts.length - 1].base.y);
        ctx.closePath();
        const curtainGrad = ctx.createLinearGradient(
          impPts[0].top.x,
          impPts[0].top.y - 30,
          impPts[impPts.length - 1].base.x,
          impPts[impPts.length - 1].base.y
        );
        curtainGrad.addColorStop(0, 'rgba(0, 229, 255, 0.48)');
        curtainGrad.addColorStop(0.35, 'rgba(59, 130, 246, 0.42)');
        curtainGrad.addColorStop(0.7, 'rgba(236, 72, 153, 0.46)');
        curtainGrad.addColorStop(1, 'rgba(255, 30, 86, 0.24)');
        ctx.fillStyle = curtainGrad;
        ctx.fill();

        // Vertical luminous rib stems along peaks for crisp 3D elevation reading
        impPts.forEach((pt) => {
          if (pt.d.impressions <= 0) return;
          const stemGrad = ctx.createLinearGradient(pt.top.x, pt.top.y, pt.base.x, pt.base.y);
          stemGrad.addColorStop(0, 'rgba(255,255,255,0.52)');
          stemGrad.addColorStop(1, 'rgba(0,229,255,0.06)');
          ctx.strokeStyle = stemGrad;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(pt.base.x, pt.base.y);
          ctx.lineTo(pt.top.x, pt.top.y);
          ctx.stroke();
        });

        // Glowing neon top ridge + crisp white specular crest wire
        const ridgeGrad = ctx.createLinearGradient(
          impPts[0].top.x,
          impPts[0].top.y,
          impPts[impPts.length - 1].top.x,
          impPts[impPts.length - 1].top.y
        );
        ridgeGrad.addColorStop(0, '#00e5ff');
        ridgeGrad.addColorStop(0.45, '#60a5fa');
        ridgeGrad.addColorStop(0.75, '#ec4899');
        ridgeGrad.addColorStop(1, '#ff1e56');

        // Wide neon crest bloom
        ctx.strokeStyle = ridgeGrad;
        ctx.lineWidth = 7.5;
        ctx.globalAlpha = trendAlpha * 0.26;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        impPts.forEach((pt, idx) => {
          if (idx === 0) ctx.moveTo(pt.top.x, pt.top.y);
          else ctx.lineTo(pt.top.x, pt.top.y);
        });
        ctx.stroke();

        // Sharp main neon ridge
        ctx.globalAlpha = trendAlpha;
        ctx.strokeStyle = ridgeGrad;
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        impPts.forEach((pt, idx) => {
          if (idx === 0) ctx.moveTo(pt.top.x, pt.top.y);
          else ctx.lineTo(pt.top.x, pt.top.y);
        });
        ctx.stroke();

        // Crisp white top specular filament
        ctx.strokeStyle = 'rgba(255,255,255,0.75)';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        impPts.forEach((pt, idx) => {
          if (idx === 0) ctx.moveTo(pt.top.x, pt.top.y - 1);
          else ctx.lineTo(pt.top.x, pt.top.y - 1);
        });
        ctx.stroke();

        // Glowing 3D specular data orbs along the wave
        impPts.forEach((pt) => {
          const isHov = hoveredId === `t-${pt.i}`;
          if (!isHov && pt.d.impressions <= 0) return;
          const orbR = isHov ? 7 : 4.2;
          const og = ctx.createRadialGradient(pt.top.x - 1, pt.top.y - 1, 0.5, pt.top.x, pt.top.y, orbR);
          og.addColorStop(0, '#ffffff');
          og.addColorStop(0.55, pt.d.clicks > 0 ? '#00e5ff' : '#f472b6');
          og.addColorStop(1, 'rgba(4,7,20,0.85)');
          ctx.fillStyle = og;
          ctx.beginPath();
          ctx.arc(pt.top.x, pt.top.y, orbR, 0, Math.PI * 2);
          ctx.fill();
        });

        // 4D) Secondary Front Clicks 3D Cyan Glass Wave Curtain (v = 0.56)
        const maxClicks = Math.max(1, ...trendSlice.map((d) => d.clicks));
        const clickPts = trendSlice.map((d, i) => {
          const u = 0.1 + (i / (trendSlice.length - 1)) * 0.8;
          const h = d.clicks > 0 ? 14 + (d.clicks / maxClicks) * 62 : 2;
          return {
            base: isoProject(u, 0.56, 0),
            top: isoProject(u, 0.56, h),
          };
        });
        ctx.beginPath();
        ctx.moveTo(clickPts[0].base.x, clickPts[0].base.y);
        clickPts.forEach((pt) => ctx.lineTo(pt.top.x, pt.top.y));
        ctx.lineTo(clickPts[clickPts.length - 1].base.x, clickPts[clickPts.length - 1].base.y);
        ctx.closePath();
        const clickFill = ctx.createLinearGradient(0, 260, 0, 420);
        clickFill.addColorStop(0, 'rgba(0, 229, 255, 0.45)');
        clickFill.addColorStop(1, 'rgba(0, 229, 255, 0.03)');
        ctx.fillStyle = clickFill;
        ctx.fill();

        ctx.strokeStyle = '#00e5ff';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        clickPts.forEach((pt, idx) => {
          if (idx === 0) ctx.moveTo(pt.top.x, pt.top.y);
          else ctx.lineTo(pt.top.x, pt.top.y);
        });
        ctx.stroke();

        ctx.strokeStyle = 'rgba(255,255,255,0.72)';
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        clickPts.forEach((pt, idx) => {
          if (idx === 0) ctx.moveTo(pt.top.x, pt.top.y - 0.8);
          else ctx.lineTo(pt.top.x, pt.top.y - 0.8);
        });
        ctx.stroke();

        ctx.restore();
      }

      // 5) FRONT-LEFT LANE: Top SEO Queries Neon Crimson / Hot Magenta 3D Prisms (v = 0.68..0.82)
      const qAlpha = activeLayer === 'all' || activeLayer === 'queries' ? 1 : 0.18;
      const qList = queriesSlice.length > 0 ? queriesSlice : [];
      const qCount = Math.max(qList.length, 6);
      qList.forEach((q, i) => {
        const u = 0.08 + (i / Math.max(1, qCount - 1)) * 0.36;
        const v = 0.68 + (i % 2) * 0.14;
        const h = Math.max(14, (q.impressions / maxQueryImp) * 116);
        const isHov = hoveredId === `q-${i}`;
        const isTop3 = q.position <= 3.5;

        drawIsoPrism(
          ctx,
          u,
          v,
          0.048,
          0.064,
          h,
          isTop3 ? '#f9a8d4' : '#fda4af',
          isTop3 ? 'rgba(236, 72, 153, 0.84)' : 'rgba(255, 30, 86, 0.82)',
          isTop3 ? 'rgba(139, 92, 246, 0.84)' : 'rgba(190, 18, 60, 0.86)',
          'rgba(255, 30, 86, 0.56)',
          qAlpha,
          isHov
        );
      });
    };

    draw();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(draw) : null;
    if (ro && stageRef.current) ro.observe(stageRef.current);
    window.addEventListener('resize', draw);
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', draw);
    };
  }, [
    activeLayer,
    hoveredId,
    queriesSlice,
    trendSlice,
    devicesBySpecialty,
    maxQueryImp,
    maxTrendImp,
    maxSpecSignal,
  ]);

  // Precompute crisp floating zone anchor labels on the 3D deck (cleanly separated from all 3D prism labels)
  const lblQueries = isoProject(0.14, 0.96, 0);
  const lblTrend = isoProject(0.56, 0.66, 0);
  const lblSpecs = isoProject(0.74, -0.08, 0);

  return (
    <div className="gsc-neon-card overflow-hidden rounded-2xl p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-[#00e5ff]" />
            <h3 className="text-base font-semibold text-white">
              Kokpit Izometryczny 3D (Widok ze skosa — wszystkie warstwy na jednym planie)
            </h3>
          </div>
          <p className="mt-0.5 text-xs text-slate-300">
            Rzut perspektywiczny 2.5D łączy na jednej płycie: <strong className="text-[#ff5c8a]">Top Zapytania SEO</strong> (karmazyn/magenta), <strong className="text-[#c084fc]">Falę Trendu 28 dni</strong> (środek) oraz <strong className="text-[#00e5ff]">4 Specjalizacje</strong> (cyjan). Najedź na dowolny słupek 3D, aby odczytać dokładne liczby.
          </p>
        </div>

        {/* Crisp Live Hover Inspection Pill */}
        <div className="gsc-neon-inset rounded-xl px-3.5 py-2 text-xs min-w-[270px]">
          {activeHover ? (
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{
                    background: activeHover.accent,
                    boxShadow: `0 0 10px ${activeHover.accent}`,
                  }}
                />
                <span className="font-semibold text-white">{activeHover.title}</span>
              </div>
              <div className="flex items-center justify-between gap-3 pl-4 text-[11px]">
                <span className="text-slate-300">{activeHover.subtitle}</span>
                <span className="font-mono font-bold text-[#67e8f9]">{activeHover.metrics}</span>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-slate-300">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#00e5ff]" />
              <span>
                Suma 28 dni: <strong className="text-[#00e5ff]">{totalClicks} kl.</strong> ·{' '}
                <strong className="text-[#f472b6]">{totalImpressions} wyśw.</strong> · CTR{' '}
                <strong className="text-white">{avgCtrPct}%</strong> · poz.{' '}
                <strong className="text-white">#{avgPosition || '—'}</strong>
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Main 2.5D Oblique Isometric Canvas Stage + Interactive SVG Overlay */}
      <div
        ref={stageRef}
        className="relative w-full overflow-hidden rounded-2xl border border-cyan-400/25"
        style={{
          height: 'clamp(340px, 40vw, 510px)',
          background:
            'radial-gradient(ellipse 64% 58% at 24% 72%, rgba(255,30,86,0.14), transparent 64%), radial-gradient(ellipse 64% 58% at 78% 36%, rgba(0,229,255,0.14), transparent 64%), linear-gradient(180deg, #040714 0%, #060b1c 60%, #030510 100%)',
        }}
      >
        <canvas
          ref={canvasRef}
          className="pointer-events-none absolute inset-0 h-full w-full"
        />

        <svg
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="xMidYMid meet"
          className="relative z-10 block h-full w-full"
        >
          {/* Zone axis callouts positioned cleanly around the angled slab edges */}
          <text
            x={lblQueries.x - 16}
            y={lblQueries.y + 42}
            textAnchor="middle"
            fill="#fda4af"
            fontSize="11"
            fontWeight="700"
            letterSpacing="0.12em"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          >
            PAS 1 · TOP ZAPYTANIA SEO ({queriesSlice.length})
          </text>

          <text
            x={lblTrend.x + 125}
            y={lblTrend.y + 92}
            textAnchor="middle"
            fill="#f472b6"
            fontSize="11"
            fontWeight="700"
            letterSpacing="0.12em"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          >
            PAS 2 · FALA TRENDU 28 DNI (WYŚW. + KLIKNIĘCIA)
          </text>

          <text
            x={lblSpecs.x + 12}
            y={lblSpecs.y - 10}
            textAnchor="middle"
            fill="#67e8f9"
            fontSize="11"
            fontWeight="700"
            letterSpacing="0.12em"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          >
            PAS 3 · 4 PODSPECJALIZACJE (CYJAN 3D)
          </text>

          {/* Crisp floating data caps above 4 Specialties + Top Queries */}
          {devicesBySpecialty.map((sp, i) => {
            const u = 0.56 + (i / 3) * 0.32;
            const v = 0.14 + (i % 2) * 0.12;
            const sig = sp.totalImpressions + sp.totalClicks * 4;
            const h = sig > 0 ? 18 + (sig / maxSpecSignal) * 112 : 12;
            const top = isoProject(u + 0.03, v + 0.035, h + 30 + (i % 2 === 0 ? 18 : 0));
            const dim = activeLayer !== 'all' && activeLayer !== 'specialties';
            return (
              <g key={`lbl-sp-${sp.key}`} opacity={dim ? 0.2 : 1} className="pointer-events-none">
                <line
                  x1={top.x}
                  y1={top.y + 5}
                  x2={top.x}
                  y2={top.y + (i % 2 === 0 ? 28 : 12)}
                  stroke="rgba(0,229,255,0.45)"
                  strokeWidth="1"
                  strokeDasharray="2 2"
                />
                <rect
                  x={top.x - 54}
                  y={top.y - 15}
                  width="108"
                  height="20"
                  rx="10"
                  fill="rgba(4,8,20,0.9)"
                  stroke="rgba(0,229,255,0.52)"
                  strokeWidth="1"
                />
                <text
                  x={top.x}
                  y={top.y - 2}
                  textAnchor="middle"
                  fill="#e0f2fe"
                  fontSize="9.5"
                  fontWeight="700"
                >
                  {sp.label.split(' ')[0]} · {sp.totalImpressions}
                </text>
              </g>
            );
          })}

          {queriesSlice.slice(0, 6).map((q, i) => {
            const qCount = Math.max(queriesSlice.length, 6);
            const u = 0.08 + (i / Math.max(1, qCount - 1)) * 0.36;
            const v = 0.68 + (i % 2) * 0.14;
            const h = Math.max(14, (q.impressions / maxQueryImp) * 116);
            const top = isoProject(u + 0.024, v + 0.032, h + 16 + (i % 2 === 1 ? 10 : 0));
            const dim = activeLayer !== 'all' && activeLayer !== 'queries';
            return (
              <text
                key={`lbl-q-${i}`}
                x={top.x}
                y={top.y}
                textAnchor="middle"
                fill="#ffffff"
                fontSize="10"
                fontWeight="700"
                opacity={dim ? 0.2 : 0.94}
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                className="pointer-events-none"
              >
                #{i + 1} ({q.impressions})
              </text>
            );
          })}

          {/* Interactive Invisible Hover Targets on Every 3D Prism & Trend Node */}
          {hitTargets.map((t) => {
            const isDim = activeLayer !== 'all' && activeLayer !== t.layer;
            const isHov = hoveredId === t.id;
            return (
              <g
                key={t.id}
                onMouseEnter={() => setHoveredId(t.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={isDim ? 'pointer-events-none' : 'cursor-pointer'}
              >
                {isHov && (
                  <circle
                    cx={t.sx}
                    cy={t.sy}
                    r={t.r * 0.6}
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="2"
                  />
                )}
                <circle cx={t.sx} cy={t.sy} r={t.r} fill="transparent" />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Front Luminous Neon Control Pucks (exact tactile glowing deck controls from Image 1 bottom edge) */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {(
          [
            {
              key: 'all' as const,
              label: 'Wszystkie warstwy 3D',
              val: `${totalImpressions} wyśw. · ${totalClicks} kl.`,
              dot: 'linear-gradient(135deg,#00e5ff,#ec4899)',
              glow: 'rgba(0,229,255,0.45)',
            },
            {
              key: 'queries' as const,
              label: 'Pas 1: Zapytania SEO',
              val: `${topQueries.length} fraz w GSC`,
              dot: '#ff1e56',
              glow: 'rgba(255,30,86,0.5)',
            },
            {
              key: 'trend' as const,
              label: 'Pas 2: Fala Trendu 28d',
              val: `CTR ${avgCtrPct}% · poz. #${avgPosition || '—'}`,
              dot: '#ec4899',
              glow: 'rgba(236,72,153,0.5)',
            },
            {
              key: 'specialties' as const,
              label: 'Pas 3: 4 Specjalizacje',
              val: `ZnanyLekarz 28d: ${confirmedVisits28d}`,
              dot: '#00e5ff',
              glow: 'rgba(0,229,255,0.5)',
            },
          ] as const
        ).map((pad) => {
          const active = activeLayer === pad.key;
          return (
            <button
              key={pad.key}
              type="button"
              data-bm-no-3d="1"
              onClick={() => setActiveLayer(pad.key)}
              className="gsc-neon-inset flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-left transition cursor-pointer"
              style={{
                borderColor: active ? '#67e8f9' : 'rgba(56,189,248,0.18)',
                boxShadow: active ? `0 0 22px -6px ${pad.glow}` : undefined,
              }}
            >
              <span
                className="h-4 w-4 shrink-0 rounded-full ring-2 ring-white/25"
                style={{
                  background: pad.dot,
                  boxShadow: `0 0 14px ${pad.glow}`,
                }}
              />
              <span className="min-w-0">
                <span className="block truncate text-xs font-semibold text-white">{pad.label}</span>
                <span className="block truncate font-mono text-[10.5px] text-slate-300">
                  {pad.val}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
