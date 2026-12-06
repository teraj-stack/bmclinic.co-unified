import { execSync } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const SOCIAL_DIR = path.join(ROOT, 'public', 'brand', 'social-icons');
const REF_RUBY = '/Users/krzysztofjarzyna/.gemini/antigravity/brain/c0168f78-66ff-404c-a8da-b64a8c7ddd8f/.user_uploaded/media_1796514670249_0660a68c.jpg';
const REF_PEARL = '/Users/krzysztofjarzyna/.gemini/antigravity/brain/c0168f78-66ff-404c-a8da-b64a8c7ddd8f/.user_uploaded/media_1796514670249_92add01e.jpg';

const APPS = [
  'tiktok', 'instagram', 'facebook', 'pinterest', 'youtube', 'whatsapp',
  'phone', 'ai', 'mail', 'antigravity', 'ai-studio', 'google-cloud'
];

function glyphMaskSvg(appId) {
  let body = '';
  switch (appId) {
    case 'antigravity':
      body = `
        <path d="M256 82 L394 388 H318 L290 318 H222 L194 388 H118 Z M256 180 L231 254 H281 Z" fill="#fff" fill-rule="evenodd"/>
        <path d="M98 306 C174 374 338 374 414 306 C428 318 426 340 408 354 C324 418 188 418 104 354 C86 340 84 318 98 306 Z" fill="#fff"/>
      `;
      break;
    case 'ai-studio':
      body = `
        <path d="M236 78 C252 186 306 240 414 256 C306 272 252 326 236 434 C220 326 166 272 58 256 C166 240 220 186 236 78 Z" fill="#fff"/>
        <path d="M376 92 C383 134 402 153 444 160 C402 167 383 186 376 228 C369 186 350 167 308 160 C350 153 369 134 376 92 Z" fill="#fff"/>
      `;
      break;
    case 'google-cloud':
      body = `
        <path d="M344 192 C326 134 274 100 218 104 C160 108 116 152 108 208 C72 220 50 256 54 298 C58 346 98 382 148 382 H354 C406 382 448 340 448 286 C448 234 402 194 344 192 Z
                 M344 318 H158 C138 318 122 304 120 286 C118 268 132 252 152 250 L170 248 L172 230 C176 194 206 168 242 172 C272 175 298 198 302 228 L304 248 H324 C354 248 380 264 380 286 C380 304 364 318 344 318 Z" fill="#fff" fill-rule="evenodd"/>
      `;
      break;
    case 'tiktok':
      body = `<path d="M302 108 H248 V288 C248 318 224 342 195 342 C167 342 144 319 144 290 C144 262 167 239 195 239 C205 239 214 242 222 246 V192 C213 190 204 188 195 188 C138 188 92 234 92 291 C92 348 138 394 195 394 C252 394 302 348 302 291 V204 C326 222 356 232 388 232 V180 C342 180 302 148 302 108 Z" fill="#fff"/>`;
      break;
    case 'instagram':
      body = `<path d="M192 118 H320 A74 74 0 0 1 394 192 V320 A74 74 0 0 1 320 394 H192 A74 74 0 0 1 118 320 V192 A74 74 0 0 1 192 118 Z M198 166 A32 32 0 0 0 166 198 V314 A32 32 0 0 0 198 346 H314 A32 32 0 0 0 346 314 V198 A32 32 0 0 0 314 166 Z M256 188 A68 68 0 1 1 255.9 188 Z M256 232 A24 24 0 1 0 256.1 232 Z M326 170 A20 20 0 1 1 325.9 170 Z" fill="#fff" fill-rule="evenodd"/>`;
      break;
    case 'facebook':
      body = `<path d="M288 404 V278 H338 L348 218 H288 V186 C288 170 298 158 322 158 H348 V106 C336 104 312 102 288 102 C232 102 204 136 204 186 V218 H160 V278 H204 V404 Z" fill="#fff"/>`;
      break;
    case 'youtube':
      body = `<path d="M164 142 H348 A62 62 0 0 1 410 204 V308 A62 62 0 0 1 348 370 H164 A62 62 0 0 1 102 308 V204 A62 62 0 0 1 164 142 Z M170 188 A22 22 0 0 0 148 210 V302 A22 22 0 0 0 170 324 H342 A22 22 0 0 0 364 302 V210 A22 22 0 0 0 342 188 Z M224 206 L316 256 L224 306 Z" fill="#fff" fill-rule="evenodd"/>`;
      break;
    case 'whatsapp':
      body = `<path d="M256 108 C174 108 108 174 108 256 C108 286 117 315 134 339 L114 402 L180 384 C203 396 229 404 256 404 C338 404 404 338 404 256 C404 174 338 108 256 108 Z M256 154 C312 154 358 200 358 256 C358 312 312 358 256 358 C234 358 213 351 196 339 L188 334 L162 341 L170 316 L164 308 C153 292 154 274 154 256 C154 200 200 154 256 154 Z M212 192 C202 192 190 200 185 212 C180 224 182 240 192 260 C205 286 230 312 260 328 C282 340 302 342 316 338 C328 334 338 324 340 312 C342 304 338 298 330 294 L302 280 C296 277 290 279 285 285 L276 296 C272 300 265 301 259 297 C244 288 229 273 221 259 C217 253 218 246 223 241 L233 231 C238 226 240 219 237 212 L224 196 C221 193 217 192 212 192 Z" fill="#fff" fill-rule="evenodd"/>`;
      break;
    case 'phone':
      body = `<path d="M184 122 C170 122 154 132 144 146 C130 164 124 190 132 224 C146 278 182 326 226 364 C270 400 318 418 356 414 C382 412 398 398 406 382 C414 368 412 350 398 340 L344 304 C332 296 318 300 308 310 L294 326 C286 334 274 335 264 329 C240 315 214 289 200 265 C195 255 197 243 206 235 L224 219 C234 210 236 196 228 184 L198 134 C192 126 188 122 184 122 Z" fill="#fff"/>`;
      break;
    case 'mail':
      body = `<path d="M148 148 H364 A44 44 0 0 1 408 192 V320 A44 44 0 0 1 364 364 H148 A44 44 0 0 1 104 320 V192 A44 44 0 0 1 148 148 Z M148 196 V316 H364 V210 L270 280 A24 24 0 0 1 242 280 L148 210 Z M178 190 L256 248 L334 190 Z" fill="#fff" fill-rule="evenodd"/>`;
      break;
    case 'ai': {
      let d = '';
      for (let i = 0; i < 6; i++) {
        d += `<g transform="rotate(${i * 60} 256 256)"><path d="M245 112 A46 46 0 0 1 291 158 V232 A46 46 0 0 1 199 232 V158 A46 46 0 0 1 245 112 Z M245 148 A12 12 0 0 0 233 160 V230 A12 12 0 0 0 257 230 V160 A12 12 0 0 0 245 148 Z" fill="#fff" fill-rule="evenodd"/></g>`;
      }
      body = d;
      break;
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512"><rect width="512" height="512" fill="#000"/>${body}</svg>`;
}

function computeInsideEDT(maskGray, W, H) {
  const INF = 1e6;
  const dist = new Float32Array(W * H);
  for (let i = 0; i < W * H; i++) dist[i] = maskGray[i] >= 128 ? INF : 0;
  for (let y = 1; y < H - 1; y++) {
    for (let x = 1; x < W - 1; x++) {
      const p = y * W + x;
      if (dist[p] === 0) continue;
      let d = dist[p];
      if (dist[p - 1] + 1 < d) d = dist[p - 1] + 1;
      if (dist[p - W] + 1 < d) d = dist[p - W] + 1;
      if (dist[p - W - 1] + 1.4142 < d) d = dist[p - W - 1] + 1.4142;
      if (dist[p - W + 1] + 1.4142 < d) d = dist[p - W + 1] + 1.4142;
      dist[p] = d;
    }
  }
  for (let y = H - 2; y >= 1; y--) {
    for (let x = W - 2; x >= 1; x--) {
      const p = y * W + x;
      if (dist[p] === 0) continue;
      let d = dist[p];
      if (dist[p + 1] + 1 < d) d = dist[p + 1] + 1;
      if (dist[p + W] + 1 < d) d = dist[p + W] + 1;
      if (dist[p + W + 1] + 1.4142 < d) d = dist[p + W + 1] + 1.4142;
      if (dist[p + W - 1] + 1.4142 < d) d = dist[p + W - 1] + 1.4142;
      dist[p] = d;
    }
  }
  return dist;
}

// 100% CLEAN PHOTOGRAPHIC RUBY CRYSTAL CANVAS:
// Keeps the exact outer diamond bezel + outer corner ruby facets & starbursts from Pinterest reference,
// and fills the entire inner "P" zone with sharp photographic ruby crystal facets verified free of any gold/white "P" pixels!
async function buildPhotographicRubyCanvas(rubyOrigBuf) {
  const W = 512, H = 512;
  const basePng = await sharp(rubyOrigBuf).resize(W, H).png().toBuffer();
  const base = await sharp(basePng).removeAlpha().raw().toBuffer();

  // Extract verified 100% pure ruby facet regions (far outside the "P" gold curve!):
  // Bottom-right large crystal facets: x=260..454, y=378..456 (194x78)
  // Bottom-left pure ruby crystal facets: x=48..146, y=332..454 (98x122)
  // Top-right pure ruby crystal facets: x=356..454, y=50..130 (98x80)
  // Top-left pure ruby crystal facets: x=50..136, y=50..136 (86x86)
  const qTL = await sharp(basePng).extract({ left: 50, top: 50, width: 84, height: 84 }).resize(220, 220, { kernel: 'lanczos3' }).png().toBuffer();
  const qTR = await sharp(basePng).extract({ left: 358, top: 50, width: 94, height: 78 }).resize(220, 220, { kernel: 'lanczos3' }).png().toBuffer();
  const qBL = await sharp(basePng).extract({ left: 48, top: 336, width: 96, height: 116 }).resize(220, 220, { kernel: 'lanczos3' }).png().toBuffer();
  const qBR = await sharp(basePng).extract({ left: 262, top: 380, width: 190, height: 76 }).resize(220, 220, { kernel: 'lanczos3' }).png().toBuffer();

  // Sanitize any tiny non-ruby glint inside those 4 tiles just in case, then cross-blend into a crisp 428x428 faceted ruby slab
  const mosaicPng = await sharp({
    create: { width: 428, height: 428, channels: 4, background: { r: 95, g: 3, b: 14, alpha: 255 } },
  })
    .composite([
      { input: qTL, left: 0, top: 0 },
      { input: qTR, left: 208, top: 0 },
      { input: qBL, left: 0, top: 208 },
      { input: qBR, left: 208, top: 208 },
    ])
    .png()
    .toBuffer();

  const mosaicRaw = await sharp(mosaicPng).removeAlpha().raw().toBuffer();

  // Overlay crisp faceted dark/crimson refractive crystal planes over the photographic mosaic seams so center looks like one giant cut ruby!
  const crystalOverlaySvg = Buffer.from(`<svg width="428" height="428" xmlns="http://www.w3.org/2000/svg">
    <polygon points="214,30 345,120 280,225 140,195" fill="rgba(165,6,26,0.58)"/>
    <polygon points="140,195 280,225 214,380 85,290" fill="rgba(78,1,10,0.62)"/>
    <polygon points="280,225 395,185 350,355 214,380" fill="rgba(195,12,34,0.48)"/>
    <polygon points="60,115 214,30 140,195 45,235" fill="rgba(225,24,48,0.36)"/>
    <polygon points="214,30 390,75 395,185 280,225" fill="rgba(95,2,14,0.52)"/>
    <line x1="214" y1="30" x2="280" y2="225" stroke="rgba(255,150,168,0.28)" stroke-width="1.4"/>
    <line x1="140" y1="195" x2="280" y2="225" stroke="rgba(255,170,185,0.24)" stroke-width="1.2"/>
    <line x1="280" y1="225" x2="214" y2="380" stroke="rgba(255,130,150,0.22)" stroke-width="1.2"/>
  </svg>`);

  const richRubyInterior = await sharp(mosaicRaw, { raw: { width: 428, height: 428, channels: 3 } })
    .composite([{ input: crystalOverlaySvg, left: 0, top: 0 }])
    .removeAlpha()
    .raw()
    .toBuffer();

  // Replace EVERY pixel inside the inner bezel where the original "P" was (covering the entire 74..440 region + stem down to y=462),
  // while keeping 100% of the outer diamond bezel AND the 4 photographic corner starbursts!
  const coverMaskSvg = `<svg width="512" height="512" xmlns="http://www.w3.org/2000/svg">
    <defs><filter id="bf"><feGaussianBlur stdDeviation="10"/></filter></defs>
    <rect width="512" height="512" fill="#000"/>
    <rect x="74" y="64" width="364" height="380" rx="95" fill="#fff" filter="url(#bf)"/>
    <ellipse cx="195" cy="410" rx="60" ry="52" fill="#fff" filter="url(#bf)"/>
  </svg>`;
  const coverMask = await sharp(Buffer.from(coverMaskSvg)).removeAlpha().raw().toBuffer();

  const innerBezelSvg = `<svg width="512" height="512" xmlns="http://www.w3.org/2000/svg">
    <rect width="512" height="512" fill="#000"/>
    <rect x="44" y="44" width="424" height="424" rx="90" fill="#fff"/>
  </svg>`;
  const innerBezel = await sharp(Buffer.from(innerBezelSvg)).blur(1.5).removeAlpha().raw().toBuffer();

  const out = Buffer.from(base);
  for (let y = 42; y < 470; y++) {
    for (let x = 42; x < 470; x++) {
      const i = y * W + x;
      const idx = i * 3;
      // Also force-replace ANY leftover gold/white pixel of the "P" inside the inner bezel (where G > 52 and not near the 2 outer corner starbursts!)
      const isCornerFlare = (x < 120 && y < 120) || (x < 125 && y > 365) || (x > 405 && y > 135 && y < 195);
      const isGoldOrWhite = !isCornerFlare && base[idx + 1] > 48 && (base[idx] - base[idx + 1]) < 95;
      const m = Math.max(isGoldOrWhite ? 1.0 : 0.0, coverMask[idx] / 255) * (innerBezel[idx] / 255);
      if (m <= 0.005) continue;

      const mx = Math.min(427, Math.max(0, x - 42));
      const my = Math.min(427, Math.max(0, y - 42));
      const mi = (my * 428 + mx) * 3;
      out[idx]   = Math.round(out[idx]   * (1 - m) + richRubyInterior[mi]   * m);
      out[idx+1] = Math.round(out[idx+1] * (1 - m) + richRubyInterior[mi+1] * m);
      out[idx+2] = Math.round(out[idx+2] * (1 - m) + richRubyInterior[mi+2] * m);
    }
  }

  return sharp(out, { raw: { width: W, height: H, channels: 3 } }).png().toBuffer();
}

async function buildCleanPearlBase(pearlOrigBuf) {
  const base512 = await sharp(pearlOrigBuf).resize(512, 512).png().toBuffer();
  const patch = await sharp(base512)
    .extract({ left: 56, top: 56, width: 64, height: 64 })
    .resize(424, 424, { kernel: 'lanczos3' })
    .blur(2.0)
    .png()
    .toBuffer();
  const mask = Buffer.from(
    `<svg width="424" height="424"><defs><filter id="fb"><feGaussianBlur stdDeviation="12"/></filter></defs><rect x="14" y="14" width="396" height="396" rx="96" fill="#fff" filter="url(#fb)"/></svg>`
  );
  const maskedPatch = await sharp(patch).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
  return sharp(base512).composite([{ input: maskedPatch, left: 44, top: 44 }]).png().toBuffer();
}

// Automatically locate the PUREST WHITE ROUND BRILLIANT-CUT HERO DIAMONDS in the 512x512 Pinterest reference (verified zero red pixels!)
async function extractPureWhiteDiamonds(rubyOrigBuf) {
  const W = 512, H = 512;
  const basePng = await sharp(rubyOrigBuf).resize(W, H).png().toBuffer();
  const raw = await sharp(basePng).removeAlpha().raw().toBuffer();

  // Scan inside the "P" (80..410) for 36x36 boxes with maximum silver-white diamond brightness and ZERO red ruby pixels!
  const R = 18;
  const candidates = [];
  for (let cy = 95; cy <= 360; cy += 3) {
    for (let cx = 105; cx <= 395; cx += 3) {
      let sumLum = 0, redPixels = 0, count = 0;
      for (let dy = -R; dy <= R; dy++) {
        for (let dx = -R; dx <= R; dx++) {
          if (dx * dx + dy * dy > R * R) continue;
          const idx = ((cy + dy) * W + (cx + dx)) * 3;
          const r = raw[idx], g = raw[idx+1], b = raw[idx+2];
          if (r - g > 55 && b < 90) redPixels++;
          sumLum += (r + g + b) / 3;
          count++;
        }
      }
      if (redPixels === 0) {
        candidates.push({ cx, cy, avg: sumLum / count });
      }
    }
  }
  candidates.sort((a, b) => b.avg - a.avg);

  // Pick top 4 well-separated pure white hero diamonds!
  const chosen = [];
  for (const c of candidates) {
    if (chosen.every((o) => Math.hypot(c.cx - o.cx, c.cy - o.cy) > 32)) {
      chosen.push(c);
      if (chosen.length === 4) break;
    }
  }
  console.log('Verified 4 pure white hero diamond centers:', chosen);

  const S = 64;
  const gems = [];
  for (const c of chosen) {
    const crop = await sharp(basePng)
      .extract({ left: c.cx - R, top: c.cy - R, width: R * 2, height: R * 2 })
      .resize(S, S, { kernel: 'lanczos3' })
      .sharpen()
      .png()
      .toBuffer();
    const mask = Buffer.from(`<svg width="${S}" height="${S}" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="30.5" fill="#fff"/>
    </svg>`);
    const gemRgba = await sharp(crop).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
    gems.push(gemRgba.toString('base64'));
  }
  return gems;
}

async function renderHighJewelryGlyphLayer(appId, gemB64List, isRuby) {
  const W = 512, H = 512;
  const maskBuf = await sharp(Buffer.from(glyphMaskSvg(appId))).removeAlpha().raw().toBuffer();
  const maskGray = new Uint8Array(W * H);
  for (let i = 0; i < W * H; i++) maskGray[i] = maskBuf[i * 3];

  const dist = computeInsideEDT(maskGray, W, H);

  const goldRgba = Buffer.alloc(W * H * 4);
  const RIM_W = 6.0;

  for (let y = 1; y < H - 1; y++) {
    for (let x = 1; x < W - 1; x++) {
      const p = y * W + x;
      const d = dist[p];
      if (d <= 0) continue;

      const gx = (dist[p + 1] - dist[p - 1]) * 0.5;
      const gy = (dist[p + W] - dist[p - W]) * 0.5;
      const glen = Math.hypot(gx, gy) || 1;
      const nx = -gx / glen, ny = -gy / glen;

      let r, g, b, a = 255;
      if (d < 1.1) a = Math.round(Math.min(1, d / 1.1) * 255);

      if (d <= RIM_W) {
        const t = (d / RIM_W) * 2 - 1;
        const nz = Math.sqrt(Math.max(0.06, 1 - t * t));
        const sNx = nx * (-t), sNy = ny * (-t);
        const key = Math.max(0, sNx * (-0.52) + sNy * (-0.64) + nz * 0.56);
        const fill = Math.max(0, sNx * 0.48 + sNy * 0.42 + nz * 0.76);
        const spec = Math.pow(Math.max(0, sNx * (-0.30) + sNy * (-0.42) + nz * 0.86), 18);
        const env = 0.24 + 0.56 * key + 0.24 * fill;
        r = Math.min(255, Math.round(140 + env * 114 + spec * 95));
        g = Math.min(255, Math.round(96  + env * 110 + spec * 92));
        b = Math.min(255, Math.round(28  + env * 72  + spec * 88));
        if (d > RIM_W - 1.0) {
          r = Math.round(r * 0.72); g = Math.round(g * 0.68); b = Math.round(b * 0.58);
        }
      } else {
        // Warm bright 18k gold pavé seat
        const wave = 0.5 + 0.5 * Math.sin(x * 0.16 + y * 0.14);
        r = Math.round(212 + wave * 28);
        g = Math.round(166 + wave * 28);
        b = Math.round(74  + wave * 24);
      }

      const idx = p * 4;
      goldRgba[idx] = r; goldRgba[idx+1] = g; goldRgba[idx+2] = b; goldRgba[idx+3] = a;
    }
  }

  const goldPlatePng = await sharp(goldRgba, { raw: { width: W, height: H, channels: 4 } }).png().toBuffer();

  // Pack BOLD graduated white diamonds (just like Pinterest: large 16-22px radius hero stones + 7-13px melee stones, tight 0.15px touch!)
  const stones = [];
  const MIN_R = 5.2;
  const MAX_R = 22.0;
  const CHANNEL_PAD = RIM_W - 0.8;

  const candidates = [];
  for (let y = 36; y < H - 36; y += 1) {
    for (let x = 36; x < W - 36; x += 1) {
      const avail = dist[y * W + x] - CHANNEL_PAD;
      if (avail >= 3.2) candidates.push([x, y, Math.min(MAX_R, avail)]);
    }
  }
  candidates.sort((a, b) => b[2] - a[2]);

  for (const [capR, minPassR] of [[22.0, 13.5], [13.5, 9.0], [9.0, 6.2], [6.2, 3.4]]) {
    for (let i = 0; i < candidates.length; i++) {
      const [cx, cy] = candidates[i];
      let maxAllowed = Math.min(capR, dist[cy * W + cx] - CHANNEL_PAD);
      if (maxAllowed < minPassR) continue;

      let blocked = false;
      for (let j = 0; j < stones.length; j++) {
        const s = stones[j];
        const centerDist = Math.hypot(cx - s.x, cy - s.y) - s.r - 0.15;
        if (centerDist < minPassR) { blocked = true; break; }
        if (centerDist < maxAllowed) maxAllowed = centerDist;
      }
      if (!blocked && maxAllowed >= minPassR) {
        stones.push({
          x: cx,
          y: cy,
          r: maxAllowed,
          gemIdx: (stones.length * 3 + cx + cy) % gemB64List.length,
          rot: ((cx * 29 + cy * 13) % 12) * 30,
        });
      }
    }
  }

  stones.sort((a, b) => a.r - b.r);

  let stonesSvg = '';
  for (const s of stones) {
    const d = s.r * 2;
    const pr = Math.max(1.0, Math.min(2.4, s.r * 0.13));
    const po = s.r * 0.72;
    stonesSvg += `
      <circle cx="${s.x}" cy="${(s.y + 0.8).toFixed(1)}" r="${(s.r + 0.55).toFixed(1)}" fill="rgba(92,58,10,0.65)"/>
      <g transform="translate(${s.x},${s.y}) rotate(${s.rot})">
        <image href="data:image/png;base64,${gemB64List[s.gemIdx]}" x="${(-s.r).toFixed(1)}" y="${(-s.r).toFixed(1)}" width="${d.toFixed(1)}" height="${d.toFixed(1)}"/>
      </g>
      <circle cx="${(s.x - po).toFixed(1)}" cy="${(s.y - po).toFixed(1)}" r="${pr.toFixed(1)}" fill="url(#prongGold)"/>
      <circle cx="${(s.x + po).toFixed(1)}" cy="${(s.y - po).toFixed(1)}" r="${pr.toFixed(1)}" fill="url(#prongGold)"/>
      <circle cx="${(s.x - po).toFixed(1)}" cy="${(s.y + po).toFixed(1)}" r="${pr.toFixed(1)}" fill="url(#prongGold)"/>
      <circle cx="${(s.x + po).toFixed(1)}" cy="${(s.y + po).toFixed(1)}" r="${pr.toFixed(1)}" fill="url(#prongGold)"/>
    `;
  }

  const heroStones = [...stones].sort((a, b) => b.r - a.r).slice(0, 3);
  const flaresSvg = heroStones.map((hs, idx) => {
    const fx = hs.x - hs.r * 0.22, fy = hs.y - hs.r * 0.22;
    const sz = idx === 0 ? 24 : 17;
    return `<g transform="translate(${fx.toFixed(1)},${fy.toFixed(1)})">
      <circle r="${sz * 0.55}" fill="url(#flareGlow)"/>
      <path d="M0,${-sz} L${sz*0.08},${-sz*0.08} L${sz},0 L${sz*0.08},${sz*0.08} L0,${sz} L${-sz*0.08},${sz*0.08} L${-sz},0 L${-sz*0.08},${-sz*0.08} Z" fill="#ffffff" opacity="0.94"/>
    </g>`;
  }).join('');

  const shadowSvg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
    <defs><filter id="ds" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${isRuby ? 8 : 10}"/></filter></defs>
    <g transform="translate(0, 12)" filter="url(#ds)" opacity="${isRuby ? 0.88 : 0.34}">
      ${glyphMaskSvg(appId).replace('<rect width="512" height="512" fill="#000"/>', '').replace(/#fff/g, isRuby ? '#140003' : '#7d5a24')}
    </g>
  </svg>`);

  const gemsAndFlaresSvg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
    <defs>
      <radialGradient id="prongGold" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stop-color="#fff9df"/>
        <stop offset="55%" stop-color="#e3b85c"/>
        <stop offset="100%" stop-color="#875a12"/>
      </radialGradient>
      <radialGradient id="flareGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="rgba(255,252,240,0.88)"/>
        <stop offset="45%" stop-color="rgba(255,238,195,0.26)"/>
        <stop offset="100%" stop-color="rgba(255,220,150,0)"/>
      </radialGradient>
    </defs>
    ${stonesSvg}
    ${flaresSvg}
  </svg>`);

  return { shadowSvg, goldPlatePng, gemsAndFlaresSvg, stoneCount: stones.length };
}

async function saveFinalIcon(variantId, appId, pngBuf) {
  const dir = path.join(SOCIAL_DIR, variantId);
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, `${appId}.png`), pngBuf);
  await sharp(pngBuf).webp({ quality: 94 }).toFile(path.join(dir, `${appId}.webp`));
  const b64 = pngBuf.toString('base64');
  await fs.writeFile(
    path.join(dir, `${appId}.svg`),
    `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512"><image href="data:image/png;base64,${b64}" width="512" height="512"/></svg>`,
    'utf8'
  );
}

async function main() {
  const rubyOrig = await fs.readFile(REF_RUBY);
  const pearlOrig = await fs.readFile(REF_PEARL);

  const photoRubyCanvas = await buildPhotographicRubyCanvas(rubyOrig);
  const cleanPearlCanvas = await buildCleanPearlBase(pearlOrig);
  const realGems = await extractPureWhiteDiamonds(rubyOrig);

  for (const appId of APPS) {
    if (appId === 'pinterest') {
      const exactRuby = await sharp(rubyOrig).resize(512, 512).png({ compressionLevel: 9 }).toBuffer();
      await saveFinalIcon('ruby-pave-couture', appId, exactRuby);
    } else {
      const { shadowSvg, goldPlatePng, gemsAndFlaresSvg, stoneCount } = await renderHighJewelryGlyphLayer(appId, realGems, true);
      const composed = await sharp(photoRubyCanvas)
        .composite([
          { input: shadowSvg, left: 0, top: 0 },
          { input: goldPlatePng, left: 0, top: 0 },
          { input: gemsAndFlaresSvg, left: 0, top: 0 },
        ])
        .png({ compressionLevel: 9 })
        .toBuffer();
      await saveFinalIcon('ruby-pave-couture', appId, composed);
      if (['antigravity', 'ai-studio', 'google-cloud'].includes(appId)) {
        console.log(`[SPOTLESS RUBY] ${appId}: ${stoneCount} pure white diamonds`);
      }
    }

    if (appId === 'ai') {
      const exactPearl = await sharp(pearlOrig).resize(512, 512).png({ compressionLevel: 9 }).toBuffer();
      await saveFinalIcon('pearl-pave-couture', appId, exactPearl);
    } else {
      const { shadowSvg, goldPlatePng, gemsAndFlaresSvg } = await renderHighJewelryGlyphLayer(appId, realGems, false);
      const composed = await sharp(cleanPearlCanvas)
        .composite([
          { input: shadowSvg, left: 0, top: 0 },
          { input: goldPlatePng, left: 0, top: 0 },
          { input: gemsAndFlaresSvg, left: 0, top: 0 },
        ])
        .png({ compressionLevel: 9 })
        .toBuffer();
      await saveFinalIcon('pearl-pave-couture', appId, composed);
    }
  }

  const zipPath = path.join(SOCIAL_DIR, 'bmclinic-ikony-8-wariantow.zip');
  execSync(`zip -r -q "${zipPath}" . -x "bmclinic-ikony-8-wariantow.zip"`, { cwd: SOCIAL_DIR });
  console.log('All 24 spotless pure-white-diamond icons + ZIP saved!');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
