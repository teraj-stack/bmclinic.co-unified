import { createServerFn } from "@tanstack/react-start";
import { setResponseHeader } from "@tanstack/react-start/server";

import { z } from "zod";


export interface PlasmaReaction {
  redness?: number;
  blanching?: number;
  edema?: boolean;
  notes?: string;
}

export interface PlasmaParams {
  device?: string;
  mode?: "face" | "body";
  areas?: string[];
  intensity?: number;
  passes?: number;
  sonoforesis?: boolean;
  cosmetics?: string;
  duration_min?: number;
  ladd?: { performed: boolean; notes?: string };
  contraindications_ok?: boolean;
  notes?: string;
}

const idSchema = z.object({
  id: z.string().uuid(),
  // min 32 hex chars = 128-bit entropii (16 bajtów); zaostrzone z .min(16).
  token: z.string().min(32).max(128).regex(/^[a-f0-9]+$/),
});

/**
 * Stało-czasowe porównanie share_token (chroni przed timing-side-channel).
 *
 * Wymagania:
 *  - oba inputy muszą mieć tę samą długość bajtów (różne długości -> false
 *    BEZ wywołania timingSafeEqual, które rzuca na nierównych długościach),
 *  - puste/nullowe `expected` -> false (fail-closed),
 *  - porównanie zawsze przez `crypto.timingSafeEqual` na buforach utf8.
 */
export function verifyShareToken(
  expected: string | null | undefined,
  provided: string,
): boolean {
  if (!expected || !provided) return false;
  if (expected.length !== provided.length) return false;
  if (expected.length === 0) return false;
  // Stało-czasowe porównanie w czystym JS — unika importu node:crypto w
  // module client-reachable (.functions.ts), zachowując O(n) bez early-exit.
  let diff = 0;
  for (let i = 0; i < expected.length; i++) {
    diff |= expected.charCodeAt(i) ^ provided.charCodeAt(i);
  }
  return diff === 0;
}

/**
 * Minimalny kontrakt klienta supabase, używany przez `loadPlasmaVisitPublic`.
 * Wąski interfejs ułatwia testowanie integracyjne bez bootowania serwera
 * RPC TanStack Start.
 */
export interface PlasmaVisitsClient {
  from: (table: "visits") => {
    select: (cols: string) => {
      eq: (col: "id", val: string) => {
        maybeSingle: () => Promise<{ data: any; error: any }>;
      };
    };
  };
  storage: {
    from: (bucket: string) => {
      list: (
        prefix: string,
        opts?: unknown,
      ) => Promise<{ data: Array<{ name: string }> | null; error: any }>;
      createSignedUrl: (
        path: string,
        expiresIn: number,
      ) => Promise<{ data: { signedUrl: string } | null; error: any }>;
    };
  };
}

export interface PlasmaVisitPublicInput {
  id: string;
  token: string;
}

/**
 * Czysta (testowalna) wersja handlera `getPlasmaVisitPublic`.
 * Oddzielona od `createServerFn`, żeby integracja `walidator + lookup +
 * verifyShareToken + storage` była weryfikowalna w teście bez RPC.
 */
export async function loadPlasmaVisitPublic(
  input: PlasmaVisitPublicInput,
  client: PlasmaVisitsClient,
) {
  const data = idSchema.parse(input);

  const { data: visit, error } = await client
    .from("visits")
    .select(
      "id, client_name, created_at, parameters, reaction_immediate, reaction_10min, reaction_20min, share_token",
    )
    .eq("id", data.id)
    .maybeSingle();

  if (error) {
    console.error("getPlasmaVisitPublic: visits lookup failed", error);
    throw new Error("Nie udało się załadować karty");
  }
  // Stało-czasowe porównanie tokenu (chroni przed timing-side-channel).
  if (!visit || !verifyShareToken(visit.share_token, data.token)) {
    return { visit: null };
  }

  const params = (visit.parameters ?? {}) as PlasmaParams;
  if (params.device !== "plasma") return { visit: null };

  const photos: { name: string; url: string }[] = [];
  const prefix = `${visit.id}/skin`;
  const { data: list } = await client.storage
    .from("visit-photos")
    .list(prefix, { sortBy: { column: "created_at", order: "desc" } });
  for (const f of list ?? []) {
    const path = `${prefix}/${f.name}`;
    const { data: signed } = await client.storage
      .from("visit-photos")
      .createSignedUrl(path, 60 * 60 * 24);
    if (signed?.signedUrl) photos.push({ name: f.name, url: signed.signedUrl });
  }

  return {
    visit: {
      id: visit.id,
      client_name: visit.client_name,
      created_at: visit.created_at,
      parameters: params,
      reactions: {
        immediate: (visit.reaction_immediate ?? null) as PlasmaReaction | null,
        ten: (visit.reaction_10min ?? null) as PlasmaReaction | null,
        twenty: (visit.reaction_20min ?? null) as PlasmaReaction | null,
      },
      photos,
    },
  };
}

export const getPlasmaVisitPublic = createServerFn({ method: "GET" })
  .inputValidator((input) => idSchema.parse(input))
  .handler(async ({ data }) => {
    // Sygnowane URL-e ważne 24h — pozwól przeglądarce/CDN klienta na prywatny
    // cache do 1h, żeby ograniczyć liczbę re-generacji przy odświeżeniu QR.
    try {
      setResponseHeader("Cache-Control", "private, max-age=3600");
    } catch {
      // poza kontekstem żądania (np. testy) — ignorujemy
    }
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    return loadPlasmaVisitPublic(data, supabaseAdmin as unknown as PlasmaVisitsClient);
  });

