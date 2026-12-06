// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { render, fireEvent, cleanup } from "@testing-library/react";
import { MscImportantBanner } from "@/components/MscImportantBanner";

const STORAGE_KEY = "msc:important-banner:paradoks-okluzji:dismissed";

describe("MscImportantBanner — dismiss persistence", () => {
  // Czyścimy tylko klucz bannera (a nie cały localStorage), żeby testy
  // były izolowane od siebie i jednocześnie nie kasowały innych flag,
  // które mogłyby trafić do współdzielonego storage w przyszłości.
  beforeEach(() => {
    localStorage.removeItem(STORAGE_KEY);
  });
  afterEach(() => {
    cleanup();
    localStorage.removeItem(STORAGE_KEY);
  });

  it("renderuje banner gdy localStorage jest pusty", () => {
    const { queryByRole } = render(<MscImportantBanner />);
    expect(queryByRole("note", { name: /bardzo ważne/i })).not.toBeNull();
  });

  it("kliknięcie × zapisuje flagę w localStorage i ukrywa banner", () => {
    const { queryByRole, getByLabelText } = render(<MscImportantBanner />);
    expect(queryByRole("note", { name: /bardzo ważne/i })).not.toBeNull();

    fireEvent.click(getByLabelText(/zamknij banner/i));

    expect(localStorage.getItem(STORAGE_KEY)).toBe("1");
    expect(queryByRole("note", { name: /bardzo ważne/i })).toBeNull();
  });

  it("po ponownym renderze (nowa sesja komponentu) banner nie pojawia się ponownie", () => {
    const first = render(<MscImportantBanner />);
    fireEvent.click(first.getByLabelText(/zamknij banner/i));
    first.unmount();

    expect(localStorage.getItem(STORAGE_KEY)).toBe("1");

    const second = render(<MscImportantBanner />);
    // useEffect uruchamia się synchronicznie w testach — banner powinien zniknąć.
    expect(second.queryByRole("note", { name: /bardzo ważne/i })).toBeNull();
  });

  it("nie renderuje bannera, gdy STORAGE_KEY jest już ustawiony na '1' przed renderem", () => {
    localStorage.setItem(STORAGE_KEY, "1");

    const { queryByRole, queryByLabelText } = render(<MscImportantBanner />);

    expect(queryByRole("note", { name: /bardzo ważne/i })).toBeNull();
    expect(queryByLabelText(/zamknij banner/i)).toBeNull();
  });

  it("po usunięciu STORAGE_KEY banner znowu pojawia się przy kolejnym renderze", () => {
    // 1) Symulujemy stan "po zamknięciu": flaga w storage, banner ukryty.
    localStorage.setItem(STORAGE_KEY, "1");
    const dismissed = render(<MscImportantBanner />);
    expect(dismissed.queryByRole("note", { name: /bardzo ważne/i })).toBeNull();
    dismissed.unmount();

    // 2) Usuwamy klucz (np. użytkownik wyczyścił dane / zmiana wersji bannera).
    localStorage.removeItem(STORAGE_KEY);

    // 3) Nowy render — banner musi pojawić się ponownie.
    const fresh = render(<MscImportantBanner />);
    expect(fresh.queryByRole("note", { name: /bardzo ważne/i })).not.toBeNull();
    expect(fresh.queryByLabelText(/zamknij banner/i)).not.toBeNull();
  });

  it.each(["0", "true", "false", "yes", "dismissed", "", " ", "{}", "null"])(
    "renderuje banner, gdy STORAGE_KEY ma nieoczekiwaną wartość %p (tylko '1' ukrywa)",
    (value) => {
      localStorage.setItem(STORAGE_KEY, value);

      const { queryByRole, queryByLabelText } = render(<MscImportantBanner />);

      expect(queryByRole("note", { name: /bardzo ważne/i })).not.toBeNull();
      expect(queryByLabelText(/zamknij banner/i)).not.toBeNull();
    },
  );
});
