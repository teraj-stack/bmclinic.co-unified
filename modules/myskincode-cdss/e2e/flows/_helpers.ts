import { Page, expect } from "@playwright/test";

/**
 * Mockuje navigator.mediaDevices.getUserMedia żeby kamerowe testy
 * E2E nie wymagały fizycznej kamery / uprawnień. Wstawia syntetyczny
 * canvas-stream zwracany jako MediaStream.
 *
 * Wywołać PRZED page.goto().
 */
export async function mockCamera(page: Page) {
  await page.addInitScript(() => {
    const w = window as unknown as { __mscMockCameraInstalled?: boolean };
    if (w.__mscMockCameraInstalled) return;
    w.__mscMockCameraInstalled = true;

    const fakeStream = (): MediaStream => {
      const canvas = document.createElement("canvas");
      canvas.width = 640;
      canvas.height = 480;
      const ctx = canvas.getContext("2d")!;
      ctx.fillStyle = "#3a3a3a";
      ctx.fillRect(0, 0, 640, 480);
      // pseudo-noise żeby histogram nie był martwy
      const img = ctx.getImageData(0, 0, 640, 480);
      for (let i = 0; i < img.data.length; i += 4) {
        const v = 60 + Math.floor(Math.random() * 120);
        img.data[i] = v;
        img.data[i + 1] = v;
        img.data[i + 2] = v;
      }
      ctx.putImageData(img, 0, 0);
      const stream = (canvas as HTMLCanvasElement & {
        captureStream: (fps?: number) => MediaStream;
      }).captureStream(30);
      return stream;
    };

    const md = navigator.mediaDevices ?? ({} as MediaDevices);
    Object.defineProperty(navigator, "mediaDevices", {
      configurable: true,
      value: {
        ...md,
        getUserMedia: async () => fakeStream(),
        enumerateDevices: async () => [
          { deviceId: "mock-cam", kind: "videoinput", label: "Mock Camera", groupId: "mock", toJSON: () => ({}) } as MediaDeviceInfo,
        ],
      },
    });
  });
}

/**
 * Loguje testowego użytkownika przez stronę /login.
 * Pomija test, gdy brak credentiali w env.
 */
export async function loginOrSkip(page: Page, test: { skip: (cond: boolean, reason: string) => void }) {
  const email = process.env.E2E_USER_EMAIL;
  const password = process.env.E2E_USER_PASSWORD;
  test.skip(!email || !password, "Brak E2E_USER_EMAIL / E2E_USER_PASSWORD — test pominięty.");

  await page.goto("/login");
  await page.getByLabel(/e.?mail/i).fill(email!);
  await page.getByLabel(/has[lł]o/i).fill(password!);
  await page.getByRole("button", { name: /zaloguj|sign in|log/i }).click();
  await expect(page).not.toHaveURL(/\/login/, { timeout: 15_000 });
}
