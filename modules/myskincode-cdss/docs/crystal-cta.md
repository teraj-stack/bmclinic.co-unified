# Crystal CTA — stany interaktywne

Klasa `.crystal-cta` zapewnia szmaragdowy gradient z efektem „crystal sheen" na hover/focus oraz rozbłysku na klik. Dodatkowo obsługuje stany **disabled** i **loading** sterowane atrybutami ARIA — działa zarówno na `<button>`, jak i na `<Link>` (TanStack Router) czy `<a>`.

## Atrybuty stanu

| Stan      | Atrybuty (dowolny działa)                                    | Efekt wizualny                                                  |
| --------- | ------------------------------------------------------------ | --------------------------------------------------------------- |
| Domyślny  | brak                                                         | gradient + sheen na hover/focus + flash na klik                  |
| Disabled  | `aria-disabled="true"`, `data-disabled="true"`, `:disabled` | desaturacja, opacity 0.6, `cursor: not-allowed`, sheen/flash off |
| Loading   | `aria-busy="true"`, `data-loading="true"`                    | ciągła pętla sheen (1.8s), `cursor: progress`                    |

Wszystko respektuje `prefers-reduced-motion`.

## `<button>` — natywne `disabled`

`<button>` ma wbudowany atrybut `disabled`, który blokuje kliknięcia i fokus zgodnie z HTML.

```tsx
<button
  type="button"
  disabled={isSaving}
  className="crystal-cta relative inline-flex items-center justify-center overflow-hidden rounded-xl px-6 py-3 text-sm font-semibold text-white"
  style={{
    backgroundImage:
      "linear-gradient(135deg, #064e3b 0%, #047857 35%, #10b981 65%, #34d399 100%)",
  }}
>
  <span aria-hidden className="crystal-sheen pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 mix-blend-screen" />
  <span aria-hidden className="crystal-flash pointer-events-none absolute inset-0 mix-blend-screen" />
  <span className="relative">Zapisz</span>
</button>
```

## `<button>` — loading

Dla stanu „w trakcie" użyj `aria-busy` (czytniki ekranu ogłoszą zajętość). Zwykle łączymy z `disabled`, żeby zablokować ponowne kliknięcie:

```tsx
<button
  type="button"
  disabled={isLoading}
  aria-busy={isLoading}
  className="crystal-cta relative inline-flex items-center justify-center overflow-hidden rounded-xl px-6 py-3 text-sm font-semibold text-white"
>
  <span aria-hidden className="crystal-sheen pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 mix-blend-screen" />
  <span className="relative">
    {isLoading ? "Generuję..." : "Wygeneruj PDF"}
  </span>
</button>
```

## `<Link>` — disabled

Linki nie mają natywnego `disabled`. Użyj `aria-disabled="true"`, ustaw `tabIndex={-1}` i wyłącz nawigację w `onClick`:

```tsx
import { Link } from "@tanstack/react-router";

<Link
  to="/msc-matrix"
  aria-disabled={!isReady}
  tabIndex={isReady ? 0 : -1}
  onClick={(e) => {
    if (!isReady) e.preventDefault();
  }}
  className="crystal-cta relative inline-flex items-center justify-center overflow-hidden rounded-xl px-6 py-3 text-sm font-semibold text-white"
  style={{
    backgroundImage:
      "linear-gradient(135deg, #064e3b 0%, #047857 35%, #10b981 65%, #34d399 100%)",
  }}
>
  <span aria-hidden className="crystal-sheen pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 mix-blend-screen" />
  <span className="relative">Zobacz MSC-MATRIX</span>
</Link>
```

## `<Link>` — loading

Ten sam wzorzec, ale z `aria-busy`. Sheen pulsuje, sygnalizując że coś się dzieje (np. trwa pre-fetch):

```tsx
<Link
  to="/msc-matrix"
  aria-busy={isPrefetching}
  aria-disabled={isPrefetching}
  onClick={(e) => {
    if (isPrefetching) e.preventDefault();
  }}
  className="crystal-cta relative inline-flex items-center justify-center overflow-hidden rounded-xl px-6 py-3 text-sm font-semibold text-white"
>
  <span aria-hidden className="crystal-sheen pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 mix-blend-screen" />
  <span className="relative">
    {isPrefetching ? "Ładowanie matrycy..." : "Zobacz MSC-MATRIX"}
  </span>
</Link>
```

## Wymagana struktura DOM

Dla wszystkich wariantów klasy `.crystal-sheen` i `.crystal-flash` muszą być dziećmi elementu z klasą `.crystal-cta`. Treść tekstowa powinna leżeć w `<span className="relative">`, aby znalazła się ponad warstwami efektów.

```text
.crystal-cta (relative, overflow-hidden)
├── .crystal-sheen          (absolute, animowany pasek)
├── .crystal-flash          (absolute, rozbłysk na klik)
└── span.relative           (treść przycisku)
```

## Szybka checklista a11y

- `<button>` → użyj natywnego `disabled` + `aria-busy={isLoading}` w stanie ładowania.
- `<Link>`/`<a>` → użyj `aria-disabled="true"` + `tabIndex={-1}` + `e.preventDefault()` w `onClick`; dla ładowania dodatkowo `aria-busy="true"`.
- Stan ładowania powinien też zmienić etykietę przycisku, żeby był czytelny bez animacji.
- Nie kombinuj `disabled` z `<a>` — to nie HTML; zawsze ARIA.
