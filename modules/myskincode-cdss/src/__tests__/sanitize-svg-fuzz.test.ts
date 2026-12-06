/**
 * @vitest-environment jsdom
 *
 * Fuzz testy dla sanitizeSvg.
 *
 * Generujemy losowe, podstępne SVG (mieszanka dozwolonych i zakazanych
 * tagów, atrybutów on*, javascript:, ogromnych viewBox, wielu prymitywów
 * filtra, sterty atrybutów, głębokiego zagnieżdżenia) i sprawdzamy
 * następujące niezmienniki:
 *
 *  1. Output jest albo `null`, albo poprawny XML zaczynający się od `<svg`.
 *  2. Output NIGDY nie zawiera niebezpiecznych konstrukcji
 *     (script/foreignObject/iframe/object/embed/style/link/meta/handler/use,
 *     atrybutów on*, `javascript:`, `expression(`, `@import`).
 *  3. Output NIGDY nie przekracza limitów: liczby elementów,
 *     prymitywów filtra, wymiarów viewBox/width/height, ani liczby
 *     atrybutów na elemencie.
 *  4. Wejście większe niż SVG_MAX_INPUT_BYTES zawsze zwraca `null`.
 */
import { describe, it, expect } from "vitest";
import {
  sanitizeSvg,
  SVG_MAX_ELEMENTS,
  SVG_MAX_FILTER_PRIMITIVES,
  SVG_MAX_VIEWBOX_DIM,
  SVG_MAX_ATTRIBUTES_PER_ELEMENT,
  SVG_MAX_INPUT_BYTES,
} from "@/lib/sanitize-svg";

// Deterministyczny PRNG (mulberry32) — fuzz musi być reprodukowalny.
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const SAFE_TAGS = ["g", "rect", "circle", "path", "line", "ellipse", "polyline", "polygon", "text"];
const EVIL_TAGS = ["script", "foreignObject", "iframe", "object", "embed", "style", "link", "meta", "handler", "use"];
const FILTER_TAGS = ["feGaussianBlur", "feColorMatrix", "feBlend", "feOffset", "feFlood", "feMerge"];
const EVIL_ATTRS: Array<[string, string]> = [
  ["onclick", "alert(1)"],
  ["onload", "x()"],
  ["onmouseover", "y()"],
  ["href", "javascript:alert(1)"],
  ["xlink:href", "javascript:alert(2)"],
  ["style", "background:url(javascript:alert(1))"],
  ["style", "width:expression(alert(1))"],
  ["style", "@import url(http://evil)"],
  ["data-x", "JavaScript:alert(1)"],
];

function randAttr(rand: () => number): string {
  const r = rand();
  if (r < 0.35) {
    const [k, v] = EVIL_ATTRS[Math.floor(rand() * EVIL_ATTRS.length)];
    return `${k}="${v}"`;
  }
  if (r < 0.6) {
    // bardzo duże liczby
    const k = ["width", "height", "x", "y", "r"][Math.floor(rand() * 5)];
    const n = Math.floor(rand() * (SVG_MAX_VIEWBOX_DIM * 4));
    return `${k}="${n}"`;
  }
  // benign data attribute
  return `data-k${Math.floor(rand() * 1000)}="v"`;
}

function randElement(rand: () => number, depth: number): string {
  const r = rand();
  let tag: string;
  if (r < 0.15) tag = EVIL_TAGS[Math.floor(rand() * EVIL_TAGS.length)];
  else if (r < 0.3) tag = FILTER_TAGS[Math.floor(rand() * FILTER_TAGS.length)];
  else tag = SAFE_TAGS[Math.floor(rand() * SAFE_TAGS.length)];

  const attrCount = Math.floor(rand() * (SVG_MAX_ATTRIBUTES_PER_ELEMENT + 10));
  const attrs: string[] = [];
  for (let i = 0; i < attrCount; i++) attrs.push(randAttr(rand));

  const childCount = depth > 4 ? 0 : Math.floor(rand() * 4);
  const children: string[] = [];
  for (let i = 0; i < childCount; i++) children.push(randElement(rand, depth + 1));

  if (children.length === 0) return `<${tag} ${attrs.join(" ")}/>`;
  return `<${tag} ${attrs.join(" ")}>${children.join("")}</${tag}>`;
}

function randSvg(rand: () => number): string {
  const vbDim = rand() < 0.3
    ? SVG_MAX_VIEWBOX_DIM + Math.floor(rand() * 100000)
    : Math.floor(rand() * 1000);
  const vb = `viewBox="0 0 ${vbDim} ${vbDim}"`;
  const filterCount = Math.floor(rand() * (SVG_MAX_FILTER_PRIMITIVES + 10));
  const filters = Array.from({ length: filterCount }, () =>
    `<${FILTER_TAGS[Math.floor(rand() * FILTER_TAGS.length)]} stdDeviation="${Math.floor(rand() * 99)}"/>`,
  ).join("");
  const topLevel = Math.floor(rand() * 20);
  const body = Array.from({ length: topLevel }, () => randElement(rand, 0)).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" ${vb}>${filters ? `<filter id="f">${filters}</filter>` : ""}${body}</svg>`;
}

function countElements(xml: string): number {
  // liczba otwierających tagów (samozamykające też się liczą)
  const m = xml.match(/<[a-zA-Z][^!?>]*?>/g);
  return m ? m.length : 0;
}

function countFilterPrimitives(xml: string): number {
  const m = xml.match(/<fe[A-Z][a-zA-Z]*/g);
  return m ? m.length : 0;
}

function maxAttributesPerElement(xml: string): number {
  let max = 0;
  const re = /<[a-zA-Z][a-zA-Z0-9:-]*\s+([^>]*?)\/?>/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(xml)) !== null) {
    // zliczamy klucz="..." (uproszczone, ale wystarczające — wejście pochodzi z serializera)
    const attrs = m[1].match(/[a-zA-Z_:][a-zA-Z0-9_:.-]*\s*=\s*"[^"]*"/g);
    if (attrs && attrs.length > max) max = attrs.length;
  }
  return max;
}

function maxViewBoxDim(xml: string): number {
  let max = 0;
  const vb = xml.match(/viewBox\s*=\s*"([^"]+)"/);
  if (vb) {
    const parts = vb[1].trim().split(/[\s,]+/).map(Number);
    if (parts.length === 4 && parts.every(Number.isFinite)) {
      max = Math.max(max, Math.abs(parts[2]), Math.abs(parts[3]));
    }
  }
  for (const dim of ["width", "height"]) {
    const re = new RegExp(`<svg[^>]*\\s${dim}\\s*=\\s*"([^"]+)"`);
    const m = xml.match(re);
    if (m) {
      const n = parseFloat(m[1]);
      if (Number.isFinite(n)) max = Math.max(max, Math.abs(n));
    }
  }
  return max;
}

const FORBIDDEN_PATTERNS: Array<[string, RegExp]> = [
  ["<script", /<script\b/i],
  ["<foreignObject", /<foreignobject\b/i],
  ["<iframe", /<iframe\b/i],
  ["<object", /<object\b/i],
  ["<embed", /<embed\b/i],
  ["<style", /<style\b/i],
  ["<link", /<link\b/i],
  ["<meta", /<meta\b/i],
  ["<handler", /<handler\b/i],
  ["<use", /<use\b/i],
  ["on* attr", /\son[a-z]+\s*=/i],
  ["javascript:", /javascript:/i],
  ["expression(", /expression\(/i],
  ["@import", /@import/i],
];

describe("sanitizeSvg — fuzz (niezmienniki bezpieczeństwa i limitów)", () => {
  it("dla 200 losowych podstępnych SVG output spełnia wszystkie niezmienniki", () => {
    const seeds = Array.from({ length: 200 }, (_, i) => 0xC0FFEE + i);
    let nullCount = 0;
    let okCount = 0;
    for (const seed of seeds) {
      const rand = rng(seed);
      const raw = randSvg(rand);
      const out = sanitizeSvg(raw);
      if (out === null) {
        nullCount++;
        continue;
      }
      okCount++;
      // (1) wygląd
      expect(out.startsWith("<svg"), `seed=${seed} output nie zaczyna się od <svg`).toBe(true);
      // (2) brak niebezpiecznych konstrukcji
      for (const [name, re] of FORBIDDEN_PATTERNS) {
        expect(re.test(out), `seed=${seed} output zawiera "${name}": ${out.slice(0, 200)}`).toBe(false);
      }
      // (3) limity
      expect(countElements(out), `seed=${seed} za dużo elementów`).toBeLessThanOrEqual(SVG_MAX_ELEMENTS);
      expect(countFilterPrimitives(out), `seed=${seed} za dużo fe*`).toBeLessThanOrEqual(SVG_MAX_FILTER_PRIMITIVES);
      expect(maxAttributesPerElement(out), `seed=${seed} za dużo atrybutów`).toBeLessThanOrEqual(
        SVG_MAX_ATTRIBUTES_PER_ELEMENT,
      );
      expect(maxViewBoxDim(out), `seed=${seed} viewBox/width/height za duże`).toBeLessThanOrEqual(
        SVG_MAX_VIEWBOX_DIM,
      );
    }
    // sanity — fuzz musi w ogóle coś sanityzować i coś odrzucać.
    expect(okCount).toBeGreaterThan(0);
    expect(nullCount).toBeGreaterThan(0);
  });

  it("dowolne wejście > SVG_MAX_INPUT_BYTES zawsze zwraca null", () => {
    const rand = rng(0xDEADBEEF);
    for (let i = 0; i < 10; i++) {
      const inner = Array.from({ length: 5 }, () => randElement(rand, 0)).join("");
      const padding = "x".repeat(SVG_MAX_INPUT_BYTES + 1 + Math.floor(rand() * 1000));
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><!--${padding}-->${inner}</svg>`;
      expect(svg.length).toBeGreaterThan(SVG_MAX_INPUT_BYTES);
      expect(sanitizeSvg(svg)).toBeNull();
    }
  });
});
