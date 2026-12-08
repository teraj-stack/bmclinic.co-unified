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
      aria-label="Zasięg organiczny i social według kanałów z cieniowaniem gradientowym"
      style={{
        background:
          'radial-gradient(ellipse 90% 70% at 15% 0%, rgba(56, 189, 248, 0.14) 0%, rgba(124, 58, 237, 0.08) 45%, rgba(6, 10, 18, 0.92) 100%)',
        border: '1px solid rgba(212, 175, 55, 0.24)',
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08), 0 18px 36px -12px rgba(0,0,0,0.65)',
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
              className="relative flex h-5 rounded-full overflow-hidden p-[2.5px]"
              style={{
                background: 'linear-gradient(180deg, #060a12 0%, #11192a 100%)',
                border: '1px solid rgba(148, 163, 184, 0.18)',
                boxShadow: 'inset 0 2px 6px rgba(0,0,0,0.78), 0 1px 0 rgba(255,255,255,0.06)',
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
                          'linear-gradient(180deg, #7dd3fc 0%, #38bdf8 38%, #0284c7 85%, #0369a1 100%)',
                        boxShadow:
                          'inset 0 1.5px 2px rgba(255,255,255,0.7), 0 0 16px rgba(56,189,248,0.55)',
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
                          'linear-gradient(180deg, #f0abfc 0%, #c084fc 38%, #7c3aed 85%, #5b21b6 100%)',
                        boxShadow:
                          'inset 0 1.5px 2px rgba(255,255,255,0.65), 0 0 16px rgba(168,85,247,0.55)',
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
                      'linear-gradient(90deg, rgba(56,189,248,0.34) 0%, rgba(168,85,247,0.28) 55%, rgba(212,175,55,0.20) 100%)',
                    boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.28)',
                  }}
                  title="Brak zmierzonego ruchu (stan zero przed indeksacją)"
                />
              )}
            </div>
            <span className="font-mono text-xs font-bold text-amber-200 tabular-nums min-w-[46px] text-right">
              {fmt(total)}
            </span>
          </div>
        );
      })}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2.5 border-t border-white/10 text-xs text-slate-300">
        <div className="flex gap-4">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <i
              className="w-4 h-2.5 rounded-full inline-block"
              style={{
                background: 'linear-gradient(180deg, #7dd3fc 0%, #0284c7 100%)',
                boxShadow: '0 0 10px rgba(56,189,248,0.55)',
              }}
            />
            Organiczny
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium">
            <i
              className="w-4 h-2.5 rounded-full inline-block"
              style={{
                background: 'linear-gradient(180deg, #f0abfc 0%, #7c3aed 100%)',
                boxShadow: '0 0 10px rgba(168,85,247,0.55)',
              }}
            />
            Social
          </span>
        </div>
        <span className="text-[10px] font-mono text-amber-300/85">Gradient 3D · Stan rzeczywisty</span>
      </div>
    </div>
  );
});

const SERIES: {
  key: 'seo' | 'aeo' | 'pred';
  label: string;
  color: string;
  strokeEnd: string;
  grad0: string;
  grad1: string;
  grad2: string;
}[] = [
  {
    key: 'seo',
    label: 'SEO',
    color: '#38bdf8',
    strokeEnd: '#818cf8',
    grad0: 'rgba(56, 189, 248, 0.64)',
    grad1: 'rgba(56, 189, 248, 0.24)',
    grad2: 'rgba(14, 165, 233, 0.02)',
  },
  {
    key: 'aeo',
    label: 'AEO',
    color: '#34d399',
    strokeEnd: '#2dd4bf',
    grad0: 'rgba(52, 211, 153, 0.56)',
    grad1: 'rgba(16, 185, 129, 0.20)',
    grad2: 'rgba(16, 185, 129, 0.02)',
  },
  {
    key: 'pred',
    label: 'Siła prognozy',
    color: '#fbbf24',
    strokeEnd: '#fb7185',
    grad0: 'rgba(251, 191, 36, 0.52)',
    grad1: 'rgba(245, 158, 11, 0.18)',
    grad2: 'rgba(217, 119, 6, 0.02)',
  },
];

function buildSmoothPath(coords: Array<[number, number]>): string {
  if (coords.length === 0) return '';
  if (coords.length === 1) return `M ${coords[0][0]},${coords[0][1]}`;
  let d = `M ${coords[0][0].toFixed(1)},${coords[0][1].toFixed(1)}`;
  for (let i = 0; i < coords.length - 1; i++) {
    const p0 = coords[Math.max(0, i - 1)];
    const p1 = coords[i];
    const p2 = coords[i + 1];
    const p3 = coords[Math.min(coords.length - 1, i + 2)];
    const cp1x = p1[0] + (p2[0] - p0[0]) / 6;
    const cp1y = p1[1] + (p2[1] - p0[1]) / 6;
    const cp2x = p2[0] - (p3[0] - p1[0]) / 6;
    const cp2y = p2[1] - (p3[1] - p1[1]) / 6;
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
          'radial-gradient(ellipse 88% 72% at 50% 0%, rgba(56, 189, 248, 0.14) 0%, rgba(16, 185, 129, 0.06) 45%, rgba(6, 10, 18, 0.94) 100%)',
        border: '1px solid rgba(212, 175, 55, 0.24)',
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08), 0 18px 36px -12px rgba(0,0,0,0.65)',
      }}
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto rounded-xl"
        role="img"
        aria-label="SEO, AEO i siła prognozy według treści z cieniowaniem gradientowym"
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
                <stop offset="0%" stopColor={s.color} />
                <stop offset="100%" stopColor={s.strokeEnd} />
              </linearGradient>
            </React.Fragment>
          ))}
          <filter id="seoLineGlow" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="4.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Subtle shaded horizontal depth bands */}
        <rect x={pad.l} y={y(100)} width={W - pad.l - pad.r} height={y(75) - y(100)} fill="rgba(56,189,248,0.04)" />
        <rect x={pad.l} y={y(50)} width={W - pad.l - pad.r} height={y(25) - y(50)} fill="rgba(148,163,184,0.03)" />

        {[0, 25, 50, 75, 100].map((g) => (
          <g key={g}>
            <line
              x1={pad.l}
              x2={W - pad.r}
              y1={y(g)}
              y2={y(g)}
              stroke="rgba(148,163,184,0.20)"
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
            stroke="rgba(251, 191, 36, 0.55)"
            strokeWidth={1.5}
            strokeDasharray="3 3"
          />
        )}

        {/* Multi-Stop Shaded Gradient Area Fills + Luminous Dual Curves */}
        {SERIES.map((s) => {
          const coords: Array<[number, number]> = points.map((p, i) => [x(i), y(p[s.key])]);
          const lineD = buildSmoothPath(coords);
          const areaD = `${lineD} L ${coords[coords.length - 1][0].toFixed(1)},${baseY} L ${coords[0][0].toFixed(1)},${baseY} Z`;
          return (
            <g key={`series-${s.key}`}>
              <path d={areaD} fill={`url(#seoAreaGrad-${s.key})`} />
              <path
                d={lineD}
                fill="none"
                stroke={s.color}
                strokeOpacity={0.35}
                strokeWidth={7}
                strokeLinecap="round"
                filter="url(#seoLineGlow)"
              />
              <path
                d={lineD}
                fill="none"
                stroke={`url(#seoStrokeGrad-${s.key})`}
                strokeWidth={3}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          );
        })}

        {/* Glossy Ringed Data Nodes + Interactive Hit Columns */}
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
                  cy={y(p[s.key])}
                  r={hoveredIdx === i ? 8 : 5.5}
                  fill={s.color}
                  fillOpacity={hoveredIdx === i ? 0.34 : 0.22}
                />
                <circle
                  cx={x(i)}
                  cy={y(p[s.key])}
                  r={hoveredIdx === i ? 4.4 : 3.4}
                  fill="#070b14"
                  stroke={s.color}
                  strokeWidth={2.2}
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
              fill={hoveredIdx === i ? '#fde68a' : '#cbd5e1'}
              fontFamily="monospace"
            >
              {p.label}
            </text>
          </g>
        ))}
      </svg>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10 text-xs text-slate-200">
        <div className="flex gap-4">
          {SERIES.map((s) => (
            <span key={s.key} className="inline-flex items-center gap-1.5 font-semibold">
              <i
                className="w-4 h-2.5 rounded-full inline-block"
                style={{
                  background: `linear-gradient(90deg, ${s.color}, ${s.strokeEnd})`,
                  boxShadow: `0 0 10px ${s.color}`,
                }}
              />
              {s.label}
              {activePoint ? (
                <span className="font-mono text-amber-200">({activePoint[s.key]})</span>
              ) : null}
            </span>
          ))}
        </div>
        <span className="text-[10px] font-mono text-amber-300/90">
          {activePoint ? `Podgląd: ${activePoint.label}` : 'Najedź na punkt, aby odczytać wartości'}
        </span>
      </div>
    </div>
  );
});
