#!/usr/bin/env node
// Scan the repo for:
//   1) Local *.webp files under src/assets/ (raw binaries still shipped in the bundle)
//   2) <img> tags in src/ whose `src` points to a local URL (import, alias path,
//      relative path, or root-relative /…), i.e. not a CDN pointer (.asset.json .url).
//
// Usage:
//   node scripts/scan-local-images.mjs              # pretty console output
//   node scripts/scan-local-images.mjs --json       # JSON to stdout
//   node scripts/scan-local-images.mjs --out=report.json       # write JSON file
//   node scripts/scan-local-images.mjs --out=report.csv        # write CSV file
//   node scripts/scan-local-images.mjs --out-json=a.json --out-csv=b.csv
//                                                   # write both, still print console
//   Flags: --quiet  suppress console summary when writing files.

import { readFileSync, statSync, writeFileSync, mkdirSync } from "node:fs";
import { execSync } from "node:child_process";
import { relative, dirname, extname, resolve } from "node:path";

const argv = process.argv.slice(2);
const asJson = argv.includes("--json");
const quiet = argv.includes("--quiet");
function flagValue(name) {
  const eq = argv.find((a) => a.startsWith(`--${name}=`));
  if (eq) return eq.slice(name.length + 3);
  const i = argv.indexOf(`--${name}`);
  if (i !== -1 && argv[i + 1] && !argv[i + 1].startsWith("--")) return argv[i + 1];
  return null;
}
const outPath = flagValue("out");
const outJsonPath = flagValue("out-json") || (outPath && extname(outPath).toLowerCase() === ".json" ? outPath : null);
const outCsvPath = flagValue("out-csv") || (outPath && extname(outPath).toLowerCase() === ".csv" ? outPath : null);
const ROOT = process.cwd();

function sh(cmd) {
  try {
    return execSync(cmd, { encoding: "utf8" }).trim();
  } catch (e) {
    return (e.stdout?.toString() ?? "").trim();
  }
}

// ---------- 1) Local .webp files ----------
const webpList = sh(`find src/assets -type f -name '*.webp' -not -name '*.asset.json'`)
  .split("\n")
  .filter(Boolean)
  .map((f) => {
    let size = 0;
    try { size = statSync(f).size; } catch {}
    return { file: f, bytes: size };
  })
  .sort((a, b) => b.bytes - a.bytes);

// ---------- 2) <img> tags with local src ----------
// Gather candidate files containing <img
const filesWithImg = sh(`rg -l '<img\\b' src/`).split("\n").filter(Boolean);

const localImgFindings = [];
// Regex tolerant to multi-line attrs
const imgRe = /<img\b([^>]*?)\/?>/gs;

for (const file of filesWithImg) {
  // Skip the PictureCdn / Picture wrappers themselves
  if (/PictureCdn\.tsx$|\/Picture\.tsx$|ImageLightbox\.tsx$|BeforeAfterSlider\.tsx$/.test(file)) continue;
  const src = readFileSync(file, "utf8");
  const lines = src.split("\n");
  for (const m of src.matchAll(imgRe)) {
    const attrs = m[1];
    const srcAttr =
      attrs.match(/\bsrc=\{([^}]+)\}/) ||
      attrs.match(/\bsrc="([^"]+)"/) ||
      attrs.match(/\bsrc='([^']+)'/);
    if (!srcAttr) continue;
    const value = srcAttr[1].trim();

    // Classify: CDN pointer? (NAME.url where NAME imported from .asset.json) — skip
    // Heuristics for "local":
    //   - string starting with "/" "./" "../" "@/" or absolute file path
    //   - string ending with .webp .png .jpg .jpeg .gif .svg
    //   - bare identifier (likely a local import) that does NOT end in .url
    let isLocal = false;
    let reason = "";
    if (/^["']?(?:\.{0,2}\/|@\/)/.test(value)) { isLocal = true; reason = "local-path"; }
    else if (/\.(webp|png|jpe?g|gif|svg)(["'?#]|$)/i.test(value)) { isLocal = true; reason = "ext"; }
    else if (/^[A-Za-z_$][\w$]*$/.test(value)) { isLocal = true; reason = "bare-ident-import"; }
    else if (/\.url\b/.test(value)) { isLocal = false; }
    else if (/^https?:\/\//.test(value.replace(/["']/g, ""))) { isLocal = false; }

    if (!isLocal) continue;

    // Compute line number
    const idx = m.index ?? 0;
    const line = src.slice(0, idx).split("\n").length;
    localImgFindings.push({
      file: relative(ROOT, file),
      line,
      reason,
      src: value.length > 80 ? value.slice(0, 77) + "..." : value,
    });
  }
}

const uniqueWebpPaths = Array.from(new Set(webpList.map((w) => w.file))).sort();
const uniqueImgFiles = Array.from(new Set(localImgFindings.map((f) => f.file))).sort();
const uniqueImgSrcs = Array.from(new Set(localImgFindings.map((f) => f.src))).sort();
const totalWebpBytes = webpList.reduce((s, w) => s + (w.bytes || 0), 0);

const report = {
  generatedAt: new Date().toISOString(),
  cwd: ROOT,
  summary: {
    webpFiles: webpList.length,
    webpTotalBytes: totalWebpBytes,
    localImgTags: localImgFindings.length,
    uniqueWebpPaths: uniqueWebpPaths.length,
    uniqueImgFiles: uniqueImgFiles.length,
    uniqueImgSrcs: uniqueImgSrcs.length,
  },
  totals: { webpFiles: webpList.length, localImgTags: localImgFindings.length },
  unique: {
    webpPaths: uniqueWebpPaths,
    imgFiles: uniqueImgFiles,
    imgSrcs: uniqueImgSrcs,
  },
  webpFiles: webpList,
  localImgTags: localImgFindings,
};

function ensureDir(p) {
  try { mkdirSync(dirname(resolve(p)), { recursive: true }); } catch {}
}
function csvEscape(v) {
  const s = v === null || v === undefined ? "" : String(v);
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}
function buildCsv() {
  const rows = [["kind", "file", "line", "reason_or_bytes", "src"]];
  for (const w of webpList) rows.push(["webp", w.file, "", w.bytes, ""]);
  for (const f of localImgFindings) rows.push(["img", f.file, f.line, f.reason, f.src]);
  return "\ufeff" + rows.map((r) => r.map(csvEscape).join(",")).join("\n") + "\n";
}

if (asJson) {
  console.log(JSON.stringify(report, null, 2));
  process.exit(0);
}

if (outJsonPath) {
  ensureDir(outJsonPath);
  writeFileSync(outJsonPath, JSON.stringify(report, null, 2));
  if (!quiet) console.log(`Wrote JSON report → ${outJsonPath}`);
}
if (outCsvPath) {
  ensureDir(outCsvPath);
  writeFileSync(outCsvPath, buildCsv());
  if (!quiet) console.log(`Wrote CSV report  → ${outCsvPath}`);
}

if (quiet && (outJsonPath || outCsvPath)) process.exit(0);

console.log(`\n=== Local .webp files in src/assets (${webpList.length}) ===`);
if (webpList.length === 0) console.log("  (none)");
for (const w of webpList) console.log(`  ${(w.bytes / 1024).toFixed(1).padStart(8)} KB  ${w.file}`);

console.log(`\n=== <img> tags with local src (${localImgFindings.length}) ===`);
if (localImgFindings.length === 0) console.log("  (none)");
const byFile = new Map();
for (const f of localImgFindings) {
  if (!byFile.has(f.file)) byFile.set(f.file, []);
  byFile.get(f.file).push(f);
}
for (const [file, items] of byFile) {
  console.log(`\n  ${file}  (${items.length})`);
  for (const it of items) console.log(`    L${it.line.toString().padStart(4)} [${it.reason}] ${it.src}`);
}

console.log(`\n=== Unique paths ===`);
console.log(`  Unique .webp paths       : ${uniqueWebpPaths.length}`);
for (const p of uniqueWebpPaths) console.log(`    • ${p}`);
console.log(`  Unique files with <img>  : ${uniqueImgFiles.length}`);
for (const p of uniqueImgFiles) console.log(`    • ${p}`);
console.log(`  Unique local img srcs    : ${uniqueImgSrcs.length}`);
for (const s of uniqueImgSrcs) console.log(`    • ${s}`);

console.log(
  `\nSummary: ${webpList.length} local .webp file(s) (${(totalWebpBytes / 1024).toFixed(1)} KB total), ` +
    `${localImgFindings.length} <img> tag(s) with local src across ${uniqueImgFiles.length} file(s); ` +
    `${uniqueImgSrcs.length} unique src value(s).`,
);

