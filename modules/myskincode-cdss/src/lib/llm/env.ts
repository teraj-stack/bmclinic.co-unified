const ALL_PROVIDERS = [
  "forge",
  "openai",
  "gemini",
  "anthropic",
  "vertex",
  "bedrock",
] as const;

export type LlmProvider = (typeof ALL_PROVIDERS)[number];

const isProvider = (v: string): v is LlmProvider =>
  (ALL_PROVIDERS as readonly string[]).includes(v);

const normalizeProvider = (
  value: string | undefined,
  fallback: LlmProvider
): LlmProvider => {
  const v = (value ?? "").trim().toLowerCase();
  return isProvider(v) ? v : fallback;
};

const normalizeOptionalProvider = (
  value: string | undefined
): LlmProvider | null => {
  const v = (value ?? "").trim().toLowerCase();
  if (v.length === 0) return null;
  return isProvider(v) ? v : null;
};

export const ENV = {
  appId: process.env.VITE_APP_ID ?? "",
  cookieSecret: process.env.JWT_SECRET ?? "",
  databaseUrl: process.env.DATABASE_URL ?? "",
  oAuthServerUrl: process.env.OAUTH_SERVER_URL ?? "",
  ownerOpenId: process.env.OWNER_OPEN_ID ?? "",
  isProduction: process.env.NODE_ENV === "production",
  forgeApiUrl: process.env.BUILT_IN_FORGE_API_URL ?? "",
  forgeApiKey: process.env.BUILT_IN_FORGE_API_KEY ?? "",
  resendApiKey: process.env.RESEND_API_KEY ?? "",
  resendFromEmail: process.env.RESEND_FROM_EMAIL ?? "",
  ownerNotificationEmail: process.env.OWNER_NOTIFICATION_EMAIL ?? "",

  // ----- LLM provider selection (default tier) -----
  // Set LLM_PROVIDER to one of: forge | openai | gemini | anthropic | vertex | bedrock.
  llmProvider: normalizeProvider(process.env.LLM_PROVIDER, "forge"),

  // Default model per provider (override via LLM_MODEL). If empty, a sensible default is used by each adapter.
  llmModel: process.env.LLM_MODEL?.trim() ?? "",

  // ----- Premium tier routing (optional) -----
  // When `invokeLLM({ tier: "premium" })` is called and LLM_PREMIUM_PROVIDER is set,
  // the router dispatches to a different provider+model than the default tier.
  // Unset => premium requests fall back to the default tier provider.
  llmPremiumProvider: normalizeOptionalProvider(
    process.env.LLM_PREMIUM_PROVIDER
  ),
  llmPremiumModel: process.env.LLM_PREMIUM_MODEL?.trim() ?? "",

  // OpenAI-compatible direct calls (used when LLM_PROVIDER=openai). Falls back to forgeApi* if unset.
  openaiApiUrl: process.env.OPENAI_API_URL?.trim() ?? "",
  openaiApiKey: process.env.OPENAI_API_KEY?.trim() ?? "",

  // Google Gemini native (used when LLM_PROVIDER=gemini).
  geminiApiUrl: process.env.GEMINI_API_URL?.trim() ?? "",
  geminiApiKey: process.env.GEMINI_API_KEY?.trim() ?? "",

  // Anthropic Claude native (used when LLM_PROVIDER=anthropic).
  anthropicApiUrl: process.env.ANTHROPIC_API_URL?.trim() ?? "",
  anthropicApiKey: process.env.ANTHROPIC_API_KEY?.trim() ?? "",
  anthropicApiVersion: process.env.ANTHROPIC_API_VERSION?.trim() ?? "2023-06-01",

  // ----- Google Vertex AI (Gemini, GCP-hosted, EU-capable) -----
  // Used when LLM_PROVIDER=vertex. Auth is via a service-account JSON key.
  gcpProject: process.env.GOOGLE_CLOUD_PROJECT?.trim() ?? "",
  gcpLocation: process.env.GOOGLE_CLOUD_LOCATION?.trim() || "europe-west4",
  // Provide the service-account key inline as JSON (or base64-encoded JSON).
  // If empty, the adapter falls back to GOOGLE_APPLICATION_CREDENTIALS (path).
  gcpServiceAccountJson:
    process.env.GOOGLE_APPLICATION_CREDENTIALS_JSON?.trim() ?? "",
  gcpServiceAccountPath:
    process.env.GOOGLE_APPLICATION_CREDENTIALS?.trim() ?? "",

  // ----- AWS Bedrock (Claude via AWS, EU-capable) -----
  // Used when LLM_PROVIDER=bedrock. SigV4 with static credentials.
  awsRegion: process.env.AWS_REGION?.trim() || "eu-central-1",
  awsAccessKeyId: process.env.AWS_ACCESS_KEY_ID?.trim() ?? "",
  awsSecretAccessKey: process.env.AWS_SECRET_ACCESS_KEY?.trim() ?? "",
  awsSessionToken: process.env.AWS_SESSION_TOKEN?.trim() ?? "",
  // Default Bedrock model id for Claude Sonnet (override via BEDROCK_MODEL_ID).
  bedrockModelId:
    process.env.BEDROCK_MODEL_ID?.trim() ||
    "anthropic.claude-sonnet-4-20250514-v1:0",
  bedrockAnthropicVersion:
    process.env.BEDROCK_ANTHROPIC_VERSION?.trim() || "bedrock-2023-05-31",
};
