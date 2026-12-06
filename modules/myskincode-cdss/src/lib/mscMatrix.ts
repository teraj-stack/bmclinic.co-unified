/**
 * MSC-MATRIX — MySkinCode clinical coding system.
 *
 * Historyczna specyfikacja (V1) z dokumentu "System kodowania MSC" definiowała
 * 4 fenotypy i 3 stopnie zaawansowania:
 *
 *   Format: MSC-[FENOTYP]-[STOPIEŃ]
 *   Fenotypy: SEB (Seborrheic) / XER (Xerosis) / VAS (Vascular) / AGE (Ageing 40+)
 *   Stopnie:  G1 (defekt powierzchowny) / G2 (strukturalny) / G3 (utrwalony)
 *
 * V2 rozszerza katalog do dziewięciu fenotypów (po dodaniu 5 klas klinicznych
 * w supportedSkinTypes) i dokłada stopień G0 dla stanów bez defektu (skóra
 * normalna, stabilna przebudowa pozabiegowa).
 *
 * Ten moduł to JEDNO źródło prawdy dla kodów MSC — używany przez:
 *   - system prompt AI (wymusza zwracanie kodu obok skinType)
 *   - UI label layer (skinAnalysisPresentation.mscCodeLabels)
 *   - tRPC payload skinAnalysisResult
 *   - audit log (photoQualityAuditEntries dostaje kod jako etykietę)
 *   - multi-fenotyp notacja: PRIMARY/SECONDARY łączy dwa kody w jednym stringu,
 *     np. MSC-SEB-G2/VAS-G1 dla skóry łojotokowej z komponentą naczyniową.
 *
 * Decyzje projektowe (patrz MSC-MATRIX-V2-DESIGN.md w outputs):
 *   - Fenotypy nowe (OIL/MIX/NOR/CIC/REM) mają łacińskie nazwy (Oleosus /
 *     Mixta / Normalis / Cicatrix / Remodeled) dla spójności językowej z V1.
 *   - G0 dla NOR i REM pozwala komunikować „skóra w równowadze" bez
 *     sugerowania defektu; G1-G3 pozostają bez zmian semantycznych.
 *   - Multi-fenotyp jest WYPADKOWY, nie substytucyjny — pacjentka z MSC-SEB-G2
 *     MA również swoją dominującą klasyfikację SEB i dodatkową VAS-G1 wskazując
 *     na współistniejący czynnik klinicznie istotny dla doboru protokołu.
 */

import type { SupportedSkinType } from "./skinAnalysisConfig";
import type { ObservedCharacteristicKey } from "./hiTechDeviceCatalog";

// ---------------------------------------------------------------------------
// Fenotypy
// ---------------------------------------------------------------------------

export const MSC_PHENOTYPE_CODES = [
  "SEB",
  "XER",
  "VAS",
  "AGE",
  "OIL",
  "MIX",
  "NOR",
  "CIC",
  "REM",
] as const;

export type MscPhenotypeCode = (typeof MSC_PHENOTYPE_CODES)[number];

export type MscPhenotypeDescriptor = {
  code: MscPhenotypeCode;
  /** Łacińska / anglojęzyczna nazwa tradycyjna — utrzymujemy autentyczność V1. */
  latinName: string;
  /** Polski label widoczny dla pacjentki i profesjonalistki. */
  plLabel: string;
  /** Krótki opis kliniczny. */
  plSummary: string;
  /** Przynajmniej jeden `supportedSkinType` który mapuje się na ten fenotyp. */
  skinTypeAliases: readonly SupportedSkinType[];
  /** Informacja czy fenotyp akceptuje G0 (zdrowy / stabilny) w swojej domenie. */
  allowsGradeZero: boolean;
};

export const MSC_PHENOTYPE_CATALOG: Record<MscPhenotypeCode, MscPhenotypeDescriptor> = {
  // ----- V1 -----
  SEB: {
    code: "SEB",
    latinName: "Seborrheic",
    plLabel: "Łojotokowa",
    plSummary:
      "Skóra oporna, łojotokowa — sebum z komponentą zapalną, drobne złuszczanie w strefach łojotokowych.",
    skinTypeAliases: ["seborrhoeic"],
    allowsGradeZero: false,
  },
  XER: {
    code: "XER",
    latinName: "Xerosis",
    plLabel: "Sucha",
    plSummary:
      "Skóra sucha z uszkodzoną barierą hydrolipidową (BHL) — matowość, szorstkość, napięcie po myciu.",
    skinTypeAliases: ["dry"],
    allowsGradeZero: false,
  },
  VAS: {
    code: "VAS",
    latinName: "Vascularis",
    plLabel: "Naczynkowo-reaktywna",
    plSummary:
      "Skóra naczynkowo-reaktywna — rumień, flushing, telangiektazje, nadwrażliwość bariery.",
    skinTypeAliases: ["vascular_reactive"],
    allowsGradeZero: false,
  },
  AGE: {
    code: "AGE",
    latinName: "Ageing 40+",
    plLabel: "Dojrzała / opadająca",
    plSummary:
      "Cera 40+ z dyschromiami, opadająca (ptoza), utrata jędrności, nierówny koloryt starzeniowy.",
    skinTypeAliases: ["mature_sagging"],
    allowsGradeZero: false,
  },

  // ----- V2 (nowe) -----
  OIL: {
    code: "OIL",
    latinName: "Oleosus",
    plLabel: "Tłusta",
    plSummary:
      "Cera tłusta (Oleosus) — nadmiar sebum, rozszerzone pory w strefie T bez dominującej komponenty zapalnej (odróżnienie od SEB).",
    skinTypeAliases: ["oily"],
    allowsGradeZero: false,
  },
  MIX: {
    code: "MIX",
    latinName: "Mixta",
    plLabel: "Mieszana",
    plSummary:
      "Cera mieszana (Mixta) — strefa T tłusta, policzki suche lub neutralne. Wymaga pielęgnacji strefowej.",
    skinTypeAliases: ["combination"],
    allowsGradeZero: false,
  },
  NOR: {
    code: "NOR",
    latinName: "Normalis",
    plLabel: "Normalna",
    plSummary:
      "Cera normalna (Normalis) — bariera w równowadze, bez dominujących defektów. Priorytetem jest utrzymanie i fotoprotekcja.",
    skinTypeAliases: ["normal"],
    allowsGradeZero: true,
  },
  CIC: {
    code: "CIC",
    latinName: "Cicatrix",
    plLabel: "Z bliznami",
    plSummary:
      "Skóra z bliznami (Cicatrix) — trwałe defekty architektoniczne: atroficzne potrądzikowe (boxcar, ice-pick, rolling), hipertroficzne, pozabiegowe.",
    skinTypeAliases: ["scarred"],
    allowsGradeZero: false,
  },
  REM: {
    code: "REM",
    latinName: "Remodeled",
    plLabel: "Przebudowana",
    plSummary:
      "Skóra przebudowana (Remodeled) po serii zabiegów gabinetowych (laser frakcyjny, RF mikroigłowa, peelingi medyczne). W fazie utrzymania — wymaga łagodnej pielęgnacji podtrzymującej, bez agresywnych aktywów.",
    skinTypeAliases: ["remodeled"],
    allowsGradeZero: true,
  },
};

// ---------------------------------------------------------------------------
// Stopnie (grades)
// ---------------------------------------------------------------------------

export const MSC_GRADES = ["G0", "G1", "G2", "G3"] as const;
export type MscGrade = (typeof MSC_GRADES)[number];

export type MscGradeDescriptor = {
  grade: MscGrade;
  plLabel: string;
  plSummary: string;
};

export const MSC_GRADE_CATALOG: Record<MscGrade, MscGradeDescriptor> = {
  G0: {
    grade: "G0",
    plLabel: "Równowaga / utrzymanie",
    plSummary:
      "Profil bariery bez defektu (NOR) albo stabilna faza po zabiegach (REM). Priorytetem jest podtrzymanie efektu.",
  },
  G1: {
    grade: "G1",
    plLabel: "Defekt powierzchowny / Łagodny",
    plSummary:
      "Zmiany ograniczone do naskórka. Bariera zachowana. Pielęgnacja domowa jest wystarczająca; zabiegi gabinetowe są opcją etapową.",
  },
  G2: {
    grade: "G2",
    plLabel: "Defekt strukturalny / Umiarkowany",
    plSummary:
      "Zmiany obejmują bariery lub warstwę brodawkowatą skóry właściwej. Protokół łączony: pielęgnacja + ukierunkowane zabiegi hi-tech.",
  },
  G3: {
    grade: "G3",
    plLabel: "Defekt utrwalony / Oporny",
    plSummary:
      "Zmiany głębokie, wymagają przebudowy macierzy lub SMAS. Etapowy plan zabiegowy z okresem przygotowawczym i fazą konsolidacji.",
  },
};

// ---------------------------------------------------------------------------
// Encoder: observedCharacteristics → grade
// ---------------------------------------------------------------------------

/**
 * Heurystyka mapująca sygnały AI (skinType + observedCharacteristics) na
 * stopień G0-G3. Jest to REFERENCYJNY encoder — profesjonalistka może
 * nadpisać grade ręcznie w panelu, bo ocena na zdjęciu to sygnał
 * pomocniczy, nie ostateczna kwalifikacja medyczna.
 *
 * Zasady:
 *   - Fenotypy z allowsGradeZero=true (NOR, REM) mogą zostać z G0, gdy brak
 *     istotnych cech obserwowanych.
 *   - Gdy występuje przynajmniej jedna cecha `high` severity → G3.
 *   - Gdy dominują cechy `medium` (>=2) albo obecne są cechy bariery
 *     (barrier_impairment / dehydration_signs) o severity medium → G2.
 *   - Pozostałe przypadki → G1.
 */
export function inferMscGradeFromCharacteristics(input: {
  phenotype: MscPhenotypeCode;
  characteristics: ReadonlyArray<{
    key: ObservedCharacteristicKey;
    severity: "low" | "medium" | "high";
  }>;
}): MscGrade {
  const { phenotype, characteristics } = input;

  if (characteristics.length === 0) {
    return MSC_PHENOTYPE_CATALOG[phenotype].allowsGradeZero ? "G0" : "G1";
  }

  const severityCounts = {
    high: 0,
    medium: 0,
    low: 0,
  };
  const barrierKeys = new Set<string>([
    "barrier_impairment",
    "dehydration_signs",
    "dry_patches",
  ]);
  let barrierMediumPresent = false;

  for (const c of characteristics) {
    severityCounts[c.severity]++;
    if (c.severity !== "low" && barrierKeys.has(c.key)) {
      barrierMediumPresent = true;
    }
  }

  if (severityCounts.high >= 1) return "G3";
  if (severityCounts.medium >= 2 || barrierMediumPresent) return "G2";

  // Dla NOR/REM brak wysokich/średnich sygnałów = stan równowagi.
  if (
    MSC_PHENOTYPE_CATALOG[phenotype].allowsGradeZero &&
    severityCounts.medium === 0 &&
    severityCounts.high === 0
  ) {
    return "G0";
  }

  return "G1";
}

// ---------------------------------------------------------------------------
// Code assembly / parsing / formatting
// ---------------------------------------------------------------------------

export type MscCodeComponent = {
  phenotype: MscPhenotypeCode;
  grade: MscGrade;
};

/** Pełen kod z kontekstem primary + secondary dla multi-fenotypu. */
export type MscCodeSpec = {
  primary: MscCodeComponent;
  /** Opcjonalny drugi fenotyp współistniejący (np. VAS-G1 przy SEB-G2). */
  secondary?: MscCodeComponent;
};

/**
 * Sformatuj kod MSC do wyświetlenia: "MSC-SEB-G2" albo "MSC-SEB-G2/VAS-G1".
 * Primary idzie pierwszy, secondary jest oddzielony ukośnikiem bez spacji.
 */
export function formatMscCode(spec: MscCodeSpec): string {
  const primary = `MSC-${spec.primary.phenotype}-${spec.primary.grade}`;
  if (!spec.secondary) return primary;
  return `${primary}/${spec.secondary.phenotype}-${spec.secondary.grade}`;
}

const PHENOTYPE_PATTERN = MSC_PHENOTYPE_CODES.join("|");
const GRADE_PATTERN = MSC_GRADES.join("|");
const SINGLE_CODE = `MSC-(${PHENOTYPE_PATTERN})-(${GRADE_PATTERN})`;
const SECONDARY_CODE = `(${PHENOTYPE_PATTERN})-(${GRADE_PATTERN})`;
const FULL_MSC_CODE_REGEX = new RegExp(
  `^${SINGLE_CODE}(?:/${SECONDARY_CODE})?$`,
  "i"
);

/**
 * Zparsuj string kodu MSC. Akceptuje obie formy (pojedynczy i multi-fenotyp).
 * Zwraca null dla niepoprawnych kodów — caller decyduje co pokazać.
 */
export function parseMscCode(raw: string): MscCodeSpec | null {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim().toUpperCase();
  const match = FULL_MSC_CODE_REGEX.exec(trimmed);
  if (!match) return null;

  const primary: MscCodeComponent = {
    phenotype: match[1] as MscPhenotypeCode,
    grade: match[2] as MscGrade,
  };

  if (match[3] && match[4]) {
    return {
      primary,
      secondary: {
        phenotype: match[3] as MscPhenotypeCode,
        grade: match[4] as MscGrade,
      },
    };
  }

  return { primary };
}

/**
 * Zmapuj `supportedSkinType` na fenotyp MSC. Każdy `supportedSkinType` ma
 * DOKŁADNIE jeden matching fenotyp (aliasy nie są odwracalne jeden-do-wielu).
 */
export function resolvePhenotypeFromSkinType(
  skinType: SupportedSkinType
): MscPhenotypeCode | null {
  for (const code of MSC_PHENOTYPE_CODES) {
    if (MSC_PHENOTYPE_CATALOG[code].skinTypeAliases.includes(skinType)) {
      return code;
    }
  }
  return null;
}

/**
 * Zbuduj kod MSC z wyniku analizy AI.
 *
 * Zasada odwrotna do parseMscCode — buduje primary z skinType + grade
 * wywnioskowanego z observedCharacteristics. Secondary (jeśli podane) jest
 * ustalane manualnie przez profesjonalistkę albo przez heurystykę post-AI
 * (np. gdy skinType=seborrhoeic ale widoczna silna reaktywność naczyniowa
 * → secondary = VAS-G1). Ten moduł nie wylicza secondary automatycznie —
 * to decyzja kliniczna, która zostaje na warstwie UI / eksperta.
 */
export function buildMscCodeFromAnalysis(input: {
  skinType: SupportedSkinType;
  characteristics: ReadonlyArray<{
    key: ObservedCharacteristicKey;
    severity: "low" | "medium" | "high";
  }>;
  secondary?: MscCodeComponent;
}): MscCodeSpec | null {
  const phenotype = resolvePhenotypeFromSkinType(input.skinType);
  if (!phenotype) return null;
  const grade = inferMscGradeFromCharacteristics({
    phenotype,
    characteristics: input.characteristics,
  });
  return { primary: { phenotype, grade }, secondary: input.secondary };
}

/**
 * Budowa patient-facing opisu kodu — używana na patient portal,
 * np. "Twój obecny kod: MSC-SEB-G2 — Łojotokowa, defekt strukturalny".
 */
export function describeMscCodeForPatient(spec: MscCodeSpec): string {
  const parts: string[] = [];
  const primary = MSC_PHENOTYPE_CATALOG[spec.primary.phenotype];
  const primaryGrade = MSC_GRADE_CATALOG[spec.primary.grade];
  parts.push(`${formatMscCode(spec)} — ${primary.plLabel}, ${primaryGrade.plLabel.toLowerCase()}`);

  if (spec.secondary) {
    const sec = MSC_PHENOTYPE_CATALOG[spec.secondary.phenotype];
    const secGrade = MSC_GRADE_CATALOG[spec.secondary.grade];
    parts.push(`współistniejący czynnik: ${sec.plLabel} (${secGrade.plLabel.toLowerCase()})`);
  }

  return parts.join(" · ");
}

// Eksportowane dla testów + admin panel (CMS dla MSC-MATRIX).
export const __internal = {
  FULL_MSC_CODE_REGEX,
};
