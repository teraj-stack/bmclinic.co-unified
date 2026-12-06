/**
 * @vitest-environment jsdom
 *
 * Testy sanityzacji SVG (src/lib/sanitize-svg.ts).
 * Sprawdzamy że niebezpieczne treści (script, on*, javascript:, foreignObject,
 * iframe, use z external href, style z expression/@import) są usuwane,
 * a bezpieczna grafika (path/circle/g + viewBox/fill) jest zachowywana.
 */
import { describe, it, expect } from "vitest";
import { sanitizeSvg, svgStringToDataUrl } from "@/lib/sanitize-svg";

const wrap = (inner: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10">${inner}</svg>`;

describe("sanitizeSvg", () => {
  it("zwraca null dla nie-SVG", () => {
    expect(sanitizeSvg("<html><body>x</body></html>")).toBeNull();
    expect(sanitizeSvg("not xml")).toBeNull();
    expect(sanitizeSvg("")).toBeNull();
  });

  it("zachowuje bezpieczne elementy graficzne", () => {
    const out = sanitizeSvg(wrap(`<path d="M0 0h10v10H0z" fill="#000"/>`));
    expect(out).not.toBeNull();
    expect(out!).toContain("<path");
    expect(out!).toContain('d="M0 0h10v10H0z"');
  });

  it("usuwa <script>", () => {
    const out = sanitizeSvg(wrap(`<script>alert(1)</script><circle r="1"/>`));
    expect(out).not.toBeNull();
    expect(out!.toLowerCase()).not.toContain("<script");
    expect(out!.toLowerCase()).not.toContain("alert(1)");
    expect(out!).toContain("<circle");
  });

  it("usuwa <foreignObject>", () => {
    const out = sanitizeSvg(
      wrap(`<foreignObject><div onclick="x()">hi</div></foreignObject>`),
    );
    expect(out).not.toBeNull();
    expect(out!.toLowerCase()).not.toContain("foreignobject");
    expect(out!).not.toContain("onclick");
  });

  it("usuwa <iframe>, <object>, <embed>, <style>, <link>, <meta>", () => {
    const out = sanitizeSvg(
      wrap(
        `<iframe src="http://evil"></iframe>` +
          `<object data="x"></object>` +
          `<embed src="x"/>` +
          `<style>* { background: url(javascript:1) }</style>` +
          `<link rel="stylesheet" href="http://evil/x.css"/>` +
          `<meta http-equiv="refresh" content="0;url=http://evil"/>` +
          `<rect width="1" height="1"/>`,
      ),
    );
    expect(out).not.toBeNull();
    const lower = out!.toLowerCase();
    for (const t of ["<iframe", "<object", "<embed", "<style", "<link", "<meta"]) {
      expect(lower).not.toContain(t);
    }
    expect(out!).toContain("<rect");
  });

  it("usuwa atrybuty on* (onclick, onload, onmouseover)", () => {
    const out = sanitizeSvg(
      wrap(
        `<circle r="1" onclick="alert(1)" onload="x()" onmouseover="y()"/>`,
      ),
    );
    expect(out).not.toBeNull();
    const lower = out!.toLowerCase();
    expect(lower).not.toContain("onclick");
    expect(lower).not.toContain("onload");
    expect(lower).not.toContain("onmouseover");
    expect(out!).toContain("<circle");
  });

  it("usuwa href / xlink:href z javascript:", () => {
    const out = sanitizeSvg(
      wrap(
        `<a href="javascript:alert(1)"><text>x</text></a>` +
          `<a xmlns:xlink="http://www.w3.org/1999/xlink" xlink:href="javascript:alert(2)"><text>y</text></a>`,
      ),
    );
    expect(out).not.toBeNull();
    expect(out!.toLowerCase()).not.toContain("javascript:");
  });

  it("zachowuje bezpieczne href (#fragment, https://)", () => {
    const out = sanitizeSvg(
      wrap(
        `<a href="#section"><text>x</text></a>` +
          `<a href="https://example.com"><text>y</text></a>`,
      ),
    );
    expect(out).not.toBeNull();
    expect(out!).toContain('href="#section"');
    expect(out!).toContain('href="https://example.com"');
  });

  it("usuwa <use> (może odwoływać się do zewnętrznych zasobów)", () => {
    const out = sanitizeSvg(
      wrap(
        `<use xmlns:xlink="http://www.w3.org/1999/xlink" xlink:href="http://evil.example/x.svg#a"/>` +
          `<rect width="1" height="1"/>`,
      ),
    );
    expect(out).not.toBeNull();
    expect(out!.toLowerCase()).not.toContain("<use");
    expect(out!).toContain("<rect");
  });

  it("usuwa style z expression() / @import / javascript:", () => {
    const out = sanitizeSvg(
      wrap(
        `<rect width="1" height="1" style="width:expression(alert(1))"/>` +
          `<rect width="1" height="1" style="background:url(javascript:alert(1))"/>` +
          `<rect width="1" height="1" style="@import url(http://evil)"/>` +
          `<rect width="1" height="1" style="fill:#fff"/>`,
      ),
    );
    expect(out).not.toBeNull();
    const lower = out!.toLowerCase();
    expect(lower).not.toContain("expression(");
    expect(lower).not.toContain("javascript:");
    expect(lower).not.toContain("@import");
    // bezpieczny styl zostaje
    expect(out!).toContain('style="fill:#fff"');
  });

  it("usuwa dowolne atrybuty zawierające javascript:", () => {
    const out = sanitizeSvg(
      wrap(`<image width="1" height="1" data-src="JavaScript:alert(1)"/>`),
    );
    expect(out).not.toBeNull();
    expect(out!.toLowerCase()).not.toContain("javascript:");
  });

  it("zwraca null dla zepsutego XML", () => {
    expect(sanitizeSvg("<svg><path d='")).toBeNull();
  });
});

describe("svgStringToDataUrl", () => {
  it("zwraca data: URL z poprawnym MIME i base64", () => {
    const url = svgStringToDataUrl(wrap(`<rect width="1" height="1"/>`));
    expect(url.startsWith("data:image/svg+xml;base64,")).toBe(true);
    const decoded = atob(url.split(",")[1]);
    expect(decoded).toContain("<svg");
    expect(decoded).toContain("<rect");
  });
});
