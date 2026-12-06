/**
 * Redactor for diagnostic payloads.
 *
 * Diagnostics walk auth flows (Vertex OAuth, Supabase, etc.) and surface raw
 * provider responses + caller-provided strings. Those payloads routinely
 * contain secrets we must never log: access tokens, JWTs, PEM private keys,
 * email addresses, "Bearer …" headers, GCP service-account assertions.
 *
 * `redact()` walks any JSON-serializable value and replaces detected secrets
 * with stable, non-reversible placeholders that preserve enough metadata
 * (length, kind) for debugging without leaking the value.
 *
 * Rules:
 *  - Email "alice@example.com" → "a***@example.com"
 *  - Anything that looks like a JWT (three base64url segments) → "[redacted:jwt:len=N]"
 *  - "Bearer xxx" → "Bearer [redacted:token:len=N]"
 *  - Google OAuth access tokens (ya29.*, AQ.*, 1//*, gho_*, ghp_*) → "[redacted:token:len=N]"
 *  - PEM blocks (-----BEGIN ... PRIVATE KEY----- ... -----END ... PRIVATE KEY-----) → "[redacted:pem:len=N]"
 *  - Object keys named access_token / refresh_token / id_token / private_key /
 *    assertion / authorization / api_key / client_secret → fully replaced
 *    with "[redacted:<key>:len=N]"
 */

const SENSITIVE_KEYS = new Set([
  "access_token",
  "refresh_token",
  "id_token",
  "private_key",
  "assertion",
  "authorization",
  "api_key",
  "apikey",
  "client_secret",
  "secret",
  "password",
]);

const EMAIL_RE = /([A-Za-z0-9._%+-])[A-Za-z0-9._%+-]*(@[A-Za-z0-9.-]+\.[A-Za-z]{2,})/g;
const JWT_RE = /\b[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b/g;
const BEARER_RE = /\bBearer\s+([A-Za-z0-9._~+/=-]+)/gi;
const GOOGLE_TOKEN_RE =
  /\b(ya29\.[A-Za-z0-9._-]{20,}|AQ\.[A-Za-z0-9._-]{20,}|1\/\/[A-Za-z0-9._-]{20,}|gh[opsu]_[A-Za-z0-9]{20,})\b/g;
const PEM_RE =
  /-----BEGIN [A-Z ]*PRIVATE KEY-----[\s\S]*?-----END [A-Z ]*PRIVATE KEY-----/g;

export const redactEmail = (s: string): string =>
  s.replace(EMAIL_RE, (_m, first: string, domain: string) => `${first}***${domain}`);

export const redactString = (input: string): string => {
  if (typeof input !== "string" || input.length === 0) return input;
  let out = input;
  out = out.replace(PEM_RE, (m) => `[redacted:pem:len=${m.length}]`);
  out = out.replace(GOOGLE_TOKEN_RE, (m) => `[redacted:token:len=${m.length}]`);
  out = out.replace(BEARER_RE, (_m, tok: string) => `Bearer [redacted:token:len=${tok.length}]`);
  out = out.replace(JWT_RE, (m) => `[redacted:jwt:len=${m.length}]`);
  out = redactEmail(out);
  return out;
};

const redactValueForSensitiveKey = (key: string, value: unknown): unknown => {
  if (typeof value === "string") return `[redacted:${key}:len=${value.length}]`;
  if (value == null) return value;
  return `[redacted:${key}]`;
};

export const redact = <T>(value: T): T => {
  if (value == null) return value;
  if (typeof value === "string") return redactString(value) as unknown as T;
  if (typeof value !== "object") return value;
  if (Array.isArray(value)) {
    return value.map((v) => redact(v)) as unknown as T;
  }
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
    if (SENSITIVE_KEYS.has(k.toLowerCase())) {
      out[k] = redactValueForSensitiveKey(k.toLowerCase(), v);
    } else {
      out[k] = redact(v);
    }
  }
  return out as unknown as T;
};
