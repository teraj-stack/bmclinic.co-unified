import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

// Verify via tsx / TypeScript compilation + direct import via node --experimental-strip-types
import {
  CONCERN_DEFINITIONS,
  FLEBOLOGIA_QUESTIONS,
  getQuestionsForConcerns,
  evaluateFlebologiaSafety,
  buildVisitSummary,
} from '../config/clinical/flebologiaRules.ts';
import {
  FLEBOLOGIA_SEO_SUBPAGES,
  FLEBOLOGIA_PROCEDURES,
} from '../content/flebologia/flebologiaContent.ts';

test('1. Wszystkie 6 wejść „W czym możemy pomóc?” istnieje i rozdziela układ 3 lewo / 3 prawo', () => {
  assert.equal(CONCERN_DEFINITIONS.length, 6);
  const ids = CONCERN_DEFINITIONS.map((c) => c.id);
  assert.deepEqual(ids, ['pajaczki', 'zylaki', 'ciezkosc', 'obrzeki', 'bol', 'zakrzepica']);
  assert.equal(CONCERN_DEFINITIONS.filter((c) => c.positionSide === 'left').length, 3);
  assert.equal(CONCERN_DEFINITIONS.filter((c) => c.positionSide === 'right').length, 3);
});

test('2. Każde pytanie F01 zawiera neutralną opcję ucieczki („nie wiem” / „nie dotyczy”)', () => {
  for (const q of FLEBOLOGIA_QUESTIONS) {
    const hasEscape = q.options.some((o) => o.isNeutralEscape);
    assert.ok(hasEscape, `Pytanie ${q.id} musi posiadać opcję „nie wiem” lub „nie dotyczy”`);
  }
});

test('3. Reguła alarmowa 112/999 działa w każdej ścieżce (np. „pajączki”) i blokuje CTA sprzedażowe', () => {
  for (const symptom of ['dusznosc', 'bol_w_klatce', 'omdlenie', 'krwioplucie', 'krwawienie_z_zylaka']) {
    const res = evaluateFlebologiaSafety(
      { q_red_flags_systemic: [symptom] },
      ['pajaczki']
    );
    assert.equal(res.level, 'EMERGENCY_112');
    assert.equal(res.suppressSalesCta, true);
    assert.match(res.actionInstruction, /112/);
  }
});

test('4. Nagły jednostronny ból/obrzęk uruchamia pilną ocenę tego samego dnia bez CTA sprzedażowego', () => {
  const res = evaluateFlebologiaSafety(
    {
      q_red_flags_systemic: ['brak_alarmowych'],
      q_onset_and_laterality: ['nagly_jedna_noga'],
    },
    ['obrzeki']
  );
  assert.equal(res.level, 'URGENT_SAME_DAY');
  assert.equal(res.suppressSalesCta, true);
});

test('5. Spokojny wywiad estetyczny/objawowy generuje nienarzucający diagnozy raport F07', () => {
  const summary = buildVisitSummary({
    selectedConcerns: ['pajaczki', 'ciezkosc'],
    location: { side: 'lewa', view: 'tyl', zones: ['lydka', 'dol_podkolanowy'] },
    answers: {
      q_red_flags_systemic: ['brak_alarmowych'],
      q_onset_and_laterality: ['stopniowy_obie'],
      q_daily_pattern: ['nasilenie_wieczorem_ulga_uniesienie'],
    },
    patientQuestionsNote: 'Czy przed zabiegiem na pajączki wykonamy USG?',
  });

  assert.equal(summary.safetyEvaluation.level, 'ROUTINE_CONSULTATION');
  assert.equal(summary.safetyEvaluation.suppressSalesCta, false);
  assert.match(summary.nonDiagnosticDisclaimer, /nie stanowi rozpoznania lekarskiego/i);
  assert.equal(summary.reportedFacts.length, 3);
});

test('6. Wszystkie 9 dedykowanych podstron SEO/AEO z Sekcji 6 oraz 4 karty procedur F06 są kompletne', () => {
  const expectedSlugs = [
    'zylaki',
    'pajaczki',
    'obrzek-nog',
    'ciezkie-nogi',
    'bol-nog',
    'zakrzepica',
    'usg-doppler',
    'zabiegi',
    'przygotowanie-do-wizyty',
  ];
  assert.deepEqual(Object.keys(FLEBOLOGIA_SEO_SUBPAGES).sort(), expectedSlugs.sort());
  assert.equal(FLEBOLOGIA_PROCEDURES.length, 4);

  // Check absence of marketing pixels inside FlebologiaPlatformClient
  const clientSrc = fs.readFileSync('components/patient-flow/FlebologiaPlatformClient.tsx', 'utf8');
  assert.ok(!clientSrc.includes('CampaignConversionModule'));
  assert.ok(!clientSrc.includes('trackGoogleAdsConversion'));
});
