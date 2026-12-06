// Server-side OCR: przyjmuje obraz (data URL base64), woła Lovable AI Gateway
// (Gemini vision) z prośbą o ekstrakcję imienia/nazwiska i nr pacjenta,
// zwraca surowe pola. Sanityzacja + walidacja po stronie klienta przez
// `parseOcrPatient` z `@/lib/ocr-patient`.

import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const InputSchema = z.object({
  // Akceptujemy tylko data URL z obrazem; limit ~8 MB base64 (~6 MB binarnie).
  imageDataUrl: z
    .string()
    .min(32)
    .max(11_000_000)
    .regex(/^data:image\/(png|jpe?g|webp|heic|heif);base64,/i, "Wymagany obraz w formacie data URL"),
});

const ResultSchema = z.object({
  name: z.string().max(200).default(""),
  patientId: z.string().max(80).default(""),
});

export const ocrPatientCardFn = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) => InputSchema.parse(data))
  .handler(async ({ data }) => {
    const apiKey = process.env.LOVABLE_API_KEY;
    if (!apiKey) {
      throw new Error("Brak konfiguracji AI (LOVABLE_API_KEY).");
    }

    const systemPrompt =
      "Jesteś asystentem OCR dla karty pacjenta. Z obrazu wyodrębnij wyłącznie: " +
      "imię i nazwisko pacjenta oraz numer pacjenta (identyfikator kartoteki, np. P-00123, 2025/045). " +
      "Zwróć WYŁĄCZNIE poprawny JSON o schemacie {\"name\": string, \"patientId\": string}. " +
      "Jeżeli pola nie ma na obrazie — zwróć pusty string. Nie dodawaj komentarzy ani markdown.";

    const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: systemPrompt },
          {
            role: "user",
            content: [
              { type: "text", text: "Wyodrębnij imię, nazwisko i nr pacjenta z karty. Odpowiedz JSON-em." },
              { type: "image_url", image_url: { url: data.imageDataUrl } },
            ],
          },
        ],
        response_format: { type: "json_object" },
      }),
    });

    if (res.status === 429) {
      throw new Error("Limit zapytań do AI został wyczerpany — spróbuj ponownie za chwilę.");
    }
    if (res.status === 402) {
      throw new Error("Wymagane doładowanie środków AI w ustawieniach projektu.");
    }
    if (!res.ok) {
      const text = await res.text().catch(() => "");
      console.error("[ocr] gateway error", res.status, text);
      throw new Error("Usługa OCR jest chwilowo niedostępna. Spróbuj ponownie za chwilę.");
    }


    const payload = (await res.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const content = payload.choices?.[0]?.message?.content?.trim() ?? "";
    if (!content) {
      return { name: "", patientId: "" };
    }
    // Modele czasem opakowują JSON w ```json … ``` — wytnij blok kodu.
    const cleaned = content
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim();
    let parsed: unknown;
    try {
      parsed = JSON.parse(cleaned);
    } catch {
      return { name: "", patientId: "" };
    }
    const result = ResultSchema.safeParse(parsed);
    if (!result.success) {
      return { name: "", patientId: "" };
    }
    return result.data;
  });
