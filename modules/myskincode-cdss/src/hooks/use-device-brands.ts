import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export type DeviceBrandOverride = { brandName: string; logoUrl: string | null };

let cache: Record<string, DeviceBrandOverride> | null = null;
const subscribers = new Set<(v: Record<string, DeviceBrandOverride>) => void>();

async function load() {
  const { data, error } = await supabase
    .from("device_brands")
    .select("device_id, brand_name, logo_data_url");
  if (error) {
    console.error("load device_brands failed", error);
    return;
  }
  const next: Record<string, DeviceBrandOverride> = {};
  for (const row of data ?? []) {
    next[row.device_id] = {
      brandName: row.brand_name,
      logoUrl: row.logo_data_url ?? null,
    };
  }
  cache = next;
  subscribers.forEach((cb) => cb(next));
}

export function refreshDeviceBrands() {
  return load();
}

export function useDeviceBrands(): Record<string, DeviceBrandOverride> {
  const [state, setState] = useState<Record<string, DeviceBrandOverride>>(cache ?? {});
  useEffect(() => {
    subscribers.add(setState);
    if (cache === null) void load();
    else setState(cache);
    return () => {
      subscribers.delete(setState);
    };
  }, []);
  return state;
}

export function resolveBrand(
  deviceId: string,
  fallback: { name: string; logoUrl: string } | undefined,
  overrides: Record<string, DeviceBrandOverride>,
): { name: string; logoUrl: string } | undefined {
  const o = overrides[deviceId];
  if (o) {
    return { name: o.brandName, logoUrl: o.logoUrl ?? fallback?.logoUrl ?? "" };
  }
  return fallback;
}
