#!/usr/bin/env node
/**
 * Manually wipe Vite's pre-bundled deps cache (`node_modules/.vite`) and
 * remove the recovery marker used by the `autoClearViteCacheOn504` plugin.
 *
 * Behavior:
 *   - When VITE_AUTO_CLEAR_CACHE is enabled (default), runs unattended.
 *   - When disabled ("emergency mode"), requires explicit confirmation:
 *       * `--force` / `-y` flag, or
 *       * env `VITE_AUTO_CLEAR_CONFIRM=yes`, or
 *       * typing `yes` at the interactive prompt (TTY only).
 *
 * Exit codes:
 *    0  success, nothing-to-do, dry-run, or --help
 *    1  I/O failure while removing cache or marker
 *    2  bad usage (unknown flag)
 *    3  refused: emergency mode without confirmation (non-TTY)
 *    4  aborted by user at interactive prompt
 *
 * Usage: `npm run cache:clean -- [--dry-run] [--force] [--help]`
 */
import { existsSync, rmSync, statSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { createInterface } from "node:readline";

const EXIT = {
  OK: 0,
  IO_ERROR: 1,
  BAD_USAGE: 2,
  REFUSED: 3,
  ABORTED: 4,
};

const root = process.cwd();
const CACHE_DIR = resolve(root, "node_modules/.vite");
const MARKER = resolve(root, "node_modules/.vite-needs-clean");

const argv = process.argv.slice(2);
const KNOWN_FLAGS = new Set(["--force", "-y", "--dry-run", "-n", "--help", "-h"]);
const unknown = argv.filter((a) => !KNOWN_FLAGS.has(a));
if (unknown.length) {
  console.error(`❌ Unknown argument(s): ${unknown.join(", ")}`);
  console.error("   Usage: cache:clean [--dry-run|-n] [--force|-y] [--help|-h]");
  process.exit(EXIT.BAD_USAGE);
}
if (argv.includes("--help") || argv.includes("-h")) {
  console.log("Usage: cache:clean [--dry-run|-n] [--force|-y] [--help|-h]");
  console.log("Exit codes: 0 ok, 1 I/O error, 2 bad usage, 3 refused, 4 aborted");
  process.exit(EXIT.OK);
}
const force = argv.includes("--force") || argv.includes("-y");
const dryRun = argv.includes("--dry-run") || argv.includes("-n");


function parseBool(v, fallback) {
  if (v == null) return fallback;
  return !["0", "false", "off", "no"].includes(String(v).toLowerCase());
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
function prompt(question) {
  return new Promise((res) => {
    const rl = createInterface({ input: process.stdin, output: process.stdout });
    rl.question(question, (a) => {
      rl.close();
      res(a.trim().toLowerCase());
    });
  });
}

const enabled = parseBool(process.env.VITE_AUTO_CLEAR_CACHE, true);
const confirmEnv = parseBool(process.env.VITE_AUTO_CLEAR_CONFIRM, false);

console.log(`auto-clear-vite-cache — manual clean${dryRun ? " (DRY RUN)" : ""}\n`);
console.log(`  VITE_AUTO_CLEAR_CACHE = ${enabled}  (${enabled ? "enabled" : "DISABLED — emergency mode"})`);
console.log(`  cache:  ${CACHE_DIR}${existsSync(CACHE_DIR) ? "" : "  (absent)"}`);
console.log(`  marker: ${MARKER}${existsSync(MARKER) ? "" : "  (absent)"}`);
if (existsSync(CACHE_DIR)) {
  const { total, files } = dirSize(CACHE_DIR);
  console.log(`  current cache: ${files} files, ${fmtBytes(total)}`);
}
console.log();

if (!existsSync(CACHE_DIR) && !existsSync(MARKER)) {
  console.log("Nothing to clean. ✅");
  process.exit(EXIT.OK);
}

if (dryRun) {
  console.log("Would remove (no changes will be made):");
  if (existsSync(CACHE_DIR)) {
    const { total, files } = dirSize(CACHE_DIR);
    console.log(`  • ${CACHE_DIR}  (${files} files, ${fmtBytes(total)})`);
  }
  if (existsSync(MARKER)) {
    console.log(`  • ${MARKER}`);
  }
  console.log("\nDry run complete — re-run without --dry-run to apply.");
  process.exit(EXIT.OK);
}

async function main() {
  if (!enabled) {
    if (!force && !confirmEnv) {
      if (!process.stdin.isTTY) {
        console.error(
          "❌ Refusing to clean: VITE_AUTO_CLEAR_CACHE is disabled and no confirmation given.\n" +
            "   Pass --force, set VITE_AUTO_CLEAR_CONFIRM=yes, --dry-run to preview, or run interactively.",
        );
        process.exit(EXIT.REFUSED);
      }
      const answer = await prompt("Type 'yes' to wipe the cache and remove the marker: ");
      if (answer !== "yes") {
        console.error("❌ Aborted.");
        process.exit(EXIT.ABORTED);
      }
    } else {
      console.log(
        force
          ? "⚠️  Emergency mode + --force: proceeding without prompt."
          : "⚠️  Emergency mode + VITE_AUTO_CLEAR_CONFIRM=yes: proceeding.",
      );
    }
  }

  let cleared = false;
  if (existsSync(CACHE_DIR)) {
    try {
      rmSync(CACHE_DIR, { recursive: true, force: true });
      console.log(`✅ Wiped ${CACHE_DIR}`);
      cleared = true;
    } catch (err) {
      console.error(`❌ Failed to wipe cache: ${String(err)}`);
      process.exit(EXIT.IO_ERROR);
    }
  }
  if (existsSync(MARKER)) {
    try {
      rmSync(MARKER, { force: true });
      console.log(`✅ Removed ${MARKER}`);
      cleared = true;
    } catch (err) {
      console.error(`❌ Failed to remove marker: ${String(err)}`);
      process.exit(EXIT.IO_ERROR);
    }
  }
  console.log(cleared ? "\nDone." : "\nNothing to do.");
  process.exit(EXIT.OK);
}

main().catch((err) => {
  console.error(`❌ Unexpected error: ${String(err)}`);
  process.exit(EXIT.IO_ERROR);
});


