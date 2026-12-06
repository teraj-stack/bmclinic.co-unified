import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const originalEnv = { ...process.env };

const mockReq = (
  query: Record<string, string> = {},
  headers: Record<string, string> = {}
): Request => {
  const url = new URL("http://localhost/api/llm-health");
  for (const [k, v] of Object.entries(query)) url.searchParams.set(k, v);
  return new Request(url.toString(), { method: "GET", headers });
};

const importUnderTest = async () => {
  vi.resetModules();
  return await import("../llmHealth");
};

describe("llmHealth — auth gate", () => {
  beforeEach(() => {
    process.env = { ...originalEnv };
  });
  afterEach(() => {
    process.env = { ...originalEnv };
    vi.restoreAllMocks();
  });

  it("requires matching x-llm-health-token header when LLM_HEALTH_TOKEN is set", async () => {
    process.env.LLM_HEALTH_TOKEN = "secret-probe-token";
    process.env.LLM_PROVIDER = "openai";
    process.env.OPENAI_API_KEY = "sk-test";

    const mod = await importUnderTest();
    const res = await mod.handleLlmHealthRequest(mockReq());
    expect(res.status).toBe(401);
    await expect(res.json()).resolves.toEqual({ ok: false, error: "unauthorized" });
  });

  it("denies when LLM_HEALTH_TOKEN is unset (token required)", async () => {
    delete process.env.LLM_HEALTH_TOKEN;
    process.env.LLM_PROVIDER = "openai";
    process.env.OPENAI_API_KEY = "sk-test";
    process.env.LLM_MODEL = "gpt-4o-mini";

    const mod = await importUnderTest();
    const res = await mod.handleLlmHealthRequest(mockReq());
    expect(res.status).toBe(401);
    await expect(res.json()).resolves.toEqual({ ok: false, error: "unauthorized" });
  });

  it("allows requests with matching token header", async () => {
    process.env.LLM_HEALTH_TOKEN = "secret-probe-token";
    process.env.LLM_PROVIDER = "openai";
    process.env.OPENAI_API_KEY = "sk-test";
    process.env.LLM_MODEL = "gpt-4o-mini";

    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(
          JSON.stringify({
            id: "a",
            created: 0,
            model: "gpt-4o-mini",
            choices: [
              {
                index: 0,
                message: { role: "assistant", content: "OK" },
                finish_reason: "stop",
              },
            ],
          }),
          { status: 200, headers: { "content-type": "application/json" } }
        )
      )
    );

    const mod = await importUnderTest();
    const res = await mod.handleLlmHealthRequest(
      mockReq({}, { "x-llm-health-token": "secret-probe-token" })
    );
    expect(res.status).toBe(200);
    await expect(res.json()).resolves.toMatchObject({
      ok: true,
      tier: "default",
      provider: "openai",
      model: "gpt-4o-mini",
      sample: "OK",
    });
  });
});

describe("llmHealth — tier and failure reporting", () => {
  beforeEach(() => {
    process.env = { ...originalEnv };
    process.env.LLM_PROVIDER = "vertex";
    process.env.LLM_MODEL = "gemini-2.5-flash";
    process.env.LLM_PREMIUM_PROVIDER = "bedrock";
    process.env.LLM_PREMIUM_MODEL = "anthropic.claude-sonnet-4-20250514-v1:0";
    process.env.GOOGLE_CLOUD_PROJECT = "p";
    process.env.AWS_REGION = "eu-central-1";
    process.env.AWS_ACCESS_KEY_ID = "AKIDEXAMPLE";
    process.env.AWS_SECRET_ACCESS_KEY = "secret";
  });

  afterEach(() => {
    process.env = { ...originalEnv };
    vi.restoreAllMocks();
  });

  it("reports 503 with provider/tier when the probe fails", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response("boom", {
          status: 500,
          headers: { "content-type": "text/plain" },
        })
      )
    );

    const mod = await importUnderTest();
    const res = await mod.handleLlmHealthRequest(mockReq({ tier: "premium" }));

    expect(res.status).toBe(503);
    const body = (await res.json()) as { ok: boolean; tier: string; provider: string; error: string };
    expect(body).toMatchObject({ ok: false, tier: "premium", provider: "bedrock" });
    expect(body.error).toMatch(/Bedrock invoke failed/);
  });
});
