import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const originalEnv = { ...process.env };

const importUnderTest = async () => {
  vi.resetModules();
  return await import("../llm");
};

describe("resolveTierRouting", () => {
  beforeEach(() => { process.env = { ...originalEnv }; });
  afterEach(() => { process.env = { ...originalEnv }; });

  it("returns the default provider when no premium is configured", async () => {
    process.env.LLM_PROVIDER = "vertex";
    process.env.LLM_MODEL = "gemini-2.5-flash";
    delete process.env.LLM_PREMIUM_PROVIDER;

    const { resolveTierRouting } = await importUnderTest();

    const plain = resolveTierRouting(undefined);
    expect(plain.provider).toBe("vertex");
    expect(plain.model).toBe("gemini-2.5-flash");
    expect(plain.effectiveTier).toBe("default");

    const premiumNoPremiumEnv = resolveTierRouting("premium");
    expect(premiumNoPremiumEnv.provider).toBe("vertex");
    expect(premiumNoPremiumEnv.effectiveTier).toBe("default");
  });

  it("routes premium tier to LLM_PREMIUM_PROVIDER when configured", async () => {
    process.env.LLM_PROVIDER = "vertex";
    process.env.LLM_MODEL = "gemini-2.5-flash";
    process.env.LLM_PREMIUM_PROVIDER = "bedrock";
    process.env.LLM_PREMIUM_MODEL = "anthropic.claude-sonnet-4-20250514-v1:0";

    const { resolveTierRouting } = await importUnderTest();
    const def = resolveTierRouting("default");
    expect(def.provider).toBe("vertex");
    expect(def.model).toBe("gemini-2.5-flash");

    const prem = resolveTierRouting("premium");
    expect(prem.provider).toBe("bedrock");
    expect(prem.model).toBe("anthropic.claude-sonnet-4-20250514-v1:0");
    expect(prem.effectiveTier).toBe("premium");
  });

  it("falls back to LLM_MODEL when LLM_PREMIUM_MODEL is unset", async () => {
    process.env.LLM_PROVIDER = "vertex";
    process.env.LLM_MODEL = "gemini-2.5-flash";
    process.env.LLM_PREMIUM_PROVIDER = "bedrock";
    delete process.env.LLM_PREMIUM_MODEL;

    const { resolveTierRouting } = await importUnderTest();
    const prem = resolveTierRouting("premium");
    expect(prem.provider).toBe("bedrock");
    expect(prem.model).toBe("gemini-2.5-flash");
  });

  it("ignores an invalid LLM_PREMIUM_PROVIDER and falls back to default", async () => {
    process.env.LLM_PROVIDER = "vertex";
    process.env.LLM_PREMIUM_PROVIDER = "mystery-cloud";

    const { resolveTierRouting } = await importUnderTest();
    const prem = resolveTierRouting("premium");
    expect(prem.provider).toBe("vertex");
    expect(prem.effectiveTier).toBe("default");
  });

  it("default provider falls back to 'forge' when LLM_PROVIDER is unset", async () => {
    delete process.env.LLM_PROVIDER;
    const { resolveTierRouting } = await importUnderTest();
    expect(resolveTierRouting(undefined).provider).toBe("forge");
  });
});
