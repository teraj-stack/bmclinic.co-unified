// SERP checker: dla podanego urządzenia + wskazania buduje frazę,
// pobiera z Semrush metryki (phrase_this) oraz TOP wyniki organiczne
// (phrase_organic) i zwraca uporządkowaną listę konkurentów.
//
// Dostęp: admin (has_role). Semrush wywoływany przez connector gateway.

import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const SEMRUSH_GATEWAY = "https://connector-gateway.lovable.dev/semrush";
const FIRECRAWL_GATEWAY = "https://connector-gateway.lovable.dev/firecrawl";

export interface SerpCompetitor {
  position: number;
  domain: string;
  url: string;
  title?: string;
  snippet?: string;
}

export type SerpSource = "semrush" | "firecrawl";

export interface SerpCheckResult {
  phrase: string;
  database: string;
  volume: number | null;
  cpc: number | null;
  competition: number | null;
  difficulty: number | null;
  competitors: SerpCompetitor[];
  source: SerpSource;
  fallback_used: boolean;
  fetched_at: string;
  warning?: string;
}

const ALLOWED_DB = new Set(["pl", "us", "uk", "de", "fr", "es", "it", "au", "br"]);

// Mapowanie bazy Semrush → (country, lang) dla Firecrawl search
const DB_TO_LOCALE: Record<string, { country: string; lang: string }> = {
  pl: { country: "pl", lang: "pl" },
  us: { country: "us", lang: "en" },
  uk: { country: "gb", lang: "en" },
  de: { country: "de", lang: "de" },
  fr: { country: "fr", lang: "fr" },
  es: { country: "es", lang: "es" },
  it: { country: "it", lang: "it" },
  au: { country: "au", lang: "en" },
  br: { country: "br", lang: "pt" },
};

function buildPhrase(device: string, indication: string): string {
  const parts = [device.trim(), indication.trim()].filter(Boolean);
  return parts.join(" ").replace(/\s+/g, " ").slice(0, 180);
}

async function callSemrush(path: string, params: Record<string, string>) {
  const lovableKey = process.env.LOVABLE_API_KEY;
  const semrushKey = process.env.SEMRUSH_API_KEY;
  if (!lovableKey || !semrushKey) {
    throw new Error("Semrush nie jest skonfigurowane (brak LOVABLE_API_KEY / SEMRUSH_API_KEY).");
  }
  const url = new URL(`${SEMRUSH_GATEWAY}${path}`);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);

  const res = await fetch(url.toString(), {
    headers: {
      Authorization: `Bearer ${lovableKey}`,
      "X-Connection-Api-Key": semrushKey,
      "Allow-Limit-Offset": "true",
    },
  });
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`Semrush ${path} → HTTP ${res.status}: ${text.slice(0, 200)}`);
  }
  let json: any;
  try { json = JSON.parse(text); } catch {
    throw new Error(`Semrush ${path} → nieprawidłowa odpowiedź: ${text.slice(0, 200)}`);
  }
  if (json?.error) {
    throw new Error(`Semrush ${path} → ${String(json.error).slice(0, 200)}`);
  }
  return json;
}

function rowToObject(row: unknown, columnNames: string[]): Record<string, unknown> {
  if (Array.isArray(row)) {
    const out: Record<string, unknown> = {};
    columnNames.forEach((name, i) => { out[name] = row[i]; });
    return out;
  }
  return (row ?? {}) as Record<string, unknown>;
}

function extractDomain(u: string): string {
  try { return new URL(u).hostname.replace(/^www\./, ""); }
  catch { return u; }
}

export const runSerpCheckFn = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { device?: string; indication?: string; database?: string; limit?: number }) => {
    const device = String(input?.device ?? "").trim().slice(0, 100);
    const indication = String(input?.indication ?? "").trim().slice(0, 100);
    if (!device && !indication) {
      throw new Error("Podaj urządzenie lub wskazanie.");
    }
    const database = String(input?.database ?? "pl").toLowerCase();
    if (!ALLOWED_DB.has(database)) {
      throw new Error(`Nieobsługiwana baza Semrush: ${database}`);
    }
    const limit = Math.max(5, Math.min(Number(input?.limit ?? 20), 25));
    return { device, indication, database, limit };
  })
  .handler(async ({ data, context }): Promise<SerpCheckResult> => {
    const { data: isAdmin, error: roleError } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (roleError) throw new Error(roleError.message || "Brak autoryzacji");
    if (!isAdmin) throw new Error("Forbidden");

    const phrase = buildPhrase(data.device, data.indication);
    if (!phrase) throw new Error("Pusta fraza wynikowa.");

    // 1. Metryki frazy
    let volume: number | null = null;
    let cpc: number | null = null;
    let competition: number | null = null;
    let difficulty: number | null = null;
    let warning: string | undefined;

    try {
      const meta = await callSemrush("/keywords/phrase_this", {
        phrase,
        database: data.database,
        export_columns: "Ph,Nq,Cp,Co,Kd",
      });
      const cols: string[] = meta?.data?.columnNames ?? ["Ph", "Nq", "Cp", "Co", "Kd"];
      const rows: unknown[] = meta?.data?.rows ?? [];
      if (rows.length > 0) {
        const r = rowToObject(rows[0], cols);
        volume = r.Nq != null ? Number(r.Nq) : null;
        cpc = r.Cp != null ? Number(r.Cp) : null;
        competition = r.Co != null ? Number(r.Co) : null;
        difficulty = r.Kd != null ? Number(r.Kd) : null;
      }
    } catch (err) {
      warning = err instanceof Error ? err.message : String(err);
    }

    // 2. TOP wyniki organiczne z Semrush
    let competitors: SerpCompetitor[] = [];
    let source: SerpSource = "semrush";
    let fallback_used = false;

    try {
      const serp = await callSemrush("/keywords/phrase_organic", {
        phrase,
        database: data.database,
        export_columns: "Dn,Ur",
        display_limit: String(data.limit),
      });
      const cols: string[] = serp?.data?.columnNames ?? ["Dn", "Ur"];
      const rows: unknown[] = serp?.data?.rows ?? [];
      competitors = rows.map((row, idx) => {
        const r = rowToObject(row, cols);
        const url = String(r.Ur ?? "");
        const domain = String(r.Dn ?? "") || extractDomain(url);
        return { position: idx + 1, domain, url };
      }).filter(c => c.domain || c.url);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      warning = warning ? `${warning}; ${msg}` : msg;
    }

    // 3. Fallback → Firecrawl (Google search) gdy Semrush pusty
    if (competitors.length === 0) {
      try {
        const fc = await callFirecrawlSearch(phrase, data.database, data.limit);
        if (fc.length > 0) {
          competitors = fc;
          source = "firecrawl";
          fallback_used = true;
          const note = `Semrush nie miał SERP-a dla tej frazy — wyniki pobrane z Firecrawl (live Google, baza ${data.database}).`;
          warning = warning ? `${warning}; ${note}` : note;
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        warning = warning ? `${warning}; Firecrawl fallback: ${msg}` : `Firecrawl fallback: ${msg}`;
      }
    }

    return {
      phrase,
      database: data.database,
      volume,
      cpc,
      competition,
      difficulty,
      competitors,
      source,
      fallback_used,
      fetched_at: new Date().toISOString(),
      warning,
    };
  });

async function callFirecrawlSearch(query: string, database: string, limit: number): Promise<SerpCompetitor[]> {
  const lovableKey = process.env.LOVABLE_API_KEY;
  const fcKey = process.env.FIRECRAWL_API_KEY;
  if (!lovableKey || !fcKey) {
    throw new Error("Firecrawl nie jest skonfigurowany (brak FIRECRAWL_API_KEY).");
  }
  const locale = DB_TO_LOCALE[database] ?? DB_TO_LOCALE.us;
  const res = await fetch(`${FIRECRAWL_GATEWAY}/v2/search`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${lovableKey}`,
      "X-Connection-Api-Key": fcKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query,
      limit: Math.min(limit, 25),
      location: locale.country.toUpperCase(),
      lang: locale.lang,
      country: locale.country,
    }),
  });
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`Firecrawl search → HTTP ${res.status}: ${text.slice(0, 200)}`);
  }
  let json: any;
  try { json = JSON.parse(text); } catch {
    throw new Error(`Firecrawl search → nieprawidłowa odpowiedź: ${text.slice(0, 200)}`);
  }
  // Firecrawl v2 zwraca { success, data: { web: [...] } } lub { success, data: [...] }
  const rawList: any[] = Array.isArray(json?.data)
    ? json.data
    : Array.isArray(json?.data?.web)
      ? json.data.web
      : Array.isArray(json?.web)
        ? json.web
        : [];
  return rawList
    .map((item, idx): SerpCompetitor => {
      const url = String(item?.url ?? item?.link ?? "");
      return {
        position: idx + 1,
        domain: extractDomain(url),
        url,
        title: item?.title ? String(item.title).slice(0, 200) : undefined,
        snippet: item?.description ? String(item.description).slice(0, 300)
          : item?.snippet ? String(item.snippet).slice(0, 300)
          : undefined,
      };
    })
    .filter(c => c.url);
}
