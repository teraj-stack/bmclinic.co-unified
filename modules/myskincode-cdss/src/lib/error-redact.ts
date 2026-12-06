// Centralized redactor for SSR error payloads. Used by server logging,
// the HTML fallback page, and the /error diagnostic route so we never
// emit cookies, bearer tokens, API keys or other secret-like strings.

const MASK = "***REDACTED***";

// Patterns are ordered: more specific first.
const PATTERNS: Array<[RegExp, string]> = [
  // HTTP headers carrying credentials
  [/(authorization\s*[:=]\s*)(bearer\s+)?[^\s"',;}]+/gi, `$1${MASK}`],
  [/(proxy-authorization\s*[:=]\s*)[^\s"',;}]+/gi, `$1${MASK}`],
  [/(cookie\s*[:=]\s*)[^\n\r"']+/gi, `$1${MASK}`],
  [/(set-cookie\s*[:=]\s*)[^\n\r"']+/gi, `$1${MASK}`],
  [/(x-api-key\s*[:=]\s*)[^\s"',;}]+/gi, `$1${MASK}`],
  [/(x-auth-token\s*[:=]\s*)[^\s"',;}]+/gi, `$1${MASK}`],

  // Common credential-carrying query / form / JSON fields
  [/((?:api[_-]?key|access[_-]?token|refresh[_-]?token|id[_-]?token|secret|password|passwd|private[_-]?key|client[_-]?secret)\s*["']?\s*[:=]\s*["']?)[^\s"',;}&]+/gi, `$1${MASK}`],

  // JWTs (header.payload.signature) — three base64url segments
  [/eyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}/g, MASK],

  // Stripe / OpenAI / GitHub / generic provider keys
  [/\b(?:sk|pk|rk|whsec|sk_live|sk_test|pk_live|pk_test)_[A-Za-z0-9]{16,}\b/g, MASK],
  [/\bgh[pousr]_[A-Za-z0-9]{20,}\b/g, MASK],
  [/\bAKIA[0-9A-Z]{16}\b/g, MASK],

  // Generic 32+ char hex / base64 secrets that look key-shaped
  [/\b[A-Fa-f0-9]{40,}\b/g, MASK],
];

export function redactSensitive(input: string | undefined | null): string {
  if (!input) return "";
  let out = input;
  for (const [re, replacement] of PATTERNS) {
    out = out.replace(re, replacement);
  }
  return out;
}

// Convenience for objects we want to log: deep-redact string leaves.
export function redactObject<T>(value: T, depth = 4): T {
  if (depth <= 0) return value;
  if (typeof value === "string") return redactSensitive(value) as unknown as T;
  if (Array.isArray(value)) return value.map((v) => redactObject(v, depth - 1)) as unknown as T;
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      out[k] = redactObject(v, depth - 1);
    }
    return out as unknown as T;
  }
  return value;
}
