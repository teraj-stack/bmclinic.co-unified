/**
 * @vitest-environment jsdom
 *
 * Weryfikuje, że logo Bujok Medical NIE jest zniekształcane — w content
 * streamie PDF operator `cm` przed `/Alias Do` koduje skalowanie XObject,
 * a stosunek W/H musi odpowiadać zadanemu aspect ratio 2/3 niezależnie od:
 *   - jednostek dokumentu (mm, pt),
 *   - orientacji strony (portret, pejzaż),
 *   - rozmiaru strony (A4, A5, custom).
 *
 * Sprawdzamy zarówno header (większe logo) jak i footer (mniejsze).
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

interface Case {
  name: string;
  unit: string;
  orientation: string;
  format: unknown;
}
const CASES: Case[] = [
  { name: "mm × portret × A4", unit: "mm", orientation: "p", format: "a4" },
  { name: "mm × pejzaż × A4", unit: "mm", orientation: "l", format: "a4" },
  { name: "pt × portret × A4", unit: "pt", orientation: "p", format: "a4" },
  { name: "mm × portret × A5", unit: "mm", orientation: "p", format: "a5" },
  { name: "mm × portret × custom 250×350", unit: "mm", orientation: "p", format: [250, 350] },
];

// Zadany aspect ratio loga: szerokość/wysokość = 2/3.
const EXPECTED_AR = 2 / 3;
// Tolerancja na zaokrąglenia jsPDF (4 miejsca po przecinku w cm).
const AR_TOL = 0.01;

describe("cl300-spec-export: logo zachowuje aspect ratio 2/3 niezależnie od konfiguracji", () => {
  it.each(CASES)(
    "$name — każde wystąpienie loga ma W/H ≈ 2/3",
    async (c) => {
      pdfOverride = { unit: c.unit, orientation: c.orientation, format: c.format };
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

      const pages = objects.filter((o) => /\/Type\s*\/Page(?!s)/.test(o.body));
      expect(pages.length).toBeGreaterThanOrEqual(1);

      let totalDraws = 0;
      for (const page of pages) {
        const stream = extractContentsRefs(page.body)
          .map((n) => byNum.get(n)?.body ?? "")
          .join("\n");
        const draws = extractImageDraws(stream, aliases);
        expect(
          draws.length,
          `strona #${page.num}: brak ≥2 wywołań Do dla loga`,
        ).toBeGreaterThanOrEqual(2);
        totalDraws += draws.length;

        for (const d of draws) {
          expect(d.w, `strona #${page.num}: szerokość loga ≤ 0`).toBeGreaterThan(0);
          expect(d.h, `strona #${page.num}: wysokość loga ≤ 0`).toBeGreaterThan(0);
          const ar = d.w / d.h;
          expect(
            Math.abs(ar - EXPECTED_AR),
            `strona #${page.num}: aspect ratio ${ar.toFixed(4)} ≠ 2/3 (W=${d.w}, H=${d.h})`,
          ).toBeLessThanOrEqual(AR_TOL);
        }
      }
      expect(totalDraws).toBeGreaterThanOrEqual(2 * pages.length);
    },
  );
});
