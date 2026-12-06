/**
 * BM Clinic — Flebologia Master Brief 1.0
 * Wersjonowany model pytań i priorytetowych reguł bezpieczeństwa (F01 + F04 + F07).
 * STATUS: PROPOZYCJA WDROŻENIOWA DO ZATWIERDZENIA PRZEZ LEKARZA PRZED PUBLIKACJĄ.
 */

export const CLINICAL_RULES_VERSION = '1.0.0-draft-2026-12-06';
export const CLINICAL_APPROVAL_STATUS = 'Wymaga zatwierdzenia klinicznego przez lekarza przed publikacją';

export type EntrySegment = 'estetyczny' | 'objawowy' | 'pilny';

export type ConcernId =
  | 'pajaczki'
  | 'zylaki'
  | 'ciezkosc'
  | 'obrzeki'
  | 'bol'
  | 'zakrzepica';

export type LimbSide = 'lewa' | 'prawa' | 'obie' | 'nie_wiem';
export type LimbView = 'przod' | 'tyl';
export type LimbZone = 'udo' | 'dol_podkolanowy' | 'lydka' | 'kostka_stopa';

export interface SymptomLocation {
  side: LimbSide;
  view: LimbView;
  zones: LimbZone[];
}

export interface QuestionOption {
  id: string;
  label: string;
  helper?: string;
  isNeutralEscape?: boolean;
}

export interface Question {
  id: string;
  version: string;
  text: string;
  helperText?: string;
  multiSelect?: boolean;
  appliesToConcerns: ConcernId[] | 'ALL';
  privacyNotice?: string;
  options: QuestionOption[];
}

export type AnswersMap = Record<string, string[]>;

export type SafetyUrgencyLevel =
  | 'EMERGENCY_112'
  | 'URGENT_SAME_DAY'
  | 'ROUTINE_CONSULTATION';

export interface SafetyRuleResult {
  ruleId: string;
  level: SafetyUrgencyLevel;
  priority: number;
  version: string;
  approvalStatus: string;
  headline: string;
  message: string;
  actionInstruction: string;
  caveat: string;
  suppressSalesCta: boolean;
}

export interface VisitSummary {
  generatedAt: string;
  rulesVersion: string;
  approvalStatus: string;
  selectedConcerns: Array<{ id: ConcernId; label: string }>;
  location: SymptomLocation;
  reportedFacts: Array<{ question: string; answerLabels: string[] }>;
  safetyEvaluation: SafetyRuleResult;
  patientQuestionsNote: string;
  nonDiagnosticDisclaimer: string;
}

export interface ConcernDefinition {
  id: ConcernId;
  label: string;
  questionSubtitle: string;
  segment: EntrySegment;
  patientPhrases: string[];
  positionSide: 'left' | 'right';
}

export const CONCERN_DEFINITIONS: ConcernDefinition[] = [
  {
    id: 'pajaczki',
    label: 'Pajączki',
    questionSubtitle: 'Drobne czerwone, fioletowe lub sine naczynka pod skórą',
    segment: 'estetyczny',
    patientPhrases: ['sine pajączki', 'popękane naczynka', 'widoczne żyłki na udach'],
    positionSide: 'left',
  },
  {
    id: 'zylaki',
    label: 'Żylaki',
    questionSubtitle: 'Poszerzone, kręte lub uwypuklone żyły na nodze',
    segment: 'estetyczny',
    patientPhrases: ['wystające żyły', 'powrózki żylne', 'guzki żylne na łydce'],
    positionSide: 'left',
  },
  {
    id: 'ciezkosc',
    label: 'Ciężkość',
    questionSubtitle: 'Uczucie ołowianych, zmęczonych nóg lub rozpierania',
    segment: 'objawowy',
    patientPhrases: ['ciężkie nogi wieczorem', 'uczucie rozpierania łydek', 'zmęczone nogi po staniu'],
    positionSide: 'left',
  },
  {
    id: 'obrzeki',
    label: 'Obrzęki',
    questionSubtitle: 'Puchnięcie kostek, stóp lub łydek (np. ślad po skarpetce)',
    segment: 'objawowy',
    patientPhrases: ['puchną mi nogi', 'spuchnięte kostki', 'grube łydki pod koniec dnia'],
    positionSide: 'right',
  },
  {
    id: 'bol',
    label: 'Ból',
    questionSubtitle: 'Pieczenie, tkliwość, kurcze nocne lub ból łydki',
    segment: 'objawowy',
    patientPhrases: ['ból jednej nogi', 'pieczenie żył', 'nocne kurcze łydek'],
    positionSide: 'right',
  },
  {
    id: 'zakrzepica',
    label: 'Zakrzepica?',
    questionSubtitle: 'Obawa przed zakrzepicą lub nagły jednostronny objaw',
    segment: 'pilny',
    patientPhrases: ['boję się zakrzepicy', 'nagły obrzęk jednej nogi', 'czy to zakrzepica'],
    positionSide: 'right',
  },
];

export const LIMB_ZONE_LABELS: Record<LimbZone, string> = {
  udo: 'Udo',
  dol_podkolanowy: 'Dół podkolanowy',
  lydka: 'Łydka',
  kostka_stopa: 'Kostka i stopa',
};

export const LIMB_SIDE_LABELS: Record<LimbSide, string> = {
  lewa: 'Lewa kończyna',
  prawa: 'Prawa kończyna',
  obie: 'Obie kończyny',
  nie_wiem: 'Trudno określić / nie wiem',
};

/**
 * Zestaw pytań warunkowych F01 — jedno zagadnienie na ekran, zawsze z opcją „nie wiem” / „nie dotyczy”.
 */
export const FLEBOLOGIA_QUESTIONS: Question[] = [
  {
    id: 'q_red_flags_systemic',
    version: CLINICAL_RULES_VERSION,
    text: 'Czy w tej chwili występuje którykolwiek z poniższych nagłych objawów ogólnych?',
    helperText: 'Pytanie bezpieczeństwa wyświetlane priorytetowo niezależnie od wybranej ścieżki.',
    multiSelect: true,
    appliesToConcerns: 'ALL',
    options: [
      { id: 'brak_alarmowych', label: 'Nie — żaden z poniższych objawów nie występuje' },
      { id: 'dusznosc', label: 'Nagła duszność lub trudność w złapaniu tchu' },
      { id: 'bol_w_klatce', label: 'Ból lub ucisk w klatce piersiowej' },
      { id: 'omdlenie', label: 'Zasłabnięcie, omdlenie lub zawroty głowy' },
      { id: 'krwioplucie', label: 'Krwioplucie (odkrztuszanie krwi)' },
      { id: 'krwawienie_z_zylaka', label: 'Aktywne krwawienie z pękniętego żylaka' },
      { id: 'nie_wiem', label: 'Nie wiem / trudno ocenić', isNeutralEscape: true },
    ],
  },
  {
    id: 'q_onset_and_laterality',
    version: CLINICAL_RULES_VERSION,
    text: 'Jak zaczęły się dolegliwości lub zmiany i czy dotyczą jednej nogi?',
    helperText: 'Nagły początek jednostronnego bólu lub obrzęku wymaga pilniejszej oceny niż zmiany wielomiesięczne.',
    multiSelect: false,
    appliesToConcerns: 'ALL',
    options: [
      { id: 'nagly_jedna_noga', label: 'Nagle (w ciągu godzin lub kilku dni) — wyraźnie w jednej nodze' },
      { id: 'nagly_obie_nogi', label: 'Nagle — w obu nogach jednocześnie' },
      { id: 'stopniowy_jedna', label: 'Stopniowo (tygodnie, miesiące lub lata) — głównie jedna noga' },
      { id: 'stopniowy_obie', label: 'Stopniowo (miesiące lub lata) — obie nogi' },
      { id: 'nie_wiem', label: 'Nie wiem', isNeutralEscape: true },
      { id: 'nie_dotyczy', label: 'Nie dotyczy (wyłącznie drobna zmiana wyglądu skóry)', isNeutralEscape: true },
    ],
  },
  {
    id: 'q_daily_pattern',
    version: CLINICAL_RULES_VERSION,
    text: 'Jak objawy zmieniają się w ciągu dnia oraz po odpoczynku z uniesionymi nogami?',
    helperText: 'Pomaga uporządkować wywiad, choć sama pora dnia nie rozstrzyga przyczyny.',
    multiSelect: false,
    appliesToConcerns: ['ciezkosc', 'obrzeki', 'bol', 'zylaki'],
    options: [
      { id: 'nasilenie_wieczorem_ulga_uniesienie', label: 'Nasilają się wieczorem lub po długim staniu/siedzeniu i maleją po uniesieniu nóg' },
      { id: 'obecne_od_rana', label: 'Są wyraźne już rano zaraz po przebudzeniu i utrzymują się cały dzień' },
      { id: 'tylko_w_ruchu', label: 'Pojawiają się głównie podczas chodzenia lub wysiłku fizycznego' },
      { id: 'stale_bez_zaleznosci', label: 'Są stałe, niezależnie od pory dnia i pozycji' },
      { id: 'nie_wiem', label: 'Nie wiem', isNeutralEscape: true },
      { id: 'nie_dotyczy', label: 'Nie dotyczy — brak dolegliwości odczuwalnych', isNeutralEscape: true },
    ],
  },
  {
    id: 'q_vascular_appearance',
    version: CLINICAL_RULES_VERSION,
    text: 'Co najbardziej zwraca Twoją uwagę na skórze nóg?',
    helperText: 'Wygląd naczyń sam w sobie nie oznacza choroby wymagającej zabiegu — pomaga dobrać zakres badania.',
    multiSelect: true,
    appliesToConcerns: ['pajaczki', 'zylaki', 'obrzeki'],
    options: [
      { id: 'drobne_pajaczki', label: 'Drobne czerwone, fioletowe lub sine pajączki (teleangiektazje)' },
      { id: 'zyly_siatkowate', label: 'Prześwitujące zielonkawo-niebieskie żyły pod skórą' },
      { id: 'wypukle_zylaki', label: 'Wypukłe, wyczuwalne pod palcem poszerzone żyły' },
      { id: 'przebarwienia_stwardnienie', label: 'Brązowawe przebarwienia w okolicy kostki, zaczerwienienie lub stwardnienie skóry' },
      { id: 'trudno_okreslic_wyglad', label: 'Ogólna niezadowolenie z wyglądu lub obwodu łydek' },
      { id: 'nie_wiem', label: 'Nie wiem', isNeutralEscape: true },
      { id: 'nie_dotyczy', label: 'Nie dotyczy', isNeutralEscape: true },
    ],
  },
  {
    id: 'q_thrombosis_context',
    version: CLINICAL_RULES_VERSION,
    text: 'Czy występuje u Ciebie którykolwiek z czynników sprzyjających zakrzepicy?',
    helperText: 'Odpowiedź jest dobrowolna i służy wyłącznie przygotowaniu podsumowania na wizytę.',
    privacyNotice:
      'Prywatność (Sekcja 9): Twoje odpowiedzi przetwarzane są wyłącznie lokalnie w pamięci tej karty przeglądarki. Nie wysyłamy ich do systemów reklamowych ani zewnętrznych baz.',
    multiSelect: true,
    appliesToConcerns: ['zakrzepica', 'obrzeki', 'bol'],
    options: [
      { id: 'brak_czynnikow', label: 'Brak poniższych czynników' },
      { id: 'unieruchomienie_operacja_lot', label: 'Niedawny zabieg operacyjny, gips/unieruchomienie kończyny lub wielogodzinna podróż' },
      { id: 'przebyta_zakrzepica', label: 'Przebyta w przeszłości zakrzepica żylna lub zatorowość płucna' },
      { id: 'ciaza_polog_hormony', label: 'Ciąża, połóg lub stosowanie terapii hormonalnej' },
      { id: 'tkliwosc_cieplo_zaczerwienienie', label: 'Łydka jest wyraźnie cieplejsza, napięta lub bolesna przy ucisku' },
      { id: 'nie_wiem', label: 'Nie wiem', isNeutralEscape: true },
      { id: 'nie_dotyczy', label: 'Wolę omówić to bezpośrednio z lekarzem w gabinecie', isNeutralEscape: true },
    ],
  },
  {
    id: 'q_prior_history',
    version: CLINICAL_RULES_VERSION,
    text: 'Czy wcześniej wykonywano już badanie USG Doppler lub zabiegi na żyłach nóg?',
    multiSelect: false,
    appliesToConcerns: 'ALL',
    options: [
      { id: 'nigdy', label: 'Nie — to będzie pierwsza ocena flebologiczna' },
      { id: 'tylko_usg', label: 'Tak — wykonywano wcześniej USG Doppler żył' },
      { id: 'po_skleroterapii_laserze', label: 'Tak — przebyto już skleroterapię, laser lub operację żylaków' },
      { id: 'nosze_ucisk', label: 'Stosowano wyroby uciskowe lub leki flebotropowe' },
      { id: 'nie_wiem', label: 'Nie pamiętam / nie wiem', isNeutralEscape: true },
      { id: 'nie_dotyczy', label: 'Nie dotyczy', isNeutralEscape: true },
    ],
  },
];

export function getQuestionsForConcerns(selectedConcerns: ConcernId[]): Question[] {
  const active = selectedConcerns.length > 0 ? selectedConcerns : (['pajaczki'] as ConcernId[]);
  return FLEBOLOGIA_QUESTIONS.filter((q) => {
    if (q.appliesToConcerns === 'ALL') return true;
    return q.appliesToConcerns.some((c) => active.includes(c));
  });
}

/**
 * Priorytetowy silnik bezpieczeństwa F04 — działa w każdej ze ścieżek i wygasza sprzedaż przy alarmie.
 */
export function evaluateFlebologiaSafety(
  answers: AnswersMap,
  selectedConcerns: ConcernId[]
): SafetyRuleResult {
  const redFlags = new Set(answers['q_red_flags_systemic'] || []);
  const onset = new Set(answers['q_onset_and_laterality'] || []);
  const skin = new Set(answers['q_vascular_appearance'] || []);
  const risk = new Set(answers['q_thrombosis_context'] || []);

  // Reguła 1 (Najwyższy priorytet): Objawy zagrożenia zatorowością płucną lub krwotokiem -> 112 / 999
  if (
    redFlags.has('dusznosc') ||
    redFlags.has('bol_w_klatce') ||
    redFlags.has('omdlenie') ||
    redFlags.has('krwioplucie') ||
    redFlags.has('krwawienie_z_zylaka')
  ) {
    return {
      ruleId: 'SR-F04-112',
      level: 'EMERGENCY_112',
      priority: 1,
      version: CLINICAL_RULES_VERSION,
      approvalStatus: CLINICAL_APPROVAL_STATUS,
      headline: 'Wymagana natychmiastowa pomoc ratunkowa (112 / 999)',
      message:
        'Zgłoszone objawy (nagła duszność, ból w klatce piersiowej, zasłabnięcie, krwioplucie lub aktywne krwawienie z żylaka) wymagają bezzwłocznej oceny ratunkowej, a nie planowej wizyty ambulatoryjnej.',
      actionInstruction:
        'Zadzwoń natychmiast pod numer alarmowy 112 lub 999 albo udaj się na najbliższy Szpitalny Oddział Ratunkowy (przy krwawieniu z żylaka unieś kończynę i zastosuj jałowy ucisk miejscowy).',
      caveat:
        'Aplikacja informacyjna nie stawia diagnozy i nie zastępuje badania ratunkowego. W tym trybie celowo wyłączono wszystkie opcje zakupowe i rezerwacji planowej.',
      suppressSalesCta: true,
    };
  }

  // Reguła 2: Podejrzenie świeżej zakrzepicy żył głębokich / pilnego stanu naczyniowego -> ocena tego samego dnia
  const acuteUnilateral = onset.has('nagly_jedna_noga');
  const hotTenderCalf = risk.has('tkliwosc_cieplo_zaczerwienienie');
  const dvtPathWithRisk =
    selectedConcerns.includes('zakrzepica') &&
    (acuteUnilateral ||
      hotTenderCalf ||
      risk.has('unieruchomienie_operacja_lot') ||
      risk.has('przebyta_zakrzepica') ||
      risk.has('ciaza_polog_hormony'));

  if (acuteUnilateral || hotTenderCalf || dvtPathWithRisk) {
    return {
      ruleId: 'SR-F04-DVT-SAME-DAY',
      level: 'URGENT_SAME_DAY',
      priority: 2,
      version: CLINICAL_RULES_VERSION,
      approvalStatus: CLINICAL_APPROVAL_STATUS,
      headline: 'Wskazana pilna ocena lekarska tego samego dnia',
      message:
        'Nowy, nagły jednostronny obrzęk lub ból kończyny dolnej (zwłaszcza z tkliwością łydki lub czynnikami ryzyka) wymaga pilnego badania lekarskiego w celu wykluczenia zakrzepicy żył głębokich.',
      actionInstruction:
        'Skontaktuj się pilnie z lekarzem lub izbą przyjęć / SOR tego samego dnia, aby ocenić wskazania do badania klinicznego, skali prawdopodobieństwa, oznaczenia D-dimeru oraz badania USG Duplex.',
      caveat:
        'Ważne: brak typowych objawów nie wyklucza zakrzepicy, a krótka ankieta internetowa ani ograniczony skan nie mogą jej wykluczyć. Do czasu badania unikaj intensywnego masowania bolesnej łydki.',
      suppressSalesCta: true,
    };
  }

  // Reguła 3: Zmiany troficzne skóry okolicy kostki -> planowa, ale nieodkładana konsultacja z pełnym USG Duplex
  if (skin.has('przebarwienia_stwardnienie')) {
    return {
      ruleId: 'SR-F04-TROPHIC-CONSULT',
      level: 'ROUTINE_CONSULTATION',
      priority: 3,
      version: CLINICAL_RULES_VERSION,
      approvalStatus: CLINICAL_APPROVAL_STATUS,
      headline: 'Wskazana konsultacja lekarska z pełnym badaniem USG Duplex Doppler',
      message:
        'Przebarwienia lub stwardnienie skóry w okolicy kostki mogą towarzyszyć przewlekłej niewydolności żylnej lub innym schorzeniom skóry i tkanki podskórnej — warto zaplanować pełną diagnostykę u lekarza.',
      actionInstruction:
        'Umów planową konsultację flebologiczną z badaniem USG Duplex Doppler i zabierz ze sobą dotychczasową dokumentację medyczną.',
      caveat:
        'Podsumowanie porządkuje wywiad przed wizytą i nie stanowi rozpoznania medycznego ani kwalifikacji do zabiegu.',
      suppressSalesCta: false,
    };
  }

  // Reguła domyślna: Spokojna ścieżka edukacyjna i przygotowanie do konsultacji
  return {
    ruleId: 'SR-F01-STANDARD',
    level: 'ROUTINE_CONSULTATION',
    priority: 10,
    version: CLINICAL_RULES_VERSION,
    approvalStatus: CLINICAL_APPROVAL_STATUS,
    headline: 'Brak zgłoszonych sygnałów ratunkowych — gotowe podsumowanie na konsultację',
    message:
      'Twoje odpowiedzi nie zawierają wybranych kryteriów natychmiastowego alarmu, ale pamiętaj, że brak typowych objawów nie wyklucza schorzeń naczyniowych. Poniżej znajdziesz uporządkowany opis do pokazania lekarzowi.',
    actionInstruction:
      'Podczas spokojnej konsultacji lekarz zbierze pełny wywiad, zbada kończyny i dobierze adekwatny zakres badania USG Doppler.',
    caveat:
      'Aplikacja nie stawia diagnozy i nie kwalifikuje samodzielnie do zabiegu. Wygląd nóg sam w sobie nie oznacza choroby wymagającej leczenia.',
    suppressSalesCta: false,
  };
}

export function buildVisitSummary(params: {
  selectedConcerns: ConcernId[];
  location: SymptomLocation;
  answers: AnswersMap;
  patientQuestionsNote: string;
}): VisitSummary {
  const activeConcerns = CONCERN_DEFINITIONS.filter((c) =>
    params.selectedConcerns.includes(c.id)
  ).map((c) => ({ id: c.id, label: c.label }));

  const questions = getQuestionsForConcerns(params.selectedConcerns);
  const reportedFacts = questions
    .map((q) => {
      const selectedIds = params.answers[q.id] || [];
      if (selectedIds.length === 0) return null;
      const answerLabels = q.options
        .filter((o) => selectedIds.includes(o.id))
        .map((o) => o.label);
      return { question: q.text, answerLabels };
    })
    .filter((x): x is { question: string; answerLabels: string[] } => Boolean(x));

  const safetyEvaluation = evaluateFlebologiaSafety(params.answers, params.selectedConcerns);

  return {
    generatedAt: new Date().toISOString(),
    rulesVersion: CLINICAL_RULES_VERSION,
    approvalStatus: CLINICAL_APPROVAL_STATUS,
    selectedConcerns: activeConcerns,
    location: params.location,
    reportedFacts,
    safetyEvaluation,
    patientQuestionsNote: params.patientQuestionsNote.trim(),
    nonDiagnosticDisclaimer:
      'Dokument pomocniczy wygenerowany lokalnie przez pacjenta przed wizytą w BM Clinic. Zawiera wyłącznie subiektywne odpowiedzi pacjenta i nie stanowi rozpoznania lekarskiego, wykluczenia zakrzepicy ani kwalifikacji do zabiegu.',
  };
}
