/**
 * @vitest-environment jsdom
 *
 * Testy regresji wydajności dla generowania miniatur logo.
 *
 * Ograniczenia środowiska:
 *  - jsdom nie dekoduje rzeczywistych obrazów; `<img>` jest stubowane,
 *    `canvas.toDataURL` zwraca pusty string. Mierzymy więc narzut
 *    NASZEGO kodu (guard wymiarów, skalowanie, wywołania canvas/drawImage)
 *    przy maksymalnych dozwolonych wymiarach źródła — to wystarcza, by
 *    wychwycić regresję typu "ktoś przed guardem dodał O(w*h) pętlę".
 *  - Limity są celowo hojne (×5–×10 obserwowanych czasów), żeby uniknąć
 *    flakiness w CI; chodzi o wykrycie degradacji o rzędy wielkości,
 *    nie mikrobenchmark.
 */
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  generateLogoThumbnail,
  LOGO_SOURCE_MAX_DIM,
  LOGO_SOURCE_MAX_PIXELS,
} from "@/lib/logo-thumbnail";

type GlobalWithImage = { Image: unknown };

function installImageStub(w: number, h: number) {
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
  const orig = (globalThis as unknown as GlobalWithImage).Image;
  (globalThis as unknown as GlobalWithImage).Image = StubImg;
  return () => {
    (globalThis as unknown as GlobalWithImage).Image = orig;
  };
}

function installCanvasStub() {
  const drawCalls: Array<[number, number]> = [];
  const origCreate = document.createElement.bind(document);
  const spy = vi
    .spyOn(document, "createElement")
    .mockImplementation((tag: string) => {
      if (tag === "canvas") {
        const fake = {
          width: 0,
          height: 0,
          getContext: () => ({
            clearRect: () => {},
            drawImage: (
              _img: unknown,
              _x: number,
              _y: number,
              w: number,
              h: number,
            ) => {
              drawCalls.push([w, h]);
            },
          }),
          toDataURL: (mime: string) =>
            `data:${mime || "image/png"};base64,AAAA`,
        };
        return fake as unknown as HTMLCanvasElement;
      }
      return origCreate(tag);
    });
  return { drawCalls, restore: () => spy.mockRestore() };
}

function heapUsed(): number | null {
  const mu = (globalThis as { process?: { memoryUsage?: () => { heapUsed: number } } })
    .process?.memoryUsage;
  return typeof mu === "function" ? mu().heapUsed : null;
}

async function measure<T>(fn: () => Promise<T>) {
  if (typeof gc === "function") {
    try {
      (gc as () => void)();
    } catch {
      /* noop */
    }
  }
  const memBefore = heapUsed();
  const t0 =
    typeof performance !== "undefined" ? performance.now() : Date.now();
  const value = await fn();
  const t1 =
    typeof performance !== "undefined" ? performance.now() : Date.now();
  const memAfter = heapUsed();
  return {
    value,
    ms: t1 - t0,
    memDeltaBytes:
      memBefore !== null && memAfter !== null ? memAfter - memBefore : null,
  };
}

// Hojny budżet: każda iteracja na nowoczesnym CI < ~20 ms; ustawiamy 250 ms
// jako próg degradacji. Jeżeli ktoś wprowadzi O(w*h) operację na pikselach
// PRZED guardem albo po nim, test się wywróci.
const TIME_BUDGET_MS = 250;
// Delta heap powinna pozostać niewielka — nie alokujemy bufora RGBA.
// 64 MB to próg "coś poszło bardzo nie tak"; null (brak process.memoryUsage)
// jest tolerowany.
const MEM_BUDGET_BYTES = 64 * 1024 * 1024;

let restoreImage: (() => void) | null = null;
let restoreCanvas: (() => void) | null = null;

afterEach(() => {
  restoreImage?.();
  restoreCanvas?.();
  restoreImage = null;
  restoreCanvas = null;
});

describe("generateLogoThumbnail — perf regresja przy granicy limitów", () => {
  it(`obraz ${LOGO_SOURCE_MAX_DIM}x1 (maks. bok) generuje miniaturę < ${TIME_BUDGET_MS} ms`, async () => {
    restoreImage = installImageStub(LOGO_SOURCE_MAX_DIM, 1);
    const c = installCanvasStub();
    restoreCanvas = c.restore;

    const { ms, memDeltaBytes, value } = await measure(() =>
      generateLogoThumbnail("data:image/png;base64,AAAA"),
    );

    expect(value.startsWith("data:image/")).toBe(true);
    // narzut nie powinien rosnąć liniowo z wymiarem źródła
    expect(ms).toBeLessThan(TIME_BUDGET_MS);
    if (memDeltaBytes !== null) {
      expect(memDeltaBytes).toBeLessThan(MEM_BUDGET_BYTES);
    }
    // canvas powinien być wywołany dokładnie raz, z miniaturowymi wymiarami
    expect(c.drawCalls).toHaveLength(1);
    const [w, h] = c.drawCalls[0];
    expect(w).toBeLessThanOrEqual(96);
    expect(h).toBeLessThanOrEqual(96);
  });

  it(`obraz na granicy ${LOGO_SOURCE_MAX_PIXELS} px generuje miniaturę < ${TIME_BUDGET_MS} ms`, async () => {
    const side = Math.floor(Math.sqrt(LOGO_SOURCE_MAX_PIXELS)); // ~4898
    restoreImage = installImageStub(side, side);
    const c = installCanvasStub();
    restoreCanvas = c.restore;

    const { ms, memDeltaBytes, value } = await measure(() =>
      generateLogoThumbnail("data:image/png;base64,AAAA"),
    );

    expect(value.startsWith("data:image/")).toBe(true);
    expect(ms).toBeLessThan(TIME_BUDGET_MS);
    if (memDeltaBytes !== null) {
      expect(memDeltaBytes).toBeLessThan(MEM_BUDGET_BYTES);
    }
    expect(c.drawCalls).toHaveLength(1);
  });

  it("guard odrzuca obraz tuż POWYŻEJ limitu pikseli w czasie pomijalnym", async () => {
    // 8000 x 4000 = 32 Mpx > 24 Mpx — powinno odpaść w guard PRZED canvas.
    restoreImage = installImageStub(8000, 4000);
    let canvasAllocated = false;
    const origCreate = document.createElement.bind(document);
    const spy = vi
      .spyOn(document, "createElement")
      .mockImplementation((tag: string) => {
        if (tag === "canvas") canvasAllocated = true;
        return origCreate(tag);
      });
    restoreCanvas = () => spy.mockRestore();

    const t0 = performance.now();
    await expect(
      generateLogoThumbnail("data:image/png;base64,AAAA"),
    ).rejects.toThrow(/image-too-many-pixels/);
    const ms = performance.now() - t0;

    expect(canvasAllocated).toBe(false);
    // odrzucenie musi być natychmiastowe — limit ~50 ms z dużym zapasem
    expect(ms).toBeLessThan(50);
  });

  it("seria 10 generacji przy maks. boku pozostaje stabilna (brak narastania kosztu)", async () => {
    restoreImage = installImageStub(LOGO_SOURCE_MAX_DIM, 1);
    const c = installCanvasStub();
    restoreCanvas = c.restore;

    const samples: number[] = [];
    for (let i = 0; i < 10; i++) {
      const { ms } = await measure(() =>
        generateLogoThumbnail("data:image/png;base64,AAAA"),
      );
      samples.push(ms);
    }
    const max = Math.max(...samples);
    const avg = samples.reduce((a, b) => a + b, 0) / samples.length;

    // Żaden pojedynczy run nie może przebić budżetu...
    expect(max).toBeLessThan(TIME_BUDGET_MS);
    // ...a średnia powinna być wyraźnie poniżej (regresja = stała narzutu).
    expect(avg).toBeLessThan(TIME_BUDGET_MS / 2);
    expect(c.drawCalls).toHaveLength(10);
  });
});
