/**
 * Vertex AI authorization diagnostic.
 *
 * Walks the full Vertex auth chain step-by-step and returns a normalized
 * log of every stage (env inspection, service-account parsing, JWT signing,
 * OAuth2 token exchange, `generateContent` call) together with HTTP codes,
 * latency, and a sample of the model response. Designed so a "Vertex 401 /
 * 403 / bad JSON" failure surfaces with the exact stage that broke.
 *
 * Secrets are NEVER returned. Only safe metadata: client_email, project_id,
 * private-key fingerprint length, JWT segment count.
 */

import { importPKCS8, SignJWT } from "jose";

import { ENV } from "./env";
import { redact, redactEmail } from "./redact";

const OAUTH2_TOKEN_URL = "https://oauth2.googleapis.com/token";
const PROBE_PROMPT =
  "Reply with the single word OK. No punctuation, no commentary.";
const PROBE_MAX_TOKENS = 16;

export type DiagnoseStep = {
  step: string;
  ok: boolean;
  httpStatus?: number;
  latencyMs?: number;
  detail?: Record<string, unknown>;
  error?: string;
};

export type DiagnoseReport = {
  ok: boolean;
  provider: "vertex";
  finishedAt: string;
  totalLatencyMs: number;
  failedStep: string | null;
  steps: DiagnoseStep[];
};

const now = () => Date.now();

const safeJsonText = async (res: Response): Promise<unknown> => {
  const text = await res.text();
  try {
    return JSON.parse(text);
  } catch {
    return text.length > 500 ? `${text.slice(0, 500)}…` : text;
  }
};

const maybeDecodeBase64 = (value: string): string => {
  const trimmed = value.trim();
  if (trimmed.startsWith("{")) return trimmed;
  try {
    const decoded = Buffer.from(trimmed, "base64").toString("utf8");
    if (decoded.trim().startsWith("{")) return decoded;
  } catch {
    /* ignore */
  }
  return trimmed;
};

type ServiceAccount = {
  type?: string;
  client_email: string;
  private_key: string;
  project_id?: string;
  token_uri?: string;
};

export async function diagnoseVertex(): Promise<DiagnoseReport> {
  const steps: DiagnoseStep[] = [];
  const t0 = now();
  let failedStep: string | null = null;

  const push = (s: DiagnoseStep) => {
    const safe: DiagnoseStep = {
      ...s,
      detail: s.detail ? redact(s.detail) : undefined,
      error: s.error ? (redact(s.error) as string) : undefined,
    };
    steps.push(safe);
    if (!safe.ok && failedStep === null) failedStep = safe.step;
  };

  // 1. Env inspection
  {
    const project = ENV.gcpProject;
    const location = ENV.gcpLocation;
    const jsonRaw = ENV.gcpServiceAccountJson;
    const pathRaw = ENV.gcpServiceAccountPath;
    const hasCreds = jsonRaw.length > 0 || pathRaw.length > 0;
    push({
      step: "env",
      ok: Boolean(project) && hasCreds,
      detail: {
        GOOGLE_CLOUD_PROJECT: project || null,
        GOOGLE_CLOUD_LOCATION: location,
        GOOGLE_APPLICATION_CREDENTIALS_JSON_length: jsonRaw.length,
        GOOGLE_APPLICATION_CREDENTIALS_path: pathRaw || null,
      },
      error: !project
        ? "GOOGLE_CLOUD_PROJECT is empty"
        : !hasCreds
          ? "No service-account credentials provided"
          : undefined,
    });
    if (failedStep) return finish(t0, steps, failedStep);
  }

  // 2. Parse service-account JSON
  let sa: ServiceAccount;
  {
    const tStep = now();
    try {
      const raw = maybeDecodeBase64(ENV.gcpServiceAccountJson);
      const parsed = JSON.parse(raw) as ServiceAccount;
      if (!parsed.client_email || !parsed.private_key) {
        throw new Error(
          "Missing required fields (client_email, private_key)"
        );
      }
      sa = parsed;
      push({
        step: "parse_service_account",
        ok: true,
        latencyMs: now() - tStep,
        detail: {
          type: parsed.type ?? null,
          client_email: redactEmail(parsed.client_email),
          project_id: parsed.project_id ?? null,
          private_key_length: parsed.private_key.length,
          private_key_is_pem: parsed.private_key.includes(
            "-----BEGIN PRIVATE KEY-----"
          ),
          token_uri: parsed.token_uri ?? OAUTH2_TOKEN_URL,
        },
      });
    } catch (err) {
      push({
        step: "parse_service_account",
        ok: false,
        latencyMs: now() - tStep,
        error: err instanceof Error ? err.message : String(err),
      });
      return finish(t0, steps, failedStep);
    }
  }

  // 3. Sign JWT
  let jwt: string;
  {
    const tStep = now();
    try {
      const pk = await importPKCS8(sa.private_key, "RS256");
      const iat = Math.floor(Date.now() / 1000);
      jwt = await new SignJWT({
        scope: "https://www.googleapis.com/auth/cloud-platform",
      })
        .setProtectedHeader({ alg: "RS256", typ: "JWT" })
        .setIssuer(sa.client_email)
        .setSubject(sa.client_email)
        .setAudience(sa.token_uri ?? OAUTH2_TOKEN_URL)
        .setIssuedAt(iat)
        .setExpirationTime(iat + 3600)
        .sign(pk);
      push({
        step: "sign_jwt",
        ok: true,
        latencyMs: now() - tStep,
        detail: { segments: jwt.split(".").length },
      });
    } catch (err) {
      push({
        step: "sign_jwt",
        ok: false,
        latencyMs: now() - tStep,
        error: err instanceof Error ? err.message : String(err),
      });
      return finish(t0, steps, failedStep);
    }
  }

  // 4. OAuth2 token exchange
  let accessToken: string;
  {
    const tStep = now();
    let res: Response;
    try {
      res = await fetch(sa.token_uri ?? OAUTH2_TOKEN_URL, {
        method: "POST",
        headers: { "content-type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
          assertion: jwt,
        }),
      });
    } catch (err) {
      push({
        step: "oauth_token_exchange",
        ok: false,
        latencyMs: now() - tStep,
        error: err instanceof Error ? err.message : String(err),
      });
      return finish(t0, steps, failedStep);
    }
    const body = await safeJsonText(res);
    if (!res.ok) {
      push({
        step: "oauth_token_exchange",
        ok: false,
        httpStatus: res.status,
        latencyMs: now() - tStep,
        detail: { response: body },
        error: `${res.status} ${res.statusText}`,
      });
      return finish(t0, steps, failedStep);
    }
    const data = body as { access_token?: string; expires_in?: number };
    if (!data.access_token) {
      push({
        step: "oauth_token_exchange",
        ok: false,
        httpStatus: res.status,
        latencyMs: now() - tStep,
        detail: { response: body },
        error: "Response missing access_token",
      });
      return finish(t0, steps, failedStep);
    }
    accessToken = data.access_token;
    push({
      step: "oauth_token_exchange",
      ok: true,
      httpStatus: res.status,
      latencyMs: now() - tStep,
      detail: {
        // Never log token bytes — even a prefix is enough to fingerprint a key.
        access_token: `[redacted:access_token:len=${accessToken.length}]`,
        expires_in: data.expires_in ?? null,
      },
    });
  }

  // 5. generateContent probe
  {
    const tStep = now();
    const model = ENV.llmModel || "gemini-2.5-flash";
    const endpoint =
      `https://${ENV.gcpLocation}-aiplatform.googleapis.com` +
      `/v1/projects/${encodeURIComponent(ENV.gcpProject)}` +
      `/locations/${encodeURIComponent(ENV.gcpLocation)}` +
      `/publishers/google/models/${encodeURIComponent(model)}:generateContent`;
    let res: Response;
    try {
      res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: PROBE_PROMPT }] }],
          generationConfig: { maxOutputTokens: PROBE_MAX_TOKENS },
        }),
      });
    } catch (err) {
      push({
        step: "vertex_generate_content",
        ok: false,
        latencyMs: now() - tStep,
        detail: { endpoint, model },
        error: err instanceof Error ? err.message : String(err),
      });
      return finish(t0, steps, failedStep);
    }
    const body = await safeJsonText(res);
    if (!res.ok) {
      push({
        step: "vertex_generate_content",
        ok: false,
        httpStatus: res.status,
        latencyMs: now() - tStep,
        detail: { endpoint, model, response: body },
        error: `${res.status} ${res.statusText}`,
      });
      return finish(t0, steps, failedStep);
    }
    const data = body as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
        finishReason?: string;
      }>;
      usageMetadata?: Record<string, unknown>;
    };
    const sample =
      data.candidates?.[0]?.content?.parts
        ?.map((p) => p.text ?? "")
        .join("")
        .slice(0, 200) ?? "";
    push({
      step: "vertex_generate_content",
      ok: true,
      httpStatus: res.status,
      latencyMs: now() - tStep,
      detail: {
        endpoint,
        model,
        finishReason: data.candidates?.[0]?.finishReason ?? null,
        sample,
        usage: data.usageMetadata ?? null,
      },
    });
  }

  return finish(t0, steps, failedStep);
}

const finish = (
  startedAt: number,
  steps: DiagnoseStep[],
  failedStep: string | null
): DiagnoseReport => ({
  ok: failedStep === null && steps.every((s) => s.ok),
  provider: "vertex",
  finishedAt: new Date().toISOString(),
  totalLatencyMs: now() - startedAt,
  failedStep,
  steps,
});
