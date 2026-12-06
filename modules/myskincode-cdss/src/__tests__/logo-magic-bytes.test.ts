/**
 * Testy walidacji magic bytes dla uploadów logo.
 * Sprawdzamy detectImageSignature() i validateLogoSignature() —
 * akceptują tylko pliki, które po sygnaturze są faktycznie PNG/JPG/WEBP,
 * a odrzucają podstawione rozszerzenia/MIME.
 */
import { describe, it, expect } from "vitest";
import {
  detectImageSignature,
  validateLogoSignature,
} from "@/lib/logo-upload";

// minimalne sygnatury (nagłówki) — bytes po nich nieistotne dla testów
const PNG = Uint8Array.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
  0x00, 0x00, 0x00, 0x0d, // IHDR len
]);

const JPEG = Uint8Array.from([
  0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46, 0x00,
]);

const WEBP = Uint8Array.from([
  // "RIFF"
  0x52, 0x49, 0x46, 0x46,
  // size (4 bytes, ignored)
  0x24, 0x00, 0x00, 0x00,
  // "WEBP"
  0x57, 0x45, 0x42, 0x50,
  // VP8 chunk header start
  0x56, 0x50, 0x38, 0x20,
]);

const GIF = Uint8Array.from([
  0x47, 0x49, 0x46, 0x38, 0x39, 0x61, // GIF89a
]);

const PDF = Uint8Array.from([0x25, 0x50, 0x44, 0x46, 0x2d]); // %PDF-
const HTML = new TextEncoder().encode("<!DOCTYPE html><html></html>");
const EXE = Uint8Array.from([0x4d, 0x5a, 0x90, 0x00]); // MZ header
const SVG_TEXT = new TextEncoder().encode(
  '<?xml version="1.0"?><svg xmlns="http://www.w3.org/2000/svg"/>',
);

describe("detectImageSignature", () => {
  it("rozpoznaje PNG", () => {
    expect(detectImageSignature(PNG)).toBe("png");
  });

  it("rozpoznaje JPEG", () => {
    expect(detectImageSignature(JPEG)).toBe("jpeg");
  });

  it("rozpoznaje WEBP (RIFF…WEBP)", () => {
    expect(detectImageSignature(WEBP)).toBe("webp");
  });

  it("odrzuca GIF — nie jest na whiteliście", () => {
    expect(detectImageSignature(GIF)).toBeNull();
  });

  it("odrzuca PDF / HTML / EXE / SVG (tekst)", () => {
    expect(detectImageSignature(PDF)).toBeNull();
    expect(detectImageSignature(HTML)).toBeNull();
    expect(detectImageSignature(EXE)).toBeNull();
    expect(detectImageSignature(SVG_TEXT)).toBeNull();
  });

  it("odrzuca zbyt krótkie wejście", () => {
    expect(detectImageSignature(new Uint8Array([]))).toBeNull();
    expect(detectImageSignature(new Uint8Array([0x89, 0x50]))).toBeNull();
    expect(
      detectImageSignature(new Uint8Array([0x52, 0x49, 0x46, 0x46, 0x00])),
    ).toBeNull(); // RIFF za krótko na WEBP
  });

  it("odrzuca RIFF bez WEBP (np. AVI/WAV)", () => {
    const riffAvi = Uint8Array.from([
      0x52, 0x49, 0x46, 0x46, 0x00, 0x00, 0x00, 0x00,
      0x41, 0x56, 0x49, 0x20, // "AVI "
    ]);
    expect(detectImageSignature(riffAvi)).toBeNull();
  });

  it("odrzuca prawie-PNG (ostatni bajt sygnatury inny)", () => {
    const badPng = Uint8Array.from([
      0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x09, // 0x09 zamiast 0x0a
    ]);
    expect(detectImageSignature(badPng)).toBeNull();
  });
});

describe("validateLogoSignature — zgodność MIME ↔ sygnatura", () => {
  it("akceptuje PNG zadeklarowany jako image/png", () => {
    const r = validateLogoSignature("image/png", PNG);
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.format).toBe("png");
  });

  it("akceptuje JPEG zadeklarowany jako image/jpeg", () => {
    const r = validateLogoSignature("image/jpeg", JPEG);
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.format).toBe("jpeg");
  });

  it("akceptuje WEBP zadeklarowany jako image/webp", () => {
    const r = validateLogoSignature("image/webp", WEBP);
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.format).toBe("webp");
  });

  it("odrzuca PDF podszyty pod image/png", () => {
    const r = validateLogoSignature("image/png", PDF);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.error).toBe("signature-mismatch");
  });

  it("odrzuca HTML podszyty pod image/jpeg", () => {
    const r = validateLogoSignature("image/jpeg", HTML);
    expect(r.ok).toBe(false);
  });

  it("odrzuca EXE podszyty pod image/webp", () => {
    const r = validateLogoSignature("image/webp", EXE);
    expect(r.ok).toBe(false);
  });

  it("odrzuca PNG zadeklarowany jako image/jpeg (cross-mismatch)", () => {
    const r = validateLogoSignature("image/jpeg", PNG);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.error).toBe("signature-mismatch");
  });

  it("odrzuca JPEG zadeklarowany jako image/webp (cross-mismatch)", () => {
    const r = validateLogoSignature("image/webp", JPEG);
    expect(r.ok).toBe(false);
  });

  it("odrzuca WEBP zadeklarowany jako image/png (cross-mismatch)", () => {
    const r = validateLogoSignature("image/png", WEBP);
    expect(r.ok).toBe(false);
  });

  it("odrzuca GIF (poza whitelistą)", () => {
    const r = validateLogoSignature("image/png", GIF);
    expect(r.ok).toBe(false);
  });

  it("odrzuca nieznany MIME nawet dla poprawnych bajtów PNG", () => {
    const r = validateLogoSignature("application/octet-stream", PNG);
    expect(r.ok).toBe(false);
  });

  it("odrzuca SVG zadeklarowany jako image/png (tekst, nie binarka)", () => {
    const r = validateLogoSignature("image/png", SVG_TEXT);
    expect(r.ok).toBe(false);
  });
});
