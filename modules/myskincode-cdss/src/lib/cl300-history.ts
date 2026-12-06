import { useCallback, useEffect, useState } from "react";
import type { BodyArea, Phototype, Recommendation, TreatmentType } from "./cl300-recommend";

export interface HistoryEntry {
  id: string;
  patientName: string;
  date: string; // ISO
  phototype: Phototype;
  area: BodyArea;
  treatment: TreatmentType;
  recommendation: Recommendation;
  photo?: string; // data URL (JPEG)
}

const KEY = "bujok.cl300.history.v1";

function read(): HistoryEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function write(entries: HistoryEntry[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(entries));
}

export function useCL300History() {
  const [entries, setEntries] = useState<HistoryEntry[]>([]);

  useEffect(() => {
    setEntries(read());
    const onStorage = (e: StorageEvent) => {
      if (e.key === KEY) setEntries(read());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const add = useCallback((entry: Omit<HistoryEntry, "id" | "date"> & { date?: string }) => {
    const next: HistoryEntry = {
      ...entry,
      id: crypto.randomUUID(),
      date: entry.date ?? new Date().toISOString(),
    };
    const updated = [next, ...read()].slice(0, 200);
    write(updated);
    setEntries(updated);
    return next;
  }, []);

  const remove = useCallback((id: string) => {
    const updated = read().filter((e) => e.id !== id);
    write(updated);
    setEntries(updated);
  }, []);

  const clear = useCallback(() => {
    write([]);
    setEntries([]);
  }, []);

  return { entries, add, remove, clear };
}
