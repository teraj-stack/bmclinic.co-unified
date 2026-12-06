/**
 * Native Anthropic Claude adapter.
 *
 * Translates OpenAI-shaped InvokeParams onto /v1/messages and back.
 * `response_format: json_schema` is emulated via a synthetic tool
 * (return_structured_result) + tool_choice=tool, with the resulting
 * tool_use block unwrapped to message.content.
 */

import { ENV } from "./env";
import type { InvokeParams, InvokeResult, ToolCall } from "./llm";
import {
  extractJsonSchema,
  parseImageUrl,
  resolveMaxTokens,
  splitSystemAndMessages,
  normalizeToolChoice,
  wantsJson,
} from "./llmShared";

const DEFAULT_MODEL = "claude-sonnet-4-5";
const STRUCTURED_TOOL_NAME = "return_structured_result";

type AnthropicTextBlock = { type: "text"; text: string };
type AnthropicImageBlock = {
  type: "image";
  source: {
    type: "base64";
    media_type: "image/jpeg" | "image/png" | "image/webp" | "image/gif";
    data: string;
  };
};
type AnthropicContentBlock = AnthropicTextBlock | AnthropicImageBlock;

type AnthropicMessage = {
  role: "user" | "assistant";
  content: AnthropicContentBlock[];
};

type AnthropicTool = {
  name: string;
  description?: string;
  input_schema: Record<string, unknown>;
};

type AnthropicToolChoice =
  | { type: "auto" }
  | { type: "any" }
  | { type: "tool"; name: string };

type AnthropicRequest = {
  model: string;
  max_tokens: number;
  system?: string;
  messages: AnthropicMessage[];
  tools?: AnthropicTool[];
  tool_choice?: AnthropicToolChoice;
};

type AnthropicResponseBlock =
  | { type: "text"; text: string }
  | {
      type: "tool_use";
      id: string;
      name: string;
      input: Record<string, unknown>;
    };

type AnthropicResponse = {
  id?: string;
  model?: string;
  stop_reason?: string;
  content?: AnthropicResponseBlock[];
  usage?: { input_tokens?: number; output_tokens?: number };
};

const resolveUrl = () => {
  const base =
    ENV.anthropicApiUrl && ENV.anthropicApiUrl.length > 0
      ? ENV.anthropicApiUrl.replace(/\/$/, "")
      : "https://api.anthropic.com";
  return `${base}/v1/messages`;
};

const buildRequest = (
  params: InvokeParams,
): { req: AnthropicRequest; forcedStructuredTool: string | null } => {
  const { system, messages } = splitSystemAndMessages(params.messages);

  const anthropicMessages: AnthropicMessage[] = messages.map((m) => ({
    role: m.role,
    content: m.content.map((part): AnthropicContentBlock => {
      if (part.type === "text") return { type: "text", text: part.text };
      const img = parseImageUrl(part.image_url.url);
      if (!img) {
        return {
          type: "text",
          text: `[external image URL ignored: ${part.image_url.url}]`,
        };
      }
      return {
        type: "image",
        source: { type: "base64", media_type: img.mimeType, data: img.base64 },
      };
    }),
  }));

  if (anthropicMessages.length === 0 || anthropicMessages[0].role !== "user") {
    anthropicMessages.unshift({
      role: "user",
      content: [{ type: "text", text: "." }],
    });
  }

  const req: AnthropicRequest = {
    model: params.model || ENV.llmModel || DEFAULT_MODEL,
    max_tokens: resolveMaxTokens(params, 8192),
    messages: anthropicMessages,
  };
  if (system) req.system = system;

  const userTools: AnthropicTool[] = (params.tools ?? []).map((t) => ({
    name: t.function.name,
    description: t.function.description,
    input_schema:
      (t.function.parameters as Record<string, unknown> | undefined) ?? {
        type: "object",
        properties: {},
      },
  }));

  let forcedStructuredTool: string | null = null;

  if (wantsJson(params)) {
    const schema = extractJsonSchema(params);
    if (schema) {
      userTools.push({
        name: STRUCTURED_TOOL_NAME,
        description:
          "Return the final answer as a JSON object matching the provided schema.",
        input_schema: schema.schema,
      });
      forcedStructuredTool = STRUCTURED_TOOL_NAME;
    }
  }

  if (userTools.length > 0) {
    req.tools = userTools;

    if (forcedStructuredTool) {
      req.tool_choice = { type: "tool", name: forcedStructuredTool };
    } else {
      const choice = normalizeToolChoice(
        params.toolChoice ?? params.tool_choice,
        params.tools,
      );
      if (choice) {
        if (choice.mode === "none") {
          delete req.tools;
        } else if (choice.mode === "required") {
          req.tool_choice = choice.toolName
            ? { type: "tool", name: choice.toolName }
            : { type: "any" };
        } else {
          req.tool_choice = { type: "auto" };
        }
      }
    }
  }

  return { req, forcedStructuredTool };
};

const mapFinishReason = (reason?: string): string | null => {
  if (!reason) return null;
  switch (reason) {
    case "end_turn":
    case "stop_sequence":
      return "stop";
    case "max_tokens":
      return "length";
    case "tool_use":
      return "tool_calls";
    default:
      return reason;
  }
};

const parseResponse = (
  data: AnthropicResponse,
  forcedStructuredTool: string | null,
  fallbackModel: string,
): InvokeResult => {
  const blocks = data.content ?? [];
  const textChunks: string[] = [];
  const toolCalls: ToolCall[] = [];

  for (const block of blocks) {
    if (block.type === "text") {
      textChunks.push(block.text);
    } else if (block.type === "tool_use") {
      if (forcedStructuredTool && block.name === forcedStructuredTool) {
        textChunks.push(JSON.stringify(block.input ?? {}));
      } else {
        toolCalls.push({
          id: block.id,
          type: "function",
          function: {
            name: block.name,
            arguments: JSON.stringify(block.input ?? {}),
          },
        });
      }
    }
  }

  const finish =
    forcedStructuredTool && data.stop_reason === "tool_use"
      ? "stop"
      : mapFinishReason(data.stop_reason);

  return {
    id: data.id ?? `anthropic_${Date.now()}`,
    created: Math.floor(Date.now() / 1000),
    model: data.model ?? fallbackModel,
    choices: [
      {
        index: 0,
        message: {
          role: "assistant",
          content: textChunks.join(""),
          ...(toolCalls.length > 0 ? { tool_calls: toolCalls } : {}),
        },
        finish_reason: finish,
      },
    ],
    usage: data.usage
      ? {
          prompt_tokens: data.usage.input_tokens ?? 0,
          completion_tokens: data.usage.output_tokens ?? 0,
          total_tokens:
            (data.usage.input_tokens ?? 0) + (data.usage.output_tokens ?? 0),
        }
      : undefined,
  };
};

export async function invokeAnthropic(
  params: InvokeParams,
): Promise<InvokeResult> {
  if (!ENV.anthropicApiKey) {
    throw new Error(
      "ANTHROPIC_API_KEY is not configured (required when LLM_PROVIDER=anthropic)",
    );
  }

  const { req, forcedStructuredTool } = buildRequest(params);

  const response = await fetch(resolveUrl(), {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": ENV.anthropicApiKey,
      "anthropic-version": ENV.anthropicApiVersion,
    },
    body: JSON.stringify(req),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(
      `Anthropic invoke failed: ${response.status} ${response.statusText} – ${errorText}`,
    );
  }

  const data = (await response.json()) as AnthropicResponse;
  return parseResponse(data, forcedStructuredTool, req.model);
}

export const __internal = { buildRequest, parseResponse, STRUCTURED_TOOL_NAME };
