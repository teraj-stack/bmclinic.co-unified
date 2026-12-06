/**
 * Test integracyjny `loadPlasmaVisitPublic` (handler `getPlasmaVisitPublic`).
 *
 * Cel: udowodnić że endpoint:
 *  1. zwraca dokładnie ten sam kształt odpowiedzi (`{ visit: null }`) dla
 *     niepasującego tokenu — niezależnie od tego czy podany token ma TĘ
 *     SAMĄ długość co `share_token` w bazie, czy RÓŻNĄ. Brak `throw`,
 *     brak różnicy w shape → nic nie wycieka o długości tajnego tokenu.
 *  2. nie rzuca `RangeError` (timingSafeEqual rzuca na nierównych
 *     długościach — guard w `verifyShareToken` ma to odsiać).
 *  3. dla poprawnego tokenu zwraca pełne dane wizyty.
 *  4. odrzuca wejście niepasujące do schematu (`< 32` znaków, nie-hex)
 *     przez Zod — to też skutecznie ukrywa różnice długości po stronie żądania.
 *
 * Testujemy `loadPlasmaVisitPublic` zamiast samego `getPlasmaVisitPublic`,
 * bo wrapper `createServerFn` wymaga środowiska RPC TanStack Start, którego
 * w vitest-node nie ma; logika handlera (walidator + lookup + verifyShareToken
 * + storage) jest 1:1 ta sama.
 */

import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  loadPlasmaVisitPublic,
  type PlasmaVisitsClient,
} from "@/lib/plasma.functions";

const VISIT_ID = "11111111-1111-4111-8111-111111111111";
const REAL_TOKEN = "a".repeat(32); // 32 hex — pasuje do schema
const WRONG_SAME_LEN = "b".repeat(32); // ta sama długość, inna wartość
const WRONG_LONGER = "c".repeat(64); // inna długość — krytyczne dla timingSafeEqual

type VisitRow = {
  id: string;
  client_name: string;
  created_at: string;
  parameters: Record<string, unknown>;
  reaction_immediate: unknown;
  reaction_10min: unknown;
  reaction_20min: unknown;
  share_token: string;
};

function visitRow(overrides: Partial<VisitRow> = {}): VisitRow {
  return {
    id: VISIT_ID,
    client_name: "Anna K.",
    created_at: "2026-06-16T10:00:00Z",
    parameters: { device: "plasma", mode: "face" },
    reaction_immediate: null,
    reaction_10min: null,
    reaction_20min: null,
    share_token: REAL_TOKEN,
    ...overrides,
  };
}

const maybeSingle = vi.fn();
const storageList = vi.fn<
  (prefix: string, opts?: unknown) => Promise<{ data: Array<{ name: string }> | null; error: unknown }>
>(async () => ({ data: [], error: null }));
const storageCreateSignedUrl = vi.fn<
  (path: string, expiresIn: number) => Promise<{ data: { signedUrl: string } | null; error: unknown }>
>(async () => ({ data: null, error: null }));

function makeClient(): PlasmaVisitsClient {
  return {
    from: () => ({
      select: () => ({
        eq: () => ({ maybeSingle }),
      }),
    }),
    storage: {
      from: () => ({
        list: storageList,
        createSignedUrl: storageCreateSignedUrl,
      }),
    },
  };
}

beforeEach(() => {
  maybeSingle.mockReset();
  storageList.mockClear();
  storageCreateSignedUrl.mockClear();
});

describe("loadPlasmaVisitPublic — odrzuca niepasujący token", () => {
  it("zły token tej samej długości -> { visit: null }, bez throw, bez listowania zdjęć", async () => {
    maybeSingle.mockResolvedValue({ data: visitRow(), error: null });

    const result = await loadPlasmaVisitPublic(
      { id: VISIT_ID, token: WRONG_SAME_LEN },
      makeClient(),
    );

    expect(result).toEqual({ visit: null });
    expect(storageList).not.toHaveBeenCalled();
    expect(storageCreateSignedUrl).not.toHaveBeenCalled();
  });

  it("zły token o RÓŻNEJ długości -> { visit: null } bez RangeError", async () => {
    maybeSingle.mockResolvedValue({ data: visitRow(), error: null });

    let result: unknown;
    await expect(
      (async () => {
        result = await loadPlasmaVisitPublic(
          { id: VISIT_ID, token: WRONG_LONGER },
          makeClient(),
        );
      })(),
    ).resolves.not.toThrow();

    expect(result).toEqual({ visit: null });
    expect(storageList).not.toHaveBeenCalled();
  });

  it("odpowiedzi dla wrong-same-length i wrong-different-length są BIT-IDENTYCZNE", async () => {
    maybeSingle.mockResolvedValue({ data: visitRow(), error: null });
    const a = await loadPlasmaVisitPublic(
      { id: VISIT_ID, token: WRONG_SAME_LEN },
      makeClient(),
    );

    maybeSingle.mockResolvedValue({ data: visitRow(), error: null });
    const b = await loadPlasmaVisitPublic(
      { id: VISIT_ID, token: WRONG_LONGER },
      makeClient(),
    );

    // Klient nie może odróżnić "zły token tej samej długości" od "zły token
    // innej długości" — to fundament ochrony przed wyciekiem długości sekretu.
    expect(JSON.stringify(a)).toBe(JSON.stringify(b));
  });

  it("brak wizyty w bazie -> również `{ visit: null }` (nie ujawnia czy ID istnieje)", async () => {
    maybeSingle.mockResolvedValue({ data: null, error: null });

    const result = await loadPlasmaVisitPublic(
      { id: VISIT_ID, token: REAL_TOKEN },
      makeClient(),
    );

    expect(result).toEqual({ visit: null });
  });

  it("wizyta z innym device niż 'plasma' -> `{ visit: null }` mimo poprawnego tokenu", async () => {
    maybeSingle.mockResolvedValue({
      data: visitRow({ parameters: { device: "pico" } }),
      error: null,
    });

    const result = await loadPlasmaVisitPublic(
      { id: VISIT_ID, token: REAL_TOKEN },
      makeClient(),
    );

    expect(result).toEqual({ visit: null });
  });
});

describe("loadPlasmaVisitPublic — poprawny token", () => {
  it("zwraca dane wizyty, gdy token pasuje 1:1", async () => {
    maybeSingle.mockResolvedValue({ data: visitRow(), error: null });

    const result = await loadPlasmaVisitPublic(
      { id: VISIT_ID, token: REAL_TOKEN },
      makeClient(),
    );

    expect(result.visit).not.toBeNull();
    expect(result.visit?.id).toBe(VISIT_ID);
    expect(result.visit?.client_name).toBe("Anna K.");
    expect(result.visit?.parameters.device).toBe("plasma");
    // Storage listing ZACHODZI tylko po pomyślnej weryfikacji tokenu.
    expect(storageList).toHaveBeenCalledTimes(1);
  });
});

describe("loadPlasmaVisitPublic — walidacja wejścia (Zod) odrzuca słabe tokeny", () => {
  it("token < 32 znaków -> odrzucony przez schema (throw, brak zapytania do bazy)", async () => {
    await expect(
      loadPlasmaVisitPublic(
        { id: VISIT_ID, token: "a".repeat(16) },
        makeClient(),
      ),
    ).rejects.toBeTruthy();
    expect(maybeSingle).not.toHaveBeenCalled();
  });

  it("token z nie-hex znakami -> odrzucony przez schema", async () => {
    await expect(
      loadPlasmaVisitPublic(
        { id: VISIT_ID, token: "Z".repeat(32) },
        makeClient(),
      ),
    ).rejects.toBeTruthy();
    expect(maybeSingle).not.toHaveBeenCalled();
  });

  it("nieprawidłowy UUID -> odrzucony przez schema", async () => {
    await expect(
      loadPlasmaVisitPublic(
        { id: "not-a-uuid", token: REAL_TOKEN },
        makeClient(),
      ),
    ).rejects.toBeTruthy();
    expect(maybeSingle).not.toHaveBeenCalled();
  });

  it("pusty token -> odrzucony przez schema", async () => {
    await expect(
      loadPlasmaVisitPublic({ id: VISIT_ID, token: "" }, makeClient()),
    ).rejects.toBeTruthy();
    expect(maybeSingle).not.toHaveBeenCalled();
  });

  it("puste id -> odrzucone przez schema", async () => {
    await expect(
      loadPlasmaVisitPublic({ id: "", token: REAL_TOKEN }, makeClient()),
    ).rejects.toBeTruthy();
    expect(maybeSingle).not.toHaveBeenCalled();
  });

  it("token > 128 znaków -> odrzucony przez schema", async () => {
    await expect(
      loadPlasmaVisitPublic(
        { id: VISIT_ID, token: "a".repeat(129) },
        makeClient(),
      ),
    ).rejects.toBeTruthy();
    expect(maybeSingle).not.toHaveBeenCalled();
  });

  it("token z wielkimi literami hex (A-F) -> odrzucony (schema wymaga lowercase)", async () => {
    await expect(
      loadPlasmaVisitPublic(
        { id: VISIT_ID, token: "A".repeat(32) },
        makeClient(),
      ),
    ).rejects.toBeTruthy();
    expect(maybeSingle).not.toHaveBeenCalled();
  });

  it("brak pola token -> odrzucone przez schema", async () => {
    await expect(
      loadPlasmaVisitPublic(
        { id: VISIT_ID } as unknown as { id: string; token: string },
        makeClient(),
      ),
    ).rejects.toBeTruthy();
    expect(maybeSingle).not.toHaveBeenCalled();
  });

  it("brak pola id -> odrzucone przez schema", async () => {
    await expect(
      loadPlasmaVisitPublic(
        { token: REAL_TOKEN } as unknown as { id: string; token: string },
        makeClient(),
      ),
    ).rejects.toBeTruthy();
    expect(maybeSingle).not.toHaveBeenCalled();
  });

  it("null jako input -> odrzucony przez schema", async () => {
    await expect(
      loadPlasmaVisitPublic(
        null as unknown as { id: string; token: string },
        makeClient(),
      ),
    ).rejects.toBeTruthy();
    expect(maybeSingle).not.toHaveBeenCalled();
  });

  it("token z białymi znakami -> odrzucony przez schema", async () => {
    await expect(
      loadPlasmaVisitPublic(
        { id: VISIT_ID, token: "a".repeat(31) + " " },
        makeClient(),
      ),
    ).rejects.toBeTruthy();
    expect(maybeSingle).not.toHaveBeenCalled();
  });
});

describe("loadPlasmaVisitPublic — przypadki krawędziowe danych z bazy", () => {
  it("visit.share_token = null -> { visit: null } (fail-closed, bez throw)", async () => {
    maybeSingle.mockResolvedValue({
      data: visitRow({ share_token: null as unknown as string }),
      error: null,
    });
    const result = await loadPlasmaVisitPublic(
      { id: VISIT_ID, token: REAL_TOKEN },
      makeClient(),
    );
    expect(result).toEqual({ visit: null });
    expect(storageList).not.toHaveBeenCalled();
  });

  it("visit.share_token = '' -> { visit: null }", async () => {
    maybeSingle.mockResolvedValue({
      data: visitRow({ share_token: "" }),
      error: null,
    });
    const result = await loadPlasmaVisitPublic(
      { id: VISIT_ID, token: REAL_TOKEN },
      makeClient(),
    );
    expect(result).toEqual({ visit: null });
  });

  it("visit.parameters = null -> { visit: null } (brak device != 'plasma')", async () => {
    maybeSingle.mockResolvedValue({
      data: visitRow({ parameters: null as unknown as Record<string, unknown> }),
      error: null,
    });
    const result = await loadPlasmaVisitPublic(
      { id: VISIT_ID, token: REAL_TOKEN },
      makeClient(),
    );
    expect(result).toEqual({ visit: null });
  });

  it("błąd bazy -> rzuca przyjazny komunikat, nie wycieka szczegółów", async () => {
    maybeSingle.mockResolvedValue({
      data: null,
      error: { message: "internal db detail XYZ", code: "42P01" },
    });
    await expect(
      loadPlasmaVisitPublic(
        { id: VISIT_ID, token: REAL_TOKEN },
        makeClient(),
      ),
    ).rejects.toThrow(/Nie udało się załadować karty/);
  });

  it("storage.list zwraca null -> wizyta bez zdjęć, bez throw", async () => {
    maybeSingle.mockResolvedValue({ data: visitRow(), error: null });
    storageList.mockResolvedValueOnce({ data: null, error: null });
    const result = await loadPlasmaVisitPublic(
      { id: VISIT_ID, token: REAL_TOKEN },
      makeClient(),
    );
    expect(result.visit?.photos).toEqual([]);
  });

  it("createSignedUrl zwraca null -> zdjęcie pominięte, pozostałe pozostają", async () => {
    maybeSingle.mockResolvedValue({ data: visitRow(), error: null });
    storageList.mockResolvedValueOnce({
      data: [{ name: "a.jpg" }, { name: "b.jpg" }],
      error: null,
    });
    storageCreateSignedUrl
      .mockResolvedValueOnce({ data: null, error: null })
      .mockResolvedValueOnce({
        data: { signedUrl: "https://signed/b" },
        error: null,
      });
    const result = await loadPlasmaVisitPublic(
      { id: VISIT_ID, token: REAL_TOKEN },
      makeClient(),
    );
    expect(result.visit?.photos).toEqual([
      { name: "b.jpg", url: "https://signed/b" },
    ]);
  });
});
