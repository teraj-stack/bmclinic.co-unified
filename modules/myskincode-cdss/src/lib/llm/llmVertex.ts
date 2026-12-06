/**
 * Google Vertex AI adapter (Gemini, GCP-hosted — EU-capable).
 *
 * Reuses request/response translators from llmGemini and swaps transport to:
 *   service-account JWT → OAuth2 token exchange → Bearer
 *
 * Service account JSON is loaded from GOOGLE_APPLICATION_CREDENTIALS_JSON
 * (inline plain or base64) or GOOGLE_APPLICATION_CREDENTIALS (file path).
 */

import { importPKCS8, SignJWT } from "jose";

import { ENV } from "./env";
import type { InvokeParams, InvokeResult } from "./llm";
import { __internal as geminiInternal } from "./llmGemini";

const OAUTH2_TOKEN_URL = "https://oauth2.googleapis.com/token";
const TOKEN_REFRESH_SAFETY_SECONDS = 60;

type ServiceAccount = {
  client_email: string;
  private_key: string;
  token_uri?: string;
  project_id?: string;
};

type CachedToken = { accessToken: string; expiresAtEpochSeconds: number };

let cachedServiceAccount: ServiceAccount | null = null;
let cachedToken: CachedToken | null = null;
let inflightTokenRequest: Promise<string> | null = null;

const maybeDecodeBase64 = (value: string): string => {
  const trimmed = value.trim();
  if (trimmed.startsWith("{")) return trimmed;
  try {
    const decoded = Buffer.from(trimmed, "base64").toString("utf8");
    if (decoded.trim().startsWith("{")) return decoded;
  } catch {
    /* fall through */
  }
  return trimmed;
};

const loadServiceAccount = async (): Promise<ServiceAccount> => {
  if (cachedServiceAccount) return cachedServiceAccount;

  const inline = ENV.gcpServiceAccountJson;
  const filePath = ENV.gcpServiceAccountPath;

  let jsonText = "";
  if (inline) {
    jsonText = maybeDecodeBase64(inline);
  } else if (filePath) {
    // Node-only fallback. On Cloudflare Workers, prefer the inline env var.
    const { readFileSync } = await import("node:fs");
    jsonText = readFileSync(filePath, "utf8");
  } else {
    throw new Error(
      "Vertex AI requires GOOGLE_APPLICATION_CREDENTIALS_JSON or GOOGLE_APPLICATION_CREDENTIALS to be set",
    );
  }

  let parsed: ServiceAccount;
  try {
    parsed = JSON.parse(jsonText) as ServiceAccount;
  } catch (err) {
    throw new Error(
      `Failed to parse service-account JSON: ${(err as Error).message}`,
    );
  }

  if (!parsed.client_email || !parsed.private_key) {
    throw new Error(
      "Service-account JSON is missing required fields (client_email, private_key)",
    );
  }

  cachedServiceAccount = parsed;
  return parsed;
};

const nowEpochSeconds = (): number => Math.floor(Date.now() / 1000);

const buildSelfSignedJwt = async (sa: ServiceAccount): Promise<string> => {
  const privateKey = await importPKCS8(sa.private_key, "RS256");
  const iat = nowEpochSeconds();
  return new SignJWT({
    scope: "https://www.googleapis.com/auth/cloud-platform",
  })
    .setProtectedHeader({ alg: "RS256", typ: "JWT" })
    .setIssuer(sa.client_email)
    .setSubject(sa.client_email)
    .setAudience(sa.token_uri ?? OAUTH2_TOKEN_URL)
    .setIssuedAt(iat)
    .setExpirationTime(iat + 3600)
    .sign(privateKey);
};

const fetchAccessToken = async (): Promise<string> => {
  if (
    cachedToken &&
    cachedToken.expiresAtEpochSeconds - TOKEN_REFRESH_SAFETY_SECONDS >
      nowEpochSeconds()
  ) {
    return cachedToken.accessToken;
  }
  if (inflightTokenRequest) return inflightTokenRequest;

  inflightTokenRequest = (async () => {
    const sa = await loadServiceAccount();
    const jwt = await buildSelfSignedJwt(sa);

    const body = new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: jwt,
    });

    const response = await fetch(sa.token_uri ?? OAUTH2_TOKEN_URL, {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body,
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        `Vertex token exchange failed: ${response.status} ${response.statusText} – ${errorText}`,
      );
    }

    const data = (await response.json()) as {
      access_token?: string;
      expires_in?: number;
    };
    if (!data.access_token) {
      throw new Error("Vertex token exchange returned no access_token");
    }

    cachedToken = {
      accessToken: data.access_token,
      expiresAtEpochSeconds: nowEpochSeconds() + (data.expires_in ?? 3600),
    };
    return data.access_token;
  })();

  try {
    return await inflightTokenRequest;
  } finally {
    inflightTokenRequest = null;
  }
};

const resolveEndpoint = (model: string): string => {
  const region = ENV.gcpLocation;
  const project = ENV.gcpProject;
  if (!project) {
    throw new Error(
      "Vertex AI requires GOOGLE_CLOUD_PROJECT to be set (GCP project id)",
    );
  }
  return (
    `https://${region}-aiplatform.googleapis.com` +
    `/v1/projects/${encodeURIComponent(project)}` +
    `/locations/${encodeURIComponent(region)}` +
    `/publishers/google/models/${encodeURIComponent(model)}:generateContent`
  );
};

export async function invokeVertex(params: InvokeParams): Promise<InvokeResult> {
  const model = params.model || ENV.llmModel || "gemini-2.5-flash";
  // Validate project config BEFORE doing the expensive token exchange so that
  // misconfiguration surfaces a clear error instead of a downstream OAuth one.
  const endpoint = resolveEndpoint(model);
  const body = geminiInternal.buildRequest(params);
  const accessToken = await fetchAccessToken();

  const response = await fetch(endpoint, {

    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(
      `Vertex invoke failed: ${response.status} ${response.statusText} – ${errorText}`,
    );
  }

  const data = (await response.json()) as Parameters<
    typeof geminiInternal.parseResponse
  >[0];
  return geminiInternal.parseResponse(data, model);
}

export const __internal = {
  resetCacheForTests: () => {
    cachedServiceAccount = null;
    cachedToken = null;
    inflightTokenRequest = null;
  },
  resolveEndpoint,
};
