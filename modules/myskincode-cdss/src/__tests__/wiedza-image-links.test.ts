import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { parse } from "@babel/parser";
import _traverse from "@babel/traverse";
import type { JSXElement, JSXAttribute } from "@babel/types";

// @babel/traverse default export interop
const traverse = (_traverse as unknown as { default: typeof _traverse }).default ?? _traverse;

const ROUTES_DIR = resolve(__dirname, "..", "routes");

// Whitelist of valid Device route paths (Urządzenia).
const DEVICE_ROUTES = new Set([
  "/cl300",
  "/pico",
  "/plasma",
  "/tulowy",
  "/renaissance",
]);

type ImgLink = { src: string; alt: string; to: string | null };

function getAttr(el: JSXElement, name: string): string | null {
  const attr = el.openingElement.attributes.find(
    (a): a is JSXAttribute => a.type === "JSXAttribute" && a.name.name === name,
  );
  if (!attr || !attr.value) return null;
  if (attr.value.type === "StringLiteral") return attr.value.value;
  if (
    attr.value.type === "JSXExpressionContainer" &&
    attr.value.expression.type === "StringLiteral"
  ) {
    return attr.value.expression.value;
  }
  return null;
}

function elementName(el: JSXElement): string {
  const n = el.openingElement.name;
  if (n.type === "JSXIdentifier") return n.name;
  return "";
}

function collectImgLinks(file: string): ImgLink[] {
  const code = readFileSync(file, "utf8");
  const ast = parse(code, {
    sourceType: "module",
    plugins: ["typescript", "jsx"],
  });

  const results: ImgLink[] = [];
  const linkStack: (string | null)[] = [];

  traverse(ast, {
    JSXElement: {
      enter(path) {
        const el = path.node;
        const name = elementName(el);
        if (name === "Link") {
          linkStack.push(getAttr(el, "to"));
        }
        if (name === "img") {
          const enclosingLinkTo = [...linkStack].reverse().find((v) => v !== undefined);
          results.push({
            src: getAttr(el, "src") ?? "",
            alt: getAttr(el, "alt") ?? "",
            to: enclosingLinkTo ?? null,
          });
        }
      },
      exit(path) {
        if (elementName(path.node) === "Link") linkStack.pop();
      },
    },
  });

  return results;
}

const WIEDZA_ARTICLE_FILES = readdirSync(ROUTES_DIR)
  .filter((f) => f.startsWith("wiedza.") && f.endsWith(".tsx") && f !== "wiedza.tsx")
  .map((f) => join(ROUTES_DIR, f));

describe("Wiedza — obrazki w artykułach linkują do stron Urządzenia", () => {
  it("znaleziono pliki artykułów Wiedzy", () => {
    expect(WIEDZA_ARTICLE_FILES.length).toBeGreaterThan(0);
  });

  for (const file of WIEDZA_ARTICLE_FILES) {
    const rel = file.split("/routes/")[1];
    describe(rel, () => {
      const imgs = collectImgLinks(file);

      it("zawiera co najmniej jeden <img>", () => {
        expect(imgs.length).toBeGreaterThan(0);
      });

      for (const [i, img] of imgs.entries()) {
        const label = `img[${i}] alt="${img.alt.slice(0, 40)}"`;
        it(`${label} jest opakowany w <Link>`, () => {
          expect(img.to, `obrazek ${img.src} nie jest w <Link>`).not.toBeNull();
        });
        it(`${label} prowadzi do poprawnej strony Urządzenia`, () => {
          expect(
            img.to && DEVICE_ROUTES.has(img.to),
            `obrazek ${img.src} linkuje do "${img.to}", oczekiwano jednej z: ${[...DEVICE_ROUTES].join(", ")}`,
          ).toBe(true);
        });
      }
    });
  }
});
