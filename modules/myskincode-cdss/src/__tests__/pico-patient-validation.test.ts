import { describe, it, expect } from 'vitest';
import {
  validatePatientName,
  validatePatientId,
  PATIENT_NAME_RE,
  PATIENT_ID_RE,
} from '@/routes/pico';

describe('validatePatientName', () => {
  describe('puste / opcjonalne', () => {
    it('zwraca null dla pustego stringa', () => {
      expect(validatePatientName('')).toBeNull();
    });
    it('zwraca null dla samych spacji (po trim)', () => {
      expect(validatePatientName('   ')).toBeNull();
    });
  });

  describe('długość', () => {
    it('odrzuca 1 znak', () => {
      const err = validatePatientName('A');
      expect(err).toMatch(/co najmniej 2 znaki/);
    });
    it('akceptuje dokładnie 2 znaki', () => {
      expect(validatePatientName('Al')).toBeNull();
    });
    it('akceptuje dokładnie 100 znaków', () => {
      expect(validatePatientName('A'.repeat(100))).toBeNull();
    });
    it('odrzuca 101 znaków', () => {
      const err = validatePatientName('A'.repeat(101));
      expect(err).toMatch(/maksymalnie 100/);
    });
  });

  describe('dozwolone znaki', () => {
    it.each([
      'Anna Kowalska',
      'M. Kowalska-Nowak',
      'Żaneta Łąk',
      "O'Connor",
      'Jan Paweł II'.replace('II', 'Pa'), // zostaje litery + spacja
      'Łukasz Świątek',
      'Ćma Źle',
      'Ąćęłńóśźż',
    ])('akceptuje "%s"', (value) => {
      expect(validatePatientName(value)).toBeNull();
    });

    it('trimuje wartość przed walidacją', () => {
      expect(validatePatientName('  Anna Kowalska  ')).toBeNull();
    });
  });

  describe('niedozwolone znaki', () => {
    it.each([
      'Anna1',           // cyfra
      'Anna_Kowalska',   // podkreślnik
      'Anna/Kowalska',   // ukośnik
      'Anna,Kowalska',   // przecinek
      'Anna@dom',        // @
      '<script>',        // znaki HTML
      'Anna|Nowak',      // pipe
      'Anna#1',          // hash
    ])('odrzuca "%s"', (value) => {
      const err = validatePatientName(value);
      expect(err).toMatch(/Dozwolone są tylko litery/);
    });

    it('odrzuca wartość zaczynającą się od spacji wewnątrz (pierwszy znak musi być literą)', () => {
      // " A" — po trim "A" → za krótkie; ale ".Anna" zaczyna się od kropki
      const err = validatePatientName('.Anna');
      expect(err).toMatch(/Dozwolone są tylko litery/);
    });

    it('odrzuca wartość zaczynającą się od myślnika', () => {
      const err = validatePatientName('-Anna');
      expect(err).toMatch(/Dozwolone są tylko litery/);
    });
  });

  it('regex PATIENT_NAME_RE jest spójny z walidatorem', () => {
    expect(PATIENT_NAME_RE.test('Anna Kowalska')).toBe(true);
    expect(PATIENT_NAME_RE.test('Anna1')).toBe(false);
  });
});

describe('validatePatientId', () => {
  describe('puste / opcjonalne', () => {
    it('zwraca null dla pustego stringa', () => {
      expect(validatePatientId('')).toBeNull();
    });
    it('zwraca null dla samych spacji (po trim)', () => {
      expect(validatePatientId('   ')).toBeNull();
    });
  });

  describe('długość', () => {
    it('odrzuca 1 znak', () => {
      const err = validatePatientId('P');
      expect(err).toMatch(/co najmniej 2 znaki/);
    });
    it('akceptuje dokładnie 2 znaki', () => {
      expect(validatePatientId('P1')).toBeNull();
    });
    it('akceptuje dokładnie 40 znaków', () => {
      expect(validatePatientId('A'.repeat(40))).toBeNull();
    });
    it('odrzuca 41 znaków', () => {
      const err = validatePatientId('A'.repeat(41));
      expect(err).toMatch(/maksymalnie 40/);
    });
  });

  describe('dozwolone znaki', () => {
    it.each([
      'P-00123',
      '2025/045',
      'pat_001',
      'ABC-123_XY/9',
      '0001',
      'abcDEF',
    ])('akceptuje "%s"', (value) => {
      expect(validatePatientId(value)).toBeNull();
    });

    it('trimuje wartość przed walidacją', () => {
      expect(validatePatientId('  P-00123  ')).toBeNull();
    });
  });

  describe('niedozwolone znaki', () => {
    it.each([
      'P 00123',         // spacja
      'P.00123',         // kropka
      'P,00123',         // przecinek
      'P#00123',         // hash
      'P@00123',         // @
      'Łukasz',          // polskie litery niedozwolone w ID
      'P+1',             // plus
      '<script>',        // HTML
      'P\\123',          // backslash
    ])('odrzuca "%s"', (value) => {
      const err = validatePatientId(value);
      expect(err).toMatch(/Dozwolone są tylko litery, cyfry/);
    });
  });

  it('regex PATIENT_ID_RE jest spójny z walidatorem', () => {
    expect(PATIENT_ID_RE.test('P-00123')).toBe(true);
    expect(PATIENT_ID_RE.test('P 00123')).toBe(false);
    expect(PATIENT_ID_RE.test('Łukasz')).toBe(false);
  });
});
