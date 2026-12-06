// Admin-only dashboard danych SEO dla Kliniki Promedian (Bielany).
// Zwraca ostatnie N dni snapshotów z tabeli seo_daily_snapshots i liczy
// delty dzień-do-dnia (wolumen, KDI, CPC).

import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export interface SeoSnapshotRow {
  snapshot_date: string;
  keyword: string;
  search_volume: number | null;
  cpc: number | null;
  competition: number | null;
  difficulty: number | null;
}

export interface SeoKeywordTrend {
  keyword: string;
  latest_date: string | null;
  previous_date: string | null;
  volume: number | null;
  volume_prev: number | null;
  volume_delta: number | null;
  cpc: number | null;
  cpc_prev: number | null;
  cpc_delta: number | null;
  difficulty: number | null;
  difficulty_prev: number | null;
  difficulty_delta: number | null;
  history: Array<{ date: string; volume: number | null; cpc: number | null; difficulty: number | null }>;
}

export interface SeoDashboardPayload {
  generated_at: string;
  latest_date: string | null;
  previous_date: string | null;
  total_keywords: number;
  distinct_dates: string[];
  keywords: SeoKeywordTrend[];
}

export const getSeoDashboardFn = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { days?: number } | undefined) => ({
    days: Math.max(2, Math.min(Number(input?.days ?? 30), 180)),
  }))
  .handler(async ({ data, context }): Promise<SeoDashboardPayload> => {
    const { data: isAdmin, error: roleError } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (roleError) throw new Error(roleError.message || "Brak autoryzacji");
    if (!isAdmin) throw new Error("Forbidden");

    const since = new Date();
    since.setUTCDate(since.getUTCDate() - data.days);
    const sinceIso = since.toISOString().slice(0, 10);

    const { data: rows, error } = await context.supabase
      .from("seo_daily_snapshots")
      .select("snapshot_date, keyword, search_volume, cpc, competition, difficulty")
      .gte("snapshot_date", sinceIso)
      .order("snapshot_date", { ascending: true });

    if (error) throw new Error(error.message || "Nie udało się pobrać snapshotów SEO");

    const list = (rows ?? []) as SeoSnapshotRow[];
    const dateSet = new Set<string>();
    const byKeyword = new Map<string, SeoSnapshotRow[]>();
    for (const r of list) {
      dateSet.add(r.snapshot_date);
      const arr = byKeyword.get(r.keyword) ?? [];
      arr.push(r);
      byKeyword.set(r.keyword, arr);
    }
    const distinct_dates = Array.from(dateSet).sort();
    const latest_date = distinct_dates[distinct_dates.length - 1] ?? null;
    const previous_date = distinct_dates.length >= 2 ? distinct_dates[distinct_dates.length - 2] : null;

    const numDelta = (a: number | null, b: number | null): number | null => {
      if (a === null || a === undefined || b === null || b === undefined) return null;
      return Number((a - b).toFixed(4));
    };

    const keywords: SeoKeywordTrend[] = Array.from(byKeyword.entries())
      .map(([keyword, snaps]) => {
        const sorted = [...snaps].sort((x, y) => x.snapshot_date.localeCompare(y.snapshot_date));
        const latest = sorted[sorted.length - 1] ?? null;
        const prev = sorted.length >= 2 ? sorted[sorted.length - 2] : null;
        return {
          keyword,
          latest_date: latest?.snapshot_date ?? null,
          previous_date: prev?.snapshot_date ?? null,
          volume: latest?.search_volume ?? null,
          volume_prev: prev?.search_volume ?? null,
          volume_delta: numDelta(latest?.search_volume ?? null, prev?.search_volume ?? null),
          cpc: latest?.cpc ?? null,
          cpc_prev: prev?.cpc ?? null,
          cpc_delta: numDelta(latest?.cpc ?? null, prev?.cpc ?? null),
          difficulty: latest?.difficulty ?? null,
          difficulty_prev: prev?.difficulty ?? null,
          difficulty_delta: numDelta(latest?.difficulty ?? null, prev?.difficulty ?? null),
          history: sorted.map((s) => ({
            date: s.snapshot_date,
            volume: s.search_volume,
            cpc: s.cpc,
            difficulty: s.difficulty,
          })),
        };
      })
      .sort((a, b) => (b.volume ?? -1) - (a.volume ?? -1));

    return {
      generated_at: new Date().toISOString(),
      latest_date,
      previous_date,
      total_keywords: keywords.length,
      distinct_dates,
      keywords,
    };
  });
