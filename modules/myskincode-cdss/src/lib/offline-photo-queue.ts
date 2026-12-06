// IndexedDB-backed offline queue for visit photo uploads.
// Stores File blobs locally and flushes them to Supabase Storage when online.

import { uploadProcessedPhoto } from "@/lib/photo-upload";
import { trackEvent, Events } from "@/lib/analytics";

export type PhotoCategory = "device" | "skin" | "skin-0min" | "skin-10min" | "skin-20min";

export interface QueuedPhoto {
  id: string;
  visitId: string;
  category: PhotoCategory;
  file: File;
  createdAt: number;
}

const DB_NAME = "bujok-offline";
const DB_VERSION = 1;
const STORE = "visit-photo-queue";

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("IndexedDB unavailable"));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE)) {
        const store = db.createObjectStore(STORE, { keyPath: "id" });
        store.createIndex("visitId", "visitId", { unique: false });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function withStore<T>(mode: IDBTransactionMode, fn: (store: IDBObjectStore) => Promise<T> | T): Promise<T> {
  const db = await openDb();
  return new Promise<T>((resolve, reject) => {
    const tx = db.transaction(STORE, mode);
    const store = tx.objectStore(STORE);
    Promise.resolve(fn(store)).then(
      (val) => {
        tx.oncomplete = () => resolve(val);
        tx.onerror = () => reject(tx.error);
      },
      reject,
    );
  });
}

function reqToPromise<T>(req: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function enqueuePhoto(item: Omit<QueuedPhoto, "createdAt">): Promise<void> {
  const record: QueuedPhoto = { ...item, createdAt: Date.now() };
  await withStore("readwrite", (s) => reqToPromise(s.put(record)));
  trackEvent(Events.OfflineQueueAdd, { category: item.category, size: item.file.size });
}

export async function listQueuedForVisit(visitId: string): Promise<QueuedPhoto[]> {
  return withStore("readonly", async (s) => {
    const idx = s.index("visitId");
    const res = await reqToPromise(idx.getAll(visitId));
    return (res as QueuedPhoto[]).sort((a, b) => a.createdAt - b.createdAt);
  });
}

export async function listAllQueued(): Promise<QueuedPhoto[]> {
  return withStore("readonly", async (s) => {
    const res = await reqToPromise(s.getAll());
    return res as QueuedPhoto[];
  });
}

export async function removeQueued(id: string): Promise<void> {
  await withStore("readwrite", (s) => reqToPromise(s.delete(id)));
  clearProgress(id);
}

const QUEUE_EVENT = "bujok:photo-queue-changed";
const PROGRESS_EVENT = "bujok:photo-progress-changed";

export function emitQueueChange(visitId?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(QUEUE_EVENT, { detail: { visitId } }));
}

export function onQueueChange(cb: (visitId?: string) => void): () => void {
  const handler = (e: Event) => cb((e as CustomEvent).detail?.visitId);
  window.addEventListener(QUEUE_EVENT, handler);
  return () => window.removeEventListener(QUEUE_EVENT, handler);
}

export type UploadStatus = "uploading" | "waiting" | "error";

export interface UploadProgress {
  attempt: number;
  maxAttempts: number;
  status: UploadStatus;
  nextRetryAt?: number;
  lastError?: string;
}

const progressMap = new Map<string, UploadProgress>();

export function getAllProgress(): Record<string, UploadProgress> {
  const out: Record<string, UploadProgress> = {};
  progressMap.forEach((v, k) => { out[k] = v; });
  return out;
}

function emitProgress() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(PROGRESS_EVENT));
}

function setProgress(id: string, p: UploadProgress) {
  progressMap.set(id, p);
  emitProgress();
}

function clearProgress(id: string) {
  if (progressMap.delete(id)) emitProgress();
}

export function onProgressChange(cb: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => cb();
  window.addEventListener(PROGRESS_EVENT, handler);
  return () => window.removeEventListener(PROGRESS_EVENT, handler);
}

let flushing = false;
let sessionUploaded = 0;

export function getSessionUploaded(): number {
  return sessionUploaded;
}

export interface GlobalQueueStats {
  total: number;
  uploading: number;
  waiting: number;
  error: number;
  uploaded: number;
}

export async function getGlobalQueueStats(): Promise<GlobalQueueStats> {
  let total = 0;
  try {
    total = (await listAllQueued()).length;
  } catch {
    total = 0;
  }
  let uploading = 0;
  let waiting = 0;
  let error = 0;
  progressMap.forEach((p) => {
    if (p.status === "uploading") uploading++;
    else if (p.status === "waiting") waiting++;
    else if (p.status === "error") error++;
  });
  return { total, uploading, waiting, error, uploaded: sessionUploaded };
}

export const MAX_ATTEMPTS = 5;
const BASE_DELAY_MS = 500; // 0.5s, 1s, 2s, 4s, 8s (+ jitter)

function sleep(ms: number) {
  return new Promise<void>((r) => setTimeout(r, ms));
}

function isNetworkError(msg: string): boolean {
  const m = msg.toLowerCase();
  return (
    m.includes("network") ||
    m.includes("fetch") ||
    m.includes("timeout") ||
    m.includes("failed to fetch") ||
    m.includes("load failed") ||
    m.includes("connection") ||
    m.includes("offline")
  );
}

async function uploadOne(
  item: QueuedPhoto,
): Promise<{ ok: true } | { ok: false; networkError: boolean; message: string }> {
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    if (typeof navigator !== "undefined" && !navigator.onLine) {
      setProgress(item.id, { attempt, maxAttempts: MAX_ATTEMPTS, status: "error", lastError: "offline" });
      return { ok: false, networkError: true, message: "offline" };
    }
    setProgress(item.id, { attempt, maxAttempts: MAX_ATTEMPTS, status: "uploading" });
    let errMsg: string | null = null;
    try {
      await uploadProcessedPhoto({
        bucket: "visit-photos",
        prefix: `${item.visitId}/${item.category}`,
        file: item.file,
      });
      clearProgress(item.id);
      return { ok: true };
    } catch (e) {
      errMsg = e instanceof Error ? e.message : String(e);
    }
    const net = isNetworkError(errMsg ?? "");
    if (!net || attempt === MAX_ATTEMPTS) {
      setProgress(item.id, { attempt, maxAttempts: MAX_ATTEMPTS, status: "error", lastError: errMsg ?? "error" });
      return { ok: false, networkError: net, message: errMsg ?? "error" };
    }
    // Exponential backoff with jitter before next attempt
    const delay = BASE_DELAY_MS * Math.pow(2, attempt - 1) + Math.floor(Math.random() * 250);
    setProgress(item.id, {
      attempt,
      maxAttempts: MAX_ATTEMPTS,
      status: "waiting",
      nextRetryAt: Date.now() + delay,
      lastError: errMsg ?? undefined,
    });
    await sleep(delay);
  }
  setProgress(item.id, { attempt: MAX_ATTEMPTS, maxAttempts: MAX_ATTEMPTS, status: "error", lastError: "exhausted" });
  return { ok: false, networkError: true, message: "exhausted" };
}

/** Upload all queued photos. Safe to call multiple times — guards re-entry. */
export async function flushQueue(): Promise<{ uploaded: number; remaining: number }> {
  if (flushing) return { uploaded: 0, remaining: 0 };
  if (typeof navigator !== "undefined" && !navigator.onLine) {
    return { uploaded: 0, remaining: (await listAllQueued()).length };
  }
  flushing = true;
  let uploaded = 0;
  let nonNetworkErrors = 0;
  let networkAborted = false;
  try {
    const items = await listAllQueued();
    if (items.length === 0) return { uploaded: 0, remaining: 0 };
    const touchedVisits = new Set<string>();
    for (const item of items) {
      const res = await uploadOne(item);
      if (res.ok) {
        await removeQueued(item.id);
        uploaded++;
        sessionUploaded++;
        touchedVisits.add(item.visitId);
        emitProgress();
      } else if (res.networkError) {
        // Network instability after retries — stop now; auto-sync will retry later.
        networkAborted = true;
        break;
      } else {
        nonNetworkErrors++;
      }
      // Non-network error (RLS, quota, bad file): leave item, continue with next.
    }
    touchedVisits.forEach((v) => emitQueueChange(v));
    const remaining = (await listAllQueued()).length;
    if (uploaded > 0 && nonNetworkErrors === 0 && !networkAborted) {
      trackEvent(Events.OfflineQueueFlushSuccess, { uploaded, remaining });
    } else if (nonNetworkErrors > 0 || networkAborted) {
      trackEvent(Events.OfflineQueueFlushError, {
        uploaded,
        remaining,
        nonNetworkErrors,
        networkAborted,
      });
    }
    return { uploaded, remaining };
  } finally {
    flushing = false;
  }
}


/** Wire up automatic flushing on `online` events and an initial attempt. */
export function startAutoSync(): () => void {
  if (typeof window === "undefined") return () => {};
  const trigger = () => { void flushQueue(); };
  window.addEventListener("online", trigger);
  // Initial flush in case there are leftovers from a previous session.
  trigger();
  return () => window.removeEventListener("online", trigger);
}
