import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { generateKeyPairSync } from "node:crypto";

const originalEnv = { ...process.env };

const makeFakeServiceAccount = () => {
  const { privateKey } = generateKeyPairSync("rsa", {
    modulusLength: 2048,
    privateKeyEncoding: { type: "pkcs8", format: "pem" },
    publicKeyEncoding: { type: "spki", format: "pem" },
  });
  return {
    type: "service_account",
    project_id: "test-project",
    client_email: "skin-ai@test-project.iam.gserviceaccount.com",
    private_key: privateKey as string,
    token_uri: "https://oauth2.googleapis.com/token",
  };
};

const importUnderTest = async () => {
  vi.resetModules();
  const mod = await import("../llmVertex");
  mod.__internal.resetCacheForTests();
  return mod;
};

describe("llmVertex — endpoint", () => {
  beforeEach(() => {
    process.env = { ...originalEnv };
    process.env.LLM_PROVIDER = "vertex";
    process.env.GOOGLE_CLOUD_PROJECT = "test-project";
    process.env.GOOGLE_CLOUD_LOCATION = "europe-west4";
  });
  afterEach(() => {
    process.env = { ...originalEnv };
    vi.restoreAllMocks();
  });

  it("builds a regional publishers/google endpoint", async () => {
    const mod = await importUnderTest();
    expect(mod.__internal.resolveEndpoint("gemini-2.5-flash")).toBe(
      "https://europe-west4-aiplatform.googleapis.com/v1/projects/test-project/locations/europe-west4/publishers/google/models/gemini-2.5-flash:generateContent",
    );
  });
});

describe("llmVertex — token flow + generateContent", () => {
  beforeEach(() => {
    process.env = { ...originalEnv };
    process.env.LLM_PROVIDER = "vertex";
    process.env.GOOGLE_CLOUD_PROJECT = "test-project";
    process.env.GOOGLE_CLOUD_LOCATION = "europe-west4";
    process.env.LLM_MODEL = "gemini-2.5-flash";
    const sa = makeFakeServiceAccount();
    process.env.GOOGLE_APPLICATION_CREDENTIALS_JSON = JSON.stringify(sa);
  });
  afterEach(() => {
    process.env = { ...originalEnv };
    vi.restoreAllMocks();
  });

  it("exchanges a JWT for an access token and calls generateContent with Bearer", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({ access_token: "ya29.fake-token", expires_in: 3600 }),
          { status: 200, headers: { "content-type": "application/json" } },
        ),
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            candidates: [
              { content: { parts: [{ text: "ok-from-vertex" }] }, finishReason: "STOP" },
            ],
          }),
          { status: 200, headers: { "content-type": "application/json" } },
        ),
      );
    vi.stubGlobal("fetch", fetchMock);

    const mod = await importUnderTest();
    const result = await mod.invokeVertex({
      messages: [{ role: "user", content: "ping vertex" }],
    });

    expect(fetchMock).toHaveBeenCalledTimes(2);

    const [tokenUrl, tokenInit] = fetchMock.mock.calls[0];
    expect(tokenUrl).toBe("https://oauth2.googleapis.com/token");
    const tokenBody = (tokenInit as RequestInit).body as URLSearchParams;
    expect(tokenBody.get("grant_type")).toBe(
      "urn:ietf:params:oauth:grant-type:jwt-bearer",
    );
    expect(tokenBody.get("assertion")?.split(".").length).toBe(3);

    const [vertexUrl, vertexInit] = fetchMock.mock.calls[1];
    expect(vertexUrl).toBe(
      "https://europe-west4-aiplatform.googleapis.com/v1/projects/test-project/locations/europe-west4/publishers/google/models/gemini-2.5-flash:generateContent",
    );
    const headers = (vertexInit as RequestInit).headers as Record<string, string>;
    expect(headers.authorization).toBe("Bearer ya29.fake-token");

    expect(result.choices[0].message.content).toBe("ok-from-vertex");
  });

  it("caches the access token across calls within its lifetime", async () => {
    const makeContentResponse = () =>
      new Response(
        JSON.stringify({
          candidates: [{ content: { parts: [{ text: "x" }] }, finishReason: "STOP" }],
        }),
        { status: 200, headers: { "content-type": "application/json" } },
      );
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({ access_token: "ya29.cached", expires_in: 3600 }),
          { status: 200, headers: { "content-type": "application/json" } },
        ),
      )
      .mockImplementation(async () => makeContentResponse());
    vi.stubGlobal("fetch", fetchMock);

    const mod = await importUnderTest();
    await mod.invokeVertex({ messages: [{ role: "user", content: "a" }] });
    await mod.invokeVertex({ messages: [{ role: "user", content: "b" }] });


    const tokenCalls = fetchMock.mock.calls.filter(
      (call: unknown[]) => call[0] === "https://oauth2.googleapis.com/token",
    );
    expect(tokenCalls).toHaveLength(1);
  });

  it("throws a descriptive error when GOOGLE_CLOUD_PROJECT is missing", async () => {
    delete process.env.GOOGLE_CLOUD_PROJECT;
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response("{}", { status: 200 })),
    );
    const mod = await importUnderTest();
    await expect(
      mod.invokeVertex({ messages: [{ role: "user", content: "x" }] }),
    ).rejects.toThrow(/GOOGLE_CLOUD_PROJECT/);
  });
});
