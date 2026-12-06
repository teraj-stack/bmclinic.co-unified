// Public health endpoint — returns runtime environment, build version,
// and timestamp. Useful for verifying which deployment a request hit.
// No auth (under /api/public/* which bypasses Lovable's published-site auth).
import { createFileRoute } from "@tanstack/react-router";

declare const __BUILD_VERSION__: string;
declare const __BUILD_TIME__: string;

type Environment = "preview" | "stable-preview" | "published" | "local" | "unknown";

function detectEnvironment(host: string): Environment {
  if (host.startsWith("localhost") || host.startsWith("127.0.0.1")) return "local";
  if (host.startsWith("id-preview--")) return "preview";
  // Stable preview alias: project--<id>-dev.lovable.app
  if (/^project--[a-z0-9-]+-dev\.lovable\.app$/i.test(host)) return "stable-preview";
  if (host.endsWith(".lovable.app") || host.endsWith(".lovableproject.com")) return "published";
  // Custom domains map to the published deployment
  return "published";
}

export const Route = createFileRoute("/api/public/health")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const host = url.host;
        const environment = detectEnvironment(host);
        return Response.json(
          {
            status: "ok",
            environment,
            host,
            buildVersion: __BUILD_VERSION__,
            buildTime: __BUILD_TIME__,
            now: new Date().toISOString(),
            runtime: "cloudflare-workers",
          },
          {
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
