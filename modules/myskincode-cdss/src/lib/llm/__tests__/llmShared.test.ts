import { describe, expect, it } from "vitest";
import {
  parseImageUrl,
  sanitizeSchemaForGemini,
  splitSystemAndMessages,
  resolveMaxTokens,
  normalizeToolChoice,
  wantsJson,
  extractJsonSchema,
} from "../llmShared";

describe("llmShared.splitSystemAndMessages", () => {
  it("concatenates system chunks and flattens tool messages to user text", () => {
    const out = splitSystemAndMessages([
      { role: "system", content: "a" },
      { role: "system", content: "b" },
      { role: "user", content: "u" },
      { role: "tool", name: "lookup", content: '{"x":1}' },
    ]);
    expect(out.system).toBe("a\n\nb");
    expect(out.messages).toHaveLength(2);
    expect(out.messages[1]).toEqual({
      role: "user",
      content: [{ type: "text", text: 'Tool result from lookup:\n{"x":1}' }],
    });
  });
});

describe("llmShared.parseImageUrl", () => {
  it("normalizes image/jpg to image/jpeg", () => {
    const parsed = parseImageUrl("data:image/jpg;base64,QUJD");
    expect(parsed).toEqual({ mimeType: "image/jpeg", base64: "QUJD" });
  });
  it("returns null for non data URLs", () => {
    expect(parseImageUrl("https://example.com/x.png")).toBeNull();
  });
});

describe("llmShared.sanitizeSchemaForGemini", () => {
  it("strips disallowed JSON-schema keywords recursively", () => {
    const out = sanitizeSchemaForGemini({
      $schema: "x",
      type: "object",
      additionalProperties: false,
      properties: {
        nested: { $ref: "#/x", type: "string" },
      },
    });
    expect(out).toEqual({
      type: "object",
      properties: { nested: { type: "string" } },
    });
  });
});

describe("llmShared.normalizeToolChoice", () => {
  it("auto-picks the only available tool when 'required' is given", () => {
    const tools = [
      { type: "function" as const, function: { name: "only" } },
    ];
    expect(normalizeToolChoice("required", tools)).toEqual({
      mode: "required",
      toolName: "only",
    });
  });
  it("throws when 'required' is given but no tools are configured", () => {
    expect(() => normalizeToolChoice("required", [])).toThrow(/no tools/);
  });
});

describe("llmShared.resolveMaxTokens / wantsJson / extractJsonSchema", () => {
  it("falls back when maxTokens is missing or invalid", () => {
    expect(resolveMaxTokens({ messages: [] }, 100)).toBe(100);
    expect(resolveMaxTokens({ messages: [], maxTokens: 0 }, 100)).toBe(100);
    expect(resolveMaxTokens({ messages: [], maxTokens: 42 }, 100)).toBe(42);
  });

  it("wantsJson reflects responseFormat / outputSchema presence", () => {
    expect(wantsJson({ messages: [] })).toBe(false);
    expect(wantsJson({ messages: [], responseFormat: { type: "json_object" } })).toBe(true);
    expect(
      wantsJson({
        messages: [],
        outputSchema: { name: "x", schema: { type: "object" } },
      }),
    ).toBe(true);
  });

  it("extractJsonSchema prefers responseFormat over outputSchema", () => {
    const schema = extractJsonSchema({
      messages: [],
      responseFormat: {
        type: "json_schema",
        json_schema: { name: "rf", schema: { type: "object" } },
      },
      outputSchema: { name: "os", schema: { type: "object" } },
    });
    expect(schema?.name).toBe("rf");
  });
});
