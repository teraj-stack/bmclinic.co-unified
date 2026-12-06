// @vitest-environment jsdom
/**
 * Testy end-to-end (integracyjne, DOM via jsdom) dla modala potwierdzenia
 * "Przywróć domyślne" w ustawieniach toastu OCR (`src/routes/pico.tsx`).
 *
 * Weryfikują:
 *   • automatyczny fokus na przycisku "Przywróć domyślne" po otwarciu modala,
 *   • focus-trap Radixa — Tab/Shift+Tab krążą wewnątrz dialogu,
 *   • Esc zamyka dialog.
 *
 * Świadomie używamy minimalnej repliki markupu z `pico.tsx` (linie ~1502-1532),
 * żeby nie wciągać całej trasy /pico (router, supabase, useEffect) do testu.
 * Jeśli zmieni się struktura modala w `pico.tsx`, należy zaktualizować replikę.
 */

import { describe, it, expect, beforeEach, afterEach } from "vitest";
import React, { useRef, useState } from "react";
import { render, screen, cleanup, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

function OcrResetDialogHarness() {
  const [open, setOpen] = useState(false);
  const confirmRef = useRef<HTMLButtonElement>(null);
  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        <button type="button">Otwórz</button>
      </AlertDialogTrigger>
      <AlertDialogContent
        onOpenAutoFocus={(event) => {
          event.preventDefault();
          confirmRef.current?.focus();
        }}
      >
        <AlertDialogHeader>
          <AlertDialogTitle>Przywrócić domyślne ustawienia?</AlertDialogTitle>
          <AlertDialogDescription>
            Dźwięki sukcesu i błędu zostaną wyłączone, a animacje toastu OCR włączone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Anuluj</AlertDialogCancel>
          <AlertDialogAction ref={confirmRef}>Przywróć domyślne</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

beforeEach(() => {
  // Radix używa ResizeObserver / hasPointerCapture, których jsdom nie ma.
  // Stubujemy minimalnie, żeby otwarcie dialogu się powiodło.
  if (!(window as unknown as { ResizeObserver?: unknown }).ResizeObserver) {
    (window as unknown as { ResizeObserver: unknown }).ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  }
  if (!Element.prototype.hasPointerCapture) {
    Element.prototype.hasPointerCapture = () => false;
  }
  if (!Element.prototype.scrollIntoView) {
    Element.prototype.scrollIntoView = () => {};
  }
});

afterEach(() => cleanup());

async function openDialog(user: ReturnType<typeof userEvent.setup>) {
  await user.click(screen.getByRole("button", { name: "Otwórz" }));
  // Modal wyrenderowany przez Radixa w portalu.
  await waitFor(() => {
    expect(screen.getByRole("alertdialog")).toBeTruthy();
  });
}

describe('modal „Przywróć domyślne" — autofokus i focus-trap', () => {
  it('po otwarciu fokus jest na przycisku „Przywróć domyślne"', async () => {
    const user = userEvent.setup();
    render(<OcrResetDialogHarness />);
    await openDialog(user);

    const confirm = screen.getByRole("button", { name: "Przywróć domyślne" });
    await waitFor(() => {
      expect(document.activeElement).toBe(confirm);
    });
  });

  it("Tab przenosi fokus na kolejny element wewnątrz dialogu (nie ucieka na zewnątrz)", async () => {
    const user = userEvent.setup();
    render(<OcrResetDialogHarness />);
    await openDialog(user);

    const dialog = screen.getByRole("alertdialog");
    const confirm = screen.getByRole("button", { name: "Przywróć domyślne" });
    const cancel = screen.getByRole("button", { name: "Anuluj" });

    await waitFor(() => expect(document.activeElement).toBe(confirm));

    await user.tab();
    // Po Tab fokus pozostaje wewnątrz dialogu (focus-trap Radixa).
    expect(dialog.contains(document.activeElement)).toBe(true);

    // Kolejne Taby też nie wyciekają.
    await user.tab();
    expect(dialog.contains(document.activeElement)).toBe(true);

    // Powinniśmy móc dotrzeć z powrotem do "Anuluj" / "Przywróć domyślne".
    const focusables = [cancel, confirm];
    expect(focusables).toContain(document.activeElement);
  });

  it("Shift+Tab z pierwszego elementu zawija fokus wewnątrz dialogu (nie ucieka na zewnątrz)", async () => {
    const user = userEvent.setup();
    render(<OcrResetDialogHarness />);
    await openDialog(user);

    const dialog = screen.getByRole("alertdialog");
    const cancel = screen.getByRole("button", { name: "Anuluj" });
    cancel.focus();
    expect(document.activeElement).toBe(cancel);

    await user.tab({ shift: true });
    expect(dialog.contains(document.activeElement)).toBe(true);
  });

  it("Escape zamyka dialog", async () => {
    const user = userEvent.setup();
    render(<OcrResetDialogHarness />);
    await openDialog(user);

    await user.keyboard("{Escape}");

    await waitFor(() => {
      expect(screen.queryByRole("alertdialog")).toBeNull();
    });
  });
});
