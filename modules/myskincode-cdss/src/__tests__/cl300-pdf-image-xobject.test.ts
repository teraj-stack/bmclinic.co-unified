/**
 * @vitest-environment jsdom
 *
 * Generuje realny PDF przez `exportCL300Pdf` (BEZ mocka jsPDF), parsuje
 * surowe bajty wynikowego dokumentu i weryfikuje, że na KAŻDEJ stronie
 * istnieje odwołanie do XObject typu Image (logo Bujok Medical).
 */
import { describe, it, expect, beforeEach, vi } from "vitest";

let captured: ArrayBuffer | null = null;

// Test skupia się na osadzeniu XObject obrazu — nie na ładowaniu TTF.
// Pomijamy setupPdfFonts (jsPDF w node nie potrafi sparsować naszego
// pseudo-TTF), zwracając od razu helvetica.
vi.mock("@/lib/pdf-fonts", async () => {
  const actual =
    await vi.importActual<typeof import("@/lib/pdf-fonts")>("@/lib/pdf-fonts");
  return {
    ...actual,
    setupPdfFonts: vi.fn(async () => actual.PDF_FONT_FALLBACK),
    ensurePdfFonts: vi.fn(async () => null),
  };
});

// jsPDF kopiuje API per-instancja — `save` musi być nadpisane na instancji,
// nie na prototypie. Mockujemy moduł, zachowując realny silnik PDF.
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


// Prawdziwy, minimalny 1×1 transparent PNG — jsPDF musi go sparsować, żeby
// w ogóle utworzyć XObject /Subtype /Image.
const TINY_PNG_BASE64 =
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGNgYGBgAAAABQABpfZFQAAAAABJRU5ErkJggg==";
const TINY_PNG_DATAURL = `data:image/png;base64,${TINY_PNG_BASE64}`;

function fakeTtfBase64(): string {
  const bytes = new Uint8Array(256);
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

function installDomStubs() {
  class FakeImage {
    onload: (() => void) | null = null;
    onerror: ((e: unknown) => void) | null = null;
    crossOrigin = "";
    width = 32;
    height = 32;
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
  HTMLCanvasElement.prototype.toDataURL = () => TINY_PNG_DATAURL;

  if (!URL.createObjectURL) URL.createObjectURL = () => "blob:fake";
  if (!URL.revokeObjectURL) URL.revokeObjectURL = () => {};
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
});


// ── Pomocnicze: prymitywny parser obiektów PDF (jsPDF nie kompresuje treści
// domyślnie, więc można działać na tekście ASCII).
function pdfBufferToString(ab: ArrayBuffer): string {
  const u8 = new Uint8Array(ab);
  let s = "";
  const CHUNK = 0x8000;
  for (let i = 0; i < u8.length; i += CHUNK) {
    s += String.fromCharCode.apply(null, Array.from(u8.subarray(i, i + CHUNK)));
  }
  return s;
}

interface PdfObject {
  num: number;
  body: string;
}

function parseObjects(pdf: string): PdfObject[] {
  const out: PdfObject[] = [];
  const re = /(\d+)\s+0\s+obj\b([\s\S]*?)\bendobj\b/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(pdf)) !== null) {
    out.push({ num: Number(m[1]), body: m[2] });
  }
  return out;
}

/** Z dictu /XObject << /I0 5 0 R /I1 8 0 R >> zwraca pary alias→objNum. */
function extractXObjectMap(body: string): Array<{ alias: string; num: number }> {
  const dict = body.match(/\/XObject\s*<<([\s\S]*?)>>/);
  if (!dict) return [];
  const out: Array<{ alias: string; num: number }> = [];
  const re = /\/(\w+)\s+(\d+)\s+0\s+R/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(dict[1])) !== null) {
    out.push({ alias: "/" + m[1], num: Number(m[2]) });
  }
  return out;
}

/** Z page body wyciągnij listę indirect refów /Contents. */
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


describe("cl300-spec-export: XObject /Image obecny na każdej stronie PDF", () => {
  it("każda strona faktycznie maluje XObject obrazu (operator `/Iₓ Do`)", async () => {
    const { exportCL300Pdf } = await import("@/lib/cl300-spec-export");
    await exportCL300Pdf();

    expect(captured).not.toBeNull();
    const pdf = pdfBufferToString(captured!);
    expect(pdf.startsWith("%PDF-")).toBe(true);

    const objects = parseObjects(pdf);
    const byNum = new Map(objects.map((o) => [o.num, o]));
    expect(objects.length).toBeGreaterThan(0);

    // 1) Numery obiektów będących obrazami.
    const imageObjectNums = new Set(
      objects
        .filter((o) => /\/Subtype\s*\/Image\b/.test(o.body))
        .map((o) => o.num),
    );
    expect(imageObjectNums.size).toBeGreaterThan(0);

    // 2) Z wszystkich Resources zbierz aliasy → image-objNum (np. /I0 → 21).
    //    Resources jest najczęściej współdzielonym obiektem (np. `2 0 R`).
    const imageAliases = new Set<string>();
    for (const o of objects) {
      for (const { alias, num } of extractXObjectMap(o.body)) {
        if (imageObjectNums.has(num)) imageAliases.add(alias);
      }
    }
    expect(imageAliases.size).toBeGreaterThan(0);

    // 3) Znajdź wszystkie strony.
    const pages = objects.filter((o) => /\/Type\s*\/Page(?!s)/.test(o.body));
    expect(pages.length).toBeGreaterThanOrEqual(1);

    // 4) Każda strona musi mieć w content streamie operator `/Iₓ Do` dla
    //    przynajmniej jednego ze znanych aliasów obrazu.
    const offenders: number[] = [];
    for (const page of pages) {
      const contentRefs = extractContentsRefs(page.body);
      const streams = contentRefs
        .map((n) => byNum.get(n)?.body ?? "")
        .join("\n");
      const hasImage = [...imageAliases].some((alias) =>
        new RegExp(`${alias.replace("/", "\\/")}\\s+Do\\b`).test(streams),
      );
      if (!hasImage) offenders.push(page.num);
    }
    expect(offenders).toEqual([]);
  });


  it("dokument zawiera co najmniej jeden XObject obrazu zadeklarowany jako /Subtype /Image", async () => {
    const { exportCL300Pdf } = await import("@/lib/cl300-spec-export");
    await exportCL300Pdf();
    const pdf = pdfBufferToString(captured!);
    const count = (pdf.match(/\/Subtype\s*\/Image\b/g) ?? []).length;
    expect(count).toBeGreaterThan(0);
  });
});

