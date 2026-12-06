// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only using cloudflare as a default target),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { rm, writeFile } from "node:fs/promises";
import {
  existsSync,
  rmSync,
  unlinkSync,
  readFileSync,
  writeFileSync,
  mkdirSync,
  statSync,
  renameSync,
  readdirSync,
  appendFileSync,
} from "node:fs";
import { resolve } from "node:path";
import type { Plugin, ViteDevServer } from "vite";

/**
 * Auto-clear Vite's pre-bundled deps cache (`node_modules/.vite`) on
 * "outdated optimize dep" 504 errors.
 *
 * Configurable via env vars:
 *   - VITE_AUTO_CLEAR_CACHE: "true" (default) | "false" — enable/disable feature
 *   - VITE_AUTO_CLEAR_MAX_ATTEMPTS: integer (default 3) — max recovery attempts
 *     per dev-server process before giving up (prevents infinite restart loops).
 *
 * The marker file stores a JSON `{ ts, attempts }` so attempt counts survive
 * restarts and can be enforced on startup as well.
 */
const MARKER_REL = "node_modules/.vite-needs-clean";
const TAG = "[auto-clear-vite-cache]";
const LOG_DIR_REL = "node_modules/.cache/auto-clear-vite-cache";
const LOG_FILE = "auto-clear-vite-cache.log";

/**
 * File-logging knobs (env vars):
 *   - VITE_AUTO_CLEAR_LOG_FILE: "true" (default) | "false" — write logs to file
 *   - VITE_AUTO_CLEAR_LOG_MAX_BYTES: integer (default 262144 = 256 KiB) — rotate when current log exceeds this
 *   - VITE_AUTO_CLEAR_LOG_MAX_FILES: integer (default 5) — keep this many rotated files (.1 .. .N)
 */
function getLogConfig() {
  return {
    fileEnabled: parseBool(process.env.VITE_AUTO_CLEAR_LOG_FILE, true),
    maxBytes: parseInt0(process.env.VITE_AUTO_CLEAR_LOG_MAX_BYTES, 256 * 1024),
    maxFiles: Math.max(1, parseInt0(process.env.VITE_AUTO_CLEAR_LOG_MAX_FILES, 5)),
  };
}

function logPaths() {
  const dir = resolve(process.cwd(), LOG_DIR_REL);
  return { dir, file: resolve(dir, LOG_FILE) };
}

function rotateIfNeeded(file: string, maxBytes: number, maxFiles: number) {
  try {
    const st = statSync(file);
    if (st.size < maxBytes) return;
  } catch {
    return; // file doesn't exist yet
  }
  try {
    // Drop oldest
    const oldest = `${file}.${maxFiles}`;
    if (existsSync(oldest)) unlinkSync(oldest);
    // Shift .N-1 -> .N down to .1
    for (let i = maxFiles - 1; i >= 1; i--) {
      const from = `${file}.${i}`;
      const to = `${file}.${i + 1}`;
      if (existsSync(from)) renameSync(from, to);
    }
    renameSync(file, `${file}.1`);
  } catch {
    /* noop */
  }
}

function writeLogLine(level: string, msg: string) {
  const cfg = getLogConfig();
  if (!cfg.fileEnabled) return;
  try {
    const { dir, file } = logPaths();
    mkdirSync(dir, { recursive: true });
    rotateIfNeeded(file, cfg.maxBytes, cfg.maxFiles);
    const line = `${new Date().toISOString()} [${level}] ${msg}\n`;
    appendFileSync(file, line, "utf8");
  } catch {
    /* never let logging break the dev server */
  }
}

function listLogFiles(): string[] {
  try {
    const { dir } = logPaths();
    if (!existsSync(dir)) return [];
    return readdirSync(dir)
      .filter((f) => f === LOG_FILE || f.startsWith(`${LOG_FILE}.`))
      .map((f) => resolve(dir, f));
  } catch {
    return [];
  }
}

function parseBool(v: string | undefined, fallback: boolean): boolean {
  if (v == null) return fallback;
  return !["0", "false", "off", "no"].includes(v.toLowerCase());
}

function parseInt0(v: string | undefined, fallback: number): number {
  const n = Number.parseInt(v ?? "", 10);
  return Number.isFinite(n) && n >= 0 ? n : fallback;
}

type Marker = { ts: string; attempts: number };

function readMarker(path: string): Marker | null {
  try {
    const raw = readFileSync(path, "utf8");
    const parsed = JSON.parse(raw) as Partial<Marker>;
    return { ts: parsed.ts ?? "", attempts: Number(parsed.attempts ?? 0) };
  } catch {
    return existsSync(path) ? { ts: "", attempts: 0 } : null;
  }
}

/** Pretty one-line JSON for log payloads. */
function fmt(obj: Record<string, unknown>): string {
  return JSON.stringify(obj);
}

function autoClearViteCacheOn504(): Plugin {
  const enabled = parseBool(process.env.VITE_AUTO_CLEAR_CACHE, true);
  const maxAttempts = parseInt0(process.env.VITE_AUTO_CLEAR_MAX_ATTEMPTS, 3);

  let server: ViteDevServer | undefined;
  let recovering = false;
  let attempts = 0;

  const log = (level: "info" | "warn" | "error", msg: string) => {
    const line = `${TAG} ${msg}`;
    if (server) {
      server.config.logger[level](line);
    } else {
      // eslint-disable-next-line no-console
      console[level === "info" ? "log" : level](line);
    }
    writeLogLine(level, msg);
  };

  const recover = async (reason: string, url: string, statusCode: number) => {
    if (!server) return;
    const root = server.config.root;
    const cacheDir = resolve(root, "node_modules/.vite");
    const marker = resolve(root, MARKER_REL);

    if (recovering) {
      log(
        "info",
        `skip (already recovering) ${fmt({ reason, url, attempts, maxAttempts })}`,
      );
      return;
    }
    if (attempts >= maxAttempts) {
      log(
        "warn",
        `reached max attempts, skipping ${fmt({
          reason,
          url,
          statusCode,
          attempts,
          maxAttempts,
          cacheDir,
        })}`,
      );
      return;
    }
    recovering = true;
    attempts += 1;
    log(
      "warn",
      `recovery triggered ${fmt({
        reason,
        url,
        statusCode,
        attempt: attempts,
        maxAttempts,
        cacheDir,
        marker,
      })}`,
    );
    try {
      const payload: Marker = { ts: new Date().toISOString(), attempts };
      await writeFile(marker, JSON.stringify(payload), "utf8");
      log("info", `marker written ${fmt({ marker, payload })}`);
      await rm(cacheDir, { recursive: true, force: true });
      log("info", `cache wiped ${fmt({ cacheDir })}`);
      log("warn", `restarting dev server (forceOptimize=true)`);
      await server.restart(true);
    } catch (err) {
      log("error", `recovery failed ${fmt({ reason, error: String(err) })}`);
    } finally {
      recovering = false;
    }
  };

  return {
    name: "auto-clear-vite-cache-on-504",
    apply: "serve",
    config(_cfg, env) {
      if (env.command !== "serve") return;
      if (!enabled) {
        const msg = `disabled via VITE_AUTO_CLEAR_CACHE ${fmt({ maxAttempts })}`;
        // eslint-disable-next-line no-console
        console.warn(`${TAG} ${msg}`);
        writeLogLine("warn", msg);
        return;
      }
      const logCfg = getLogConfig();
      const { file: logFile } = logPaths();
      const enabledMsg = `enabled ${fmt({
        maxAttempts,
        markerRel: MARKER_REL,
        logFile: logCfg.fileEnabled ? logFile : null,
        logMaxBytes: logCfg.maxBytes,
        logMaxFiles: logCfg.maxFiles,
        existingLogFiles: listLogFiles().length,
      })}`;
      // eslint-disable-next-line no-console
      console.log(`${TAG} ${enabledMsg}`);
      writeLogLine("info", enabledMsg);
      const marker = resolve(process.cwd(), MARKER_REL);
      const cacheDir = resolve(process.cwd(), "node_modules/.vite");
      const data = readMarker(marker);
      if (!data) return;
      if (data.attempts >= maxAttempts) {
        const msg = `previous run hit max attempts, clearing marker without wiping cache ${fmt({
          marker,
          cacheDir,
          previousAttempts: data.attempts,
          maxAttempts,
        })}`;
        // eslint-disable-next-line no-console
        console.warn(`${TAG} ${msg}`);
        writeLogLine("warn", msg);
        try {
          unlinkSync(marker);
        } catch {
          /* noop */
        }
        return;
      }
      try {
        rmSync(cacheDir, { recursive: true, force: true });
        attempts = data.attempts;
        const next: Marker = { ts: new Date().toISOString(), attempts };
        writeFileSync(marker, JSON.stringify(next), "utf8");
        const msg = `startup cleanup — previous run flagged stale deps, cache wiped ${fmt({
          cacheDir,
          previousAttempts: data.attempts,
          attemptsSoFar: attempts,
          maxAttempts,
          previousTs: data.ts,
        })}`;
        // eslint-disable-next-line no-console
        console.warn(`${TAG} ${msg}`);
        writeLogLine("warn", msg);
        try {
          unlinkSync(marker);
        } catch {
          /* noop */
        }
      } catch (err) {
        const msg = `startup cleanup failed ${fmt({ cacheDir, error: String(err) })}`;
        // eslint-disable-next-line no-console
        console.warn(`${TAG} ${msg}`);
        writeLogLine("warn", msg);
      }
    },
    configureServer(s) {
      if (!enabled) return;
      server = s;
      log(
        "info",
        `middleware attached ${fmt({
          maxAttempts,
          watching: "/node_modules/.vite/deps/*",
        })}`,
      );
      s.middlewares.use((req, res, next) => {
        const url = req.url ?? "";
        if (!url.startsWith("/node_modules/.vite/deps/")) return next();
        const origEnd = res.end.bind(res) as (...args: unknown[]) => typeof res;
        (res as unknown as { end: (...args: unknown[]) => typeof res }).end = (
          ...args: unknown[]
        ) => {
          if (res.statusCode === 504) {
            void recover("outdated optimize dep (504)", url, 504);
          }
          return origEnd(...args);
        };
        next();
      });
    },
  };
}

/**
 * Force a full browser reload whenever any `**\/*.functions.ts(x)` file changes.
 *
 * Why: TanStack Start's server-fn transformer assigns each `createServerFn`
 * an opaque base64 ID derived from `{ file, export }`. After an HMR update
 * to a server-fn module, the client may still hold the previously-bundled
 * ID and request `/_serverFn/<stale-id>`, which the server no longer
 * recognizes → 500 "ReferenceError" / blank screen. A full reload guarantees
 * the client picks up the freshly-registered IDs without restarting Vite.
 */
function reloadOnServerFnChange(): Plugin | null {
  // Mode gate: controls in which environments the plugin is active.
  //   VITE_SERVERFN_RELOAD_MODE = "dev" (default) | "always" | "off"
  //     - "dev"    → only during `vite` dev server (production builds skipped)
  //     - "always" → active whenever Vite runs (rarely useful; for debugging)
  //     - "off"    → fully disabled
  // Back-compat: legacy VITE_SERVERFN_RELOAD ("0"/"false"/...) still forces off.
  const legacyEnabled = parseBool(process.env.VITE_SERVERFN_RELOAD, true);
  const mode = (process.env.VITE_SERVERFN_RELOAD_MODE ?? "dev").toLowerCase();
  if (!legacyEnabled || mode === "off") {
    // eslint-disable-next-line no-console
    console.warn(`[reload-on-serverfn-change] disabled (mode=${mode}, legacy=${legacyEnabled})`);
    return null;
  }
  // In "dev" mode, NODE_ENV=production (e.g. `vite build`) also skips the plugin
  // as a belt-and-suspenders guard on top of `apply: "serve"`.
  if (mode === "dev" && process.env.NODE_ENV === "production") {
    // eslint-disable-next-line no-console
    console.warn(`[reload-on-serverfn-change] disabled in production (mode=dev)`);
    return null;
  }
  const isServerFn = (p: string) => /\.functions\.tsx?$/.test(p);
  const DEBOUNCE_MS = parseInt0(process.env.VITE_SERVERFN_RELOAD_DEBOUNCE_MS, 150);
  return {
    name: "reload-on-serverfn-change",
    // "dev" → serve only; "always" → both serve and build (no-op in build anyway).
    apply: mode === "always" ? undefined : "serve",

    configureServer(server) {
      let timer: NodeJS.Timeout | null = null;
      const pending = new Set<string>();
      const flush = () => {
        timer = null;
        const files = Array.from(pending);
        pending.clear();
        server.config.logger.info(
          `[reload-on-serverfn-change] full-reload (${files.length} file${files.length === 1 ? "" : "s"}): ${files.join(", ")}`,
        );
        server.ws.send({ type: "full-reload", path: "*" });
      };
      const trigger = (file: string) => {
        if (!isServerFn(file)) return;
        pending.add(file);
        if (timer) clearTimeout(timer);
        timer = setTimeout(flush, DEBOUNCE_MS);
      };
      server.watcher.on("change", trigger);
      server.watcher.on("add", trigger);
      server.watcher.on("unlink", trigger);
    },
  };
}



import { VitePWA } from "vite-plugin-pwa";
import { imagetools } from "vite-imagetools";
import { execSync } from "node:child_process";

function readBuildVersion(): string {
  if (process.env.BUILD_VERSION) return process.env.BUILD_VERSION;
  try {
    return execSync("git rev-parse --short HEAD", { stdio: ["ignore", "pipe", "ignore"] })
      .toString()
      .trim();
  } catch {
    return "dev";
  }
}
const BUILD_VERSION = readBuildVersion();
const BUILD_TIME = new Date().toISOString();


export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  vite: {
    server: {
      allowedHosts: true,
    },
    define: {
      __BUILD_VERSION__: JSON.stringify(BUILD_VERSION),
      __BUILD_TIME__: JSON.stringify(BUILD_TIME),
    },
    plugins: [
      autoClearViteCacheOn504(),
      reloadOnServerFnChange(),
      imagetools({
        defaultDirectives: (url) => {
          if (url.searchParams.has("hero")) {
            return new URLSearchParams({
              format: "avif;webp;jpg",
              w: "640;1024;1600",
              as: "picture",
            });
          }
          return new URLSearchParams();
        },
      }),

      VitePWA({
        strategies: "generateSW",
        registerType: "autoUpdate",
        injectRegister: null, // our guarded wrapper (src/lib/register-sw.ts) is the only registrar
        filename: "sw.js",
        manifest: false, // public/manifest.webmanifest is the source of truth
        devOptions: { enabled: false },
        workbox: {
          globPatterns: ["**/*.{js,css,html,ico,png,svg,webp,woff2}"],
          navigateFallback: "/",
          navigateFallbackDenylist: [
            /^\/api\//,
            /^\/~oauth/,
            /^\/sitemap\.xml$/,
            /^\/robots\.txt$/,
          ],
          cleanupOutdatedCaches: true,
          clientsClaim: true,
          skipWaiting: false, // controlled by our wrapper
          runtimeCaching: [
            {
              // HTML navigations — always try network first so deploys propagate.
              urlPattern: ({ request }) => request.mode === "navigate",
              handler: "NetworkFirst",
              options: {
                cacheName: "msc-html",
                networkTimeoutSeconds: 3,
                expiration: { maxEntries: 32, maxAgeSeconds: 60 * 60 * 24 },
              },
            },
            {
              // Static assets — hashed, safe to cache long-term.
              urlPattern: ({ url, sameOrigin }) =>
                sameOrigin && /\.(?:js|css|woff2?|png|jpe?g|webp|svg|ico)$/.test(url.pathname),
              handler: "CacheFirst",
              options: {
                cacheName: "msc-assets",
                expiration: { maxEntries: 200, maxAgeSeconds: 60 * 60 * 24 * 30 },
                cacheableResponse: { statuses: [0, 200] },
              },
            },
            {
              // Google Fonts CSS — short-lived.
              urlPattern: /^https:\/\/fonts\.googleapis\.com\//,
              handler: "StaleWhileRevalidate",
              options: { cacheName: "google-fonts-css" },
            },
            {
              // Google Fonts files — immutable.
              urlPattern: /^https:\/\/fonts\.gstatic\.com\//,
              handler: "CacheFirst",
              options: {
                cacheName: "google-fonts-files",
                expiration: { maxEntries: 32, maxAgeSeconds: 60 * 60 * 24 * 365 },
                cacheableResponse: { statuses: [0, 200] },
              },
            },
          ],
        },
      }),
    ],
  },
});

