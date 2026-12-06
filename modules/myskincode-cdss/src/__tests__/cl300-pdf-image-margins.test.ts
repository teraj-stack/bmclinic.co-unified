/**
 * @vitest-environment jsdom
 *
 * Weryfikuje, że logo Bujok Medical (nagłówek + stopka) NIGDY nie wychodzi
 * poza zaprogramowane marginesy lewy/prawy (M = 15 mm), niezależnie od
 * konfiguracji jsPDF — różne orientacje A4 oraz różne jednostki (mm, pt).
 *
 * Strategia:
 *   - mockujemy konstruktor `jsPDF`, by dla każdego przypadku podmienić
 *     `unit` i `orientation` na wartość z aktualnej iteracji,
 *   - generujemy PDF przez `exportCL300Pdf()` (lib hardkoduje `unit:"mm"`),
 *   - parsujemy surowy stream contentów i wyciągamy operacje `… cm /Iₓ Do`,
 *   - dla każdej strony sprawdzamy: `x ≥ leftMargin_pt`
 *     oraz `x + w ≤ pageW_pt − leftMargin_pt` (z tolerancją 0.6 pt).
 *
 * Skala: M = 15 (w jednostce źródłowej) → leftMargin_pt = 15 * UNIT_TO_PT.
 * Strona A4 w pt: 595.276 × 841.890 (portret) / 841.890 × 595.276 (pejzaż).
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

/** A4 w punktach (jsPDF: 595.28 × 841.89). */
const A4_W_PT = 595.28;
const A4_H_PT = 841.89;
const MM_TO_PT = 72 / 25.4;
const PT_TO_PT = 1;
const SOURCE_MARGIN = 15; // M w jednostce źródłowej (lib hardkoduje 15)
const TOL = 0.6;

interface Case {
  name: string;
  unit: string;
  orientation: "p" | "l";
  unitToPt: number;
  pageW_pt: number;
}
const CASES: Case[] = [
  { name: "mm × portret", unit: "mm", orientation: "p", unitToPt: MM_TO_PT, pageW_pt: A4_W_PT },
  { name: "mm × pejzaż", unit: "mm", orientation: "l", unitToPt: MM_TO_PT, pageW_pt: A4_H_PT },
  { name: "pt × portret", unit: "pt", orientation: "p", unitToPt: PT_TO_PT, pageW_pt: A4_W_PT },
];

describe("cl300-spec-export: logo nie wychodzi poza marginesy lewy/prawy", () => {
  it.each(CASES)("A4 $name — header/footer mieszczą się w obrębie marginesów", async (c) => {
    pdfOverride = { unit: c.unit, orientation: c.orientation, format: "a4" };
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

    const leftMargin_pt = SOURCE_MARGIN * c.unitToPt;
    const rightEdge_pt = c.pageW_pt - leftMargin_pt;

    const pages = objects.filter((o) => /\/Type\s*\/Page(?!s)/.test(o.body));
    expect(pages.length).toBeGreaterThanOrEqual(1);

    for (const page of pages) {
      const stream = extractContentsRefs(page.body)
        .map((n) => byNum.get(n)?.body ?? "")
        .join("\n");
      const draws = extractImageDraws(stream, aliases);
      expect(
        draws.length,
        `strona #${page.num}: brak wywołań Do dla loga`,
      ).toBeGreaterThanOrEqual(2);

      for (const d of draws) {
        // lewy brzeg: x >= leftMargin
        expect(
          d.x,
          `strona #${page.num}, alias ${d.alias}: x=${d.x.toFixed(2)} < leftMargin=${leftMargin_pt.toFixed(2)}`,
        ).toBeGreaterThanOrEqual(leftMargin_pt - TOL);
        // prawy brzeg: x + w <= pageW - leftMargin
        const right = d.x + d.w;
        expect(
          right,
          `strona #${page.num}, alias ${d.alias}: x+w=${right.toFixed(2)} > rightEdge=${rightEdge_pt.toFixed(2)}`,
        ).toBeLessThanOrEqual(rightEdge_pt + TOL);
        // dodatkowo: wymiar nie przekracza całej szerokości "bezpiecznej"
        expect(d.w).toBeLessThanOrEqual(c.pageW_pt - 2 * leftMargin_pt + TOL);
      }
    }
  });
});
