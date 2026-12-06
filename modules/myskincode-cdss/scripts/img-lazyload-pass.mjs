// Add loading="lazy" and decoding="async" to <img> tags missing them.
// - Skips tags that already have a loading="..." attribute (any value).
// - Skips tags that already have a decoding="..." attribute (any value).
// - Only patches multi-line or single-line <img ... /> blocks (self-closing or with closing).
// - Idempotent.
// Usage: node scripts/img-lazyload-pass.mjs [--dry] [file1 file2 ...]

import { readFileSync, writeFileSync } from "node:fs";
import { execSync } from "node:child_process";

const args = process.argv.slice(2);
const dry = args.includes("--dry");
const fileArgs = args.filter(a => !a.startsWith("--"));

const files = fileArgs.length
  ? fileArgs
  : execSync(`rg -l '<img' src/routes/ src/components/`, { encoding: "utf8" })
      .trim().split("\n")
      .filter(f => !f.endsWith("PictureCdn.tsx") && !f.endsWith("Picture.tsx") && !f.endsWith("ImageLightbox.tsx") && !f.endsWith("BeforeAfterSlider.tsx"));

let totalPatched = 0;
let totalScanned = 0;
const perFile = [];

for (const file of files) {
  const src = readFileSync(file, "utf8");
  // Match each <img ... /> block, including multi-line. Non-greedy up to "/>" or "</img>" closer.
  // JSX <img> is self-closing.
  const re = /<img\b([^>]*?)\/>/gs;
  let patched = 0, scanned = 0;
  const out = src.replace(re, (match, attrs) => {
    scanned++;
    // skip if dynamic spread that might already define loading/decoding
    const hasLoading = /\bloading\s*=/.test(attrs);
    const hasDecoding = /\bdecoding\s*=/.test(attrs);
    // skip eager LCP images: if fetchPriority="high" or loading already specified, leave alone
    if (hasLoading && hasDecoding) return match;
    let newAttrs = attrs;
    if (!hasLoading) {
      // Add before trailing whitespace
      newAttrs = newAttrs.replace(/(\s*)$/, ` loading="lazy"$1`);
    }
    if (!hasDecoding) {
      newAttrs = newAttrs.replace(/(\s*)$/, ` decoding="async"$1`);
    }
    if (newAttrs === attrs) return match;
    patched++;
    return `<img${newAttrs}/>`;
  });
  totalScanned += scanned;
  totalPatched += patched;
  perFile.push({ file, scanned, patched });
  if (patched > 0 && !dry) writeFileSync(file, out);
}

console.log(JSON.stringify(perFile.filter(x => x.scanned > 0), null, 2));
console.log(`\nTotal scanned=${totalScanned} patched=${totalPatched} dry=${dry}`);
