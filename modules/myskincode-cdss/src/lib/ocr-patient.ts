// Sanityzacja i parsowanie danych pacjenta z OCR (np. zrzut z urządzenia,
// skan etykiety karty). OCR często wprowadza typowe artefakty:
//  - whitespace (taby, NBSP, podwójne spacje, znaki nowej linii),
//  - znaki sterujące oraz zero-width,
//  - „smart quotes" zamiast apostrofu,
//  - prefiksy etykiet ("Imię i nazwisko:", "Nr pacjenta:"),
//  - mylone znaki (np. „O" vs „0", „l" vs „1") — tych NIE naprawiamy
//    automatycznie w nazwisku, ale poprawiamy w ID gdy kontekst jest
//    jednoznaczny (cyfrowy).
//
// Funkcje zwracają znormalizowaną wartość gotową do podstawienia w pola
// formularza pacjenta. Walidację (długość, dozwolone znaki) wykonuje
// `validatePatientName` / `validatePatientId` z `@/routes/pico`.

import {
  validatePatientName,
  validatePatientId,
} from '@/routes/pico';

const ZERO_WIDTH_RE = /[\u200B-\u200D\uFEFF]/g;
// Znaki sterujące C0/C1 oprócz \t \n \r (te potem zamieniamy na spację).
const CONTROL_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F]/g;
const SMART_QUOTES_RE = /[\u2018\u2019\u02BC\u02B9\u05F3]/g; // „'" warianty → '
const DASHES_RE = /[\u2010\u2011\u2012\u2013\u2014\u2212]/g; // różne myślniki → -
const MULTI_WS_RE = /\s+/g;

// Prefiksy etykiet, które OCR często wyciąga razem z wartością.
// Dopasowanie case-insensitive, z dwukropkiem lub bez.
const NAME_LABEL_RE = /^\s*(?:imi[eę](?:\s+i\s+nazwisko)?|pacjent(?:ka)?|patient|name)\s*[:\-]?\s*/i;
const ID_LABEL_RE = /^\s*(?:nr\.?(?:\s+pacjenta)?|numer(?:\s+pacjenta)?|id(?:\s+pacjenta)?|patient\s*id|chart\s*no\.?)\s*[:\-]?\s*/i;

function baseClean(raw: string): string {
  if (typeof raw !== 'string') return '';
  return raw
    .replace(ZERO_WIDTH_RE, '')
    .replace(CONTROL_RE, '')
    .replace(/\u00A0/g, ' ') // NBSP
    .replace(/[\t\r\n]+/g, ' ');
}

export function sanitizeOcrPatientName(raw: string): string {
  const cleaned = baseClean(raw)
    .replace(SMART_QUOTES_RE, "'")
    .replace(DASHES_RE, '-')
    .replace(NAME_LABEL_RE, '')
    .replace(MULTI_WS_RE, ' ')
    .trim();
  // Przytnij do limitu pola (100 znaków) — walidator i tak odrzuci dłuższe,
  // ale wolimy oddać sensowną wartość niż całą paczkę z OCR.
  return cleaned.slice(0, 100);
}

export function sanitizeOcrPatientId(raw: string): string {
  let v = baseClean(raw)
    .replace(DASHES_RE, '-')
    .replace(ID_LABEL_RE, '')
    .replace(MULTI_WS_RE, '')
    .trim();
  // Heurystyka: jeśli reszta jest „prawie cyframi" (≥60% cyfr i nie zawiera
  // ukośnika/podkreślnika), naprawiamy typowe OCR-owe pomyłki literowe.
  if (v.length > 0 && !/[\/_]/.test(v)) {
    const digits = (v.match(/\d/g) ?? []).length;
    // Liczymy także litery łatwo mylone z cyframi jako "kandydatów na cyfry",
    // żeby krótkie ID typu "OOO12" (40% pewnych cyfr) też trafiło w heurystykę.
    const digitish = (v.match(/[\dOoIlS]/g) ?? []).length;
    if (digits / v.length >= 0.4 || digitish / v.length >= 0.8) {
      v = v
        .replace(/O/g, '0')
        .replace(/o/g, '0')
        .replace(/I/g, '1')
        .replace(/l/g, '1')
        .replace(/S/g, '5');
    }
  }
  return v.slice(0, 40);
}

export interface OcrPatientParseResult {
  name: string;
  patientId: string;
  nameError: string | null;
  patientIdError: string | null;
  isValid: boolean;
}

export function parseOcrPatient(input: {
  name?: string;
  patientId?: string;
}): OcrPatientParseResult {
  const name = sanitizeOcrPatientName(input.name ?? '');
  const patientId = sanitizeOcrPatientId(input.patientId ?? '');
  const nameError = validatePatientName(name);
  const patientIdError = validatePatientId(patientId);
  return {
    name,
    patientId,
    nameError,
    patientIdError,
    isValid: !nameError && !patientIdError,
  };
}
