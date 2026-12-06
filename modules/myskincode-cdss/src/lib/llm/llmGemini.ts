/**
 * Native Google Gemini adapter (generativelanguage.googleapis.com).
 */

import { ENV } from "./env";
import type { InvokeParams, InvokeResult, ToolCall } from "./llm";
import {
  extractJsonSchema,
  parseImageUrl,
  resolveMaxTokens,
  sanitizeSchemaForGemini,
  splitSystemAndMessages,
  wantsJson,
  normalizeToolChoice,
} from "./llmShared";

const DEFAULT_MODEL = "gemini-2.5-flash";

type GeminiPart =
  | { text: string }
  | { inlineData: { mimeType: string; data: string } }
  | { functionCall: { name: string; args?: Record<string, unknown> } };

type GeminiContent = { role: "user" | "model"; parts: GeminiPart[] };

type GeminiRequest = {
  systemInstruction?: { parts: [{ text: string }] };
  contents: GeminiContent[];
  generationConfig?: {
    maxOutputTokens?: number;
    responseMimeType?: string;
    responseSchema?: Record<string, unknown>;
  };
  tools?: Array<{
    functionDeclarations: Array<{
      name: string;
      description?: string;
      parameters?: Record<string, unknown>;
    }>;
  }>;
  toolConfig?: {
    functionCallingConfig: {
      mode: "AUTO" | "ANY" | "NONE";
      allowedFunctionNames?: string[];
    };
  };
};

type GeminiResponse = {
  candidates?: Array<{
    content?: { role?: string; parts?: GeminiPart[] };
    finishReason?: string;
  }>;
  usageMetadata?: {
    promptTokenCount?: number;
    candidatesTokenCount?: number;
    totalTokenCount?: number;
  };
};

const resolveUrl = (model: string) => {
  const base =
    ENV.geminiApiUrl && ENV.geminiApiUrl.length > 0
      ? ENV.geminiApiUrl.replace(/\/$/, "")
      : "https://generativelanguage.googleapis.com";
  return `${base}/v1beta/models/${encodeURIComponent(model)}:generateContent`;
};

const buildRequest = (params: InvokeParams): GeminiRequest => {
  const { system, messages } = splitSystemAndMessages(params.messages);

  const contents: GeminiContent[] = messages.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: m.content.map((part): GeminiPart => {
      if (part.type === "text") return { text: part.text };
      const img = parseImageUrl(part.image_url.url);
      if (!img) return { text: `[external image URL ignored: ${part.image_url.url}]` };
      return { inlineData: { mimeType: img.mimeType, data: img.base64 } };
    }),
  }));

  if (contents.length === 0 || contents[0].role !== "user") {
    contents.unshift({ role: "user", parts: [{ text: "." }] });
  }

  const req: GeminiRequest = { contents };
  if (system) req.systemInstruction = { parts: [{ text: system }] };

  const generationConfig: NonNullable<GeminiRequest["generationConfig"]> = {
    maxOutputTokens: resolveMaxTokens(params, 32768),
  };

  if (wantsJson(params)) {
    generationConfig.responseMimeType = "application/json";
    const schema = extractJsonSchema(params);
    if (schema?.schema) {
      generationConfig.responseSchema = sanitizeSchemaForGemini(schema.schema);
    }
  }
  req.generationConfig = generationConfig;

  if (params.tools && params.tools.length > 0) {
    req.tools = [
      {
        functionDeclarations: params.tools.map((t) => ({
          name: t.function.name,
          description: t.function.description,
          parameters: t.function.parameters
            ? sanitizeSchemaForGemini(t.function.parameters)
            : undefined,
        })),
      },
    ];

    const choice = normalizeToolChoice(
      params.toolChoice ?? params.tool_choice,
      params.tools,
    );
    if (choice) {
      if (choice.mode === "none") {
        req.toolConfig = { functionCallingConfig: { mode: "NONE" } };
      } else if (choice.mode === "required") {
        req.toolConfig = {
          functionCallingConfig: {
            mode: "ANY",
            ...(choice.toolName
              ? { allowedFunctionNames: [choice.toolName] }
              : {}),
          },
        };
      } else {
        req.toolConfig = { functionCallingConfig: { mode: "AUTO" } };
      }
    }
  }

  return req;
};

const mapFinishReason = (reason?: string): string | null => {
  if (!reason) return null;
  switch (reason) {
    case "STOP":
      return "stop";
    case "MAX_TOKENS":
      return "length";
    case "SAFETY":
    case "RECITATION":
      return "content_filter";
    default:
      return reason.toLowerCase();
  }
};

const parseResponse = (data: GeminiResponse, model: string): InvokeResult => {
  const cand = data.candidates?.[0];
  const parts = cand?.content?.parts ?? [];

  const textChunks: string[] = [];
  const toolCalls: ToolCall[] = [];

  for (const part of parts) {
    if ("text" in part && typeof part.text === "string") {
      textChunks.push(part.text);
    } else if ("functionCall" in part && part.functionCall) {
      toolCalls.push({
        id: `call_${toolCalls.length + 1}`,
        type: "function",
        function: {
          name: part.functionCall.name,
          arguments: JSON.stringify(part.functionCall.args ?? {}),
        },
      });
    }
  }

  return {
    id: `gemini_${Date.now()}`,
    created: Math.floor(Date.now() / 1000),
    model,
    choices: [
      {
        index: 0,
        message: {
          role: "assistant",
          content: textChunks.join(""),
          ...(toolCalls.length > 0 ? { tool_calls: toolCalls } : {}),
        },
        finish_reason: mapFinishReason(cand?.finishReason),
      },
    ],
    usage: data.usageMetadata
      ? {
          prompt_tokens: data.usageMetadata.promptTokenCount ?? 0,
          completion_tokens: data.usageMetadata.candidatesTokenCount ?? 0,
          total_tokens: data.usageMetadata.totalTokenCount ?? 0,
        }
      : undefined,
  };
};

export async function invokeGemini(params: InvokeParams): Promise<InvokeResult> {
  if (!ENV.geminiApiKey) {
    throw new Error(
      "GEMINI_API_KEY is not configured (required when LLM_PROVIDER=gemini)",
    );
  }

  const model = params.model || ENV.llmModel || DEFAULT_MODEL;
  const body = buildRequest(params);

  const response = await fetch(resolveUrl(model), {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-goog-api-key": ENV.geminiApiKey,
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(
      `Gemini invoke failed: ${response.status} ${response.statusText} – ${errorText}`,
    );
  }

  const data = (await response.json()) as GeminiResponse;
  return parseResponse(data, model);
}

export const __internal = { buildRequest, parseResponse };
