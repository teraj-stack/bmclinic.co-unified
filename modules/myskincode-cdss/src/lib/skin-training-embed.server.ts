/**
 * Server-only helper for Lovable AI Gateway embeddings.
 *
 * The AI SDK's openai-compatible adapter focuses on chat/completions; for
 * `/embeddings` it's cleaner to call the gateway over plain fetch.
 *
 * We pin `dimensions: 1536` because pgvector's HNSW index doesn't support
 * vectors above 2000 dims — and 1536 is what our `skin_training_cases.embedding`
 * column is sized for.
 */
const ENDPOINT = "https://ai.gateway.lovable.dev/v1/embeddings";
export const SKIN_EMBED_MODEL = "google/gemini-embedding-001";
export const SKIN_EMBED_DIMS = 1536;

export type EmbedOk = { vector: number[]; model: string; tokens: number };
export type EmbedErr = { error: string; status: number };

export async function embedSkinText(text: string): Promise<EmbedOk | EmbedErr> {
  const key = process.env.LOVABLE_API_KEY;
  if (!key) return { error: "Missing LOVABLE_API_KEY", status: 500 };
  const input = text.trim().slice(0, 30_000);
  if (!input) return { error: "Empty embedding input", status: 400 };

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Lovable-API-Key": key,
      "X-Lovable-AIG-SDK": "vercel-ai-sdk",
    },
    body: JSON.stringify({
      model: SKIN_EMBED_MODEL,
      input,
      dimensions: SKIN_EMBED_DIMS,
    }),
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    return { error: body || res.statusText, status: res.status };
  }

  const json = (await res.json()) as {
    data?: Array<{ embedding?: number[] }>;
    model?: string;
    usage?: { prompt_tokens?: number };
  };
  const vector = json.data?.[0]?.embedding;
  if (!Array.isArray(vector) || vector.length !== SKIN_EMBED_DIMS) {
    return { error: `Unexpected embedding shape (len=${vector?.length})`, status: 502 };
  }
  return {
    vector,
    model: json.model ?? SKIN_EMBED_MODEL,
    tokens: json.usage?.prompt_tokens ?? 0,
  };
}

/**
 * Build the canonical embedding text from a structured case.
 * We embed the same fields the model would see, so retrieval matches generation.
 */
export function buildEmbeddingText(input: {
  title?: string | null;
  fitzpatrick?: number | null;
  location?: string | null;
  main_problem?: string | null;
  symptoms?: unknown;
  duration_days?: number | null;
  prior_treatments?: string | null;
  contraindications?: unknown;
  meds?: unknown;
  age?: number | null;
  sex?: string | null;
  season?: string | null;
  free_text?: string | null;
}): string {
  const parts: string[] = [];
  if (input.title) parts.push(`Tytuł: ${input.title}`);
  if (input.main_problem) parts.push(`Problem główny: ${input.main_problem}`);
  if (input.location) parts.push(`Lokalizacja: ${input.location}`);
  if (input.fitzpatrick != null) parts.push(`Fototyp Fitzpatrick: ${input.fitzpatrick}`);
  if (input.age != null) parts.push(`Wiek: ${input.age}`);
  if (input.sex) parts.push(`Płeć: ${input.sex}`);
  if (input.season) parts.push(`Sezon: ${input.season}`);
  if (input.duration_days != null) parts.push(`Czas trwania (dni): ${input.duration_days}`);
  const sym = arrify(input.symptoms);
  if (sym.length) parts.push(`Objawy: ${sym.join(", ")}`);
  const ci = arrify(input.contraindications);
  if (ci.length) parts.push(`Przeciwwskazania: ${ci.join(", ")}`);
  const meds = arrify(input.meds);
  if (meds.length) parts.push(`Leki: ${meds.join(", ")}`);
  if (input.prior_treatments) parts.push(`Wcześniejsze leczenie: ${input.prior_treatments}`);
  if (input.free_text) parts.push(`Opis: ${input.free_text}`);
  return parts.join("\n");
}

function arrify(v: unknown): string[] {
  if (!Array.isArray(v)) return [];
  return v.map((x) => (typeof x === "string" ? x : JSON.stringify(x))).filter(Boolean);
}
