/**
 * Shared TTF font loader for jsPDF.
 *
 * jsPDF's built-in helvetica uses WinAnsi which does NOT contain Polish
 * diacritics (ł, ą, ę, ż, …) — every PDF generator in this codebase used to
 * transliterate them. This module fetches NotoSans (Regular + Bold) once,
 * caches the base64 payload, and registers it on a jsPDF instance so PL
 * characters render natively.
 *
 * Network failures degrade gracefully to "helvetica" — callers must still
 * keep their existing transliteration helpers for that fallback path.
 */
import type jsPDF from "jspdf";
import regularAsset from "@/assets/fonts/NotoSans-Regular.ttf.asset.json";
import boldAsset from "@/assets/fonts/NotoSans-Bold.ttf.asset.json";

export const PDF_FONT_FAMILY = "NotoSans" as const;
export const PDF_FONT_FALLBACK = "helvetica" as const;

type FontData = { regular: string; bold: string };

let cache: Promise<FontData | null> | null = null;

async function fetchAsBase64(url: string): Promise<string> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Font fetch failed: ${url} (${res.status})`);
  const buf = await res.arrayBuffer();
  // Chunk to avoid stack overflow in String.fromCharCode.apply for large fonts
  const bytes = new Uint8Array(buf);
  let bin = "";
  const CHUNK = 0x8000;
  for (let i = 0; i < bytes.length; i += CHUNK) {
    bin += String.fromCharCode.apply(null, Array.from(bytes.subarray(i, i + CHUNK)));
  }
  return btoa(bin);
}

export function ensurePdfFonts(): Promise<FontData | null> {
  if (cache) return cache;
  if (typeof window === "undefined" || typeof fetch === "undefined") {
    cache = Promise.resolve(null);
    return cache;
  }
  cache = (async () => {
    try {
      const [regular, bold] = await Promise.all([
        fetchAsBase64(regularAsset.url),
        fetchAsBase64(boldAsset.url),
      ]);
      return { regular, bold };
    } catch (err) {
      console.warn("[pdf-fonts] Falling back to helvetica:", err);
      return null;
    }
  })();
  return cache;
}

/**
 * Register NotoSans on the given jsPDF instance. Returns the family name to
 * use with `doc.setFont(family, style)` — either "NotoSans" if the fetch
 * succeeded, or "helvetica" as fallback.
 */
export function registerPdfFonts(doc: jsPDF, fonts: FontData | null): string {
  if (!fonts) return PDF_FONT_FALLBACK;
  try {
    doc.addFileToVFS("NotoSans-Regular.ttf", fonts.regular);
    doc.addFont("NotoSans-Regular.ttf", PDF_FONT_FAMILY, "normal");
    doc.addFileToVFS("NotoSans-Bold.ttf", fonts.bold);
    doc.addFont("NotoSans-Bold.ttf", PDF_FONT_FAMILY, "bold");
    // jsPDF requires an "italic" mapping if setFont(..., "italic") is called.
    // Map italic + bolditalic to the same regular/bold faces so calls don't throw.
    doc.addFont("NotoSans-Regular.ttf", PDF_FONT_FAMILY, "italic");
    doc.addFont("NotoSans-Bold.ttf", PDF_FONT_FAMILY, "bolditalic");
    doc.setFont(PDF_FONT_FAMILY, "normal");
    return PDF_FONT_FAMILY;
  } catch (err) {
    console.warn("[pdf-fonts] addFont failed, falling back to helvetica:", err);
    return PDF_FONT_FALLBACK;
  }
}

/** Convenience: load + register in one call. */
export async function setupPdfFonts(doc: jsPDF): Promise<string> {
  const fonts = await ensurePdfFonts();
  return registerPdfFonts(doc, fonts);
}
