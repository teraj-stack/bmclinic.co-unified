/**
 * @vitest-environment jsdom
 */
import { describe, it, expect, vi } from "vitest";
import {
  fitThumbnailDimensions,
  generateLogoThumbnail,
  validateSourceImageDimensions,
  LOGO_THUMB_MAX_DIM,
  LOGO_SOURCE_MAX_DIM,
  LOGO_SOURCE_MAX_PIXELS,
} from "@/lib/logo-thumbnail";

describe("fitThumbnailDimensions", () => {
  it("zostawia mały obraz bez zmian", () => {
    expect(fitThumbnailDimensions(40, 30, 96)).toEqual([40, 30]);
  });
  it("skaluje szeroki obraz do maxDim po szerokości", () => {
    expect(fitThumbnailDimensions(1000, 500, 100)).toEqual([100, 50]);
  });
  it("skaluje wysoki obraz do maxDim po wysokości", () => {
    expect(fitThumbnailDimensions(500, 1000, 100)).toEqual([50, 100]);
  });
  it("kwadrat -> kwadrat", () => {
    expect(fitThumbnailDimensions(800, 800, 96)).toEqual([96, 96]);
  });
  it("zwraca [maxDim,maxDim] dla nieprawidłowych wymiarów", () => {
    expect(fitThumbnailDimensions(0, 0, 96)).toEqual([96, 96]);
    expect(fitThumbnailDimensions(NaN, 10, 96)).toEqual([96, 96]);
    expect(fitThumbnailDimensions(-5, 10, 96)).toEqual([96, 96]);
  });
  it("nigdy nie zwraca wartości < 1 px", () => {
    const [w, h] = fitThumbnailDimensions(10000, 1, 96);
    expect(w).toBeLessThanOrEqual(96);
    expect(h).toBeGreaterThanOrEqual(1);
  });
});

describe("generateLogoThumbnail — bezpieczeństwo i kontrakt", () => {
  it("odrzuca wejścia, które nie są data: URL (nie pozwala omijać walidacji)", async () => {
    await expect(
      generateLogoThumbnail("https://evil.example.com/x.png"),
    ).rejects.toThrow(/data:/);
    await expect(generateLogoThumbnail("javascript:alert(1)")).rejects.toThrow(
      /data:/,
    );
    await expect(generateLogoThumbnail("file:///etc/passwd")).rejects.toThrow(
      /data:/,
    );
  });

  it("rzuca, gdy dekodowanie obrazu się nie powiedzie", async () => {
    class FailImg {
      onload: (() => void) | null = null;
      onerror: (() => void) | null = null;
      set src(_v: string) {
        queueMicrotask(() => this.onerror?.());
      }
    }
    const origImage = globalThis.Image;
    (globalThis as { Image: unknown }).Image = FailImg;
    try {
      await expect(
        generateLogoThumbnail("data:image/png;base64,not-a-real-png"),
      ).rejects.toThrow(/image-decode-failed/);
    } finally {
      (globalThis as { Image: unknown }).Image = origImage;
    }
  });

  it("rzuca, gdy DOM jest niedostępne (środowisko nie-browserowe)", async () => {
    const origDoc = globalThis.document;
    delete (globalThis as { document?: unknown }).document;
    try {
      await expect(
        generateLogoThumbnail("data:image/png;base64,AAAA"),
      ).rejects.toThrow(/document/);
    } finally {
      (globalThis as { document?: unknown }).document = origDoc;
    }
  });

  it("rasteryzuje przez canvas (stub) — wynikiem jest data:image/*", async () => {
    // Stub <img>: natychmiast wywołuje onload z deterministycznymi wymiarami.
    class StubImg {
      onload: (() => void) | null = null;
      onerror: (() => void) | null = null;
      naturalWidth = 200;
      naturalHeight = 100;
      width = 200;
      height = 100;
      set src(_v: string) {
        queueMicrotask(() => this.onload?.());
      }
    }
    const origImage = globalThis.Image;
    (globalThis as { Image: unknown }).Image = StubImg;

    // Stub canvas.toDataURL (jsdom zwraca pusty data URL).
    const drawn: Array<[number, number]> = [];
    const origCreate = document.createElement.bind(document);
    const createSpy = vi
      .spyOn(document, "createElement")
      .mockImplementation((tag: string) => {
        if (tag === "canvas") {
          const fake = {
            width: 0,
            height: 0,
            getContext: () => ({
              clearRect: () => {},
              drawImage: (_img: unknown, _x: number, _y: number, w: number, h: number) => {
                drawn.push([w, h]);
              },
            }),
            toDataURL: (mime: string) =>
              `data:${mime || "image/png"};base64,AAAA`,
          };
          return fake as unknown as HTMLCanvasElement;
        }
        return origCreate(tag);
      });

    try {
      const out = await generateLogoThumbnail(
        "data:image/png;base64,iVBORw0KGgo=",
        LOGO_THUMB_MAX_DIM,
      );
      expect(out.startsWith("data:image/")).toBe(true);
      // 200x100 ograniczone do maxDim=96 -> 96x48
      expect(drawn).toEqual([[96, 48]]);
    } finally {
      createSpy.mockRestore();
      (globalThis as { Image: unknown }).Image = origImage;
    }
  });
});

describe("validateSourceImageDimensions — limity przed canvas", () => {
  it("akceptuje typowe loga", () => {
    expect(validateSourceImageDimensions(512, 512)).toEqual({ ok: true });
    expect(validateSourceImageDimensions(1, 1)).toEqual({ ok: true });
    expect(validateSourceImageDimensions(LOGO_SOURCE_MAX_DIM, 1)).toEqual({ ok: true });
  });

  it("odrzuca nieprawidłowe wymiary", () => {
    expect(validateSourceImageDimensions(0, 100)).toEqual({
      ok: false,
      error: "image-dimensions-invalid",
    });
    expect(validateSourceImageDimensions(100, -1)).toEqual({
      ok: false,
      error: "image-dimensions-invalid",
    });
    expect(validateSourceImageDimensions(NaN, 100)).toEqual({
      ok: false,
      error: "image-dimensions-invalid",
    });
    expect(validateSourceImageDimensions(Infinity, 100)).toEqual({
      ok: false,
      error: "image-dimensions-invalid",
    });
    expect(validateSourceImageDimensions(10.5, 100)).toEqual({
      ok: false,
      error: "image-dimensions-invalid",
    });
  });

  it("odrzuca obrazy przekraczające maks. wymiar boku", () => {
    expect(
      validateSourceImageDimensions(LOGO_SOURCE_MAX_DIM + 1, 10),
    ).toEqual({ ok: false, error: "image-too-large" });
    expect(
      validateSourceImageDimensions(10, LOGO_SOURCE_MAX_DIM + 1),
    ).toEqual({ ok: false, error: "image-too-large" });
  });

  it("odrzuca obrazy przekraczające limit pikseli (decompression bomb)", () => {
    // 8000 x 4000 = 32 Mpx > 24 Mpx
    expect(validateSourceImageDimensions(8000, 4000)).toEqual({
      ok: false,
      error: "image-too-many-pixels",
    });
  });

  it("limit pikseli ma pierwszeństwo nad rozmiarem miniaturki", () => {
    // mieści się w 8192/bok, ale 8000*4000 > 24Mpx
    const r = validateSourceImageDimensions(8000, 4000);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.error).toBe("image-too-many-pixels");
    // sanity: limit pikseli równo na granicy przechodzi
    const side = Math.floor(Math.sqrt(LOGO_SOURCE_MAX_PIXELS));
    expect(validateSourceImageDimensions(side, side)).toEqual({ ok: true });
  });
});

describe("generateLogoThumbnail — guard wymiarów przed canvas", () => {
  function stubImage(w: number, h: number) {
    class StubImg {
      onload: (() => void) | null = null;
      onerror: (() => void) | null = null;
      naturalWidth = w;
      naturalHeight = h;
      width = w;
      height = h;
      set src(_v: string) {
        queueMicrotask(() => this.onload?.());
      }
    }
    const orig = globalThis.Image;
    (globalThis as { Image: unknown }).Image = StubImg;
    return () => {
      (globalThis as { Image: unknown }).Image = orig;
    };
  }

  it("rzuca image-too-large gdy bok > LOGO_SOURCE_MAX_DIM", async () => {
    const restore = stubImage(LOGO_SOURCE_MAX_DIM + 1, 10);
    const createSpy = vi
      .spyOn(document, "createElement")
      .mockImplementation(() => {
        throw new Error("canvas-should-not-be-allocated");
      });
    try {
      await expect(
        generateLogoThumbnail("data:image/png;base64,AAAA"),
      ).rejects.toThrow(/image-too-large/);
    } finally {
      createSpy.mockRestore();
      restore();
    }
  });

  it("rzuca image-too-many-pixels dla decompression bomb", async () => {
    const restore = stubImage(8000, 4000);
    const createSpy = vi
      .spyOn(document, "createElement")
      .mockImplementation(() => {
        throw new Error("canvas-should-not-be-allocated");
      });
    try {
      await expect(
        generateLogoThumbnail("data:image/png;base64,AAAA"),
      ).rejects.toThrow(/image-too-many-pixels/);
    } finally {
      createSpy.mockRestore();
      restore();
    }
  });

  it("rzuca image-dimensions-invalid dla 0x0", async () => {
    const restore = stubImage(0, 0);
    const createSpy = vi
      .spyOn(document, "createElement")
      .mockImplementation(() => {
        throw new Error("canvas-should-not-be-allocated");
      });
    try {
      await expect(
        generateLogoThumbnail("data:image/png;base64,AAAA"),
      ).rejects.toThrow(/image-dimensions-invalid/);
    } finally {
      createSpy.mockRestore();
      restore();
    }
  });

  it("guard NIE alokuje canvas — createElement('canvas') nigdy nie wołane", async () => {
    const restore = stubImage(LOGO_SOURCE_MAX_DIM + 100, 10);
    const calls: string[] = [];
    const origCreate = document.createElement.bind(document);
    const createSpy = vi
      .spyOn(document, "createElement")
      .mockImplementation((tag: string) => {
        calls.push(tag);
        return origCreate(tag);
      });
    try {
      await expect(
        generateLogoThumbnail("data:image/png;base64,AAAA"),
      ).rejects.toThrow();
      expect(calls).not.toContain("canvas");
    } finally {
      createSpy.mockRestore();
      restore();
    }
  });
});
