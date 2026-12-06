/**
 * Sanityzacja zawartości SVG przed zapisaniem jako logo.
 *
 * Usuwa elementy i atrybuty mogące wykonać kod (XSS) gdy SVG zostanie
 * zrenderowany jako `<img src="data:image/svg+xml;...">`, inline `<svg>`
 * lub otworzony bezpośrednio w przeglądarce.
 *
 * Dodatkowo wymusza limity wydajności, aby podstępne payloady (ogromny
 * viewBox, tysiące elementów, dziesiątki kosztownych prymitywów filtra,
 * atrybuty puchnące przeglądarkę) nie przebiły O(n) sanityzacji i nie
 * trafiły dalej do rasteryzacji / DOM-u.
 *
 * Zwraca oczyszczony XML string albo `null` gdy wejście nie jest poprawnym
 * SVG / nie da się sparsować / nie ma DOMParser (SSR) / przekracza limity.
 */

// Elementy w SVG, które usuwamy w całości (razem z zawartością).
export const SVG_FORBIDDEN_TAGS = [
  "script",
  "foreignObject",
  "iframe",
  "object",
  "embed",
  "audio",
  "video",
  "link",
  "meta",
  "style",
  "handler",
  "use", // pozwala referencjonować zewnętrzne zasoby przez xlink:href
] as const;

// --- Limity wydajności / DoS guard ---
// Surowy XML max 256 KB. Logo i tak jest limitowane do 200 KB w
// `logo-upload`, ale `sanitizeSvg` jest też używane w testach/innych
// miejscach — trzymamy własny twardy limit.
export const SVG_MAX_INPUT_BYTES = 256 * 1024;
// Maksymalna liczba elementów w całym drzewie (po sparsowaniu).
export const SVG_MAX_ELEMENTS = 5_000;
// Maksymalna liczba atrybutów na pojedynczym elemencie.
export const SVG_MAX_ATTRIBUTES_PER_ELEMENT = 64;
// Maksymalna liczba prymitywów filtra (fe*) – kosztowne przy rasteryzacji.
export const SVG_MAX_FILTER_PRIMITIVES = 32;
// Maksymalny wymiar viewBox/szerokości/wysokości (px). Powyżej tego
// rasteryzacja w przeglądarce jest patologicznie wolna.
export const SVG_MAX_VIEWBOX_DIM = 100_000;

function countElements(root: Element): number {
  // +1 za sam root.
  return 1 + root.getElementsByTagName("*").length;
}

function viewBoxExceedsLimit(svg: Element): boolean {
  const vb = svg.getAttribute("viewBox");
  if (vb) {
    const parts = vb.trim().split(/[\s,]+/).map(Number);
    if (parts.length === 4 && parts.every((n) => Number.isFinite(n))) {
      const [, , w, h] = parts;
      if (Math.abs(w) > SVG_MAX_VIEWBOX_DIM || Math.abs(h) > SVG_MAX_VIEWBOX_DIM) {
        return true;
      }
    }
  }
  for (const dim of ["width", "height"] as const) {
    const v = svg.getAttribute(dim);
    if (!v) continue;
    const n = parseFloat(v);
    if (Number.isFinite(n) && Math.abs(n) > SVG_MAX_VIEWBOX_DIM) return true;
  }
  return false;
}

function countFilterPrimitives(root: Element): number {
  let n = 0;
  const all = root.getElementsByTagName("*");
  for (let i = 0; i < all.length; i++) {
    const local = all[i].localName ?? all[i].nodeName;
    if (local && local.toLowerCase().startsWith("fe")) n++;
  }
  return n;
}

export function sanitizeSvg(raw: string): string | null {
  if (typeof DOMParser === "undefined" || typeof XMLSerializer === "undefined") {
    return null;
  }
  if (typeof raw !== "string" || raw.length === 0) return null;
  if (raw.length > SVG_MAX_INPUT_BYTES) return null;
  if (!/<svg[\s>]/i.test(raw)) return null;

  const doc = new DOMParser().parseFromString(raw, "image/svg+xml");
  if (doc.getElementsByTagName("parsererror").length > 0) return null;
  const svg = doc.documentElement;
  if (!svg || svg.nodeName.toLowerCase() !== "svg") return null;

  // Limity wydajności PRZED iteracją po drzewie.
  if (countElements(svg) > SVG_MAX_ELEMENTS) return null;
  if (viewBoxExceedsLimit(svg)) return null;
  if (countFilterPrimitives(svg) > SVG_MAX_FILTER_PRIMITIVES) return null;

  for (const tag of SVG_FORBIDDEN_TAGS) {
    const nodes = Array.from(svg.getElementsByTagName(tag));
    for (const n of nodes) n.parentNode?.removeChild(n);
  }

  const walk = (el: Element): boolean => {
    if (el.attributes.length > SVG_MAX_ATTRIBUTES_PER_ELEMENT) return false;
    for (const attr of Array.from(el.attributes)) {
      const name = attr.name.toLowerCase();
      const value = attr.value;
      if (name.startsWith("on")) {
        el.removeAttribute(attr.name);
        continue;
      }
      if (name === "href" || name === "xlink:href" || name.endsWith(":href")) {
        const v = value.trim().toLowerCase();
        const safe =
          v.startsWith("#") ||
          v.startsWith("/") ||
          v.startsWith("data:image/") ||
          v.startsWith("https://") ||
          v.startsWith("http://");
        if (!safe) el.removeAttribute(attr.name);
        continue;
      }
      if (/javascript:/i.test(value)) {
        el.removeAttribute(attr.name);
        continue;
      }
      if (name === "style" && /(javascript:|expression\(|@import)/i.test(value)) {
        el.removeAttribute(attr.name);
        continue;
      }
    }
    for (const child of Array.from(el.children)) {
      if (!walk(child)) return false;
    }
    return true;
  };
  if (!walk(svg)) return null;

  return new XMLSerializer().serializeToString(svg);
}

export function svgStringToDataUrl(svg: string): string {
  const b64 = btoa(unescape(encodeURIComponent(svg)));
  return `data:image/svg+xml;base64,${b64}`;
}
