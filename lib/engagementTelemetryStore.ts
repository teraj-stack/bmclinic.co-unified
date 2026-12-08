import fs from 'node:fs';
import path from 'node:path';
import { classifyUrlToSpecialty, type SpecialtyKey } from '@/lib/gscAnalytics';

export type TelemetryDevice = 'MOBILE' | 'DESKTOP' | 'TABLET';

export interface EngagementEventInput {
  path: string;
  device?: TelemetryDevice;
  dwellSec?: number;
  attentionSec?: number;
  clicks?: number;
  ctaClicks?: number;
  ignoredSections?: string[];
  exitAfterSec?: number;
}

interface StoredPathStats {
  path: string;
  specialty: SpecialtyKey | 'inne';
  visits: number;
  clicks: number;
  ctaClicks: number;
  totalDwellSec: number;
  totalAttentionSec: number;
  totalExitSec: number;
  exitCount: number;
  devices: Record<TelemetryDevice, number>;
  ignoredCounts: Record<string, number>;
  lastSeenAt: string;
}

interface TelemetryDiskStore {
  updatedAt: string;
  paths: Record<string, StoredPathStats>;
}

const DATA_FILE = path.join(process.cwd(), 'data', 'engagement-telemetry.json');
let memoryStore: TelemetryDiskStore | null = null;

function emptyStore(): TelemetryDiskStore {
  return { updatedAt: new Date().toISOString(), paths: {} };
}

function loadStore(): TelemetryDiskStore {
  if (memoryStore) return memoryStore;
  try {
    if (fs.existsSync(DATA_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')) as TelemetryDiskStore;
      if (parsed && typeof parsed === 'object' && parsed.paths) {
        memoryStore = parsed;
        return memoryStore;
      }
    }
  } catch {
    // Fallback to clean true-0 memory store
  }
  memoryStore = emptyStore();
  return memoryStore;
}

function persistStore(store: TelemetryDiskStore) {
  memoryStore = store;
  try {
    fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
    fs.writeFileSync(DATA_FILE, JSON.stringify(store, null, 2), 'utf8');
  } catch {
    // Read-only serverless FS — keep in memory
  }
}

function sanitizePath(raw: string): string {
  const cleaned = String(raw || '/').trim().split('?')[0].split('#')[0];
  if (!cleaned.startsWith('/')) return `/${cleaned.slice(0, 120)}`;
  return cleaned.slice(0, 140) || '/';
}

function clampSeconds(val: unknown): number {
  const n = Number(val);
  if (!Number.isFinite(n) || n < 0) return 0;
  return Math.min(3600, Math.round(n));
}

export function recordEngagementEvent(input: EngagementEventInput) {
  const store = loadStore();
  const route = sanitizePath(input.path);
  const device: TelemetryDevice =
    input.device === 'DESKTOP' || input.device === 'TABLET' ? input.device : 'MOBILE';
  const specialty = classifyUrlToSpecialty(route) ?? 'inne';

  const cur: StoredPathStats = store.paths[route] ?? {
    path: route,
    specialty,
    visits: 0,
    clicks: 0,
    ctaClicks: 0,
    totalDwellSec: 0,
    totalAttentionSec: 0,
    totalExitSec: 0,
    exitCount: 0,
    devices: { MOBILE: 0, DESKTOP: 0, TABLET: 0 },
    ignoredCounts: {},
    lastSeenAt: new Date().toISOString(),
  };

  cur.visits += 1;
  cur.clicks += Math.max(0, Math.min(200, Math.round(Number(input.clicks) || 0)));
  cur.ctaClicks += Math.max(0, Math.min(50, Math.round(Number(input.ctaClicks) || 0)));
  cur.totalDwellSec += clampSeconds(input.dwellSec);
  cur.totalAttentionSec += clampSeconds(input.attentionSec ?? input.dwellSec);
  if (typeof input.exitAfterSec === 'number' && input.exitAfterSec >= 0) {
    cur.totalExitSec += clampSeconds(input.exitAfterSec);
    cur.exitCount += 1;
  }
  cur.devices[device] = (cur.devices[device] || 0) + 1;

  if (Array.isArray(input.ignoredSections)) {
    for (const sec of input.ignoredSections.slice(0, 12)) {
      const key = String(sec || '').trim().slice(0, 64);
      if (key) cur.ignoredCounts[key] = (cur.ignoredCounts[key] || 0) + 1;
    }
  }

  cur.lastSeenAt = new Date().toISOString();
  store.paths[route] = cur;
  store.updatedAt = cur.lastSeenAt;
  persistStore(store);

  return { ok: true, path: route, visits: cur.visits };
}

export function getEngagementReportSnapshot() {
  const store = loadStore();
  const rows = Object.values(store.paths);

  const totalVisits = rows.reduce((s, r) => s + r.visits, 0);
  const totalClicks = rows.reduce((s, r) => s + r.clicks, 0);
  const totalCtaClicks = rows.reduce((s, r) => s + r.ctaClicks, 0);
  const avgDwellSec =
    totalVisits > 0
      ? Math.round(rows.reduce((s, r) => s + r.totalDwellSec, 0) / totalVisits)
      : 0;
  const avgAttentionSec =
    totalVisits > 0
      ? Math.round(rows.reduce((s, r) => s + r.totalAttentionSec, 0) / totalVisits)
      : 0;
  const totalExits = rows.reduce((s, r) => s + r.exitCount, 0);
  const avgExitSec =
    totalExits > 0
      ? Math.round(rows.reduce((s, r) => s + r.totalExitSec, 0) / totalExits)
      : 0;

  const pathMetrics = rows
    .map((r) => {
      const pathCtrPct = r.visits > 0 ? Number(((r.ctaClicks / r.visits) * 100).toFixed(1)) : 0;
      const topIgnored = Object.entries(r.ignoredCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .map(([section, count]) => ({ section, count }));
      return {
        path: r.path,
        specialty: r.specialty,
        visits: r.visits,
        clicks: r.clicks,
        ctaClicks: r.ctaClicks,
        pathCtrPct,
        avgDwellSec: r.visits > 0 ? Math.round(r.totalDwellSec / r.visits) : 0,
        avgAttentionSec: r.visits > 0 ? Math.round(r.totalAttentionSec / r.visits) : 0,
        avgExitSec: r.exitCount > 0 ? Math.round(r.totalExitSec / r.exitCount) : 0,
        devices: r.devices,
        topIgnored,
      };
    })
    .sort((a, b) => b.visits - a.visits);

  const ignoredAgg = new Map<string, number>();
  for (const r of rows) {
    for (const [sec, count] of Object.entries(r.ignoredCounts)) {
      ignoredAgg.set(sec, (ignoredAgg.get(sec) || 0) + count);
    }
  }

  return {
    updatedAt: store.updatedAt,
    summary: {
      totalVisits,
      totalClicks,
      totalCtaClicks,
      overallPathCtrPct: totalVisits > 0 ? Number(((totalCtaClicks / totalVisits) * 100).toFixed(1)) : 0,
      avgDwellSec,
      avgAttentionSec,
      avgExitSec,
    },
    topPaths: pathMetrics.slice(0, 12),
    lowAttentionPaths: pathMetrics.filter((p) => p.visits >= 3 && p.avgAttentionSec < 25).slice(0, 6),
    topIgnoredSections: Array.from(ignoredAgg.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([section, count]) => ({ section, count })),
  };
}
