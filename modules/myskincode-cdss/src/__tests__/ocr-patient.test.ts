import { describe, it, expect } from 'vitest';
import {
  sanitizeOcrPatientName,
  sanitizeOcrPatientId,
  parseOcrPatient,
} from '@/lib/ocr-patient';

describe('sanitizeOcrPatientName', () => {
  it('usuwa zbędne whitespace, taby i nowe linie', () => {
    expect(sanitizeOcrPatientName('  Anna\t Kowalska\n')).toBe('Anna Kowalska');
  });

  it('usuwa NBSP i zero-width characters', () => {
    expect(sanitizeOcrPatientName('Anna\u00A0Kowalska\u200B')).toBe('Anna Kowalska');
  });

  it('usuwa znaki sterujące C0/C1', () => {
    expect(sanitizeOcrPatientName('Anna\u0001 Kowalska\u0007')).toBe('Anna Kowalska');
  });

  it('zamienia smart quotes na zwykły apostrof', () => {
    expect(sanitizeOcrPatientName('O\u2019Connor')).toBe("O'Connor");
    expect(sanitizeOcrPatientName('O\u2018Connor')).toBe("O'Connor");
  });

  it('normalizuje różne warianty myślników do ASCII -', () => {
    expect(sanitizeOcrPatientName('Kowalska\u2013Nowak')).toBe('Kowalska-Nowak');
    expect(sanitizeOcrPatientName('Kowalska\u2014Nowak')).toBe('Kowalska-Nowak');
  });

  it.each([
    ['Imię i nazwisko: Anna Kowalska', 'Anna Kowalska'],
    ['Imie i nazwisko: Anna Kowalska', 'Anna Kowalska'],
    ['IMIĘ: Anna Kowalska', 'Anna Kowalska'],
    ['Pacjent: Anna Kowalska', 'Anna Kowalska'],
    ['Patient - Anna Kowalska', 'Anna Kowalska'],
    ['Name: Anna Kowalska', 'Anna Kowalska'],
  ])('usuwa prefiks etykiety "%s"', (input, expected) => {
    expect(sanitizeOcrPatientName(input)).toBe(expected);
  });

  it('zachowuje polskie znaki diakrytyczne', () => {
    expect(sanitizeOcrPatientName('  Łukasz   Świątek  ')).toBe('Łukasz Świątek');
  });

  it('redukuje wielokrotne spacje wewnątrz do pojedynczych', () => {
    expect(sanitizeOcrPatientName('Anna    Maria   Kowalska')).toBe('Anna Maria Kowalska');
  });

  it('przycina do limitu 100 znaków', () => {
    const long = 'A'.repeat(200);
    expect(sanitizeOcrPatientName(long).length).toBe(100);
  });

  it('zwraca pusty string dla pustego/nullowego wejścia', () => {
    expect(sanitizeOcrPatientName('')).toBe('');
    // @ts-expect-error — test defensywności
    expect(sanitizeOcrPatientName(null)).toBe('');
    // @ts-expect-error — test defensywności
    expect(sanitizeOcrPatientName(undefined)).toBe('');
  });

  it('nie zamienia liter na cyfry (kontekst nazwiska)', () => {
    // OCR mógł błędnie odczytać "Olo" — nie naprawiamy w nazwisku.
    expect(sanitizeOcrPatientName('Olo Kowalski')).toBe('Olo Kowalski');
  });
});

describe('sanitizeOcrPatientId', () => {
  it('usuwa whitespace całkowicie z ID (nie powinien zawierać spacji)', () => {
    expect(sanitizeOcrPatientId('  P - 00123 \n')).toBe('P-00123');
  });

  it('usuwa NBSP i zero-width characters', () => {
    expect(sanitizeOcrPatientId('P-00\u00A0123\u200B')).toBe('P-00123');
  });

  it.each([
    ['Nr pacjenta: P-00123', 'P-00123'],
    ['Nr. pacjenta: P-00123', 'P-00123'],
    ['Numer pacjenta: 2025/045', '2025/045'],
    ['ID: ABC-123', 'ABC-123'],
    ['Patient ID: ABC-123', 'ABC-123'],
    ['Chart No. 0001', '0001'],
  ])('usuwa prefiks etykiety "%s"', (input, expected) => {
    expect(sanitizeOcrPatientId(input)).toBe(expected);
  });

  it('normalizuje warianty myślników do ASCII -', () => {
    expect(sanitizeOcrPatientId('P\u20130123')).toBe('P-0123');
  });

  it('naprawia typowe pomyłki OCR w kontekście numerycznym (O→0, l→1, I→1, S→5)', () => {
    // ≥60% cyfr → włącza heurystykę.
    expect(sanitizeOcrPatientId('OOO12')).toBe('00012');
    expect(sanitizeOcrPatientId('l23456')).toBe('123456');
    expect(sanitizeOcrPatientId('I0O1')).toBe('1001');
  });

  it('NIE naprawia liter, gdy ID zawiera ukośnik lub podkreślnik (kontekst niejednoznaczny)', () => {
    expect(sanitizeOcrPatientId('pat_OO1')).toBe('pat_OO1');
    expect(sanitizeOcrPatientId('2025/OAB')).toBe('2025/OAB');
  });

  it('NIE naprawia liter, gdy ID jest głównie literowe (<60% cyfr)', () => {
    expect(sanitizeOcrPatientId('ABCDE1')).toBe('ABCDE1');
  });

  it('przycina do limitu 40 znaków', () => {
    expect(sanitizeOcrPatientId('A'.repeat(80)).length).toBe(40);
  });

  it('zwraca pusty string dla pustego/nullowego wejścia', () => {
    expect(sanitizeOcrPatientId('')).toBe('');
    // @ts-expect-error — test defensywności
    expect(sanitizeOcrPatientId(null)).toBe('');
  });
});

describe('parseOcrPatient (integracja z walidatorem)', () => {
  it('zwraca poprawny rezultat dla typowego OCR-a z urządzenia', () => {
    const r = parseOcrPatient({
      name: 'Imię i nazwisko: Anna Kowalska\n',
      patientId: 'Nr pacjenta: P-00123 ',
    });
    expect(r.name).toBe('Anna Kowalska');
    expect(r.patientId).toBe('P-00123');
    expect(r.nameError).toBeNull();
    expect(r.patientIdError).toBeNull();
    expect(r.isValid).toBe(true);
  });

  it('flaguje błąd, gdy po sanityzacji nazwisko jest za krótkie', () => {
    const r = parseOcrPatient({ name: 'Imię: A', patientId: '' });
    expect(r.name).toBe('A');
    expect(r.nameError).toMatch(/co najmniej 2 znaki/);
    expect(r.isValid).toBe(false);
  });

  it('flaguje błąd, gdy nazwisko zawiera niedozwolone znaki po sanityzacji', () => {
    const r = parseOcrPatient({ name: 'Anna 1234', patientId: '' });
    expect(r.name).toBe('Anna 1234');
    expect(r.nameError).toMatch(/Dozwolone są tylko litery/);
    expect(r.isValid).toBe(false);
  });

  it('flaguje błąd, gdy ID zawiera niedozwolone znaki po sanityzacji', () => {
    // Po sanityzacji zostaje "P.123" — kropka jest niedozwolona w ID.
    const r = parseOcrPatient({ name: 'Anna Kowalska', patientId: 'P.123' });
    expect(r.patientIdError).toMatch(/Dozwolone są tylko litery, cyfry/);
    expect(r.isValid).toBe(false);
  });

  it('traktuje brak pól jako pusty (opcjonalny) input — bez błędu', () => {
    const r = parseOcrPatient({});
    expect(r.name).toBe('');
    expect(r.patientId).toBe('');
    expect(r.nameError).toBeNull();
    expect(r.patientIdError).toBeNull();
    expect(r.isValid).toBe(true);
  });

  it('akceptuje ID naprawione heurystyką OCR jako poprawne', () => {
    const r = parseOcrPatient({ name: 'Anna Kowalska', patientId: 'OOO12' });
    expect(r.patientId).toBe('00012');
    expect(r.patientIdError).toBeNull();
    expect(r.isValid).toBe(true);
  });
});
