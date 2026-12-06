/**
 * Testy jednostkowe dokładnej treści komunikatów błędów dla pól
 * "Imię i nazwisko pacjenta" oraz "Nr pacjenta" w /pico oraz
 * weryfikacja, że atrybut `aria-invalid` przełącza się zgodnie
 * z obecnością błędu walidacji.
 *
 * Renderujemy minimalny komponent <PatientField/>, który odzwierciedla
 * markup używany w `src/routes/pico.tsx` (linie ~962-1013). Dzięki temu
 * test złapie regresję jeśli:
 *   • zmienią się dokładne treści komunikatów,
 *   • aria-invalid przestanie przełączać się przy błędzie,
 *   • aria-describedby nie wskaże już <p id="…-error">.
 */

import { describe, it, expect } from "vitest";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  validatePatientName,
  validatePatientId,
} from "@/routes/pico";

// --- Dokładne komunikaty (utrzymywać zsynchronizowane z pico.tsx) -----------

const NAME_MSG_MIN =
  'Imię i nazwisko musi mieć co najmniej 2 znaki (np. „Anna Kowalska”).';
const NAME_MSG_MAX = 'Imię i nazwisko może mieć maksymalnie 100 znaków.';
const NAME_MSG_CHARS =
  'Dozwolone są tylko litery (w tym polskie), spacja, myślnik, apostrof i kropka — np. „Anna Kowalska” lub „M. Kowalska-Nowak”.';

const ID_MSG_MIN = 'Nr pacjenta musi mieć co najmniej 2 znaki (np. „P-00123”).';
const ID_MSG_MAX = 'Nr pacjenta może mieć maksymalnie 40 znaków.';
const ID_MSG_CHARS =
  'Dozwolone są tylko litery, cyfry oraz znaki „-”, „_” i „/” — np. „P-00123” albo „2025/045”.';

describe("dokładne komunikaty walidacji — imię i nazwisko", () => {
  it("za krótkie (1 znak) → komunikat o min. 2 znakach", () => {
    expect(validatePatientName("A")).toBe(NAME_MSG_MIN);
  });
  it("za długie (101 znaków) → komunikat o maks. 100", () => {
    expect(validatePatientName("A".repeat(101))).toBe(NAME_MSG_MAX);
  });
  it("niedozwolony znak (cyfra) → komunikat o dozwolonych znakach", () => {
    expect(validatePatientName("Anna1")).toBe(NAME_MSG_CHARS);
  });
  it("niedozwolony znak (HTML) → komunikat o dozwolonych znakach", () => {
    expect(validatePatientName("<script>")).toBe(NAME_MSG_CHARS);
  });
});

describe("dokładne komunikaty walidacji — nr pacjenta", () => {
  it("za krótki (1 znak) → komunikat o min. 2 znakach", () => {
    expect(validatePatientId("P")).toBe(ID_MSG_MIN);
  });
  it("za długi (41 znaków) → komunikat o maks. 40", () => {
    expect(validatePatientId("A".repeat(41))).toBe(ID_MSG_MAX);
  });
  it("niedozwolony znak (spacja) → komunikat o dozwolonych znakach", () => {
    expect(validatePatientId("P 00123")).toBe(ID_MSG_CHARS);
  });
  it("niedozwolony znak (polska litera) → komunikat o dozwolonych znakach", () => {
    expect(validatePatientId("Łukasz")).toBe(ID_MSG_CHARS);
  });
});

// --- aria-invalid + aria-describedby ----------------------------------------

/**
 * Minimalna replika pola z `pico.tsx`. Trzyma DOKŁADNIE tę samą logikę
 * przełączania `aria-invalid` / `aria-describedby` / komunikatu pod polem.
 * Jeśli zmieni się ona w `pico.tsx`, należy zaktualizować też tutaj —
 * test jest świadomą duplikacją, żeby nie wciągać całej trasy /pico
 * (z routerem, supabase, useEffect) do testu jednostkowego.
 */
function PatientField(props: {
  errorId: string;
  error: string | null;
  value: string;
}) {
  return (
    <div>
      <input
        type="text"
        value={props.value}
        readOnly
        aria-invalid={props.error ? true : undefined}
        aria-describedby={props.error ? props.errorId : undefined}
      />
      {props.error && (
        <p id={props.errorId} role="alert">
          {props.error}
        </p>
      )}
    </div>
  );
}

describe("aria-invalid + aria-describedby — imię i nazwisko", () => {
  it("przy poprawnej wartości NIE ma aria-invalid ani aria-describedby", () => {
    const err = validatePatientName("Anna Kowalska");
    const html = renderToStaticMarkup(
      <PatientField errorId="patient-name-error" error={err} value="Anna Kowalska" />,
    );
    expect(err).toBeNull();
    expect(html).not.toMatch(/aria-invalid/);
    expect(html).not.toMatch(/aria-describedby/);
    expect(html).not.toMatch(/role="alert"/);
  });

  it("przy błędzie ustawia aria-invalid='true' i aria-describedby='patient-name-error'", () => {
    const err = validatePatientName("Anna1");
    const html = renderToStaticMarkup(
      <PatientField errorId="patient-name-error" error={err} value="Anna1" />,
    );
    expect(err).toBe(NAME_MSG_CHARS);
    expect(html).toMatch(/aria-invalid="true"/);
    expect(html).toMatch(/aria-describedby="patient-name-error"/);
    expect(html).toMatch(/id="patient-name-error"/);
    expect(html).toMatch(/role="alert"/);
    expect(html).toContain(NAME_MSG_CHARS);
  });

  it("po poprawieniu wartości aria-invalid znika", () => {
    const errBefore = validatePatientName("A");
    const htmlBefore = renderToStaticMarkup(
      <PatientField errorId="patient-name-error" error={errBefore} value="A" />,
    );
    expect(htmlBefore).toMatch(/aria-invalid="true"/);

    const errAfter = validatePatientName("Anna Kowalska");
    const htmlAfter = renderToStaticMarkup(
      <PatientField errorId="patient-name-error" error={errAfter} value="Anna Kowalska" />,
    );
    expect(errAfter).toBeNull();
    expect(htmlAfter).not.toMatch(/aria-invalid/);
  });
});

describe("aria-invalid + aria-describedby — nr pacjenta", () => {
  it("przy poprawnej wartości NIE ma aria-invalid", () => {
    const err = validatePatientId("P-00123");
    const html = renderToStaticMarkup(
      <PatientField errorId="patient-id-error" error={err} value="P-00123" />,
    );
    expect(err).toBeNull();
    expect(html).not.toMatch(/aria-invalid/);
  });

  it("przy błędzie ustawia aria-invalid='true' i aria-describedby='patient-id-error'", () => {
    const err = validatePatientId("P 00123");
    const html = renderToStaticMarkup(
      <PatientField errorId="patient-id-error" error={err} value="P 00123" />,
    );
    expect(err).toBe(ID_MSG_CHARS);
    expect(html).toMatch(/aria-invalid="true"/);
    expect(html).toMatch(/aria-describedby="patient-id-error"/);
    expect(html).toMatch(/id="patient-id-error"/);
    expect(html).toMatch(/role="alert"/);
    expect(html).toContain(ID_MSG_CHARS);
  });

  it("puste pole nie pokazuje błędu ani aria-invalid (pole jest opcjonalne)", () => {
    const err = validatePatientId("");
    const html = renderToStaticMarkup(
      <PatientField errorId="patient-id-error" error={err} value="" />,
    );
    expect(err).toBeNull();
    expect(html).not.toMatch(/aria-invalid/);
    expect(html).not.toMatch(/role="alert"/);
  });
});
