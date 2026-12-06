/**
 * Service worker registration — strictly guarded.
 *
 * NEVER registers in:
 *  - Vite dev (!import.meta.env.PROD)
 *  - iframes (Lovable preview / embeds)
 *  - Lovable preview hostnames (id-preview--*, preview--*, *.lovableproject.com, *.beta.lovable.dev)
 *  - ?sw=off kill switch
 *
 * In any refused context, unregisters any existing /sw.js to clean up
 * leftover state from previous deploys.
 *
 * Used for offline MSC field-camera support — see public/manifest.webmanifest
 * and vite.config.ts (VitePWA plugin).
 */

const SW_URL = "/sw.js";

function isRefusedContext(): { refused: true; reason: string } | { refused: false } {
  if (typeof window === "undefined") return { refused: true, reason: "ssr" };
  if (!("serviceWorker" in navigator)) return { refused: true, reason: "no-sw-api" };
  if (!import.meta.env.PROD) return { refused: true, reason: "dev" };
  try {
    if (window.self !== window.top) return { refused: true, reason: "iframe" };
  } catch {
    return { refused: true, reason: "iframe-cross-origin" };
  }
  const host = window.location.hostname;
  if (
    host.startsWith("id-preview--") ||
    host.startsWith("preview--") ||
    host === "lovableproject.com" ||
    host.endsWith(".lovableproject.com") ||
    host === "lovableproject-dev.com" ||
    host.endsWith(".lovableproject-dev.com") ||
    host === "beta.lovable.dev" ||
    host.endsWith(".beta.lovable.dev")
  ) {
    return { refused: true, reason: `lovable-host:${host}` };
  }
  const url = new URL(window.location.href);
  if (url.searchParams.get("sw") === "off") return { refused: true, reason: "kill-switch" };
  return { refused: false };
}

async function unregisterMatching(): Promise<void> {
  try {
    const regs = await navigator.serviceWorker.getRegistrations();
    await Promise.allSettled(
      regs
        .filter((r) => {
          const url = r.active?.scriptURL || r.installing?.scriptURL || r.waiting?.scriptURL || "";
          return url.endsWith(SW_URL) || url.endsWith("/service-worker.js");
        })
        .map((r) => r.unregister()),
    );
  } catch {
    /* noop */
  }
}

export function registerServiceWorker(): void {
  const ctx = isRefusedContext();
  if (ctx.refused) {
    // eslint-disable-next-line no-console
    if (ctx.reason !== "ssr") console.info(`[sw] registration refused (${ctx.reason})`);
    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      void unregisterMatching();
    }
    return;
  }

  void (async () => {
    try {
      const { Workbox } = await import("workbox-window");
      const wb = new Workbox(SW_URL, { scope: "/" });
      wb.addEventListener("waiting", () => {
        // Skip waiting on next navigation — autoUpdate strategy.
        void wb.messageSkipWaiting();
      });
      wb.addEventListener("controlling", () => {
        // New SW took over — reload once to pick up new assets.
        window.location.reload();
      });
      await wb.register();
      // eslint-disable-next-line no-console
      console.info("[sw] registered");
    } catch (err) {
      // eslint-disable-next-line no-console
      console.warn("[sw] registration failed", err);
    }
  })();
}
