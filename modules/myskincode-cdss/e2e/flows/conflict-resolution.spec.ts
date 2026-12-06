import { test, expect } from "@playwright/test";
import { loginOrSkip } from "./_helpers";

/**
 * E2E dla detekcji konfliktów i 3 strategii rozwiązania.
 * Wymaga loginu — bez E2E_USER_EMAIL / E2E_USER_PASSWORD test się pomija.
 *
 * Scenariusz:
 *  1. Dwa konteksty (A, B) zalogowane jako ten sam użytkownik / wizyta.
 *  2. A modyfikuje krok lokalnie (różne y/sharpness/contrast).
 *  3. B w tym samym czasie pushuje inny stan dla tego samego krok.
 *  4. Realtime triggeruje queueConflict() w A.
 *  5. A widzi modal z 3 przyciskami: Nadpisz chmurą / Zachowaj nowsze / Scal bezpiecznie.
 *  6. Wybór "Scal bezpiecznie" zachowuje najlepsze metryki + najnowszy timestamp.
 */

test.describe("Konflikty równoczesnych edycji", () => {
  test("modal konfliktu pojawia się i oferuje 3 strategie", async ({ browser }) => {
    await loginOrSkip(await browser.newPage(), test);
    // TODO: pełna implementacja wymaga ustalonego E2E_VISIT_ID i bezpośredniego
    // wpisu do msc_step_statuses przez supabase client. Skeleton pozostawiony —
    // poniższe asercje pokazują oczekiwany kształt UI.

    const ctxA = await browser.newContext();
    const pageA = await ctxA.newPage();
    await loginOrSkip(pageA, test);
    await pageA.goto("/myskincode");

    const ctxB = await browser.newContext();
    const pageB = await ctxB.newPage();
    await loginOrSkip(pageB, test);
    await pageB.goto("/myskincode");

    // Symulacja konfliktu — placeholder, dopasować do faktycznego API komponentu.
    // await triggerConflict(pageA, pageB);

    const dialog = pageA.getByRole("dialog", { name: /konflikt/i });
    await expect(dialog).toBeVisible({ timeout: 10_000 });
    await expect(dialog.getByRole("button", { name: /nadpisz/i })).toBeVisible();
    await expect(dialog.getByRole("button", { name: /nowsze/i })).toBeVisible();
    await expect(dialog.getByRole("button", { name: /scal/i })).toBeVisible();

    await ctxA.close();
    await ctxB.close();
  });

  test.skip("strategia 'Scal bezpiecznie' wybiera najlepsze metryki", async () => {
    // TODO: pełne porównanie y/sharpness/contrast po wyborze "merge".
  });
});

test.beforeEach(async () => {
  test.skip(true, "Test konfliktów wymaga zestawu testowego wizyty — patrz README.");
});
