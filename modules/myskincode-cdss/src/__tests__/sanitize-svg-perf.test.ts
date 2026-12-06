/**
 * @vitest-environment jsdom
 *
 * Regresja: podstępne payloady SVG (ogromny viewBox, tysiące elementów,
 * dziesiątki prymitywów filtra, atrybuty puchnięcia) muszą być odrzucane,
 * a sama sanityzacja musi trzymać limity wydajnościowe na "duzych ale
 * dopuszczalnych" wejściach.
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

const wrap = (inner: string, attrs = `viewBox="0 0 10 10"`) =>
  `<svg xmlns="http://www.w3.org/2000/svg" ${attrs}>${inner}</svg>`;

describe("sanitizeSvg — guardy DoS / podstępne payloady", () => {
  it("odrzuca surowe wejście powyżej SVG_MAX_INPUT_BYTES", () => {
    const padding = "x".repeat(SVG_MAX_INPUT_BYTES + 1);
    const big = wrap(`<!--${padding}--><rect width="1" height="1"/>`);
    expect(big.length).toBeGreaterThan(SVG_MAX_INPUT_BYTES);
    expect(sanitizeSvg(big)).toBeNull();
  });

  it("odrzuca viewBox z ekstremalnymi wymiarami", () => {
    const huge = SVG_MAX_VIEWBOX_DIM + 1;
    expect(sanitizeSvg(wrap(`<rect width="1" height="1"/>`, `viewBox="0 0 ${huge} 10"`))).toBeNull();
    expect(sanitizeSvg(wrap(`<rect width="1" height="1"/>`, `viewBox="0 0 10 ${huge}"`))).toBeNull();
    expect(sanitizeSvg(wrap(`<rect width="1" height="1"/>`, `viewBox="0 0 -${huge} 10"`))).toBeNull();
  });

  it("odrzuca width/height z ekstremalnymi wymiarami", () => {
    const huge = SVG_MAX_VIEWBOX_DIM + 1;
    expect(
      sanitizeSvg(wrap(`<rect width="1" height="1"/>`, `width="${huge}" height="10"`)),
    ).toBeNull();
    expect(
      sanitizeSvg(wrap(`<rect width="1" height="1"/>`, `width="10" height="${huge}"`)),
    ).toBeNull();
  });

  it("akceptuje viewBox na granicy limitu", () => {
    const ok = SVG_MAX_VIEWBOX_DIM;
    const out = sanitizeSvg(
      wrap(`<rect width="1" height="1"/>`, `viewBox="0 0 ${ok} ${ok}"`),
    );
    expect(out).not.toBeNull();
  });

  it("odrzuca drzewa z liczbą elementów powyżej SVG_MAX_ELEMENTS", () => {
    const many = "<g/>".repeat(SVG_MAX_ELEMENTS + 50);
    expect(sanitizeSvg(wrap(many))).toBeNull();
  });

  it("akceptuje drzewa z liczbą elementów w okolicy 1/10 limitu", () => {
    const safeCount = Math.floor(SVG_MAX_ELEMENTS / 10);
    const many = "<g/>".repeat(safeCount);
    const out = sanitizeSvg(wrap(many));
    expect(out).not.toBeNull();
  });

  it("odrzuca SVG z dużą liczbą prymitywów filtra (fe*)", () => {
    const filters = Array.from(
      { length: SVG_MAX_FILTER_PRIMITIVES + 5 },
      () => `<feGaussianBlur stdDeviation="99"/>`,
    ).join("");
    const svg = wrap(`<filter id="f">${filters}</filter><rect width="1" height="1" filter="url(#f)"/>`);
    expect(sanitizeSvg(svg)).toBeNull();
  });

  it("akceptuje SVG z umiarkowaną liczbą prymitywów filtra", () => {
    const filters = Array.from({ length: 4 }, () => `<feGaussianBlur stdDeviation="2"/>`).join("");
    const svg = wrap(
      `<filter id="f">${filters}</filter><rect width="1" height="1" filter="url(#f)"/>`,
    );
    expect(sanitizeSvg(svg)).not.toBeNull();
  });

  it("odrzuca element z liczbą atrybutów powyżej limitu", () => {
    const attrs = Array.from(
      { length: SVG_MAX_ATTRIBUTES_PER_ELEMENT + 5 },
      (_, i) => `data-x${i}="v"`,
    ).join(" ");
    const svg = wrap(`<rect width="1" height="1" ${attrs}/>`);
    expect(sanitizeSvg(svg)).toBeNull();
  });

  it("sanityzacja kończy się w rozsądnym czasie dla dużego ale dopuszczalnego SVG", () => {
    const n = Math.floor(SVG_MAX_ELEMENTS / 5);
    const big = wrap(
      Array.from({ length: n }, (_, i) => `<rect width="1" height="1" data-i="${i}"/>`).join(""),
    );
    const t0 = performance.now();
    const out = sanitizeSvg(big);
    const dt = performance.now() - t0;
    expect(out).not.toBeNull();
    // Budżet hojny (jsdom jest wolny) — wykrywamy regresje O(n^2)+.
    expect(dt).toBeLessThan(3000);
  });

  it("guard wymiarów aktywuje się PRZED sanityzacją (script w środku też nie wycieka)", () => {
    const huge = SVG_MAX_VIEWBOX_DIM + 1;
    const out = sanitizeSvg(
      wrap(`<script>alert(1)</script><rect/>`, `viewBox="0 0 ${huge} ${huge}"`),
    );
    expect(out).toBeNull();
  });
});
