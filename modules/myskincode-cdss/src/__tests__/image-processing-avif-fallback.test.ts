// @vitest-environment jsdom
// Verifies the client-side fallback: when the browser cannot encode AVIF
// (canvas.toBlob with "image/avif" returns null or a non-AVIF blob),
// processImageForUpload must produce a WebP main + thumb pair so the
// upload uses ext === "webp" and mime === "image/webp".

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

// Reset the memoized AVIF probe between tests by re-importing the module.
async function importFresh() {
  vi.resetModules();
  return await import("@/lib/image-processing");
}

type ToBlobCb = (b: Blob | null) => void;

function installCanvasMock(opts: { avifSupported: boolean }) {
  // Mock HTMLCanvasElement.toBlob: AVIF returns null (unsupported),
  // WebP returns a tiny blob tagged image/webp.
  const toBlob = vi.fn(function (
    this: HTMLCanvasElement,
    cb: ToBlobCb,
    type?: string,
  ) {
    if (type === "image/avif") {
      if (opts.avifSupported) {
        cb(new Blob([new Uint8Array([0x00])], { type: "image/avif" }));
      } else {
        cb(null);
      }
      return;
    }
    if (type === "image/webp") {
      cb(new Blob([new Uint8Array([0x00])], { type: "image/webp" }));
      return;
    }
    cb(new Blob([new Uint8Array([0x00])], { type: type || "image/png" }));
  });
  // jsdom provides HTMLCanvasElement but not toBlob.
  (HTMLCanvasElement.prototype as any).toBlob = toBlob;
  // getContext stub — processImageForUpload only calls fillRect/drawImage.
  (HTMLCanvasElement.prototype as any).getContext = vi.fn(() => ({
    fillStyle: "",
    fillRect: vi.fn(),
    drawImage: vi.fn(),
  }));
}

function installImageMock() {
  // Make new Image() resolve immediately with non-zero dimensions so
  // loadImage() succeeds without an actual decode.
  class FakeImage {
    onload: (() => void) | null = null;
    onerror: ((e: unknown) => void) | null = null;
    naturalWidth = 1200;
    naturalHeight = 800;
    set src(_v: string) {
      queueMicrotask(() => this.onload?.());
    }
  }
  (globalThis as any).Image = FakeImage as unknown as typeof Image;
  // jsdom may not expose createObjectURL on the worker-style URL.
  if (!("createObjectURL" in URL)) {
    (URL as any).createObjectURL = () => "blob:mock";
    (URL as any).revokeObjectURL = () => {};
  }
}

describe("processImageForUpload — AVIF→WebP fallback", () => {
  beforeEach(() => {
    installImageMock();
  });
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("uses ext='webp' and mime='image/webp' when the browser cannot encode AVIF", async () => {
    installCanvasMock({ avifSupported: false });
    const { processImageForUpload, supportsAvifEncoding } = await importFresh();

    await expect(supportsAvifEncoding()).resolves.toBe(false);

    const file = new File([new Uint8Array([0xff, 0xd8, 0xff])], "photo.jpg", {
      type: "image/jpeg",
    });
    const out = await processImageForUpload(file);

    expect(out.fallback).toBe(false);
    expect(out.ext).toBe("webp");
    expect(out.mime).toBe("image/webp");
    expect(out.main.type).toBe("image/webp");
    expect(out.thumb.type).toBe("image/webp");
  });

  it("prefers AVIF when canvas.toBlob('image/avif') succeeds", async () => {
    installCanvasMock({ avifSupported: true });
    const { processImageForUpload, supportsAvifEncoding } = await importFresh();

    await expect(supportsAvifEncoding()).resolves.toBe(true);

    const file = new File([new Uint8Array([0xff, 0xd8, 0xff])], "photo.jpg", {
      type: "image/jpeg",
    });
    const out = await processImageForUpload(file);

    expect(out.fallback).toBe(false);
    expect(out.ext).toBe("avif");
    expect(out.mime).toBe("image/avif");
    expect(out.main.type).toBe("image/avif");
    expect(out.thumb.type).toBe("image/avif");
  });
});
