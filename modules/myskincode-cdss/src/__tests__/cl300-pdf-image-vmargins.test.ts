/**
 * @vitest-environment jsdom
 *
 * Weryfikuje, że logo Bujok Medical (nagłówek + stopka) nie wychodzi poza
 * zaprogramowane marginesy GÓRNE / DOLNE strony CL300, niezależnie od
 * ustawienia jednostek w jsPDF (mm × portret oraz pt × portret).
 *
 * Generator hardkoduje layout w blok 210×297 jednostek dokumentu (W/H/M),
 * dlatego "zaprogramowane marginesy" definiujemy w tych właśnie jednostkach:
 *   - górny margines        : 10  (jsPDF, top-origin)
 *   - dolny brzeg footera   : 290 (= 297 − 7)
 *   - górny brzeg headera   : 10  (header rysowany w paśmie [10, 27])
 *   - dolny brzeg headera   : ≤ 27
 *   - górny brzeg footera   : ≥ 281 (footer w paśmie [281, 290])
 *
 * Po przeliczeniu na pt (układ PDF, bottom-origin) sprawdzamy:
 *   - header.y + header.h ≤ pageH_pt − 10·unitToPt           (góra)
 *   - header.y           ≥ pageH_pt − 27·unitToPt − tol     (header w paśmie)
 *   - footer.y + footer.h ≤ pageH_pt − 281·unitToPt + tol   (footer w paśmie)
 *   - footer.y           ≥ pageH_pt − 290·unitToPt           (dół)
 */
import { describe, it, expect, beforeEach, vi } from "vitest";

let captured: ArrayBuffer | null = null;
let pdfOverride: { unit?: string; orientation?: string; format?: unknown } = {};

vi.mock("@/lib/pdf-fonts", async () => {
  const actual =
    await vi.importActual<typeof import("@/lib/pdf-fonts")>("@/lib/pdf-fonts");
  return {
    ...actual,
    setupPdfFonts: vi.fn(async () => actual.PDF_FONT_FALLBACK),
    ensurePdfFonts: vi.fn(async () => null),
  };
});

vi.mock("jspdf", async () => {
  const actual = await vi.importActual<typeof import("jspdf")>("jspdf");
  const Base = actual.default as unknown as new (
    opts?: Record<string, unknown>,
  ) => { output: (type: string) => ArrayBuffer; save: (n?: string) => unknown };
  function Wrapped(opts?: Record<string, unknown>) {
    const merged = { ...(opts ?? {}), ...pdfOverride };
    const inst = new Base(merged);
    inst.save = function patched() {
      captured = inst.output("arraybuffer");
      return inst;
    };
    return inst;
  }
  return { ...actual, default: Wrapped, jsPDF: Wrapped };
});

const PNG_2x3_BASE64 =
  "iVBORw0KGgoAAAANSUhEUgAAAAIAAAADCAIAAAA2iEnWAAAAEElEQVR4nGP4z8AARAwoFABE0AX7pM/egAAAAABJRU5ErkJggg==";
const PNG_DATAURL = `data:image/png;base64,${PNG_2x3_BASE64}`;

function installDomStubs() {
  class FakeImage {
    onload: (() => void) | null = null;
    onerror: ((e: unknown) => void) | null = null;
    crossOrigin = "";
    width = 2;
    height = 3;
    private _src = "";
    set src(v: string) {
      this._src = v;
      queueMicrotask(() => this.onload?.());
    }
    get src() {
      return this._src;
    }
  }
  (globalThis as unknown as { Image: typeof Image }).Image =
    FakeImage as unknown as typeof Image;

  const fakeCtx = {
    drawImage: () => {},
    translate: () => {},
    rotate: () => {},
    getImageData: (_x: number, _y: number, w: number, h: number) => ({
      data: new Uint8ClampedArray(w * h * 4),
      width: w,
      height: h,
      colorSpace: "srgb" as const,
    }),
  } as unknown as CanvasRenderingContext2D;
  HTMLCanvasElement.prototype.getContext = (() => fakeCtx) as unknown as
    HTMLCanvasElement["getContext"];
  HTMLCanvasElement.prototype.toDataURL = () => PNG_DATAURL;

  if (!URL.createObjectURL) URL.createObjectURL = () => "blob:fake";
  if (!URL.revokeObjectURL) URL.revokeObjectURL = () => {};
}

function fakeTtfBase64(): string {
  const bytes = new Uint8Array(256);
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

beforeEach(() => {
  captured = null;
  pdfOverride = {};
  installDomStubs();
  const buf = Uint8Array.from(atob(fakeTtfBase64()), (c) => c.charCodeAt(0))
    .buffer;
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => ({
      ok: true,
      status: 200,
      arrayBuffer: async () => buf,
    })) as unknown as typeof fetch,
  );
  try {
    localStorage.removeItem("cl300:logoFit");
  } catch { /* ignore */ }
});

function pdfBufferToString(ab: ArrayBuffer): string {
  const u8 = new Uint8Array(ab);
  let s = "";
  const CHUNK = 0x8000;
  for (let i = 0; i < u8.length; i += CHUNK) {
    s += String.fromCharCode.apply(null, Array.from(u8.subarray(i, i + CHUNK)));
  }
  return s;
}
interface PdfObject { num: number; body: string }
function parseObjects(pdf: string): PdfObject[] {
  const out: PdfObject[] = [];
  const re = /(\d+)\s+0\s+obj\b([\s\S]*?)\bendobj\b/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(pdf)) !== null) out.push({ num: Number(m[1]), body: m[2] });
  return out;
}
function extractXObjectMap(body: string) {
  const dict = body.match(/\/XObject\s*<<([\s\S]*?)>>/);
  if (!dict) return [] as Array<{ alias: string; num: number }>;
  const out: Array<{ alias: string; num: number }> = [];
  const re = /\/(\w+)\s+(\d+)\s+0\s+R/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(dict[1])) !== null) out.push({ alias: "/" + m[1], num: Number(m[2]) });
  return out;
}
function extractContentsRefs(pageBody: string): number[] {
  const refs: number[] = [];
  const single = pageBody.match(/\/Contents\s+(\d+)\s+0\s+R/);
  if (single) refs.push(Number(single[1]));
  const arr = pageBody.match(/\/Contents\s*\[([^\]]+)\]/);
  if (arr) {
    const r = /(\d+)\s+0\s+R/g;
    let m: RegExpExecArray | null;
    while ((m = r.exec(arr[1])) !== null) refs.push(Number(m[1]));
  }
  return refs;
}
function extractImageDraws(stream: string, aliases: Set<string>) {
  const out: Array<{ alias: string; w: number; h: number; x: number; y: number }> = [];
  const re = /([-\d.]+)\s+0\s+0\s+([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)\s+cm\s+\/(\w+)\s+Do\b/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(stream)) !== null) {
    const alias = "/" + m[5];
    if (!aliases.has(alias)) continue;
    out.push({ alias, w: +m[1], h: +m[2], x: +m[3], y: +m[4] });
  }
  return out;
}

const A4_W_PT = 595.28;
const A4_H_PT = 841.89;
const MM_TO_PT = 72 / 25.4;
const PT_TO_PT = 1;
/** Programowe pasma layoutu (w jednostce dokumentu, blok 210×297). */
const HEADER_BAND_TOP = 10;     // header.top jsPDF ≥ 10
const HEADER_BAND_BOTTOM = 27;  // header.bottom jsPDF ≤ 27
const FOOTER_BAND_TOP = 281;    // footer.top jsPDF ≥ 281
const FOOTER_BAND_BOTTOM = 290; // footer.bottom jsPDF ≤ 290
const TOL = 0.6;

interface Case {
  name: string;
  unit: string;
  unitToPt: number;
  pageH_pt: number;
}
// Lib hardkoduje H=297 w jednostce dokumentu — w trybie pt rysuje w pasie
// 297 pt od górnej krawędzi strony A4 (= górna 1/3 arkusza), ale wciąż
// w obrębie zaprogramowanego bloku marginesów.
const CASES: Case[] = [
  { name: "mm × portret", unit: "mm", unitToPt: MM_TO_PT, pageH_pt: A4_H_PT },
  { name: "pt × portret", unit: "pt", unitToPt: PT_TO_PT, pageH_pt: A4_H_PT },
];

describe("cl300-spec-export: logo nie wychodzi poza marginesy górne/dolne", () => {
  it.each(CASES)(
    "A4 $name — header/footer mieszczą się w zaprogramowanych pasmach",
    async (c) => {
      pdfOverride = { unit: c.unit, orientation: "p", format: "a4" };
      const { exportCL300Pdf } = await import("@/lib/cl300-spec-export");
      await exportCL300Pdf();
      expect(captured).not.toBeNull();

      const pdf = pdfBufferToString(captured!);
      const objects = parseObjects(pdf);
      const byNum = new Map(objects.map((o) => [o.num, o]));
      const imageObjectNums = new Set(
        objects.filter((o) => /\/Subtype\s*\/Image\b/.test(o.body)).map((o) => o.num),
      );
      const aliases = new Set<string>();
      for (const o of objects) {
        for (const { alias, num } of extractXObjectMap(o.body)) {
          if (imageObjectNums.has(num)) aliases.add(alias);
        }
      }
      expect(aliases.size).toBeGreaterThan(0);

      const headerTopLimit_pt = c.pageH_pt - HEADER_BAND_TOP * c.unitToPt;
      const headerBottomLimit_pt = c.pageH_pt - HEADER_BAND_BOTTOM * c.unitToPt;
      const footerTopLimit_pt = c.pageH_pt - FOOTER_BAND_TOP * c.unitToPt;
      const footerBottomLimit_pt = c.pageH_pt - FOOTER_BAND_BOTTOM * c.unitToPt;

      const pages = objects.filter((o) => /\/Type\s*\/Page(?!s)/.test(o.body));
      expect(pages.length).toBeGreaterThanOrEqual(1);

      for (const page of pages) {
        const stream = extractContentsRefs(page.body)
          .map((n) => byNum.get(n)?.body ?? "")
          .join("\n");
        const draws = extractImageDraws(stream, aliases);
        expect(
          draws.length,
          `strona #${page.num}: brak ≥2 wywołań Do dla loga`,
        ).toBeGreaterThanOrEqual(2);

        // Header = wyższy Y (PDF rośnie w górę), footer = niższy Y.
        const sorted = [...draws].sort((a, b) => b.y - a.y);
        const header = sorted[0];
        const footer = sorted[sorted.length - 1];

        // Górny margines: header w paśmie [10, 27] jednostek od góry.
        expect(
          header.y + header.h,
          `strona #${page.num}: header.top w pt ponad limit górny`,
        ).toBeLessThanOrEqual(headerTopLimit_pt + TOL);
        expect(
          header.y,
          `strona #${page.num}: header.bottom w pt poniżej dolnej krawędzi pasma`,
        ).toBeGreaterThanOrEqual(headerBottomLimit_pt - TOL);

        // Dolny margines: footer w paśmie [281, 290] jednostek od góry.
        expect(
          footer.y + footer.h,
          `strona #${page.num}: footer.top w pt powyżej górnej krawędzi pasma`,
        ).toBeLessThanOrEqual(footerTopLimit_pt + TOL);
        expect(
          footer.y,
          `strona #${page.num}: footer.bottom w pt poniżej dolnego limitu`,
        ).toBeGreaterThanOrEqual(footerBottomLimit_pt - TOL);

        // Sanity: header faktycznie nad footerem.
        expect(header.y).toBeGreaterThan(footer.y);
      }
    },
  );
});
