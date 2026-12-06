import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { createHash } from "crypto";

// PUBLIC endpoint (bez auth). NIE przyjmujemy `userId` z body — anonimowy
// caller mógłby podszyć się pod dowolne konto. Jeśli kiedyś będziemy chcieli
// powiązać raport z użytkownikiem, trzeba dorzucić Authorization: Bearer i
// wyciągać user id po stronie serwera.
const payloadSchema = z.object({
  message: z.string().min(1).max(2000),
  stack: z.string().max(8000).optional().nullable(),
  source: z.string().max(500).optional().nullable(),
  route: z.string().max(500).optional().nullable(),
  release: z.string().max(100).optional().nullable(),
});

// In-memory throttling per Worker instance (best-effort)
const recent = new Map<string, number>();
const THROTTLE_MS = 5_000;

function fingerprintOf(message: string, stack: string | null | undefined, route: string | null | undefined) {
  const firstStackLine = (stack ?? "").split("\n").slice(0, 3).join("\n");
  return createHash("sha1")
    .update(`${message}|${firstStackLine}|${route ?? ""}`)
    .digest("hex");
}

function corsHeaders(origin: string | null) {
  return {
    "Access-Control-Allow-Origin": origin ?? "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "content-type",
    "Access-Control-Max-Age": "86400",
  };
}

export const Route = createFileRoute("/api/public/client-error")({
  server: {
    handlers: {
      OPTIONS: async ({ request }) =>
        new Response(null, { status: 204, headers: corsHeaders(request.headers.get("origin")) }),
      POST: async ({ request }) => {
        const origin = request.headers.get("origin");
        const headers = { "content-type": "application/json", ...corsHeaders(origin) };
        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return new Response(JSON.stringify({ ok: false, error: "invalid_json" }), { status: 400, headers });
        }
        const parsed = payloadSchema.safeParse(body);
        if (!parsed.success) {
          return new Response(JSON.stringify({ ok: false, error: "invalid_payload" }), { status: 400, headers });
        }
        const { message, stack, source, route, release } = parsed.data;
        const userAgent = request.headers.get("user-agent")?.slice(0, 500) ?? null;
        const fingerprint = fingerprintOf(message, stack, route);

        const now = Date.now();
        const last = recent.get(fingerprint);
        if (last && now - last < THROTTLE_MS) {
          return new Response(JSON.stringify({ ok: true, throttled: true }), { status: 202, headers });
        }
        recent.set(fingerprint, now);
        if (recent.size > 500) {
          for (const [k, v] of recent) if (now - v > 60_000) recent.delete(k);
        }

        try {
          const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
          // upsert by fingerprint, increment occurrences
          const { data: existing } = await supabaseAdmin
            .from("client_error_reports")
            .select("id, occurrences, status")
            .eq("fingerprint", fingerprint)
            .maybeSingle();

          if (existing) {
            await supabaseAdmin
              .from("client_error_reports")
              .update({
                occurrences: (existing.occurrences ?? 0) + 1,
                last_seen_at: new Date().toISOString(),
              })
              .eq("id", existing.id);
          } else {
            await supabaseAdmin.from("client_error_reports").insert({
              fingerprint,
              message,
              stack: stack ?? null,
              source: source ?? null,
              route: route ?? null,
              user_agent: userAgent,
              release: release ?? null,
              user_id: null,
            });
          }
          return new Response(JSON.stringify({ ok: true }), { status: 202, headers });
        } catch (e) {
          console.error("[client-error] db write failed", e);
          return new Response(
            JSON.stringify({ ok: false, error: "internal_error" }),
            { status: 500, headers },
          );
        }
      },
    },
  },
});
