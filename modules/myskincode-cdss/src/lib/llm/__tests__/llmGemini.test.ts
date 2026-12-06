import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const originalEnv = { ...process.env };

const importUnderTest = async () => {
  vi.resetModules();
  return await import("../llmGemini");
};

describe("llmGemini.buildRequest", () => {
  beforeEach(() => {
    process.env = { ...originalEnv };
    process.env.LLM_PROVIDER = "gemini";
    process.env.GEMINI_API_KEY = "test-gemini-key";
    process.env.LLM_MODEL = "";
  });
  afterEach(() => {
    process.env = { ...originalEnv };
    vi.restoreAllMocks();
  });

  it("collapses system messages into systemInstruction and keeps chronology", async () => {
    const mod = await importUnderTest();
    const req = mod.__internal.buildRequest({
      messages: [
        { role: "system", content: "You are a skin analyst." },
        { role: "user", content: "Analyze this photo." },
      ],
    });
    expect(req.systemInstruction?.parts[0].text).toBe("You are a skin analyst.");
    expect(req.contents).toHaveLength(1);
    expect(req.contents[0].role).toBe("user");
    expect(req.contents[0].parts).toEqual([{ text: "Analyze this photo." }]);
  });

  it("converts data-URL images into inlineData parts with correct mime", async () => {
    const mod = await importUnderTest();
    const base64 = "AAAA";
    const req = mod.__internal.buildRequest({
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: "Look at this:" },
            { type: "image_url", image_url: { url: `data:image/jpeg;base64,${base64}` } },
          ],
        },
      ],
    });
    expect(req.contents[0].parts).toEqual([
      { text: "Look at this:" },
      { inlineData: { mimeType: "image/jpeg", data: base64 } },
    ]);
  });

  it("maps json_schema response format onto generationConfig.responseSchema (sanitized)", async () => {
    const mod = await importUnderTest();
    const req = mod.__internal.buildRequest({
      messages: [{ role: "user", content: "Return JSON." }],
      responseFormat: {
        type: "json_schema",
        json_schema: {
          name: "SkinReport",
          schema: {
            $schema: "http://json-schema.org/draft-07/schema#",
            type: "object",
            additionalProperties: false,
            properties: { skinType: { type: "string" } },
            required: ["skinType"],
          },
        },
      },
    });
    expect(req.generationConfig?.responseMimeType).toBe("application/json");
    expect(req.generationConfig?.responseSchema).toEqual({
      type: "object",
      properties: { skinType: { type: "string" } },
      required: ["skinType"],
    });
  });

  it("translates 'required' tool_choice with one tool into ANY mode + allowed names", async () => {
    const mod = await importUnderTest();
    const req = mod.__internal.buildRequest({
      messages: [{ role: "user", content: "pick it" }],
      tools: [
        {
          type: "function",
          function: {
            name: "callTool",
            description: "does a thing",
            parameters: { type: "object", properties: {} },
          },
        },
      ],
      toolChoice: "required",
    });
    expect(req.tools?.[0].functionDeclarations[0].name).toBe("callTool");
    expect(req.toolConfig).toEqual({
      functionCallingConfig: { mode: "ANY", allowedFunctionNames: ["callTool"] },
    });
  });
});

describe("llmGemini.parseResponse", () => {
  beforeEach(() => {
    process.env = { ...originalEnv };
    process.env.GEMINI_API_KEY = "test";
  });
  afterEach(() => { process.env = { ...originalEnv }; });

  it("unwraps text parts into OpenAI-style message.content and finish_reason", async () => {
    const mod = await importUnderTest();
    const result = mod.__internal.parseResponse(
      {
        candidates: [
          {
            content: { role: "model", parts: [{ text: "Hello " }, { text: "world" }] },
            finishReason: "STOP",
          },
        ],
        usageMetadata: { promptTokenCount: 10, candidatesTokenCount: 5, totalTokenCount: 15 },
      },
      "gemini-2.5-flash",
    );
    expect(result.choices[0].message.content).toBe("Hello world");
    expect(result.choices[0].finish_reason).toBe("stop");
    expect(result.usage).toEqual({ prompt_tokens: 10, completion_tokens: 5, total_tokens: 15 });
  });

  it("surfaces functionCall parts as tool_calls", async () => {
    const mod = await importUnderTest();
    const result = mod.__internal.parseResponse(
      {
        candidates: [
          {
            content: { parts: [{ functionCall: { name: "lookup", args: { id: 42 } } }] },
            finishReason: "STOP",
          },
        ],
      },
      "gemini-2.5-flash",
    );
    expect(result.choices[0].message.tool_calls).toEqual([
      { id: "call_1", type: "function", function: { name: "lookup", arguments: JSON.stringify({ id: 42 }) } },
    ]);
  });
});

describe("invokeGemini — HTTP contract", () => {
  beforeEach(() => {
    process.env = { ...originalEnv };
    process.env.LLM_PROVIDER = "gemini";
    process.env.GEMINI_API_KEY = "test-gemini-key";
    process.env.LLM_MODEL = "gemini-2.5-flash";
  });
  afterEach(() => {
    process.env = { ...originalEnv };
    vi.restoreAllMocks();
  });

  it("POSTs to the generateContent endpoint with x-goog-api-key header", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          candidates: [{ content: { parts: [{ text: "ok" }] }, finishReason: "STOP" }],
        }),
        { status: 200, headers: { "content-type": "application/json" } },
      ),
    );
    vi.stubGlobal("fetch", fetchMock);

    const mod = await importUnderTest();
    const result = await mod.invokeGemini({
      messages: [{ role: "user", content: "hi" }],
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toMatch(
      /^https:\/\/generativelanguage\.googleapis\.com\/v1beta\/models\/gemini-2\.5-flash:generateContent$/,
    );
    const headers = (init as RequestInit).headers as Record<string, string>;
    expect(headers["x-goog-api-key"]).toBe("test-gemini-key");
    expect(result.choices[0].message.content).toBe("ok");
  });

  it("throws a descriptive error when no API key is configured", async () => {
    delete process.env.GEMINI_API_KEY;
    const mod = await importUnderTest();
    await expect(
      mod.invokeGemini({ messages: [{ role: "user", content: "x" }] }),
    ).rejects.toThrow(/GEMINI_API_KEY/);
  });
});
