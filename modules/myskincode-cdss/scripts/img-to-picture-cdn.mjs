// Auto-convert <img src={NAME.url} ... /> → <PictureCdn fallback={NAME} avif={NAME_avif} webp={NAME_webp} ... />
// where:
//   - NAME is imported from a "*.asset.json"
//   - sibling .avif.asset.json and .webp.asset.json exist
// Adds the variant imports and the PictureCdn import as needed.
// Idempotent. Operates only on self-closing <img ... /> blocks (single or multi-line).
//
// Usage: node scripts/img-to-picture-cdn.mjs <file.tsx> [<file2.tsx> ...]
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const ROOT = process.cwd();
function aliasToPath(p) {
  // @/foo/bar -> src/foo/bar
  return p.startsWith("@/") ? join(ROOT, "src", p.slice(2)) : null;
}

function processFile(file) {
  let src = readFileSync(file, "utf8");
  const origSrc = src;

  // Collect imports: NAME -> path (string)
  const importRe = /import\s+(\w+)\s+from\s+["']([^"']+\.asset\.json)["'];?/g;
  const imports = new Map(); // name -> rel path
  for (const m of src.matchAll(importRe)) imports.set(m[1], m[2]);

  // Build candidate map: NAME -> { avifName?, webpName?, avifPath, webpPath }
  // First check filesystem for siblings; only consider NAMEs whose path → @/assets/...
  const candidates = new Map();
  for (const [name, p] of imports) {
    const abs = aliasToPath(p);
    if (!abs) continue;
    if (!p.match(/\.(png|jpe?g|webp)\.asset\.json$/i)) continue;
    if (p.match(/\.(avif|webp)\.asset\.json$/i)) continue; // skip already-variant imports
    const avifAbs = abs.replace(/\.asset\.json$/, "") + ".avif" + ".asset.json";
    // wait — naming convention: hero.png.avif.asset.json
    const base = p.replace(/\.asset\.json$/, "");
    const avifRel = `${base}.avif.asset.json`;
    const webpRel = `${base}.webp.asset.json`;
    const avifFs = aliasToPath(avifRel);
    const webpFs = aliasToPath(webpRel);
    if (avifFs && webpFs && existsSync(avifFs) && existsSync(webpFs)) {
      candidates.set(name, { avifRel, webpRel });
    }
  }

  if (candidates.size === 0) {
    return { file, changed: false, reason: "no-candidates" };
  }

  // Find and rewrite <img ... src={NAME.url} ... />
  const imgRe = /<img\b([^>]*?)\/>/gs;
  const used = new Set();
  let convertCount = 0;
  let newSrc = src.replace(imgRe, (match, attrs) => {
    // Extract src={NAME.url}
    const srcMatch = attrs.match(/\bsrc=\{(\w+)\.url\}/);
    if (!srcMatch) return match;
    const name = srcMatch[1];
    if (!candidates.has(name)) return match;

    // Strip src={...}, loading="...", decoding="..." since PictureCdn manages those
    let rest = attrs;
    rest = rest.replace(/\s*\bsrc=\{[^}]+\}/, "");
    rest = rest.replace(/\s*\bloading="[^"]*"/, "");
    rest = rest.replace(/\s*\bdecoding="[^"]*"/, "");
    // Strip onLoad/onError handlers? leave alone — but PictureCdn doesn't accept them. Skip those imgs.
    if (/\bonLoad=|\bonError=/.test(rest)) return match;

    used.add(name);
    convertCount++;
    const avifName = `${name}__avif`;
    const webpName = `${name}__webp`;
    // Re-indent: detect leading whitespace before <img
    return `<PictureCdn\n        fallback={${name}}\n        avif={${avifName}}\n        webp={${webpName}}${rest}/>`;
  });

  if (convertCount === 0) {
    return { file, changed: false, reason: "no-matching-imgs" };
  }

  // Add imports for each used name's variants + PictureCdn (if not present)
  const importsToAdd = [];
  for (const name of used) {
    const { avifRel, webpRel } = candidates.get(name);
    const avifIdent = `${name}__avif`;
    const webpIdent = `${name}__webp`;
    if (!new RegExp(`\\b${avifIdent}\\b`).test(newSrc) || !new RegExp(`import\\s+${avifIdent}\\s`).test(newSrc)) {
      importsToAdd.push(`import ${avifIdent} from "${avifRel}";`);
    }
    if (!new RegExp(`import\\s+${webpIdent}\\s`).test(newSrc)) {
      importsToAdd.push(`import ${webpIdent} from "${webpRel}";`);
    }
  }
  if (!/from\s+["']@\/components\/PictureCdn["']/.test(newSrc)) {
    importsToAdd.push(`import { PictureCdn } from "@/components/PictureCdn";`);
  }
  if (importsToAdd.length > 0) {
    // Insert after the last existing import statement in the import block.
    const lastImportRe = /(^import[^\n]*\n)(?![\s\S]*^import )/m;
    if (lastImportRe.test(newSrc)) {
      newSrc = newSrc.replace(lastImportRe, `$1${importsToAdd.join("\n")}\n`);
    } else {
      newSrc = importsToAdd.join("\n") + "\n" + newSrc;
    }
  }

  if (newSrc !== origSrc) {
    writeFileSync(file, newSrc);
    return { file, changed: true, convertCount, addedImports: importsToAdd.length };
  }
  return { file, changed: false };
}

const files = process.argv.slice(2);
if (!files.length) {
  console.error("usage: node scripts/img-to-picture-cdn.mjs <file> [...]");
  process.exit(1);
}
for (const f of files) {
  try {
    console.log(JSON.stringify(processFile(f)));
  } catch (e) {
    console.error(`ERR ${f}: ${e.message}`);
  }
}
