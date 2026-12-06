import { test, expect } from "@playwright/test";

/**
 * Wizualna regresja kontrastu przycisku „Włącz aparat" na presetach tła
 * zsynchronizowanych z /debug/icons.
 *
 * Dla każdego presetu robimy snapshot kontenera-siatki (przycisk w 3 stanach)
 * — uchroni nas to przed niezamierzonymi zmianami koloru ramki/ringa/ikony,
 * które mogą zmniejszyć kontrast na konkretnym tle (np. brand red, czarne tło).
 *
 * Snapshoty są generowane osobno dla projektów `mobile` i `desktop`
 * (patrz playwright.config.ts).
 */

const PRESETS = ["app", "card", "white", "black", "brand", "ios", "checker"] as const;

test.describe("Camera button — contrast regression on bg presets", () => {
  for (const bg of PRESETS) {
    test(`bg=${bg}`, async ({ page }) => {
      await page.goto(`/debug/camera-button?bg=${bg}`);
      // Sanity check: strona zaakceptowała preset.
      await expect(page.getByTestId("active-bg")).toBeVisible();

      // Czekamy aż ikona oka faktycznie się załaduje — inaczej snapshot
      // łapie pusty kontener i fałszywie przechodzi.
      await page.locator('[data-testid="cam-btn-idle"] img').first().waitFor();
      await page.evaluate(async () => {
        const imgs = Array.from(document.querySelectorAll("img"));
        await Promise.all(
          imgs.map((img) =>
            img.complete
              ? Promise.resolve()
              : new Promise((r) => {
                  img.addEventListener("load", r, { once: true });
                  img.addEventListener("error", r, { once: true });
                }),
          ),
        );
      });

      const grid = page.getByTestId("camera-button-grid");
      await expect(grid).toHaveScreenshot(`camera-button-bg-${bg}.png`);
    });
  }
});
