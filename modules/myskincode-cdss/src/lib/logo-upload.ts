/**
 * Walidacja uploadu logo (PNG/JPG/WEBP/SVG) dla panelu /device-brands.
 *
 * Logika wyciągnięta z route'a, żeby można było ją łatwo testować bez
 * montowania komponentu. Walidator nie wykonuje IO — przyjmuje obiekt
 * przypominający `File` (`{ name, type, size }`).
 */

export const MAX_LOGO_BYTES = 200 * 1024; // 200 KB
export const MAX_BRAND_NAME_LEN = 80;

export const ALLOWED_LOGO_MIME = [
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/svg+xml",
] as const;
export type AllowedLogoMime = (typeof ALLOWED_LOGO_MIME)[number];

export const ALLOWED_LOGO_EXT = /\.(png|jpe?g|webp|svg)$/i;

export type LogoBinaryFormat = "png" | "jpeg" | "webp";

export type LogoValidationError =
  | "invalid-extension"
  | "invalid-mime"
  | "empty"
  | "too-large"
  | "signature-mismatch";

export type LogoValidationResult =
  | { ok: true; safeName: string; isSvg: boolean }
  | { ok: false; error: LogoValidationError; safeName: string };

export interface LogoFileLike {
  name: string;
  type: string;
  size: number;
}

export function sanitizeBrandName(raw: string): string {
  return raw
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, MAX_BRAND_NAME_LEN);
}

export function sanitizeFileName(raw: string): string {
  const base = raw.split(/[\\/]/).pop() ?? "file";
  return base
    .replace(/[^a-zA-Z0-9._-]/g, "_")
    .replace(/_+/g, "_")
    .slice(0, 100);
}

export function validateLogoFile(file: LogoFileLike): LogoValidationResult {
  const safeName = sanitizeFileName(file.name);
  if (!ALLOWED_LOGO_EXT.test(safeName)) {
    return { ok: false, error: "invalid-extension", safeName };
  }
  if (!(ALLOWED_LOGO_MIME as readonly string[]).includes(file.type)) {
    return { ok: false, error: "invalid-mime", safeName };
  }
  if (file.size === 0) {
    return { ok: false, error: "empty", safeName };
  }
  if (file.size > MAX_LOGO_BYTES) {
    return { ok: false, error: "too-large", safeName };
  }
  const isSvg = file.type === "image/svg+xml" || /\.svg$/i.test(safeName);
  return { ok: true, safeName, isSvg };
}

/**
 * Wykrywa format binarny obrazka po sygnaturze (magic bytes).
 * Zwraca `null` dla nieznanego/uszkodzonego wejścia. SVG jest tekstowy
 * i NIE jest tu wykrywany — walidacja SVG idzie przez sanitizeSvg().
 *
 * Sygnatury:
 *  - PNG: 89 50 4E 47 0D 0A 1A 0A
 *  - JPEG: FF D8 FF
 *  - WEBP: "RIFF" .... "WEBP"  (bajty 0-3 = RIFF, 8-11 = WEBP)
 */
export function detectImageSignature(
  bytes: Uint8Array,
): LogoBinaryFormat | null {
  if (bytes.length >= 8 &&
    bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47 &&
    bytes[4] === 0x0d && bytes[5] === 0x0a && bytes[6] === 0x1a && bytes[7] === 0x0a) {
    return "png";
  }
  if (bytes.length >= 3 &&
    bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return "jpeg";
  }
  if (bytes.length >= 12 &&
    bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46 && // RIFF
    bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50) { // WEBP
    return "webp";
  }
  return null;
}

/**
 * Sprawdza, czy sygnatura pliku odpowiada deklarowanemu MIME / rozszerzeniu.
 * Wywołuj po `validateLogoFile()` zwracającym `ok: true` i `isSvg === false`.
 */
export function validateLogoSignature(
  declaredMime: string,
  bytes: Uint8Array,
): { ok: true; format: LogoBinaryFormat } | { ok: false; error: "signature-mismatch" } {
  const sig = detectImageSignature(bytes);
  if (!sig) return { ok: false, error: "signature-mismatch" };
  const expected: Record<string, LogoBinaryFormat> = {
    "image/png": "png",
    "image/jpeg": "jpeg",
    "image/webp": "webp",
  };
  const want = expected[declaredMime];
  if (!want || want !== sig) return { ok: false, error: "signature-mismatch" };
  return { ok: true, format: sig };
}
