/**
 * Skin-analysis pipeline — server-only orchestration (Faza 3 port).
 *
 * Mirrors the original tRPC `skinAnalysis.analyze` flow with TanStack
 * Start / Lovable Cloud equivalents:
 *   - Drizzle MySQL `createSecurityAuditEntry`/`listHiTechDevices` →
 *     Supabase helpers in `security-audit.server.ts` + in-memory catalog.
 *   - Local sharp-based photoQuality → byte-level heuristic (Workers can't
 *     run sharp); shape unchanged.
 *   - `storagePutPrivateImage` → Supabase Storage signed URL (1h).
 *   - LLM invocation goes through the existing `src/lib/llm/*` adapters.
 *
 * This file is server-only (top-level imports `supabaseAdmin` via the
 * helpers). Call it from a `.functions.ts` serverFn — never import
 * directly from a route or component.
 */

import { z } from "zod";
import { nanoid } from "nanoid";

import { invokeLLM, resolveTierRouting } from "./llm/llm";
import {
  computeSkinRoiMetrics,
  decodeImageBufferToRgba,
} from "./skinPixelMetrics";
import {
  assessPhotoQualityFromBuffer,
  buildBlockedPhotoQualityMessage,
  buildPhotoQualityLimitationNote,
  type PhotoQualityAssessment,
} from "./photoQuality";
import {
  advancedTreatmentDisclaimer,
  buildSkinAnalysisSystemPrompt,
  cautionNoteCatalog,
  characteristicSeverities,
  observedCharacteristicCatalog,
  observedCharacteristicKeys,
  observedZones,
  photoGuidelines,
  skincareRecommendationCatalog,
  skinAnalysisOutputSchema,
  supportedSkinTypes,
} from "./skinAnalysisConfig";
import { createSecurityAuditEntry } from "./security-audit.server";
import { listHiTechDevices } from "./hiTechDeviceList.server";
import { recordPhotoQualityAuditEntry } from "./photoQualityAudit.server";
import { selectRecommendedHiTechDevices } from "./hiTechDeviceRecommendations";
import { storagePutPrivateImage } from "./storage.server";
import { recordSkinAnalysisSession } from "./skinAnalysisHistory.server";

const allowedMimeTypes = ["image/jpeg", "image/png", "image/webp"] as const;
const maxUploadBytes = 8 * 1024 * 1024;

const dataUrlRegex = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=\r\n]+)$/;

const liveGuidanceAuditSnapshotSchema = z
  .object({
    liveGuidanceScore: z.number().int().min(0).max(100).optional(),
    distanceCm: z.number().int().min(0).max(300).optional(),
    poseYawDegrees: z.number().min(-180).max(180).optional(),
    posePitchDegrees: z.number().min(-180).max(180).optional(),
    poseRollDegrees: z.number().min(-180).max(180).optional(),
    cosmeticsConfidence: z.number().min(0).max(1).optional(),
    cosmeticsDetectedKinds: z.array(z.string().min(1).max(48)).max(16).optional(),
    colorTemperatureKelvin: z.number().int().min(1000).max(20000).optional(),
    colorCardDetected: z.boolean().optional(),
  })
  .optional();

const colorCardCalibrationInputSchema = z
  .object({
    status: z.enum(["applied", "available", "skipped"]).optional(),
    detected: z.boolean().optional(),
    applied: z.boolean().optional(),
    score: z.number().min(0).max(100).optional(),
    summary: z.string().trim().max(400).optional(),
    message: z.string().trim().max(400).optional(),
    correctionStrength: z.number().min(0).max(1).optional(),
    gains: z
      .object({
        red: z.number().min(0).max(4),
        green: z.number().min(0).max(4),
        blue: z.number().min(0).max(4),
      })
      .partial()
      .optional(),
  })
  .optional();

const consentLegalSnapshotSchema = z.object({
  policyVersion: z.string().trim().min(1).max(32),
  acceptedAt: z.number().int().nonnegative(),
  hideUntil: z.number().int().nonnegative().nullable(),
  rememberFor30Days: z.boolean(),
  consultationSupportConfirmed: z.boolean(),
  sensitiveDataProcessingConfirmed: z.boolean(),
  consentIntro: z.string().trim().min(1).max(2_000),
  consentChecklist: z.array(z.string().trim().min(1).max(600)).min(1).max(8),
  primaryConsentLabel: z.string().trim().min(1).max(1_000),
  sensitiveDataConsentLabel: z.string().trim().min(1).max(1_500),
});

const observedCharacteristicLabelMap = Object.fromEntries(
  observedCharacteristicCatalog.map((item) => [item.key, item.label]),
) as Record<(typeof observedCharacteristicKeys)[number], string>;

const imageExtensionMap: Record<(typeof allowedMimeTypes)[number], string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

export const analyzeSkinImageInputSchema = z.object({
  imageDataUrl: z
    .string()
    .min(32, "Obraz jest wymagany.")
    .max(12_000_000, "Przesłany obraz jest zbyt duży."),
  source: z.enum(["camera", "upload"]).default("upload"),
  colorCardCalibration: colorCardCalibrationInputSchema,
  liveGuidanceSnapshot: liveGuidanceAuditSnapshotSchema,
  consents: z.object({
    consultationSupportConfirmed: z.boolean().refine((value) => value, {
      message: "Potwierdzenie konsultacyjnego charakteru analizy jest wymagane.",
    }),
    sensitiveDataProcessingConfirmed: z.boolean().refine((value) => value, {
      message: "Wyraźna zgoda na przetwarzanie danych szczególnej kategorii jest wymagana.",
    }),
    policyVersion: z
      .string()
      .trim()
      .min(1, "Wersja zgody jest wymagana.")
      .max(32, "Wersja zgody jest nieprawidłowa."),
    legalSnapshot: consentLegalSnapshotSchema.refine(
      (value) =>
        value.consultationSupportConfirmed &&
        value.sensitiveDataProcessingConfirmed &&
        value.policyVersion.length > 0,
      { message: "Snapshot zgód musi zawierać kompletne potwierdzenia prawne." },
    ),
  }),
});

export type SkinAnalysisRequestMeta = {
  path: string;
  clientIdentifier?: string | null;
  userAgent?: string | null;
  forwardedFor?: string | null;
  userId?: string | null;
};

const analysisCharacteristicSchema = z.object({
  key: z.enum(observedCharacteristicKeys),
  label: z.string().min(1),
  severity: z.enum(characteristicSeverities),
  zone: z.enum(observedZones),
  evidence: z.string().min(1),
});

const routineRecommendationSchema = z.object({
  title: z.string().min(1),
  reason: z.string().min(1),
  howToApply: z.string().min(1),
});

const laserKnowledgeFactSchema = z.object({
  title: z.string().min(1),
  detail: z.string().min(1),
});

const laserKnowledgeBubbleSchema = z.object({
  eyebrow: z.string().min(1),
  title: z.string().min(1),
  detail: z.string().min(1),
});

const laserKnowledgeSchema = z.object({
  slug: z.string().min(1),
  shortLabel: z.string().min(1),
  wavelengths: z.array(z.string().min(1)).min(1).max(3),
  chromophores: z.array(z.string().min(1)).min(1).max(3),
  penetrationDepth: z.enum(["powierzchowna", "średnia", "głęboka", "warstwowa"]),
  biologicalTarget: z.string().min(1),
  dominantMechanism: z.string().min(1),
  retentionPrompt: z.string().min(1),
  professionalTakeaway: z.string().min(1),
  preQuizBubbles: z.array(laserKnowledgeBubbleSchema).min(1).max(4),
  facts: z.array(laserKnowledgeFactSchema).min(1).max(4),
  references: z.array(z.string().min(1)).min(1).max(6),
});

const advancedTreatmentSuggestionSchema = z.object({
  key: z.string().min(1),
  label: z.string().min(1),
  reason: z.string().min(1),
  positioning: z.string().min(1),
  caution: z.string().min(1),
  technologyFamily: z.string().min(1),
  deviceMode: z.string().nullable(),
  mechanismSummary: z.string().min(1),
  primaryBenefits: z.array(z.string().min(1)).min(1).max(6),
  supportiveSkinProfiles: z.array(z.string().min(1)).max(6),
  downtimeProfile: z.enum(["minimal", "short", "moderate"]),
  invasivenessLevel: z.enum(["low", "medium", "high"]),
  evidenceConfidence: z.enum(["emerging", "moderate", "strong"]),
  sourceDocuments: z.array(z.string().min(1)).min(1).max(6),
  isProfessionalOnly: z.boolean(),
  laserKnowledge: laserKnowledgeSchema.nullable().default(null),
});

const llmSkinAnalysisResultSchema = z.object({
  skinType: z.enum(supportedSkinTypes),
  confidence: z.number().min(0).max(1),
  summary: z.string().min(1),
  observedCharacteristics: z.array(analysisCharacteristicSchema).min(1).max(6),
  routineRecommendations: z.array(routineRecommendationSchema).length(3),
  cautionNotes: z.array(z.string().min(1)).max(3),
  analysisLimitations: z.array(z.string().min(1)).min(1).max(3),
  advancedTreatmentsContext: z.string().min(1),
});

const zonePixelMetricsSchema = z.object({
  erythemaIndex: z.number().min(0).max(100),
  labAStar: z.number(),
  textureIndex: z.number().min(0).max(100),
});

export const skinPixelMetricsSchema = z.object({
  erythemaIndex: z.number().min(0).max(100),
  labAStar: z.number(),
  rgNormalized: z.number().min(-1).max(1),
  textureIndex: z.number().min(0).max(100),
  laplacianVariance: z.number().min(0),
  luminanceMean: z.number().min(0).max(255),
  colorCalibrated: z.boolean(),
  roiSampleCount: z.number().int().nonnegative(),
  zones: z.object({
    forehead: zonePixelMetricsSchema,
    leftCheek: zonePixelMetricsSchema,
    rightCheek: zonePixelMetricsSchema,
    chin: zonePixelMetricsSchema,
    center: zonePixelMetricsSchema,
  }).optional(),
  peakZone: z.enum(["forehead", "leftCheek", "rightCheek", "chin", "center"]).optional(),
  peakErythemaIndex: z.number().min(0).max(100).optional(),
  peakTextureIndex: z.number().min(0).max(100).optional(),
});

export const skinAnalysisResultSchema = llmSkinAnalysisResultSchema.extend({
  advancedTreatments: z.array(advancedTreatmentSuggestionSchema).max(3),
  advancedTreatmentsDisclaimer: z.string().min(1),
  pixelMetrics: skinPixelMetricsSchema.nullable().optional(),
});

export type AnalyzeSkinImageInput = z.infer<typeof analyzeSkinImageInputSchema>;
type LLMSkinAnalysisResult = z.infer<typeof llmSkinAnalysisResultSchema>;
export type SkinAnalysisResult = z.infer<typeof skinAnalysisResultSchema>;
export type ConsentLegalSnapshot = z.infer<typeof consentLegalSnapshotSchema>;

type RecommendationKey = keyof typeof skincareRecommendationCatalog;
type CautionKey = keyof typeof cautionNoteCatalog;

function pushUnique<T>(collection: T[], value: T) {
  if (!collection.includes(value)) collection.push(value);
}

function hasObservedCharacteristic(
  observedKeys: Set<(typeof observedCharacteristicKeys)[number]>,
  keys: Array<(typeof observedCharacteristicKeys)[number]>,
) {
  return keys.some((key) => observedKeys.has(key));
}

export function parseImageDataUrl(imageDataUrl: string) {
  const match = imageDataUrl.match(dataUrlRegex);
  if (!match) {
    throw new Error("Obsługiwane są wyłącznie obrazy JPEG, PNG lub WebP przesłane jako data URL.");
  }
  const mimeType = match[1] as (typeof allowedMimeTypes)[number];
  const base64Payload = match[2].replace(/\s+/g, "");
  const buffer = Buffer.from(base64Payload, "base64");
  if (!buffer.length) throw new Error("Nie udało się odczytać danych obrazu.");
  if (buffer.byteLength > maxUploadBytes) {
    throw new Error("Rozmiar obrazu przekracza limit 8 MB.");
  }
  return { mimeType, buffer, extension: imageExtensionMap[mimeType] };
}

export function parseSkinAnalysisContent(content: unknown): LLMSkinAnalysisResult {
  if (typeof content !== "string") {
    throw new Error("Model nie zwrócił tekstowej odpowiedzi JSON.");
  }
  const parsed = JSON.parse(content) as unknown;
  const analysis = llmSkinAnalysisResultSchema.parse(parsed);
  return {
    ...analysis,
    observedCharacteristics: analysis.observedCharacteristics.map((c) => ({
      ...c,
      label: observedCharacteristicLabelMap[c.key] ?? c.label,
    })),
  };
}

export function buildRoutineRecommendations(analysis: LLMSkinAnalysisResult) {
  const observedKeys = new Set(analysis.observedCharacteristics.map((c) => c.key));
  const hasSebumSigns = hasObservedCharacteristic(observedKeys, [
    "visible_pores",
    "shine",
    "comedonal_congestion",
  ]);
  const hasBarrierSigns = hasObservedCharacteristic(observedKeys, [
    "dry_patches",
    "dehydration_signs",
    "barrier_impairment",
  ]);
  const hasVascularSigns = hasObservedCharacteristic(observedKeys, [
    "redness",
    "vascular_reactivity",
  ]);
  const isCombinationPattern =
    analysis.skinType === "combination" ||
    (hasSebumSigns && (hasBarrierSigns || hasVascularSigns));

  const selectedKeys: RecommendationKey[] = ["gentle_cleansing"];
  if (isCombinationPattern) pushUnique(selectedKeys, "zonal_balance_and_barrier");
  else if (hasSebumSigns || analysis.skinType === "oily") pushUnique(selectedKeys, "zonal_balance");
  else if (hasBarrierSigns || analysis.skinType === "dry") pushUnique(selectedKeys, "barrier_repair");

  if (hasVascularSigns) pushUnique(selectedKeys, "redness_and_spf");
  else pushUnique(selectedKeys, "mineral_spf");

  const fallbackOrder: RecommendationKey[] = [
    "barrier_repair",
    "zonal_balance",
    "redness_and_spf",
    "mineral_spf",
    "zonal_balance_and_barrier",
  ];
  for (const key of fallbackOrder) {
    if (selectedKeys.length >= 3) break;
    pushUnique(selectedKeys, key);
  }

  return selectedKeys.slice(0, 3).map((key) => skincareRecommendationCatalog[key]);
}

export function buildCautionNotes(analysis: LLMSkinAnalysisResult) {
  const observedKeys = new Set(analysis.observedCharacteristics.map((c) => c.key));
  const hasSebumSigns = hasObservedCharacteristic(observedKeys, [
    "visible_pores",
    "shine",
    "comedonal_congestion",
  ]);
  const hasBarrierSigns = hasObservedCharacteristic(observedKeys, [
    "dry_patches",
    "dehydration_signs",
    "barrier_impairment",
  ]);
  const hasVascularSigns = hasObservedCharacteristic(observedKeys, [
    "redness",
    "vascular_reactivity",
  ]);

  const selectedNotes: string[] = [];
  const selectedKeys: CautionKey[] = [];
  if (hasBarrierSigns) selectedKeys.push("barrier_protection");
  if (hasSebumSigns) selectedKeys.push("comedogenic_heaviness");
  if (hasVascularSigns) selectedKeys.push("redness_triggers");

  for (const key of selectedKeys) pushUnique(selectedNotes, cautionNoteCatalog[key]);
  for (const note of analysis.cautionNotes) {
    if (selectedNotes.length >= 3) break;
    pushUnique(selectedNotes, note);
  }
  return selectedNotes.slice(0, 3);
}

export async function buildAdvancedTreatments(analysis: LLMSkinAnalysisResult) {
  const catalog = await listHiTechDevices();
  return selectRecommendedHiTechDevices(catalog, {
    skinType: analysis.skinType,
    observedCharacteristics: analysis.observedCharacteristics.map((c) => ({ key: c.key })),
  });
}

export function applyServerPhotoQualityGuardrails(
  analysis: LLMSkinAnalysisResult,
  assessment: PhotoQualityAssessment,
): LLMSkinAnalysisResult {
  const qualityLimitation = buildPhotoQualityLimitationNote(assessment);
  const analysisLimitations = qualityLimitation
    ? [qualityLimitation, ...analysis.analysisLimitations].filter(
        (v, i, c) => c.indexOf(v) === i,
      )
    : analysis.analysisLimitations;

  return {
    ...analysis,
    confidence:
      assessment.status === "warning"
        ? Math.min(analysis.confidence, 0.74)
        : analysis.confidence,
    analysisLimitations: analysisLimitations.slice(0, 3),
  };
}

export async function analyzeSkinImage(
  rawInput: AnalyzeSkinImageInput,
  requestMeta?: SkinAnalysisRequestMeta,
): Promise<{
  analysis: SkinAnalysisResult;
  imageUrl: string;
  photoGuidelines: readonly string[];
  legalConsentSnapshot: ConsentLegalSnapshot;
  sessionId: string | null;
}> {
  const input = analyzeSkinImageInputSchema.parse(rawInput);
  const image = parseImageDataUrl(input.imageDataUrl);

  const requestId = nanoid(16);
  const startedAtMs = Date.now();
  const tierRouting = resolveTierRouting(undefined);
  const baseAuditPayload = {
    requestId,
    source: input.source,
    provider: tierRouting.provider,
    tier: tierRouting.effectiveTier,
    model: tierRouting.model || null,
    clientSnapshot: input.liveGuidanceSnapshot,
    clientIdentifier: requestMeta?.clientIdentifier ?? null,
    userAgent: requestMeta?.userAgent ?? null,
    forwardedFor: requestMeta?.forwardedFor ?? null,
    path: requestMeta?.path ?? "/api/skin-analysis/analyze",
  };

  await createSecurityAuditEntry({
    eventType: "medical_consent_captured",
    severity: "info",
    message:
      "Zarejestrowano zgodę na konsultacyjną analizę AI i przetwarzanie danych szczególnej kategorii.",
    ruleName: "medical_consent_capture",
    method: "POST",
    path: requestMeta?.path ?? "/api/skin-analysis/analyze",
    clientIdentifier: requestMeta?.clientIdentifier ?? null,
    userAgent: requestMeta?.userAgent ?? null,
    forwardedFor: requestMeta?.forwardedFor ?? null,
    metadata: {
      policyVersion: input.consents.policyVersion,
      consultationSupportConfirmed: input.consents.consultationSupportConfirmed,
      sensitiveDataProcessingConfirmed: input.consents.sensitiveDataProcessingConfirmed,
      source: input.source,
    },
  });

  const decodedForMetrics = await decodeImageBufferToRgba(image.buffer, 240);
  const photoQualityAssessment = await assessPhotoQualityFromBuffer(image.buffer, {
    decodedPixels: decodedForMetrics,
  });
  const pixelMetrics =
    decodedForMetrics && decodedForMetrics.width >= 8 && decodedForMetrics.height >= 8
      ? computeSkinRoiMetrics(decodedForMetrics.data, decodedForMetrics.width, decodedForMetrics.height, {
          colorCardGains: input.colorCardCalibration?.gains,
          colorCalibrated: Boolean(input.colorCardCalibration?.applied),
        })
      : null;
  const photoQualityIssuesRow =
    photoQualityAssessment.issues?.map((i) => ({ key: i.key, level: i.level })) ?? null;

  const inputMeta = {
    requestId,
    policyVersion: input.consents.policyVersion,
    consultationSupportConfirmed: input.consents.consultationSupportConfirmed,
    sensitiveDataProcessingConfirmed: input.consents.sensitiveDataProcessingConfirmed,
    colorCardCalibration: input.colorCardCalibration ?? null,
    liveGuidanceSnapshot: input.liveGuidanceSnapshot ?? null,
    legalSnapshot: input.consents.legalSnapshot,
  };

  const persistSession = async (
    extra: {
      status: "completed" | "failed" | "rejected_photo_quality";
      analysis: unknown;
      imagePath: string | null;
      errorMessage: string | null;
      model: string | null;
      totalLatencyMs: number;
    },
  ): Promise<string | null> => {
    if (!requestMeta?.userId) return null;
    const row = await recordSkinAnalysisSession({
      user_id: requestMeta.userId,
      status: extra.status,
      source: input.source,
      image_path: extra.imagePath,
      image_mime: image.mimeType,
      image_size_bytes: image.buffer.byteLength,
      input_meta: inputMeta,
      analysis: (extra.analysis as never) ?? null,
      error_message: extra.errorMessage,
      llm_provider: tierRouting.provider,
      llm_model: extra.model,
      llm_tier: tierRouting.effectiveTier,
      photo_quality_score: photoQualityAssessment.score ?? null,
      photo_quality_status: photoQualityAssessment.status ?? null,
      photo_quality_issues: (photoQualityIssuesRow as never) ?? null,
      total_latency_ms: extra.totalLatencyMs,
    });
    return row?.id ?? null;
  };

  if (photoQualityAssessment.status === "blocked") {
    const errorMessage = buildBlockedPhotoQualityMessage(photoQualityAssessment);
    await recordPhotoQualityAuditEntry({
      ...baseAuditPayload,
      decision: "rejected_photo_quality",
      photoQualityScore: photoQualityAssessment.score,
      photoQualityStatus: photoQualityAssessment.status,
      photoQualityIssues: photoQualityIssuesRow,
      totalLatencyMs: Date.now() - startedAtMs,
      errorMessage,
    });
    await persistSession({
      status: "rejected_photo_quality",
      analysis: null,
      imagePath: null,
      errorMessage,
      model: tierRouting.model || null,
      totalLatencyMs: Date.now() - startedAtMs,
    });
    throw new Error(errorMessage);
  }

  const preLlmLatencyMs = Date.now() - startedAtMs;

  const storedImage = await storagePutPrivateImage({
    scope: "skin-analysis",
    buffer: image.buffer,
    mimeType: image.mimeType,
    suffix: input.source,
  });

  const llmStartedAtMs = Date.now();
  let response: Awaited<ReturnType<typeof invokeLLM>>;
  try {
    response = await invokeLLM({
      messages: [
        {
          role: "system",
          content: buildSkinAnalysisSystemPrompt(input.colorCardCalibration),
        },
        {
          role: "user",
          content: [
            {
              type: "text",
              text:
                "Przeanalizuj zdjęcie twarzy pod kątem typu cery, widocznych cech, osłabienia bariery, reaktywności naczyniowej i bezpiecznych rekomendacji pielęgnacyjnych. Traktuj wynik jako konsultacyjne wsparcie CDSS, a nie raport medyczny. Odpowiadaj wyłącznie zgodnie ze schematem JSON.",
            },
            {
              type: "text",
              text:
                "Szczególnie zwróć uwagę na zależność między strefą T i policzkami. Jeśli widzisz współistnienie błyszczenia lub porów w strefie T oraz przesuszenia lub rumienia na policzkach, rozważ cerę mieszaną z nadwrażliwością. Nie stawiaj diagnozy choroby i nie formatuj odpowiedzi jak standaryzowanego raportu medycznego.",
            },
            {
              type: "text",
              text: `Źródło obrazu: ${input.source}. Jeśli jakość zdjęcia jest słaba, zaznacz to w analysisLimitations i obniż confidence. Jeśli wspominasz o opcjach hi-tech, zachowaj etapowy i konsultacyjny język kwalifikacji specjalistycznej.`,
            },
            {
              type: "image_url",
              image_url: { url: storedImage.url, detail: "high" },
            },
          ],
        },
      ],
      outputSchema: skinAnalysisOutputSchema,
    });
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : String(err);
    await recordPhotoQualityAuditEntry({
      ...baseAuditPayload,
      decision: "rejected_llm_error",
      photoQualityScore: photoQualityAssessment.score,
      photoQualityStatus: photoQualityAssessment.status,
      photoQualityIssues: photoQualityIssuesRow,
      preLlmLatencyMs,
      llmLatencyMs: Date.now() - llmStartedAtMs,
      totalLatencyMs: Date.now() - startedAtMs,
      errorMessage,
    });
    await persistSession({
      status: "failed",
      analysis: null,
      imagePath: storedImage.path,
      errorMessage,
      model: tierRouting.model || null,
      totalLatencyMs: Date.now() - startedAtMs,
    });
    throw err;
  }

  const llmLatencyMs = Date.now() - llmStartedAtMs;

  const content = response.choices[0]?.message.content;
  const llmAnalysis = parseSkinAnalysisContent(content);
  const analysisWithQualityGuardrails = applyServerPhotoQualityGuardrails(
    llmAnalysis,
    photoQualityAssessment,
  );
  const advancedTreatments = await buildAdvancedTreatments(analysisWithQualityGuardrails);

  const analysis = skinAnalysisResultSchema.parse({
    ...analysisWithQualityGuardrails,
    routineRecommendations: buildRoutineRecommendations(analysisWithQualityGuardrails),
    cautionNotes: buildCautionNotes(analysisWithQualityGuardrails),
    advancedTreatments,
    advancedTreatmentsDisclaimer: advancedTreatmentDisclaimer,
    pixelMetrics,
  });

  await recordPhotoQualityAuditEntry({
    ...baseAuditPayload,
    decision: "accepted",
    model: response.model || baseAuditPayload.model,
    photoQualityScore: photoQualityAssessment.score,
    photoQualityStatus: photoQualityAssessment.status,
    photoQualityIssues: photoQualityIssuesRow,
    preLlmLatencyMs,
    llmLatencyMs,
    totalLatencyMs: Date.now() - startedAtMs,
  });

  const sessionId = await persistSession({
    status: "completed",
    analysis,
    imagePath: storedImage.path,
    errorMessage: null,
    model: response.model || tierRouting.model || null,
    totalLatencyMs: Date.now() - startedAtMs,
  });

  return {
    analysis,
    imageUrl: storedImage.url,
    photoGuidelines,
    legalConsentSnapshot: input.consents.legalSnapshot,
    sessionId,
  };
}

