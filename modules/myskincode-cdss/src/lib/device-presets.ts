/**
 * Presety parametrów dla obsługiwanych urządzeń (CL300, PICO, Plasma).
 *
 * Zdefiniowane statycznie — formularz historii ustawień renderuje pola
 * dynamicznie na podstawie deklaracji `fields` wybranego presetu.
 * Walidacja jest minimalna (typ + opcjonalne min/max) — celowo trzymamy
 * to po stronie UI; baza przechowuje wartości jako jsonb.
 */
import { z } from "zod";

export type DeviceKind = "cl300" | "pico" | "plasma";

export type FieldDef =
  | {
      key: string;
      label: string;
      type: "number";
      unit?: string;
      min?: number;
      max?: number;
      step?: number;
      help?: string;
    }
  | {
      key: string;
      label: string;
      type: "select";
      options: readonly string[];
      help?: string;
    }
  | {
      key: string;
      label: string;
      type: "text";
      help?: string;
    };

export type DevicePreset = {
  kind: DeviceKind;
  label: string;
  description: string;
  fields: readonly FieldDef[];
};

export const DEVICE_PRESETS: Record<DeviceKind, DevicePreset> = {
  cl300: {
    kind: "cl300",
    label: "CL300 (IPL)",
    description: "Lampa IPL — fluencja, czas impulsu, filtr.",
    fields: [
      { key: "filter_nm", label: "Filtr [nm]", type: "select", options: ["530", "590", "640", "695", "755"] },
      { key: "fluence", label: "Fluencja", type: "number", unit: "J/cm²", min: 1, max: 40, step: 0.5 },
      { key: "pulse_ms", label: "Czas impulsu", type: "number", unit: "ms", min: 1, max: 200, step: 1 },
      { key: "delay_ms", label: "Opóźnienie sub-pulse", type: "number", unit: "ms", min: 0, max: 200, step: 1 },
      { key: "passes", label: "Liczba przejść", type: "number", min: 1, max: 5, step: 1 },
      { key: "cooling", label: "Chłodzenie", type: "select", options: ["off", "low", "med", "high"] },
    ],
  },
  pico: {
    kind: "pico",
    label: "PICO",
    description: "Laser pikosekundowy — długość fali, plamka, energia.",
    fields: [
      { key: "wavelength_nm", label: "Długość fali", type: "select", options: ["532", "755", "1064"] },
      { key: "spot_mm", label: "Plamka", type: "number", unit: "mm", min: 2, max: 10, step: 0.5 },
      { key: "fluence", label: "Fluencja", type: "number", unit: "J/cm²", min: 0.1, max: 10, step: 0.1 },
      { key: "frequency_hz", label: "Częstotliwość", type: "number", unit: "Hz", min: 1, max: 10, step: 1 },
      { key: "mode", label: "Tryb", type: "select", options: ["full-beam", "fractional", "hollywood"] },
      { key: "passes", label: "Przejścia", type: "number", min: 1, max: 5, step: 1 },
    ],
  },
  plasma: {
    kind: "plasma",
    label: "Plasma",
    description: "Plazma — moc, czas, gęstość punktów.",
    fields: [
      { key: "power", label: "Moc", type: "number", unit: "%", min: 10, max: 100, step: 5 },
      { key: "dwell_ms", label: "Czas pulsu", type: "number", unit: "ms", min: 1, max: 100, step: 1 },
      { key: "density", label: "Gęstość punktów", type: "select", options: ["niska", "średnia", "wysoka"] },
      { key: "tip", label: "Końcówka", type: "select", options: ["fine", "standard", "wide"] },
      { key: "passes", label: "Przejścia", type: "number", min: 1, max: 3, step: 1 },
    ],
  },
};

export function listDeviceKinds(): DeviceKind[] {
  return Object.keys(DEVICE_PRESETS) as DeviceKind[];
}

/**
 * Buduje dynamiczny schemat zod dla pól wybranego presetu.
 * Wszystkie wartości są opcjonalne — pozwalamy zapisać niekompletne
 * konfiguracje (operator może wypełnić tylko to, co istotne).
 */
export function buildParamsSchema(kind: DeviceKind) {
  const shape: Record<string, z.ZodTypeAny> = {};
  for (const f of DEVICE_PRESETS[kind].fields) {
    if (f.type === "number") {
      let s = z.number().finite();
      if (typeof f.min === "number") s = s.min(f.min);
      if (typeof f.max === "number") s = s.max(f.max);
      shape[f.key] = s.optional();
    } else if (f.type === "select") {
      shape[f.key] = z.enum(f.options as unknown as [string, ...string[]]).optional();
    } else {
      shape[f.key] = z.string().trim().max(200).optional();
    }
  }
  return z.object(shape);
}
