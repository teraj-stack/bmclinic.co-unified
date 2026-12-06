import { useEffect, useState } from "react";

const STORAGE_KEY = "msc:important-banner:paradoks-okluzji-v2:dismissed";

/**
 * Banner z bardzo ważnym pytaniem klinicznym (paradoks okluzji).
 * Zamknięcie zapisuje się w `localStorage` pod stabilnym kluczem
 * (z wersjonowanym sufiksem treści) — przy zmianie treści wystarczy
 * podbić sufiks, żeby banner pokazał się ponownie wszystkim.
 *
 * SSR-safe: domyślnie banner jest widoczny, a `useEffect` ukrywa go
 * po hydratacji, gdy w `localStorage` jest flaga zamknięcia. Dzięki
 * temu nie ma flickeru "pojawia się i znika" — banner jest renderowany
 * od razu, a stan zamknięcia tylko go usuwa.
 */
export function MscImportantBanner() {
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY) === "1") setDismissed(true);
    } catch {
      // localStorage może być niedostępny (tryb prywatny, SSR) — ignorujemy.
    }
  }, []);

  if (dismissed) return null;

  const handleClose = () => {
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Brak storage → banner i tak zniknie w bieżącej sesji.
    }
    setDismissed(true);
  };

  return (
    <aside
      role="note"
      aria-label="Bardzo ważne pytanie kliniczne"
      className="relative mb-10 rounded-2xl border-2 border-[#b45309] bg-transparent p-5 pr-12 shadow-[0_0_0_1px_#b4530933,0_10px_30px_-12px_#7c2d1255] sm:p-6 sm:pr-14"
    >
      <button
        type="button"
        onClick={handleClose}
        aria-label="Zamknij banner (nie pokazuj ponownie)"
        className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#b45309]/50 bg-background/60 text-[#b45309] transition hover:bg-[#b45309] hover:text-white"
      >
        <span aria-hidden="true" className="text-lg leading-none">×</span>
      </button>

      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-gradient-to-r from-[#c2410c] to-[#b45309] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-white shadow-sm">
          Bardzo ważne
        </span>
        <span className="text-xs font-semibold uppercase tracking-wider text-[#fdba74]">
          Pytanie kliniczne — przeczytaj przed planowaniem protokołu
        </span>
      </div>
      <p className="mt-3 font-display text-lg text-foreground sm:text-xl">
        Paradoks okluzji — czy Twój pacjent nie inkubuje sobie Malassezia lub innego drożdżaka?
      </p>
      <p className="mt-2 text-sm text-foreground/90 sm:text-base">
        Legginsy, rajstopy, Czapka latem, ciasna bielizna, gęste filtry mineralne w bazie lipidowej
        tworzą inkubator dla <em>Malassezia</em>. <strong>Zawsze pytaj o okluzję</strong>{" "}
        przed doborem SPF i pielęgnacji domowej.
      </p>
    </aside>
  );
}
