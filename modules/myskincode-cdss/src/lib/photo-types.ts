// Allowed image MIME types for visit photo uploads.
// Restricted to raster formats — SVG is excluded because it can contain
// executable scripts when opened directly via a signed URL.
export const ALLOWED_PHOTO_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/heic",
  "image/heif",
] as const;

export const ALLOWED_PHOTO_ACCEPT = ALLOWED_PHOTO_MIME_TYPES.join(",");

export function isAllowedPhotoType(type: string): boolean {
  return (ALLOWED_PHOTO_MIME_TYPES as readonly string[]).includes(type);
}
