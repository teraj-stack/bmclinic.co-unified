import { defineConfig, devices } from "@playwright/test";

/**
 * Playwright konfiguracja dla testów E2E flow MSC (osobno od testów wizualnych).
 *
 * Uruchamianie:    bun run test:e2e
 * Pojedynczy flow: bun run test:e2e -- e2e/flows/import-json.spec.ts
 *
 * Testy wymagające zalogowania (sync/conflict) używają test.skip() gdy
 * brak zmiennych E2E_USER_EMAIL / E2E_USER_PASSWORD.
 */
export default defineConfig({
  testDir: "./e2e/flows",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:8080",
    trace: "retain-on-failure",
    video: "retain-on-failure",
  },
  projects: [
    {
      name: "desktop",
      use: {
        browserName: "chromium",
        viewport: { width: 1280, height: 900 },
        permissions: ["camera"],
      },
    },
  ],
  webServer: process.env.PLAYWRIGHT_BASE_URL
    ? undefined
    : {
        command: "bun run dev",
        url: "http://localhost:8080/",
        reuseExistingServer: true,
        timeout: 120_000,
      },
});
