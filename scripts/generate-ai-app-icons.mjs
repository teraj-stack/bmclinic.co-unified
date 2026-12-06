import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'public', 'brand', 'ai-app-icons');

export const AI_APPS = [
  { id: 'antigravity', name: 'Antigravity' },
  { id: 'gemini', name: 'Gemini' },
  { id: 'google-cloud', name: 'Google Cloud' },
];

export const STYLES = [
  { id: 'obsidian-gold', name: 'Obsydian & Szczotkowane Złoto' },
  { id: 'burgundy-double-bezel', name: 'Burgund & Podwójne Złoto' },
  { id: 'piano-black-gold', name: 'Czarny Lakier & Złota Obwódka' },
  { id: 'ivory-bordeaux', name: 'Kremowa Perła & Bordo' },
  { id: 'champagne-silk', name: 'Szampański Jedwab 3D' },
  { id: 'ruby-crystal', name: 'Rubinowy Kryształ & Diamenty' },
  { id: 'pearl-diamond-gold', name: 'Perła, Diamenty & Złoto' },
  { id: 'gold-coin-medallion', name: 'Złoty Medalion 3D' },
];

function diamondStone(cx, cy, r) {
  const ir = (r * 0.56).toFixed(1);
  return `<g transform="translate(${cx.toFixed(1)},${cy.toFixed(1)})">
    <circle r="${r.toFixed(1)}" fill="url(#diamondCut)" stroke="#7c561a" stroke-width="0.9"/>
    <polygon points="0,${-r * 0.86} ${r * 0.62},${-r * 0.62} ${r * 0.86},0 ${r * 0.62},${r * 0.62} 0,${r * 0.86} ${-r * 0.62},${r * 0.62} ${-r * 0.86},0 ${-r * 0.62},${-r * 0.62}" fill="none" stroke="#b9d6f4" stroke-width="0.65" opacity="0.85"/>
    <polygon points="0,${-ir} ${ir},0 0,${ir} ${-ir},0" fill="#ffffff" opacity="0.9"/>
    <circle cx="${(-r * 0.25).toFixed(1)}" cy="${(-r * 0.28).toFixed(1)}" r="${(r * 0.22).toFixed(1)}" fill="#ffffff"/>
  </g>`;
}

function squircleDiamondRing() {
  // Place faceted diamonds along a rounded-rect path (x,y in 36..476, corner r=100)
  const pts = [];
  const step = 20;
  for (let x = 136; x <= 376; x += step) {
    pts.push([x, 36]);
    pts.push([x, 476]);
  }
  for (let y = 136; y <= 376; y += step) {
    pts.push([36, y]);
    pts.push([476, y]);
  }
  // 4 rounded corners (cx, cy, startAngle)
  const corners = [
    [136, 136, Math.PI, 1.5 * Math.PI],
    [376, 136, 1.5 * Math.PI, 2 * Math.PI],
    [376, 376, 0, 0.5 * Math.PI],
    [136, 376, 0.5 * Math.PI, Math.PI],
  ];
  for (const [cx, cy, a0, a1] of corners) {
    for (let i = 1; i <= 7; i++) {
      const a = a0 + ((a1 - a0) * i) / 8;
      pts.push([cx + 100 * Math.cos(a), cy + 100 * Math.sin(a)]);
    }
  }
  return pts.map(([x, y]) => diamondStone(x, y, 6.3)).join('');
}

function glyphDiamondAccents(appId) {
  let coords = [];
  if (appId === 'antigravity') {
    coords = [
      [256, 130, 6.2], [234, 182, 5.4], [278, 182, 5.4],
      [212, 234, 5.4], [300, 234, 5.4], [190, 286, 5.4], [322, 286, 5.4],
      [168, 336, 5.2], [344, 336, 5.2],
      [158, 322, 4.4], [206, 338, 4.6], [256, 344, 5.2], [306, 338, 4.6], [354, 322, 4.4],
    ];
  } else if (appId === 'gemini') {
    coords = [
      [256, 142, 5.8], [256, 370, 5.8], [142, 256, 5.8], [370, 256, 5.8],
      [256, 256, 8.2], [220, 220, 5.0], [292, 220, 5.0], [220, 292, 5.0], [292, 292, 5.0],
      [358, 156, 4.8],
    ];
  } else {
    // google-cloud
    coords = [
      [246, 148, 5.6], [192, 162, 5.2], [298, 170, 5.2],
      [148, 206, 5.0], [342, 218, 5.0], [104, 268, 5.2], [392, 268, 5.2],
      [126, 326, 5.0], [186, 344, 5.0], [256, 344, 5.2], [326, 344, 5.0], [382, 320, 5.0],
    ];
  }
  return coords.map(([x, y, r]) => diamondStone(x, y, r)).join('');
}

function buildGlyphMarkup(appId, fillPaint, strokePaint, strokeW = 0) {
  const s = strokePaint ? `stroke="${strokePaint}" stroke-width="${strokeW}" stroke-linejoin="round" stroke-linecap="round"` : '';
  switch (appId) {
    case 'antigravity':
      return `
        <path d="M256 108 L368 358 L322 358 L294 294 L218 294 L190 358 L144 358 Z M256 184 L231 254 L281 254 Z" fill="${fillPaint}" fill-rule="evenodd" ${s}/>
        <path d="M138 308 C186 352 326 352 374 308" fill="none" stroke="${strokePaint || fillPaint}" stroke-width="${Math.max(10, strokeW + 7)}" stroke-linecap="round"/>
      `;
    case 'gemini':
      return `
        <path d="M256 104 C264 196 316 248 408 256 C316 264 264 316 256 408 C248 316 196 264 104 256 C196 248 248 196 256 104 Z" fill="${fillPaint}" ${s}/>
        <path d="M358 122 C361 142 372 153 392 156 C372 159 361 170 358 190 C355 170 344 159 324 156 C344 153 355 142 358 122 Z" fill="${fillPaint}" ${s}/>
      `;
    case 'google-cloud':
      return `
        <path d="M332 204 C318 156 274 124 224 128 C174 132 134 170 128 220 C96 230 76 260 80 294 C84 334 118 364 158 364 L344 364 C388 364 424 328 424 284 C424 242 384 206 332 204 Z M342 324 L162 324 C140 324 122 308 120 286 C118 264 134 246 156 244 L166 243 L168 232 C172 192 206 164 246 168 C278 171 304 196 308 228 L310 242 L324 242 C360 242 384 260 384 284 C384 306 366 324 342 324 Z" fill="${fillPaint}" fill-rule="evenodd" ${s}/>
      `;
    default:
      return '';
  }
}

function sparkleStar(cx, cy, size, opacity = 0.94) {
  const s = size;
  return `<g transform="translate(${cx},${cy})" opacity="${opacity}">
    <path d="M0,${-s} L${s * 0.18},${-s * 0.18} L${s},0 L${s * 0.18},${s * 0.18} L0,${s} L${-s * 0.18},${s * 0.18} L${-s},0 L${-s * 0.18},${-s * 0.18} Z" fill="#ffffff"/>
    <circle cx="0" cy="0" r="${s * 0.24}" fill="#fff7dc"/>
  </g>`;
}

function buildSvg(styleId, appId) {
  const defs = `<defs>
    <radialGradient id="diamondCut" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="45%" stop-color="#eaf3ff"/>
      <stop offset="80%" stop-color="#b8cce2"/>
      <stop offset="100%" stop-color="#7c8ea3"/>
    </radialGradient>
    <linearGradient id="goldFrame" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fff4d2"/>
      <stop offset="30%" stop-color="#e4be74"/>
      <stop offset="65%" stop-color="#b48332"/>
      <stop offset="100%" stop-color="#ffe7ad"/>
    </linearGradient>
    <linearGradient id="goldRich" x1="15%" y1="0%" x2="85%" y2="100%">
      <stop offset="0%" stop-color="#fff0c1"/>
      <stop offset="40%" stop-color="#dbb05e"/>
      <stop offset="75%" stop-color="#9b6e24"/>
      <stop offset="100%" stop-color="#f7da92"/>
    </linearGradient>
    <linearGradient id="pearlLight" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="55%" stop-color="#f8eedb"/>
      <stop offset="100%" stop-color="#dfc79c"/>
    </linearGradient>
    <linearGradient id="rubyFacet1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ea1c38"/>
      <stop offset="50%" stop-color="#9a0518"/>
      <stop offset="100%" stop-color="#480108"/>
    </linearGradient>
    <linearGradient id="porcelainBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fffdfa"/>
      <stop offset="55%" stop-color="#f7efe4"/>
      <stop offset="100%" stop-color="#e9dbc8"/>
    </linearGradient>
    <linearGradient id="obsidianBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#22252b"/>
      <stop offset="55%" stop-color="#111317"/>
      <stop offset="100%" stop-color="#07080a"/>
    </linearGradient>
    <linearGradient id="burgundyBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#5d1122"/>
      <stop offset="55%" stop-color="#3b0813"/>
      <stop offset="100%" stop-color="#200309"/>
    </linearGradient>
    <linearGradient id="champagneBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f9f0e2"/>
      <stop offset="50%" stop-color="#ead7ba"/>
      <stop offset="100%" stop-color="#d5b88f"/>
    </linearGradient>
    <linearGradient id="goldCoinBg" x1="10%" y1="0%" x2="90%" y2="100%">
      <stop offset="0%" stop-color="#fff2bd"/>
      <stop offset="45%" stop-color="#dfaf52"/>
      <stop offset="100%" stop-color="#a27121"/>
    </linearGradient>
    <clipPath id="squircleClip"><rect x="28" y="28" width="456" height="456" rx="108"/></clipPath>
  </defs>`;

  if (styleId === 'ruby-crystal') {
    const shadow = `<g transform="translate(0,8)" opacity="0.62">${buildGlyphMarkup(appId, '#290004', '#290004', 2)}</g>`;
    const glyph = buildGlyphMarkup(appId, 'url(#pearlLight)', 'url(#goldFrame)', 7);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">${defs}
      <g clip-path="url(#squircleClip)">
        <rect x="28" y="28" width="456" height="456" rx="108" fill="url(#rubyFacet1)"/>
        <polygon points="28,28 180,28 256,145 120,180" fill="#ff4d63" opacity="0.44"/>
        <polygon points="180,28 340,28 256,145" fill="#c90c27" opacity="0.52"/>
        <polygon points="340,28 484,28 392,175 256,145" fill="#700210" opacity="0.62"/>
        <polygon points="28,180 120,180 140,295 28,330" fill="#ff2945" opacity="0.32"/>
        <polygon points="120,180 256,145 256,265 140,295" fill="#8e0516" opacity="0.48"/>
        <polygon points="256,145 392,175 372,295 256,265" fill="#d91431" opacity="0.42"/>
        <polygon points="392,175 484,180 484,335 372,295" fill="#52010a" opacity="0.64"/>
        <polygon points="28,330 140,295 256,375 180,484 28,484" fill="#7a0413" opacity="0.65"/>
        <polygon points="140,295 256,265 372,295 256,375" fill="#ff667a" opacity="0.26"/>
        <polygon points="372,295 484,335 484,484 335,484 256,375" fill="#a80920" opacity="0.50"/>
        <polygon points="180,484 256,375 335,484" fill="#ff3b56" opacity="0.34"/>
      </g>
      <rect x="28" y="28" width="456" height="456" rx="108" fill="none" stroke="url(#goldFrame)" stroke-width="20"/>
      <rect x="44" y="44" width="424" height="424" rx="92" fill="none" stroke="#855a1c" stroke-width="2" opacity="0.7"/>
      ${squircleDiamondRing()}
      ${shadow}
      ${glyph}
      ${glyphDiamondAccents(appId)}
      ${sparkleStar(86, 86, 26, 0.98)}
      ${sparkleStar(426, 224, 22, 0.94)}
      ${sparkleStar(96, 408, 22, 0.92)}
      ${sparkleStar(412, 412, 16, 0.88)}
    </svg>`;
  }

  if (styleId === 'pearl-diamond-gold') {
    const shadow = `<g transform="translate(0,8)" opacity="0.26">${buildGlyphMarkup(appId, '#8b6830', '#8b6830', 2)}</g>`;
    const glyph = buildGlyphMarkup(appId, 'url(#pearlLight)', 'url(#goldRich)', 8);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">${defs}
      <rect x="24" y="24" width="464" height="464" rx="112" fill="url(#porcelainBg)" stroke="#e4d6c1" stroke-width="4"/>
      <rect x="42" y="42" width="428" height="428" rx="94" fill="none" stroke="url(#goldFrame)" stroke-width="4" opacity="0.55"/>
      ${shadow}
      ${glyph}
      ${glyphDiamondAccents(appId)}
      ${sparkleStar(102, 102, 22, 0.95)}
      ${sparkleStar(406, 392, 20, 0.92)}
      ${sparkleStar(392, 114, 15, 0.85)}
    </svg>`;
  }

  if (styleId === 'obsidian-gold') {
    const glyph = buildGlyphMarkup(appId, 'url(#goldRich)', '#f8e2ad', 3);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">${defs}
      <rect x="24" y="24" width="464" height="464" rx="112" fill="url(#obsidianBg)" stroke="url(#goldFrame)" stroke-width="8"/>
      <rect x="44" y="44" width="424" height="424" rx="92" fill="none" stroke="#d4af66" stroke-width="1.5" opacity="0.35"/>
      ${glyph}
    </svg>`;
  }

  if (styleId === 'burgundy-double-bezel') {
    const glyph = buildGlyphMarkup(appId, 'url(#goldRich)', '#f8e2ad', 3);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">${defs}
      <rect x="24" y="24" width="464" height="464" rx="112" fill="url(#burgundyBg)" stroke="url(#goldFrame)" stroke-width="10"/>
      <rect x="42" y="42" width="428" height="428" rx="94" fill="none" stroke="url(#goldFrame)" stroke-width="3" opacity="0.7"/>
      ${glyph}
    </svg>`;
  }

  if (styleId === 'piano-black-gold') {
    const glyph = buildGlyphMarkup(appId, 'url(#pearlLight)', 'url(#goldFrame)', 3);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">${defs}
      <rect x="24" y="24" width="464" height="464" rx="112" fill="#090a0d" stroke="url(#goldFrame)" stroke-width="6"/>
      <path d="M56 120 Q256 64 456 120 L456 64 Q256 24 56 64 Z" fill="#ffffff" opacity="0.06"/>
      ${glyph}
    </svg>`;
  }

  if (styleId === 'ivory-bordeaux') {
    const glyph = buildGlyphMarkup(appId, '#661224', '#8e2239', 2);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">${defs}
      <rect x="24" y="24" width="464" height="464" rx="112" fill="url(#porcelainBg)" stroke="#d9c6aa" stroke-width="5"/>
      ${glyph}
    </svg>`;
  }

  if (styleId === 'champagne-silk') {
    const glyph = buildGlyphMarkup(appId, 'url(#goldRich)', '#7f5920', 2);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">${defs}
      <rect x="24" y="24" width="464" height="464" rx="112" fill="url(#champagneBg)" stroke="url(#goldFrame)" stroke-width="6"/>
      ${glyph}
      ${sparkleStar(116, 112, 14, 0.85)}
    </svg>`;
  }

  // gold-coin-medallion
  const glyph = buildGlyphMarkup(appId, '#111214', '#111214', 0);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">${defs}
    <circle cx="256" cy="256" r="228" fill="url(#goldCoinBg)" stroke="#141416" stroke-width="10"/>
    <circle cx="256" cy="256" r="210" fill="none" stroke="#fff2ca" stroke-width="2" opacity="0.55"/>
    ${glyph}
  </svg>`;
}

async function run() {
  await fs.rm(OUT_DIR, { recursive: true, force: true });
  await fs.mkdir(OUT_DIR, { recursive: true });
  let count = 0;

  for (const style of STYLES) {
    const dir = path.join(OUT_DIR, style.id);
    await fs.mkdir(dir, { recursive: true });
    for (const app of AI_APPS) {
      const svg = buildSvg(style.id, app.id);
      const svgBuf = Buffer.from(svg, 'utf8');
      await fs.writeFile(path.join(dir, `${app.id}.svg`), svgBuf);
      await sharp(svgBuf).resize(512, 512).png({ compressionLevel: 9 }).toFile(path.join(dir, `${app.id}.png`));
      await sharp(svgBuf).resize(512, 512).webp({ quality: 92 }).toFile(path.join(dir, `${app.id}.webp`));
      count += 3;
    }
  }
  console.log(`Generated ${count} files in ${OUT_DIR}`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
