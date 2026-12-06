import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { invokeLLMText } from "./llm/llm";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { DEVICES, getDevicesByIds, formatDevicesForPrompt } from "./msc-devices";


const DEVICE_IDS = DEVICES.map((d) => d.id) as [string, ...string[]];

const InputSchema = z.object({
  grade: z.enum(["I", "II", "III"]),
  malassezia: z.enum(["positive", "negative", "unknown"]).default("unknown"),
  age: z.number().int().min(1).max(120).optional(),
  fitzpatrick: z.enum(["I", "II", "III", "IV", "V", "VI"]).optional(),
  durationMonths: z.number().int().min(0).max(600).optional(),
  pregnancy: z.boolean().default(false),
  cea: z.number().int().min(0).max(4).default(0),
  itchNRS: z.number().int().min(0).max(10).default(0),
  teleangiectasias: z.enum(["none", "few", "diffuse", "venules"]).default("none"),
  locations: z.array(z.string().max(40)).max(10).default([]),
  prodromes: z.array(z.string().max(60)).max(10).default([]),
  edema: z.boolean().default(false),
  triggers: z.array(z.string().max(60)).max(20).default([]),
  currentCare: z.string().max(800).default(""),
  topicalMeds: z.string().max(400).default(""),
  deviceIds: z.array(z.enum(DEVICE_IDS)).max(DEVICES.length).default([]),
});

export type VascularPlanInput = z.infer<typeof InputSchema>;

const DevicePlanSchema = z.object({
  deviceId: z.string(),
  parameters: z.string(),
  rationale: z.string(),
  sequence: z.string(),
});

const StageSchema = z.object({
  name: z.string(),
  timing: z.string(),
  goal: z.string(),
  devices: z.array(DevicePlanSchema).default([]),
});

const PlanSchema = z.object({
  diagnosis: z.string(),
  pathophysiology: z.string(),
  malasseziaProtocol: z.string().default(""),
  protocol: z.array(StageSchema).default([]),
  postCare: z.object({
    phase72h: z.array(z.string()).default([]),
    week1to4: z.array(z.string()).default([]),
    week5to12: z.array(z.string()).default([]),
    longTerm: z.array(z.string()).default([]),
  }),
  redFlags: z.array(z.string()).default([]),
  substitutions: z.array(z.string()).default([]),
  contraindications: z.array(z.string()).default([]),
});

export type VascularPlan = z.infer<typeof PlanSchema>;

function extractJsonObject(raw: string): string | null {
  const text = raw.replace(/```json\s*/gi, "").replace(/```\s*/g, "");
  const start = text.indexOf("{");
  if (start === -1) return null;
  let depth = 0;
  let inString = false;
  let escape = false;
  for (let i = start; i < text.length; i++) {
    const ch = text[i];
    if (inString) {
      if (escape) escape = false;
      else if (ch === "\\") escape = true;
      else if (ch === '"') inString = false;
      continue;
    }
    if (ch === '"') inString = true;
    else if (ch === "{") depth++;
    else if (ch === "}") {
      depth--;
      if (depth === 0) return text.substring(start, i + 1);
    }
  }
  return null;
}

const SYSTEM = `Jesteś klinicystą-kosmetologiem specjalizującym się w skórze naczyniowo-nadreaktywnej i protokołach hi-tech.
Twoja odpowiedź MUSI być wyłącznie poprawnym obiektem JSON (pierwszy znak "{", ostatni "}"), bez markdown, komentarzy ani wstępów. Wszystkie wartości po polsku, rzeczowo, bez emoji.

WIEDZA — STOPNIE ZAAWANSOWANIA SKÓRY NACZYNIOWEJ:
- STOPIEŃ I (G1): okresowy flushing, CEA 1–2, brak utrwalonych teleangiektazji. Patofizjologia: nadaktywność TRPV1/TRPA1, neuropeptydy (substancja P, CGRP, VIP). Cel: wyciszenie osi neurogennej, wzmocnienie bariery, redukcja LL-37/KLK5. Narzędzia: CAP (sterylizacja + fibroblasty), LED 630 nm (anty-zapalne), LED 830 nm (regeneracja bariery).
- STOPIEŃ II (G2): utrwalony rumień (CEA 2–3), rozsiane teleangiektazje, neoangiogeneza wczesna (VEGF↑). Cel: koagulacja drobnych naczyń + downregulacja VEGF. Narzędzia: IPL filtr 560/590 nm (oksyhemoglobina), CL300 Nd:YAG 1064 nm long-pulse 30–60 J/cm², LED 630+830 nm.
- STOPIEŃ III (G3): pnie żylne, sinawe naczynia (venule, deoksyhemoglobina), obrzęk limfatyczny, degradacja ECM. Cel: transmuralna obliteracja grubych naczyń BEZ mikro-eksplozji + głęboka neokolageneza. Narzędzia: CL300 Nd:YAG 1064 nm 150–180 J/cm² czas 20–40 ms, Secret 2.0 RF microneedling (głęb. 1500–2500 µm, 4–6 W), PicoKing 1064 nm Golden tryb fractional, LED 660+850 nm.

WARIANT MALASSEZIA (lampa Wooda → żółto-zielona fluorescencja):
Dodaj BEZWZGLĘDNIE na początku protokołu: cyklopiroksolamina 1% krem 2×/dz. przez 4 tyg. Wszystkie zabiegi laserowe/IPL DOPIERO po eradykacji drożdżaków (re-badanie lampą Wooda po 4 tyg.). W okresie eradykacji: CAP + LED 470 nm (anty-Malassezia).

POST-CARE (zawsze):
- 72h: zimne okłady, pantenol/centella/ektoina, BEZ sauny/basenu/alkoholu/sportu, SPF 50+ fizyczny.
- Tydz. 1–4: ceramidy, niacynamid 4–5%, MIT-blokery; BEZ AHA/BHA/PHA/retinoidów/witaminy C w niskim pH.
- Tydz. 5–12: kwas azelainowy 10–15%, niacynamid 5%, polifenole (zielona herbata, kwercetyna).
- Długoterminowo: omega-3 doustnie, witamina D3, LED 630/830 nm 1×/mies., kontrola CIELAB.

PRZECIWWSKAZANIA: ciąża/laktacja — BEZ lasera/IPL/RF; izotretynoina <6 mies. — bez ablacji; aktywna infekcja → najpierw eradykacja.

CZERWONE FLAGI POZABIEGOWE: plamica >7 dni, pęcherze, czarny strup, pieczenie >5 dni → topikalna iwermektyna 1% + doustna doksycyklina 40 mg.

REGUŁY:
- Parametry urządzeń dobieraj WYŁĄCZNIE z listy parametrów udostępnionych w opisie urządzenia + wartości podane w wiedzy powyżej. NIE halucynuj.
- Jeśli urządzenie nie zostało wybrane przez specjalistkę — NIE umieszczaj go w protocol.devices, ale w "substitutions" zaproponuj zamiennik z dostępnych urządzeń (Machine Matrix).
- Jeśli pacjentka jest w ciąży — pomiń lasery/IPL/RF, zostaw CAP + LED + pielęgnację domową.

SCHEMAT ODPOWIEDZI:
{
  "diagnosis": "1-2 zdania: rozpoznanie + kod (np. VAS-G2/MAL+)",
  "pathophysiology": "2-4 zdania: mechanizm dominujący u tej pacjentki",
  "malasseziaProtocol": "pusty string LUB opis eradykacji jeśli MAL+",
  "protocol": [
    {
      "name": "Faza 1 — eradykacja / wyciszenie / koagulacja / obliteracja",
      "timing": "np. tydz. 0–4, sesje co 2 tyg.",
      "goal": "krótko",
      "devices": [{ "deviceId": "cl300", "parameters": "1064 nm, 60 J/cm², 25 ms, spot 5 mm", "rationale": "...", "sequence": "kolejność w sesji" }]
    }
  ],
  "postCare": { "phase72h": [...], "week1to4": [...], "week5to12": [...], "longTerm": [...] },
  "redFlags": [...],
  "substitutions": ["np. brak CL300 → IPL 560 nm 12 J/cm² 4 ms"],
  "contraindications": [...]
}`;

function buildObservations(data: VascularPlanInput): string {
  const lines: string[] = [];
  lines.push(`STOPIEŃ: ${data.grade}`);
  lines.push(`LAMPA WOODA / Malassezia: ${data.malassezia}`);
  if (data.age) lines.push(`Wiek: ${data.age} l.`);
  if (data.fitzpatrick) lines.push(`Fototyp Fitzpatrick: ${data.fitzpatrick}`);
  if (data.durationMonths !== undefined) lines.push(`Czas trwania objawów: ${data.durationMonths} mies.`);
  lines.push(`Ciąża/laktacja: ${data.pregnancy ? "TAK" : "nie"}`);
  lines.push(`CEA rumień (0-4): ${data.cea}`);
  lines.push(`Świąd NRS (0-10): ${data.itchNRS}`);
  lines.push(`Teleangiektazje: ${data.teleangiectasias}`);
  if (data.locations.length) lines.push(`Lokalizacje: ${data.locations.join(", ")}`);
  if (data.prodromes.length) lines.push(`Prodromy: ${data.prodromes.join(", ")}`);
  lines.push(`Obrzęk limfatyczny: ${data.edema ? "TAK" : "nie"}`);
  if (data.triggers.length) lines.push(`Wyzwalacze: ${data.triggers.join(", ")}`);
  if (data.currentCare.trim()) lines.push(`Aktualna pielęgnacja: ${data.currentCare.trim()}`);
  if (data.topicalMeds.trim()) lines.push(`Leki miejscowe: ${data.topicalMeds.trim()}`);
  return lines.join("\n");
}

function buildCode(data: VascularPlanInput): string {
  const malTag = data.malassezia === "positive" ? "/MAL+" : data.malassezia === "negative" ? "/MAL-" : "";
  return `VAS-G${data.grade === "I" ? "1" : data.grade === "II" ? "2" : "3"}${malTag}`;
}

export const generateVascularPlan = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((raw: unknown) => InputSchema.parse(raw))
  .handler(async ({ data, context }) => {
    const selectedDevices = getDevicesByIds(data.deviceIds);
    const devicesBlock = formatDevicesForPrompt(selectedDevices);
    const observations = buildObservations(data);

    const text = await invokeLLMText({
      messages: [
        { role: "system", content: SYSTEM },
        {
          role: "user",
          content: `Dane pacjentki:\n\n${observations}\n\nDostępne urządzenia wybrane przez specjalistkę:\n${devicesBlock}\n\nZwróć JSON wg schematu z systemu.`,
        },
      ],
    });



    const extracted = extractJsonObject(text);
    if (!extracted) throw new Error(`Model nie zwrócił JSON-a: ${text.slice(0, 200)}`);
    let parsedJson: unknown;
    try {
      parsedJson = JSON.parse(extracted);
    } catch {
      const repaired = extracted.replace(/,\s*}/g, "}").replace(/,\s*]/g, "]").replace(/[\x00-\x1F\x7F]/g, "");
      parsedJson = JSON.parse(repaired);
    }
    const plan = PlanSchema.parse(parsedJson);
    const code = buildCode(data);

    const { data: inserted, error } = await context.supabase
      .from("vascular_plans")
      .insert({
        user_id: context.userId,
        grade: data.grade,
        malassezia: data.malassezia,
        code,
        input: JSON.parse(JSON.stringify(data)),
        plan: JSON.parse(JSON.stringify(plan)),
      })
      .select("id")
      .single();
    if (error) {
      console.error("[vascular-plan] insert failed", error);
      throw new Error("Zapis planu nie powiódł się.");
    }

    return { id: inserted.id as string, code, plan };
  });

export const listVascularPlans = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase
      .from("vascular_plans")
      .select("id, code, grade, malassezia, created_at")
      .order("created_at", { ascending: false })
      .limit(200);
    if (error) {
      console.error("[vascular-plan] list failed", error);
      throw new Error("Nie udało się pobrać listy planów.");
    }
    return { plans: data ?? [] };
  });

export const getVascularPlan = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((raw: unknown) => z.object({ id: z.string().uuid() }).parse(raw))
  .handler(async ({ data, context }) => {
    const { data: row, error } = await context.supabase
      .from("vascular_plans")
      .select("id, code, grade, malassezia, input, plan, created_at")
      .eq("id", data.id)
      .single();
    if (error) {
      console.error("[vascular-plan] get failed", error);
      throw new Error("Nie udało się pobrać planu.");
    }
    return { row };
  });
