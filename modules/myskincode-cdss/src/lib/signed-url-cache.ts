// Cache for Supabase Storage signed URLs.
//
// Storage signed URLs change on every `createSignedUrl` call (new JWT token),
// which defeats the browser HTTP cache between page visits even though the
// underlying object is immutable. We persist {url, expiresAt} per
// (bucket, path) in localStorage and reuse the same URL while it's still
// valid — so the second visit hits the browser cache for the image (0 bytes
// from network).
//
// We request long-lived signatures (default 7 days) and treat the URL as
// valid until 5 minutes before the JWT expiry, to avoid races at the edge.

import { supabase } from "@/integrations/supabase/client";

const STORAGE_KEY = "signed-url-cache.v1";
const DEFAULT_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days
const SAFETY_MARGIN_MS = 5 * 60 * 1000; // 5 minutes

type CacheEntry = { url: string; expiresAt: number };
type CacheMap = Record<string, CacheEntry>;

function keyFor(bucket: string, path: string): string {
  return `${bucket}::${path}`;
}

function readCache(): CacheMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as CacheMap;
  } catch {
    return {};
  }
}

function writeCache(map: CacheMap) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
    /* quota — ignore */
  }
}

function pruneExpired(map: CacheMap, now: number): CacheMap {
  let changed = false;
  for (const k of Object.keys(map)) {
    if (map[k].expiresAt <= now) {
      delete map[k];
      changed = true;
    }
  }
  return changed ? { ...map } : map;
}

export async function getCachedSignedUrl(
  bucket: string,
  path: string,
  ttlSeconds: number = DEFAULT_TTL_SECONDS,
): Promise<string | null> {
  const now = Date.now();
  const cache = readCache();
  const key = keyFor(bucket, path);
  const hit = cache[key];
  if (hit && hit.expiresAt > now + SAFETY_MARGIN_MS) {
    return hit.url;
  }

  const { data } = await supabase.storage.from(bucket).createSignedUrl(path, ttlSeconds);
  if (!data?.signedUrl) return null;

  const pruned = pruneExpired(cache, now);
  pruned[key] = { url: data.signedUrl, expiresAt: now + ttlSeconds * 1000 };
  writeCache(pruned);
  return data.signedUrl;
}
