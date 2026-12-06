// Generate AVIF + WebP variants for hero device images.
// Reads existing .asset.json pointers, downloads from CDN, converts with sharp,
// emits new files into /tmp/avif-batch/ for upload.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { resolve, basename, dirname } from "node:path";
import sharp from "sharp";

const BASE = "https://bujok-device-buddy.lovable.app";

const HEROES = [
  "src/assets/hifu/hifu-hero.png.asset.json",
  "src/assets/plasma/wand-iso.png.asset.json",
  "src/assets/tulowy/tulowy-device.png.asset.json",
  "src/assets/led/led-hero-wlasc.png.asset.json",
  "src/assets/platforma/platforma-laserowa.webp.asset.json",
  "src/assets/secret/secret-2-device.jpg.asset.json",
  "src/assets/cl300/cl300-fototermoliza.png.asset.json",
];

const OUT_DIR = "/tmp/avif-batch";
mkdirSync(OUT_DIR, { recursive: true });

for (const ptrPath of HEROES) {
  const ptr = JSON.parse(readFileSync(ptrPath, "utf8"));
  const url = BASE + ptr.url;
  const orig = ptr.original_filename;
  const stem = orig.replace(/\.(png|jpe?g|webp)$/i, "");
  console.log(`\n→ ${ptrPath}\n  url=${url}\n  stem=${stem}`);
  const res = await fetch(url, { redirect: "follow" });
  if (!res.ok) {
    console.error(`  FAILED to download: ${res.status}`);
    continue;
  }
  const buf = Buffer.from(await res.arrayBuffer());
  console.log(`  downloaded ${buf.length} bytes`);

  const avifPath = `${OUT_DIR}/${stem}.avif`;
  const webpPath = `${OUT_DIR}/${stem}.webp`;
  await sharp(buf).avif({ quality: 55, effort: 4 }).toFile(avifPath);
  await sharp(buf).webp({ quality: 80 }).toFile(webpPath);
  console.log(`  avif=${avifPath} webp=${webpPath}`);
  // also write a manifest line linking pointer dir to generated files
  writeFileSync(`${OUT_DIR}/manifest.jsonl`,
    JSON.stringify({ ptrPath, stem, avifPath, webpPath, originalDir: dirname(ptrPath) }) + "\n",
    { flag: "a" });
}

console.log("\nDONE");
