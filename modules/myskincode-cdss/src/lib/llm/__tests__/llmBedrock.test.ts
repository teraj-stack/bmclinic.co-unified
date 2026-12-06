import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const originalEnv = { ...process.env };

const importUnderTest = async () => {
  vi.resetModules();
  return await import("../llmBedrock");
};

describe("llmBedrock — body adaptation", () => {
  beforeEach(() => {
    process.env = { ...originalEnv };
    process.env.LLM_PROVIDER = "bedrock";
    process.env.AWS_REGION = "eu-central-1";
    process.env.AWS_ACCESS_KEY_ID = "AKIDEXAMPLE";
    process.env.AWS_SECRET_ACCESS_KEY = "secret";
    process.env.BEDROCK_MODEL_ID = "anthropic.claude-sonnet-4-20250514-v1:0";
    process.env.BEDROCK_ANTHROPIC_VERSION = "bedrock-2023-05-31";
  });
  afterEach(() => {
    process.env = { ...originalEnv };
    vi.restoreAllMocks();
  });

  it("strips `model` from body and injects anthropic_version", async () => {
    const mod = await importUnderTest();
    const anthropicBody = {
      model: "claude-sonnet-4-5",
      max_tokens: 1024,
      messages: [{ role: "user" as const, content: [{ type: "text" as const, text: "hi" }] }],
      system: "be helpful",
    };
    const adapted = mod.__internal.adaptBodyForBedrock(anthropicBody);
    expect("model" in adapted).toBe(false);
    expect(adapted.anthropic_version).toBe("bedrock-2023-05-31");
    expect(adapted.max_tokens).toBe(1024);
    expect(adapted.system).toBe("be helpful");
  });

  it("builds a regional Bedrock URL with url-encoded model id", async () => {
    const mod = await importUnderTest();
    expect(mod.__internal.resolveEndpoint("anthropic.claude-sonnet-4-20250514-v1:0")).toBe(
      "https://bedrock-runtime.eu-central-1.amazonaws.com/model/anthropic.claude-sonnet-4-20250514-v1%3A0/invoke",
    );
  });
});

describe("llmBedrock — HTTP contract", () => {
  beforeEach(() => {
    process.env = { ...originalEnv };
    process.env.LLM_PROVIDER = "bedrock";
    process.env.AWS_REGION = "eu-central-1";
    process.env.AWS_ACCESS_KEY_ID = "AKIDEXAMPLE";
    process.env.AWS_SECRET_ACCESS_KEY = "secret";
    process.env.BEDROCK_MODEL_ID = "anthropic.claude-sonnet-4-20250514-v1:0";
    process.env.BEDROCK_ANTHROPIC_VERSION = "bedrock-2023-05-31";
  });
  afterEach(() => {
    process.env = { ...originalEnv };
    vi.restoreAllMocks();
  });

  it("POSTs a SigV4-signed request with the adapted body", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          id: "msg_bedrock_1",
          model: "anthropic.claude-sonnet-4-20250514-v1:0",
          stop_reason: "end_turn",
          content: [{ type: "text", text: "hello from bedrock" }],
        }),
        { status: 200, headers: { "content-type": "application/json" } },
      ),
    );
    vi.stubGlobal("fetch", fetchMock);

    const mod = await importUnderTest();
    const result = await mod.invokeBedrock({
      messages: [{ role: "user", content: "ping" }],
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(
      "https://bedrock-runtime.eu-central-1.amazonaws.com/model/anthropic.claude-sonnet-4-20250514-v1%3A0/invoke",
    );

    const headers = (init as RequestInit).headers as Record<string, string>;
    expect(headers.authorization).toMatch(
      /^AWS4-HMAC-SHA256 Credential=AKIDEXAMPLE\/\d{8}\/eu-central-1\/bedrock\/aws4_request/,
    );
    expect(headers["x-amz-date"]).toMatch(/^\d{8}T\d{6}Z$/);
    expect(headers["x-amz-content-sha256"]).toMatch(/^[0-9a-f]{64}$/);

    const body = JSON.parse((init as RequestInit).body as string);
    expect(body.anthropic_version).toBe("bedrock-2023-05-31");
    expect(body.model).toBeUndefined();
    expect(body.messages[0].content[0].text).toBe("ping");

    expect(result.choices[0].message.content).toBe("hello from bedrock");
    expect(result.choices[0].finish_reason).toBe("stop");
  });

  it("throws when AWS credentials are missing", async () => {
    delete process.env.AWS_ACCESS_KEY_ID;
    const mod = await importUnderTest();
    await expect(
      mod.invokeBedrock({ messages: [{ role: "user", content: "x" }] }),
    ).rejects.toThrow(/AWS_ACCESS_KEY_ID/);
  });
});
