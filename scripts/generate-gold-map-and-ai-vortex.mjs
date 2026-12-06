import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const UPLOADED_AI_VORTEX = '/Users/krzysztofjarzyna/.gemini/antigravity/brain/c0168f78-66ff-404c-a8da-b64a8c7ddd8f/.user_uploaded/media_1796577698475_97938382.jpg';

const ICONS_DIR = path.join(ROOT, 'public', 'brand', 'icons');
const MAPS_DIR = path.join(ROOT, 'public', 'brand', 'maps');
const SOCIAL_DIR = path.join(ROOT, 'public', 'brand', 'social-icons');

await fs.mkdir(ICONS_DIR, { recursive: true });
await fs.mkdir(MAPS_DIR, { recursive: true });

// ---------------------------------------------------------------------------
// 1. EXTRACT & BUILD OFFICIAL AI SPIRAL VORTEX ICON (ZERO JPEG BACKGROUND NOISE)
// ---------------------------------------------------------------------------
async function buildAiVortexAssets() {
  const srcSize = 512;
  const { data: rgb } = await sharp(UPLOADED_AI_VORTEX)
    .resize(srcSize, srcSize, { kernel: 'lanczos3' })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const rgba = Buffer.alloc(srcSize * srcSize * 4);

  for (let y = 0; y < srcSize; y++) {
    for (let x = 0; x < srcSize; x++) {
      const i = y * srcSize + x;
      const dx = x - 256;
      const dy = y - 256;
      const dist = Math.hypot(dx, dy);

      // Spiral emblem sits cleanly within radius 182 of 512x512; outside is 100% transparent!
      if (dist > 186) continue;

      const r = rgb[i * 3];
      const g = rgb[i * 3 + 1];
      const b = rgb[i * 3 + 2];

      // Warm bronze-gold signal + luminance above JPEG black floor (~11..20)
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      const warmth = Math.max(0, r - b);
      const signal = lum + warmth * 0.65 - 23;

      if (signal <= 0) continue;

      const radialFade = dist > 176 ? Math.max(0, (186 - dist) / 10) : 1;
      const a = Math.min(255, Math.round(Math.min(1, signal / 26) * radialFade * 255));
      if (a <= 2) continue;

      let outR = r, outG = g, outB = b;
      if (a < 255) {
        const af = a / 255;
        outR = Math.min(255, Math.max(0, Math.round((r - 12 * (1 - af)) / af)));
        outG = Math.min(255, Math.max(0, Math.round((g - 12 * (1 - af)) / af)));
        outB = Math.min(255, Math.max(0, Math.round((b - 14 * (1 - af)) / af)));
      }

      rgba[i * 4] = outR;
      rgba[i * 4 + 1] = outG;
      rgba[i * 4 + 2] = outB;
      rgba[i * 4 + 3] = a;
    }
  }

  const vortexTransparentPng = await sharp(rgba, {
    raw: { width: srcSize, height: srcSize, channels: 4 },
  })
    .png()
    .toBuffer();

  await fs.writeFile(path.join(ICONS_DIR, 'ai-vortex-gold.png'), vortexTransparentPng);
  await sharp(vortexTransparentPng)
    .webp({ quality: 95, alphaQuality: 100 })
    .toFile(path.join(ICONS_DIR, 'ai-vortex-gold.webp'));

  const vortexBladePath =
    'M 256 106 C 336 106 398 166 402 246 C 392 186 338 142 272 146 C 214 150 172 196 176 254 C 160 218 164 166 198 134 C 215 116 235 106 256 106 Z';
  let bladesMarkup = '';
  for (let i = 0; i < 5; i++) {
    const rot = i * 72 - 18;
    bladesMarkup += `
      <g transform="rotate(${rot} 256 256)">
        <path d="${vortexBladePath}" fill="url(#vortexBronze)" stroke="url(#vortexRim)" stroke-width="2.2"/>
      </g>`;
  }

  const standaloneVortexSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="vortexBronze" x1="12%" y1="8%" x2="88%" y2="92%">
      <stop offset="0%" stop-color="#f6dec0"/>
      <stop offset="28%" stop-color="#c89566"/>
      <stop offset="58%" stop-color="#7c5234"/>
      <stop offset="84%" stop-color="#d7a77a"/>
      <stop offset="100%" stop-color="#fbe7cc"/>
    </linearGradient>
    <linearGradient id="vortexRim" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fff4e2"/>
      <stop offset="50%" stop-color="#b37f52"/>
      <stop offset="100%" stop-color="#ffe9cb"/>
    </linearGradient>
  </defs>
  ${bladesMarkup}
</svg>`;
  await fs.writeFile(path.join(ICONS_DIR, 'ai-vortex-gold.svg'), standaloneVortexSvg, 'utf8');

  const scaledVortex = await sharp(vortexTransparentPng)
    .resize(404, 404, { kernel: 'lanczos3' })
    .extend({
      top: 54,
      bottom: 54,
      left: 54,
      right: 54,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer();

  const { data: scaledRaw } = await sharp(scaledVortex)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  // Clean subtle shadow strictly from alpha channel (zero background noise!)
  const shadowRgba = Buffer.alloc(512 * 512 * 4);
  for (let i = 0; i < 512 * 512; i++) {
    shadowRgba[i * 4 + 3] = Math.round(scaledRaw[i * 4 + 3] * 0.42);
  }
  const shadowBuf = await sharp(shadowRgba, { raw: { width: 512, height: 512, channels: 4 } })
    .blur(7)
    .png()
    .toBuffer();

  async function makeTintedVortex(stops) {
    const gradSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512">
      <defs>
        <linearGradient id="g" x1="10%" y1="8%" x2="90%" y2="92%">
          ${stops.map(([off, col]) => `<stop offset="${off}" stop-color="${col}"/>`).join('')}
        </linearGradient>
      </defs>
      <rect width="512" height="512" fill="url(#g)"/>
    </svg>`;
    const { data: gradRgb } = await sharp(Buffer.from(gradSvg))
      .removeAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });

    const out = Buffer.alloc(512 * 512 * 4);
    for (let i = 0; i < 512 * 512; i++) {
      const a = scaledRaw[i * 4 + 3];
      if (a === 0) continue;
      const origLum =
        (0.299 * scaledRaw[i * 4] + 0.587 * scaledRaw[i * 4 + 1] + 0.114 * scaledRaw[i * 4 + 2]) / 255;
      const shade = 0.54 + origLum * 0.84;
      const spec = origLum > 0.76 ? (origLum - 0.76) * 200 : 0;
      out[i * 4] = Math.min(255, Math.round(gradRgb[i * 3] * shade + spec));
      out[i * 4 + 1] = Math.min(255, Math.round(gradRgb[i * 3 + 1] * shade + spec));
      out[i * 4 + 2] = Math.min(255, Math.round(gradRgb[i * 3 + 2] * shade + spec));
      out[i * 4 + 3] = a;
    }
    return sharp(out, { raw: { width: 512, height: 512, channels: 4 } }).png().toBuffer();
  }

  const variantConfigs = [
    {
      id: 'obsidian-gold',
      bgSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512">
        <defs>
          <radialGradient id="bg" cx="50%" cy="46%" r="68%">
            <stop offset="0%" stop-color="#131418"/><stop offset="65%" stop-color="#0a0b0e"/><stop offset="100%" stop-color="#060709"/>
          </radialGradient>
          <linearGradient id="gf" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#8b6229"/><stop offset="32%" stop-color="#f2d5b3"/><stop offset="55%" stop-color="#be8c5e"/><stop offset="82%" stop-color="#fbe6cc"/><stop offset="100%" stop-color="#7c5328"/>
          </linearGradient>
        </defs>
        <rect x="24" y="24" width="464" height="464" rx="112" fill="url(#bg)" stroke="#26282e" stroke-width="3"/>
        <rect x="38" y="38" width="436" height="436" rx="98" fill="none" stroke="url(#gf)" stroke-width="2.2" opacity="0.42"/>
      </svg>`,
      useOriginalVortex: true,
    },
    {
      id: 'piano-black-gold',
      bgSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512">
        <defs><linearGradient id="gf" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stop-color="#916823"/><stop offset="50%" stop-color="#f5df9f"/><stop offset="100%" stop-color="#875f1f"/></linearGradient></defs>
        <rect x="24" y="24" width="464" height="464" rx="112" fill="#07080a" stroke="url(#gf)" stroke-width="5"/>
      </svg>`,
      useOriginalVortex: true,
    },
    {
      id: 'burgundy-double-bezel',
      bgSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512">
        <defs>
          <radialGradient id="bg" cx="50%" cy="38%" r="68%"><stop offset="0%" stop-color="#4e0c17"/><stop offset="55%" stop-color="#28050b"/><stop offset="100%" stop-color="#120306"/></radialGradient>
          <linearGradient id="gf" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stop-color="#916823"/><stop offset="50%" stop-color="#f5df9f"/><stop offset="100%" stop-color="#875f1f"/></linearGradient>
        </defs>
        <rect x="24" y="24" width="464" height="464" rx="112" fill="url(#bg)" stroke="url(#gf)" stroke-width="6"/>
        <rect x="42" y="42" width="428" height="428" rx="94" fill="none" stroke="url(#gf)" stroke-width="2.5" opacity="0.7"/>
      </svg>`,
      useOriginalVortex: true,
    },
    {
      id: 'ivory-bordeaux',
      bgSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512">
        <defs><linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#faf1e1"/><stop offset="52%" stop-color="#eeddc0"/><stop offset="100%" stop-color="#ddc29c"/></linearGradient></defs>
        <rect x="24" y="24" width="464" height="464" rx="112" fill="url(#bg)" stroke="#bfa074" stroke-width="4"/>
      </svg>`,
      tint: [['0%', '#8b1a28'], ['50%', '#520a12'], ['100%', '#2d0408']],
    },
    {
      id: 'champagne-silk',
      bgSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512">
        <defs><linearGradient id="bg" x1="10%" y1="0%" x2="90%" y2="100%"><stop offset="0%" stop-color="#f7e4ca"/><stop offset="50%" stop-color="#dfc09b"/><stop offset="100%" stop-color="#c69e75"/></linearGradient></defs>
        <rect x="24" y="24" width="464" height="464" rx="112" fill="url(#bg)" stroke="#fff3e2" stroke-width="4"/>
      </svg>`,
      tint: [['0%', '#6e472b'], ['50%', '#492d19'], ['100%', '#855836']],
    },
    {
      id: 'ruby-crystal',
      bgSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512">
        <defs>
          <radialGradient id="bg" cx="40%" cy="32%" r="72%"><stop offset="0%" stop-color="#b80d24"/><stop offset="55%" stop-color="#6e0412"/><stop offset="100%" stop-color="#330107"/></radialGradient>
          <linearGradient id="gf" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stop-color="#916823"/><stop offset="50%" stop-color="#fff0c2"/><stop offset="100%" stop-color="#875f1f"/></linearGradient>
        </defs>
        <rect x="24" y="24" width="464" height="464" rx="112" fill="url(#bg)" stroke="url(#gf)" stroke-width="5"/>
      </svg>`,
      tint: [['0%', '#fff1cc'], ['45%', '#dfb464'], ['100%', '#f6dc9c']],
    },
    {
      id: 'pearl-diamond-gold',
      bgSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512">
        <defs><linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#ffffff"/><stop offset="60%" stop-color="#f7f0e6"/><stop offset="100%" stop-color="#e8d8c3"/></linearGradient></defs>
        <rect x="24" y="24" width="464" height="464" rx="112" fill="url(#bg)" stroke="#d8b878" stroke-width="4"/>
      </svg>`,
      tint: [['0%', '#dca96c'], ['50%', '#9e6d38'], ['100%', '#e5ba82']],
    },
    {
      id: 'gold-coin-medallion',
      bgSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512">
        <defs><linearGradient id="bg" x1="15%" y1="10%" x2="85%" y2="90%"><stop offset="0%" stop-color="#f4d88c"/><stop offset="40%" stop-color="#cda14f"/><stop offset="72%" stop-color="#ebd189"/><stop offset="100%" stop-color="#966c27"/></linearGradient></defs>
        <rect x="24" y="24" width="464" height="464" rx="112" fill="url(#bg)" stroke="#fff2c6" stroke-width="4"/>
      </svg>`,
      tint: [['0%', '#23190b'], ['50%', '#120d05'], ['100%', '#33240f']],
    },
    {
      id: 'ruby-pave-couture',
      bgSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512">
        <defs>
          <radialGradient id="bg" cx="42%" cy="35%" r="70%"><stop offset="0%" stop-color="#9e081d"/><stop offset="58%" stop-color="#58020e"/><stop offset="100%" stop-color="#240005"/></radialGradient>
          <linearGradient id="gf" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stop-color="#9e742b"/><stop offset="50%" stop-color="#fff4d4"/><stop offset="100%" stop-color="#8b6220"/></linearGradient>
        </defs>
        <rect x="24" y="24" width="464" height="464" rx="112" fill="url(#bg)" stroke="url(#gf)" stroke-width="8"/>
        <rect x="38" y="38" width="436" height="436" rx="98" fill="none" stroke="#ffffff" stroke-width="2" stroke-dasharray="4 7" opacity="0.75"/>
      </svg>`,
      tint: [['0%', '#fff4d8'], ['45%', '#deb468'], ['100%', '#fbe5b2']],
    },
    {
      id: 'pearl-pave-couture',
      bgSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512">
        <defs>
          <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#fffdf9"/><stop offset="58%" stop-color="#f5ece0"/><stop offset="100%" stop-color="#e5d4be"/></linearGradient>
          <linearGradient id="gf" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stop-color="#a67a32"/><stop offset="50%" stop-color="#fff3d1"/><stop offset="100%" stop-color="#916823"/></linearGradient>
        </defs>
        <rect x="24" y="24" width="464" height="464" rx="112" fill="url(#bg)" stroke="url(#gf)" stroke-width="8"/>
        <rect x="38" y="38" width="436" height="436" rx="98" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-dasharray="4 7" opacity="0.9"/>
      </svg>`,
      tint: [['0%', '#d8a467'], ['50%', '#9a6834'], ['100%', '#e7b980']],
    },
  ];

  for (const v of variantConfigs) {
    const dir = path.join(SOCIAL_DIR, v.id);
    await fs.mkdir(dir, { recursive: true });
    const glyphLayer = v.useOriginalVortex ? scaledVortex : await makeTintedVortex(v.tint);

    const finalPng = await sharp(Buffer.from(v.bgSvg))
      .composite([
        { input: shadowBuf, top: 7, left: 0, blend: 'over' },
        { input: glyphLayer, top: 0, left: 0, blend: 'over' },
      ])
      .png()
      .toBuffer();

    await fs.writeFile(path.join(dir, 'ai.png'), finalPng);
    await sharp(finalPng).webp({ quality: 94, alphaQuality: 100 }).toFile(path.join(dir, 'ai.webp'));

    const svgWithBg = v.bgSvg.replace(
      '</svg>',
      `<g transform="translate(36 36) scale(0.86)">${bladesMarkup
        .replace(/url\(#vortexBronze\)/g, v.tint ? v.tint[1][1] : '#c89566')
        .replace(/url\(#vortexRim\)/g, '#fbe6cc')}</g></svg>`
    );
    await fs.writeFile(path.join(dir, 'ai.svg'), svgWithBg, 'utf8');
  }
}

// ---------------------------------------------------------------------------
// 2. POURED 24K LIQUID-GOLD 3D PIN & ORGANIC OBSIDIAN-GOLD STREET NETWORK MAP
// ---------------------------------------------------------------------------
function getLiquidGoldPinSvg({ standalone = false } = {}) {
  const inner = `
    <defs>
      <linearGradient id="pinBodyGold" x1="14%" y1="4%" x2="86%" y2="96%">
        <stop offset="0%" stop-color="#221504"/>
        <stop offset="16%" stop-color="#8b5e1a"/>
        <stop offset="34%" stop-color="#e5b95c"/>
        <stop offset="50%" stop-color="#fff4ca"/>
        <stop offset="68%" stop-color="#9e6d20"/>
        <stop offset="86%" stop-color="#4d3108"/>
        <stop offset="100%" stop-color="#fce094"/>
      </linearGradient>
      <radialGradient id="pinCrownObsidian" cx="42%" cy="19%" r="44%">
        <stop offset="0%" stop-color="#070502"/>
        <stop offset="58%" stop-color="#191004"/>
        <stop offset="84%" stop-color="#5e3d0e" stop-opacity="0.72"/>
        <stop offset="100%" stop-color="#b8842d" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="pinLiquidSpecular" x1="25%" y1="5%" x2="92%" y2="78%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="38%" stop-color="#fff8dc"/>
        <stop offset="72%" stop-color="#ebb95a"/>
        <stop offset="100%" stop-color="#8b5e18" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="pinTorusBevel" x1="78%" y1="14%" x2="22%" y2="88%">
        <stop offset="0%" stop-color="#140c03"/>
        <stop offset="40%" stop-color="#6e4812"/>
        <stop offset="75%" stop-color="#f5d584"/>
        <stop offset="100%" stop-color="#fffbe6"/>
      </linearGradient>
      <radialGradient id="pinGroundGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#ffd97d" stop-opacity="0.62"/>
        <stop offset="42%" stop-color="#c48a29" stop-opacity="0.24"/>
        <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
      </radialGradient>
      <filter id="liquidSoft" x="-15%" y="-15%" width="130%" height="130%">
        <feGaussianBlur stdDeviation="3.2"/>
      </filter>
      <filter id="liquidFine" x="-10%" y="-10%" width="120%" height="120%">
        <feGaussianBlur stdDeviation="1.4"/>
      </filter>
    </defs>

    <!-- Warm golden ground pool + contact shadow -->
    <ellipse cx="256" cy="468" rx="96" ry="25" fill="url(#pinGroundGlow)"/>
    <ellipse cx="256" cy="468" rx="32" ry="8" fill="rgba(0,0,0,0.82)"/>

    <!-- Sculpted Teardrop Body with Hollow Torus Hole -->
    <path fill-rule="evenodd" d="
      M 256 46
      C 338 46 400 108 400 188
      C 400 264 318 364 262 458
      C 259 463 253 463 250 458
      C 194 364 112 264 112 188
      C 112 108 174 46 256 46 Z
      M 256 124
      A 64 64 0 1 0 256 252
      A 64 64 0 1 0 256 124 Z
    " fill="url(#pinBodyGold)" stroke="#3e2708" stroke-width="1.8"/>

    <clipPath id="pinClip">
      <path fill-rule="evenodd" d="
        M 256 46
        C 338 46 400 108 400 188
        C 400 264 318 364 262 458
        C 259 463 253 463 250 458
        C 194 364 112 264 112 188
        C 112 108 174 46 256 46 Z
        M 256 124
        A 64 64 0 1 0 256 252
        A 64 64 0 1 0 256 124 Z
      "/>
    </clipPath>

    <g clip-path="url(#pinClip)">
      <!-- Smooth liquid obsidian dome reflection on upper crown -->
      <ellipse cx="236" cy="96" rx="118" ry="66" transform="rotate(-12 236 96)" fill="url(#pinCrownObsidian)" filter="url(#liquidSoft)"/>

      <!-- Molten white-champagne studio softbox crescent wrapping upper-right cheek -->
      <path d="M 244 64 C 322 64 384 118 388 198 C 368 144 318 110 256 110 C 222 110 194 120 176 138 C 188 92 214 64 244 64 Z"
            fill="url(#pinLiquidSpecular)" filter="url(#liquidFine)"/>

      <!-- Smooth organic liquid-metal reflections flowing down lower cone -->
      <g filter="url(#liquidSoft)">
        <path d="M 142 212 C 168 296 212 378 252 456 L 242 456 C 192 374 146 292 126 204 Z" fill="#1b1003" opacity="0.82"/>
        <path d="M 370 212 C 344 296 300 378 260 456 L 270 456 C 320 374 366 292 386 204 Z" fill="#1b1003" opacity="0.78"/>
        <path d="M 218 262 C 232 338 245 404 254 458 L 246 458 C 232 400 212 334 196 256 Z" fill="#2b1a05" opacity="0.72"/>
        <path d="M 294 262 C 280 338 267 404 258 458 L 266 458 C 280 400 300 334 316 256 Z" fill="#2b1a05" opacity="0.72"/>
      </g>

      <!-- Crisp liquid-gold specular filaments converging to the tip -->
      <g filter="url(#liquidFine)">
        <path d="M 120 166 C 122 238 176 332 252 456 L 245 456 C 166 330 112 234 114 160 Z" fill="#ffe9a6" opacity="0.82"/>
        <path d="M 178 244 C 208 326 234 396 253 458 L 249 458 C 226 394 196 324 166 238 Z" fill="#fff6d1" opacity="0.88"/>
        <path d="M 251 266 L 256 460 L 261 266 Z" fill="#fff9e2" opacity="0.92"/>
        <path d="M 334 244 C 304 326 278 396 259 458 L 263 458 C 286 394 316 324 346 238 Z" fill="#fff3c4" opacity="0.86"/>
      </g>
    </g>

    <!-- 3D Inner Ring Bevel + Rim Catchlights -->
    <circle cx="256" cy="188" r="65.5" fill="none" stroke="url(#pinTorusBevel)" stroke-width="8"/>
    <path d="M 198 218 A 65.5 65.5 0 0 0 316 214" fill="none" stroke="#fffbe6" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M 152 108 A 144 144 0 0 1 364 114" fill="none" stroke="#fff6d4" stroke-width="2" stroke-linecap="round" opacity="0.65"/>
  `;

  if (standalone) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">${inner}</svg>`;
  }
  return inner;
}

async function buildGoldMapAssets() {
  const pinSvg = getLiquidGoldPinSvg({ standalone: true });
  await fs.writeFile(path.join(MAPS_DIR, 'gold-pin-3d.svg'), pinSvg, 'utf8');
  const pinPng = await sharp(Buffer.from(pinSvg)).png().toBuffer();
  await fs.writeFile(path.join(MAPS_DIR, 'gold-pin-3d.png'), pinPng);
  await sharp(pinPng).webp({ quality: 95, alphaQuality: 100 }).toFile(path.join(MAPS_DIR, 'gold-pin-3d.webp'));

  const W = 1200;
  const H = 680;

  // Full interconnected organic golden street network stretching edge-to-edge (no floating line stubs!)
  const streetsSharpSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <defs>
      <radialGradient id="obsidianSurface" cx="50%" cy="56%" r="72%">
        <stop offset="0%" stop-color="#1a140c"/>
        <stop offset="48%" stop-color="#0c0a07"/>
        <stop offset="100%" stop-color="#030302"/>
      </radialGradient>
      <linearGradient id="goldArtery" x1="15%" y1="100%" x2="85%" y2="0%">
        <stop offset="0%" stop-color="#f6cf73"/>
        <stop offset="35%" stop-color="#d7a246"/>
        <stop offset="62%" stop-color="#fde5a4"/>
        <stop offset="86%" stop-color="#9e6d20"/>
        <stop offset="100%" stop-color="#4e330b"/>
      </linearGradient>
      <linearGradient id="goldStreet" x1="0%" y1="100%" x2="90%" y2="5%">
        <stop offset="0%" stop-color="#e8bc61"/>
        <stop offset="48%" stop-color="#c38f37"/>
        <stop offset="82%" stop-color="#845a1a"/>
        <stop offset="100%" stop-color="#3c2708"/>
      </linearGradient>
      <filter id="goldBloom" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="6" result="blur"/>
        <feMerge>
          <feMergeNode in="blur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>

    <rect width="${W}" height="${H}" fill="url(#obsidianSurface)"/>

    <g stroke-linecap="round" stroke-linejoin="round" fill="none">
      <!-- Warm Golden Street Glow -->
      <g opacity="0.34" filter="url(#goldBloom)">
        <path d="M 835 710 C 745 585 658 492 600 428 C 534 356 492 268 538 158 C 572 82 612 32 638 -30" stroke="#eab956" stroke-width="24"/>
        <path d="M -40 438 C 195 388 395 348 538 320 C 735 282 955 245 1245 200" stroke="#eab956" stroke-width="19"/>
        <path d="M 600 428 C 755 412 945 392 1245 366" stroke="#d9a443" stroke-width="14"/>
        <path d="M -40 568 C 215 512 428 468 600 428" stroke="#d9a443" stroke-width="13"/>
      </g>

      <!-- Full Edge-to-Edge Interconnected Warsaw Praga Street Web -->
      <g stroke="url(#goldStreet)" stroke-width="4.2" opacity="0.9">
        <!-- Longitudinal streets spanning full canvas -->
        <path d="M -30 690 C 95 575 215 462 325 352 C 415 262 478 155 518 -20"/>
        <path d="M 115 710 C 235 588 348 472 442 342 C 492 272 522 185 568 -20"/>
        <path d="M 295 710 C 398 595 495 488 562 378 C 618 286 652 178 692 -20"/>
        <path d="M 485 710 C 555 612 618 525 664 504 C 728 474 758 388 798 312 C 835 242 868 128 898 -20"/>
        <path d="M 668 710 C 718 625 758 552 798 482 C 848 395 885 312 948 168 C 982 90 1012 22 1035 -20"/>
        <path d="M 1015 710 C 942 595 878 492 824 402 C 772 315 748 228 765 95 C 774 32 785 -10 792 -25"/>
        <path d="M 1195 680 C 1095 565 1005 458 928 362 C 868 286 838 205 852 78"/>

        <!-- Cross-town interconnected boulevards & organic curved block connectors -->
        <path d="M -40 652 C 235 592 485 538 718 500 C 910 468 1080 452 1240 442"/>
        <path d="M -40 502 C 185 456 382 414 562 378 C 775 336 995 304 1240 282"/>
        <path d="M -40 362 C 215 322 448 282 658 248 C 858 216 1045 192 1240 168"/>
        <path d="M -40 274 C 245 242 495 212 742 180 C 935 154 1095 136 1240 120"/>
        <path d="M -40 198 C 265 172 545 146 815 118 C 985 100 1125 88 1240 76"/>

        <!-- Organic curved Praga block subdivisions -->
        <path d="M 212 622 C 248 566 278 518 308 468 C 325 440 365 426 424 406"/>
        <path d="M 412 582 C 446 534 476 492 505 449"/>
        <path d="M 745 415 C 775 458 806 502 842 558 C 868 598 912 648 958 710"/>
        <path d="M 902 396 C 935 448 968 502 1005 564 C 1038 618 1072 668 1105 710"/>
        <path d="M 622 304 C 658 352 690 386 722 418"/>
        <path d="M 1052 382 C 1088 426 1128 472 1175 526 L 1240 598"/>
      </g>

      <!-- Medium Collector Streets -->
      <g stroke="url(#goldStreet)" stroke-width="6.8" opacity="0.95">
        <path d="M 600 428 C 755 412 945 392 1245 366"/>
        <path d="M -40 568 C 215 512 428 468 600 428"/>
        <path d="M 664 504 C 845 488 1035 478 1245 474"/>
      </g>

      <!-- Primary Molten-Gold Arteries: ul. Targowa & al. Solidarności -->
      <g stroke="url(#goldArtery)">
        <path d="M 835 710 C 745 585 658 492 600 428 C 534 356 492 268 538 158 C 572 82 612 32 638 -30" stroke-width="13.5"/>
        <path d="M 854 710 C 762 582 674 488 616 424 C 550 352 508 265 552 158 C 584 82 624 32 650 -30" stroke-width="5.5" opacity="0.85"/>
        <path d="M -40 438 C 195 388 395 348 538 320 C 735 282 955 245 1245 200" stroke-width="10.5"/>
      </g>

      <path d="M 835 710 C 745 585 658 492 600 428 C 534 356 492 268 538 158" stroke="#fff4c8" stroke-width="2.2" opacity="0.76"/>
      <path d="M -40 438 C 195 388 395 348 538 320 C 735 282 955 245 1245 200" stroke="#ffeab2" stroke-width="1.8" opacity="0.58"/>
    </g>
  </svg>`;

  const sharpMapBuf = await sharp(Buffer.from(streetsSharpSvg)).png().toBuffer();
  const blurredMapBuf = await sharp(sharpMapBuf).blur(7).png().toBuffer();

  const dofMaskSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <defs>
      <linearGradient id="dof" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.96"/>
        <stop offset="30%" stop-color="#ffffff" stop-opacity="0.52"/>
        <stop offset="54%" stop-color="#ffffff" stop-opacity="0"/>
        <stop offset="78%" stop-color="#ffffff" stop-opacity="0.06"/>
        <stop offset="100%" stop-color="#ffffff" stop-opacity="0.65"/>
      </linearGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#dof)"/>
  </svg>`;
  const dofOverlay = await sharp(blurredMapBuf)
    .composite([{ input: Buffer.from(dofMaskSvg), blend: 'dest-in' }])
    .png()
    .toBuffer();

  const pinOverlaySvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <defs>
      <linearGradient id="topHorizonFade" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#030302" stop-opacity="0.95"/>
        <stop offset="28%" stop-color="#050403" stop-opacity="0.58"/>
        <stop offset="56%" stop-color="#000000" stop-opacity="0"/>
        <stop offset="100%" stop-color="#030302" stop-opacity="0.48"/>
      </linearGradient>
      <linearGradient id="plaqueBorder" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#f6dc99"/>
        <stop offset="50%" stop-color="#b8842d"/>
        <stop offset="100%" stop-color="#f5d78c"/>
      </linearGradient>
    </defs>

    <rect width="${W}" height="${H}" fill="url(#topHorizonFade)"/>

    <!-- Subtle gilded street captions -->
    <text x="698" y="575" transform="rotate(48 698 575)" fill="#f8dfa1" opacity="0.76" font-family="Inter, -apple-system, Arial, sans-serif" font-size="13" font-weight="700" letter-spacing="0.24em">UL. TARGOWA</text>
    <text x="198" y="374" transform="rotate(-11 198 374)" fill="#e5be72" opacity="0.58" font-family="Inter, -apple-system, Arial, sans-serif" font-size="11.5" font-weight="600" letter-spacing="0.2em">AL. SOLIDARNOŚCI · METRO</text>
    <text x="858" y="392" transform="rotate(-5 858 392)" fill="#e5be72" opacity="0.58" font-family="Inter, -apple-system, Arial, sans-serif" font-size="11.5" font-weight="600" letter-spacing="0.2em">UL. ZĄBKOWSKA</text>

    <!-- Golden ripple rings around Targowa 44 (600, 428) -->
    <ellipse cx="600" cy="428" rx="64" ry="22" fill="none" stroke="#f7d586" stroke-width="1.6" opacity="0.5"/>
    <ellipse cx="600" cy="428" rx="112" ry="38" fill="none" stroke="#d8a243" stroke-width="1.1" opacity="0.28"/>

    <!-- Centerpiece 3D Poured Liquid-Gold Pin anchored at (600, 428) -->
    <g transform="translate(414, 92) scale(0.726)">
      ${getLiquidGoldPinSvg({ standalone: false })}
    </g>

    <!-- Discreet Obsidian & Gold Address Plaque -->
    <g transform="translate(44, 536)">
      <rect x="0" y="0" width="438" height="102" rx="20" fill="rgba(10, 9, 8, 0.88)" stroke="url(#plaqueBorder)" stroke-width="1.6"/>
      <text x="26" y="32" fill="#e9c46a" font-family="Inter, -apple-system, Arial, sans-serif" font-size="11" font-weight="700" letter-spacing="0.22em">BM CLINIC · LOKALIZACJA GABINETÓW</text>
      <text x="26" y="62" fill="#fdf8ee" font-family="Georgia, 'Times New Roman', serif" font-size="23" font-weight="600">ul. Targowa 44, Warszawa</text>
      <text x="26" y="85" fill="#c9bfa8" font-family="Inter, -apple-system, Arial, sans-serif" font-size="12.5" font-weight="500">Bezpłatny parking dla pacjentów  ·  Metro Dworzec Wileński (4 min)</text>
    </g>
  </svg>`;

  const finalMapPng = await sharp(sharpMapBuf)
    .composite([
      { input: dofOverlay, blend: 'over' },
      { input: Buffer.from(pinOverlaySvg), blend: 'over' },
    ])
    .png()
    .toBuffer();

  await fs.writeFile(path.join(MAPS_DIR, 'targowa-44-obsidian-gold.png'), finalMapPng);
  await sharp(finalMapPng)
    .webp({ quality: 93 })
    .toFile(path.join(MAPS_DIR, 'targowa-44-obsidian-gold.webp'));
}

await buildAiVortexAssets();
await buildGoldMapAssets();
console.log('✓ Polished both AI Spiral Vortex icons (0 background noise) and 24k Liquid-Gold Map');
