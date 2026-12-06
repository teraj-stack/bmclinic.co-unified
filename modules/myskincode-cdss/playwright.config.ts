import { defineConfig, devices } from "@playwright/test";

/**
 * Konfiguracja Playwright dla wizualnych testów regresyjnych.
 *
 * Uruchamia własny dev server (vite) i porównuje zrzuty ekranu komponentów
 * z baseline'em zapisanym w `e2e/visual/__screenshots__`.
 *
 * Lokalnie:  bun run test:visual
 * Update baseline:  bun run test:visual:update
 */
export default defineConfig({
  testDir: "./e2e/visual",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:8080",
    trace: "retain-on-failure",
  },
  // Próg tolerancji na drobne różnice antyaliasingu/font hintingu —
  // łapiemy realne regresje rozmiaru/paddingu, ignorujemy szum subpikselowy.
  expect: {
    toHaveScreenshot: {
      maxDiffPixelRatio: 0.02,
      animations: "disabled",
    },
  },
  projects: [
    {
      name: "mobile",
      use: {
        browserName: "chromium",
        viewport: { width: 390, height: 844 },
        deviceScaleFactor: 1,
        isMobile: false,
        hasTouch: true,
      },
    },
    {
      name: "desktop",
      use: {
        browserName: "chromium",
        viewport: { width: 1280, height: 800 },
        deviceScaleFactor: 1,
      },
    },
  ],
  webServer: process.env.PLAYWRIGHT_BASE_URL
    ? undefined
    : {
        command: "bun run dev",
        url: "http://localhost:8080/debug/camera-button",
        reuseExistingServer: true,
        timeout: 120_000,
      },
});
