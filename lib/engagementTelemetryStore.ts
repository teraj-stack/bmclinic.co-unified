import fs from 'node:fs';
import path from 'node:path';
import { classifyUrlToSpecialty, type SpecialtyKey } from '@/lib/gscAnalytics';

export type TelemetryDevice = 'MOBILE' | 'DESKTOP' | 'TABLET';

export type FlowStageKey =
  | 'home'
  | 'landing_pages'
  | 'specjalizacje'
  | 'sklep'
  | 'strefa_pacjenta'
  | 'cennik'
  | 'rezerwacja'
  | 'inne';

export interface EngagementEventInput {
  path: string;
  fromPath?: string;
  device?: TelemetryDevice;
  dwellSec?: number;
  attentionSec?: number;
  clicks?: number;
  ctaClicks?: number;
  maxScrollPct?: number;
  ignoredSections?: string[];
  exitAfterSec?: number;
}

interface StoredPathStats {
  path: string;
  specialty: SpecialtyKey | 'inne';
  stage: FlowStageKey;
  visits: number;
  clicks: number;
  ctaClicks: number;
  totalDwellSec: number;
  totalAttentionSec: number;
  totalScrollPct: number;
  totalExitSec: number;
  exitCount: number;
  devices: Record<TelemetryDevice, number>;
  ignoredCounts: Record<string, number>;
  lastSeenAt: string;
}

interface TelemetryDiskStore {
  updatedAt: string;
  paths: Record<string, StoredPathStats>;
  transitions: Record<string, number>;
  stageTransitions: Record<string, number>;
}

const DATA_FILE = path.join(process.cwd(), 'data', 'engagement-telemetry.json');
let memoryStore: TelemetryDiskStore | null = null;

export function classifyPathToFlowStage(routePath: string): FlowStageKey {
  const p = routePath.toLowerCase();
  if (p === '/' || p === '/bmclinics' || p === '/klinika') return 'home';
  if (p.startsWith('/lp')) return 'landing_pages';
  if (p.startsWith('/sklep') || p.startsWith('/magazyn')) return 'sklep';
  if (
    p.startsWith('/strefa-pacjenta') ||
    p.startsWith('/pacjent') ||
    p.startsWith('/prowadzenie-gojenia') ||
    p.startsWith('/akceleracja-gojenia') ||
    p.startsWith('/dokumenty-przed-zabiegiem')
  ) {
    return 'strefa_pacjenta';
  }
  if (p.startsWith('/cennik')) return 'cennik';
  if (
    p.startsWith('/rezerwacja') ||
    p.startsWith('/konsultacja') ||
    p.startsWith('/kontakt') ||
    p.startsWith('/e-wizyty') ||
    p.startsWith('/teleporady')
  ) {
    return 'rezerwacja';
  }
  if (
    p.startsWith('/proktologia') ||
    p.startsWith('/flebologia') ||
    p.startsWith('/chirurgia') ||
    p.startsWith('/medycyna-estetyczna') ||
    p.startsWith('/uslugi') ||
    p.startsWith('/blog') ||
    p.startsWith('/wiedza') ||
    p.startsWith('/faq') ||
    p.startsWith('/technologie') ||
    p.startsWith('/wskazania') ||
    p.startsWith('/diagnostyka') ||
    p.startsWith('/twoj-problem') ||
    p.startsWith('/lekarze') ||
    p.startsWith('/mcml')
  ) {
    return 'specjalizacje';
  }
  return 'inne';
}

function emptyStore(): TelemetryDiskStore {
  return {
    updatedAt: new Date().toISOString(),
    paths: {},
    transitions: {},
    stageTransitions: {},
  };
}

function loadStore(): TelemetryDiskStore {
  if (memoryStore) return memoryStore;
  try {
    if (fs.existsSync(DATA_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')) as Partial<TelemetryDiskStore>;
      if (parsed && typeof parsed === 'object' && parsed.paths) {
        memoryStore = {
          updatedAt: parsed.updatedAt || new Date().toISOString(),
          paths: parsed.paths,
          transitions: parsed.transitions && typeof parsed.transitions === 'object' ? parsed.transitions : {},
          stageTransitions:
            parsed.stageTransitions && typeof parsed.stageTransitions === 'object' ? parsed.stageTransitions : {},
        };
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

function clampPct(val: unknown): number {
  const n = Number(val);
  if (!Number.isFinite(n) || n < 0) return 0;
  return Math.min(100, Math.round(n));
}

export function recordEngagementEvent(input: EngagementEventInput) {
  const store = loadStore();
  const route = sanitizePath(input.path);
  const device: TelemetryDevice =
    input.device === 'DESKTOP' || input.device === 'TABLET' ? input.device : 'MOBILE';
  const specialty = classifyUrlToSpecialty(route) ?? 'inne';
  const stage = classifyPathToFlowStage(route);

  const cur: StoredPathStats = store.paths[route] ?? {
    path: route,
    specialty,
    stage,
    visits: 0,
    clicks: 0,
    ctaClicks: 0,
    totalDwellSec: 0,
    totalAttentionSec: 0,
    totalScrollPct: 0,
    totalExitSec: 0,
    exitCount: 0,
    devices: { MOBILE: 0, DESKTOP: 0, TABLET: 0 },
    ignoredCounts: {},
    lastSeenAt: new Date().toISOString(),
  };

  cur.stage = stage;
  cur.visits += 1;
  cur.clicks += Math.max(0, Math.min(200, Math.round(Number(input.clicks) || 0)));
  cur.ctaClicks += Math.max(0, Math.min(50, Math.round(Number(input.ctaClicks) || 0)));
  cur.totalDwellSec += clampSeconds(input.dwellSec);
  cur.totalAttentionSec += clampSeconds(input.attentionSec ?? input.dwellSec);
  cur.totalScrollPct = (cur.totalScrollPct || 0) + clampPct(input.maxScrollPct);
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

  if (input.fromPath && typeof input.fromPath === 'string' && input.fromPath.trim()) {
    const fromRoute = sanitizePath(input.fromPath);
    if (fromRoute !== route && !fromRoute.startsWith('/admin') && !fromRoute.startsWith('/api')) {
      const pairKey = `${fromRoute} -> ${route}`;
      store.transitions[pairKey] = (store.transitions[pairKey] || 0) + 1;

      const fromStage = classifyPathToFlowStage(fromRoute);
      if (fromStage !== stage) {
        const stagePairKey = `${fromStage} -> ${stage}`;
        store.stageTransitions[stagePairKey] = (store.stageTransitions[stagePairKey] || 0) + 1;
      }
    }
  }

  cur.lastSeenAt = new Date().toISOString();
  store.paths[route] = cur;
  store.updatedAt = cur.lastSeenAt;
  persistStore(store);

  return { ok: true, path: route, visits: cur.visits, stage };
}

const FLOW_STAGES: FlowStageKey[] = [
  'home',
  'landing_pages',
  'specjalizacje',
  'sklep',
  'strefa_pacjenta',
  'cennik',
  'rezerwacja',
];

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
  const avgScrollPct =
    totalVisits > 0
      ? Math.round(rows.reduce((s, r) => s + (r.totalScrollPct || 0), 0) / totalVisits)
      : 0;
  const totalExits = rows.reduce((s, r) => s + r.exitCount, 0);
  const avgExitSec =
    totalExits > 0
      ? Math.round(rows.reduce((s, r) => s + r.totalExitSec, 0) / totalExits)
      : 0;
  const dropOffRatePct =
    totalVisits > 0 ? Number(((totalExits / totalVisits) * 100).toFixed(1)) : 0;

  const pathMetrics = rows
    .map((r) => {
      const pathCtrPct = r.visits > 0 ? Number(((r.ctaClicks / r.visits) * 100).toFixed(1)) : 0;
      const topIgnored = Object.entries(r.ignoredCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .map(([section, count]) => ({ section, count }));
      const pAvgAttention = r.visits > 0 ? Math.round(r.totalAttentionSec / r.visits) : 0;
      const pAvgScroll = r.visits > 0 ? Math.round((r.totalScrollPct || 0) / r.visits) : 0;
      const pDropOffPct = r.visits > 0 ? Number(((r.exitCount / r.visits) * 100).toFixed(1)) : 0;
      return {
        path: r.path,
        specialty: r.specialty,
        stage: r.stage || classifyPathToFlowStage(r.path),
        visits: r.visits,
        clicks: r.clicks,
        ctaClicks: r.ctaClicks,
        pathCtrPct,
        avgDwellSec: r.visits > 0 ? Math.round(r.totalDwellSec / r.visits) : 0,
        avgAttentionSec: pAvgAttention,
        avgScrollPct: pAvgScroll,
        avgExitSec: r.exitCount > 0 ? Math.round(r.totalExitSec / r.exitCount) : 0,
        exitCount: r.exitCount,
        dropOffRatePct: pDropOffPct,
        devices: r.devices,
        topIgnored,
      };
    })
    .sort((a, b) => b.visits - a.visits);

  const stageStats = FLOW_STAGES.map((stage) => {
    const stageRows = pathMetrics.filter((r) => r.stage === stage);
    const visits = stageRows.reduce((s, r) => s + r.visits, 0);
    const clicks = stageRows.reduce((s, r) => s + r.clicks, 0);
    const ctaClicks = stageRows.reduce((s, r) => s + r.ctaClicks, 0);
    const exits = stageRows.reduce((s, r) => s + r.exitCount, 0);
    const avgAttention =
      visits > 0
        ? Math.round(stageRows.reduce((s, r) => s + r.avgAttentionSec * r.visits, 0) / visits)
        : 0;
    const avgScroll =
      visits > 0
        ? Math.round(stageRows.reduce((s, r) => s + r.avgScrollPct * r.visits, 0) / visits)
        : 0;
    const stageIgnored = new Map<string, number>();
    for (const sr of stageRows) {
      for (const ig of sr.topIgnored) {
        stageIgnored.set(ig.section, (stageIgnored.get(ig.section) || 0) + ig.count);
      }
    }
    return {
      stage,
      visits,
      clicks,
      ctaClicks,
      exits,
      dropOffRatePct: visits > 0 ? Number(((exits / visits) * 100).toFixed(1)) : 0,
      ctrPct: visits > 0 ? Number(((ctaClicks / visits) * 100).toFixed(1)) : 0,
      avgAttentionSec: avgAttention,
      avgScrollPct: avgScroll,
      attentionLossRisk:
        visits > 0 && (avgAttention < 20 || avgScroll < 35 || (exits / visits) >= 0.45),
      topIgnoredSections: Array.from(stageIgnored.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 4)
        .map(([section, count]) => ({ section, count })),
      activePaths: stageRows.slice(0, 6).map((r) => ({
        path: r.path,
        visits: r.visits,
        dropOffRatePct: r.dropOffRatePct,
        avgAttentionSec: r.avgAttentionSec,
      })),
    };
  });

  const stageTransitions = Object.entries(store.stageTransitions)
    .map(([key, count]) => {
      const [from, to] = key.split(' -> ') as [FlowStageKey, FlowStageKey];
      return { from, to, count };
    })
    .sort((a, b) => b.count - a.count);

  const exactTransitions = Object.entries(store.transitions)
    .map(([key, count]) => {
      const [from, to] = key.split(' -> ');
      return { from, to, count };
    })
    .sort((a, b) => b.count - a.count)
    .slice(0, 20);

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
      avgScrollPct,
      totalExits,
      avgExitSec,
      dropOffRatePct,
    },
    stageStats,
    stageTransitions,
    exactTransitions,
    topPaths: pathMetrics.slice(0, 12),
    lowAttentionPaths: pathMetrics.filter((p) => p.visits >= 1 && (p.avgAttentionSec < 25 || p.dropOffRatePct >= 45)).slice(0, 6),
    topIgnoredSections: Array.from(ignoredAgg.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([section, count]) => ({ section, count })),
  };
}
