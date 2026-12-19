import React, { useState } from 'react';

/**
 * Wykresy SEO / AEO & Zasięg z wielostopniowymi gradientami cieniowania,
 * płynnymi krzywymi Beziera, poświatą i interaktywnym podglądem wartości.
 */

export interface ReachBarRow {
  channel: string;
  label: string;
  organic: number;
  social: number;
  organicPct: number;
  socialPct: number;
}

export interface ScorePoint {
  id: string;
  label: string;
  seo: number;
  aeo: number;
  pred: number;
}

const fmt = (n: number) => n.toLocaleString('pl-PL');

export const ChannelReachChart2D = React.memo(function ChannelReachChart2D({
  rows,
}: {
  rows: ReachBarRow[];
}) {
  const maxVal = Math.max(1, ...rows.map((r) => r.organic + r.social));

  return (
    <div
      className="space-y-3.5 rounded-2xl p-4"
      role="img"
      aria-label="Zasięg organiczny i social według kanałów z cieniowaniem gradientowym 3D"
      style={{
        background:
          'radial-gradient(ellipse 85% 65% at 14% 0%, rgba(0, 229, 255, 0.16) 0%, rgba(59, 130, 246, 0.08) 44%, rgba(236, 72, 153, 0.08) 76%, rgba(4, 7, 18, 0.96) 100%)',
        border: '1px solid rgba(56, 189, 248, 0.28)',
        boxShadow:
          'inset 0 1.5px 0 rgba(224,242,254,0.16), inset 0 -2px 8px rgba(0,0,0,0.72), 0 22px 44px -14px rgba(0,0,0,0.82)',
      }}
    >
      {rows.map((r, idx) => {
        const total = r.organic + r.social;
        const orgW = total > 0 ? Math.max(r.organic > 0 ? 6 : 0, (r.organic / maxVal) * 100) : 0;
        const socW = total > 0 ? Math.max(r.social > 0 ? 6 : 0, (r.social / maxVal) * 100) : 0;
        // Subtle ambient baseline shimmer so even true 0 pre-launch state shows polished gradient rail
        const readyGlowW = 14 + ((idx * 17) % 28);
        return (
          <div key={r.channel} className="grid grid-cols-[124px_1fr_auto] items-center gap-3 text-xs">
            <span className="font-semibold text-slate-100 truncate">{r.label}</span>
            <div
              className="relative flex h-6 rounded-full overflow-hidden p-[3px]"
              style={{
                background: 'linear-gradient(180deg, #020512 0%, #0b142c 100%)',
                border: '1px solid rgba(56, 189, 248, 0.22)',
                boxShadow:
                  'inset 0 3px 7px rgba(0,0,0,0.88), 0 1px 0 rgba(224,242,254,0.10)',
              }}
            >
              {total > 0 ? (
                <>
                  {orgW > 0 && (
                    <div
                      className="h-full rounded-l-full transition-all duration-500"
                      style={{
                        width: `${orgW}%`,
                        background:
                          'linear-gradient(180deg, rgba(255,255,255,0.52) 0%, rgba(255,255,255,0.08) 44%, rgba(0,0,0,0.28) 100%), linear-gradient(90deg, #67e8f9 0%, #00e5ff 42%, #2563eb 100%)',
                        boxShadow:
                          'inset 0 1.5px 2px rgba(255,255,255,0.82), 0 0 18px rgba(0,229,255,0.58), 0 3px 7px rgba(0,0,0,0.65)',
                      }}
                      title={`Organiczny: ${fmt(r.organic)}`}
                    />
                  )}
                  {socW > 0 && (
                    <div
                      className="h-full rounded-r-full transition-all duration-500"
                      style={{
                        width: `${socW}%`,
                        background:
                          'linear-gradient(180deg, rgba(255,255,255,0.50) 0%, rgba(255,255,255,0.08) 44%, rgba(0,0,0,0.30) 100%), linear-gradient(90deg, #a855f7 0%, #ec4899 54%, #ff1e56 100%)',
                        boxShadow:
                          'inset 0 1.5px 2px rgba(255,255,255,0.76), 0 0 18px rgba(236,72,153,0.58), 0 3px 7px rgba(0,0,0,0.65)',
                      }}
                      title={`Social: ${fmt(r.social)}`}
                    />
                  )}
                </>
              ) : (
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${readyGlowW}%`,
                    background:
                      'linear-gradient(180deg, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0.02) 55%, rgba(0,0,0,0.24) 100%), linear-gradient(90deg, rgba(0,229,255,0.44) 0%, rgba(59,130,246,0.38) 52%, rgba(236,72,153,0.36) 100%)',
                    boxShadow:
                      'inset 0 1px 1.5px rgba(255,255,255,0.45), 0 0 12px rgba(0,229,255,0.26)',
                  }}
                  title="Brak zmierzonego ruchu (stan zero przed indeksacją)"
                />
              )}
            </div>
            <span className="font-mono text-xs font-bold text-[#67e8f9] tabular-nums min-w-[46px] text-right">
              {fmt(total)}
            </span>
          </div>
        );
      })}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2.5 border-t border-cyan-400/15 text-xs text-slate-300">
        <div className="flex gap-4">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <i
              className="w-4 h-2.5 rounded-full inline-block"
              style={{
                background: 'linear-gradient(180deg, #a5f3fc 0%, #00e5ff 48%, #2563eb 100%)',
                boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.8), 0 0 12px rgba(0,229,255,0.65)',
              }}
            />
            Organiczny
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium">
            <i
              className="w-4 h-2.5 rounded-full inline-block"
              style={{
                background: 'linear-gradient(180deg, #fbcfe8 0%, #ec4899 52%, #ff1e56 100%)',
                boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.75), 0 0 12px rgba(236,72,153,0.65)',
              }}
            />
            Social
          </span>
        </div>
        <span className="text-[10px] font-mono text-cyan-200/85">Spektrum 3D · Stan rzeczywisty</span>
      </div>
    </div>
  );
});

const SERIES: {
  key: 'seo' | 'aeo' | 'pred';
  label: string;
  color: string;
  strokeEnd: string;
  hiColor: string;
  grad0: string;
  grad1: string;
  grad2: string;
}[] = [
  {
    key: 'seo',
    label: 'SEO',
    color: '#00e5ff',
    strokeEnd: '#3b82f6',
    hiColor: '#cffafe',
    grad0: 'rgba(0, 229, 255, 0.56)',
    grad1: 'rgba(59, 130, 246, 0.22)',
    grad2: 'rgba(14, 165, 233, 0.01)',
  },
  {
    key: 'aeo',
    label: 'AEO',
    color: '#a855f7',
    strokeEnd: '#ec4899',
    hiColor: '#f5d0fe',
    grad0: 'rgba(168, 85, 247, 0.50)',
    grad1: 'rgba(236, 72, 153, 0.18)',
    grad2: 'rgba(168, 85, 247, 0.01)',
  },
  {
    key: 'pred',
    label: 'Siła prognozy',
    color: '#fb7185',
    strokeEnd: '#ff1e56',
    hiColor: '#ffe4e6',
    grad0: 'rgba(255, 30, 86, 0.44)',
    grad1: 'rgba(251, 113, 133, 0.16)',
    grad2: 'rgba(255, 30, 86, 0.01)',
  },
];

function buildSmoothPath(coords: Array<[number, number]>, minY?: number, maxY?: number): string {
  if (coords.length === 0) return '';
  if (coords.length === 1) return `M ${coords[0][0]},${coords[0][1]}`;
  const clamp = (v: number) => {
    let out = v;
    if (typeof minY === 'number') out = Math.max(minY, out);
    if (typeof maxY === 'number') out = Math.min(maxY, out);
    return out;
  };
  let d = `M ${coords[0][0].toFixed(1)},${coords[0][1].toFixed(1)}`;
  for (let i = 0; i < coords.length - 1; i++) {
    const p0 = coords[Math.max(0, i - 1)];
    const p1 = coords[i];
    const p2 = coords[i + 1];
    const p3 = coords[Math.min(coords.length - 1, i + 2)];
    const cp1x = p1[0] + (p2[0] - p0[0]) / 6;
    const cp1y = clamp(p1[1] + (p2[1] - p0[1]) / 6);
    const cp2x = p2[0] - (p3[0] - p1[0]) / 6;
    const cp2y = clamp(p2[1] - (p3[1] - p1[1]) / 6);
    d += ` C ${cp1x.toFixed(1)},${cp1y.toFixed(1)} ${cp2x.toFixed(1)},${cp2y.toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d;
}

export const ScoreLineChart2D = React.memo(function ScoreLineChart2D({
  points,
}: {
  points: ScorePoint[];
}) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const W = 640;
  const H = 260;
  const pad = { l: 42, r: 18, t: 22, b: 32 };

  if (points.length === 0) {
    return <p className="text-xs text-slate-400">Brak danych do wykresu.</p>;
  }
  const x = (i: number) =>
    pad.l + (points.length === 1 ? (W - pad.l - pad.r) / 2 : (i * (W - pad.l - pad.r)) / (points.length - 1));
  const y = (v: number) => pad.t + (1 - Math.max(0, Math.min(100, v)) / 100) * (H - pad.t - pad.b);
  const baseY = H - pad.b;

  const activePoint = hoveredIdx !== null ? points[hoveredIdx] : null;

  return (
    <div
      className="space-y-2.5 rounded-2xl p-3.5"
      style={{
        background:
          'radial-gradient(ellipse 84% 68% at 20% 0%, rgba(0, 229, 255, 0.15) 0%, rgba(124, 58, 237, 0.10) 48%, rgba(236, 72, 153, 0.08) 78%, rgba(4, 7, 18, 0.96) 100%)',
        border: '1px solid rgba(56, 189, 248, 0.28)',
        boxShadow:
          'inset 0 1.5px 0 rgba(224,242,254,0.16), inset 0 -2px 8px rgba(0,0,0,0.72), 0 22px 44px -14px rgba(0,0,0,0.82)',
      }}
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto rounded-xl overflow-visible"
        role="img"
        aria-label="SEO, AEO i siła prognozy według treści z cieniowaniem gradientowym 3D"
      >
        <defs>
          {SERIES.map((s) => (
            <React.Fragment key={`defs-${s.key}`}>
              <linearGradient id={`seoAreaGrad-${s.key}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={s.grad0} />
                <stop offset="48%" stopColor={s.grad1} />
                <stop offset="100%" stopColor={s.grad2} />
              </linearGradient>
              <linearGradient id={`seoStrokeGrad-${s.key}`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor={s.hiColor} />
                <stop offset="28%" stopColor={s.color} />
                <stop offset="100%" stopColor={s.strokeEnd} />
              </linearGradient>
              <radialGradient id={`seoNode3D-${s.key}`} cx="32%" cy="28%" r="70%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="45%" stopColor={s.color} />
                <stop offset="100%" stopColor="#040714" />
              </radialGradient>
            </React.Fragment>
          ))}
          <radialGradient id="seoFloorSpotlight" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00e5ff" stopOpacity="0.22" />
            <stop offset="55%" stopColor="#ec4899" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
          <filter id="seoLineGlow" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="4.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Subtle shaded horizontal depth bands & 3D floor spotlight */}
        <rect x={pad.l} y={y(100)} width={W - pad.l - pad.r} height={y(75) - y(100)} fill="rgba(0,229,255,0.04)" />
        <rect x={pad.l} y={y(50)} width={W - pad.l - pad.r} height={y(25) - y(50)} fill="rgba(168,85,247,0.035)" />
        <ellipse cx={(pad.l + W - pad.r) / 2} cy={baseY - 2} rx={(W - pad.l - pad.r) * 0.48} ry={12} fill="url(#seoFloorSpotlight)" />

        {[0, 25, 50, 75, 100].map((g) => (
          <g key={g}>
            <line
              x1={pad.l}
              x2={W - pad.r}
              y1={y(g)}
              y2={y(g)}
              stroke={g === 0 ? 'rgba(56,189,248,0.34)' : 'rgba(148,163,184,0.18)'}
              strokeDasharray={g === 0 ? undefined : '4 5'}
              strokeWidth={1}
            />
            <text x={pad.l - 9} y={y(g) + 4} textAnchor="end" fontSize={11} fill="#94a3b8" fontFamily="monospace">
              {g}
            </text>
          </g>
        ))}

        {/* Vertical hover guide line */}
        {hoveredIdx !== null && (
          <line
            x1={x(hoveredIdx)}
            x2={x(hoveredIdx)}
            y1={pad.t}
            y2={baseY}
            stroke="rgba(0, 229, 255, 0.65)"
            strokeWidth={1.5}
            strokeDasharray="3 3"
          />
        )}

        {/* 5-Layer Volumetric 3D Gradient Curves (Curtain + Cast Shadow + Bloom + Tube + White Specular Top Filament) */}
        {SERIES.map((s) => {
          const coords: Array<[number, number]> = points.map((p, i) => [x(i), y(p[s.key])]);
          const lineD = buildSmoothPath(coords, pad.t + 2, baseY);
          const areaD = `${lineD} L ${coords[coords.length - 1][0].toFixed(1)},${baseY} L ${coords[0][0].toFixed(1)},${baseY} Z`;
          return (
            <g key={`series-${s.key}`}>
              {/* 1. Multi-stop 3D vertical gradient curtain */}
              <path d={areaD} fill={`url(#seoAreaGrad-${s.key})`} />
              {/* 2. Grounded 3D floating cast shadow beneath the tube */}
              <path
                d={lineD}
                transform="translate(0, 5.5)"
                fill="none"
                stroke="#01030b"
                strokeOpacity={0.78}
                strokeWidth={5.2}
                strokeLinecap="round"
                style={{ filter: 'blur(2px)' }}
              />
              {/* 3. Luminous neon bloom aura */}
              <path
                d={lineD}
                fill="none"
                stroke={s.color}
                strokeOpacity={0.42}
                strokeWidth={7.5}
                strokeLinecap="round"
                filter="url(#seoLineGlow)"
              />
              {/* 4. Sculpted gradient neon tube */}
              <path
                d={lineD}
                fill="none"
                stroke={`url(#seoStrokeGrad-${s.key})`}
                strokeWidth={3.3}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* 5. Top white glass specular ridge */}
              <path
                d={lineD}
                transform="translate(0, -1.05)"
                fill="none"
                stroke="#ffffff"
                strokeOpacity={0.56}
                strokeWidth={1.05}
                strokeLinecap="round"
              />
            </g>
          );
        })}

        {/* 3D Illuminated Specular Sphere Nodes + Interactive Hit Columns */}
        {points.map((p, i) => (
          <g
            key={`col-${p.id}`}
            onMouseEnter={() => setHoveredIdx(i)}
            onMouseLeave={() => setHoveredIdx(null)}
            className="cursor-pointer"
          >
            <rect
              x={x(i) - 24}
              y={pad.t}
              width={48}
              height={baseY - pad.t}
              fill="transparent"
            />
            {SERIES.map((s) => (
              <g key={`${s.key}-${p.id}`}>
                <circle
                  cx={x(i)}
                  cy={y(p[s.key]) + 3}
                  r={hoveredIdx === i ? 5.6 : 4.2}
                  fill="#01030b"
                  fillOpacity={0.72}
                />
                <circle
                  cx={x(i)}
                  cy={y(p[s.key])}
                  r={hoveredIdx === i ? 9 : 6.2}
                  fill={s.color}
                  fillOpacity={hoveredIdx === i ? 0.36 : 0.22}
                />
                <circle
                  cx={x(i)}
                  cy={y(p[s.key])}
                  r={hoveredIdx === i ? 4.8 : 3.8}
                  fill={`url(#seoNode3D-${s.key})`}
                  stroke="#ffffff"
                  strokeOpacity={hoveredIdx === i ? 0.92 : 0.65}
                  strokeWidth={1.2}
                >
                  <title>{`${p.label} — ${s.label}: ${p[s.key]}`}</title>
                </circle>
              </g>
            ))}
            <text
              x={x(i)}
              y={H - 9}
              textAnchor="middle"
              fontSize={11.5}
              fontWeight={hoveredIdx === i ? 700 : 500}
              fill={hoveredIdx === i ? '#67e8f9' : '#cbd5e1'}
              fontFamily="monospace"
            >
              {p.label}
            </text>
          </g>
        ))}
      </svg>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-cyan-400/15 text-xs text-slate-200">
        <div className="flex gap-4">
          {SERIES.map((s) => (
            <span key={s.key} className="inline-flex items-center gap-1.5 font-semibold">
              <i
                className="w-4 h-2.5 rounded-full inline-block"
                style={{
                  background: `linear-gradient(180deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0) 55%), linear-gradient(90deg, ${s.color}, ${s.strokeEnd})`,
                  boxShadow: `0 0 12px ${s.color}`,
                }}
              />
              {s.label}
              {activePoint ? (
                <span className="font-mono text-[#67e8f9]">({activePoint[s.key]})</span>
              ) : null}
            </span>
          ))}
        </div>
        <span className="text-[10px] font-mono text-cyan-200/90">
          {activePoint ? `Podgląd: ${activePoint.label}` : 'Najedź na punkt, aby odczytać wartości'}
        </span>
      </div>
    </div>
  );
});
