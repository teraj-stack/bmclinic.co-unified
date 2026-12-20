'use client';

import { Fragment, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

type RosetteItem = {
  num: string;
  title: string;
  sub: string;
  href: string;
  external?: boolean;
  staticApp?: boolean;
  variant?: 'pink-heart';
};

type RosetteGroup = {
  id: string;
  name: string;
  subtitle: string;
  centerLine1: string;
  centerLine2: string;
  centerHref: string;
  centerStatic?: boolean;
  mirror: boolean; // inward-sweeping asymmetric pairing
  items: RosetteItem[];
};

const LIGHT_GLOWS = ['#14b8a6', '#06b6d4', '#3b82f6', '#6366f1', '#8b5cf6', '#a855f7'];
const DARK_GLOWS = ['#f59e0b', '#84cc16', '#fb7185', '#38bdf8', '#a78bfa', '#2dd4bf'];

// 5 balanced rosettes (3 top + 2 bottom centered) covering all 30 BM Clinic modules
const ROSETTES: RosetteGroup[] = [
  {
    id: 'apps',
    name: 'Aplikacje & 3D',
    subtitle: '6 modułów wizualnych',
    centerLine1: 'Chronos',
    centerLine2: 'Vault & 3D',
    centerHref: '/vault/index.html',
    centerStatic: true,
    mirror: true,
    items: [
      { num: '01', title: 'Chronos Vault', sub: 'Pełny panel i głos', href: '/vault/index.html', staticApp: true },
      { num: '02', title: 'MySkinCode', sub: 'QR i kamera CDSS', href: '/myskincode-ai/index.html', staticApp: true },
      { num: '03', title: 'LumaDepth 3D', sub: 'Nakładka 3D', href: '/lumadepth/index.html', staticApp: true },
      { num: '04', title: 'Skaner 3D', sub: 'DepthSender', href: '/diagnostyka-3d' },
      { num: '05', title: 'Holo Sceny', sub: 'Centrum Holo 1–3', href: '/admin/holo/1' },
      { num: '06', title: 'Gojenie App', sub: 'Bezpieczne gojenie', href: '/prowadzenie-gojenia', variant: 'pink-heart' },
    ],
  },
  {
    id: 'taskkill',
    name: 'TaskKill & AI',
    subtitle: '6 modułów automatyzacji',
    centerLine1: 'Mapa Myśli',
    centerLine2: 'AI i nadzór',
    centerHref: '/taskkill/index.html?map=scalenie-3016',
    centerStatic: true,
    mirror: false,
    items: [
      { num: '01', title: 'Drzewo Myśli', sub: 'Duża Mapa TaskKill', href: '/taskkill/index.html?map=scalenie-3016', staticApp: true },
      { num: '02', title: 'Superagent AI', sub: 'Bezpieczeństwo', href: '/superagent' },
      { num: '03', title: 'Agent LLM', sub: 'Asystent kliniczny', href: '/agent-llm' },
      { num: '04', title: 'Artykuły AI', sub: 'Baza 1 · 44 frazy', href: '/admin/artykuly-ai' },
      { num: '05', title: 'Voice Builder', sub: 'Kreator głosowy', href: '/voice-builder' },
      { num: '06', title: 'Skaner CHF', sub: 'Ocena obrzęków', href: '/skaner' },
    ],
  },
  {
    id: 'cms',
    name: 'CMS & Marketing',
    subtitle: '6 narzędzi wzrostu',
    centerLine1: 'Marketing',
    centerLine2: 'SEO i Studio',
    centerHref: '/admin/seo-analityka',
    mirror: false,
    items: [
      { num: '01', title: 'Sentinel Shield', sub: 'Wojskowe centrum', href: '/sentinel-shield', staticApp: true },
      { num: '02', title: 'E-Wizyty', sub: 'Teleporada z domu', href: '/e-wizyty' },
      { num: '03', title: 'Google Ads', sub: 'Kampanie EEA', href: '/admin/google-ads' },
      { num: '04', title: 'Landingi LP', sub: '4 specjalizacje', href: '/lp' },
      { num: '05', title: 'Search Control', sub: 'Google · 3D + GSC', href: '/admin/seo-analityka' },
      { num: '06', title: 'Design Studio', sub: 'Układy i szablony', href: '/design-studio' },
    ],
  },
  {
    id: 'clinic',
    name: 'Klinika & Sklep',
    subtitle: '6 procesów medycznych',
    centerLine1: 'Klinika',
    centerLine2: 'Wizyty i sklep',
    centerHref: '/admin/lekarze',
    mirror: true,
    items: [
      { num: '01', title: 'ZnanyLekarz', sub: 'Terminy i webhooki', href: '/admin/znanylekarz' },
      { num: '02', title: 'Opieka Milenki', sub: 'Baza 2 · gojenie', href: '/admin/opieka-gojenie', variant: 'pink-heart' },
      { num: '03', title: 'Usługi i Cennik', sub: 'Oferta zabiegów', href: '/admin/uslugi' },
      { num: '04', title: 'Lekarze', sub: 'Grafiki i profile', href: '/admin/lekarze' },
      { num: '05', title: 'Zamówienia', sub: 'Płatności P24', href: '/admin/zamowienia' },
      { num: '06', title: 'Magazyn CML', sub: 'Sklep i stany', href: '/admin/magazyn' },
    ],
  },
  {
    id: 'system',
    name: 'System & Dostępy',
    subtitle: '6 funkcji zaplecza',
    centerLine1: 'System',
    centerLine2: 'Zaplecze',
    centerHref: '/admin/bezpieczenstwo',
    mirror: false,
    items: [
      { num: '01', title: '2FA & Raporty', sub: 'Audyt dostępu', href: '/admin/bezpieczenstwo' },
      { num: '02', title: 'Panel Lekarza', sub: 'Wizyty gabinetu', href: '/lekarz' },
      { num: '03', title: 'Strefa Pacjenta', sub: 'Konto i poczekalnia', href: '/strefa-pacjenta' },
      { num: '04', title: 'Mail Powitalny', sub: 'Podgląd wysyłki', href: '/api/booking/reminders?preview=welcome', staticApp: true },
      { num: '05', title: 'Przypomnienia', sub: 'Automat 24h', href: '/api/booking/reminders?preview=reminder', staticApp: true },
      { num: '06', title: 'Pakiet Ikon', sub: 'Skróty na telefon', href: '/ikony-telefon' },
    ],
  },
];

function rotPt(x: number, y: number, deg: number, cx = 0, cy = 0): [number, number] {
  const r = (deg * Math.PI) / 180;
  const c = Math.cos(r);
  const s = Math.sin(r);
  return [cx + x * c - y * s, cy + x * s + y * c];
}

function polyWithRadii(pts: [number, number][], radii: number | number[]): string {
  const n = pts.length;
  let d = '';
  for (let i = 0; i < n; i++) {
    const prev = pts[(i + n - 1) % n];
    const curr = pts[i];
    const next = pts[(i + 1) % n];
    const r = Array.isArray(radii) ? radii[i] : radii;
    const v1x = prev[0] - curr[0];
    const v1y = prev[1] - curr[1];
    const v2x = next[0] - curr[0];
    const v2y = next[1] - curr[1];
    const l1 = Math.hypot(v1x, v1y) || 1;
    const l2 = Math.hypot(v2x, v2y) || 1;
    const d1 = Math.min(r, l1 * 0.42);
    const d2 = Math.min(r, l2 * 0.42);
    const ax = curr[0] + (v1x / l1) * d1;
    const ay = curr[1] + (v1y / l1) * d1;
    const bx = curr[0] + (v2x / l2) * d2;
    const by = curr[1] + (v2y / l2) * d2;
    d += `${i === 0 ? 'M' : ' L'}${ax.toFixed(1)},${ay.toFixed(1)} Q${curr[0].toFixed(1)},${curr[1].toFixed(1)} ${bx.toFixed(1)},${by.toFixed(1)}`;
  }
  return `${d} Z`;
}

function hexPath(cx: number, cy: number, r: number, cornerR = 12): string {
  const pts: [number, number][] = [];
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 180) * (60 * i);
    pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
  }
  return polyWithRadii(pts, cornerR);
}

// Consistent single-sided RIGHT illumination (80% right edges / 20% left edges)
function rightLitEdges(pts: [number, number][], radii: number[]): { primary80: string; secondary20: string } {
  const n = pts.length;
  const mx = pts.reduce((s, p) => s + p[0], 0) / n;
  const my = pts.reduce((s, p) => s + p[1], 0) / n;
  const step = (from: [number, number], to: [number, number], dist: number): [number, number] => {
    const dx = to[0] - from[0];
    const dy = to[1] - from[1];
    const l = Math.hypot(dx, dy) || 1;
    const d = Math.min(dist, l * 0.42);
    return [from[0] + (dx / l) * d, from[1] + (dy / l) * d];
  };
  const rightParts: string[] = [];
  const leftParts: string[] = [];
  for (let i = 0; i < n; i++) {
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];
    const ex = p2[0] - p1[0];
    const ey = p2[1] - p1[1];
    const len = Math.hypot(ex, ey) || 1;
    let nx = ey / len;
    let ny = -ex / len;
    const midX = (p1[0] + p2[0]) / 2;
    const midY = (p1[1] + p2[1]) / 2;
    if (nx * (midX - mx) + ny * (midY - my) < 0) {
      nx = -nx;
      ny = -ny;
    }
    const rightScore = nx * 0.94 + ny * -0.34;
    const sPt = step(p1, p2, radii[i]);
    const ePt = step(p2, p1, radii[(i + 1) % n]);
    const seg = `M${sPt[0].toFixed(1)},${sPt[1].toFixed(1)} L${ePt[0].toFixed(1)},${ePt[1].toFixed(1)}`;
    if (rightScore > 0.12) rightParts.push(seg);
    else leftParts.push(seg);
  }
  return { primary80: rightParts.join(' '), secondary20: leftParts.join(' ') };
}

function PetalIcon({ idx, variant }: { idx: number; variant?: 'pink-heart' }) {
  if (variant === 'pink-heart') {
    return (
      <path
        d="M0,8.2 C-0.5,7.8 -9.5,1.8 -9.5,-3.6 C-9.5,-6.9 -6.9,-9.2 -3.8,-9.2 C-1.9,-9.2 -0.6,-8.2 0,-6.9 C0.6,-8.2 1.9,-9.2 3.8,-9.2 C6.9,-9.2 9.5,-6.9 9.5,-3.6 C9.5,1.8 0.5,7.8 0,8.2 Z"
        fill="#e11d48"
        stroke="#be123c"
        strokeWidth="1.1"
      />
    );
  }
  switch (idx % 6) {
    case 0:
      return (
        <>
          <rect x="-8" y="-7" width="16" height="14" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <line x1="-8" y1="-2" x2="8" y2="-2" stroke="currentColor" strokeWidth="1.6" />
          <line x1="-4" y1="-10" x2="-4" y2="-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="4" y1="-10" x2="4" y2="-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </>
      );
    case 1:
      return (
        <>
          <rect x="-9" y="-7" width="18" height="11" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <line x1="-4" y1="8" x2="4" y2="8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="0" y1="4" x2="0" y2="8" stroke="currentColor" strokeWidth="1.8" />
        </>
      );
    case 2:
      return (
        <>
          <polygon points="0,-9 9,-4 0,1 -9,-4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <polyline points="-9,1 0,6 9,1" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 3:
      return (
        <>
          <circle cx="-2" cy="1" r="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="6" cy="-5" r="3" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </>
      );
    case 4:
      return (
        <>
          <rect x="-8" y="-8" width="5" height="16" rx="1.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <rect x="-1" y="-8" width="5" height="16" rx="1.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <line x1="7" y1="-6" x2="9" y2="8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </>
      );
    default:
      return (
        <>
          <polyline points="-8,6 -2,0 2,3 8,-6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="4,-6 8,-6 8,-2" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
  }
}

let fallbackAudioCtx: AudioContext | null = null;
function playTactileClick(isUp: boolean) {
  try {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    if (!fallbackAudioCtx) fallbackAudioCtx = new AC();
    if (fallbackAudioCtx.state === 'suspended') void fallbackAudioCtx.resume();
    const now = fallbackAudioCtx.currentTime;
    const bodyHz = isUp ? 64 : 112;
    const snapHz = isUp ? 2550 : 3450;
    const dur = isUp ? 0.008 : 0.014;

    const osc = fallbackAudioCtx.createOscillator();
    const g1 = fallbackAudioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(bodyHz * 1.35, now);
    osc.frequency.exponentialRampToValueAtTime(bodyHz, now + dur);
    g1.gain.setValueAtTime(isUp ? 0.12 : 0.2, now);
    g1.gain.exponentialRampToValueAtTime(0.0001, now + dur + 0.012);
    osc.connect(g1).connect(fallbackAudioCtx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.015);

    const snap = fallbackAudioCtx.createOscillator();
    const g2 = fallbackAudioCtx.createGain();
    snap.type = 'sine';
    snap.frequency.setValueAtTime(snapHz, now);
    snap.frequency.exponentialRampToValueAtTime(snapHz * 0.45, now + 0.004);
    g2.gain.setValueAtTime(isUp ? 0.07 : 0.14, now);
    g2.gain.exponentialRampToValueAtTime(0.0001, now + 0.0045);
    snap.connect(g2).connect(fallbackAudioCtx.destination);
    snap.start(now);
    snap.stop(now + 0.005);

    if (!isUp && typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(3);
    }
  } catch {
    // Ignore audio context restrictions
  }
}

function RosetteCard({
  rosette,
  rIdx,
  theme,
  asymmetric,
  onNavigate,
}: {
  rosette: RosetteGroup;
  rIdx: number;
  theme: 'light' | 'dark';
  asymmetric: boolean;
  onNavigate: (item: RosetteItem) => void;
}) {
  const [pressingKey, setPressingKey] = useState<string | null>(null);
  const dark = theme === 'dark';
  const uid = `${dark ? 'd' : 'l'}${rIdx}`;
  const cx = 500;
  const cy = 450;
  const mirror = asymmetric && rosette.mirror;

  const handlePress = (key: string) => {
    setPressingKey(key);
    playTactileClick(false);
  };
  const handleRelease = (key: string) => {
    if (pressingKey === key) {
      setPressingKey(null);
      playTactileClick(true);
    }
  };
  const handleActivate = (item: RosetteItem) => {
    setPressingKey(null);
    playTactileClick(true);
    onNavigate(item);
  };

  if (!dark) {
    // LIGHT VARIANT (#1 + #6): Small concave center hex (R=66) + 6 large asymmetric parallelograms (L=178, S=154)
    const L = 178;
    const S = 154;
    const x0 = -26;
    const y0 = -68;
    const dx = S * 0.5;
    const dy = (-S * Math.sqrt(3)) / 2;
    const basePts: [number, number][] = [
      [x0, y0],
      [x0 + L, y0],
      [x0 + L + dx, y0 + dy],
      [x0 + dx, y0 + dy],
    ];
    const cornerRadii = [10, 34, 10, 34];
    const baseCenter: [number, number] = [(basePts[0][0] + basePts[2][0]) / 2, (basePts[0][1] + basePts[2][1]) / 2];
    const baseIcon: [number, number] = [basePts[0][0] + 38, basePts[0][1] - 20];
    const baseNum: [number, number] = [basePts[2][0] - 34, basePts[2][1] + 24];

    const xform = (x: number, y: number, deg: number): [number, number] => {
      const [rx, ry] = rotPt(x, y, deg, cx, cy);
      return mirror ? [2 * cx - rx, ry] : [rx, ry];
    };

    const angles = [0, 60, 120, 180, 240, 300];
    const petalsData = angles.map((deg, i) => {
      const pts = basePts.map(([x, y]) => xform(x, y, deg));
      const [tx, ty] = xform(baseCenter[0], baseCenter[1], deg);
      const [ix, iy] = xform(baseIcon[0], baseIcon[1], deg);
      const [nx, ny] = xform(baseNum[0], baseNum[1], deg);
      const minX = Math.min(...pts.map((p) => p[0]));
      const maxX = Math.max(...pts.map((p) => p[0]));
      const midY = (Math.min(...pts.map((p) => p[1])) + Math.max(...pts.map((p) => p[1]))) / 2;
      const dTile = polyWithRadii(pts, cornerRadii);
      const { primary80, secondary20 } = rightLitEdges(pts, cornerRadii);
      const item = rosette.items[i];
      const isPink = item.variant === 'pink-heart';
      return { pts, tx, ty, ix, iy, nx, ny, minX, maxX, midY, dTile, primary80, secondary20, col: isPink ? '#ec4899' : LIGHT_GLOWS[i], isPink, item };
    });

    const dHex = hexPath(cx, cy, 66, 6);
    const dHexBowl = hexPath(cx, cy, 58, 5);

    return (
      <article className="bm-rosette-plate-light rounded-[24px] p-2 sm:p-2.5">
        <div className="mb-1 flex items-center justify-between gap-2">
          <h3 className="font-[family-name:var(--font-fraunces)] text-sm sm:text-base font-medium text-slate-900 truncate">
            {rIdx + 1}. {rosette.name}
          </h3>
          <span className="shrink-0 rounded-full bg-slate-900/6 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
            {rosette.subtitle}
          </span>
        </div>

        <svg className="mx-auto h-auto w-full max-w-[520px] overflow-visible select-none" viewBox="194 138 612 624" role="group" aria-label={rosette.name}>
          <defs>
            {petalsData.map((pd, i) => (
              <Fragment key={`grad-${i}`}>
                <linearGradient id={`surf-${uid}-${i}`} gradientUnits="userSpaceOnUse" x1={pd.maxX} y1={pd.midY - 24} x2={pd.minX} y2={pd.midY + 24}>
                  <stop offset="0%" stopColor={pd.isPink ? '#fff1f5' : '#ffffff'} />
                  <stop offset="36%" stopColor={pd.isPink ? '#ffe0eb' : '#f7fafc'} />
                  <stop offset="76%" stopColor={pd.isPink ? '#fbcfe0' : '#e4ecf2'} />
                  <stop offset="100%" stopColor={pd.isPink ? '#f5b8cf' : '#d4dfe8'} />
                </linearGradient>
                <radialGradient id={`sheen-${uid}-${i}`} gradientUnits="userSpaceOnUse" cx={pd.maxX - 18} cy={pd.midY - 18} r="165">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.88" />
                  <stop offset="48%" stopColor="#ffffff" stopOpacity="0.20" />
                  <stop offset="100%" stopColor="#64748b" stopOpacity="0.09" />
                </radialGradient>
              </Fragment>
            ))}
            <linearGradient id={`rimShade-${uid}`} x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.90" />
              <stop offset="55%" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="100%" stopColor="#64748b" stopOpacity="0.26" />
            </linearGradient>
            <linearGradient id={`hexRim-${uid}`} x1="88%" y1="8%" x2="12%" y2="92%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="55%" stopColor="#e6eef4" />
              <stop offset="100%" stopColor="#c5d3de" />
            </linearGradient>
            <linearGradient id={`hexConcave-${uid}`} x1="86%" y1="10%" x2="14%" y2="90%">
              <stop offset="0%" stopColor="#c6d4df" />
              <stop offset="30%" stopColor="#dfe8ef" />
              <stop offset="70%" stopColor="#f5f8fb" />
              <stop offset="100%" stopColor="#ffffff" />
            </linearGradient>
            <linearGradient id={`hexHalo-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#14b8a6" />
              <stop offset="50%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
            <filter id={`shadFar-${uid}`} x="-45%" y="-45%" width="190%" height="190%">
              <feGaussianBlur stdDeviation="15" />
            </filter>
            <filter id={`shadNear-${uid}`} x="-35%" y="-35%" width="170%" height="170%">
              <feGaussianBlur stdDeviation="5.5" />
            </filter>
            <filter id={`glow-${uid}`} x="-45%" y="-45%" width="190%" height="190%">
              <feGaussianBlur stdDeviation="11" />
            </filter>
            <filter id={`glowWide-${uid}`} x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="22" />
            </filter>
            <filter id={`insetLight-${uid}`} x="-25%" y="-25%" width="150%" height="150%">
              <feComponentTransfer in="SourceAlpha">
                <feFuncA type="table" tableValues="1 0" />
              </feComponentTransfer>
              <feGaussianBlur stdDeviation="6.5" />
              <feOffset dx="-5" dy="7" result="offsetblur" />
              <feFlood floodColor="#334155" floodOpacity="0.28" result="color" />
              <feComposite in2="offsetblur" operator="in" />
              <feComposite in2="SourceAlpha" operator="in" />
              <feMerge>
                <feMergeNode in="SourceGraphic" />
                <feMergeNode />
              </feMerge>
            </filter>
          </defs>

          {petalsData.map((pd, i) => {
            const key = `${rIdx}-${i}`;
            return (
              <g
                key={key}
                role="button"
                tabIndex={0}
                aria-label={`${pd.item.title} — ${pd.item.sub}`}
                className={`bm-rosette-petal ${pressingKey === key ? 'is-pressing' : ''}`}
                onPointerDown={() => handlePress(key)}
                onPointerUp={() => handleRelease(key)}
                onClick={() => handleActivate(pd.item)}
                onPointerLeave={() => setPressingKey(null)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    playTactileClick(false);
                    onNavigate(pd.item);
                  }
                }}
              >
                <path d={pd.dTile} fill="#2b3d4f" fillOpacity="0.22" transform="translate(-14, 18)" filter={`url(#shadFar-${uid})`} />
                <path d={pd.dTile} fill="#1e2d3d" fillOpacity="0.14" transform="translate(-5, 7)" filter={`url(#shadNear-${uid})`} />
                {/* Subtle right-shifted ambient glow (Ref #6 palette, calmer resting glow, slow bloom on hover) */}
                <path className="bm-glow-wide" d={pd.dTile} fill={pd.col} transform="translate(8, 5)" filter={`url(#glowWide-${uid})`} />
                <path className="bm-glow-tight" d={pd.dTile} fill={pd.col} transform="translate(6, 2)" filter={`url(#glow-${uid})`} />
                {/* 80% RIGHT edge subtle luminous accent + 20% LEFT subordinate edge */}
                <path className="bm-edge-80" d={pd.primary80} fill="none" stroke={pd.col} strokeWidth="10" strokeLinecap="round" transform="translate(4, 1.5)" filter={`url(#glow-${uid})`} />
                <path className="bm-edge-20" d={pd.secondary20} fill="none" stroke={pd.col} strokeWidth="4.5" strokeLinecap="round" filter={`url(#glow-${uid})`} />

                <path d={pd.dTile} fill={`url(#surf-${uid}-${i})`} stroke="#ffffff" strokeOpacity="0.92" strokeWidth="1.2" />
                <path d={pd.dTile} fill={`url(#sheen-${uid}-${i})`} />
                <path d={pd.primary80} fill="none" stroke="#ffffff" strokeOpacity="0.96" strokeWidth="2.4" strokeLinecap="round" />
                <path d={pd.secondary20} fill="none" stroke="#ffffff" strokeOpacity="0.26" strokeWidth="1.1" strokeLinecap="round" />
                <path className="bm-rim-80" d={pd.primary80} fill="none" stroke={pd.col} strokeWidth="2" strokeLinecap="round" />
                <path className="bm-rim-20" d={pd.secondary20} fill="none" stroke={pd.col} strokeWidth="1" strokeLinecap="round" />
                <path d={pd.dTile} fill="none" stroke={`url(#rimShade-${uid})`} strokeWidth="1.1" />

                <g
                  transform={
                    pd.isPink
                      ? `translate(${pd.tx.toFixed(1)}, ${(pd.ty + 52).toFixed(1)}) scale(1.18)`
                      : `translate(${pd.ix.toFixed(1)}, ${pd.iy.toFixed(1)})`
                  }
                  style={{ color: pd.isPink ? '#e11d48' : pd.col }}
                >
                  <PetalIcon idx={i} variant={pd.item.variant} />
                </g>
                <text x={pd.nx.toFixed(1)} y={(pd.ny + 5).toFixed(1)} textAnchor="middle" fill={pd.isPink ? '#db2777' : pd.col} fontSize="18" fontWeight="800">
                  {pd.item.num}
                </text>
                <text x={pd.tx.toFixed(1)} y={(pd.ty - 3).toFixed(1)} textAnchor="middle" fill={pd.isPink ? '#831843' : '#0f172a'} fontSize="17" fontWeight="700">
                  {pd.item.title}
                </text>
                <text x={pd.tx.toFixed(1)} y={(pd.ty + 16).toFixed(1)} textAnchor="middle" fill={pd.isPink ? '#9d174d' : '#475569'} fontSize="13.2" fontWeight="600">
                  {pd.item.sub}
                </text>
              </g>
            );
          })}

          {/* Compact sculpted concave central hexagon */}
          <g role="button" tabIndex={0} aria-label={`${rosette.centerLine1} ${rosette.centerLine2}`} className="bm-rosette-petal" onPointerDown={() => playTactileClick(false)} onPointerUp={() => playTactileClick(true)} onClick={() => onNavigate({ num: '00', title: rosette.centerLine1, sub: rosette.centerLine2, href: rosette.centerHref, staticApp: rosette.centerStatic })}>
            <path d={dHex} fill="#2b3d4f" fillOpacity="0.22" transform="translate(-12, 16)" filter={`url(#shadFar-${uid})`} />
            <path d={dHex} fill="#1e2d3d" fillOpacity="0.14" transform="translate(-4, 6)" filter={`url(#shadNear-${uid})`} />
            <path className="bm-glow-tight" d={dHex} fill={`url(#hexHalo-${uid})`} transform="translate(3, 3)" filter={`url(#glow-${uid})`} />
            <path d={dHex} fill={`url(#hexRim-${uid})`} stroke="#ffffff" strokeOpacity="0.92" strokeWidth="1.3" />
            <path d={dHexBowl} fill={`url(#hexConcave-${uid})`} filter={`url(#insetLight-${uid})`} />
            <g transform={`translate(${cx}, ${cy - 22}) scale(0.92)`} style={{ color: '#0ea5e9' }}>
              <PetalIcon idx={rIdx} />
            </g>
            <text x={cx} y={cy + 6} textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="700" className="font-[family-name:var(--font-fraunces)]">
              {rosette.centerLine1}
            </text>
            <text x={cx} y={cy + 22} textAnchor="middle" fill="#475569" fontSize="10" fontWeight="600">
              {rosette.centerLine2}
            </text>
          </g>
        </svg>
      </article>
    );
  }

  // DARK VARIANT (#8): 6-arm dark metallic chassis + compact concave center hex + 6 right-lit dark hexagons
  const angleShift = mirror ? 30 : 0;
  const hexAngles = [-90, -30, 30, 90, 150, 210].map((a) => a + angleShift);
  const armAngles = [-60, 0, 60].map((a) => a + angleShift);
  const dCenterSocket = hexPath(cx, cy + 6, 80, 13);
  const dCenterTop = hexPath(cx, cy, 72, 12);
  const dCenterBowl = hexPath(cx, cy, 63, 10);

  return (
    <article className="bm-rosette-plate-dark rounded-[24px] p-2 sm:p-2.5">
      <div className="mb-1 flex items-center justify-between gap-2">
        <h3 className="font-[family-name:var(--font-fraunces)] text-sm sm:text-base font-medium text-white truncate">
          {rIdx + 1}. {rosette.name}
        </h3>
        <span className="shrink-0 rounded-full bg-white/8 px-2 py-0.5 text-[10px] font-semibold text-slate-300">
          {rosette.subtitle}
        </span>
      </div>

      <svg className="mx-auto h-auto w-full max-w-[520px] overflow-visible select-none" viewBox="194 142 612 620" role="group" aria-label={rosette.name}>
        <defs>
          <linearGradient id={`chassis-${uid}`} x1="92%" y1="10%" x2="8%" y2="90%">
            <stop offset="0%" stopColor="#485060" />
            <stop offset="50%" stopColor="#313744" />
            <stop offset="100%" stopColor="#20242e" />
          </linearGradient>
          <linearGradient id={`dhex-${uid}`} x1="92%" y1="12%" x2="8%" y2="88%">
            <stop offset="0%" stopColor="#454d5c" />
            <stop offset="48%" stopColor="#2c323e" />
            <stop offset="100%" stopColor="#191d26" />
          </linearGradient>
          <linearGradient id={`dhexPink-${uid}`} x1="92%" y1="12%" x2="8%" y2="88%">
            <stop offset="0%" stopColor="#6b2746" />
            <stop offset="48%" stopColor="#46192e" />
            <stop offset="100%" stopColor="#270e1a" />
          </linearGradient>
          <linearGradient id={`dconcave-${uid}`} x1="86%" y1="10%" x2="14%" y2="90%">
            <stop offset="0%" stopColor="#11141b" />
            <stop offset="48%" stopColor="#212631" />
            <stop offset="100%" stopColor="#3e4656" />
          </linearGradient>
          <radialGradient id={`dsheen-${uid}`} cx="82%" cy="24%" r="72%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.14" />
            <stop offset="55%" stopColor="#ffffff" stopOpacity="0.02" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.22" />
          </radialGradient>
          <filter id={`dshad-${uid}`} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="12" />
          </filter>
          <filter id={`dglow-${uid}`} x="-45%" y="-45%" width="190%" height="190%">
            <feGaussianBlur stdDeviation="9" />
          </filter>
          <filter id={`dglowWide-${uid}`} x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="20" />
          </filter>
          <filter id={`dinset-${uid}`} x="-25%" y="-25%" width="150%" height="150%">
            <feComponentTransfer in="SourceAlpha">
              <feFuncA type="table" tableValues="1 0" />
            </feComponentTransfer>
            <feGaussianBlur stdDeviation="6.5" />
            <feOffset dx="-5" dy="7" result="offsetblur" />
            <feFlood floodColor="#000000" floodOpacity="0.72" result="color" />
            <feComposite in2="offsetblur" operator="in" />
            <feComposite in2="SourceAlpha" operator="in" />
            <feMerge>
              <feMergeNode in="SourceGraphic" />
              <feMergeNode />
            </feMerge>
          </filter>
        </defs>

        <g transform="translate(-8, 16)" opacity="0.62" filter={`url(#dshad-${uid})`}>
          {armAngles.map((deg, idx) => (
            <rect key={idx} x={cx - 26} y={cy - 280} width="52" height="560" rx="18" fill={`url(#chassis-${uid})`} transform={`rotate(${deg + 90} ${cx} ${cy})`} />
          ))}
          <circle cx={cx} cy={cy} r="222" fill={`url(#chassis-${uid})`} />
        </g>
        <g>
          {armAngles.map((deg, idx) => (
            <rect key={idx} x={cx - 26} y={cy - 280} width="52" height="560" rx="18" fill={`url(#chassis-${uid})`} stroke="rgba(255,255,255,0.08)" strokeWidth="1.4" transform={`rotate(${deg + 90} ${cx} ${cy})`} />
          ))}
          <circle cx={cx} cy={cy} r="222" fill={`url(#chassis-${uid})`} stroke="rgba(255,255,255,0.06)" strokeWidth="1.4" />
        </g>

        {hexAngles.map((deg, i) => {
          const item = rosette.items[i];
          const isPink = item.variant === 'pink-heart';
          const col = isPink ? '#f472b6' : DARK_GLOWS[i];
          const [px, py] = rotPt(0, -186, deg + 90, cx, cy);
          const dSocket = hexPath(px, py + 5, 102, 15);
          const dTop = hexPath(px, py, 94, 14);
          const dInner = hexPath(px, py, 88, 13);
          const hPts: [number, number][] = [];
          for (let k = 0; k < 6; k++) {
            const a = (Math.PI / 180) * (60 * k);
            hPts.push([px + 94 * Math.cos(a), py + 94 * Math.sin(a)]);
          }
          const { primary80, secondary20 } = rightLitEdges(hPts, [14, 14, 14, 14, 14, 14]);
          const key = `${rIdx}-${i}`;
          return (
            <g
              key={key}
              role="button"
              tabIndex={0}
              aria-label={`${item.title} — ${item.sub}`}
              className={`bm-rosette-petal ${pressingKey === key ? 'is-pressing' : ''}`}
              onPointerDown={() => handlePress(key)}
              onPointerUp={() => handleRelease(key)}
              onClick={() => handleActivate(item)}
              onPointerLeave={() => setPressingKey(null)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  playTactileClick(false);
                  onNavigate(item);
                }
              }}
            >
              <path d={dSocket} fill="#0a0c11" fillOpacity="0.86" filter={`url(#dshad-${uid})`} />
              <path className="bm-glow-wide" d={dTop} fill={col} transform="translate(5, 2)" filter={`url(#dglowWide-${uid})`} />
              <path className="bm-glow-tight" d={dTop} fill="none" stroke={col} strokeWidth="9" transform="translate(3, 1)" filter={`url(#dglow-${uid})`} />
              <path className="bm-edge-80" d={primary80} fill="none" stroke={col} strokeWidth="10" strokeLinecap="round" transform="translate(3, 1)" filter={`url(#dglow-${uid})`} />
              <path className="bm-edge-20" d={secondary20} fill="none" stroke={col} strokeWidth="4" strokeLinecap="round" filter={`url(#dglow-${uid})`} />
              <path d={dTop} fill={isPink ? `url(#dhexPink-${uid})` : `url(#dhex-${uid})`} stroke={col} strokeOpacity={isPink ? '0.55' : '0.28'} strokeWidth="1.4" />
              <path d={dTop} fill={`url(#dsheen-${uid})`} />
              <path d={primary80} fill="none" stroke={col} strokeWidth="2.4" strokeLinecap="round" />
              <path d={secondary20} fill="none" stroke={col} strokeOpacity="0.32" strokeWidth="1.2" strokeLinecap="round" />
              <path d={dInner} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1.1" />

              <text x={px.toFixed(1)} y={(py - 32).toFixed(1)} textAnchor="middle" fill={col} fontSize="18" fontWeight="800">
                {item.num}
              </text>
              <text x={px.toFixed(1)} y={(py - 2).toFixed(1)} textAnchor="middle" fill="#f8fafc" fontSize="15" fontWeight="700">
                {item.title}
              </text>
              <text x={px.toFixed(1)} y={(py + 18).toFixed(1)} textAnchor="middle" fill="#9aa5b6" fontSize="11.5" fontWeight="500">
                {item.sub}
              </text>
              <g transform={`translate(${px.toFixed(1)}, ${(py + 44).toFixed(1)}) ${isPink ? 'scale(1.18)' : 'scale(0.95)'}`} style={{ color: isPink ? '#ef4444' : col }}>
                <PetalIcon idx={i} variant={item.variant} />
              </g>
            </g>
          );
        })}

        <g role="button" tabIndex={0} aria-label={`${rosette.centerLine1} ${rosette.centerLine2}`} className="bm-rosette-petal" onPointerDown={() => playTactileClick(false)} onPointerUp={() => playTactileClick(true)} onClick={() => onNavigate({ num: '00', title: rosette.centerLine1, sub: rosette.centerLine2, href: rosette.centerHref, staticApp: rosette.centerStatic })}>
          <path d={dCenterSocket} fill="#080a0f" fillOpacity="0.9" filter={`url(#dshad-${uid})`} />
          <path d={dCenterTop} fill={`url(#dhex-${uid})`} stroke="rgba(255,255,255,0.55)" strokeWidth="1.8" />
          <path d={dCenterBowl} fill={`url(#dconcave-${uid})`} filter={`url(#dinset-${uid})`} />
          <g transform={`translate(${cx}, ${cy - 22}) scale(0.92)`} style={{ color: '#f8fafc' }}>
            <PetalIcon idx={rIdx} />
          </g>
          <text x={cx} y={cy + 6} textAnchor="middle" fill="#f8fafc" fontSize="15" fontWeight="700" className="font-[family-name:var(--font-fraunces)]">
            {rosette.centerLine1}
          </text>
          <text x={cx} y={cy + 22} textAnchor="middle" fill="#9aa5b6" fontSize="10" fontWeight="600">
            {rosette.centerLine2}
          </text>
        </g>
      </svg>
    </article>
  );
}

export default function AdminRosettesPanel() {
  const router = useRouter();
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [lightBg, setLightBg] = useState<'silk' | 'facets' | 'clean'>('silk');
  const [asymmetric, setAsymmetric] = useState(true);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('bm-admin-rosette-theme');
      if (saved === 'light' || saved === 'dark') setTheme(saved);
      const savedBg = localStorage.getItem('bm-admin-rosette-bg');
      if (savedBg === 'facets' || savedBg === 'silk' || savedBg === 'clean') setLightBg(savedBg);
    } catch {}
  }, []);

  const setAndSaveTheme = (next: 'light' | 'dark') => {
    setTheme(next);
    try {
      localStorage.setItem('bm-admin-rosette-theme', next);
    } catch {}
  };

  const setAndSaveLightBg = (next: 'silk' | 'facets' | 'clean') => {
    setLightBg(next);
    setAndSaveTheme('light');
    try {
      localStorage.setItem('bm-admin-rosette-bg', next);
    } catch {}
  };

  const handleNavigate = (item: RosetteItem) => {
    if (item.staticApp || item.external) {
      window.location.assign(item.href);
    } else {
      router.push(item.href);
    }
  };

  const lightBgStyle =
    theme === 'light' && lightBg !== 'clean'
        ? {
            backgroundImage: `linear-gradient(155deg, rgba(255,255,255,0.18) 0%, rgba(248,250,252,0.12) 55%, rgba(235,241,247,0.22) 100%), url('${
              lightBg === 'facets' ? '/assets/admin-bg/white-facets.svg' : '/assets/admin-bg/white-gold-silk.svg'
            }')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }
        : theme === 'dark'
          ? {
              backgroundImage:
                "linear-gradient(155deg, rgba(16,19,26,0.48) 0%, rgba(12,15,21,0.40) 55%, rgba(8,10,15,0.58) 100%), url('/assets/admin-bg/dark-facets.svg')",
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }
          : undefined;

  return (
    <section
      style={lightBgStyle}
      className={`rounded-3xl border p-2.5 sm:p-4 transition-all ${
        theme === 'light'
          ? 'border-white/80 bg-gradient-to-br from-[#f4f7fa] via-[#e6edf4] to-[#d0dce6] text-slate-900 shadow-2xl'
          : 'border-white/10 bg-gradient-to-br from-[#2a303b] via-[#1f242d] to-[#15181f] text-white shadow-2xl'
      }`}
    >
      <style jsx global>{`
        .bm-rosette-plate-light {
          background:
            radial-gradient(ellipse at 74% 16%, rgba(255, 255, 255, 0.82) 0%, rgba(246, 249, 252, 0.64) 48%, rgba(208, 220, 232, 0.58) 100%),
            linear-gradient(220deg, rgba(255, 255, 255, 0.72) 0%, rgba(232, 239, 246, 0.64) 55%, rgba(198, 212, 224, 0.62) 100%);
          backdrop-filter: blur(4px);
          border: 1.5px solid rgba(255, 255, 255, 0.9);
          box-shadow:
            -3px 6px 0 rgba(196, 210, 224, 0.78),
            -5px 9px 0 rgba(154, 174, 192, 0.44),
            -18px 26px 52px rgba(20, 34, 48, 0.24),
            -5px 10px 18px rgba(20, 34, 48, 0.12),
            inset 1.5px 1.5px 0 rgba(255, 255, 255, 0.95),
            inset -16px -18px 34px rgba(112, 134, 154, 0.22);
        }
        .bm-rosette-plate-dark {
          background:
            radial-gradient(ellipse at 28% 18%, rgba(88, 99, 118, 0.42) 0%, rgba(44, 50, 62, 0.65) 48%, rgba(22, 26, 34, 0.92) 100%),
            linear-gradient(145deg, rgba(46,52,64,0.72) 0%, rgba(28,32,40,0.70) 55%, rgba(16,19,26,0.78) 100%);
          backdrop-filter: blur(4px);
          border: 1.5px solid rgba(255, 255, 255, 0.14);
          box-shadow:
            -3px 6px 0 rgba(14, 17, 23, 0.88),
            -5px 9px 0 rgba(6, 8, 12, 0.64),
            -18px 28px 60px rgba(0, 0, 0, 0.68),
            inset 1.5px 1.5px 0 rgba(255, 255, 255, 0.16),
            inset -16px -18px 34px rgba(0, 0, 0, 0.46);
        }
        .bm-rosette-petal {
          cursor: pointer;
          outline: none;
          transition: transform 0.08s cubic-bezier(0.2, 0.9, 0.3, 1);
        }
        .bm-rosette-petal.is-pressing,
        .bm-rosette-petal:active {
          transform: translateY(1.5px);
        }
        /* Subtle resting backlight + calm slow bloom underneath on hover (ZERO jump) */
        .bm-rosette-petal .bm-glow-tight {
          opacity: 0.11;
          transition: opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .bm-rosette-petal .bm-glow-wide {
          opacity: 0.02;
          transition: opacity 0.85s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .bm-rosette-petal .bm-edge-80 {
          opacity: 0.3;
          transition: opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .bm-rosette-petal .bm-edge-20 {
          opacity: 0.08;
          transition: opacity 0.75s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .bm-rosette-petal .bm-rim-80 {
          opacity: 0.18;
          transition: opacity 0.6s ease;
        }
        .bm-rosette-petal .bm-rim-20 {
          opacity: 0.05;
          transition: opacity 0.6s ease;
        }
        .bm-rosette-petal:hover .bm-glow-tight,
        .bm-rosette-petal:focus-visible .bm-glow-tight {
          opacity: 0.68;
        }
        .bm-rosette-petal:hover .bm-glow-wide,
        .bm-rosette-petal:focus-visible .bm-glow-wide {
          opacity: 0.42;
        }
        .bm-rosette-petal:hover .bm-edge-80,
        .bm-rosette-petal:focus-visible .bm-edge-80 {
          opacity: 0.8;
        }
        .bm-rosette-petal:hover .bm-edge-20,
        .bm-rosette-petal:focus-visible .bm-edge-20 {
          opacity: 0.2;
        }
        .bm-rosette-petal:hover .bm-rim-80,
        .bm-rosette-petal:focus-visible .bm-rim-80 {
          opacity: 0.78;
        }
        .bm-rosette-petal:hover .bm-rim-20,
        .bm-rosette-petal:focus-visible .bm-rim-20 {
          opacity: 0.18;
        }
      `}</style>

      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className={`font-[family-name:var(--font-fraunces)] text-xl font-semibold ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
            Centrum Modułów BM Clinic — 5 Rozet (30 funkcji)
          </h2>
          <p className={`text-xs ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
            Układ 3 + 2 · subtelne światło z prawej strony (80/20) · wciśnięcie 1,5 px z dźwiękiem kliknięcia
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className={`inline-flex rounded-xl p-1 text-xs font-semibold ${theme === 'light' ? 'bg-slate-900/8' : 'bg-white/8'}`}>
            <button
              type="button"
              onClick={() => setAndSaveTheme('light')}
              className={`rounded-lg px-3 py-1.5 transition ${theme === 'light' ? 'bg-slate-900 text-white shadow' : 'text-slate-400 hover:text-white'}`}
            >
              Jasny 3D (równoległoboki)
            </button>
            <button
              type="button"
              onClick={() => setAndSaveTheme('dark')}
              className={`rounded-lg px-3 py-1.5 transition ${theme === 'dark' ? 'bg-white text-slate-900 shadow' : 'text-slate-800 hover:text-slate-950'}`}
            >
              Ciemny 3D (sześciokąty)
            </button>
          </div>

          {theme === 'light' && (
            <div className="inline-flex rounded-xl bg-slate-900/8 p-1 text-xs font-semibold backdrop-blur-sm">
              <button
                type="button"
                onClick={() => setAndSaveLightBg('facets')}
                className={`rounded-lg px-2.5 py-1.5 transition ${lightBg === 'facets' ? 'bg-white text-slate-900 shadow' : 'text-slate-800 hover:text-slate-950'}`}
              >
                Tło: Kryształ 3D
              </button>
              <button
                type="button"
                onClick={() => setAndSaveLightBg('silk')}
                className={`rounded-lg px-2.5 py-1.5 transition ${lightBg === 'silk' ? 'bg-white text-slate-900 shadow' : 'text-slate-800 hover:text-slate-950'}`}
              >
                Tło: Jedwab &amp; Złoto
              </button>
              <button
                type="button"
                onClick={() => setAndSaveLightBg('clean')}
                className={`rounded-lg px-2.5 py-1.5 transition ${lightBg === 'clean' ? 'bg-white text-slate-900 shadow' : 'text-slate-800 hover:text-slate-950'}`}
              >
                Gładkie
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => setAsymmetric((v) => !v)}
            className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
              theme === 'light'
                ? 'border-slate-900/15 bg-white/70 text-slate-800 hover:bg-white'
                : 'border-white/15 bg-white/8 text-slate-200 hover:bg-white/14'
            }`}
          >
            {asymmetric ? 'Układ: asymetryczny (do środka)' : 'Układ: jednokierunkowy'}
          </button>
        </div>
      </div>

      {/* Bezpośredni pasek szybkiego dostępu — 1 klik do Chronos Vault, Mapy Myśli, Sentinel Shield i Wizyt */}
      <div className={`mb-3.5 flex flex-wrap items-center gap-2 rounded-2xl border p-2.5 ${theme === 'light' ? 'border-slate-300/80 bg-white/95 text-slate-900 shadow-sm' : 'border-white/15 bg-slate-900/95 text-white shadow-lg'}`}>
        <span className={`px-2 text-[11px] font-bold uppercase tracking-wider ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
          Szybki dostęp:
        </span>
        <a href="/vault/index.html" className="inline-flex items-center gap-1.5 rounded-xl bg-violet-700 hover:bg-violet-600 px-3.5 py-2 text-xs font-bold text-white shadow transition no-underline">
          🟣 Chronos Vault (cała aplikacja)
        </a>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/taskkill/index.html?map=scalenie-3016" className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B3037] hover:bg-[#134E5E] border border-[#7ee8f0]/40 px-3.5 py-2 text-xs font-bold text-[#e6f7f9] shadow transition no-underline">
          🌿 Duża Mapa Myśli
        </a>
        <Link href="/admin/visual-sitemap" className="inline-flex items-center gap-1.5 rounded-xl bg-[#1E1E1E] hover:bg-[#2C2C2C] border border-[#DFC6A7]/60 px-3.5 py-2 text-xs font-bold text-[#F4E3C9] shadow transition no-underline">
          🎨 Mapa ekranów UI / Visual Sitemap
        </Link>
        <a href="/sentinel-shield" className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-amber-400/50 px-3.5 py-2 text-xs font-bold text-amber-200 shadow transition no-underline">
          🛡️ Sentinel Shield
        </a>
        <a href="/lekarz" className="inline-flex items-center gap-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-500/40 px-3.5 py-2 text-xs font-bold text-white shadow transition no-underline">
          🩺 Wizyty Lekarza
        </a>
        <a href="/admin/seo-analityka" className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 px-3.5 py-2 text-xs font-bold text-slate-950 shadow transition no-underline">
          🔍 Google Search Control
        </a>
      </div>

      {/* Compact 5-rosette single-screen layout: 3 top + 2 centered bottom */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
        {ROSETTES.slice(0, 3).map((r, idx) => (
          <RosetteCard key={r.id} rosette={r} rIdx={idx} theme={theme} asymmetric={asymmetric} onNavigate={handleNavigate} />
        ))}
      </div>
      <div className="mx-auto mt-3.5 grid grid-cols-1 gap-3 md:grid-cols-2 lg:w-[66.6667%]">
        {ROSETTES.slice(3, 5).map((r, idx) => (
          <RosetteCard key={r.id} rosette={r} rIdx={idx + 3} theme={theme} asymmetric={asymmetric} onNavigate={handleNavigate} />
        ))}
      </div>
    </section>
  );
}
