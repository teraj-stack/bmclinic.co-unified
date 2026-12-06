// Registry of internal architecture docs rendered behind /_authenticated/architektura.
// Source markdown lives in /docs at repo root and is imported via Vite ?raw.

import photoStandardization from "../../docs/photo-standardization-report.md?raw";
import mscMatrixV2 from "../../docs/msc-matrix-v2-design.md?raw";
import patientHistory from "../../docs/patient-history-phase-1.md?raw";
import skinAiSetup from "../../docs/skin-ai-setup-guide.md?raw";
import voiceCoaching from "../../docs/voice-coaching-integration.md?raw";
import mediapipe from "../../docs/mediapipe-integration.md?raw";
import cosmeticsDetection from "../../docs/cosmetics-detection-notes.md?raw";

export type ArchDoc = {
  slug: string;
  title: string;
  summary: string;
  tag: string;
  /** ISO date (YYYY-MM-DD) of last meaningful revision. */
  updatedAt: string;
  /** Free-form keywords used by the /architektura search + filter UI. */
  keywords: string[];
  content: string;
};

export const ARCH_DOCS: ArchDoc[] = [
  {
    slug: "standaryzacja-zdjec",
    title: "Standaryzacja zdjęć — raport stanu",
    summary:
      "Pipeline kalibracji karty MySkinCode Color Card, live-coaching, ocena jakości i 8 luk vs. standard medyczny.",
    tag: "Foto-pipeline",
    updatedAt: "2026-06-24",
    keywords: ["color card", "kalibracja", "white balance", "live coaching", "jakość zdjęcia", "QA"],
    content: photoStandardization,
  },
  {
    slug: "msc-matrix-v2",
    title: "MSC-MATRIX V2 — kodowanie + 3-modułowy model",
    summary:
      "9 fenotypów × 4 stopnie, notacja multi-fenotypowa, model pacjent / profesjonalista / admin.",
    tag: "Taksonomia",
    updatedAt: "2026-06-24",
    keywords: ["msc-matrix", "fenotyp", "kodowanie", "taksonomia", "RBAC", "pacjent", "admin"],
    content: mscMatrixV2,
  },
  {
    slug: "historia-pacjentki",
    title: "Historia analiz pacjentki — Faza 1",
    summary:
      "Warstwa danych + algorytm delty + tRPC do porównań analiz w czasie. UI Timeline w Fazie 2.",
    tag: "Patient history",
    updatedAt: "2026-06-24",
    keywords: ["historia", "delta", "timeline", "trpc", "porównanie", "Supabase"],
    content: patientHistory,
  },
  {
    slug: "skin-ai-setup",
    title: "Skin AI Diagnosis — pełny guide wdrożenia",
    summary:
      "Stos, multi-provider LLM routing (Forge/OpenAI/Gemini/Anthropic/Vertex/Bedrock), GDPR EU.",
    tag: "Infrastruktura AI",
    updatedAt: "2026-06-24",
    keywords: ["LLM", "multi-provider", "OpenAI", "Gemini", "Anthropic", "Vertex", "Bedrock", "GDPR", "Forge"],
    content: skinAiSetup,
  },
  {
    slug: "voice-coaching",
    title: "Voice coaching — Web Speech API",
    summary:
      "Polskie komunikaty głosowe podczas kadrowania, debouncing, off-by-default, brak uprawnień.",
    tag: "Camera UX",
    updatedAt: "2026-06-24",
    keywords: ["voice", "Web Speech API", "TTS", "PL", "kadrowanie", "debounce"],
    content: voiceCoaching,
  },
  {
    slug: "mediapipe-integration",
    title: "MediaPipe Face Landmarker — poza głowy",
    summary:
      "478 punktów + macierz pozy, progi kliniczne yaw/pitch/roll, fallback do skin-pixel heurystyki.",
    tag: "Computer Vision",
    updatedAt: "2026-06-24",
    keywords: ["MediaPipe", "Face Landmarker", "pose", "yaw", "pitch", "roll", "fallback"],
    content: mediapipe,
  },
  {
    slug: "cosmetics-detection",
    title: "Detekcja kosmetyków — notatki techniczne",
    summary:
      "Trójsygnałowa heurystyka CV (foundation / eye makeup / fresh cream), advisory, nie blokuje shuttera.",
    tag: "Computer Vision",
    updatedAt: "2026-06-24",
    keywords: ["kosmetyki", "foundation", "eye makeup", "cream", "heurystyka", "advisory"],
    content: cosmeticsDetection,
  },
];

export function getArchDoc(slug: string): ArchDoc | undefined {
  return ARCH_DOCS.find((d) => d.slug === slug);
}

export function getArchTags(): string[] {
  return Array.from(new Set(ARCH_DOCS.map((d) => d.tag))).sort((a, b) =>
    a.localeCompare(b, "pl"),
  );
}

export interface ArchDocFilters {
  query: string;
  tags: string[];
}

export function filterArchDocs(docs: ArchDoc[], filters: ArchDocFilters): ArchDoc[] {
  const q = filters.query.trim().toLowerCase();
  return docs.filter((d) => {
    if (filters.tags.length > 0 && !filters.tags.includes(d.tag)) return false;
    if (!q) return true;
    const haystack = [
      d.title,
      d.summary,
      d.tag,
      d.slug,
      d.keywords.join(" "),
    ]
      .join(" ")
      .toLowerCase();
    return q.split(/\s+/).every((tok) => haystack.includes(tok));
  });
}
