// Server-side proxy do Google Search Console przez connector gateway.
// Dostępne tylko dla admina (auth middleware + has_role).
import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { performAdminCheck, type AdminGuardSupabase } from "@/lib/admin-guard.functions";

const SITE_URL = "https://myskincode.ai/";
const SITEMAP_URL = "https://myskincode.ai/sitemap.xml";
const KEY_URLS = [
  "https://myskincode.ai/",
  "https://myskincode.ai/myskincode",
  "https://myskincode.ai/wiedza",
  "https://myskincode.ai/msc",
  "https://myskincode.ai/tworca",
];

const GATEWAY = "https://connector-gateway.lovable.dev/google_search_console";

export interface GscVerification {
  verified: boolean;
  owners: string[];
  permissionLevel?: string;
  error?: string;
}

export interface GscSitemap {
  ok: boolean;
  path?: string;
  lastSubmitted?: string;
  lastDownloaded?: string;
  isPending?: boolean;
  isSitemapsIndex?: boolean;
  warnings?: string;
  errors?: string;
  contents?: Array<{ type?: string; submitted?: string; indexed?: string }>;
  error?: string;
}

export interface GscUrlStatus {
  url: string;
  verdict?: string;
  coverageState?: string;
  robotsTxtState?: string;
  indexingState?: string;
  lastCrawlTime?: string;
  pageFetchState?: string;
  error?: string;
}

export interface GscSearchAnalyticsRow {
  keys: string[];
  clicks: number;
  impressions: number;
  ctr: number;
  position: number;
}

export interface GscSearchAnalytics {
  ok: boolean;
  range: { startDate: string; endDate: string };
  totals: { clicks: number; impressions: number; ctr: number; position: number };
  topQueries: GscSearchAnalyticsRow[];
  topPages: GscSearchAnalyticsRow[];
  error?: string;
}

export interface GscStatus {
  fetchedAt: string;
  site: string;
  verification: GscVerification;
  sitemap: GscSitemap;
  urls: GscUrlStatus[];
  searchAnalytics: GscSearchAnalytics;
  problems: string[];
}

function gwHeaders() {
  const lovableKey = process.env.LOVABLE_API_KEY;
  const connKey = process.env.GOOGLE_SEARCH_CONSOLE_API_KEY;
  if (!lovableKey || !connKey) {
    throw new Error(
      "Brak LOVABLE_API_KEY lub GOOGLE_SEARCH_CONSOLE_API_KEY — połącz Google Search Console w panelu konektorów.",
    );
  }
  return {
    Authorization: `Bearer ${lovableKey}`,
    "X-Connection-Api-Key": connKey,
    "Content-Type": "application/json",
  };
}

async function gw<T = unknown>(
  path: string,
  init: { method?: string; body?: unknown } = {},
): Promise<{ ok: boolean; status: number; data: T | null; error?: string }> {
  try {
    const res = await fetch(`${GATEWAY}${path}`, {
      method: init.method ?? "GET",
      headers: gwHeaders(),
      body: init.body ? JSON.stringify(init.body) : undefined,
    });
    const text = await res.text();
    let data: unknown = null;
    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      data = text;
    }
    if (!res.ok) {
      const msg =
        (data && typeof data === "object" && "error" in data
          ? JSON.stringify((data as Record<string, unknown>).error)
          : typeof data === "string"
            ? data
            : `HTTP ${res.status}`) || `HTTP ${res.status}`;
      return { ok: false, status: res.status, data: null, error: msg };
    }
    return { ok: true, status: res.status, data: data as T };
  } catch (e) {
    return { ok: false, status: 0, data: null, error: e instanceof Error ? e.message : String(e) };
  }
}

async function checkVerification(): Promise<GscVerification> {
  const id = encodeURIComponent(SITE_URL);
  const r = await gw<{ owners?: string[]; site?: { identifier?: string } }>(
    `/siteVerification/v1/webResource/${id}`,
  );
  if (!r.ok) {
    return { verified: false, owners: [], error: r.error };
  }
  const owners = r.data?.owners ?? [];
  // Dodatkowo permissionLevel z webmasters API
  const site = await gw<{ permissionLevel?: string }>(`/webmasters/v3/sites/${id}`);
  return {
    verified: owners.length > 0,
    owners,
    permissionLevel: site.data?.permissionLevel,
  };
}

async function checkSitemap(): Promise<GscSitemap> {
  const site = encodeURIComponent(SITE_URL);
  const sm = encodeURIComponent(SITEMAP_URL);
  const r = await gw<{
    path?: string;
    lastSubmitted?: string;
    lastDownloaded?: string;
    isPending?: boolean;
    isSitemapsIndex?: boolean;
    warnings?: string;
    errors?: string;
    contents?: Array<{ type?: string; submitted?: string; indexed?: string }>;
  }>(`/webmasters/v3/sites/${site}/sitemaps/${sm}`);
  if (!r.ok) return { ok: false, error: r.error };
  return { ok: true, ...r.data };
}

async function inspectUrl(url: string): Promise<GscUrlStatus> {
  const r = await gw<{
    inspectionResult?: {
      indexStatusResult?: {
        verdict?: string;
        coverageState?: string;
        robotsTxtState?: string;
        indexingState?: string;
        lastCrawlTime?: string;
        pageFetchState?: string;
      };
    };
  }>(`/v1/urlInspection/index:inspect`, {
    method: "POST",
    body: { inspectionUrl: url, siteUrl: SITE_URL },
  });
  if (!r.ok) return { url, error: r.error };
  const idx = r.data?.inspectionResult?.indexStatusResult ?? {};
  return {
    url,
    verdict: idx.verdict,
    coverageState: idx.coverageState,
    robotsTxtState: idx.robotsTxtState,
    indexingState: idx.indexingState,
    lastCrawlTime: idx.lastCrawlTime,
    pageFetchState: idx.pageFetchState,
  };
}

function fmtDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}

async function searchAnalytics(): Promise<GscSearchAnalytics> {
  const end = new Date();
  end.setDate(end.getDate() - 3); // GSC dane mają opóźnienie ~3 dni
  const start = new Date(end);
  start.setDate(start.getDate() - 28);
  const range = { startDate: fmtDate(start), endDate: fmtDate(end) };
  const site = encodeURIComponent(SITE_URL);

  const [totalsRes, queriesRes, pagesRes] = await Promise.all([
    gw<{ rows?: GscSearchAnalyticsRow[] }>(
      `/webmasters/v3/sites/${site}/searchAnalytics/query`,
      { method: "POST", body: { ...range, dimensions: [], rowLimit: 1 } },
    ),
    gw<{ rows?: GscSearchAnalyticsRow[] }>(
      `/webmasters/v3/sites/${site}/searchAnalytics/query`,
      { method: "POST", body: { ...range, dimensions: ["query"], rowLimit: 10 } },
    ),
    gw<{ rows?: GscSearchAnalyticsRow[] }>(
      `/webmasters/v3/sites/${site}/searchAnalytics/query`,
      { method: "POST", body: { ...range, dimensions: ["page"], rowLimit: 10 } },
    ),
  ]);

  if (!totalsRes.ok && !queriesRes.ok && !pagesRes.ok) {
    return {
      ok: false,
      range,
      totals: { clicks: 0, impressions: 0, ctr: 0, position: 0 },
      topQueries: [],
      topPages: [],
      error: totalsRes.error ?? queriesRes.error ?? pagesRes.error,
    };
  }
  const t = totalsRes.data?.rows?.[0];
  return {
    ok: true,
    range,
    totals: {
      clicks: t?.clicks ?? 0,
      impressions: t?.impressions ?? 0,
      ctr: t?.ctr ?? 0,
      position: t?.position ?? 0,
    },
    topQueries: queriesRes.data?.rows ?? [],
    topPages: pagesRes.data?.rows ?? [],
  };
}

export const fetchGscStatusFn = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<GscStatus | { error: string }> => {
    const guard = await performAdminCheck({
      supabase: context.supabase as unknown as AdminGuardSupabase,
      userId: context.userId,
    });
    if (!guard.ok) return { error: `Brak uprawnień: ${guard.message}` };

    try {
      const [verification, sitemap, urls, sa] = await Promise.all([
        checkVerification(),
        checkSitemap(),
        Promise.all(KEY_URLS.map(inspectUrl)),
        searchAnalytics(),
      ]);

      const problems: string[] = [];
      if (!verification.verified) problems.push("Domena niezweryfikowana w GSC.");
      if (!sitemap.ok) problems.push(`Sitemap: ${sitemap.error ?? "nieznany błąd"}.`);
      if (sitemap.errors && sitemap.errors !== "0")
        problems.push(`Sitemap zgłosił ${sitemap.errors} błędów.`);
      const notIndexed = urls.filter(
        (u) => !u.error && u.verdict && u.verdict !== "PASS",
      );
      if (notIndexed.length > 0)
        problems.push(`${notIndexed.length} z ${urls.length} kluczowych URL nie jest OK.`);
      const inspectErrors = urls.filter((u) => u.error);
      if (inspectErrors.length === urls.length && urls.length > 0)
        problems.push("URL Inspection: wszystkie zapytania zwróciły błąd.");

      return {
        fetchedAt: new Date().toISOString(),
        site: SITE_URL,
        verification,
        sitemap,
        urls,
        searchAnalytics: sa,
        problems,
      };
    } catch (e) {
      return { error: e instanceof Error ? e.message : String(e) };
    }
  });
