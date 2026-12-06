import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const originalEnv = { ...process.env };

const importUnderTest = async () => {
  vi.resetModules();
  return await import("../llmAnthropic");
};

describe("llmAnthropic.buildRequest", () => {
  beforeEach(() => {
    process.env = { ...originalEnv };
    process.env.LLM_PROVIDER = "anthropic";
    process.env.ANTHROPIC_API_KEY = "test-claude-key";
    process.env.LLM_MODEL = "";
  });

  afterEach(() => {
    process.env = { ...originalEnv };
    vi.restoreAllMocks();
  });

  it("lifts system messages to top-level `system` and drops them from messages", async () => {
    const mod = await importUnderTest();
    const { req } = mod.__internal.buildRequest({
      messages: [
        { role: "system", content: "You are a skin analyst." },
        { role: "user", content: "Analyze please." },
      ],
    });

    expect(req.system).toBe("You are a skin analyst.");
    expect(req.messages).toEqual([
      {
        role: "user",
        content: [{ type: "text", text: "Analyze please." }],
      },
    ]);
  });

  it("converts image data URLs into base64 image blocks", async () => {
    const mod = await importUnderTest();
    const b64 = "ZZZZ";
    const { req } = mod.__internal.buildRequest({
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: "look" },
            {
              type: "image_url",
              image_url: { url: `data:image/png;base64,${b64}` },
            },
          ],
        },
      ],
    });

    expect(req.messages[0].content[1]).toEqual({
      type: "image",
      source: { type: "base64", media_type: "image/png", data: b64 },
    });
  });

  it("emulates json_schema via a synthetic tool with forced tool_choice", async () => {
    const mod = await importUnderTest();
    const { req, forcedStructuredTool } = mod.__internal.buildRequest({
      messages: [{ role: "user", content: "Return JSON." }],
      responseFormat: {
        type: "json_schema",
        json_schema: {
          name: "Report",
          schema: {
            type: "object",
            properties: { skinType: { type: "string" } },
            required: ["skinType"],
          },
        },
      },
    });

    expect(forcedStructuredTool).toBe(mod.__internal.STRUCTURED_TOOL_NAME);
    expect(req.tools?.some(t => t.name === forcedStructuredTool)).toBe(true);
    expect(req.tool_choice).toEqual({
      type: "tool",
      name: forcedStructuredTool,
    });
  });

  it("maps 'required' tool_choice with multiple tools to { type: 'any' }", async () => {
    const mod = await importUnderTest();
    const { req } = mod.__internal.buildRequest({
      messages: [{ role: "user", content: "hi" }],
      tools: [
        {
          type: "function",
          function: { name: "alpha", parameters: { type: "object" } },
        },
        {
          type: "function",
          function: { name: "beta", parameters: { type: "object" } },
        },
      ],
      toolChoice: "required",
    });

    expect(req.tool_choice).toEqual({ type: "any" });
    expect(req.tools).toHaveLength(2);
  });
});

describe("llmAnthropic.parseResponse", () => {
  beforeEach(() => {
    process.env = { ...originalEnv };
    process.env.LLM_PROVIDER = "anthropic";
    process.env.ANTHROPIC_API_KEY = "test";
  });
  afterEach(() => {
    process.env = { ...originalEnv };
  });

  it("unwraps a forced structured tool_use back into JSON text content", async () => {
    const mod = await importUnderTest();
    const result = mod.__internal.parseResponse(
      {
        id: "msg_123",
        model: "claude-sonnet-4-6",
        stop_reason: "tool_use",
        content: [
          {
            type: "tool_use",
            id: "toolu_1",
            name: mod.__internal.STRUCTURED_TOOL_NAME,
            input: { skinType: "combination" },
          },
        ],
      },
      mod.__internal.STRUCTURED_TOOL_NAME,
      "claude-sonnet-4-6"
    );

    expect(result.choices[0].message.content).toBe(
      JSON.stringify({ skinType: "combination" })
    );
    expect(result.choices[0].finish_reason).toBe("stop");
    expect(result.choices[0].message.tool_calls).toBeUndefined();
  });

  it("keeps regular tool_use blocks as OpenAI-style tool_calls", async () => {
    const mod = await importUnderTest();
    const result = mod.__internal.parseResponse(
      {
        content: [
          {
            type: "tool_use",
            id: "toolu_9",
            name: "lookup_device",
            input: { slug: "pico-ndyag" },
          },
        ],
        stop_reason: "tool_use",
      },
      null,
      "claude-sonnet-4-6"
    );

    expect(result.choices[0].message.tool_calls).toEqual([
      {
        id: "toolu_9",
        type: "function",
        function: {
          name: "lookup_device",
          arguments: JSON.stringify({ slug: "pico-ndyag" }),
        },
      },
    ]);
    expect(result.choices[0].finish_reason).toBe("tool_calls");
  });
});

describe("llmAnthropic.invokeAnthropic — HTTP contract", () => {
  beforeEach(() => {
    process.env = { ...originalEnv };
    process.env.LLM_PROVIDER = "anthropic";
    process.env.ANTHROPIC_API_KEY = "test-claude-key";
  });

  afterEach(() => {
    process.env = { ...originalEnv };
    vi.restoreAllMocks();
  });

  it("POSTs to /v1/messages with x-api-key and anthropic-version headers", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          id: "msg_1",
          model: "claude-sonnet-4-6",
          stop_reason: "end_turn",
          content: [{ type: "text", text: "pong" }],
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      )
    );
    vi.stubGlobal("fetch", fetchMock);

    const mod = await importUnderTest();
    const result = await mod.invokeAnthropic({
      messages: [{ role: "user", content: "ping" }],
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://api.anthropic.com/v1/messages");
    const headers = (init as RequestInit).headers as Record<string, string>;
    expect(headers["x-api-key"]).toBe("test-claude-key");
    expect(headers["anthropic-version"]).toBe("2023-06-01");
    expect(result.choices[0].message.content).toBe("pong");
    expect(result.choices[0].finish_reason).toBe("stop");
  });

  it("throws a descriptive error when no API key is configured", async () => {
    delete process.env.ANTHROPIC_API_KEY;
    const mod = await importUnderTest();
    await expect(
      mod.invokeAnthropic({ messages: [{ role: "user", content: "x" }] })
    ).rejects.toThrow(/ANTHROPIC_API_KEY/);
  });
});
