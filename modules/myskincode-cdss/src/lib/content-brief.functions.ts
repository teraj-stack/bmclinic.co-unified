// Content brief builder: dla klastra fraz pobiera TOP SERP-y (Semrush → fallback Firecrawl),
// scrapuje 3–5 najwyżej rankujących stron przez Firecrawl (markdown, tylko main content),
// wyciąga nagłówki H2/H3 + fragmenty, po czym prosi Lovable AI (Gemini) o brief:
// H1, intent, H2/H3 z bulletami, FAQ pod featured snippet, luki treściowe.
//
// Dostęp: admin. Wszystkie sekrety serwer-only.

import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const SEMRUSH_GATEWAY = "https://connector-gateway.lovable.dev/semrush";
const FIRECRAWL_GATEWAY = "https://connector-gateway.lovable.dev/firecrawl";
const AI_GATEWAY = "https://ai.gateway.lovable.dev/v1/chat/completions";

const ALLOWED_DB = new Set(["pl", "us", "uk", "de", "fr", "es", "it", "au", "br"]);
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

export interface BriefSource {
  url: string;
  domain: string;
  title?: string;
  headings: string[]; // H2/H3 zebrane
}

export interface BriefFaq {
  question: string;
  answer: string;
}

export interface BriefSection {
  h2: string;
  intent?: string;
  bullets: string[];
  h3s: string[];
}

export interface ContentBrief {
  cluster: string;
  phrases: string[];
  database: string;
  h1: string;
  meta_title: string;
  meta_description: string;
  primary_intent: string;
  audience: string;
  sections: BriefSection[];
  faqs: BriefFaq[];
  entities: string[];
  content_gaps: string[];
  internal_links: string[];
  sources: BriefSource[];
  warnings: string[];
  fetched_at: string;
}

function extractDomain(u: string): string {
  try { return new URL(u).hostname.replace(/^www\./, ""); }
  catch { return u; }
}

function rowToObject(row: unknown, cols: string[]): Record<string, unknown> {
  if (Array.isArray(row)) {
    const out: Record<string, unknown> = {};
    cols.forEach((n, i) => { out[n] = row[i]; });
    return out;
  }
  return (row ?? {}) as Record<string, unknown>;
}

async function semrushOrganic(phrase: string, database: string, limit: number): Promise<string[]> {
  const lovableKey = process.env.LOVABLE_API_KEY;
  const semrushKey = process.env.SEMRUSH_API_KEY;
  if (!lovableKey || !semrushKey) return [];
  const url = new URL(`${SEMRUSH_GATEWAY}/keywords/phrase_organic`);
  url.searchParams.set("phrase", phrase);
  url.searchParams.set("database", database);
  url.searchParams.set("export_columns", "Dn,Ur");
  url.searchParams.set("display_limit", String(limit));
  const res = await fetch(url.toString(), {
    headers: {
      Authorization: `Bearer ${lovableKey}`,
      "X-Connection-Api-Key": semrushKey,
      "Allow-Limit-Offset": "true",
    },
  });
  if (!res.ok) return [];
  const json: any = await res.json().catch(() => null);
  if (!json || json.error) return [];
  const cols: string[] = json?.data?.columnNames ?? ["Dn", "Ur"];
  const rows: unknown[] = json?.data?.rows ?? [];
  return rows.map(r => String(rowToObject(r, cols).Ur ?? "")).filter(Boolean);
}

async function firecrawlSearch(query: string, database: string, limit: number): Promise<string[]> {
  const lovableKey = process.env["LOVABLE_API_KEY"];
  const fcKey = process.env["FIRECRAWL_API_KEY"];
  if (!fcKey) return [];

  // Połączenia Firecrawl bywają bezpośrednie (klucz fc-*) albo gatewayowe (lovc_*).
  const direct = fcKey.startsWith("fc-");
  if (!direct && !lovableKey) return [];
  const locale = DB_TO_LOCALE[database] ?? DB_TO_LOCALE["us"]!;
  const endpoint = direct
    ? "https://api.firecrawl.dev/v2/search"
    : `${FIRECRAWL_GATEWAY}/v2/search`;
  const res = await fetch(endpoint, {
    method: "POST",
    headers: direct
      ? { Authorization: `Bearer ${fcKey}`, "Content-Type": "application/json" }
      : {
          Authorization: `Bearer ${lovableKey}`,
          "X-Connection-Api-Key": fcKey,
          "Content-Type": "application/json",
        },
    body: JSON.stringify({ query, limit, country: locale.country, lang: locale.lang }),
  });
  if (!res.ok) return [];
  const json: any = await res.json().catch(() => null);
  const list: any[] = Array.isArray(json?.data) ? json.data
    : Array.isArray(json?.data?.web) ? json.data.web
    : Array.isArray(json?.web) ? json.web : [];
  return list.map(it => String(it?.url ?? it?.link ?? "")).filter(Boolean);
}

async function firecrawlScrape(url: string): Promise<{ markdown: string; title?: string } | null> {
  const lovableKey = process.env["LOVABLE_API_KEY"];
  const fcKey = process.env["FIRECRAWL_API_KEY"];
  if (!fcKey) return null;
  const direct = fcKey.startsWith("fc-");
  if (!direct && !lovableKey) return null;
  const endpoint = direct
    ? "https://api.firecrawl.dev/v2/scrape"
    : `${FIRECRAWL_GATEWAY}/v2/scrape`;
  const res = await fetch(endpoint, {
    method: "POST",
    headers: direct
      ? { Authorization: `Bearer ${fcKey}`, "Content-Type": "application/json" }
      : {
          Authorization: `Bearer ${lovableKey}`,
          "X-Connection-Api-Key": fcKey,
          "Content-Type": "application/json",
        },
    body: JSON.stringify({
      url,
      formats: ["markdown"],
      onlyMainContent: true,
      timeout: 20000,
    }),
  });
  if (!res.ok) return null;
  const json: any = await res.json().catch(() => null);
  const md: string = String(json?.data?.markdown ?? json?.markdown ?? "");
  const title: string | undefined = json?.data?.metadata?.title ?? json?.metadata?.title;
  if (!md) return null;
  return { markdown: md, title };
}

function extractHeadings(markdown: string): string[] {
  const lines = markdown.split(/\r?\n/);
  const out: string[] = [];
  for (const l of lines) {
    const m = /^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(l);
    if (m) {
      const text = m[2].replace(/\*+/g, "").trim();
      if (text.length >= 3 && text.length <= 140) out.push(text);
    }
  }
  // dedup, keep first ~25
  const seen = new Set<string>();
  const dedup: string[] = [];
  for (const h of out) {
    const k = h.toLowerCase();
    if (!seen.has(k)) { seen.add(k); dedup.push(h); }
    if (dedup.length >= 25) break;
  }
  return dedup;
}

function firstParagraph(markdown: string, max = 400): string {
  const stripped = markdown
    .split(/\r?\n/)
    .filter(l => !/^#{1,6}\s/.test(l) && !/^\s*[-*+]\s/.test(l) && l.trim().length > 40)
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
  return stripped.slice(0, max);
}

async function callLovableAi(system: string, user: string): Promise<string> {
  const apiKey = process.env.LOVABLE_API_KEY;
  if (!apiKey) throw new Error("Brak konfiguracji AI (LOVABLE_API_KEY).");
  const res = await fetch(AI_GATEWAY, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "google/gemini-3-flash-preview",
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
      response_format: { type: "json_object" },
    }),
  });
  if (res.status === 429) throw new Error("Limit AI wyczerpany — spróbuj za chwilę.");
  if (res.status === 402) throw new Error("Wymagane doładowanie środków AI w ustawieniach projektu.");
  if (!res.ok) {
    const t = await res.text().catch(() => "");
    throw new Error(`AI Gateway ${res.status}: ${t.slice(0, 200)}`);
  }
  const payload: any = await res.json();
  return String(payload?.choices?.[0]?.message?.content ?? "").trim();
}

export const buildContentBriefFn = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { cluster?: string; phrases?: string[]; database?: string; scrapeCount?: number }) => {
    const cluster = String(input?.cluster ?? "").trim().slice(0, 160);
    const phrasesRaw = Array.isArray(input?.phrases) ? input!.phrases! : [];
    const phrases = phrasesRaw
      .map(p => String(p ?? "").trim().slice(0, 180))
      .filter(Boolean)
      .slice(0, 15);
    if (phrases.length === 0) throw new Error("Podaj przynajmniej jedną frazę klastra.");
    const database = String(input?.database ?? "pl").toLowerCase();
    if (!ALLOWED_DB.has(database)) throw new Error(`Nieobsługiwana baza: ${database}`);
    const scrapeCount = Math.max(3, Math.min(Number(input?.scrapeCount ?? 5), 6));
    return { cluster: cluster || phrases[0], phrases, database, scrapeCount };
  })
  .handler(async ({ data, context }): Promise<ContentBrief> => {
    const { data: isAdmin, error: roleError } = await context.supabase.rpc("has_role", {
      _user_id: context.userId, _role: "admin",
    });
    if (roleError) throw new Error(roleError.message || "Brak autoryzacji");
    if (!isAdmin) throw new Error("Forbidden");

    const warnings: string[] = [];

    // 1. Zbierz TOP URL-e per fraza (Semrush → fallback Firecrawl), zdeduplikuj domeną.
    const urlScore = new Map<string, { url: string; hits: number; bestPos: number }>();
    for (const phrase of data.phrases) {
      let urls = await semrushOrganic(phrase, data.database, 10).catch(() => []);
      if (urls.length === 0) {
        urls = await firecrawlSearch(phrase, data.database, 10).catch(() => []);
        if (urls.length === 0) warnings.push(`Brak SERP-a dla frazy: "${phrase}".`);
      }
      urls.slice(0, 10).forEach((u, i) => {
        const dom = extractDomain(u);
        if (!dom) return;
        const cur = urlScore.get(dom);
        if (cur) {
          cur.hits += 1;
          cur.bestPos = Math.min(cur.bestPos, i + 1);
        } else {
          urlScore.set(dom, { url: u, hits: 1, bestPos: i + 1 });
        }
      });
    }

    // 2. Wybierz do scrapowania: najwięcej hits w klastrze, potem najlepsza pozycja.
    const ranked = [...urlScore.values()]
      .sort((a, b) => (b.hits - a.hits) || (a.bestPos - b.bestPos))
      .slice(0, data.scrapeCount);

    // 3. Scrape równolegle.
    const scraped = await Promise.all(
      ranked.map(async (r): Promise<BriefSource | null> => {
        try {
          const doc = await firecrawlScrape(r.url);
          if (!doc) return null;
          return {
            url: r.url,
            domain: extractDomain(r.url),
            title: doc.title,
            headings: extractHeadings(doc.markdown),
          };
        } catch {
          return null;
        }
      }),
    );
    const sources = scraped.filter((s): s is BriefSource => s !== null && s.headings.length > 0);

    if (sources.length === 0) {
      warnings.push("Nie udało się zescrapować żadnej z TOP stron — brief oparty tylko na frazach.");
    }

    // 4. Zbierz kontekst dla AI: nagłówki z każdej strony + pierwsze zdania.
    //    (Pierwsze paragrafy dostajemy przez re-scrape? — już mamy markdown wyżej. Uprośćmy: powtórzmy scrape? Nie —
    //     nie chcemy podwójnego kosztu. Zapisz snippet razem z headings.)
    // (poprawka: zachowajmy nagłówki + tytuł; snippety nie są kluczowe do briefu, wystarczą nagłówki + tytuł domeny.)

    const competitorBlock = sources.length > 0
      ? sources.map((s, i) =>
          `Źródło ${i + 1}: ${s.domain}${s.title ? ` — „${s.title}"` : ""}\n` +
          `Nagłówki: ${s.headings.slice(0, 15).map(h => `• ${h}`).join("\n            ")}`,
        ).join("\n\n")
      : "(brak danych z konkurencji — oprzyj brief wyłącznie o frazy klastra)";

    const system =
      "Jesteś senior SEO strategiem i copywriterem medycznym. Tworzysz brief treści (Content Brief) " +
      "dla klastra semantycznego. Zwracaj WYŁĄCZNIE poprawny JSON według poniższego schematu, bez markdown, " +
      "bez wstępu, bez komentarzy. Pisz po polsku, chyba że baza SERP jest anglojęzyczna — wtedy dopasuj język " +
      "do bazy (us/uk/au → EN, de → DE, itd.). FAQ formułuj pod featured snippet: pytanie 40–70 znaków, " +
      "odpowiedź 40–55 słów, zwięzła, konkretna, jeden akapit. H2 mają być kompletnymi sekcjami tematycznymi, " +
      "H3 to konkretne pod-tematy (nie ozdobniki). Uwzględnij intencję: informacyjna / komercyjna / transakcyjna.";

    const schemaHint =
      `{
  "h1": "string",
  "meta_title": "string (≤60 znaków, zawiera główną frazę)",
  "meta_description": "string (≤155 znaków, CTA + benefit)",
  "primary_intent": "informational | commercial | transactional | mixed",
  "audience": "string (kto szuka; np. pacjenci przed zabiegiem, kosmetolodzy)",
  "sections": [
    { "h2": "string", "intent": "string krótki", "bullets": ["punkt", "..."], "h3s": ["H3-1", "H3-2"] }
  ],
  "faqs": [ { "question": "string", "answer": "string" } ],
  "entities": ["encja/termin do wplecenia", "..."],
  "content_gaps": ["czego brakuje u konkurencji, a warto dodać"],
  "internal_links": ["sugestia linkowania: kotwica → docelowa strona"]
}`;

    const userPrompt =
      `Klaster: ${data.cluster}\n` +
      `Baza SERP: ${data.database}\n\n` +
      `Frazy klastra:\n${data.phrases.map(p => `- ${p}`).join("\n")}\n\n` +
      `Kontekst z najwyżej rankujących stron:\n${competitorBlock}\n\n` +
      `Wymagania:\n` +
      `- 5–8 sekcji H2, każda z 2–4 H3 i 3–6 bulletami do pokrycia.\n` +
      `- 6–10 FAQ; pytania w formie użytkownika ("Jak…", "Czy…", "Ile…").\n` +
      `- Wskaż 3–6 encji (NER) do wplecenia i 3–5 luk contentowych względem konkurencji.\n` +
      `- Sugeruj 3–5 wewnętrznych linków (kotwica → strona).\n` +
      `- Trzymaj tematykę urządzeń medycznych/estetycznych, unikaj obietnic terapeutycznych bez zastrzeżeń.\n\n` +
      `Zwróć TYLKO JSON według schematu:\n${schemaHint}`;

    const raw = await callLovableAi(system, userPrompt);
    let parsed: any;
    try {
      parsed = JSON.parse(raw);
    } catch {
      // Spróbuj wyciąć JSON z ewentualnego bloku
      const m = raw.match(/\{[\s\S]*\}/);
      if (m) {
        try { parsed = JSON.parse(m[0]); } catch { parsed = null; }
      }
    }
    if (!parsed || typeof parsed !== "object") {
      throw new Error("AI zwróciło niepoprawny JSON. Spróbuj ponownie.");
    }

    const norm = (v: unknown, max = 500): string =>
      typeof v === "string" ? v.slice(0, max) : "";
    const arrStr = (v: unknown, cap = 20, max = 200): string[] =>
      Array.isArray(v) ? v.map(x => norm(x, max)).filter(Boolean).slice(0, cap) : [];

    const sectionsOut: BriefSection[] = Array.isArray(parsed.sections)
      ? parsed.sections.slice(0, 10).map((s: any): BriefSection => ({
          h2: norm(s?.h2, 160),
          intent: s?.intent ? norm(s.intent, 200) : undefined,
          bullets: arrStr(s?.bullets, 10, 240),
          h3s: arrStr(s?.h3s, 8, 160),
        })).filter((s: BriefSection) => s.h2)
      : [];

    const faqsOut: BriefFaq[] = Array.isArray(parsed.faqs)
      ? parsed.faqs.slice(0, 12).map((f: any): BriefFaq => ({
          question: norm(f?.question, 180),
          answer: norm(f?.answer, 700),
        })).filter((f: BriefFaq) => f.question && f.answer)
      : [];

    return {
      cluster: data.cluster,
      phrases: data.phrases,
      database: data.database,
      h1: norm(parsed.h1, 180) || data.cluster,
      meta_title: norm(parsed.meta_title, 80),
      meta_description: norm(parsed.meta_description, 200),
      primary_intent: norm(parsed.primary_intent, 40) || "informational",
      audience: norm(parsed.audience, 200),
      sections: sectionsOut,
      faqs: faqsOut,
      entities: arrStr(parsed.entities, 12, 100),
      content_gaps: arrStr(parsed.content_gaps, 10, 240),
      internal_links: arrStr(parsed.internal_links, 10, 200),
      sources,
      warnings,
      fetched_at: new Date().toISOString(),
    };
  });
