import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { execSync } from 'node:child_process';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'public', 'brand', 'social-icons');

export const SOCIAL_APPS = [
  { id: 'tiktok', name: 'TikTok', href: 'https://www.tiktok.com/@bmclinic.warszawa', internalHref: '/kontakt#kanaly', handle: '@bmclinic.warszawa', role: 'Krótkie wideo z gabinetu i edukacja' },
  { id: 'instagram', name: 'Instagram', href: 'https://www.instagram.com/bmclinic.warszawa', internalHref: '/kontakt#kanaly', handle: '@bmclinic.warszawa', role: 'Kulisy kliniki, efekty i realizacje' },
  { id: 'facebook', name: 'Facebook', href: 'https://www.facebook.com/bmclinic.warszawa', internalHref: '/kontakt#kanaly', handle: 'BM Clinic Warszawa', role: 'Aktualności, wydarzenia i kontakt' },
  { id: 'pinterest', name: 'Pinterest', href: 'https://pl.pinterest.com/bmclinicwarszawa', internalHref: '/kontakt#kanaly', handle: 'BM Clinic Inspiration', role: 'Infografiki medyczne i architektura' },
  { id: 'youtube', name: 'YouTube', href: 'https://www.youtube.com/@bmclinic', internalHref: '/kontakt#kanaly', handle: 'BM Clinic TV', role: 'Rozmowy ze specjalistami i filmy 4K' },
  { id: 'whatsapp', name: 'WhatsApp', href: 'https://wa.me/48510432361', internalHref: 'https://wa.me/48510432361', handle: '+48 510 432 361', role: 'Szybka wiadomość przed wizytą' },
  { id: 'phone', name: 'Telefon', href: 'tel:+48510432361', internalHref: 'tel:+48510432361', handle: '+48 510 432 361', role: 'Bezpośrednia rejestracja (Pn–Pt 8–20)' },
  { id: 'ai', name: 'Asystent AI', href: '/bmclinics-ai', internalHref: '/bmclinics-ai', handle: 'BMClinics.ai', role: 'Asystent wizyt i kwalifikacja online' },
  { id: 'mail', name: 'Kontakt / E-mail', href: 'mailto:kontakt@bujokmedical.pl', internalHref: '/kontakt', handle: 'kontakt@bujokmedical.pl', role: 'Formularz poufny i zapytania' },
  { id: 'antigravity', name: 'Antigravity', href: '/superagent', internalHref: '/superagent', handle: 'Antigravity Agent', role: 'Autonomiczny operator AI' },
  { id: 'ai-studio', name: 'Google AI Studio', href: '/ai-studio-app', internalHref: '/ai-studio-app', handle: 'Gemini · AI Studio', role: 'Modele multimodalne Google' },
  { id: 'google-cloud', name: 'Google Cloud', href: '/funkcje-offline', internalHref: '/funkcje-offline', handle: 'GCP · KMS', role: 'Infrastruktura chmurowa' },
];

export const ICON_VARIANTS = [
  {
    id: 'obsidian-gold',
    code: '01',
    name: 'Obsydian & Szczotkowane Złoto',
    subtitle: 'Matowy grafit z metalicznym reliefem 3D',
    surfaceTone: 'dark',
  },
  {
    id: 'burgundy-double-bezel',
    code: '02',
    name: 'Burgund & Podwójne Złoto',
    subtitle: 'Głęboki aksamitny burgund i podwójna ramka',
    surfaceTone: 'dark',
  },
  {
    id: 'piano-black-gold',
    code: '03',
    name: 'Czarny Lakier & Złota Obwódka',
    subtitle: 'Połyskujący czarny lakier ze złotą linią',
    surfaceTone: 'dark',
  },
  {
    id: 'ivory-bordeaux',
    code: '04',
    name: 'Kremowa Perła & Bordo',
    subtitle: 'Satynowy krem ze znakiem w głębokim winie',
    surfaceTone: 'light',
  },
  {
    id: 'champagne-silk',
    code: '05',
    name: 'Szampański Jedwab 3D',
    subtitle: 'Płynne światło szampana i różowego złota',
    surfaceTone: 'light',
  },
  {
    id: 'ruby-crystal',
    code: '06',
    name: 'Rubinowy Kryształ & Złoto',
    subtitle: 'Fasetowany rubin ze złotym szlifem i blikiem',
    surfaceTone: 'dark',
  },
  {
    id: 'pearl-diamond-gold',
    code: '07',
    name: 'Perła & Rzeźbione Złoto',
    subtitle: 'Jasna porcelana ze złoceniem jubilerskim',
    surfaceTone: 'light',
  },
  {
    id: 'gold-coin-medallion',
    code: '08',
    name: 'Złoty Medalion Kliniki',
    subtitle: 'Szczotkowany złoty dysk o wysokim kontraście',
    surfaceTone: 'gold',
  },
  {
    id: 'ruby-pave-couture',
    code: '09',
    name: 'Rubin Jubilerski & Pavé Brylantów',
    subtitle: 'Fotorealistyczny szlif rubinu, 18k złoto i brylanty',
    surfaceTone: 'dark',
  },
  {
    id: 'pearl-pave-couture',
    code: '10',
    name: 'Kremowa Perła & Złoto z Brylantami',
    subtitle: 'Fotorealistyczna perła, wstęgi złota 18k i brylanty',
    surfaceTone: 'light',
  },
];

/**
 * Returns crisp, balanced vector shapes for each app centered on 256,256 inside a 512x512 canvas.
 * `styleMode`: 'filled' | 'outlinedGold' | 'cutoutDark'
 */
function buildAppGlyphMarkup(appId, fillPaint, strokePaint, strokeW = 0) {
  const strokeAttr = strokeW > 0 ? ` stroke="${strokePaint}" stroke-width="${strokeW}" stroke-linejoin="round" stroke-linecap="round"` : '';

  switch (appId) {
    case 'tiktok':
      return `<path d="M294 128 H254 V288 C254 316 232 338 205 338 C179 338 158 317 158 290 C158 264 179 243 205 243 C213 243 221 245 228 248 V206 C221 204 213 203 205 203 C156 203 116 242 116 291 C116 340 156 380 205 380 C254 380 294 340 294 291 V211 C314 226 339 235 366 235 V195 C327 195 294 166 294 128 Z" fill="${fillPaint}"${strokeAttr}/>`;

    case 'instagram':
      return `
        <rect x="148" y="148" width="216" height="216" rx="60" fill="none" stroke="${fillPaint}" stroke-width="24"/>
        <circle cx="256" cy="256" r="52" fill="none" stroke="${fillPaint}" stroke-width="24"/>
        <circle cx="322" cy="190" r="14" fill="${fillPaint}"/>
      `;

    case 'facebook':
      return `<path d="M280 390 V272 H320 L327 226 H280 V196 C280 182 287 170 309 170 H331 V130 C323 128 304 126 285 126 C241 126 218 152 218 192 V226 H181 V272 H218 V390 Z" fill="${fillPaint}"${strokeAttr}/>`;

    case 'pinterest':
      return `<path d="M261 128 C184 128 144 181 144 231 C144 259 156 286 180 295 C184 297 188 295 189 291 C190 288 192 277 193 273 C194 268 193 266 190 262 C182 252 178 238 178 223 C178 179 211 153 257 153 C296 153 321 178 321 215 C321 259 300 292 271 292 C255 292 243 279 247 263 C252 243 261 220 261 206 C261 193 253 182 238 182 C221 182 207 200 207 224 C207 239 212 249 212 249 L191 340 C186 361 190 385 192 389 C193 392 197 392 199 389 C202 385 220 356 226 335 L235 301 C242 313 260 323 279 323 C333 323 370 273 370 212 C370 163 329 128 261 128 Z" fill="${fillPaint}"${strokeAttr}/>`;

    case 'youtube':
      return `
        <rect x="122" y="164" width="268" height="184" rx="48" fill="none" stroke="${fillPaint}" stroke-width="22"/>
        <path d="M226 212 L308 256 L226 300 Z" fill="${fillPaint}" stroke="${fillPaint}" stroke-width="10" stroke-linejoin="round"/>
      `;

    case 'whatsapp':
      return `
        <path d="M256 132 C187 132 132 187 132 256 C132 282 140 307 154 328 L138 380 L192 365 C211 375 233 380 256 380 C325 380 380 325 380 256 C380 187 325 132 256 132 Z" fill="none" stroke="${fillPaint}" stroke-width="22" stroke-linejoin="round"/>
        <path d="M214 198 C210 198 202 201 197 207 C192 213 188 222 192 239 C197 259 211 282 231 300 C252 319 276 330 296 334 C312 337 321 331 327 324 C332 318 333 310 330 305 L307 293 C302 291 298 292 294 297 L286 306 C283 309 278 310 273 307 C260 300 245 286 237 272 C234 267 235 262 238 259 L246 250 C249 246 250 241 248 237 L237 210 C234 203 227 198 214 198 Z" fill="${fillPaint}"/>
      `;

    case 'phone':
      return `<path d="M188 144 C178 144 166 151 158 160 C148 172 142 190 148 218 C158 263 189 306 226 339 C264 371 306 390 340 389 C362 388 375 377 382 365 C388 355 388 341 378 334 L334 306 C324 299 314 302 307 310 L294 324 C288 330 279 331 271 327 C249 314 226 291 214 270 C210 262 211 253 218 247 L232 234 C240 227 242 216 236 206 L211 160 C205 150 197 144 188 144 Z" fill="${fillPaint}"${strokeAttr}/>`;

    case 'ai': {
      // 6-fold interlaced ribbon flower inspired directly by uploaded OpenAI jewel emblem
      const petals = [];
      for (let i = 0; i < 6; i++) {
        const angle = i * 60;
        petals.push(
          `<g transform="rotate(${angle} 256 256)">
             <rect x="214" y="138" width="62" height="122" rx="31" fill="none" stroke="${fillPaint}" stroke-width="19"/>
           </g>`
        );
      }
      return petals.join('\n') + `<circle cx="256" cy="256" r="24" fill="none" stroke="${fillPaint}" stroke-width="10" opacity="0.65"/>`;
    }

    case 'mail':
      return `
        <rect x="136" y="172" width="240" height="168" rx="30" fill="none" stroke="${fillPaint}" stroke-width="22"/>
        <path d="M148 188 L256 270 L364 188" fill="none" stroke="${fillPaint}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
      `;

    case 'antigravity':
      return `
        <path d="M256 116 L360 356 L316 356 L290 294 L222 294 L196 356 L152 356 Z M256 188 L233 254 L279 254 Z" fill="${fillPaint}" fill-rule="evenodd"${strokeAttr}/>
        <path d="M140 310 C190 356 322 356 372 310" fill="none" stroke="${fillPaint}" stroke-width="16" stroke-linecap="round"/>
      `;

    case 'ai-studio':
      return `
        <path d="M244 114 C252 198 302 248 386 256 C302 264 252 314 244 398 C236 314 186 264 102 256 C186 248 236 198 244 114 Z" fill="${fillPaint}"${strokeAttr}/>
        <path d="M362 124 C365 148 378 161 402 164 C378 167 365 180 362 204 C359 180 346 167 322 164 C346 161 359 148 362 124 Z" fill="${fillPaint}"${strokeAttr}/>
      `;

    case 'google-cloud':
      return `
        <path d="M332 206 C318 158 274 128 224 132 C174 136 136 172 130 222 C98 232 78 260 82 294 C86 332 118 362 158 362 L344 362 C386 362 422 328 422 284 C422 242 382 208 332 206 Z M342 324 L162 324 C140 324 122 308 120 286 C118 264 134 246 156 244 L166 243 L168 232 C172 194 206 168 246 172 C278 175 304 198 308 230 L310 244 L324 244 C358 244 382 262 382 284 C382 306 366 324 342 324 Z" fill="${fillPaint}" fill-rule="evenodd"${strokeAttr}/>
      `;
  }
}

function sparkleStar(cx, cy, size, opacity = 0.9) {
  const s = size;
  const r = size * 0.22;
  return `<path d="M${cx} ${cy - s} Q${cx + r} ${cy - r} ${cx + s} ${cy} Q${cx + r} ${cy + r} ${cx} ${cy + s} Q${cx - r} ${cy + r} ${cx - s} ${cy} Q${cx - r} ${cy - r} ${cx} ${cy - s} Z" fill="#fff7e2" opacity="${opacity}"/>`;
}

function buildVariantSvg(variantId, appId) {
  const defs = `
    <defs>
      <linearGradient id="goldRich" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#f9e6b3"/>
        <stop offset="22%" stop-color="#d8b263"/>
        <stop offset="48%" stop-color="#fff1c4"/>
        <stop offset="72%" stop-color="#9e742b"/>
        <stop offset="100%" stop-color="#ebd08c"/>
      </linearGradient>
      <linearGradient id="goldSoft" x1="15%" y1="0%" x2="85%" y2="100%">
        <stop offset="0%" stop-color="#fff3d2"/>
        <stop offset="40%" stop-color="#dcb870"/>
        <stop offset="80%" stop-color="#9c7330"/>
        <stop offset="100%" stop-color="#f5df9f"/>
      </linearGradient>
      <linearGradient id="goldFrame" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#916823"/>
        <stop offset="28%" stop-color="#f5df9f"/>
        <stop offset="52%" stop-color="#c39747"/>
        <stop offset="78%" stop-color="#fff4d6"/>
        <stop offset="100%" stop-color="#875f1f"/>
      </linearGradient>
      <radialGradient id="obsidianBg" cx="35%" cy="28%" r="75%">
        <stop offset="0%" stop-color="#2a2b2f"/>
        <stop offset="58%" stop-color="#141518"/>
        <stop offset="100%" stop-color="#090a0c"/>
      </radialGradient>
      <radialGradient id="burgundyBg" cx="50%" cy="38%" r="68%">
        <stop offset="0%" stop-color="#4e0c17"/>
        <stop offset="52%" stop-color="#28050b"/>
        <stop offset="100%" stop-color="#120306"/>
      </radialGradient>
      <linearGradient id="ivoryBg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#faf1e1"/>
        <stop offset="52%" stop-color="#eeddc0"/>
        <stop offset="100%" stop-color="#ddc29c"/>
      </linearGradient>
      <linearGradient id="bordeauxGlyph" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#7c1622"/>
        <stop offset="50%" stop-color="#4b0910"/>
        <stop offset="100%" stop-color="#260307"/>
      </linearGradient>
      <linearGradient id="champagneBg" x1="10%" y1="0%" x2="90%" y2="100%">
        <stop offset="0%" stop-color="#f5dfc3"/>
        <stop offset="32%" stop-color="#dfbd96"/>
        <stop offset="68%" stop-color="#c49b72"/>
        <stop offset="100%" stop-color="#ebd1b2"/>
      </linearGradient>
      <linearGradient id="pearlLight" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="55%" stop-color="#fff1df"/>
        <stop offset="100%" stop-color="#f3d8b8"/>
      </linearGradient>
      <linearGradient id="porcelainBg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="60%" stop-color="#f8f2e8"/>
        <stop offset="100%" stop-color="#ede0cf"/>
      </linearGradient>
      <linearGradient id="rubyFacet1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#dc1430"/>
        <stop offset="50%" stop-color="#8a0617"/>
        <stop offset="100%" stop-color="#410108"/>
      </linearGradient>
      <linearGradient id="goldCoinBg" x1="15%" y1="10%" x2="85%" y2="90%">
        <stop offset="0%" stop-color="#f4d88c"/>
        <stop offset="35%" stop-color="#cda14f"/>
        <stop offset="65%" stop-color="#ebd189"/>
        <stop offset="100%" stop-color="#966c27"/>
      </linearGradient>
      <linearGradient id="glossSheen" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.24"/>
        <stop offset="42%" stop-color="#ffffff" stop-opacity="0.04"/>
        <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
      </linearGradient>
      <clipPath id="squircleClip">
        <rect x="28" y="28" width="456" height="456" rx="108"/>
      </clipPath>
    </defs>
  `;

  if (variantId === 'obsidian-gold') {
    const shadow = `<g transform="translate(0, 7)" opacity="0.55">${buildAppGlyphMarkup(appId, '#000000', '#000000', 0)}</g>`;
    const glyph = buildAppGlyphMarkup(appId, 'url(#goldRich)', 'url(#goldSoft)', 0);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">${defs}
      <rect x="24" y="24" width="464" height="464" rx="112" fill="url(#obsidianBg)" stroke="#2c2d31" stroke-width="3"/>
      <rect x="38" y="38" width="436" height="436" rx="98" fill="none" stroke="url(#goldFrame)" stroke-width="2" opacity="0.28"/>
      ${shadow}
      ${glyph}
    </svg>`;
  }

  if (variantId === 'burgundy-double-bezel') {
    const shadow = `<g transform="translate(0, 6)" opacity="0.65">${buildAppGlyphMarkup(appId, '#090102', '#090102', 0)}</g>`;
    const glyph = buildAppGlyphMarkup(appId, 'url(#goldRich)', '#0a0204', 0);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">${defs}
      <rect x="18" y="18" width="476" height="476" rx="114" fill="#0d0709" stroke="#22191c" stroke-width="4"/>
      <rect x="34" y="34" width="444" height="444" rx="98" fill="url(#burgundyBg)" stroke="url(#goldFrame)" stroke-width="14"/>
      <rect x="52" y="52" width="408" height="408" rx="82" fill="none" stroke="#ff2945" stroke-width="3.5" opacity="0.62"/>
      <rect x="64" y="64" width="384" height="384" rx="72" fill="none" stroke="url(#goldSoft)" stroke-width="2" opacity="0.5"/>
      ${shadow}
      ${glyph}
    </svg>`;
  }

  if (variantId === 'piano-black-gold') {
    const glyph = buildAppGlyphMarkup(appId, 'url(#goldRich)', 'url(#goldSoft)', 0);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">${defs}
      <g clip-path="url(#squircleClip)">
        <rect x="28" y="28" width="456" height="456" rx="108" fill="#090a0d"/>
        <ellipse cx="165" cy="145" rx="220" ry="150" fill="url(#glossSheen)" transform="rotate(-24 165 145)"/>
      </g>
      <rect x="28" y="28" width="456" height="456" rx="108" fill="none" stroke="#363942" stroke-width="5"/>
      <rect x="60" y="60" width="392" height="392" rx="78" fill="none" stroke="url(#goldFrame)" stroke-width="8"/>
      ${glyph}
    </svg>`;
  }

  if (variantId === 'ivory-bordeaux') {
    const shadow = `<g transform="translate(0, 6)" opacity="0.22">${buildAppGlyphMarkup(appId, '#6b4d24', '#6b4d24', 0)}</g>`;
    const glyph = buildAppGlyphMarkup(appId, 'url(#bordeauxGlyph)', 'url(#goldFrame)', 3);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">${defs}
      <rect x="24" y="24" width="464" height="464" rx="112" fill="url(#ivoryBg)" stroke="url(#goldFrame)" stroke-width="14"/>
      <rect x="44" y="44" width="424" height="424" rx="94" fill="none" stroke="#ffffff" stroke-width="2.5" opacity="0.65"/>
      ${shadow}
      ${glyph}
    </svg>`;
  }

  if (variantId === 'champagne-silk') {
    const shadow = `<g transform="translate(0, 8)" opacity="0.24">${buildAppGlyphMarkup(appId, '#6d4925', '#6d4925', 0)}</g>`;
    const glyph = buildAppGlyphMarkup(appId, 'url(#pearlLight)', 'url(#goldFrame)', 3.5);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">${defs}
      <g clip-path="url(#squircleClip)">
        <rect x="28" y="28" width="456" height="456" rx="108" fill="url(#champagneBg)"/>
        <path d="M-20 140 Q180 60 360 190 T540 120 L540 240 Q340 310 170 190 T-20 260 Z" fill="#fff6e9" opacity="0.26"/>
        <path d="M-20 330 Q180 250 380 370 T540 300 L540 430 Q350 470 160 390 T-20 440 Z" fill="#fff3e2" opacity="0.2"/>
      </g>
      <rect x="28" y="28" width="456" height="456" rx="108" fill="none" stroke="url(#goldFrame)" stroke-width="12"/>
      ${shadow}
      ${glyph}
    </svg>`;
  }

  if (variantId === 'ruby-crystal') {
    const shadow = `<g transform="translate(0, 7)" opacity="0.5">${buildAppGlyphMarkup(appId, '#290004', '#290004', 0)}</g>`;
    const glyph = buildAppGlyphMarkup(appId, 'url(#pearlLight)', 'url(#goldFrame)', 4);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">${defs}
      <g clip-path="url(#squircleClip)">
        <rect x="28" y="28" width="456" height="456" rx="108" fill="url(#rubyFacet1)"/>
        <polygon points="28,28 256,145 140,256" fill="#ff3b52" opacity="0.32"/>
        <polygon points="484,28 256,145 385,260" fill="#63030d" opacity="0.55"/>
        <polygon points="256,145 385,260 256,375 140,256" fill="#b30c22" opacity="0.52"/>
        <polygon points="28,484 140,256 256,375 210,484" fill="#7d0413" opacity="0.6"/>
        <polygon points="484,484 385,260 256,375 340,484" fill="#d81b36" opacity="0.28"/>
        <polygon points="140,256 256,375 256,256" fill="#ff6679" opacity="0.2"/>
      </g>
      <rect x="28" y="28" width="456" height="456" rx="108" fill="none" stroke="url(#goldFrame)" stroke-width="14"/>
      <rect x="44" y="44" width="424" height="424" rx="92" fill="none" stroke="#ffeac2" stroke-width="2" stroke-dasharray="10 12" opacity="0.85"/>
      ${shadow}
      ${glyph}
      ${sparkleStar(94, 96, 22, 0.92)}
      ${sparkleStar(418, 226, 17, 0.85)}
      ${sparkleStar(110, 405, 16, 0.8)}
    </svg>`;
  }

  if (variantId === 'pearl-diamond-gold') {
    const shadow = `<g transform="translate(0, 7)" opacity="0.22">${buildAppGlyphMarkup(appId, '#9b7b44', '#9b7b44', 0)}</g>`;
    const glyph = buildAppGlyphMarkup(appId, 'url(#goldRich)', '#8f6722', 2);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">${defs}
      <rect x="24" y="24" width="464" height="464" rx="112" fill="url(#porcelainBg)" stroke="#e4d6c1" stroke-width="4"/>
      <rect x="42" y="42" width="428" height="428" rx="94" fill="none" stroke="url(#goldFrame)" stroke-width="3" opacity="0.45"/>
      ${shadow}
      ${glyph}
      ${sparkleStar(112, 108, 16, 0.9)}
      ${sparkleStar(396, 386, 14, 0.85)}
    </svg>`;
  }


  if (variantId === 'ruby-pave-couture') {
    const bezelGems = [];
    for (let x = 136; x <= 376; x += 18) { bezelGems.push([x, 36], [x, 476]); }
    for (let y = 136; y <= 376; y += 18) { bezelGems.push([36, y], [476, y]); }
    for (const [cx, cy, a0, a1] of [[136,136,Math.PI,1.5*Math.PI],[376,136,1.5*Math.PI,2*Math.PI],[376,376,0,0.5*Math.PI],[136,376,0.5*Math.PI,Math.PI]]) {
      for (let i = 1; i <= 7; i++) { const a = a0 + ((a1 - a0) * i) / 8; bezelGems.push([cx + 100 * Math.cos(a), cy + 100 * Math.sin(a)]); }
    }
    const gemsSvg = bezelGems.map(([gx, gy]) => `<circle cx="${gx.toFixed(1)}" cy="${gy.toFixed(1)}" r="5.6" fill="#ffffff" stroke="#a67a2b" stroke-width="1.2"/><circle cx="${(gx-1.5).toFixed(1)}" cy="${(gy-1.5).toFixed(1)}" r="2" fill="#e6f4ff"/>`).join("");
    const shadow = `<g transform="translate(0, 8)" opacity="0.62">${buildAppGlyphMarkup(appId, "#260004", "#260004", 10)}</g>`;
    const goldBase = buildAppGlyphMarkup(appId, "url(#goldRich)", "url(#goldFrame)", 10);
    const paveOverlay = buildAppGlyphMarkup(appId, "#fffdf7", "url(#goldRich)", 3);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">${defs}
      <g clip-path="url(#squircleClip)">
        <rect x="28" y="28" width="456" height="456" rx="108" fill="url(#rubyFacet1)"/>
        <polygon points="28,28 180,96 112,216" fill="#ff2943" opacity="0.48"/>
        <polygon points="180,96 340,84 256,195" fill="#9e071a" opacity="0.65"/>
        <polygon points="340,84 484,28 408,205" fill="#e11531" opacity="0.38"/>
        <polygon points="112,216 256,195 190,340 44,310" fill="#5e020d" opacity="0.68"/>
        <polygon points="256,195 408,205 352,355 190,340" fill="#c90e27" opacity="0.54"/>
        <polygon points="44,310 190,340 165,484 28,484" fill="#bd0d24" opacity="0.44"/>
        <polygon points="190,340 352,355 320,484 165,484" fill="#4f010a" opacity="0.72"/>
        <polygon points="352,355 484,320 484,484 320,484" fill="#ef233c" opacity="0.42"/>
      </g>
      <rect x="24" y="24" width="464" height="464" rx="112" fill="none" stroke="url(#goldFrame)" stroke-width="24"/>
      <rect x="47" y="47" width="418" height="418" rx="90" fill="none" stroke="#6f4c14" stroke-width="2.5"/>
      ${gemsSvg}
      ${shadow}
      ${goldBase}
      <g opacity="0.88">${paveOverlay}</g>
      ${sparkleStar(90, 92, 26, 0.96)}
      ${sparkleStar(426, 174, 22, 0.92)}
      ${sparkleStar(96, 408, 22, 0.9)}
    </svg>`;
  }

  if (variantId === 'pearl-pave-couture') {
    const shadow = `<g transform="translate(0, 10)" opacity="0.24">${buildAppGlyphMarkup(appId, "#8c6b39", "#8c6b39", 10)}</g>`;
    const goldOuter = buildAppGlyphMarkup(appId, "url(#goldRich)", "#9b7128", 12);
    const paveInner = buildAppGlyphMarkup(appId, "#ffffff", "url(#goldSoft)", 3);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">${defs}
      <rect x="24" y="24" width="464" height="464" rx="112" fill="url(#porcelainBg)" stroke="#eadcc8" stroke-width="4"/>
      <rect x="34" y="34" width="444" height="444" rx="102" fill="none" stroke="#ffffff" stroke-width="3" opacity="0.85"/>
      ${shadow}
      ${goldOuter}
      <g opacity="0.82">${paveInner}</g>
      ${sparkleStar(92, 86, 18, 0.85)}
      ${sparkleStar(424, 344, 20, 0.9)}
      ${sparkleStar(382, 420, 14, 0.8)}
    </svg>`;
  }

  // gold-coin-medallion
  const glyph = buildAppGlyphMarkup(appId, '#111214', '#111214', 0);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">${defs}
    <circle cx="256" cy="256" r="228" fill="url(#goldCoinBg)" stroke="#141416" stroke-width="10"/>
    <circle cx="256" cy="256" r="210" fill="none" stroke="#fff2ca" stroke-width="2" opacity="0.55"/>
    ${glyph}
  </svg>`;
}

async function run() {
  await fs.rm(OUT_DIR, { recursive: true, force: true });
  await fs.mkdir(OUT_DIR, { recursive: true });

  let svgCount = 0;
  let webpCount = 0;
  let pngCount = 0;

  for (const variant of ICON_VARIANTS) {
    const vDir = path.join(OUT_DIR, variant.id);
    await fs.mkdir(vDir, { recursive: true });

    for (const app of SOCIAL_APPS) {
      const svgStr = buildVariantSvg(variant.id, app.id);
      const svgPath = path.join(vDir, `${app.id}.svg`);
      const webpPath = path.join(vDir, `${app.id}.webp`);
      const pngPath = path.join(vDir, `${app.id}.png`);

      await fs.writeFile(svgPath, svgStr, 'utf8');
      svgCount++;

      const buf = Buffer.from(svgStr, 'utf8');
      await sharp(buf).resize(512, 512).webp({ quality: 92 }).toFile(webpPath);
      webpCount++;

      await sharp(buf).resize(512, 512).png({ compressionLevel: 9 }).toFile(pngPath);
      pngCount++;
    }
  }

  const zipPath = path.join(OUT_DIR, 'bmclinic-ikony-8-wariantow.zip');
  execSync(`zip -r -q "${zipPath}" . -x "bmclinic-ikony-8-wariantow.zip"`, {
    cwd: OUT_DIR,
  });
  const stat = await fs.stat(zipPath);

  console.log(
    JSON.stringify({
      ok: true,
      variants: ICON_VARIANTS.length,
      apps: SOCIAL_APPS.length,
      svgCount,
      webpCount,
      pngCount,
      zipBytes: stat.size,
      outDir: OUT_DIR,
    })
  );
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
