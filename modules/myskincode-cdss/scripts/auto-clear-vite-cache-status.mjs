#!/usr/bin/env node
/**
 * Prints current state of Vite deps cache, recovery marker and log file
 * used by the `autoClearViteCacheOn504` plugin in `vite.config.ts`.
 *
 * Usage: `npm run cache:status` (or `node scripts/auto-clear-vite-cache-status.mjs`)
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const CACHE_DIR = resolve(root, "node_modules/.vite");
const MARKER = resolve(root, "node_modules/.vite-needs-clean");
const LOG_DIR = resolve(root, "node_modules/.cache/auto-clear-vite-cache");
const LOG_FILE = resolve(LOG_DIR, "auto-clear-vite-cache.log");

function parseBool(v, fallback) {
  if (v == null) return fallback;
  return !["0", "false", "off", "no"].includes(String(v).toLowerCase());
}
function parseInt0(v, fallback) {
  const n = Number.parseInt(v ?? "", 10);
  return Number.isFinite(n) && n >= 0 ? n : fallback;
}
function fmtBytes(n) {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KiB`;
  return `${(n / 1024 / 1024).toFixed(2)} MiB`;
}
function dirSize(dir) {
  let total = 0;
  let files = 0;
  const walk = (p) => {
    let entries;
    try {
      entries = readdirSync(p, { withFileTypes: true });
    } catch {
      return;
    }
    for (const e of entries) {
      const full = resolve(p, e.name);
      if (e.isDirectory()) walk(full);
      else {
        try {
          total += statSync(full).size;
          files += 1;
        } catch {
          /* noop */
        }
      }
    }
  };
  walk(dir);
  return { total, files };
}

const env = {
  VITE_AUTO_CLEAR_CACHE: parseBool(process.env.VITE_AUTO_CLEAR_CACHE, true),
  VITE_AUTO_CLEAR_MAX_ATTEMPTS: parseInt0(process.env.VITE_AUTO_CLEAR_MAX_ATTEMPTS, 3),
  VITE_AUTO_CLEAR_LOG_FILE: parseBool(process.env.VITE_AUTO_CLEAR_LOG_FILE, true),
  VITE_AUTO_CLEAR_LOG_MAX_BYTES: parseInt0(process.env.VITE_AUTO_CLEAR_LOG_MAX_BYTES, 256 * 1024),
  VITE_AUTO_CLEAR_LOG_MAX_FILES: parseInt0(process.env.VITE_AUTO_CLEAR_LOG_MAX_FILES, 5),
};

console.log("auto-clear-vite-cache — status\n");

console.log("Configuration (resolved from env, with defaults):");
for (const [k, v] of Object.entries(env)) console.log(`  ${k} = ${v}`);
console.log();

console.log("Vite deps cache:");
console.log(`  path: ${CACHE_DIR}`);
if (existsSync(CACHE_DIR)) {
  const { total, files } = dirSize(CACHE_DIR);
  const st = statSync(CACHE_DIR);
  console.log(`  exists: yes  files: ${files}  size: ${fmtBytes(total)}  mtime: ${st.mtime.toISOString()}`);
} else {
  console.log("  exists: no");
}
console.log();

console.log("Recovery marker:");
console.log(`  path: ${MARKER}`);
if (existsSync(MARKER)) {
  const st = statSync(MARKER);
  let payload = null;
  try {
    payload = JSON.parse(readFileSync(MARKER, "utf8"));
  } catch {
    /* corrupted */
  }
  console.log(`  exists: yes  size: ${fmtBytes(st.size)}  mtime: ${st.mtime.toISOString()}`);
  console.log(`  payload: ${payload ? JSON.stringify(payload) : "<unparseable>"}`);
} else {
  console.log("  exists: no");
}
console.log();

console.log("Log file:");
console.log(`  path: ${LOG_FILE}`);
console.log(`  dir:  ${LOG_DIR}`);
if (existsSync(LOG_FILE)) {
  const st = statSync(LOG_FILE);
  console.log(`  exists: yes  size: ${fmtBytes(st.size)}  mtime: ${st.mtime.toISOString()}`);
} else {
  console.log("  exists: no");
}
if (existsSync(LOG_DIR)) {
  const rotated = readdirSync(LOG_DIR)
    .filter((f) => f.startsWith("auto-clear-vite-cache.log."))
    .sort();
  if (rotated.length) {
    console.log(`  rotated files (${rotated.length}):`);
    for (const f of rotated) {
      const st = statSync(resolve(LOG_DIR, f));
      console.log(`    - ${f}  ${fmtBytes(st.size)}  ${st.mtime.toISOString()}`);
    }
  } else {
    console.log("  rotated files: none");
  }
}
