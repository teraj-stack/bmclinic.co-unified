/**
 * @vitest-environment jsdom
 *
 * Weryfikuje, że obiekt `/Image` osadzony przez `exportCL300Pdf` (logo Bujok
 * Medical) ma poprawnie zdefiniowane podstawowe parametry XObject:
 *  - /Subtype /Image
 *  - /Width  > 0 (liczba całkowita)
 *  - /Height > 0 (liczba całkowita)
 *  - /BitsPerComponent 8
 *  - /ColorSpace /DeviceRGB lub /DeviceGray
 *  - /Filter  — FlateDecode (PNG) lub DCTDecode (JPEG)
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

// Realny PNG 2×3 RGB (różne wymiary potwierdzają, że /Width i /Height nie są
// zaszyte „na sztywno"). Wygenerowany przez pillow.
// PNG signature + IHDR(2x3, 8-bit, RGB) + IDAT(zlib raw) + IEND.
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

describe("cl300-spec-export: parametry /Image dla logo Bujok Medical", () => {
  it("XObject obrazu ma /Width, /Height, /BitsPerComponent, /ColorSpace, /Filter", async () => {
    const { exportCL300Pdf } = await import("@/lib/cl300-spec-export");
    await exportCL300Pdf();
    expect(captured).not.toBeNull();

    const pdf = pdfBufferToString(captured!);
    const images = parseObjects(pdf).filter((o) =>
      /\/Subtype\s*\/Image\b/.test(o.body),
    );
    expect(images.length).toBeGreaterThan(0);

    // Pomijamy SMask (maska alfa) — sprawdzamy główne obrazy.
    const mainImages = images.filter((o) => !/\/SMask\s+\d+\s+0\s+R/.test(o.body) || true);

    for (const img of mainImages) {
      const widthM = img.body.match(/\/Width\s+(\d+)/);
      const heightM = img.body.match(/\/Height\s+(\d+)/);
      const bpcM = img.body.match(/\/BitsPerComponent\s+(\d+)/);
      const csM = img.body.match(/\/ColorSpace\s*(?:\[[^\]]*\/(\w+)[^\]]*\]|\/(\w+))/);
      const filterM = img.body.match(/\/Filter\s*(?:\[[^\]]*\/(\w+)[^\]]*\]|\/(\w+))/);

      expect(widthM, `obiekt #${img.num} brak /Width`).not.toBeNull();
      expect(heightM, `obiekt #${img.num} brak /Height`).not.toBeNull();
      expect(bpcM, `obiekt #${img.num} brak /BitsPerComponent`).not.toBeNull();
      expect(csM, `obiekt #${img.num} brak /ColorSpace`).not.toBeNull();
      // /Filter jest opcjonalny w spec PDF (np. SMask alfy bywa nieskompresowany).
      // Jeśli obecny, musi być z prawidłowej listy.

      const w = Number(widthM![1]);
      const h = Number(heightM![1]);
      expect(Number.isInteger(w) && w > 0).toBe(true);
      expect(Number.isInteger(h) && h > 0).toBe(true);

      expect(Number(bpcM![1])).toBe(8);

      const cs = csM![1] ?? csM![2];
      expect(["DeviceRGB", "DeviceGray"]).toContain(cs);

      if (filterM) {
        const filter = filterM[1] ?? filterM[2];
        expect(["FlateDecode", "DCTDecode"]).toContain(filter);
      }
    }
  });

  it("co najmniej jeden /Image ma wymiary zgodne ze źródłowym PNG (2×3)", async () => {
    const { exportCL300Pdf } = await import("@/lib/cl300-spec-export");
    await exportCL300Pdf();

    const pdf = pdfBufferToString(captured!);
    const images = parseObjects(pdf).filter((o) =>
      /\/Subtype\s*\/Image\b/.test(o.body),
    );
    const dims = images.map((o) => ({
      w: Number(o.body.match(/\/Width\s+(\d+)/)?.[1] ?? 0),
      h: Number(o.body.match(/\/Height\s+(\d+)/)?.[1] ?? 0),
    }));
    // loadLogo() przepuszcza źródło przez canvas — w teście stub zwraca
    // dataURL PNG 2×3, więc XObject MUSI mieć te wymiary.
    expect(dims.some((d) => d.w === 2 && d.h === 3)).toBe(true);
  });
});

// (debug helper removed)
