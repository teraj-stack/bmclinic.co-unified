// Automatic AVIF+WebP variant generator for device-route CDN images.
// - Scans src/assets/{cl300,hifu,led,pico,plasma,platforma,secret,tulowy} for *.asset.json
// - Skips pointers that already have a sibling .avif.asset.json or .webp.asset.json
// - Downloads original from CDN, converts with sharp, uploads via lovable-assets CLI
// - Writes sibling pointer files: <name>.<ext>.avif.asset.json and .webp.asset.json
//
// Usage: node scripts/gen-avif-all-devices.mjs [--dir src/assets/foo] [--dry]

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync, statSync } from "node:fs";
import { join, basename, dirname } from "node:path";
import { execFileSync } from "node:child_process";
import sharp from "sharp";

const BASE = process.env.CDN_BASE || "https://bujok-device-buddy.lovable.app";
const DEVICE_DIRS = [
  "src/assets", // root-level (e.g. pico-info-*.png.asset.json) — non-recursive scan below
  "src/assets/cl300",
  "src/assets/hifu",
  "src/assets/led",
  "src/assets/pico",
  "src/assets/plasma",
  "src/assets/platforma",
  "src/assets/secret",
  "src/assets/tulowy",
];

// Root-only dirs: scan files directly in the dir (no recursion) to avoid
// re-scanning every nested subdirectory we already enumerate explicitly.
const ROOT_ONLY = new Set(["src/assets"]);
// Optional basename filter per dir (only consider matching files).
const ROOT_FILTER = {
  "src/assets": /^pico-(info-|honeycomb-).+\.(png|jpe?g|webp)\.asset\.json$/i,
};

const args = process.argv.slice(2);
const dryRun = args.includes("--dry");
const dirArg = args.indexOf("--dir");
const dirs = dirArg !== -1 ? [args[dirArg + 1]] : DEVICE_DIRS;

const TMP = "/tmp/avif-auto";
mkdirSync(TMP, { recursive: true });

function listPointers(dir, { recurse = true, filter = null } = {}) {
  if (!existsSync(dir)) return [];
  const out = [];
  for (const f of readdirSync(dir)) {
    const full = join(dir, f);
    if (statSync(full).isDirectory()) {
      if (recurse) out.push(...listPointers(full));
      continue;
    }
    if (!f.endsWith(".asset.json")) continue;
    if (filter && !filter.test(f)) continue;
    const base = f.slice(0, -".asset.json".length);
    if (!/\.(png|jpe?g|webp)$/i.test(base)) continue;
    if (/\.(png|jpe?g|webp)\.(avif|webp)$/i.test(base)) continue;
    out.push(full);
  }
  return out;
}

async function processOne(ptrPath) {
  const dir = dirname(ptrPath);
  const ptrName = basename(ptrPath, ".asset.json"); // e.g. hero.png
  const avifSibling = join(dir, `${ptrName}.avif.asset.json`);
  const webpSibling = join(dir, `${ptrName}.webp.asset.json`);
  if (existsSync(avifSibling) && existsSync(webpSibling)) {
    return { ptrPath, status: "skip-exists" };
  }

  const ptr = JSON.parse(readFileSync(ptrPath, "utf8"));
  const url = BASE + ptr.url;
  const stem = ptrName.replace(/\.(png|jpe?g|webp)$/i, "");

  const res = await fetch(url, { redirect: "follow" });
  if (!res.ok) return { ptrPath, status: `download-fail-${res.status}` };
  const buf = Buffer.from(await res.arrayBuffer());

  const avifPath = `${TMP}/${stem}.avif`;
  const webpPath = `${TMP}/${stem}.webp`;

  const results = {};
  if (!existsSync(avifSibling)) {
    await sharp(buf).avif({ quality: 55, effort: 4 }).toFile(avifPath);
    if (dryRun) {
      results.avif = `dry:${avifPath}`;
    } else {
      const json = execFileSync("lovable-assets",
        ["create", "--file", avifPath, "--filename", `${stem}.avif`],
        { encoding: "utf8" });
      writeFileSync(avifSibling, json);
      results.avif = "uploaded";
    }
  } else results.avif = "exists";

  if (!existsSync(webpSibling)) {
    await sharp(buf).webp({ quality: 80 }).toFile(webpPath);
    if (dryRun) {
      results.webp = `dry:${webpPath}`;
    } else {
      const json = execFileSync("lovable-assets",
        ["create", "--file", webpPath, "--filename", `${stem}.webp`],
        { encoding: "utf8" });
      writeFileSync(webpSibling, json);
      results.webp = "uploaded";
    }
  } else results.webp = "exists";

  return { ptrPath, status: "ok", ...results, bytes: buf.length };
}

const allPointers = dirs.flatMap((d) =>
  listPointers(d, { recurse: !ROOT_ONLY.has(d), filter: ROOT_FILTER[d] || null })
);
console.log(`Found ${allPointers.length} pointers across ${dirs.length} dirs (dry=${dryRun})`);

let ok = 0, skip = 0, fail = 0;
for (const p of allPointers) {
  try {
    const r = await processOne(p);
    console.log(JSON.stringify(r));
    if (r.status === "ok") ok++;
    else if (r.status === "skip-exists") skip++;
    else fail++;
  } catch (e) {
    console.error(`ERR ${p}: ${e.message}`);
    fail++;
  }
}
console.log(`\nDONE  ok=${ok} skip=${skip} fail=${fail}`);
