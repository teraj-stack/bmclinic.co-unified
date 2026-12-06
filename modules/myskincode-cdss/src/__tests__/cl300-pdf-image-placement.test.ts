/**
 * @vitest-environment jsdom
 *
 * Weryfikuje, że logo Bujok Medical jest rysowane na właściwej stronie CL300
 * z oczekiwanymi współrzędnymi i skalowaniem w strumieniu treści PDF.
 *
 * jsPDF dla każdego `addImage(x, y, w, h)` emituje sekwencję:
 *     q  W 0 0 H X Y cm  /Iₓ Do  Q
 * gdzie:
 *   - W, H — szerokość/wysokość w punktach (pt),
 *   - X, Y — pozycja LEWEGO-DOLNEGO rogu w pt (układ PDF: origin bottom-left),
 *   - jednostka źródłowa to mm, więc pt = mm * 72/25.4.
 *
 * Test sprawdza, że NA KAŻDEJ stronie:
 *   1) są co najmniej DWA wywołania `Do` dla aliasów obrazu (nagłówek + stopka),
 *   2) jedno z nich ma Y bliskie GÓRY strony (nagłówek),
 *   3) drugie ma Y bliskie DOŁU strony (stopka),
 *   4) wymiary (W, H) w pt odpowiadają wartościom w mm wyliczonym z
 *      `pdfLogoDims` (fit="original", aspect=2/3) z tolerancją 0.5 pt.
 */
import { describe, it, expect, beforeEach, vi } from "vitest";

let captured: ArrayBuffer | null = null;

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
    ...a: unknown[]
  ) => { output: (type: string) => ArrayBuffer; save: (n?: string) => unknown };
  function Wrapped(...args: unknown[]) {
    const inst = new Base(...args);
    inst.save = function patched() {
      captured = inst.output("arraybuffer");
      return inst;
    };
    return inst;
  }
  return { ...actual, default: Wrapped, jsPDF: Wrapped };
});

// PNG 2×3 RGB (aspect = 2/3) — pochodzi z istniejącego testu image-params.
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
  // Wymuś tryb "original" (deterministyczne wymiary loga).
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
function extractXObjectMap(body: string): Array<{ alias: string; num: number }> {
  const dict = body.match(/\/XObject\s*<<([\s\S]*?)>>/);
  if (!dict) return [];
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

/** Wyciąga wszystkie operatory rysowania XObject obrazu wraz z poprzedzającą
 *  macierzą `cm`: [W 0 0 H X Y]. Format pasujący do tego, co emituje jsPDF. */
function extractImageDraws(stream: string, aliases: Set<string>): Array<{
  alias: string; w: number; h: number; x: number; y: number;
}> {
  const out: Array<{ alias: string; w: number; h: number; x: number; y: number }> = [];
  // q  W 0 0 H X Y cm  /Alias Do  Q   (W,H,X,Y to liczby z opcjonalnym znakiem)
  const re = /([-\d.]+)\s+0\s+0\s+([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)\s+cm\s+\/(\w+)\s+Do\b/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(stream)) !== null) {
    const alias = "/" + m[5];
    if (!aliases.has(alias)) continue;
    out.push({
      alias,
      w: Number(m[1]),
      h: Number(m[2]),
      x: Number(m[3]),
      y: Number(m[4]),
    });
  }
  return out;
}

const MM_TO_PT = 72 / 25.4;

describe("cl300-spec-export: pozycjonowanie i skalowanie XObject loga", () => {
  it("każda strona rysuje logo w nagłówku (góra) i stopce (dół) z poprawnymi wymiarami w pt", async () => {
    const { exportCL300Pdf } = await import("@/lib/cl300-spec-export");
    await exportCL300Pdf();
    expect(captured).not.toBeNull();

    const pdf = pdfBufferToString(captured!);
    const objects = parseObjects(pdf);
    const byNum = new Map(objects.map((o) => [o.num, o]));

    // 1) Aliasy XObject obrazu (np. /I0).
    const imageObjectNums = new Set(
      objects.filter((o) => /\/Subtype\s*\/Image\b/.test(o.body)).map((o) => o.num),
    );
    const imageAliases = new Set<string>();
    for (const o of objects) {
      for (const { alias, num } of extractXObjectMap(o.body)) {
        if (imageObjectNums.has(num)) imageAliases.add(alias);
      }
    }
    expect(imageAliases.size).toBeGreaterThan(0);

    // 2) Oczekiwane wymiary loga w mm (fit="original", aspect 2/3).
    const aspect = 2 / 3;
    const headerH_mm = 14, headerW_mm = 14 * aspect;
    const footerH_mm = 7, footerW_mm = 7 * aspect;
    const pageH_pt = 297 * MM_TO_PT; // A4 portrait

    const pages = objects.filter((o) => /\/Type\s*\/Page(?!s)/.test(o.body));
    expect(pages.length).toBeGreaterThanOrEqual(1);

    const TOL = 0.6; // pt
    for (const page of pages) {
      const stream = extractContentsRefs(page.body)
        .map((n) => byNum.get(n)?.body ?? "")
        .join("\n");
      const draws = extractImageDraws(stream, imageAliases);

      expect(
        draws.length,
        `strona #${page.num}: oczekiwano ≥ 2 wywołań Do dla loga, było ${draws.length}`,
      ).toBeGreaterThanOrEqual(2);

      // Najwyższy Y = nagłówek, najniższy Y = stopka (układ PDF rośnie w górę).
      const sorted = [...draws].sort((a, b) => b.y - a.y);
      const header = sorted[0];
      const footer = sorted[sorted.length - 1];

      // a) Pozycje pionowe — nagłówek w górnej ćwiartce, stopka w dolnej.
      expect(header.y).toBeGreaterThan(pageH_pt * 0.75);
      expect(footer.y).toBeLessThan(pageH_pt * 0.25);

      // b) Skalowanie nagłówka.
      expect(header.w).toBeCloseTo(headerW_mm * MM_TO_PT, 0);
      expect(header.h).toBeCloseTo(headerH_mm * MM_TO_PT, 0);
      expect(Math.abs(header.w - headerW_mm * MM_TO_PT)).toBeLessThan(TOL);
      expect(Math.abs(header.h - headerH_mm * MM_TO_PT)).toBeLessThan(TOL);

      // c) Skalowanie stopki.
      expect(footer.w).toBeCloseTo(footerW_mm * MM_TO_PT, 0);
      expect(footer.h).toBeCloseTo(footerH_mm * MM_TO_PT, 0);
      expect(Math.abs(footer.w - footerW_mm * MM_TO_PT)).toBeLessThan(TOL);
      expect(Math.abs(footer.h - footerH_mm * MM_TO_PT)).toBeLessThan(TOL);

      // d) X w obu przypadkach to lewy margines M=15 mm.
      const expectedX_pt = 15 * MM_TO_PT;
      expect(Math.abs(header.x - expectedX_pt)).toBeLessThan(TOL);
      expect(Math.abs(footer.x - expectedX_pt)).toBeLessThan(TOL);
    }
  });

  it("współrzędne Y odpowiadają headerLineY / footerLineY z generatora", async () => {
    const { exportCL300Pdf } = await import("@/lib/cl300-spec-export");
    await exportCL300Pdf();

    const pdf = pdfBufferToString(captured!);
    const objects = parseObjects(pdf);
    const byNum = new Map(objects.map((o) => [o.num, o]));
    const imageObjectNums = new Set(
      objects.filter((o) => /\/Subtype\s*\/Image\b/.test(o.body)).map((o) => o.num),
    );
    const imageAliases = new Set<string>();
    for (const o of objects) {
      for (const { alias, num } of extractXObjectMap(o.body)) {
        if (imageObjectNums.has(num)) imageAliases.add(alias);
      }
    }

    // Z generatora (fit="original", aspect=2/3):
    //   headerLineY = max(27, 12 + 14) = 27   → image top jsPDF: 11 mm
    //   footerLineY = 297 - max(16, 11) = 281 → image top jsPDF: 283 mm
    // W PDF (origin bottom-left) Y = pageH - (top + height):
    const pageH = 297;
    const expHeaderY_pt = (pageH - (11 + 14)) * MM_TO_PT; // 272 mm
    const expFooterY_pt = (pageH - (283 + 7)) * MM_TO_PT; //   7 mm

    const firstPage = objects.find((o) => /\/Type\s*\/Page(?!s)/.test(o.body))!;
    const stream = extractContentsRefs(firstPage.body)
      .map((n) => byNum.get(n)?.body ?? "")
      .join("\n");
    const draws = extractImageDraws(stream, imageAliases);
    expect(draws.length).toBeGreaterThanOrEqual(2);

    const sorted = [...draws].sort((a, b) => b.y - a.y);
    expect(Math.abs(sorted[0].y - expHeaderY_pt)).toBeLessThan(0.6);
    expect(Math.abs(sorted[sorted.length - 1].y - expFooterY_pt)).toBeLessThan(0.6);
  });
});
