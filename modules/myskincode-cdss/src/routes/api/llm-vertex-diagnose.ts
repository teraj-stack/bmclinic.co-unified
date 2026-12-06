import { createFileRoute } from "@tanstack/react-router";

import { diagnoseVertex } from "@/lib/llm/llmVertexDiagnose";

const authorized = (request: Request): boolean => {
  const expected = (process.env.LLM_HEALTH_TOKEN ?? "").trim();
  if (!expected) return false;
  const provided = (request.headers.get("x-llm-health-token") ?? "").trim();
  if (provided.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < expected.length; i++) {
    diff |= expected.charCodeAt(i) ^ provided.charCodeAt(i);
  }
  return diff === 0;
};

export const Route = createFileRoute("/api/llm-vertex-diagnose")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        if (!authorized(request)) {
          return new Response(
            JSON.stringify({ ok: false, error: "unauthorized" }),
            {
              status: 401,
              headers: { "content-type": "application/json" },
            }
          );
        }
        const report = await diagnoseVertex();
        return new Response(JSON.stringify(report, null, 2), {
          status: report.ok ? 200 : 503,
          headers: { "content-type": "application/json" },
        });
      },
    },
  },
});
