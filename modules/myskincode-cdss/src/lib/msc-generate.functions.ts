import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { invokeLLMText } from "./llm/llm";

import {
  MSC_PHENOTYPES,
  MSC_GRADES,
  parseMscCode,
} from "./msc-code";
import {
  DEVICES,
  getDevicesByIds,
  formatDevicesForPrompt,
} from "./msc-devices";
import {
  getCharakterystyczne,
  getProdromalne,
} from "./msc-symptoms";

const DEVICE_IDS = DEVICES.map((d) => d.id) as [string, ...string[]];

const StructuredSchema = z.object({
  fenotypHint: z.string().max(20).default("unknown"),
  wiek: z.number().int().min(1).max(120).optional(),
  swiad: z.number().int().min(0).max(10).default(0),
  rumienCEA: z.number().int().min(0).max(4).default(0),
  luszczenie: z.string().max(40).default("brak"),
  grudki: z.string().max(40).default("brak"),
  teleangiektazje: z.string().max(40).default("brak"),
  lokalizacje: z.array(z.string().max(80)).max(20).default([]),
  charakterystyczne: z.array(z.string().max(160)).max(30).default([]),
  prodromalne: z.array(z.string().max(160)).max(30).default([]),
  wyzwalacze: z.array(z.string().max(80)).max(20).default([]),
  uwagi: z.string().max(1000).default(""),
});

const InputSchema = z.object({
  structured: StructuredSchema,
  deviceIds: z.array(z.enum(DEVICE_IDS)).max(DEVICES.length).default([]),
});

const SegmentSchema = z.object({
  phenotype: z.enum(MSC_PHENOTYPES),
  grade: z.enum(MSC_GRADES),
});

const DevicePlanSchema = z.object({
  deviceId: z.enum(DEVICE_IDS),
  parameters: z.string(),
  rationale: z.string(),
  sequence: z.string(),
});

// Uwaga: trzymamy schemat MINIMALNY — bez .min/.max na stringach i arrayach
// oraz bez .nullable(), bo Gemini przez constrained decoding często odrzuca
// takie ograniczenia i zwraca AI_NoObjectGeneratedError. Walidację długości
// i obecności secondary robimy w kodzie po stronie serwera.
const OutputSchema = z.object({
  primary: SegmentSchema,
  secondary: SegmentSchema.nullish(),
  rationale: z.string(),
  reasoning: z.string().default(""),
  causalChain: z.array(z.string()).default([]),
  pathognomonic: z.array(z.string()).default([]),
  features: z.array(z.string()),
  recommendations: z.array(z.string()),
  devicePlan: z.array(DevicePlanSchema),
});

const SYSTEM = `KRYTYCZNE: Twoja odpowiedź MUSI być wyłącznie poprawnym obiektem JSON, bez żadnego dodatkowego tekstu, bez markdown (\`\`\`), bez komentarzy, bez wstępów ani zakończeń. Pierwszy znak odpowiedzi to "{", ostatni znak to "}". Wszystkie wartości tekstowe po polsku.

Jesteś asystentem klasyfikatora MSC-MATRIX V2 — systemu kodowania problemów skórnych.
Otrzymujesz USTRUKTURYZOWANE dane pacjentki (świąd, łuszczenie, grudki, lokalizacja, prodromy, wyzwalacze).
Przypisz fenotyp (primary, opcjonalnie secondary) i stopień G0-G3.

Fenotypy: SEB (łojotokowa), XER (sucha), VAS (naczyniowo-reaktywna), AGE (dojrzała), OIL (tłusta), MIX (mieszana), NOR (normalna), CIC (z bliznami), REM (przebudowana).

Stopnie:
- G0 — równowaga/utrzymanie (TYLKO dla NOR i REM).
- G1 — defekt powierzchowny, bariera zachowana.
- G2 — defekt umiarkowany w skórze właściwej.
- G3 — zaawansowany, strukturalny.

Reguły: NOR tylko G0. Każda cecha o wysokim nasileniu => G3. Secondary tylko gdy wyraźnie obecna druga oś. Primary ≠ secondary. Odpowiadaj WYŁĄCZNIE po polsku, rzeczowo, bez emoji.

Wyjaśnienie diagnostyczne (OBOWIĄZKOWE w każdej odpowiedzi):
- pole "reasoning" — wytłumacz DLACZEGO ten konkretny fenotyp i stopień, cytując konkretne wartości z obserwacji (np. "świąd NRS 7", "CEA 3", "łuszczenie tłuste w bruzdach nosowo-wargowych"). Nie powtarzaj ogólnych definicji fenotypu; odnoś się do tej pacjentki.
- pole "causalChain" — zwięzły tok przyczynowo-skutkowy: wyzwalacz → patomechanizm → obraz kliniczny. 3-6 kroków, każdy to jeden krótki punkt.
- pole "pathognomonic" — objawy patognomoniczne lub kombinacje o najwyższej swoistości, które przesądziły o rozpoznaniu. Nie wrzucaj tu objawów ogólnych ani prodromów; tylko cechy klinicznie rozstrzygające.

Plan urządzeniowy: dla KAŻDEGO wskazanego urządzenia jeden wpis. Pole "deviceId" MUSI być DOKŁADNIE jednym z literałów: "picoking" | "cl300" | "ipl" | "cap" | "led" | "secret" — wyłącznie małe litery, bez spacji, bez myślników, bez nazwy handlowej (np. NIE "PicoKing EL950", NIE "CL-300", NIE "IPL BM14"). Skopiuj wartość z pola "deviceId:" w opisie urządzenia. Parametry dobieraj WYŁĄCZNIE z listy parametrów udostępnionych w opisie urządzenia. PRZECIWWSKAZANIA — w "rationale" napisz wyraźnie "PRZECIWWSKAZANE" i wyjaśnij. Pusta tablica gdy brak wybranych.`;

/**
 * Wyodrębnia pierwszy kompletny obiekt JSON ({...}) z tekstu modelu,
 * ignorując markdown, komentarze i ozdobniki. Liczy nawiasy klamrowe
 * z uwzględnieniem stringów i escape'ów, więc działa nawet gdy w JSON
 * znajdują się znaki "{" lub "}" w wartościach tekstowych.
 */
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

function composeObservations(s: z.infer<typeof StructuredSchema>): string {
  const lines: string[] = [];
  lines.push(`Wstępna sugestia fenotypu: ${s.fenotypHint}`);
  if (s.wiek) lines.push(`Wiek: ${s.wiek} l.`);
  lines.push(`Świąd (NRS 0-10): ${s.swiad}`);
  lines.push(`Rumień (CEA 0-4): ${s.rumienCEA}`);
  lines.push(`Łuszczenie: ${s.luszczenie}`);
  lines.push(`Grudki/krosty: ${s.grudki}`);
  lines.push(`Teleangiektazje: ${s.teleangiektazje}`);
  if (s.lokalizacje.length) lines.push(`Lokalizacja zmian: ${s.lokalizacje.join("; ")}`);
  if (s.charakterystyczne.length)
    lines.push(`Objawy charakterystyczne: ${s.charakterystyczne.join("; ")}`);
  if (s.prodromalne.length)
    lines.push(`Objawy prodromalne (zwiastuny zaostrzeń): ${s.prodromalne.join("; ")}`);
  if (s.wyzwalacze.length) lines.push(`Wyzwalacze: ${s.wyzwalacze.join("; ")}`);
  if (s.uwagi.trim()) lines.push(`Dodatkowe uwagi: ${s.uwagi.trim()}`);

  // Baza wiedzy — referencyjne katalogi objawów dla wskazanego fenotypu
  if (s.fenotypHint && s.fenotypHint !== "unknown") {
    const ref = getCharakterystyczne(s.fenotypHint);
    const pro = getProdromalne(s.fenotypHint);
    if (ref.length || pro.length) {
      lines.push("");
      lines.push(`[Baza wiedzy MSC dla ${s.fenotypHint}]`);
      if (ref.length) lines.push(`Typowe cechy fenotypu: ${ref.join("; ")}`);
      if (pro.length) lines.push(`Typowe prodromy: ${pro.join("; ")}`);
    }
  }
  return lines.join("\n");
}

export const generateMscCode = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) => InputSchema.parse(data))
  .handler(async ({ data }) => {
    const selectedDevices = getDevicesByIds(data.deviceIds);
    const devicesBlock = formatDevicesForPrompt(selectedDevices);
    const observations = composeObservations(data.structured);

    // Gemini przez constrained decoding wywala AI_NoObjectGeneratedError przy
    // schematach z dużymi enumami (DEVICE_IDS, MSC_PHENOTYPES) i polami
    // opcjonalnymi. Zamiast tego prosimy o czysty JSON i parsujemy ręcznie.
    const allowedIdsList = DEVICE_IDS.map((id) => `"${id}"`).join(" | ");
    const jsonInstruction = `Zwróć WYŁĄCZNIE poprawny obiekt JSON (bez markdown, bez komentarzy) o kształcie:
{
  "primary": { "phenotype": "SEB|XER|VAS|AGE|OIL|MIX|NOR|CIC|REM", "grade": "G0|G1|G2|G3" },
  "secondary": { "phenotype": "...", "grade": "..." } | null,
  "rationale": "2-4 zdania po polsku — krótkie uzasadnienie kliniczne kodu",
  "reasoning": "3-6 zdań po polsku — DLACZEGO rozpoznano dokładnie ten fenotyp i stopień: odwołaj się WPROST do konkretnych obserwacji pacjentki (świąd NRS, CEA, łuszczenie, grudki, teleangiektazje, lokalizacje, prodromy, wyzwalacze) i wyjaśnij, które z nich przeważyły. Jeżeli odrzuciłaś alternatywne fenotypy (np. VAS vs SEB), napisz dlaczego.",
  "causalChain": ["3-6 kroków toku przyczynowo-skutkowego: od czynnika wyzwalającego, przez patomechanizm (np. zaburzenie bariery → przeznaskórkowa utrata wody → stan zapalny → klinicznie widoczna zmiana), aż do obserwowanego obrazu klinicznego. Każdy element to jeden zwięzły krok, używaj strzałek tekstowych '→' wewnątrz kroku tylko gdy to konieczne."],
  "pathognomonic": ["2-5 objawów patognomonicznych / wysoce swoistych dla rozpoznanego fenotypu, które przesądziły o rozpoznaniu. Wybieraj cechy o najwyższej swoistości diagnostycznej, nie zwykłe objawy współwystępujące. Jeśli żaden objaw nie jest ściśle patognomoniczny, podaj kombinację cech wysoce sugerującą fenotyp i oznacz jako 'kombinacja: ...'."],
  "features": ["3-6 cech"],
  "recommendations": ["2-5 kierunków"],
  "devicePlan": [{ "deviceId": "<jeden z: ${allowedIdsList}>", "parameters": "...", "rationale": "...", "sequence": "..." }]
}
KRYTYCZNE — devicePlan[].deviceId:
- MUSI być DOKŁADNIE jednym z: ${allowedIdsList}
- wyłącznie małe litery, bez spacji, bez myślników, bez nazwy handlowej
- skopiuj wartość z pola "deviceId:" w opisie urządzenia powyżej
- NIE używaj wartości typu "PicoKing", "PicoKing EL950", "CL-300", "IPL BM14", "LED PBM", "Secret 2.0", "CAP plasma" — to są nazwy handlowe, nie identyfikatory
- po jednym wpisie na KAŻDE wybrane urządzenie z listy, bez duplikatów.`;

    const text = await invokeLLMText({
      messages: [
        { role: "system", content: SYSTEM },
        {
          role: "user",
          content: `Ustrukturyzowane obserwacje pacjentki:\n\n${observations}\n\nDostępne urządzenia wybrane przez profesjonalistkę:\n${devicesBlock}\n\n${jsonInstruction}`,
        },
      ],
    });



    const extracted = extractJsonObject(text);
    if (!extracted) {
      throw new Error(`Model nie zwrócił JSON-a: ${text.slice(0, 200)}`);
    }
    let parsedJson: unknown;
    try {
      parsedJson = JSON.parse(extracted);
    } catch {
      // Naprawa typowych usterek: trailing commas, znaki kontrolne
      const repaired = extracted
        .replace(/,\s*}/g, "}")
        .replace(/,\s*]/g, "]")
        .replace(/[\x00-\x1F\x7F]/g, "");
      try {
        parsedJson = JSON.parse(repaired);
      } catch (e) {
        throw new Error(`Nie udało się sparsować JSON-a od modelu: ${(e as Error).message}`);
      }
    }
    // Normalizacja deviceId: model bywa, że zwraca nazwę handlową albo wariant
    // wielkości liter ("PicoKing", "CL-300", "IPL"). Mapujemy na kanoniczne ID
    // zanim Zod wywali invalid_value na enumie.
    const idAliases: Record<string, (typeof DEVICE_IDS)[number]> = {
      picoking: "picoking", pico: "picoking", "picoking el950": "picoking", el950: "picoking",
      cl300: "cl300", "cl 300": "cl300", "cl-300": "cl300",
      ipl: "ipl", bm14: "ipl", ipls1: "ipl", "bm14/ipls1": "ipl", "bm14 / ipls1": "ipl",
      cap: "cap", "cold atmospheric plasma": "cap", plasma: "cap", plazma: "cap",
      led: "led", "led pbm": "led", pbm: "led",
      secret: "secret", "secret 2.0": "secret", "secret 2.0 rf": "secret",
    };
    if (parsedJson && typeof parsedJson === "object" && "devicePlan" in parsedJson) {
      const plan = (parsedJson as { devicePlan?: unknown }).devicePlan;
      if (Array.isArray(plan)) {
        for (const entry of plan) {
          if (entry && typeof entry === "object" && "deviceId" in entry) {
            const raw = String((entry as { deviceId: unknown }).deviceId ?? "").trim().toLowerCase();
            const mapped = idAliases[raw];
            if (mapped) (entry as { deviceId: string }).deviceId = mapped;
          }
        }
      }
    }
    const out = OutputSchema.parse(parsedJson);
    const codeString = out.secondary
      ? `MSC-${out.primary.phenotype}-${out.primary.grade}/${out.secondary.phenotype}-${out.secondary.grade}`
      : `MSC-${out.primary.phenotype}-${out.primary.grade}`;

    const parsed = parseMscCode(codeString);
    if (!parsed.ok) {
      throw new Error(
        `Model zaproponował niepoprawny kod (${codeString}): ${parsed.errors.map((e) => e.message).join(" ")}`,
      );
    }

    const selectedIds = new Set(data.deviceIds);
    const devicePlan = out.devicePlan
      .filter((d) => selectedIds.has(d.deviceId))
      .map((d) => {
        const device = DEVICES.find((x) => x.id === d.deviceId)!;
        return {
          deviceId: d.deviceId,
          deviceName: device.name,
          category: device.category,
          params: device.params,
          parameters: d.parameters,
          rationale: d.rationale,
          sequence: d.sequence,
        };
      });

    return {
      code: parsed.code.canonical,
      primary: out.primary,
      secondary: out.secondary ?? null,
      rationale: out.rationale,
      reasoning: out.reasoning,
      causalChain: out.causalChain,
      pathognomonic: out.pathognomonic,
      features: out.features,
      recommendations: out.recommendations,
      devicePlan,
    };
  });
