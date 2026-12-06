import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export type PublicSpectrumSample = {
  wavelength_nm: number;
  power_mw: number;
  temperature_c: number | null;
  device_id: string;
  recorded_at: string;
};

/**
 * Authenticated endpoint returning spectrum samples scoped by RLS
 * (own operator readings, or all readings for admins).
 */
export const listPublicSpectrumSamples = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<PublicSpectrumSample[]> => {
    const { data, error } = await context.supabase
      .from("device_log_samples")
      .select("wavelength_nm, power_mw, temperature_c, device_id, recorded_at")
      .order("recorded_at", { ascending: false })
      .limit(5000);
    if (error) {
      console.error("[device-spectrum] query failed", error);
      throw new Error("Nie udało się wczytać danych spektrum");
    }
    return (data ?? []) as PublicSpectrumSample[];
  });
