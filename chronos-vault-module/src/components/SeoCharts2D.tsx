import React from 'react';

/**
 * Lekkie wykresy 2D (czysty SVG/CSS, bez canvas, three.js i animacji).
 * Renderowane jednorazowo i memoizowane – minimalny wpływ na wydajność strony.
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
  return (
    <div className="space-y-2.5" role="img" aria-label="Zasięg organiczny i social według kanałów">
      {rows.map((r) => (
        <div key={r.channel} className="grid grid-cols-[110px_1fr_auto] items-center gap-3 text-xs">
          <span className="text-slate-600 dark:text-slate-300 truncate">{r.label}</span>
          <div className="flex h-3 rounded-sm overflow-hidden bg-slate-100 dark:bg-slate-800">
            <div className="bg-sky-500" style={{ width: `${r.organicPct}%` }} title={`Organiczny: ${fmt(r.organic)}`} />
            <div className="bg-violet-500" style={{ width: `${r.socialPct}%` }} title={`Social: ${fmt(r.social)}`} />
          </div>
          <span className="font-mono text-[11px] text-slate-500 tabular-nums">{fmt(r.organic + r.social)}</span>
        </div>
      ))}
      <div className="flex gap-4 pt-1 text-xs text-slate-500">
        <span className="inline-flex items-center gap-1.5"><i className="w-2.5 h-2.5 bg-sky-500 inline-block" />Organiczny</span>
        <span className="inline-flex items-center gap-1.5"><i className="w-2.5 h-2.5 bg-violet-500 inline-block" />Social</span>
      </div>
    </div>
  );
});

const SERIES: { key: 'seo' | 'aeo' | 'pred'; label: string; color: string }[] = [
  { key: 'seo', label: 'SEO', color: '#0ea5e9' },
  { key: 'aeo', label: 'AEO', color: '#10b981' },
  { key: 'pred', label: 'Siła prognozy', color: '#f59e0b' },
];

export const ScoreLineChart2D = React.memo(function ScoreLineChart2D({
  points,
}: {
  points: ScorePoint[];
}) {
  const W = 640;
  const H = 220;
  const pad = { l: 36, r: 10, t: 10, b: 26 };
  if (points.length === 0) {
    return <p className="text-xs text-slate-500">Brak danych do wykresu.</p>;
  }
  const x = (i: number) =>
    pad.l + (points.length === 1 ? (W - pad.l - pad.r) / 2 : (i * (W - pad.l - pad.r)) / (points.length - 1));
  const y = (v: number) => pad.t + (1 - Math.max(0, Math.min(100, v)) / 100) * (H - pad.t - pad.b);

  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label="SEO, AEO i siła prognozy według treści">
        {[0, 25, 50, 75, 100].map((g) => (
          <g key={g}>
            <line x1={pad.l} x2={W - pad.r} y1={y(g)} y2={y(g)} stroke="currentColor" className="text-slate-200 dark:text-slate-800" strokeWidth={1} />
            <text x={pad.l - 7} y={y(g) + 4} textAnchor="end" fontSize={13} className="fill-slate-400">{g}</text>
          </g>
        ))}
        {SERIES.map((s) => (
          <polyline
            key={s.key}
            fill="none"
            stroke={s.color}
            strokeWidth={2}
            strokeLinejoin="round"
            points={points.map((p, i) => `${x(i)},${y(p[s.key])}`).join(' ')}
          />
        ))}
        {SERIES.map((s) =>
          points.map((p, i) => (
            <circle key={`${s.key}-${p.id}`} cx={x(i)} cy={y(p[s.key])} r={2.5} fill={s.color}>
              <title>{`${p.label} — ${s.label}: ${p[s.key]}`}</title>
            </circle>
          ))
        )}
        {points.map((p, i) => (
          <text key={p.id} x={x(i)} y={H - 7} textAnchor="middle" fontSize={13} className="fill-slate-400">
            {p.label}
          </text>
        ))}
      </svg>
      <div className="flex gap-4 pt-1 text-xs text-slate-500">
        {SERIES.map((s) => (
          <span key={s.key} className="inline-flex items-center gap-1.5">
            <i className="w-2.5 h-0.5 inline-block" style={{ background: s.color }} />
            {s.label}
          </span>
        ))}
      </div>
    </div>
  );
});
