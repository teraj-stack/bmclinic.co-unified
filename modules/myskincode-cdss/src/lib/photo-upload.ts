// High-level photo upload helper: compress + thumbnail + upload pair to
// Lovable Cloud Storage. Returns the canonical main path so callers can
// reload the gallery.

import { supabase } from "@/integrations/supabase/client";
import { processImageForUpload, thumbPathFor } from "@/lib/image-processing";

export type UploadPhotoArgs = {
  bucket: string;
  /** Directory prefix WITHOUT trailing slash, e.g. `${visitId}/${category}`. */
  prefix: string;
  file: File;
};

export type UploadPhotoResult = {
  mainPath: string;
  thumbPath: string;
  /** Bytes saved vs the original file (negative if compression made it bigger). */
  savedBytes: number;
  /** True when the source was uploaded unchanged (HEIC fallback, decode error). */
  fallback: boolean;
};

/**
 * Process a single image and upload it as a `<base>.<ext>` + `<base>.thumb.<ext>` pair.
 * Throws on storage error so the caller can decide whether to retry or queue offline.
 */
export async function uploadProcessedPhoto({
  bucket,
  prefix,
  file,
}: UploadPhotoArgs): Promise<UploadPhotoResult> {
  const processed = await processImageForUpload(file);
  const rand = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const mainPath = `${prefix}/${rand}.${processed.ext}`;
  const thumbPath = thumbPathFor(mainPath);

  const { error: mainErr } = await supabase.storage
    .from(bucket)
    .upload(mainPath, processed.main, {
      contentType: processed.mime,
      upsert: false,
    });
  if (mainErr) throw mainErr;

  // Thumbnail upload is best-effort: a failure here shouldn't lose the main
  // photo. We log and continue so the gallery still works (just falls back
  // to the main image at display time).
  const { error: thumbErr } = await supabase.storage
    .from(bucket)
    .upload(thumbPath, processed.thumb, {
      contentType: processed.mime,
      upsert: false,
    });
  if (thumbErr) {
    console.warn("thumbnail upload failed, continuing", thumbErr);
  }

  return {
    mainPath,
    thumbPath,
    savedBytes: file.size - processed.main.size,
    fallback: processed.fallback,
  };
}
