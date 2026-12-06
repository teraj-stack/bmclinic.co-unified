/**
 * Convenience: prompt → parsed JSON object via the multi-provider router.
 *
 * Wraps the boilerplate every server function reused under the old
 * `ai-gateway.server` path:
 *   - compose user-text + optional image into a `Message`
 *   - call `invokeLLM` (default tier; override via `tier` arg)
 *   - extract the first balanced JSON object from the response
 *   - JSON.parse, with a trailing-comma / control-char repair pass
 */

import { invokeLLM, type Tier, type InvokeParams, type Message } from "./llm";

export interface PromptToJsonOptions {
  system: string;
  prompt: string;
  imageDataUrl?: string;
  tier?: Tier;
  maxTokens?: number;
}

/** Pull the first balanced `{...}` object out of a noisy model response. */
export function extractJsonObject(raw: string): string | null {
  const text = raw.replace(/```json\s*/gi, "").replace(/```\s*/g, "");
  const start = text.indexOf("{");
  if (start === -1) return null;
  let depth = 0;
  let inString = false;
  let escape = false;
  for (let i = start; i < text.length; i++) {
    const ch = text[i];
    if (inString) {
      if (escape) escape = false;
      else if (ch === "\\") escape = true;
      else if (ch === '"') inString = false;
      continue;
    }
    if (ch === '"') inString = true;
    else if (ch === "{") depth++;
    else if (ch === "}") {
      depth--;
      if (depth === 0) return text.substring(start, i + 1);
    }
  }
  return null;
}

export function parseModelJson(raw: string): unknown {
  const extracted = extractJsonObject(raw);
  if (!extracted) {
    throw new Error(`Model nie zwrócił JSON-a: ${raw.slice(0, 200)}`);
  }
  try {
    return JSON.parse(extracted);
  } catch {
    const repaired = extracted
      .replace(/,\s*}/g, "}")
      .replace(/,\s*]/g, "]")
      // eslint-disable-next-line no-control-regex
      .replace(/[\x00-\x1F\x7F]/g, "");
    return JSON.parse(repaired);
  }
}

export async function promptToJson(opts: PromptToJsonOptions): Promise<unknown> {
  const messages: Message[] = [
    { role: "system", content: opts.system },
    {
      role: "user",
      content: opts.imageDataUrl
        ? [
            { type: "text", text: opts.prompt },
            { type: "image_url", image_url: { url: opts.imageDataUrl } },
          ]
        : opts.prompt,
    },
  ];

  const params: InvokeParams = { messages };
  if (opts.maxTokens) params.maxTokens = opts.maxTokens;

  const result = await invokeLLM(opts.tier ? { ...params, tier: opts.tier } : params);
  const raw = result.choices[0]?.message?.content ?? "";
  const text =
    typeof raw === "string"
      ? raw
      : raw.map(part => (part.type === "text" ? part.text : "")).join("");
  return parseModelJson(text);
}
