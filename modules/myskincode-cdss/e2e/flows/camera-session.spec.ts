import { test, expect } from "@playwright/test";
import { mockCamera } from "./_helpers";

/**
 * E2E dla sesji kamery MSC:
 *  - poziomica / overlay 25–45 cm widoczny,
 *  - histogram się renderuje,
 *  - skróty klawiaturowe (np. spacja = shoot, strzałki = nawigacja kroków).
 *
 * Kamera jest mockowana przez canvas.captureStream — patrz _helpers.ts.
 */

test.describe("Sesja kamery MSC", () => {
  test.beforeEach(async ({ page }) => {
    await mockCamera(page);
  });

  test("strona MSC ładuje się z mockowaną kamerą i nie ma błędów krytycznych", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto("/myskincode");
    await page.waitForLoadState("networkidle");
    // Główny przycisk uruchomienia sesji powinien być dostępny.
    const start = page.getByRole("button", { name: /rozpocznij|start|obiekty/i }).first();
    await expect(start).toBeVisible({ timeout: 10_000 });
    expect(errors.filter((e) => !/ResizeObserver/i.test(e)), errors.join("\n")).toHaveLength(0);
  });

  test.skip("overlay dystansu 25–45 cm jest renderowany po starcie sesji", async ({ page }) => {
    // TODO: dopasować selektor (np. data-testid="distance-overlay")
    await page.goto("/myskincode");
    await page.getByRole("button", { name: /rozpocznij|start/i }).first().click();
    await expect(page.getByText(/25.*45|dystans/i)).toBeVisible();
  });

  test.skip("histogram renderuje canvas po pierwszej klatce", async ({ page }) => {
    await page.goto("/myskincode");
    await page.getByRole("button", { name: /rozpocznij|start/i }).first().click();
    const canvas = page.locator('canvas[aria-label*="histogram" i], canvas[data-testid="histogram"]').first();
    await expect(canvas).toBeVisible({ timeout: 5_000 });
  });

  test.skip("skróty klawiaturowe: spacja robi zdjęcie, strzałki zmieniają krok", async ({ page }) => {
    await page.goto("/myskincode");
    await page.getByRole("button", { name: /rozpocznij|start/i }).first().click();
    await page.keyboard.press("Space");
    // TODO: assert że pojawiła się nowa miniaturka / status updated
    await page.keyboard.press("ArrowRight");
    // TODO: assert że aktywny krok się zmienił
  });
});
