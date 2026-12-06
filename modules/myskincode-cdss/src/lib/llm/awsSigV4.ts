/**
 * Minimal AWS Signature Version 4 signer — zero external dependencies.
 *
 * Implements only the subset required to call JSON APIs like Bedrock Runtime:
 *   - POST requests with `application/json` body
 *   - Static IAM credentials (access key + secret key + optional session token)
 *   - Single-shot `Authorization` header signing (not presigned URLs)
 *
 * Reference: https://docs.aws.amazon.com/general/latest/gr/sigv4_signing.html
 *
 * We do not pull in `@aws-sdk/signature-v4` to keep the bundle lean; the SigV4
 * algorithm is small (~80 lines) and the canonical test vectors lock down the
 * important behaviour (see awsSigV4.test.ts).
 */

import { createHash, createHmac } from "node:crypto";

export type AwsCredentials = {
  accessKeyId: string;
  secretAccessKey: string;
  sessionToken?: string;
};

export type SignRequestInput = {
  method: "POST" | "GET" | "PUT" | "DELETE";
  url: string;
  region: string;
  service: string;
  body: string;
  headers?: Record<string, string>;
  credentials: AwsCredentials;
  /** Override the signing date (defaults to `new Date()`). Exposed for deterministic tests. */
  now?: Date;
};

const ALGORITHM = "AWS4-HMAC-SHA256";

const sha256Hex = (data: string | Buffer): string =>
  createHash("sha256").update(data).digest("hex");

const hmac = (key: Buffer | string, data: string): Buffer =>
  createHmac("sha256", key).update(data).digest();

/**
 * Encode a URI path per SigV4 rules (RFC 3986 unreserved set plus `/`).
 *
 * encodeURIComponent leaves `!*'()` unescaped but treats them as unreserved.
 * SigV4 wants them percent-encoded; `/` stays unescaped in paths.
 */
const uriEncodePath = (path: string): string =>
  path
    .split("/")
    .map(seg =>
      encodeURIComponent(seg).replace(
        /[!*'()]/g,
        ch => `%${ch.charCodeAt(0).toString(16).toUpperCase()}`
      )
    )
    .join("/");

const canonicalQueryString = (search: string): string => {
  if (!search || search === "?") return "";
  const clean = search.startsWith("?") ? search.slice(1) : search;
  const pairs = clean
    .split("&")
    .filter(p => p.length > 0)
    .map(p => {
      const eq = p.indexOf("=");
      if (eq === -1) return [decodeURIComponent(p), ""] as const;
      return [
        decodeURIComponent(p.slice(0, eq)),
        decodeURIComponent(p.slice(eq + 1)),
      ] as const;
    });
  pairs.sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
  return pairs
    .map(
      ([k, v]) =>
        `${encodeURIComponent(k)}=${encodeURIComponent(v)}`
    )
    .join("&");
};

/** Returns the Authorization header value plus the canonical `x-amz-*` headers to send. */
export const signRequest = (
  input: SignRequestInput
): { headers: Record<string, string> } => {
  const {
    method,
    url,
    region,
    service,
    body,
    credentials,
    headers: extraHeaders = {},
    now = new Date(),
  } = input;

  const u = new URL(url);
  const amzDate =
    now
      .toISOString()
      .replace(/[:\-]|\.\d{3}/g, "")
      .slice(0, 15) + "Z"; // yyyymmddThhmmssZ
  const dateStamp = amzDate.slice(0, 8); // yyyymmdd

  const bodyHash = sha256Hex(body);

  const baseHeaders: Record<string, string> = {
    host: u.host,
    "x-amz-date": amzDate,
    "x-amz-content-sha256": bodyHash,
    ...Object.fromEntries(
      Object.entries(extraHeaders).map(([k, v]) => [k.toLowerCase(), v])
    ),
  };
  if (credentials.sessionToken) {
    baseHeaders["x-amz-security-token"] = credentials.sessionToken;
  }

  const sortedHeaderNames = Object.keys(baseHeaders).sort();
  const canonicalHeaders =
    sortedHeaderNames
      .map(n => `${n}:${baseHeaders[n].trim().replace(/\s+/g, " ")}`)
      .join("\n") + "\n";
  const signedHeaders = sortedHeaderNames.join(";");

  const canonicalRequest = [
    method,
    uriEncodePath(u.pathname || "/"),
    canonicalQueryString(u.search),
    canonicalHeaders,
    signedHeaders,
    bodyHash,
  ].join("\n");

  const credentialScope = `${dateStamp}/${region}/${service}/aws4_request`;

  const stringToSign = [
    ALGORITHM,
    amzDate,
    credentialScope,
    sha256Hex(canonicalRequest),
  ].join("\n");

  const kDate = hmac(`AWS4${credentials.secretAccessKey}`, dateStamp);
  const kRegion = hmac(kDate, region);
  const kService = hmac(kRegion, service);
  const kSigning = hmac(kService, "aws4_request");
  const signature = createHmac("sha256", kSigning)
    .update(stringToSign)
    .digest("hex");

  const authorization =
    `${ALGORITHM} ` +
    `Credential=${credentials.accessKeyId}/${credentialScope}, ` +
    `SignedHeaders=${signedHeaders}, ` +
    `Signature=${signature}`;

  return {
    headers: {
      ...baseHeaders,
      authorization,
    },
  };
};

// Exported for targeted unit tests
export const __internal = {
  uriEncodePath,
  canonicalQueryString,
  sha256Hex,
};
