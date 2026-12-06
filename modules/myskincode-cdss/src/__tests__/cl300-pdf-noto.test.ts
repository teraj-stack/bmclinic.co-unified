/**
 * @vitest-environment jsdom
 *
 * Weryfikuje, że `exportCL300Pdf` używa osadzonego fontu NotoSans
 * (a nie helvetica) podczas renderowania fraz zawierających polskie
 * znaki, np. „urządzeń", „Długości".
 */
import { describe, it, expect, beforeEach, vi } from "vitest";

function fakeTtfBase64(): string {
  const bytes = new Uint8Array(256);
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

// Zbiorniki na wywołania metod jsPDF — zapełniane przez mockowaną klasę.
const calls: {
  setFont: Array<[string, string?]>;
  text: string[];
  addImage: Array<{ data: string; format: string; w: number; h: number }>;
} = {
  setFont: [],
  text: [],
  addImage: [],
};

vi.mock("jspdf", async () => {
  const actual = await vi.importActual<typeof import("jspdf")>("jspdf");
  const Base = actual.default as unknown as new (...a: unknown[]) => Record<
    string,
    unknown
  >;
  // jsPDF kopiuje metody z `jsPDF.API` na instancję w konstruktorze,
  // więc nadpisanie prototypu nie wystarcza — nadpisujemy je per-instancja.
  function Spied(this: Record<string, unknown>, ...args: unknown[]) {
    const inst = new Base(...args);
    inst.addFileToVFS = () => {};
    inst.addFont = (_p: string, id: string) => id;
    inst.addImage = (
      data: string,
      format: string,
      _x: number,
      _y: number,
      w: number,
      h: number,
    ) => {
      calls.addImage.push({ data, format, w, h });
      return inst;
    };
    inst.setFont = (family: string, style?: string) => {
      calls.setFont.push([family, style]);
      return inst;
    };
    inst.text = (text: string | string[]) => {
      calls.text.push(Array.isArray(text) ? text.join(" ") : String(text));
      return inst;
    };
    inst.splitTextToSize = (text: string) => [String(text)];
    inst.save = () => inst;
    return inst;
  }
  return { ...actual, default: Spied, jsPDF: Spied };
});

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
  HTMLCanvasElement.prototype.toDataURL = () =>
    "data:image/png;base64,iVBORw0KGgo=";

  if (!URL.createObjectURL) URL.createObjectURL = () => "blob:fake";
  if (!URL.revokeObjectURL) URL.revokeObjectURL = () => {};
}

beforeEach(() => {
  calls.setFont.length = 0;
  calls.text.length = 0;
  calls.addImage.length = 0;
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

describe("cl300-spec-export: NotoSans dla polskich znaków", () => {
  it("exportCL300Pdf ustawia NotoSans jako rodzinę fontu (nigdy helvetica)", async () => {
    const { exportCL300Pdf } = await import("@/lib/cl300-spec-export");
    const { PDF_FONT_FAMILY, PDF_FONT_FALLBACK } = await import(
      "@/lib/pdf-fonts"
    );

    await exportCL300Pdf();

    const families = calls.setFont.map(([f]) => f);
    expect(families.length).toBeGreaterThan(0);
    expect(families).toContain(PDF_FONT_FAMILY);
    expect(families).not.toContain(PDF_FONT_FALLBACK);
  });

  it("frazy z polskimi diakrytykami trafiają do PDF bez transliteracji", async () => {
    const { exportCL300Pdf } = await import("@/lib/cl300-spec-export");
    await exportCL300Pdf();

    const allText = calls.text.join(" ");
    expect(allText).toMatch(/urządzeń/);
    expect(allText).toMatch(/Długości/);
    expect(allText).toMatch(/[ąęłż]/);
  });
});

describe("cl300-spec-export: logo Bujok Medical w PDF", () => {
  it("osadza logo (addImage z PNG dataURL) w nagłówku i stopce", async () => {
    const { exportCL300Pdf } = await import("@/lib/cl300-spec-export");
    await exportCL300Pdf();

    // Co najmniej jedno wywołanie addImage — nagłówek + stopka na pierwszej stronie.
    expect(calls.addImage.length).toBeGreaterThanOrEqual(2);
    for (const call of calls.addImage) {
      expect(call.format).toBe("PNG");
      expect(call.data).toMatch(/^data:image\/png;base64,/);
      expect(call.w).toBeGreaterThan(0);
      expect(call.h).toBeGreaterThan(0);
    }
    // Wszystkie wywołania używają tego samego (zcache'owanego) dataURL — logo
    // nie jest "gubione" między stronami.
    const uniqueData = new Set(calls.addImage.map((c) => c.data));
    expect(uniqueData.size).toBe(1);
  });

  it("logo pozostaje osadzone razem z polskimi znakami w opisie", async () => {
    const { exportCL300Pdf } = await import("@/lib/cl300-spec-export");
    const { PDF_FONT_FAMILY } = await import("@/lib/pdf-fonts");
    await exportCL300Pdf();

    // Polskie znaki + logo + NotoSans muszą współistnieć w jednym dokumencie.
    expect(calls.addImage.length).toBeGreaterThan(0);
    const allText = calls.text.join(" ");
    expect(allText).toMatch(/[ąęłżóśćńź]/);
    expect(calls.setFont.map(([f]) => f)).toContain(PDF_FONT_FAMILY);
  });
});

