import { ENV, type LlmProvider } from "./env";
import { invokeGemini } from "./llmGemini";
import { invokeAnthropic } from "./llmAnthropic";
import { invokeVertex } from "./llmVertex";
import { invokeBedrock } from "./llmBedrock";

export type LlmTier = "default" | "premium";
// Backwards-compat alias used by some callers/tests.
export type Tier = LlmTier;
export type Provider = LlmProvider;

export type Role = "system" | "user" | "assistant" | "tool" | "function";

export type TextContent = {
  type: "text";
  text: string;
};

export type ImageContent = {
  type: "image_url";
  image_url: {
    url: string;
    detail?: "auto" | "low" | "high";
  };
};

export type FileContent = {
  type: "file_url";
  file_url: {
    url: string;
    mime_type?: "audio/mpeg" | "audio/wav" | "application/pdf" | "audio/mp4" | "video/mp4" ;
  };
};

export type MessageContent = string | TextContent | ImageContent | FileContent;

export type Message = {
  role: Role;
  content: MessageContent | MessageContent[];
  name?: string;
  tool_call_id?: string;
};

export type Tool = {
  type: "function";
  function: {
    name: string;
    description?: string;
    parameters?: Record<string, unknown>;
  };
};

export type ToolChoicePrimitive = "none" | "auto" | "required";
export type ToolChoiceByName = { name: string };
export type ToolChoiceExplicit = {
  type: "function";
  function: {
    name: string;
  };
};

export type ToolChoice =
  | ToolChoicePrimitive
  | ToolChoiceByName
  | ToolChoiceExplicit;

export type InvokeParams = {
  messages: Message[];
  tools?: Tool[];
  toolChoice?: ToolChoice;
  tool_choice?: ToolChoice;
  maxTokens?: number;
  max_tokens?: number;
  outputSchema?: OutputSchema;
  output_schema?: OutputSchema;
  responseFormat?: ResponseFormat;
  response_format?: ResponseFormat;
  /**
   * Per-request model override. Wins over ENV.llmModel / provider defaults.
   * Leave unset to use tier-resolved model from env.
   */
  model?: string;
  /**
   * Pick which tier's provider+model to use.
   *   - "default" (or omitted): use LLM_PROVIDER / LLM_MODEL.
   *   - "premium": use LLM_PREMIUM_PROVIDER / LLM_PREMIUM_MODEL if configured,
   *     otherwise falls back to the default tier.
   */
  tier?: LlmTier;
};

export type ToolCall = {
  id: string;
  type: "function";
  function: {
    name: string;
    arguments: string;
  };
};

export type InvokeResult = {
  id: string;
  created: number;
  model: string;
  choices: Array<{
    index: number;
    message: {
      role: Role;
      content: string | Array<TextContent | ImageContent | FileContent>;
      tool_calls?: ToolCall[];
    };
    finish_reason: string | null;
  }>;
  usage?: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
};

export type JsonSchema = {
  name: string;
  schema: Record<string, unknown>;
  strict?: boolean;
};

export type OutputSchema = JsonSchema;

export type ResponseFormat =
  | { type: "text" }
  | { type: "json_object" }
  | { type: "json_schema"; json_schema: JsonSchema };

const ensureArray = (
  value: MessageContent | MessageContent[]
): MessageContent[] => (Array.isArray(value) ? value : [value]);

const normalizeContentPart = (
  part: MessageContent
): TextContent | ImageContent | FileContent => {
  if (typeof part === "string") {
    return { type: "text", text: part };
  }

  if (part.type === "text") {
    return part;
  }

  if (part.type === "image_url") {
    return part;
  }

  if (part.type === "file_url") {
    return part;
  }

  throw new Error("Unsupported message content part");
};

const normalizeMessage = (message: Message) => {
  const { role, name, tool_call_id } = message;

  if (role === "tool" || role === "function") {
    const content = ensureArray(message.content)
      .map(part => (typeof part === "string" ? part : JSON.stringify(part)))
      .join("\n");

    return {
      role,
      name,
      tool_call_id,
      content,
    };
  }

  const contentParts = ensureArray(message.content).map(normalizeContentPart);

  // If there's only text content, collapse to a single string for compatibility
  if (contentParts.length === 1 && contentParts[0].type === "text") {
    return {
      role,
      name,
      content: contentParts[0].text,
    };
  }

  return {
    role,
    name,
    content: contentParts,
  };
};

const normalizeToolChoice = (
  toolChoice: ToolChoice | undefined,
  tools: Tool[] | undefined
): "none" | "auto" | ToolChoiceExplicit | undefined => {
  if (!toolChoice) return undefined;

  if (toolChoice === "none" || toolChoice === "auto") {
    return toolChoice;
  }

  if (toolChoice === "required") {
    if (!tools || tools.length === 0) {
      throw new Error(
        "tool_choice 'required' was provided but no tools were configured"
      );
    }

    if (tools.length > 1) {
      throw new Error(
        "tool_choice 'required' needs a single tool or specify the tool name explicitly"
      );
    }

    return {
      type: "function",
      function: { name: tools[0].function.name },
    };
  }

  if ("name" in toolChoice) {
    return {
      type: "function",
      function: { name: toolChoice.name },
    };
  }

  return toolChoice;
};

type OpenAiCompatConfig = {
  url: string;
  apiKey: string;
  model: string;
  keyLabelForError: string;
};

const resolveOpenAiCompatConfig = (
  provider: "openai" | "forge"
): OpenAiCompatConfig => {
  if (provider === "openai") {
    const base =
      (ENV.openaiApiUrl && ENV.openaiApiUrl.trim().length > 0
        ? ENV.openaiApiUrl
        : "https://api.openai.com").replace(/\/$/, "");
    return {
      url: `${base}/v1/chat/completions`,
      apiKey: ENV.openaiApiKey || ENV.forgeApiKey,
      model: ENV.llmModel || "gpt-4o-mini",
      keyLabelForError: "OPENAI_API_KEY",
    };
  }

  // "forge": Manus Forge proxy speaking an OpenAI-compatible dialect.
  const base =
    ENV.forgeApiUrl && ENV.forgeApiUrl.trim().length > 0
      ? ENV.forgeApiUrl.replace(/\/$/, "")
      : "https://forge.manus.im";
  return {
    url: `${base}/v1/chat/completions`,
    apiKey: ENV.forgeApiKey,
    model: ENV.llmModel || "gemini-2.5-flash",
    keyLabelForError: "BUILT_IN_FORGE_API_KEY",
  };
};

const normalizeResponseFormat = ({
  responseFormat,
  response_format,
  outputSchema,
  output_schema,
}: {
  responseFormat?: ResponseFormat;
  response_format?: ResponseFormat;
  outputSchema?: OutputSchema;
  output_schema?: OutputSchema;
}):
  | { type: "json_schema"; json_schema: JsonSchema }
  | { type: "text" }
  | { type: "json_object" }
  | undefined => {
  const explicitFormat = responseFormat || response_format;
  if (explicitFormat) {
    if (
      explicitFormat.type === "json_schema" &&
      !explicitFormat.json_schema?.schema
    ) {
      throw new Error(
        "responseFormat json_schema requires a defined schema object"
      );
    }
    return explicitFormat;
  }

  const schema = outputSchema || output_schema;
  if (!schema) return undefined;

  if (!schema.name || !schema.schema) {
    throw new Error("outputSchema requires both name and schema");
  }

  return {
    type: "json_schema",
    json_schema: {
      name: schema.name,
      schema: schema.schema,
      ...(typeof schema.strict === "boolean" ? { strict: schema.strict } : {}),
    },
  };
};

async function invokeOpenAiCompat(
  params: InvokeParams,
  provider: "openai" | "forge"
): Promise<InvokeResult> {
  const cfg = resolveOpenAiCompatConfig(provider);

  if (!cfg.apiKey) {
    throw new Error(`${cfg.keyLabelForError} is not configured`);
  }

  const {
    messages,
    tools,
    toolChoice,
    tool_choice,
    outputSchema,
    output_schema,
    responseFormat,
    response_format,
    maxTokens,
    max_tokens,
    model,
  } = params;

  const payload: Record<string, unknown> = {
    model: model || cfg.model,
    messages: messages.map(normalizeMessage),
  };

  if (tools && tools.length > 0) {
    payload.tools = tools;
  }

  const normalizedToolChoice = normalizeToolChoice(
    toolChoice || tool_choice,
    tools
  );
  if (normalizedToolChoice) {
    payload.tool_choice = normalizedToolChoice;
  }

  payload.max_tokens = maxTokens ?? max_tokens ?? 32768;

  // Forge proxy accepts a `thinking` budget; OpenAI ignores unknown fields so it's safe to keep
  // for the forge path only.
  if (provider === "forge") {
    payload.thinking = { budget_tokens: 128 };
  }

  const normalizedResponseFormat = normalizeResponseFormat({
    responseFormat,
    response_format,
    outputSchema,
    output_schema,
  });

  if (normalizedResponseFormat) {
    payload.response_format = normalizedResponseFormat;
  }

  const response = await fetch(cfg.url, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${cfg.apiKey}`,
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(
      `LLM invoke failed: ${response.status} ${response.statusText} – ${errorText}`
    );
  }

  return (await response.json()) as InvokeResult;
}

/**
 * Resolve which provider + model should handle a given tier.
 *
 *   default tier → (LLM_PROVIDER, LLM_MODEL)
 *   premium tier → (LLM_PREMIUM_PROVIDER || LLM_PROVIDER,
 *                    LLM_PREMIUM_MODEL || LLM_MODEL)
 *
 * Each adapter applies its own last-resort default if `model` is empty.
 */
export const resolveTierRouting = (
  tier: LlmTier | undefined
): { provider: LlmProvider; model: string; effectiveTier: LlmTier } => {
  if (tier === "premium" && ENV.llmPremiumProvider) {
    return {
      provider: ENV.llmPremiumProvider,
      model: ENV.llmPremiumModel || ENV.llmModel,
      effectiveTier: "premium",
    };
  }
  return {
    provider: ENV.llmProvider,
    model: ENV.llmModel,
    effectiveTier: "default",
  };
};

export async function invokeLLM(params: InvokeParams): Promise<InvokeResult> {
  const resolved = resolveTierRouting(params.tier);

  // Lock the resolved model onto the call so adapters don't look at ENV.llmModel
  // again (important for per-tier overrides, especially the premium path).
  const scoped: InvokeParams = {
    ...params,
    model: params.model ?? (resolved.model || undefined),
  };

  switch (resolved.provider) {
    case "gemini":
      return invokeGemini(scoped);
    case "anthropic":
      return invokeAnthropic(scoped);
    case "vertex":
      return invokeVertex(scoped);
    case "bedrock":
      return invokeBedrock(scoped);
    case "openai":
    case "forge":
    default:
      return invokeOpenAiCompat(scoped, resolved.provider);
  }
}

/**
 * Convenience: return only the first text completion as a string.
 * Most callers want a single string and avoid reaching into `.choices[0]`.
 * Accepts an optional `tier` override that takes precedence over `params.tier`.
 */
export async function invokeLLMText(
  params: InvokeParams,
  tier?: LlmTier
): Promise<string> {
  const result = await invokeLLM(tier ? { ...params, tier } : params);
  const content = result.choices[0]?.message?.content;
  if (typeof content === "string") return content;
  if (Array.isArray(content)) {
    return content
      .map(part => (part.type === "text" ? part.text : ""))
      .join("");
  }
  return "";
}
