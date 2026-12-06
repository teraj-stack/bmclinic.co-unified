import { test, expect } from "@playwright/test";

/**
 * Wizualna regresja przycisku „Włącz aparat".
 *
 * Strona /debug/camera-button renderuje przycisk w 3 stanach
 * (idle / busy / disabled) bez wymagań autoryzacji ani kamery,
 * dzięki czemu testy są stabilne i deterministyczne.
 *
 * Snapshoty są generowane osobno dla projektów `mobile` i `desktop`
 * (patrz playwright.config.ts), żeby złapać regresje rozmiaru/paddingu
 * specyficzne dla danego breakpointa (h-11/w-11 vs sm:h-14/w-14).
 */
test.describe("Camera button — visual regression", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/debug/camera-button");
    // Czekamy, aż ikona oka się załaduje — inaczej snapshot łapie puste tło.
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
  });

  test("idle state", async ({ page }) => {
    const btn = page.getByTestId("cam-btn-idle");
    await expect(btn).toHaveScreenshot("camera-button-idle.png");
  });

  test("busy state", async ({ page }) => {
    const btn = page.getByTestId("cam-btn-busy");
    await expect(btn).toHaveScreenshot("camera-button-busy.png");
  });

  test("disabled state", async ({ page }) => {
    const btn = page.getByTestId("cam-btn-disabled");
    await expect(btn).toHaveScreenshot("camera-button-disabled.png");
  });

  test("full grid", async ({ page }) => {
    const grid = page.getByTestId("camera-button-grid");
    await expect(grid).toHaveScreenshot("camera-button-grid.png");
  });

  /**
   * Hover/focus → ikona skaluje się (×1.25), obraca w lewo (-12°) i dostaje
   * dwuwarstwowy drop-shadow. Easing: cubic-bezier(0.16, 1, 0.3, 1), 600 ms.
   *
   * Snapshot robimy z całego gridu (przycisk ma overflow-visible, transform
   * ikony wychodzi poza okrągłą ramkę — kadr buttona ucinałby cień i rotację).
   * Playwright ma `animations: "disabled"` (patrz playwright.config.ts),
   * więc transition skacze od razu do stanu końcowego, niezależnie od czasu trwania.
   */
  test("hover state — scale + rotate + shadow", async ({ page }) => {
    const grid = page.getByTestId("camera-button-grid");
    await page.getByTestId("cam-btn-idle").hover();
    // Playwright wyłącza transitions na czas toHaveScreenshot
    // (animations: "disabled" w playwright.config.ts) → transform skacze
    // od razu do stanu końcowego, więc nie potrzeba osobnego wait.
    await expect(grid).toHaveScreenshot("camera-button-hover.png");
  });

  test("focus-visible state — scale + rotate + shadow", async ({ page }) => {
    const grid = page.getByTestId("camera-button-grid");
    // Tab-focus z paska URL (Playwright nie ma `body` jako focusable startu).
    // Pressing Tab na page wywołuje keyboard event → spełnia heurystykę
    // :focus-visible w Chromium niezależnie od późniejszego programmatic focus.
    await page.keyboard.press("Tab");
    await page.getByTestId("cam-btn-idle").focus();
    await expect(page.getByTestId("cam-btn-idle")).toBeFocused();
    await expect(grid).toHaveScreenshot("camera-button-focus.png");
  });
});



