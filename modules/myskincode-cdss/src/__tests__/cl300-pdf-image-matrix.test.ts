/**
 * @vitest-environment jsdom
 *
 * Weryfikuje, że macierz transformacji `a 0 0 d e f cm` użyta do osadzenia
 * XObject loga Bujok Medical (operator `Do`) daje DOKŁADNE wymiary i pozycję
 * na stronie PDF (w punktach typograficznych), niezależnie od jednostek,
 * w których pracuje jsPDF (mm, pt, in, cm).
 *
 * Punktem odniesienia są stałe z `cl300-spec-export.ts`:
 *   - M (margines) = 15 user-units
 *   - headerH = 14 user-units, footerH = 7 user-units
 *   - aspect = 2/3 (źródłowe logo 2×3 — patrz DOM stubs)
 *   - headerLineY = max(27, 12 + headerH) = 27 user-units (top-down)
 *   - footerLineY = pageH_uu − max(16, 4 + footerH) = pageH_uu − 16 user-units
 *
 * Wynikowa macierz w PDF jest zawsze w PT — przeliczamy oczekiwania
 * mnożąc user-units * unitToPt(unit), dlatego dla każdego unitu osobno.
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

const PNG_BASE64 =
  "iVBORw0KGgoAAAANSUhEUgAAAAIAAAADCAIAAAA2iEnWAAAAEElEQVR4nGP4z8AARAwoFABE0AX7pM/egAAAAABJRU5ErkJggg==";
const PNG_DATAURL = `data:image/png;base64,${PNG_BASE64}`;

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

// jsPDF unit → pt
const U2PT: Record<string, number> = {
  pt: 1,
  mm: 72 / 25.4,
  cm: 72 / 2.54,
  in: 72,
};

interface Case { name: string; unit: "mm" | "pt" | "cm" | "in" }
const CASES: Case[] = [
  { name: "unit=mm", unit: "mm" },
  { name: "unit=pt", unit: "pt" },
  { name: "unit=cm", unit: "cm" },
  { name: "unit=in", unit: "in" },
];

// A4 w punktach (jsPDF używa identycznych wymiarów pt niezależnie od unitu).
const A4_W_PT = 595.28;
const A4_H_PT = 841.89;
// Tolerancja na zaokrąglenia jsPDF (4 miejsca po przecinku w cm-operatorze).
const TOL_PT = 0.6;

// Stałe z `cl300-spec-export.ts` (w user units).
const M_UU = 15;
const HEADER_H_UU = 14;
const FOOTER_H_UU = 7;
const ASPECT = 2 / 3;
const HEADER_W_UU = HEADER_H_UU * ASPECT;
const FOOTER_W_UU = FOOTER_H_UU * ASPECT;
// UWAGA: generator HARDCODUJE wysokość strony H=297 w user-units (mm-A4),
// więc layout nagłówka/stopki liczy się zawsze z 297 niezależnie od unitu.
// Page w PT pozostaje zawsze A4 = 841.89 (jsPDF normalizuje format='a4').
const H_UU = 297;
const HEADER_LINE_Y_UU = Math.max(27, 12 + HEADER_H_UU); // = 27
const HEADER_TOP_UU = HEADER_LINE_Y_UU - HEADER_H_UU - 2; // = 11
const FOOTER_LINE_Y_UU = H_UU - Math.max(16, 4 + FOOTER_H_UU); // = 281
const FOOTER_TOP_UU = FOOTER_LINE_Y_UU + 2; // = 283

describe("cl300-spec-export: macierz cm/Do osadza logo z poprawnymi wymiarami i pozycją niezależnie od jednostek", () => {
  it.each(CASES)("$name — header/footer zgodne co do pt", async (c) => {
    pdfOverride = { unit: c.unit, orientation: "p", format: "a4" };
    const { exportCL300Pdf } = await import("@/lib/cl300-spec-export");
    await exportCL300Pdf();
    expect(captured).not.toBeNull();

    const u2pt = U2PT[c.unit];
    expect(u2pt).toBeGreaterThan(0);
    // (layout w user-units jest stały; przeliczamy tylko *u2pt)

    // Oczekiwane wartości w PT (PDF user space).
    const expHeader = {
      w: HEADER_W_UU * u2pt,
      h: HEADER_H_UU * u2pt,
      x: M_UU * u2pt,
      // jsPDF y bottom-left = pageH_pt - (top_uu + h_uu) * u2pt
      y: A4_H_PT - (HEADER_TOP_UU + HEADER_H_UU) * u2pt,
    };
    const expFooter = {
      w: FOOTER_W_UU * u2pt,
      h: FOOTER_H_UU * u2pt,
      x: M_UU * u2pt,
      y: A4_H_PT - (FOOTER_TOP_UU + FOOTER_H_UU) * u2pt,
    };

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
    const pages = objects.filter((o) => /\/Type\s*\/Page(?!s)/.test(o.body));
    expect(pages.length).toBeGreaterThanOrEqual(1);

    for (const page of pages) {
      const stream = extractContentsRefs(page.body)
        .map((n) => byNum.get(n)?.body ?? "")
        .join("\n");
      const draws = extractImageDraws(stream, aliases);
      expect(draws.length, `strona #${page.num}: oczekiwane 2 rysowania loga`).toBe(2);

      // posortuj po y rosnąco: stopka (mniejsze y) zawsze pierwsza
      const sorted = [...draws].sort((a, b) => a.y - b.y);
      const [footer, header] = sorted;

      for (const [label, got, exp] of [
        ["header", header, expHeader] as const,
        ["footer", footer, expFooter] as const,
      ]) {
        expect(Math.abs(got.w - exp.w), `${label} w: got=${got.w} exp=${exp.w.toFixed(3)}`)
          .toBeLessThanOrEqual(TOL_PT);
        expect(Math.abs(got.h - exp.h), `${label} h: got=${got.h} exp=${exp.h.toFixed(3)}`)
          .toBeLessThanOrEqual(TOL_PT);
        expect(Math.abs(got.x - exp.x), `${label} x: got=${got.x} exp=${exp.x.toFixed(3)}`)
          .toBeLessThanOrEqual(TOL_PT);
        expect(Math.abs(got.y - exp.y), `${label} y: got=${got.y} exp=${exp.y.toFixed(3)}`)
          .toBeLessThanOrEqual(TOL_PT);
      }
    }
  });
});
