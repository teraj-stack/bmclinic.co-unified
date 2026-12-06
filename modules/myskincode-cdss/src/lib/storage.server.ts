/**
 * Private-image storage helper for server-only flows (e.g. skin analysis).
 *
 * Uploads the buffer to the private `skin-scans` Supabase Storage bucket
 * under a scoped prefix and returns a short-lived signed URL the LLM can
 * pull from. The bucket is private; signed URLs are 1-hour by default.
 */

import { supabaseAdmin } from "@/integrations/supabase/client.server";

const PRIVATE_BUCKET = "skin-scans";
const SIGNED_URL_TTL_SECONDS = 60 * 60; // 1h — plenty for one LLM call

export type StoragePutPrivateImageInput = {
  scope: string; // logical folder, e.g. "skin-analysis"
  buffer: Buffer | Uint8Array;
  mimeType: "image/jpeg" | "image/png" | "image/webp";
  suffix?: string; // optional filename suffix
};

export type StoragePutPrivateImageResult = {
  bucket: string;
  path: string;
  url: string; // signed URL (expires in ~1h)
};

const extensionForMime: Record<StoragePutPrivateImageInput["mimeType"], string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

export async function storagePutPrivateImage(
  input: StoragePutPrivateImageInput,
): Promise<StoragePutPrivateImageResult> {
  const ext = extensionForMime[input.mimeType];
  const id = crypto.randomUUID();
  const suffixPart = input.suffix ? `-${input.suffix}` : "";
  const path = `${input.scope}/${new Date()
    .toISOString()
    .slice(0, 10)}/${id}${suffixPart}.${ext}`;

  const uploadBody =
    input.buffer instanceof Uint8Array
      ? input.buffer
      : new Uint8Array(input.buffer);

  const { error: uploadError } = await supabaseAdmin.storage
    .from(PRIVATE_BUCKET)
    .upload(path, uploadBody, {
      contentType: input.mimeType,
      upsert: false,
    });

  if (uploadError) {
    throw new Error(`Storage upload failed: ${uploadError.message}`);
  }

  const { data: signed, error: signError } = await supabaseAdmin.storage
    .from(PRIVATE_BUCKET)
    .createSignedUrl(path, SIGNED_URL_TTL_SECONDS);

  if (signError || !signed?.signedUrl) {
    throw new Error(
      `Could not create signed URL for ${path}: ${signError?.message ?? "unknown"}`,
    );
  }

  return { bucket: PRIVATE_BUCKET, path, url: signed.signedUrl };
}
