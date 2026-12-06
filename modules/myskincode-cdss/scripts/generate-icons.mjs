#!/usr/bin/env node
// Generates favicon + PWA icon variants from a single source image.
//
// Configuration (in order of precedence — later overrides earlier):
//   1. Built-in defaults (see DEFAULTS below).
//   2. JSON config file. Default path: scripts/icons.config.json (loaded if exists).
//      Override with --config=path/to/file.json.
//   3. CLI flags (see USAGE).
//
// USAGE:
//   bun run scripts/generate-icons.mjs [source.png] [flags]
//
// Positional:
//   source                        Path to source image. Overrides config.source.
//
// Flags:
//   --config=<path>               Path to JSON config file.
//   --source=<path>               Same as positional source.
//   --out-dir=<path>              Output dir for PNG variants. Default: public/icons
//   --favicon=<path>              Output path for favicon.ico. Default: public/favicon.ico
//   --png=<name:size,...>         PNG variants list, e.g. icon-64.png:64,icon-128.png:128
//   --ico-sizes=<n,n,...>         Sizes packed into favicon.ico, e.g. 16,32,48
//   --no-favicon                  Skip favicon.ico generation/validation.
//   --force                       Ignore cache and regenerate everything.
//   --help                        Print this help and exit.
//
// CACHE:
//   A SHA-256 fingerprint of (source bytes + normalised config) is stored at
//   <outDir>/.icons-cache.json. If the fingerprint matches and every expected
//   output file is present, the script exits early without re-rendering.
//
// JSON config shape (all keys optional):
//   {
//     "source":  "assets-source/icon-source.png",
//     "outDir":  "public/icons",
//     "favicon": "public/favicon.ico",
//     "png":     [ { "name": "icon-192.png", "size": 192 }, ... ],
//     "ico":     [16, 32, 48]
//   }
//
// After generation, every output is re-read and validated for dimensions and format.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { createHash } from "node:crypto";
import sharp from "sharp";
import pngToIco from "png-to-ico";

const ROOT = resolve(import.meta.dirname ?? new URL(".", import.meta.url).pathname, "..");

const DEFAULTS = {
  source: "assets-source/icon-source.png",
  outDir: "public/icons",
  favicon: "public/favicon.ico",
  png: [
    { name: "icon-16.png", size: 16 },
    { name: "icon-32.png", size: 32 },
    { name: "icon-48.png", size: 48 },
    { name: "icon-96.png", size: 96 },
    { name: "apple-touch-icon.png", size: 180 },
    { name: "icon-192.png", size: 192 },
    { name: "icon-256.png", size: 256 },
    { name: "icon-384.png", size: 384 },
    { name: "icon-512.png", size: 512 },
  ],
  ico: [16, 32, 48],
};

const DEFAULT_CONFIG_PATH = "scripts/icons.config.json";

// ---------- arg parsing ----------
function parseArgs(argv) {
  const out = { positional: [], flags: {} };
  for (const arg of argv) {
    if (arg === "--help" || arg === "-h") { out.flags.help = true; continue; }
    if (arg === "--no-favicon") { out.flags.noFavicon = true; continue; }
    const m = arg.match(/^--([^=]+)=(.*)$/);
    if (m) { out.flags[m[1]] = m[2]; continue; }
    if (arg.startsWith("--")) { out.flags[arg.slice(2)] = true; continue; }
    out.positional.push(arg);
  }
  return out;
}

function parsePngList(str) {
  return str.split(",").map((entry) => {
    const [name, size] = entry.split(":");
    if (!name || !size || !/^\d+$/.test(size)) {
      throw new Error(`Invalid --png entry: "${entry}" (expected name.png:size)`);
    }
    return { name: name.trim(), size: Number(size) };
  });
}

function parseIcoList(str) {
  return str.split(",").map((s) => {
    if (!/^\d+$/.test(s.trim())) throw new Error(`Invalid --ico-sizes entry: "${s}"`);
    return Number(s.trim());
  });
}

function validateConfig(cfg) {
  if (typeof cfg.source !== "string" || !cfg.source) throw new Error("config.source must be a non-empty string");
  if (typeof cfg.outDir !== "string" || !cfg.outDir) throw new Error("config.outDir must be a non-empty string");
  if (cfg.favicon !== null && (typeof cfg.favicon !== "string" || !cfg.favicon)) {
    throw new Error("config.favicon must be a non-empty string or null");
  }
  if (!Array.isArray(cfg.png) || cfg.png.length === 0) throw new Error("config.png must be a non-empty array");
  for (const v of cfg.png) {
    if (!v || typeof v.name !== "string" || !v.name.toLowerCase().endsWith(".png")) {
      throw new Error(`config.png entry must have a .png "name": ${JSON.stringify(v)}`);
    }
    if (!Number.isInteger(v.size) || v.size < 1 || v.size > 2048) {
      throw new Error(`config.png entry "size" must be 1..2048: ${JSON.stringify(v)}`);
    }
  }
  if (cfg.favicon) {
    if (!cfg.favicon.toLowerCase().endsWith(".ico")) throw new Error(`config.favicon must end with .ico: ${cfg.favicon}`);
    if (!Array.isArray(cfg.ico) || cfg.ico.length === 0) throw new Error("config.ico must be a non-empty array when favicon is enabled");
    for (const s of cfg.ico) {
      if (!Number.isInteger(s) || s < 1 || s > 256) throw new Error(`config.ico size must be 1..256: ${s}`);
    }
  }
}

function loadConfig(args) {
  const cfg = structuredClone(DEFAULTS);

  // JSON config
  const explicit = args.flags.config;
  const configPath = explicit ? resolve(ROOT, explicit) : resolve(ROOT, DEFAULT_CONFIG_PATH);
  if (existsSync(configPath)) {
    let parsed;
    try { parsed = JSON.parse(readFileSync(configPath, "utf8")); }
    catch (e) { throw new Error(`Failed to parse config ${configPath}: ${e.message}`); }
    if (parsed.source) cfg.source = parsed.source;
    if (parsed.outDir) cfg.outDir = parsed.outDir;
    if ("favicon" in parsed) cfg.favicon = parsed.favicon;
    if (parsed.png) cfg.png = parsed.png;
    if (parsed.ico) cfg.ico = parsed.ico;
    cfg.__configPath = configPath;
  } else if (explicit) {
    throw new Error(`Config file not found: ${configPath}`);
  }

  // CLI overrides
  if (args.positional[0]) cfg.source = args.positional[0];
  if (args.flags.source) cfg.source = args.flags.source;
  if (args.flags["out-dir"]) cfg.outDir = args.flags["out-dir"];
  if (args.flags.favicon) cfg.favicon = args.flags.favicon;
  if (args.flags.noFavicon) cfg.favicon = null;
  if (args.flags.png) cfg.png = parsePngList(args.flags.png);
  if (args.flags["ico-sizes"]) cfg.ico = parseIcoList(args.flags["ico-sizes"]);

  validateConfig(cfg);
  return cfg;
}

// ---------- main ----------
async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.flags.help) {
    const header = readFileSync(new URL(import.meta.url), "utf8")
      .split("\n").filter((l) => l.startsWith("//")).map((l) => l.slice(3)).join("\n");
    console.log(header);
    return;
  }

  const cfg = loadConfig(args);
  const SRC = resolve(ROOT, cfg.source);
  const OUT_DIR = resolve(ROOT, cfg.outDir);
  const FAVICON = cfg.favicon ? resolve(ROOT, cfg.favicon) : null;

  if (!existsSync(SRC)) {
    console.error(`[icons] source not found: ${SRC}`);
    process.exit(1);
  }
  mkdirSync(OUT_DIR, { recursive: true });
  if (FAVICON) mkdirSync(dirname(FAVICON), { recursive: true });

  // ---- cache check ----
  const CACHE_FILE = resolve(OUT_DIR, ".icons-cache.json");
  const force = Boolean(args.flags.force);
  const fingerprint = computeFingerprint(SRC, cfg);
  if (!force && existsSync(CACHE_FILE)) {
    try {
      const prev = JSON.parse(readFileSync(CACHE_FILE, "utf8"));
      if (prev.fingerprint === fingerprint && allOutputsPresent(cfg, OUT_DIR, FAVICON)) {
        console.log(`[icons] cache hit (${fingerprint.slice(0, 12)}…) — skipping generation`);
        console.log("[icons] use --force to regenerate anyway");
        return;
      }
    } catch { /* corrupted cache → regenerate */ }
  }

  const isSvg = /\.svg$/i.test(SRC) || readFileSync(SRC).subarray(0, 512).toString("utf8").includes("<svg");
  const biggest = Math.max(
    ...cfg.png.map((v) => v.size),
    ...(FAVICON ? cfg.ico : [0]),
  );

  // For SVG sources, rasterize once at high density so downstream resizes are sharp.
  // For raster sources, just open normally.
  const baseInput = isSvg
    ? await sharp(SRC, { density: 384 })
        .resize(Math.max(biggest * 2, 1024), Math.max(biggest * 2, 1024), {
          fit: "contain",
          background: { r: 255, g: 255, b: 255, alpha: 1 },
          kernel: "lanczos3",
        })
        .png()
        .toBuffer()
    : SRC;

  const base = sharp(baseInput).removeAlpha().toColorspace("srgb");
  const { width, height, format } = await base.metadata();
  const square = Math.min(width, height);
  const cropped = base.clone().extract({
    left: Math.floor((width - square) / 2),
    top: Math.floor((height - square) / 2),
    width: square,
    height: square,
  });

  console.log(`[icons] source: ${SRC} (${isSvg ? "svg → " : ""}${width}x${height}, ${format})`);
  if (cfg.__configPath) console.log(`[icons] config: ${cfg.__configPath}`);

  for (const { name, size } of cfg.png) {
    const out = resolve(OUT_DIR, name);
    await cropped
      .clone()
      .resize(size, size, { fit: "cover", kernel: "lanczos3" })
      .png({ compressionLevel: 9, palette: size <= 64 })
      .toFile(out);
    console.log(`  → ${name}`);
  }

  if (FAVICON) {
    const icoBuffers = await Promise.all(
      cfg.ico.map((s) => cropped.clone().resize(s, s, { fit: "cover", kernel: "lanczos3" }).png().toBuffer()),
    );
    writeFileSync(FAVICON, await pngToIco(icoBuffers));
    console.log(`  → ${cfg.favicon} (${cfg.ico.join(",")})`);
  } else {
    console.log("  → favicon.ico (skipped via --no-favicon)");
  }

  await validate(cfg, OUT_DIR, FAVICON);

  // ---- cache write ----
  writeFileSync(CACHE_FILE, JSON.stringify({
    version: 1,
    fingerprint,
    generatedAt: new Date().toISOString(),
    source: cfg.source,
    outputs: cfg.png.map((v) => v.name).concat(FAVICON ? [cfg.favicon] : []),
  }, null, 2));
  console.log(`[icons] cache saved (${fingerprint.slice(0, 12)}…)`);
}

// ---------- cache helpers ----------
function computeFingerprint(srcPath, cfg) {
  const h = createHash("sha256");
  h.update(readFileSync(srcPath));
  // Normalised config — keys sorted, ignore __configPath which is run-local.
  const norm = {
    source: cfg.source,
    outDir: cfg.outDir,
    favicon: cfg.favicon,
    png: [...cfg.png].sort((a, b) => a.name.localeCompare(b.name)),
    ico: cfg.favicon ? [...cfg.ico].sort((a, b) => a - b) : null,
  };
  h.update("\0");
  h.update(JSON.stringify(norm));
  return h.digest("hex");
}

function allOutputsPresent(cfg, OUT_DIR, FAVICON) {
  for (const { name } of cfg.png) {
    if (!existsSync(resolve(OUT_DIR, name))) return false;
  }
  if (FAVICON && !existsSync(FAVICON)) return false;
  return true;
}

// ---------- validation ----------
const PNG_SIG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const ICO_SIG = Buffer.from([0x00, 0x00, 0x01, 0x00]);

async function validate(cfg, OUT_DIR, FAVICON) {
  console.log("[icons] validating outputs…");
  const errors = [];

  for (const { name, size } of cfg.png) {
    const file = resolve(OUT_DIR, name);
    if (!existsSync(file)) { errors.push(`${name}: missing`); continue; }
    const buf = readFileSync(file);
    if (buf.length === 0) { errors.push(`${name}: empty file`); continue; }
    if (!buf.subarray(0, 8).equals(PNG_SIG)) {
      errors.push(`${name}: not a PNG (bad magic bytes)`);
      continue;
    }
    const meta = await sharp(file).metadata();
    if (meta.format !== "png") errors.push(`${name}: format=${meta.format}, expected png`);
    if (meta.width !== size || meta.height !== size) {
      errors.push(`${name}: ${meta.width}x${meta.height}, expected ${size}x${size}`);
    }
    console.log(`  ✓ ${name} (${meta.width}x${meta.height}, ${buf.length}B)`);
  }

  if (FAVICON) {
    if (!existsSync(FAVICON)) {
      errors.push(`${cfg.favicon}: missing`);
    } else {
      const buf = readFileSync(FAVICON);
      if (!buf.subarray(0, 4).equals(ICO_SIG)) {
        errors.push(`${cfg.favicon}: not an ICO (bad magic bytes)`);
      } else {
        const count = buf.readUInt16LE(4);
        if (count !== cfg.ico.length) {
          errors.push(`${cfg.favicon}: contains ${count} images, expected ${cfg.ico.length}`);
        }
        const present = new Set();
        for (let i = 0; i < count; i++) {
          const off = 6 + i * 16;
          const w = buf[off] === 0 ? 256 : buf[off];
          const h = buf[off + 1] === 0 ? 256 : buf[off + 1];
          if (w !== h) errors.push(`${cfg.favicon}: non-square entry ${w}x${h}`);
          present.add(w);
        }
        for (const s of cfg.ico) {
          if (!present.has(s)) errors.push(`${cfg.favicon}: missing ${s}x${s} entry`);
        }
        console.log(`  ✓ ${cfg.favicon} (sizes: ${[...present].sort((a, b) => a - b).join(",")}, ${buf.length}B)`);
      }
    }
  }

  if (errors.length) {
    console.error(`[icons] validation FAILED (${errors.length} issue${errors.length > 1 ? "s" : ""}):`);
    for (const e of errors) console.error("  ✗ " + e);
    process.exit(1);
  }
  console.log("[icons] validation OK");
}

main().catch((err) => {
  console.error("[icons] failed:", err.message ?? err);
  process.exit(1);
});
