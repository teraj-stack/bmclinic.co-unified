/**
 * LLM health probe — Fetch-API handler shared between the TanStack server
 * route (`/api/llm-health`) and unit tests.
 *
 * Sends a minimal prompt ("reply OK") through the configured router and
 * reports whether the active provider is reachable, latency, and which
 * model answered. Intended for deploy-time smoke tests and uptime monitors.
 *
 * Query string:
 *   ?tier=default (default) | ?tier=premium
 *
 * Auth:
 *   When LLM_HEALTH_TOKEN is set, the request must send a matching
 *   `x-llm-health-token` header. Unset → endpoint is open.
 *
 * Response:
 *   200 { ok: true, provider, model, tier, latencyMs, sample }
 *   401 { ok: false, error: "unauthorized" }
 *   503 { ok: false, provider, tier, latencyMs, error }
 */

import { invokeLLM, resolveTierRouting, type LlmTier } from "./llm";

const PROBE_TIMEOUT_MS = 15_000;
const PROBE_MAX_TOKENS = 16;
const PROBE_PROMPT =
  "Reply with the single word OK. Do not add punctuation, commentary or quotes.";

const parseTier = (raw: unknown): LlmTier => {
  const s = typeof raw === "string" ? raw.trim().toLowerCase() : "";
  return s === "premium" ? "premium" : "default";
};

const asString = (
  content: string | Array<{ type: string; text?: string }> | undefined
): string => {
  if (typeof content === "string") return content;
  if (Array.isArray(content)) {
    return content
      .map(part =>
        part && typeof part === "object" && "text" in part && typeof part.text === "string"
          ? part.text
          : ""
      )
      .join("");
  }
  return "";
};

const withTimeout = <T>(p: Promise<T>, ms: number, label: string): Promise<T> =>
  new Promise<T>((resolve, reject) => {
    const timer = setTimeout(
      () => reject(new Error(`${label} timeout after ${ms}ms`)),
      ms
    );
    p.then(
      value => {
        clearTimeout(timer);
        resolve(value);
      },
      err => {
        clearTimeout(timer);
        reject(err);
      }
    );
  });

const authorized = (request: Request): boolean => {
  const expected = (process.env.LLM_HEALTH_TOKEN ?? "").trim();
  if (!expected) return false;
  const provided = (request.headers.get("x-llm-health-token") ?? "").trim();
  if (provided.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < expected.length; i++) {
    diff |= expected.charCodeAt(i) ^ provided.charCodeAt(i);
  }
  return diff === 0;
};

const json = (status: number, body: unknown): Response =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });

export const handleLlmHealthRequest = async (
  request: Request
): Promise<Response> => {
  if (!authorized(request)) {
    return json(401, { ok: false, error: "unauthorized" });
  }

  const url = new URL(request.url);
  const tier = parseTier(url.searchParams.get("tier"));
  const routing = resolveTierRouting(tier);
  const started = Date.now();

  try {
    const result = await withTimeout(
      invokeLLM({
        tier,
        maxTokens: PROBE_MAX_TOKENS,
        messages: [
          { role: "system", content: PROBE_PROMPT },
          { role: "user", content: "ping" },
        ],
      }),
      PROBE_TIMEOUT_MS,
      "llm-health"
    );

    const latencyMs = Date.now() - started;
    const sample = asString(result.choices?.[0]?.message?.content).slice(0, 120);

    return json(200, {
      ok: true,
      tier: routing.effectiveTier,
      provider: routing.provider,
      model: result.model,
      latencyMs,
      sample,
    });
  } catch (err) {
    const latencyMs = Date.now() - started;
    return json(503, {
      ok: false,
      tier: routing.effectiveTier,
      provider: routing.provider,
      latencyMs,
      error: err instanceof Error ? err.message : String(err),
    });
  }
};
