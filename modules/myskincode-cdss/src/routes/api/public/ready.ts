// Public readiness endpoint — verifies database + key upstreams are reachable.
// Returns 200 when all critical checks pass, 503 otherwise.
// No auth (under /api/public/* which bypasses Lovable's published-site auth).
// Safe to expose: returns only liveness/latency, no PII or secrets.
import { createFileRoute } from "@tanstack/react-router";
import { createClient } from "@supabase/supabase-js";

declare const __BUILD_VERSION__: string;

type CheckStatus = "ok" | "degraded" | "down" | "skipped";

interface CheckResult {
  name: string;
  status: CheckStatus;
  critical: boolean;
  latencyMs: number;
  detail?: string;
}

const TIMEOUT_MS = 4000;

async function withTimeout<T>(p: Promise<T>, ms: number, label: string): Promise<T> {
  return await Promise.race([
    p,
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error(`${label} timeout after ${ms}ms`)), ms),
    ),
  ]);
}

async function timed(
  name: string,
  critical: boolean,
  fn: () => Promise<{ status: CheckStatus; detail?: string }>,
): Promise<CheckResult> {
  const start = Date.now();
  try {
    const r = await withTimeout(fn(), TIMEOUT_MS, name);
    return { name, status: r.status, critical, latencyMs: Date.now() - start, detail: r.detail };
  } catch (e) {
    return {
      name,
      status: "down",
      critical,
      latencyMs: Date.now() - start,
      detail: e instanceof Error ? e.message : String(e),
    };
  }
}

async function checkDatabase(): Promise<{ status: CheckStatus; detail?: string }> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return { status: "skipped", detail: "missing SUPABASE_URL/PUBLISHABLE_KEY" };
  const client = createClient(url, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
  });
  // Lightweight HEAD-style count against a table with a narrow anon-safe policy.
  // `profiles` is RLS-protected; an unauthenticated count returns 0 rows but
  // confirms PostgREST + the DB are reachable without leaking data.
  const { error } = await client.from("profiles").select("id", { count: "exact", head: true });
  if (error) return { status: "down", detail: error.message };
  return { status: "ok" };
}

async function checkAuth(): Promise<{ status: CheckStatus; detail?: string }> {
  const url = process.env.SUPABASE_URL;
  if (!url) return { status: "skipped", detail: "missing SUPABASE_URL" };
  const res = await fetch(`${url}/auth/v1/health`, {
    headers: { apikey: process.env.SUPABASE_PUBLISHABLE_KEY ?? "" },
  });
  if (!res.ok) return { status: "down", detail: `HTTP ${res.status}` };
  return { status: "ok" };
}

async function checkAiGateway(): Promise<{ status: CheckStatus; detail?: string }> {
  const key = process.env.LOVABLE_API_KEY;
  if (!key) return { status: "skipped", detail: "LOVABLE_API_KEY not set" };
  // HEAD on the AI gateway models endpoint — no token spend, confirms reachability + auth.
  const res = await fetch("https://ai.gateway.lovable.dev/v1/models", {
    method: "GET",
    headers: { Authorization: `Bearer ${key}` },
  });
  if (res.status === 401 || res.status === 403) {
    return { status: "degraded", detail: `auth failed: HTTP ${res.status}` };
  }
  if (!res.ok) return { status: "down", detail: `HTTP ${res.status}` };
  return { status: "ok" };
}

export const Route = createFileRoute("/api/public/ready")({
  server: {
    handlers: {
      GET: async () => {
        const started = Date.now();
        const checks = await Promise.all([
          timed("database", true, checkDatabase),
          timed("auth", true, checkAuth),
          timed("ai_gateway", false, checkAiGateway),
        ]);
        const anyCriticalDown = checks.some((c) => c.critical && c.status === "down");
        const anyDegraded = checks.some((c) => c.status === "down" || c.status === "degraded");
        const overall: CheckStatus = anyCriticalDown ? "down" : anyDegraded ? "degraded" : "ok";
        const httpStatus = anyCriticalDown ? 503 : 200;
        return Response.json(
          {
            status: overall,
            buildVersion: __BUILD_VERSION__,
            checkedAt: new Date().toISOString(),
            totalLatencyMs: Date.now() - started,
            checks,
          },
          {
            status: httpStatus,
            headers: {
              "cache-control": "no-store",
              "access-control-allow-origin": "*",
            },
          },
        );
      },
    },
  },
});
