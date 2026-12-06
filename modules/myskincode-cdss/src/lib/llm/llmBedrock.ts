/**
 * AWS Bedrock adapter (Anthropic Claude, AWS-hosted — EU-capable).
 *
 * Reuses Anthropic request/response translators from llmAnthropic and swaps
 * transport to AWS SigV4. Bedrock-specific differences:
 *   - Auth: SigV4 (access key + secret) instead of x-api-key.
 *   - Model id lives in the URL path; body must not include `model`.
 *   - Body carries `anthropic_version` instead of HTTP `anthropic-version` header.
 */

import { ENV } from "./env";
import { signRequest } from "./awsSigV4";
import type { InvokeParams, InvokeResult } from "./llm";
import { __internal as anthropicInternal } from "./llmAnthropic";

const assertCreds = () => {
  if (!ENV.awsAccessKeyId || !ENV.awsSecretAccessKey) {
    throw new Error(
      "Bedrock requires AWS_ACCESS_KEY_ID and AWS_SECRET_ACCESS_KEY",
    );
  }
};

const resolveEndpoint = (modelId: string): string =>
  `https://bedrock-runtime.${ENV.awsRegion}.amazonaws.com` +
  `/model/${encodeURIComponent(modelId)}/invoke`;

const adaptBodyForBedrock = (
  anthropicBody: ReturnType<typeof anthropicInternal.buildRequest>["req"],
): Record<string, unknown> => {
  const { model: _ignore, ...rest } = anthropicBody;
  void _ignore;
  return {
    anthropic_version: ENV.bedrockAnthropicVersion,
    ...rest,
  };
};

export async function invokeBedrock(params: InvokeParams): Promise<InvokeResult> {
  assertCreds();

  const modelId = params.model || ENV.bedrockModelId;
  const { req, forcedStructuredTool } = anthropicInternal.buildRequest(params);
  const body = JSON.stringify(adaptBodyForBedrock(req));

  const url = resolveEndpoint(modelId);
  const { headers } = signRequest({
    method: "POST",
    url,
    region: ENV.awsRegion,
    service: "bedrock",
    body,
    headers: { "content-type": "application/json" },
    credentials: {
      accessKeyId: ENV.awsAccessKeyId!,
      secretAccessKey: ENV.awsSecretAccessKey!,
      sessionToken: ENV.awsSessionToken || undefined,
    },
  });

  const response = await fetch(url, { method: "POST", headers, body });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(
      `Bedrock invoke failed: ${response.status} ${response.statusText} – ${errorText}`,
    );
  }

  const data = (await response.json()) as Parameters<
    typeof anthropicInternal.parseResponse
  >[0];
  return anthropicInternal.parseResponse(data, forcedStructuredTool, modelId);
}

export const __internal = { resolveEndpoint, adaptBodyForBedrock };
