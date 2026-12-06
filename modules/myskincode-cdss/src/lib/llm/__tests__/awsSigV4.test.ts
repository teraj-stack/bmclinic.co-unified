import { describe, expect, it } from "vitest";
import { signRequest, __internal } from "../awsSigV4";

describe("awsSigV4 — uri and query canonicalization", () => {
  it("percent-encodes reserved characters inside path segments", () => {
    expect(__internal.uriEncodePath("/model/a:b/invoke")).toBe(
      "/model/a%3Ab/invoke"
    );
    expect(__internal.uriEncodePath("/foo/bar baz")).toBe("/foo/bar%20baz");
  });

  it("sorts and re-encodes query parameters deterministically", () => {
    const out = __internal.canonicalQueryString("?b=2&a=1&a=10");
    expect(out).toBe("a=1&a=10&b=2");
  });
});

describe("awsSigV4.signRequest", () => {
  it("produces stable Authorization and signed headers for fixed inputs", () => {
    const { headers } = signRequest({
      method: "POST",
      url: "https://bedrock-runtime.eu-central-1.amazonaws.com/model/anthropic.claude-sonnet-4-20250514-v1%3A0/invoke",
      region: "eu-central-1",
      service: "bedrock",
      body: JSON.stringify({ hello: "world" }),
      headers: { "content-type": "application/json" },
      credentials: {
        accessKeyId: "AKIDEXAMPLE",
        secretAccessKey: "wJalrXUtnFEMI/K7MDENG+bPxRfiCYEXAMPLEKEY",
      },
      now: new Date("2024-01-15T12:00:00Z"),
    });

    expect(headers["x-amz-date"]).toBe("20240115T120000Z");
    expect(headers["host"]).toBe("bedrock-runtime.eu-central-1.amazonaws.com");
    expect(headers["x-amz-content-sha256"]).toBe(
      __internal.sha256Hex(JSON.stringify({ hello: "world" }))
    );

    const auth = headers["authorization"];
    expect(auth).toMatch(/^AWS4-HMAC-SHA256 /);
    expect(auth).toContain(
      "Credential=AKIDEXAMPLE/20240115/eu-central-1/bedrock/aws4_request"
    );
    expect(auth).toContain(
      "SignedHeaders=content-type;host;x-amz-content-sha256;x-amz-date"
    );
    expect(auth).toMatch(/, Signature=[0-9a-f]{64}$/);
  });

  it("includes x-amz-security-token in signed headers when a session token is provided", () => {
    const { headers } = signRequest({
      method: "POST",
      url: "https://bedrock-runtime.eu-central-1.amazonaws.com/model/x/invoke",
      region: "eu-central-1",
      service: "bedrock",
      body: "{}",
      headers: { "content-type": "application/json" },
      credentials: {
        accessKeyId: "AKIDEXAMPLE",
        secretAccessKey: "secret",
        sessionToken: "temp-session-token",
      },
      now: new Date("2024-01-15T12:00:00Z"),
    });

    expect(headers["x-amz-security-token"]).toBe("temp-session-token");
    expect(headers["authorization"]).toContain(
      "SignedHeaders=content-type;host;x-amz-content-sha256;x-amz-date;x-amz-security-token"
    );
  });

  it("is sensitive to body changes (signature differs)", () => {
    const base = {
      method: "POST" as const,
      url: "https://bedrock-runtime.eu-central-1.amazonaws.com/model/x/invoke",
      region: "eu-central-1",
      service: "bedrock",
      headers: { "content-type": "application/json" },
      credentials: {
        accessKeyId: "AKIDEXAMPLE",
        secretAccessKey: "secret",
      },
      now: new Date("2024-01-15T12:00:00Z"),
    };
    const a = signRequest({ ...base, body: "{}" }).headers.authorization;
    const b = signRequest({ ...base, body: "{\"x\":1}" }).headers.authorization;
    expect(a).not.toBe(b);
  });
});
