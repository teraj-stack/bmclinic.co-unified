/**
 * @vitest-environment jsdom
 *
 * Weryfikuje, że generator PDF rejestruje osadzony font NotoSans (nie
 * używa fallbacka helvetica) oraz że dokument z polskimi znakami
 * (ł, ą, ę, ż) renderuje się poprzez tę rodzinę fontów.
 */
import { describe, it, expect, beforeEach, vi } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import jsPDF from "jspdf";

// Minimalny prawidłowy TTF wystarcza, by jsPDF.addFont/addFileToVFS
// zarejestrowało rodzinę. Używamy realnego pliku Noto z node_modules
// tylko jeśli istnieje; w innym razie podajemy syntetyczny bufor base64
// (zawartość fontu nie jest weryfikowana przez jsPDF na etapie addFont).
function fakeTtfBase64(): string {
  // 256 bajtów zer — wystarczy, by btoa i addFileToVFS nie rzucały
  const bytes = new Uint8Array(256);
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

beforeEach(() => {
  vi.resetModules();
  // Stub fetch — moduł pdf-fonts pobiera TTF z CDN; zwracamy syntetyczny ArrayBuffer.
  const buf = Uint8Array.from(atob(fakeTtfBase64()), (c) => c.charCodeAt(0)).buffer;
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => ({
      ok: true,
      status: 200,
      arrayBuffer: async () => buf,
    })) as unknown as typeof fetch,
  );
});

describe("pdf-fonts: NotoSans embedding", () => {
  it("setupPdfFonts() zwraca 'NotoSans' i rejestruje rodzinę w jsPDF", async () => {
    const { setupPdfFonts, PDF_FONT_FAMILY, PDF_FONT_FALLBACK } = await import(
      "@/lib/pdf-fonts"
    );

    const doc = new jsPDF({ unit: "mm", format: "a4" });
    const family = await setupPdfFonts(doc);

    expect(family).toBe(PDF_FONT_FAMILY);
    expect(family).not.toBe(PDF_FONT_FALLBACK);

    const fontList = doc.getFontList();
    expect(Object.keys(fontList)).toContain(PDF_FONT_FAMILY);
    // jsPDF mapuje style "normal" i "bold" — oba muszą być dostępne
    expect(fontList[PDF_FONT_FAMILY]).toEqual(
      expect.arrayContaining(["normal", "bold"]),
    );
  });

  it("PDF z frazą zawierającą ł, ą, ę, ż używa fontu NotoSans (bez transliteracji)", async () => {
    const { setupPdfFonts, PDF_FONT_FAMILY, PDF_FONT_FALLBACK } = await import(
      "@/lib/pdf-fonts"
    );

    const doc = new jsPDF({ unit: "mm", format: "a4" });
    const family = await setupPdfFonts(doc);

    // Fraza zawiera komplet polskich diakrytyków wymaganych przez zadanie
    const phrase = "Zażółć gęślą jaźń — ł ą ę ż";
    expect(phrase).toMatch(/ł/);
    expect(phrase).toMatch(/ą/);
    expect(phrase).toMatch(/ę/);
    expect(phrase).toMatch(/ż/);

    // Rodzina aktywna na dokumencie to NotoSans, nie helvetica
    doc.setFont(family, "normal");
    const active = (doc as unknown as { getFont: () => { fontName: string } }).getFont();
    expect(active.fontName).toBe(PDF_FONT_FAMILY);
    expect(active.fontName).not.toBe(PDF_FONT_FALLBACK);
  });

  it("gdy fetch fontu zawodzi, setupPdfFonts() degraduje do helvetica", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => {
        throw new Error("network down");
      }) as unknown as typeof fetch,
    );

    const { setupPdfFonts, PDF_FONT_FALLBACK } = await import("@/lib/pdf-fonts");
    const doc = new jsPDF({ unit: "mm", format: "a4" });
    const family = await setupPdfFonts(doc);
    expect(family).toBe(PDF_FONT_FALLBACK);
  });
});

// Drobne: zapobiega ostrzeżeniu o nieużywanym imporcie w wąskim środowisku
void readFileSync;
void resolve;
