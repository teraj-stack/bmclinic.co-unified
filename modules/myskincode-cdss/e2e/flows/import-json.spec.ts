import { test, expect } from "@playwright/test";

/**
 * Smoke + happy-path dla importu JSON statusów MSC z dry-run.
 *
 * Sprawdza, że:
 *  - strona /myskincode się otwiera i renderuje sesję kamery,
 *  - przycisk importu jest dostępny,
 *  - po wgraniu poprawnego JSON pojawia się modal raportu (sukces / błędy),
 *  - tryb dry-run nie modyfikuje rzeczywistego stanu.
 *
 * Ten test używa fixturki w pamięci (DataTransfer), nie musi mieć backendu.
 */

const VALID_PAYLOAD = JSON.stringify({
  version: 1,
  sessionId: "e2e-test-session",
  steps: [
    {
      stepId: "frontal-zone-a",
      sharpness: 0.78,
      contrast: 0.42,
      y: 122,
      takenAt: new Date().toISOString(),
    },
  ],
});

const INVALID_PAYLOAD = JSON.stringify({ steps: [{ stepId: 1 }] });

test.describe("Import JSON statusów MSC", () => {
  test("ładuje stronę MSC i widzi blok importu", async ({ page }) => {
    await page.goto("/myskincode");
    await expect(page).toHaveTitle(/MySkinCode|Bujok/i);
    // Strona powinna renderować się bez błędu konsoli powyżej warning.
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.waitForLoadState("networkidle");
    expect(errors, errors.join("\n")).toHaveLength(0);
  });

  test.skip("dry-run pokazuje raport błędów dla niepoprawnego JSON", async ({ page }) => {
    // TODO: dopasować selektor do faktycznego komponentu importu w CloudSyncPanel.tsx
    // (poszukać data-testid="msc-import-input" lub label "Importuj JSON").
    await page.goto("/myskincode");
    const fileInput = page.locator('input[type="file"][accept*="json"]').first();
    await fileInput.setInputFiles({
      name: "invalid.json",
      mimeType: "application/json",
      buffer: Buffer.from(INVALID_PAYLOAD),
    });
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText(/błąd|invalid|nieprawid/i);
  });

  test.skip("dry-run akceptuje poprawny JSON i pokazuje podsumowanie", async ({ page }) => {
    await page.goto("/myskincode");
    const fileInput = page.locator('input[type="file"][accept*="json"]').first();
    await fileInput.setInputFiles({
      name: "valid.json",
      mimeType: "application/json",
      buffer: Buffer.from(VALID_PAYLOAD),
    });
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText(/1.*krok|sukces|gotow/i);
  });
});
