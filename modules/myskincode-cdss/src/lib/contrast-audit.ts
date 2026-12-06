// WCAG contrast audit utilities. Pure DOM, runs only in the browser.

export type ContrastIssue = {
  selector: string;
  text: string;
  fontPx: number;
  bold: boolean;
  fg: string;
  bg: string;
  ratio: number;
  rating: "FAIL" | "AA-large" | "AA" | "AAA";
  required: number; // required ratio for this text size
  element: Element;
};

export type AuditSummary = {
  total: number;
  aaa: number;
  aa: number;
  aaLarge: number;
  fail: number;
  issues: ContrastIssue[];
  scannedAt: number;
};

function parseColor(input: string): [number, number, number, number] | null {
  if (!input) return null;
  const s = input.trim();
  // rgb / rgba
  const m = s.match(/rgba?\(([^)]+)\)/i);
  if (m) {
    const parts = m[1].split(/[\s,/]+/).filter(Boolean);
    const r = +parts[0], g = +parts[1], b = +parts[2];
    const a = parts[3] != null ? (parts[3].endsWith("%") ? +parts[3].slice(0, -1) / 100 : +parts[3]) : 1;
    if ([r, g, b].some(Number.isNaN)) return null;
    return [r, g, b, Number.isNaN(a) ? 1 : a];
  }
  // Fallback: rely on the browser via a canvas
  try {
    const ctx = document.createElement("canvas").getContext("2d");
    if (!ctx) return null;
    ctx.fillStyle = "#000";
    ctx.fillStyle = s;
    const out = ctx.fillStyle as string;
    const mm = out.match(/#([0-9a-f]{6})/i);
    if (mm) {
      const v = parseInt(mm[1], 16);
      return [(v >> 16) & 0xff, (v >> 8) & 0xff, v & 0xff, 1];
    }
  } catch {
    /* ignore */
  }
  return null;
}

function blend(fg: [number, number, number, number], bg: [number, number, number]): [number, number, number] {
  const a = fg[3];
  return [
    fg[0] * a + bg[0] * (1 - a),
    fg[1] * a + bg[1] * (1 - a),
    fg[2] * a + bg[2] * (1 - a),
  ];
}

function relLuminance([r, g, b]: [number, number, number]): number {
  const f = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

function contrastRatio(a: [number, number, number], b: [number, number, number]): number {
  const L1 = relLuminance(a);
  const L2 = relLuminance(b);
  const [hi, lo] = L1 > L2 ? [L1, L2] : [L2, L1];
  return (hi + 0.05) / (lo + 0.05);
}

function effectiveBg(el: Element): [number, number, number] {
  let cur: Element | null = el;
  let acc: [number, number, number] = [255, 255, 255]; // fallback white
  // Walk up, accumulating opaque base. If we hit fully opaque, stop.
  const chain: [number, number, number, number][] = [];
  while (cur) {
    const cs = getComputedStyle(cur);
    const c = parseColor(cs.backgroundColor);
    if (c && c[3] > 0) chain.push(c);
    if (c && c[3] >= 0.999) {
      acc = [c[0], c[1], c[2]];
      // Apply any translucent layers we collected above this opaque base in reverse
      for (let i = chain.length - 2; i >= 0; i--) acc = blend(chain[i], acc);
      return acc;
    }
    cur = cur.parentElement;
  }
  // No opaque ancestor — assume body bg or white, then blend translucent layers
  const bodyBg = parseColor(getComputedStyle(document.body).backgroundColor);
  if (bodyBg && bodyBg[3] > 0) acc = [bodyBg[0], bodyBg[1], bodyBg[2]];
  for (let i = chain.length - 1; i >= 0; i--) acc = blend(chain[i], acc);
  return acc;
}

function isVisible(el: Element): boolean {
  if (!(el instanceof HTMLElement)) return false;
  const cs = getComputedStyle(el);
  if (cs.display === "none" || cs.visibility === "hidden" || +cs.opacity === 0) return false;
  const r = el.getBoundingClientRect();
  if (r.width < 4 || r.height < 4) return false;
  return true;
}

function shortSelector(el: Element): string {
  if (el.id) return `#${el.id}`;
  const tag = el.tagName.toLowerCase();
  const cls = (el.getAttribute("class") || "").trim().split(/\s+/).filter(Boolean).slice(0, 2).join(".");
  return cls ? `${tag}.${cls}` : tag;
}

export function auditContrast(root: ParentNode = document.body): AuditSummary {
  const issues: ContrastIssue[] = [];
  let total = 0, aaa = 0, aa = 0, aaLarge = 0, fail = 0;

  const walker = document.createTreeWalker(root as Node, NodeFilter.SHOW_ELEMENT, {
    acceptNode(node) {
      const el = node as Element;
      if (["SCRIPT", "STYLE", "NOSCRIPT", "SVG", "PATH"].includes(el.tagName)) return NodeFilter.FILTER_REJECT;
      // Skip our own auditor overlay
      if ((el as HTMLElement).dataset?.contrastAuditor === "ui") return NodeFilter.FILTER_REJECT;
      // Only consider elements that directly contain text
      const hasText = Array.from(el.childNodes).some(
        (n) => n.nodeType === Node.TEXT_NODE && (n.textContent || "").trim().length > 0,
      );
      if (!hasText) return NodeFilter.FILTER_SKIP;
      if (!isVisible(el)) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    },
  });

  let n: Node | null;
  // eslint-disable-next-line no-cond-assign
  while ((n = walker.nextNode())) {
    const el = n as HTMLElement;
    const cs = getComputedStyle(el);
    const fg = parseColor(cs.color);
    if (!fg) continue;
    const bg = effectiveBg(el);
    const fgFinal = fg[3] >= 0.999 ? ([fg[0], fg[1], fg[2]] as [number, number, number]) : blend(fg, bg);
    const ratio = contrastRatio(fgFinal, bg);
    const fontPx = parseFloat(cs.fontSize) || 16;
    const weight = parseInt(cs.fontWeight, 10) || 400;
    const bold = weight >= 700;
    const large = fontPx >= 24 || (bold && fontPx >= 18.66);
    const required = large ? 3 : 4.5;
    const requiredAAA = large ? 4.5 : 7;
    let rating: ContrastIssue["rating"];
    if (ratio >= requiredAAA) rating = "AAA";
    else if (ratio >= required) rating = large ? "AA-large" : "AA";
    else rating = "FAIL";

    total++;
    if (rating === "AAA") aaa++;
    else if (rating === "AA") aa++;
    else if (rating === "AA-large") aaLarge++;
    else fail++;

    if (rating === "FAIL" || rating === "AA-large") {
      const text = (el.innerText || el.textContent || "").trim().slice(0, 80);
      issues.push({
        selector: shortSelector(el),
        text,
        fontPx: Math.round(fontPx * 10) / 10,
        bold,
        fg: `rgb(${Math.round(fgFinal[0])}, ${Math.round(fgFinal[1])}, ${Math.round(fgFinal[2])})`,
        bg: `rgb(${Math.round(bg[0])}, ${Math.round(bg[1])}, ${Math.round(bg[2])})`,
        ratio: Math.round(ratio * 100) / 100,
        rating,
        required,
        element: el,
      });
    }
  }

  // Sort: FAIL first, lowest ratio first
  issues.sort((a, b) => {
    if (a.rating !== b.rating) return a.rating === "FAIL" ? -1 : 1;
    return a.ratio - b.ratio;
  });

  return { total, aaa, aa, aaLarge, fail, issues, scannedAt: Date.now() };
}
