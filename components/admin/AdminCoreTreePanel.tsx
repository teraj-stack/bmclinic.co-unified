'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { GeminiTriggerButton } from '@/components/ai/GeminiPanelAssistant';
import { registerGeminiPanelContext, subscribeGeminiAction, unregisterGeminiPanelContext } from '@/lib/geminiPanelBus';

export interface LiveCoreMetrics {
  visitsThisWeek: number;
  patientsCount: number;
  servicesCount: number;
  pendingOrders: number;
  revenueZl: number;
  outboxCount: number;
  scheduledRemindersCount: number;
  weightedCoveragePct: number;
  coveredCount: number;
  totalKeywords: number;
  totalViews: number;
  totalCtaClicks: number;
  avgCtrPct: number;
  totalBookings: number;
}

type TreePaletteKey = 'sapphire-coral' | 'lavender-holo' | 'ice-gold' | 'emerald-glass';
type TreeProfileKey = 'live' | 'clinical' | 'clinic360';

interface TreeNodeParam {
  code: string;
  name: string;
  score: number;      // 0..100
  base: number;       // 0..100 baseline
  normMin: number;
  normMax: number;
  displayVal: string; // exact live value or score
  subLabel: string;
}

const PALETTES: Record<
  TreePaletteKey,
  {
    label: string;
    swatch: string;
    coral: string;
    coralRgb: [number, number, number];
    cyan: string;
    cyanRgb: [number, number, number];
    c3: string;
    c3Rgb: [number, number, number];
    bgCss: string;
    cardStart: string;
    cardEnd: string;
  }
> = {
  'sapphire-coral': {
    label: 'Szafir · Cyjan · Koral',
    swatch: 'linear-gradient(135deg,#0c1e42,#38f2ff,#ff5a36)',
    coral: '#ff5a36',
    coralRgb: [255, 90, 54],
    cyan: '#38f2ff',
    cyanRgb: [56, 242, 255],
    c3: '#60a5fa',
    c3Rgb: [96, 165, 250],
    bgCss: 'radial-gradient(ellipse 68% 68% at 50% 52%, rgba(255,90,54,0.16), rgba(10,22,48,0.52) 48%, rgba(4,8,20,0.96) 100%)',
    cardStart: '#0e1b38',
    cardEnd: '#050b1a',
  },
  'lavender-holo': {
    label: 'Lawenda Hologram',
    swatch: 'linear-gradient(135deg,#e9d5ff,#a855f7,#67e8f9)',
    coral: '#e879f9',
    coralRgb: [232, 121, 249],
    cyan: '#67e8f9',
    cyanRgb: [103, 232, 249],
    c3: '#c084fc',
    c3Rgb: [192, 132, 252],
    bgCss: 'radial-gradient(ellipse 68% 68% at 50% 52%, rgba(232,121,249,0.16), rgba(22,12,44,0.56) 48%, rgba(6,4,15,0.96) 100%)',
    cardStart: '#1a1036',
    cardEnd: '#080517',
  },
  'ice-gold': {
    label: 'Lód + Złoto',
    swatch: 'linear-gradient(135deg,#56c2ff,#f5a638)',
    coral: '#f5a638',
    coralRgb: [245, 166, 56],
    cyan: '#56c2ff',
    cyanRgb: [86, 194, 255],
    c3: '#38e2c7',
    c3Rgb: [56, 226, 199],
    bgCss: 'radial-gradient(ellipse 68% 68% at 50% 52%, rgba(245,166,56,0.16), rgba(14,26,48,0.52) 48%, rgba(5,9,18,0.96) 100%)',
    cardStart: '#111e38',
    cardEnd: '#060c18',
  },
  'emerald-glass': {
    label: 'Szkło + Szmaragd',
    swatch: 'linear-gradient(135deg,#2dd4bf,#34d399)',
    coral: '#2dd4bf',
    coralRgb: [45, 212, 191],
    cyan: '#67e8f9',
    cyanRgb: [103, 232, 249],
    c3: '#34d399',
    c3Rgb: [52, 211, 153],
    bgCss: 'radial-gradient(ellipse 68% 68% at 50% 52%, rgba(45,212,191,0.18), rgba(8,32,36,0.54) 48%, rgba(3,12,14,0.96) 100%)',
    cardStart: '#0b252a',
    cardEnd: '#041215',
  },
};

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export default function AdminCoreTreePanel({ liveMetrics }: { liveMetrics: LiveCoreMetrics }) {
  const [paletteKey, setPaletteKey] = useState<TreePaletteKey>('sapphire-coral');
  const [profile, setProfile] = useState<TreeProfileKey>('live');
  const [hoveredIdx, setHoveredIdx] = useState<number>(-1);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const pal = PALETTES[paletteKey];

  useEffect(() => {
    return subscribeGeminiAction((action) => {
      if (action.type === 'tree:setProfile') setProfile(action.profile);
      else if (action.type === 'tree:setPalette') setPaletteKey(action.palette);
    });
  }, []);

  const params: TreeNodeParam[] = useMemo(() => {
    if (profile === 'live') {
      const cov = clamp(Math.round(liveMetrics.weightedCoveragePct || 0), 0, 100);
      const ctrScore = liveMetrics.avgCtrPct > 0 ? clamp(Math.round(liveMetrics.avgCtrPct * 14), 1, 100) : 0;
      const viewsScore = liveMetrics.totalViews > 0 ? clamp(Math.round(Math.log10(liveMetrics.totalViews + 1) * 28), 1, 100) : 0;
      const bookScore = liveMetrics.totalBookings > 0 ? clamp(Math.round(liveMetrics.totalBookings * 10), 1, 100) : 0;
      const visitsScore = liveMetrics.visitsThisWeek > 0 ? clamp(Math.round(liveMetrics.visitsThisWeek * 10), 1, 100) : 0;
      const patScore = liveMetrics.patientsCount > 0 ? clamp(Math.round(liveMetrics.patientsCount * 6), 1, 100) : 0;
      const autoTotal = liveMetrics.outboxCount + liveMetrics.scheduledRemindersCount;
      const autoScore = autoTotal > 0 ? clamp(Math.round(autoTotal * 8), 1, 100) : 0;
      const svcScore = liveMetrics.servicesCount > 0 ? clamp(Math.round(liveMetrics.servicesCount * 4), 1, 100) : 0;

      return [
        {
          code: '01',
          name: 'Pokrycie fraz SEO',
          score: cov,
          base: Math.max(10, cov - 18),
          normMin: 70,
          normMax: 100,
          displayVal: `${liveMetrics.weightedCoveragePct}%`,
          subLabel: `${liveMetrics.coveredCount}/${liveMetrics.totalKeywords} fraz`,
        },
        {
          code: '02',
          name: 'Odsłony artykułów',
          score: viewsScore,
          base: Math.max(12, viewsScore - 15),
          normMin: 65,
          normMax: 98,
          displayVal: liveMetrics.totalViews.toLocaleString('pl-PL'),
          subLabel: `${liveMetrics.totalCtaClicks} kliknięć CTA`,
        },
        {
          code: '03',
          name: 'CTR ścieżek zabieg.',
          score: ctrScore,
          base: Math.max(14, ctrScore - 14),
          normMin: 65,
          normMax: 95,
          displayVal: `${liveMetrics.avgCtrPct}%`,
          subLabel: 'Średni CTR publikacji',
        },
        {
          code: '04',
          name: 'Rezerwacje z treści',
          score: bookScore,
          base: Math.max(15, bookScore - 16),
          normMin: 65,
          normMax: 98,
          displayVal: `${liveMetrics.totalBookings}`,
          subLabel: 'Przejścia do zapisu',
        },
        {
          code: '05',
          name: 'Wizyty (ten tydzień)',
          score: visitsScore,
          base: Math.max(18, visitsScore - 12),
          normMin: 65,
          normMax: 98,
          displayVal: `${liveMetrics.visitsThisWeek}`,
          subLabel: `Przychód ${Math.round(liveMetrics.revenueZl).toLocaleString('pl-PL')} zł`,
        },
        {
          code: '06',
          name: 'Strefa Pacjenta',
          score: patScore,
          base: Math.max(20, patScore - 14),
          normMin: 70,
          normMax: 98,
          displayVal: `${liveMetrics.patientsCount}`,
          subLabel: 'Aktywne kontakty',
        },
        {
          code: '07',
          name: 'Automatyzacja 24h',
          score: autoScore,
          base: Math.max(22, autoScore - 15),
          normMin: 75,
          normMax: 100,
          displayVal: `${liveMetrics.outboxCount + liveMetrics.scheduledRemindersCount}`,
          subLabel: `Wysłane: ${liveMetrics.outboxCount} · 24h: ${liveMetrics.scheduledRemindersCount}`,
        },
        {
          code: '08',
          name: 'Katalog usług CMS',
          score: svcScore,
          base: Math.max(20, svcScore - 10),
          normMin: 70,
          normMax: 100,
          displayVal: `${liveMetrics.servicesCount}`,
          subLabel: `Oczekujące: ${liveMetrics.pendingOrders}`,
        },
      ];
    }

    if (profile === 'clinical') {
      return [
        { code: '01', name: 'Gęstość kolagenu', score: 90, base: 55, normMin: 75, normMax: 98, displayVal: '90%', subLabel: '+35% od wizyty T0' },
        { code: '02', name: 'Nawilżenie głębokie', score: 92, base: 48, normMin: 78, normMax: 98, displayVal: '92%', subLabel: '+44% od wizyty T0' },
        { code: '03', name: 'Elastyczność tkanki', score: 86, base: 59, normMin: 74, normMax: 96, displayVal: '86%', subLabel: '+27% od wizyty T0' },
        { code: '04', name: 'Redukcja rumienia', score: 88, base: 42, normMin: 75, normMax: 98, displayVal: '88%', subLabel: '+46% stabilizacja' },
        { code: '05', name: 'Jednolitość kolorytu', score: 84, base: 50, normMin: 76, normMax: 96, displayVal: '84%', subLabel: '+34% poprawa' },
        { code: '06', name: 'Bariera lipidowa', score: 94, base: 54, normMin: 80, normMax: 100, displayVal: '94%', subLabel: 'Strefa optymalna' },
        { code: '07', name: 'Tekstura / pory', score: 79, base: 47, normMin: 74, normMax: 95, displayVal: '79%', subLabel: '+32% wygładzenie' },
        { code: '08', name: 'Komfort gojenia', score: 96, base: 68, normMin: 82, normMax: 100, displayVal: '96/100', subLabel: 'Spokojne Gojenie' },
      ];
    }

    return [
      { code: '01', name: 'Laseroterapia', score: 94, base: 68, normMin: 80, normMax: 98, displayVal: '94 pkt', subLabel: '+26 pkt r/r' },
      { code: '02', name: 'Proktologia', score: 92, base: 70, normMin: 80, normMax: 98, displayVal: '92 pkt', subLabel: '+22 pkt r/r' },
      { code: '03', name: 'Flebologia EVLA', score: 90, base: 64, normMin: 78, normMax: 98, displayVal: '90 pkt', subLabel: '+26 pkt r/r' },
      { code: '04', name: 'Chirurgia 1-dnia', score: 88, base: 64, normMin: 78, normMax: 98, displayVal: '88 pkt', subLabel: '+24 pkt r/r' },
      { code: '05', name: 'Medycyna estetyczna', score: 91, base: 72, normMin: 80, normMax: 98, displayVal: '91 pkt', subLabel: '+19 pkt r/r' },
      { code: '06', name: 'Obsługa recepcji', score: 95, base: 74, normMin: 85, normMax: 100, displayVal: '95 pkt', subLabel: 'NPS 4.94 / 5.0' },
      { code: '07', name: 'Opieka pozabiegowa', score: 93, base: 66, normMin: 82, normMax: 100, displayVal: '93 pkt', subLabel: 'Kontakt 24h' },
      { code: '08', name: 'Retencja 12-mies.', score: 85, base: 62, normMin: 78, normMax: 96, displayVal: '85%', subLabel: 'Plany łączone' },
    ];
  }, [profile, liveMetrics]);

  const coreIndex = useMemo(
    () => Math.round(params.reduce((acc, p) => acc + p.score, 0) / params.length),
    [params]
  );

  useEffect(() => {
    const summary = [
      `Profil: ${profile}, Indeks Rdzenia: ${coreIndex}/100`,
      ...params.map((p) => `${p.code} ${p.name}: ${p.displayVal} (indeks ${p.score}/100, norma ${p.normMin}-${p.normMax}, ${p.subLabel})`),
    ].join('\n');
    registerGeminiPanelContext('core-tree-3d', 'Drzewo Rdzenia 3D', summary);
    return () => unregisterGeminiPanelContext('core-tree-3d');
  }, [profile, coreIndex, params]);

  // Paint the high-DPI organic luminous tree onto the Retina Canvas whenever palette/profile/hover/resize changes
  useEffect(() => {
    const draw = () => {
      const cv = canvasRef.current;
      const stage = stageRef.current;
      if (!cv || !stage) return;

      const rect = stage.getBoundingClientRect();
      if (rect.width < 20 || rect.height < 20) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = 1320;
      const H = 540;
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

      const [cr, cg, cb] = pal.coralRgb;
      const [br, bg, bb] = pal.cyanRgb;
      const [tr, tg, tb] = pal.c3Rgb;
      const cx = 660;
      const rootY = 486;
      const crownY = 58;

      let seed = 1337 + profile.length * 97;
      const rand = () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      };

      // Rounded glass vitrine walls + specular sheen
      ctx.save();
      roundRectPath(ctx, 24, 16, W - 48, H - 32, 44);
      ctx.strokeStyle = `rgba(${br},${bg},${bb},0.42)`;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      const sheenL = ctx.createLinearGradient(24, 0, 84, 0);
      sheenL.addColorStop(0, 'rgba(255,255,255,0.09)');
      sheenL.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = sheenL;
      ctx.fillRect(26, 56, 58, H - 112);

      const sheenR = ctx.createLinearGradient(W - 84, 0, W - 24, 0);
      sheenR.addColorStop(0, 'rgba(255,255,255,0)');
      sheenR.addColorStop(1, 'rgba(255,255,255,0.08)');
      ctx.fillStyle = sheenR;
      ctx.fillRect(W - 84, 56, 58, H - 112);

      ctx.strokeStyle = `rgba(${br},${bg},${bb},0.16)`;
      ctx.lineWidth = 1;
      [88, 224, 376, 512, 808, 944, 1096, 1232].forEach((vx) => {
        ctx.beginPath();
        ctx.moveTo(vx, 20);
        ctx.lineTo(vx, H - 20);
        ctx.stroke();
      });
      ctx.restore();

      // Volumetric additive light blending
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      const rootHalo = ctx.createRadialGradient(cx, rootY, 6, cx, rootY, 210);
      rootHalo.addColorStop(0, `rgba(${cr},${cg},${cb},0.82)`);
      rootHalo.addColorStop(0.45, `rgba(${cr},${cg},${cb},0.26)`);
      rootHalo.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);
      ctx.fillStyle = rootHalo;
      ctx.beginPath();
      ctx.ellipse(cx, rootY, 210, 34, 0, 0, Math.PI * 2);
      ctx.fill();

      const crownHalo = ctx.createRadialGradient(cx, crownY + 12, 8, cx, crownY + 12, 180);
      crownHalo.addColorStop(0, `rgba(${cr},${cg},${cb},0.48)`);
      crownHalo.addColorStop(0.55, `rgba(${br},${bg},${bb},0.14)`);
      crownHalo.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = crownHalo;
      ctx.beginPath();
      ctx.ellipse(cx, crownY + 12, 180, 44, 0, 0, Math.PI * 2);
      ctx.fill();

      const drawLuminousCurve = (
        x0: number,
        y0: number,
        cx1: number,
        cy1: number,
        cx2: number,
        cy2: number,
        x3: number,
        y3: number,
        rgb: [number, number, number],
        width: number,
        alpha: number
      ) => {
        const [r, g, b] = rgb;
        ctx.strokeStyle = `rgba(${r},${g},${b},${(alpha * 0.22).toFixed(3)})`;
        ctx.lineWidth = width * 4.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.bezierCurveTo(cx1, cy1, cx2, cy2, x3, y3);
        ctx.stroke();

        ctx.strokeStyle = `rgba(${r},${g},${b},${alpha.toFixed(3)})`;
        ctx.lineWidth = width;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.bezierCurveTo(cx1, cy1, cx2, cy2, x3, y3);
        ctx.stroke();

        if (width >= 1.5) {
          ctx.strokeStyle = `rgba(255,240,232,${(alpha * 0.72).toFixed(3)})`;
          ctx.lineWidth = Math.max(0.6, width * 0.36);
          ctx.beginPath();
          ctx.moveTo(x0, y0);
          ctx.bezierCurveTo(cx1, cy1, cx2, cy2, x3, y3);
          ctx.stroke();
        }
      };

      // Organic roots
      for (let i = 0; i < 26; i++) {
        const side = i % 2 === 0 ? -1 : 1;
        const spread = 35 + rand() * 215;
        const startY = rootY - 20 - rand() * 88;
        drawLuminousCurve(
          cx + (rand() - 0.5) * 24,
          startY,
          cx + side * spread * 0.26,
          rootY - 12,
          cx + side * spread * 0.65,
          rootY + 6,
          cx + side * spread,
          rootY + (rand() - 0.35) * 28,
          [cr, cg, cb],
          0.7 + (1 - spread / 260) * 2.1,
          0.32 + rand() * 0.4
        );
      }

      // 38 intertwined fibrous trunk strands
      for (let f = 0; f < 38; f++) {
        const u = (f / 37) * 2 - 1;
        const botX = cx + u * 44 + (rand() - 0.5) * 14;
        const waistX = cx + Math.sin(u * 2.6 + f * 0.4) * 18;
        const midX = cx + Math.cos(u * 2.1 - f * 0.3) * 22;
        const topX = cx + u * 54 + (rand() - 0.5) * 18;
        const isHot = f % 4 === 0;
        drawLuminousCurve(
          botX,
          rootY,
          waistX,
          345 + (rand() - 0.5) * 35,
          midX,
          185 + (rand() - 0.5) * 35,
          topX,
          crownY + (rand() - 0.5) * 18,
          isHot ? [255, 200, 170] : [cr, cg, cb],
          isHot ? 1.4 + rand() * 1.4 : 0.65 + rand() * 1.0,
          isHot ? 0.52 : 0.3
        );
      }

      // Upper crown capillary branches
      for (let c = 0; c < 30; c++) {
        const side = c % 2 === 0 ? -1 : 1;
        const reach = 48 + rand() * 245;
        const y0 = 138 - rand() * 72;
        const endY = 34 + rand() * 78;
        drawLuminousCurve(
          cx + side * (6 + rand() * 16),
          y0,
          cx + side * reach * 0.35,
          y0 - 24 - rand() * 26,
          cx + side * reach * 0.72,
          endY + 12,
          cx + side * reach,
          endY,
          c % 5 === 0 ? [br, bg, bb] : [cr, cg, cb],
          0.6 + (1 - reach / 300) * 1.6,
          0.26 + rand() * 0.38
        );
      }

      // Organic boughs connecting Trunk -> Sapphire Orbs -> 8 Suspended Cards
      const cardW = 282;
      params.forEach((_, i) => {
        const isLeft = i < 4;
        const row = i % 4;
        const side = isLeft ? -1 : 1;
        const yCenter = 102 + row * 110;
        const cardX = isLeft ? 66 + (row % 2) * 36 : W - 66 - cardW - (row % 2) * 36;
        const innerX = isLeft ? cardX + cardW : cardX;

        const orbX = cx + side * (168 + (row % 2) * 42);
        const orbY = yCenter + (row % 2 === 0 ? -14 : 14);
        const trunkY = yCenter + (row < 2 ? 36 : -34);
        const trunkX = cx + side * 14;

        const dimmed = hoveredIdx !== -1 && hoveredIdx !== i;
        const alphaScale = dimmed ? 0.2 : hoveredIdx === i ? 1.25 : 0.92;

        [-1, 0, 1].forEach((s) => {
          const isMain = s === 0;
          const spreadY = s * 15;
          drawLuminousCurve(
            trunkX,
            trunkY + spreadY,
            cx + side * 72,
            trunkY + spreadY * 0.6,
            orbX - side * 48,
            orbY + spreadY * 0.5,
            orbX,
            orbY,
            isMain ? [cr, cg, cb] : s < 0 ? [255, 180, 138] : [br, bg, bb],
            isMain ? 3.0 : 1.05,
            clamp((isMain ? 0.85 : 0.44) * alphaScale, 0.08, 1)
          );
          drawLuminousCurve(
            orbX,
            orbY,
            orbX + side * 46,
            orbY + spreadY * 0.4,
            innerX - side * 50,
            yCenter + spreadY * 0.65,
            innerX,
            yCenter + s * 10,
            isMain ? [cr, cg, cb] : [br, bg, bb],
            isMain ? 2.2 : 0.95,
            clamp((isMain ? 0.78 : 0.45) * alphaScale, 0.08, 1)
          );
        });

        // Secondary twig forks + synapse pearls
        for (let t = 0; t < 4; t++) {
          const fx = cx + side * (80 + t * 44);
          const fy = trunkY + (orbY - trunkY) * (t / 4);
          const dirY = (t % 2 === 0 ? -1 : 1) * (24 + rand() * 34);
          const ex = fx + side * (28 + rand() * 44);
          const ey = fy + dirY;
          drawLuminousCurve(
            fx,
            fy,
            fx + side * 16,
            fy + dirY * 0.3,
            ex - side * 12,
            ey,
            ex,
            ey,
            t % 2 === 0 ? [cr, cg, cb] : [br, bg, bb],
            0.75,
            clamp(0.42 * alphaScale, 0.06, 0.8)
          );
          ctx.fillStyle = `rgba(${br},${bg},${bb},${clamp(0.72 * alphaScale, 0.1, 0.95)})`;
          ctx.beginPath();
          ctx.arc(ex, ey, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }

        // Volumetric Sapphire/Cyan Diagnostic Orb
        const orbR = hoveredIdx === i ? 34 : 26;
        const oGlow = ctx.createRadialGradient(orbX, orbY, 2, orbX, orbY, orbR * 1.45);
        oGlow.addColorStop(0, `rgba(255,255,255,${clamp(0.95 * alphaScale, 0.2, 1)})`);
        oGlow.addColorStop(0.28, `rgba(${br},${bg},${bb},${clamp(0.9 * alphaScale, 0.18, 1)})`);
        oGlow.addColorStop(0.62, `rgba(${tr},${tg},${tb},${clamp(0.32 * alphaScale, 0.06, 0.55)})`);
        oGlow.addColorStop(1, `rgba(${br},${bg},${bb},0)`);
        ctx.fillStyle = oGlow;
        ctx.beginPath();
        ctx.arc(orbX, orbY, orbR * 1.45, 0, Math.PI * 2);
        ctx.fill();
      });

      // Subtle glowing pollen pearls
      for (let s = 0; s < 52; s++) {
        const px = cx + (rand() - 0.5) * 460;
        const py = 54 + rand() * 425;
        const pr = 0.8 + rand() * 2.0;
        ctx.fillStyle =
          rand() > 0.42
            ? `rgba(${cr},${cg},${cb},${(0.24 + rand() * 0.52).toFixed(2)})`
            : `rgba(${br},${bg},${bb},${(0.24 + rand() * 0.52).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(px, py, pr, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    draw();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(draw) : null;
    if (ro && stageRef.current) ro.observe(stageRef.current);
    window.addEventListener('resize', draw);
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', draw);
    };
  }, [pal, profile, params, hoveredIdx]);

  const activeParam = hoveredIdx >= 0 ? params[hoveredIdx] : null;

  return (
    <section
      className="relative overflow-hidden rounded-[26px] border p-5 sm:p-6 shadow-[0_28px_80px_rgba(0,0,0,0.62)]"
      style={{
        borderColor: `${pal.cyan}48`,
        background: 'linear-gradient(155deg, rgba(10,19,40,0.86) 0%, rgba(5,10,22,0.95) 100%)',
      }}
    >
      {/* Top Header */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.12em]"
              style={{
                borderColor: `${pal.coral}66`,
                background: `${pal.coral}1a`,
                color: pal.coral,
              }}
            >
              Drzewo Rdzenia 3D · BM Clinic
            </span>
            <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
              {profile === 'live' ? '● Żywe dane z panelu /admin' : '● Profil porównawczy'}
            </span>
          </div>
          <h2 className="mt-1.5 text-lg font-semibold text-white">
            Organiczny Model Rdzenia i 8 Zawieszonych Parametrów
          </h2>
          <p className="text-xs text-slate-300">
            Centralny świetlisty pień (Indeks Główny) z rozgałęzieniami do 8 szklanych kart — najedź na kartę, aby wyizolować gałąź.
          </p>
        </div>

        {/* Profile & Palette Switchers + Gemini 3D Button */}
        <div className="flex flex-wrap items-center gap-2">
          <GeminiTriggerButton
            label="Zapytaj Gemini"
            prompt="Przeanalizuj aktualne Drzewo Rdzenia 3D (wszystkie 8 parametrów) i powiedz krótko, co wymaga priorytetowej poprawy."
          />
          <div className="inline-flex rounded-xl border border-white/15 bg-black/35 p-1 text-xs">
            {(
              [
                ['live', 'Żywe BM Clinic'],
                ['clinical', 'Parametry Kliniczne'],
                ['clinic360', 'Klinika 360°'],
              ] as [TreeProfileKey, string][]
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setProfile(k)}
                className={`rounded-lg px-2.5 py-1.5 font-semibold transition ${
                  profile === k
                    ? 'bg-white/15 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>

          <div className="inline-flex rounded-xl border border-white/15 bg-black/35 p-1 text-xs">
            {(Object.keys(PALETTES) as TreePaletteKey[]).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setPaletteKey(k)}
                title={PALETTES[k].label}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 font-semibold transition ${
                  paletteKey === k
                    ? 'bg-white/15 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ background: PALETTES[k].swatch }}
                />
                <span className="hidden xl:inline">{PALETTES[k].label.split(' ')[0]}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Vitrine Stage (Retina Canvas + Interactive SVG Glass Cards) */}
      <div
        ref={stageRef}
        className="relative w-full overflow-hidden rounded-[20px] border"
        style={{
          height: 'clamp(360px, 44vw, 540px)',
          borderColor: `${pal.cyan}38`,
          background: pal.bgCss,
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.18), inset 0 0 60px rgba(0,0,0,0.55)',
        }}
      >
        <canvas
          ref={canvasRef}
          className="pointer-events-none absolute inset-0 h-full w-full"
        />

        <svg
          viewBox="0 0 1320 540"
          preserveAspectRatio="xMidYMid meet"
          className="relative z-10 block h-full w-full"
        >
          <defs>
            <filter id="bmTreeDrop" x="-12%" y="-12%" width="128%" height="132%">
              <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#000000" floodOpacity="0.65" />
            </filter>
            <linearGradient id="bmTreeCardGlass" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={pal.cardStart} stopOpacity="0.88" />
              <stop offset="100%" stopColor={pal.cardEnd} stopOpacity="0.94" />
            </linearGradient>
          </defs>

          {/* Central Core Index Badge */}
          <g filter="url(#bmTreeDrop)">
            <rect
              x={586}
              y={226}
              width={148}
              height={84}
              rx={18}
              fill="url(#bmTreeCardGlass)"
              stroke={pal.coral}
              strokeOpacity={0.9}
              strokeWidth={1.8}
            />
            <line
              x1={604}
              y1={227.5}
              x2={716}
              y2={227.5}
              stroke="#ffffff"
              strokeOpacity={0.5}
              strokeWidth={1.2}
            />
            <text
              x={660}
              y={250}
              textAnchor="middle"
              fill={pal.coral}
              fontSize={10.5}
              fontWeight={700}
              letterSpacing="0.08em"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            >
              INDEKS RDZENIA
            </text>
            <text
              x={660}
              y={284}
              textAnchor="middle"
              fill="#f8fbff"
              fontSize={30}
              fontWeight={700}
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            >
              {coreIndex}
            </text>
            <text
              x={660}
              y={301}
              textAnchor="middle"
              fill="#94a3b8"
              fontSize={10}
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            >
              / 100 pkt
            </text>
          </g>

          {/* 8 Suspended Frosted-Glass Parameter Cards */}
          {params.map((p, i) => {
            const isLeft = i < 4;
            const row = i % 4;
            const cardW = 282;
            const cardH = 82;
            const yCenter = 102 + row * 110;
            const cardX = isLeft ? 66 + (row % 2) * 36 : 1320 - 66 - cardW - (row % 2) * 36;
            const cardY = yCenter - cardH / 2;
            const innerEdgeX = isLeft ? cardX + cardW : cardX;
            const inNorm = p.score >= p.normMin;
            const statusCol = inNorm ? pal.cyan : pal.coral;
            const pctW = p.score <= 0 ? 0 : Math.max(6, Math.round((p.score / 100) * 154));
            const dimmed = hoveredIdx !== -1 && hoveredIdx !== i;

            return (
              <g
                key={`${profile}-${p.code}`}
                filter="url(#bmTreeDrop)"
                opacity={dimmed ? 0.36 : 1}
                style={{ cursor: 'pointer', transition: 'opacity 0.2s ease' }}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(-1)}
              >
                <line
                  x1={cardX + cardW / 2}
                  y1={20}
                  x2={cardX + cardW / 2}
                  y2={cardY}
                  stroke={pal.cyan}
                  strokeOpacity={0.28}
                  strokeWidth={1}
                />
                <rect
                  x={cardX}
                  y={cardY}
                  width={cardW}
                  height={cardH}
                  rx={15}
                  fill="url(#bmTreeCardGlass)"
                  stroke={hoveredIdx === i ? '#ffffff' : statusCol}
                  strokeOpacity={hoveredIdx === i ? 0.95 : 0.76}
                  strokeWidth={hoveredIdx === i ? 2 : 1.5}
                />
                <line
                  x1={cardX + 16}
                  y1={cardY + 1.5}
                  x2={cardX + cardW - 16}
                  y2={cardY + 1.5}
                  stroke="#ffffff"
                  strokeOpacity={0.5}
                  strokeWidth={1.2}
                />
                <circle
                  cx={innerEdgeX}
                  cy={yCenter}
                  r={4.2}
                  fill="#ffffff"
                  stroke={pal.coral}
                  strokeWidth={1.8}
                />

                <text
                  x={cardX + 16}
                  y={cardY + 23}
                  fill={pal.cyan}
                  fontSize={10.5}
                  fontWeight={700}
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                >
                  {p.code} · {inNorm ? 'OPTIMUM' : 'W ROZWOJU'}
                </text>
                <text
                  x={cardX + 16}
                  y={cardY + 45}
                  fill="#f8fbff"
                  fontSize={14}
                  fontWeight={700}
                >
                  {p.name}
                </text>

                <rect
                  x={cardX + 16}
                  y={cardY + 57}
                  width={154}
                  height={8}
                  rx={4}
                  fill="rgba(148,163,184,0.18)"
                />
                <rect
                  x={cardX + 16}
                  y={cardY + 57}
                  width={pctW}
                  height={8}
                  rx={4}
                  fill={statusCol}
                />

                <text
                  x={cardX + cardW - 16}
                  y={cardY + 42}
                  textAnchor="end"
                  fill="#f8fbff"
                  fontSize={20}
                  fontWeight={700}
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                >
                  {p.displayVal}
                </text>
                <text
                  x={cardX + cardW - 16}
                  y={cardY + 65}
                  textAnchor="end"
                  fill={pal.coral}
                  fontSize={10.5}
                  fontWeight={600}
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                >
                  {p.subLabel.slice(0, 18)}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Bottom Status Bar showing exact hovered parameter telemetry */}
        <div className="pointer-events-none absolute bottom-3 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <span className="rounded-full border border-white/15 bg-black/60 px-3 py-1 font-mono text-slate-200 backdrop-blur">
            {activeParam
              ? `${activeParam.code} · ${activeParam.name}: ${activeParam.displayVal} (${activeParam.subLabel}) · Indeks ${activeParam.score}/100 · Norma ${activeParam.normMin}–${activeParam.normMax}`
              : `Indeks Rdzenia: ${coreIndex}/100 · Najedź na wybraną kartę, aby podświetlić jej gałąź`}
          </span>
          <span className="rounded-full border border-white/15 bg-black/60 px-3 py-1 font-mono text-slate-300 backdrop-blur">
            Paleta: {pal.label}
          </span>
        </div>
      </div>
    </section>
  );
}
