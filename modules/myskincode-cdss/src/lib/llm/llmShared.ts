/**
 * Shared helpers used by every LLM provider adapter (gemini/vertex/anthropic/bedrock).
 *
 * Every adapter consumes the same `InvokeParams` and returns the same
 * OpenAI-shaped `InvokeResult`. Translation to provider-native wire formats
 * happens per adapter.
 */

import type {
  ImageContent,
  InvokeParams,
  JsonSchema,
  Message,
  MessageContent,
  ResponseFormat,
  TextContent,
  Tool,
  ToolChoice,
  ToolChoiceExplicit,
} from "./llm";

export type NormalizedContentPart = TextContent | ImageContent;

export type SystemAndMessages = {
  system: string;
  messages: Array<{
    role: "user" | "assistant";
    content: NormalizedContentPart[];
  }>;
};

export const ensureArray = (
  value: MessageContent | MessageContent[],
): MessageContent[] => (Array.isArray(value) ? value : [value]);

export const normalizeContentPart = (
  part: MessageContent,
): NormalizedContentPart => {
  if (typeof part === "string") return { type: "text", text: part };
  if (part.type === "text") return { type: "text", text: part.text };
  if (part.type === "image_url") {
    return { type: "image_url", image_url: part.image_url };
  }
  if (part.type === "file_url") {
    return { type: "text", text: `[attachment omitted: ${part.file_url.url}]` };
  }
  throw new Error("Unsupported message content part");
};

/**
 * Collapse history into a single top-level `system` string plus alternating
 * user/assistant messages. Tool/function role messages are flattened to text
 * so non-OpenAI providers (Gemini, Anthropic) still receive them.
 */
export const splitSystemAndMessages = (messages: Message[]): SystemAndMessages => {
  const systemChunks: string[] = [];
  const out: SystemAndMessages["messages"] = [];

  for (const msg of messages) {
    if (msg.role === "system") {
      const parts = ensureArray(msg.content).map(normalizeContentPart);
      for (const p of parts) if (p.type === "text") systemChunks.push(p.text);
      continue;
    }

    if (msg.role === "tool" || msg.role === "function") {
      const text = ensureArray(msg.content)
        .map((p) => (typeof p === "string" ? p : JSON.stringify(p)))
        .join("\n");
      out.push({
        role: "user",
        content: [
          {
            type: "text",
            text: `Tool result${msg.name ? ` from ${msg.name}` : ""}:\n${text}`,
          },
        ],
      });
      continue;
    }

    const parts = ensureArray(msg.content).map(normalizeContentPart);
    out.push({
      role: msg.role === "assistant" ? "assistant" : "user",
      content: parts,
    });
  }

  return { system: systemChunks.join("\n\n").trim(), messages: out };
};

const dataUrlPattern = /^data:(image\/(?:jpeg|jpg|png|webp|gif));base64,(.+)$/i;

export type ParsedImage = {
  mimeType: "image/jpeg" | "image/png" | "image/webp" | "image/gif";
  base64: string;
};

export const parseImageUrl = (url: string): ParsedImage | null => {
  const match = dataUrlPattern.exec(url);
  if (!match) return null;
  const mime = match[1].toLowerCase().replace("image/jpg", "image/jpeg");
  return {
    mimeType: mime as ParsedImage["mimeType"],
    base64: match[2].replace(/\s+/g, ""),
  };
};

export const normalizeToolChoice = (
  toolChoice: ToolChoice | undefined,
  tools: Tool[] | undefined,
): { mode: "auto" | "none" | "required"; toolName?: string } | undefined => {
  if (!toolChoice) return undefined;
  if (toolChoice === "none") return { mode: "none" };
  if (toolChoice === "auto") return { mode: "auto" };
  if (toolChoice === "required") {
    if (!tools || tools.length === 0) {
      throw new Error(
        "tool_choice 'required' was provided but no tools were configured",
      );
    }
    if (tools.length === 1) {
      return { mode: "required", toolName: tools[0].function.name };
    }
    return { mode: "required" };
  }
  if (typeof toolChoice === "object" && "name" in toolChoice) {
    return { mode: "required", toolName: toolChoice.name };
  }
  if (
    typeof toolChoice === "object" &&
    (toolChoice as ToolChoiceExplicit).type === "function"
  ) {
    return {
      mode: "required",
      toolName: (toolChoice as ToolChoiceExplicit).function.name,
    };
  }
  return undefined;
};

export const extractJsonSchema = (params: InvokeParams): JsonSchema | undefined => {
  const explicit = params.responseFormat ?? params.response_format;
  if (explicit && explicit.type === "json_schema") {
    if (!explicit.json_schema?.schema) {
      throw new Error("responseFormat json_schema requires a defined schema object");
    }
    return explicit.json_schema;
  }
  const schema = params.outputSchema ?? params.output_schema;
  if (!schema) return undefined;
  if (!schema.name || !schema.schema) {
    throw new Error("outputSchema requires both name and schema");
  }
  return schema;
};

export const wantsJson = (params: InvokeParams): boolean => {
  const explicit = params.responseFormat ?? params.response_format;
  if (!explicit) return Boolean(params.outputSchema ?? params.output_schema);
  return explicit.type === "json_object" || explicit.type === "json_schema";
};

export const resolveMaxTokens = (params: InvokeParams, fallback: number): number => {
  const raw = params.maxTokens ?? params.max_tokens;
  if (typeof raw === "number" && Number.isFinite(raw) && raw > 0) return raw;
  return fallback;
};

/** Strip JSON-schema keywords Gemini's `responseSchema` rejects. */
export const sanitizeSchemaForGemini = (
  schema: Record<string, unknown>,
): Record<string, unknown> => {
  const DISALLOWED = new Set([
    "$schema",
    "$id",
    "$ref",
    "additionalProperties",
    "definitions",
    "$defs",
    "const",
    "patternProperties",
    "unevaluatedProperties",
  ]);

  const walk = (value: unknown): unknown => {
    if (Array.isArray(value)) return value.map(walk);
    if (value && typeof value === "object") {
      const out: Record<string, unknown> = {};
      for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
        if (DISALLOWED.has(k)) continue;
        out[k] = walk(v);
      }
      return out;
    }
    return value;
  };

  return walk(schema) as Record<string, unknown>;
};

export type ResponseFormatLike = ResponseFormat | undefined;
