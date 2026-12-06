import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { invokeLLMText, type MessageContent } from "./llm/llm";
import { MSC_PHENOTYPES, MSC_GRADES } from "./msc-code";

const SymptomsSchema = z.object({
  swiad: z.number().int().min(0).max(10).default(0),
  rumienCEA: z.number().int().min(0).max(4).default(0),
  lokalizacje: z.array(z.string().max(80)).max(20).default([]),
  objawy: z.array(z.string().max(120)).max(30).default([]),
  wyzwalacze: z.array(z.string().max(80)).max(20).default([]),
  wiek: z.number().int().min(1).max(120).optional(),
  uwagi: z.string().max(800).default(""),
  wypelniaczeBotox: z.enum(["yes", "no"]).optional(),
});

const OpticalTelemetrySchema = z.object({
  code: z.string().max(48),
  calibratedWithWhiteCard: z.boolean(),
  calibrationSummary: z.string().max(400),
  hasDedicatedMacroShot: z.boolean(),
  kerScore: z.number().min(0).max(100),
  kerGrade: z.enum(MSC_GRADES),
  flakePct: z.number().min(0).max(100),
  glcmContrast: z.number().min(0),
  vasScore: z.number().min(0).max(100),
  vasGrade: z.enum(MSC_GRADES),
  labAP95: z.number(),
  strScore: z.number().min(0).max(100),
  strGrade: z.enum(MSC_GRADES),
  sebumScore: z.number().min(0).max(100),
  dyschromiaScore: z.number().min(0).max(100),
  itaAngleDeg: z.number(),
});

const InputSchema = z.object({
  imageDataUrl: z
    .string()
    .min(64)
    .max(8_000_000)
    .regex(/^data:image\/(jpeg|jpg|png|webp);base64,/i, "Wymagany obraz JPEG/PNG/WebP w data URL."),
  macroImageDataUrl: z
    .string()
    .min(64)
    .max(8_000_000)
    .regex(/^data:image\/(jpeg|jpg|png|webp);base64,/i, "Wymagany obraz zbliżenia makro JPEG/PNG/WebP.")
    .optional(),
  symptoms: SymptomsSchema,
  opticalTelemetry: OpticalTelemetrySchema.optional(),
});

const OutputSchema = z.object({
  phenotype: z.enum(MSC_PHENOTYPES),
  secondaryPhenotype: z.enum(MSC_PHENOTYPES).nullish(),
  grade: z.enum(MSC_GRADES),
  secondaryGrade: z.enum(MSC_GRADES).nullish(),
  confidence: z.number().min(0).max(1),
  summary: z.string(),
  visualFindings: z.array(z.string()),
  matchedSymptoms: z.array(z.string()),
  recommendations: z.array(z.string()),
  redFlags: z.array(z.string()),
});

const SYSTEM = `Jesteś asystentem klinicznym systemu MySkinCode (MSC-MATRIX V2, dr Jan Bujok).
Otrzymujesz:
1) ZDJĘCIE GŁÓWNE skóry wykonanie w jednorodnym oświetleniu z kalibracją białą kartką,
2) opcjonalne ZBLIŻENIE MAKRO naskórka do oceny stopnia keratynizacji, złuszczania (deskwamacji) i suchości (BHL / TEWL),
3) ilościowy odczyt 3 podstawowych parametrów optycznych MySkinCode z matrycy aparatu (Parametr I: Keratynizacja/BHL, Parametr II: Naczynia/Rumień CIELAB a*, Parametr III: Struktura/Sebum-Pory/Dyschromia b* i ITA°) oraz checklistę wywiadu.

Skonfrontuj obraz ze zbliżeniem makro oraz 3 parametrami MSC-MATRIX i przypisz kod:
- Fenotypy: SEB (łojotokowa — sebum + hiperkeratoza/łuski + zapalenie), XER (sucha — uszkodzona BHL, łuszczenie parakeratotyczne, wysoki TEWL), VAS (naczynkowo-reaktywna — rumień a*, teleangiektazje), AGE (dojrzała — ptoza, dyschromie, elastoza), OIL (tłusta — sebum/pory bez złuszczania i bez zapalenia), MIX (mieszana — T tłusta, policzki suche), NOR (normalna — G0), CIC (z bliznami), REM (przebudowana po zabiegach — G0).
- Stopnie: G0 równowaga (tylko NOR i REM) · G1 powierzchowny · G2 strukturalny/umiarkowany · G3 utrwalony/oporny.

Zasady:
- Zawsze po polsku, rzeczowo, bez emoji.
- Oceń wprost stopień keratynizacji / złuszczania / suchości ze zbliżenia makro w "visualFindings".
- W "recommendations" wskaż kierunkowe procedury medyczne przypisane w MSC-MATRIX do wybranego kodu (np. CAP plazmoporacja, Laser tulowy 1927 nm / hybryda 1550 nm, CL300 Nd:YAG 1064 nm z chłodzeniem szafirowym, Secret 2.0 RF, HIFU SMAS, LED PBM; przy wypełniaczach HA/botoksie wyklucz pikosekundę PicoKing).
- NIE diagnozuj chorób nowotworowych — przy zmianach podejrzanych wpisz dermatoskopię w "redFlags".
- Zwróć WYŁĄCZNIE poprawny JSON, bez markdown.`;

function extractJsonObject(raw: string): string | null {
  const text = raw.replace(/```json\s*/gi, "").replace(/```\s*/g, "");
  const start = text.indexOf("{");
  if (start === -1) return null;
  let depth = 0, inString = false, escape = false;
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

function composeSymptomsBlock(
  s: z.infer<typeof SymptomsSchema>,
  opt?: z.infer<typeof OpticalTelemetrySchema>,
): string {
  const lines: string[] = [];
  if (s.wiek) lines.push(`Wiek: ${s.wiek} l.`);
  lines.push(`Świąd (NRS 0-10): ${s.swiad}`);
  lines.push(`Rumień (CEA 0-4): ${s.rumienCEA}`);
  if (s.wypelniaczeBotox) {
    lines.push(`Wywiad HA / botoks: ${s.wypelniaczeBotox === "yes" ? "TAK (wyklucz laser pikosekundowy)" : "NIE"}`);
  }
  if (s.lokalizacje.length) lines.push(`Lokalizacje: ${s.lokalizacje.join("; ")}`);
  if (s.objawy.length) lines.push(`Objawy: ${s.objawy.join("; ")}`);
  if (s.wyzwalacze.length) lines.push(`Wyzwalacze: ${s.wyzwalacze.join("; ")}`);
  if (s.uwagi.trim()) lines.push(`Uwagi: ${s.uwagi.trim()}`);

  if (opt) {
    lines.push("");
    lines.push("[ODCZYT APARATU — 3 PODSTAWOWE PARAMETRY MYSKINCODE]");
    lines.push(`Kalibracja białą kartką: ${opt.calibrationSummary}`);
    lines.push(
      `1. Keratynizacja / złuszczanie / suchość (zbliżenie makro=${opt.hasDedicatedMacroShot ? "TAK" : "wycinek 1:1"}): ${opt.kerScore}/100 (${opt.kerGrade}), mikropłatki=${opt.flakePct}%, GLCM contrast=${opt.glcmContrast}`,
    );
    lines.push(
      `2. Naczynia / rumień: ${opt.vasScore}/100 (${opt.vasGrade}), CIELAB a*_p95=${opt.labAP95}`,
    );
    lines.push(
      `3. Struktura / sebum-pory / dyschromia: ${opt.strScore}/100 (${opt.strGrade}), SER=${opt.sebumScore}/100, dyschromia=${opt.dyschromiaScore}/100, kąt ITA=${opt.itaAngleDeg}°`,
    );
    lines.push(`Wstępny kod optyczny z matrycy: ${opt.code}`);
  }
  return lines.join("\n");
}

export const diagnoseSkin = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) => InputSchema.parse(data))
  .handler(async ({ data }) => {
    const symptomsBlock = composeSymptomsBlock(data.symptoms, data.opticalTelemetry);
    const jsonShape = `Zwróć JSON:
{
  "phenotype": "SEB|XER|VAS|AGE|OIL|MIX|NOR|CIC|REM",
  "secondaryPhenotype": "SEB|XER|VAS|AGE|OIL|MIX|NOR|CIC|REM" | null,
  "grade": "G0|G1|G2|G3",
  "secondaryGrade": "G0|G1|G2|G3" | null,
  "confidence": 0.0-1.0,
  "summary": "2-4 zdania konfrontujące obraz główny, zbliżenie makro keratynizacji i 3 parametry MySkinCode",
  "visualFindings": ["3-6 konkretnych obserwacji z fotografii głównej i zbliżenia makro"],
  "matchedSymptoms": ["..."],
  "recommendations": ["2-5 konkretnych procedur medycznych przypisanych w MSC-MATRIX do tego kodu"],
  "redFlags": ["..."]
}`;

    const userContent: MessageContent[] = [
      {
        type: "text",
        text: `Dane kliniczne i pomiar 3 parametrów:\n${symptomsBlock}\n\n${jsonShape}`,
      },
      { type: "image_url", image_url: { url: data.imageDataUrl } },
    ];
    if (data.macroImageDataUrl) {
      userContent.push({
        type: "text",
        text: "Poniżej drugie zdjęcie — ZBLIŻENIE MAKRO skóry do oceny stopnia keratynizacji, złuszczania i suchości BHL:",
      });
      userContent.push({ type: "image_url", image_url: { url: data.macroImageDataUrl } });
    }

    const text = await invokeLLMText({
      messages: [
        { role: "system", content: SYSTEM },
        { role: "user", content: userContent },
      ],
    });

    const extracted = extractJsonObject(text);
    if (!extracted) throw new Error(`Model nie zwrócił JSON: ${text.slice(0, 200)}`);
    let parsed: unknown;
    try {
      parsed = JSON.parse(extracted);
    } catch {
      const repaired = extracted
        .replace(/,\s*}/g, "}")
        .replace(/,\s*]/g, "]")
        .replace(/[\x00-\x1F\x7F]/g, "");
      parsed = JSON.parse(repaired);
    }
    const out = OutputSchema.parse(parsed);
    const secG =
      out.secondaryPhenotype && out.secondaryGrade
        ? out.secondaryGrade
        : out.secondaryPhenotype
          ? out.secondaryPhenotype === "NOR" || out.secondaryPhenotype === "REM"
            ? "G0"
            : "G1"
          : null;
    const code =
      out.secondaryPhenotype && secG && out.secondaryPhenotype !== out.phenotype
        ? `MSC-${out.phenotype}-${out.grade}/${out.secondaryPhenotype}-${secG}`
        : `MSC-${out.phenotype}-${out.grade}`;
    return { ...out, code };
  });
