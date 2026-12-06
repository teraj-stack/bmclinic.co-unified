import { test, expect } from "@playwright/test";
import { loginOrSkip } from "./_helpers";

/**
 * E2E dla synchronizacji z Supabase + realtime live-badge.
 * Wymaga loginu — bez E2E_USER_EMAIL / E2E_USER_PASSWORD test się pomija.
 */

test.describe("Synchronizacja Supabase + realtime", () => {
  test("login → pull statusów → live badge przechodzi na 'live'", async ({ page }) => {
    await loginOrSkip(page, test);
    await page.goto("/myskincode");
    await page.waitForLoadState("networkidle");

    // Panel sync powinien być widoczny dla zalogowanego użytkownika.
    const panel = page.getByRole("region", { name: /chmur|sync|synch/i }).first();
    await expect(panel).toBeVisible({ timeout: 10_000 });

    // Badge realtime przechodzi z connecting → live w ciągu ~5s.
    const badge = page.getByText(/live|realtime|po[lł][aą]czono/i).first();
    await expect(badge).toBeVisible({ timeout: 10_000 });
  });

  test.skip("po INSERT z drugiej karty status pojawia się bez przeładowania", async ({ browser }) => {
    // TODO: otworzyć drugi context z tym samym loginem, wykonać upsert,
    // zweryfikować że pierwsza karta dostała update przez kanał realtime.
    void browser;
  });
});
