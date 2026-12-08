/**
 * MySkinCode × BM Clinic — CHF Fluid Retention & Decompensation Risk Engine
 *
 * Evaluates longitudinal morning (T_AM, post-wake) and evening (T_PM, pre-sleep)
 * limb/waist volumetric scans + optional body weight to estimate early risk of
 * chronic heart failure (CHF) decompensation and flag unilateral asymmetry (DVT guard).
 *
 * Clinical note: Volume/percentage thresholds (beyond ESC body-weight criteria >= 2.0 kg / 72h)
 * are working MVP parameters intended for prospective clinical calibration under EU MDR (SaMD).
 */

export type ChfBodyZone =
  | 'calf_left'
  | 'calf_right'
  | 'waist'
  | 'thigh_left'
  | 'thigh_right';

export type ChfScanSlot = 'morning' | 'midday' | 'evening';

export interface ChfScanSample {
  id: string;
  timestamp: string;
  zone: ChfBodyZone;
  slot: ChfScanSlot;
  volumeMl: number;
  circumferenceCm?: number;
  weightKg?: number;
}

export type ChfRiskLevel = 'insufficient_data' | 'green' | 'yellow' | 'red';

export interface ChfRiskAssessment {
  riskLevel: ChfRiskLevel;
  riskLabelPl: string;
  bilateralCalvesAvailable: boolean;
  daysTracked: number;
  baselineMorningVolumeMl: number | null;
  latestMorningVolumeMl: number | null;
  latestEveningVolumeMl: number | null;
  morningCumulationMl: number | null;
  morningCumulationPct: number | null;
  consecutiveElevatedMornings: number;
  overnightResolutionPct: number | null;
  consecutiveLowResolutionNights: number;
  diurnalGainMl: number | null;
  diurnalGainPct: number | null;
  waistDeltaMl: number | null;
  waistDeltaPct: number | null;
  asymmetryPct: number | null;
  unilateralAsymmetryFlag: boolean;
  asymmetrySidePl: 'lewa' | 'prawa' | null;
  weightDelta24hKg: number | null;
  weightDelta72hKg: number | null;
  triggersPl: string[];
  clinicalSummaryPl: string;
  recommendedActionPl: string;
  mdrDisclaimerPl: string;
}

export interface AutomatedScannerConcept {
  id: 'seated_footrest' | 'standing_scale_column';
  titlePl: string;
  posturePl: string;
  sensorsPl: string;
  bestForPl: string;
  safetyNotePl: string;
}

export const AUTOMATED_SCANNER_CONCEPTS: AutomatedScannerConcept[] = [
  {
    id: 'seated_footrest',
    titlePl: 'Stacja siedząca „podnóżek” (podudzia i kostki)',
    posturePl: 'Pacjent siedzi na krześle, kolana ~90°, stopy na prowadnicach (rozstaw 22–25 cm)',
    sensorsPl: 'Półotwarta ramka 3–4 kamer RGB-D/ToF lub 1-osiowy wózek po niskim łuku (skan 1–3 s)',
    bestForPl: 'Pacjenci z niewydolnością krążenia, osoby starsze — bez schylania i ryzyka zawrotów głowy',
    safetyNotePl: 'Brak 6-osiowego ramienia przy ciele, bezkontaktowy pomiar, łatwiejsza zgodność MDR/ISO',
  },
  {
    id: 'standing_scale_column',
    titlePl: 'Platforma stojąca z wagą + kolumną Z (podudzia + talia nad biodrami)',
    posturePl: 'Pacjent stoi na wadze z uchwytem stabilizującym dłonie, skan talii na końcu wydechu',
    sensorsPl: 'Waga (masa ciała / BIA) + zmotoryzowana oś Z z aktywnym stereo IR+RGB',
    bestForPl: 'Pełny bilans retencji (ml podudzi + pas nad grzebieniem biodrowym + Δkg wg ESC)',
    safetyNotePl: 'Wymaga stabilnego podparcia dla pacjentów z hipotonią ortostatyczną',
  },
];

const DAY_MS = 24 * 60 * 60 * 1000;

interface DailyCalfSummary {
  dayKey: string;
  morningLeftMl?: number;
  morningRightMl?: number;
  eveningLeftMl?: number;
  eveningRightMl?: number;
  morningCombinedMl: number | null;
  eveningCombinedMl: number | null;
  isBilateralMorning: boolean;
  isBilateralEvening: boolean;
}

function toDayKey(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso.slice(0, 10);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function round1(v: number): number {
  return Math.round(v * 10) / 10;
}

function median(values: number[]): number {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
}

/**
 * Computes CHF decompensation risk metrics from longitudinal morning/evening scans.
 */
export function evaluateChfFluidRisk(samples: ChfScanSample[]): ChfRiskAssessment {
  const mdrDisclaimerPl =
    'Moduł wsparcia decyzji (MVP do walidacji klinicznej MDR/SaMD) — nie modyfikuj samodzielnie dawek diuretyków bez planu lekarza prowadzącego.';

  const valid = [...samples]
    .filter((s) => Number.isFinite(s.volumeMl) && s.volumeMl > 0)
    .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());

  // Group calf readings per calendar day
  const dayMap = new Map<string, DailyCalfSummary>();
  for (const s of valid) {
    if (s.zone !== 'calf_left' && s.zone !== 'calf_right') continue;
    const key = toDayKey(s.timestamp);
    const existing: DailyCalfSummary = dayMap.get(key) ?? {
      dayKey: key,
      morningCombinedMl: null,
      eveningCombinedMl: null,
      isBilateralMorning: false,
      isBilateralEvening: false,
    };

    if (s.slot === 'morning') {
      if (s.zone === 'calf_left') existing.morningLeftMl = s.volumeMl;
      if (s.zone === 'calf_right') existing.morningRightMl = s.volumeMl;
    } else if (s.slot === 'evening') {
      if (s.zone === 'calf_left') existing.eveningLeftMl = s.volumeMl;
      if (s.zone === 'calf_right') existing.eveningRightMl = s.volumeMl;
    }
    dayMap.set(key, existing);
  }

  const days = Array.from(dayMap.values()).sort((a, b) => a.dayKey.localeCompare(b.dayKey));
  const bilateralCalvesAvailable = days.some(
    (d) =>
      (d.morningLeftMl !== undefined && d.morningRightMl !== undefined) ||
      (d.eveningLeftMl !== undefined && d.eveningRightMl !== undefined),
  );

  // Normalize each day's combined calf volume consistently (bilateral sum when available, else single calf)
  for (const d of days) {
    if (d.morningLeftMl !== undefined && d.morningRightMl !== undefined) {
      d.morningCombinedMl = Math.round(d.morningLeftMl + d.morningRightMl);
      d.isBilateralMorning = true;
    } else if (!bilateralCalvesAvailable) {
      const single = d.morningRightMl ?? d.morningLeftMl;
      d.morningCombinedMl = single !== undefined ? Math.round(single) : null;
    } else if (d.morningRightMl !== undefined || d.morningLeftMl !== undefined) {
      // Scale single leg x2 only as fallback if other days are bilateral
      const single = d.morningRightMl ?? d.morningLeftMl ?? 0;
      d.morningCombinedMl = Math.round(single * 2);
    }

    if (d.eveningLeftMl !== undefined && d.eveningRightMl !== undefined) {
      d.eveningCombinedMl = Math.round(d.eveningLeftMl + d.eveningRightMl);
      d.isBilateralEvening = true;
    } else if (!bilateralCalvesAvailable) {
      const single = d.eveningRightMl ?? d.eveningLeftMl;
      d.eveningCombinedMl = single !== undefined ? Math.round(single) : null;
    } else if (d.eveningRightMl !== undefined || d.eveningLeftMl !== undefined) {
      const single = d.eveningRightMl ?? d.eveningLeftMl ?? 0;
      d.eveningCombinedMl = Math.round(single * 2);
    }
  }

  // Morning baseline from earliest prior calibration mornings (never diluting latest morning into baseline)
  const morningDays = days.filter((d) => d.morningCombinedMl !== null);
  const calibrationMornings =
    morningDays.length <= 1
      ? morningDays
      : morningDays.length <= 3
        ? [morningDays[0]]
        : morningDays.slice(0, Math.min(3, morningDays.length - 1));
  const baselineMorningVolumeMl =
    calibrationMornings.length > 0
      ? Math.round(median(calibrationMornings.map((d) => d.morningCombinedMl as number)))
      : null;

  const latestMorningDay = morningDays.length > 0 ? morningDays[morningDays.length - 1] : null;
  const latestMorningVolumeMl = latestMorningDay?.morningCombinedMl ?? null;

  const eveningDays = days.filter((d) => d.eveningCombinedMl !== null);
  const latestEveningDay = eveningDays.length > 0 ? eveningDays[eveningDays.length - 1] : null;
  const latestEveningVolumeMl = latestEveningDay?.eveningCombinedMl ?? null;

  // 1. Morning cumulation ΔV_AM
  let morningCumulationMl: number | null = null;
  let morningCumulationPct: number | null = null;
  if (baselineMorningVolumeMl !== null && latestMorningVolumeMl !== null) {
    morningCumulationMl = Math.round(latestMorningVolumeMl - baselineMorningVolumeMl);
    morningCumulationPct = round1((morningCumulationMl / Math.max(1, baselineMorningVolumeMl)) * 100);
  }

  // Consecutive elevated mornings (>= +3% vs baseline)
  let consecutiveElevatedMornings = 0;
  if (baselineMorningVolumeMl !== null) {
    for (let i = morningDays.length - 1; i >= 0; i--) {
      const v = morningDays[i].morningCombinedMl as number;
      const pct = ((v - baselineMorningVolumeMl) / Math.max(1, baselineMorningVolumeMl)) * 100;
      if (pct >= 3.0) consecutiveElevatedMornings++;
      else break;
    }
  }

  // 2. Overnight resolution R_noc across consecutive evening -> next morning pairs
  const overnightResolutions: number[] = [];
  if (baselineMorningVolumeMl !== null) {
    for (let i = 1; i < days.length; i++) {
      const prevEvening = days[i - 1].eveningCombinedMl;
      const currMorning = days[i].morningCombinedMl;
      if (prevEvening !== null && currMorning !== null) {
        const eveningExcess = Math.max(prevEvening - baselineMorningVolumeMl, 50);
        const drop = prevEvening - currMorning;
        const rNoc = Math.max(-50, Math.min(120, (drop / eveningExcess) * 100));
        overnightResolutions.push(round1(rNoc));
      }
    }
  }
  const overnightResolutionPct =
    overnightResolutions.length > 0 ? overnightResolutions[overnightResolutions.length - 1] : null;

  let consecutiveLowResolutionNights = 0;
  for (let i = overnightResolutions.length - 1; i >= 0; i--) {
    if (overnightResolutions[i] < 50) consecutiveLowResolutionNights++;
    else break;
  }

  let consecutiveCriticalResolutionNights = 0;
  for (let i = overnightResolutions.length - 1; i >= 0; i--) {
    if (overnightResolutions[i] < 30) consecutiveCriticalResolutionNights++;
    else break;
  }

  // 3. Same-day diurnal gain ΔV_dzień
  let diurnalGainMl: number | null = null;
  let diurnalGainPct: number | null = null;
  if (latestMorningVolumeMl !== null && latestEveningVolumeMl !== null) {
    diurnalGainMl = Math.round(latestEveningVolumeMl - latestMorningVolumeMl);
    diurnalGainPct = round1((diurnalGainMl / Math.max(1, latestMorningVolumeMl)) * 100);
  }

  // 4. Waist (supra-iliac) central retention ΔV_talia
  const waistReadings = valid.filter((s) => s.zone === 'waist');
  const waistBaseline =
    waistReadings.find((s) => s.slot === 'morning') ?? (waistReadings.length > 0 ? waistReadings[0] : null);
  const waistLatest = waistReadings.length >= 2 ? waistReadings[waistReadings.length - 1] : null;
  const waistDeltaMl =
    waistBaseline && waistLatest ? Math.round(waistLatest.volumeMl - waistBaseline.volumeMl) : null;
  const waistDeltaPct =
    waistBaseline && waistLatest
      ? round1(((waistLatest.volumeMl - waistBaseline.volumeMl) / Math.max(1, waistBaseline.volumeMl)) * 100)
      : null;

  // 5. Bilateral asymmetry guard (DVT differential)
  let asymmetryPct: number | null = null;
  let asymmetrySidePl: 'lewa' | 'prawa' | null = null;
  for (let i = days.length - 1; i >= 0; i--) {
    const d = days[i];
    const pair =
      d.eveningLeftMl !== undefined && d.eveningRightMl !== undefined
        ? [d.eveningLeftMl, d.eveningRightMl]
        : d.morningLeftMl !== undefined && d.morningRightMl !== undefined
          ? [d.morningLeftMl, d.morningRightMl]
          : null;
    if (pair) {
      const [left, right] = pair;
      const minSide = Math.max(1, Math.min(left, right));
      asymmetryPct = round1((Math.abs(left - right) / minSide) * 100);
      asymmetrySidePl = left > right ? 'lewa' : right > left ? 'prawa' : null;
      break;
    }
  }
  const unilateralAsymmetryFlag = asymmetryPct !== null && asymmetryPct >= 8.0;

  // 6. Optional body weight deltas (ESC CHF guideline: >= 2.0 kg in 72h or >= 1.0 kg in 24h)
  const weightSamples = valid.filter(
    (s) => typeof s.weightKg === 'number' && Number.isFinite(s.weightKg) && s.weightKg > 20,
  );
  let weightDelta24hKg: number | null = null;
  let weightDelta72hKg: number | null = null;
  if (weightSamples.length >= 2) {
    const latestW = weightSamples[weightSamples.length - 1];
    const latestTs = new Date(latestW.timestamp).getTime();

    const ref24 = [...weightSamples]
      .reverse()
      .find((s) => latestTs - new Date(s.timestamp).getTime() >= 0.5 * DAY_MS && latestTs - new Date(s.timestamp).getTime() <= 1.5 * DAY_MS);
    if (ref24) {
      weightDelta24hKg = round1((latestW.weightKg as number) - (ref24.weightKg as number));
    }

    const window72 = weightSamples.filter(
      (s) => latestTs - new Date(s.timestamp).getTime() <= 3.5 * DAY_MS && s.id !== latestW.id,
    );
    if (window72.length > 0) {
      const minW72 = Math.min(...window72.map((s) => s.weightKg as number));
      weightDelta72hKg = round1((latestW.weightKg as number) - minW72);
    }
  }

  // Insufficient data check
  if (
    morningDays.length === 0 &&
    eveningDays.length === 0 &&
    weightSamples.length < 2 &&
    waistDeltaPct === null
  ) {
    return {
      riskLevel: 'insufficient_data',
      riskLabelPl: 'Zbieranie bazy referencyjnej (T_AM / T_PM)',
      bilateralCalvesAvailable,
      daysTracked: days.length,
      baselineMorningVolumeMl,
      latestMorningVolumeMl,
      latestEveningVolumeMl,
      morningCumulationMl,
      morningCumulationPct,
      consecutiveElevatedMornings,
      overnightResolutionPct,
      consecutiveLowResolutionNights,
      diurnalGainMl,
      diurnalGainPct,
      waistDeltaMl,
      waistDeltaPct,
      asymmetryPct,
      unilateralAsymmetryFlag,
      asymmetrySidePl,
      weightDelta24hKg,
      weightDelta72hKg,
      triggersPl: [],
      clinicalSummaryPl:
        'Wykonaj skan podudzi zaraz po przebudzeniu (Rano) i przed spoczynkiem wieczornym (Wieczór), aby uruchomić ocenę ryzyka zaostrzenia CHF.',
      recommendedActionPl:
        'Zeskanuj obie łydki (L i P) rano jako bazę — pierwsze 3–5 poranków buduje indywidualny profil ewolemii.',
      mdrDisclaimerPl,
    };
  }

  // Evaluate triggers (Red -> Yellow -> Green)
  const redTriggers: string[] = [];
  const yellowTriggers: string[] = [];

  const volumeAbsRedThresholdMl = bilateralCalvesAvailable ? 250 : 140;
  const volumeAbsYellowThresholdMl = bilateralCalvesAvailable ? 100 : 60;

  if (
    morningCumulationPct !== null &&
    morningCumulationMl !== null &&
    (morningCumulationPct >= 6.0 || morningCumulationMl >= volumeAbsRedThresholdMl) &&
    (consecutiveElevatedMornings >= 2 || days.length <= 2)
  ) {
    redTriggers.push(
      `Kumulacja poranna podudzi +${morningCumulationPct}% (+${morningCumulationMl} ml) powyżej bazy`,
    );
  } else if (
    morningCumulationPct !== null &&
    morningCumulationMl !== null &&
    (morningCumulationPct >= 3.0 || morningCumulationMl >= volumeAbsYellowThresholdMl)
  ) {
    yellowTriggers.push(
      `Rosnący poziom poranny +${morningCumulationPct}% (+${morningCumulationMl} ml; ${consecutiveElevatedMornings} kol. poranki)`,
    );
  }

  if (consecutiveCriticalResolutionNights >= 2 || (overnightResolutionPct !== null && overnightResolutionPct < 30)) {
    redTriggers.push(`Bardzo słaba nocna rezolucja obrzęku (R_noc = ${overnightResolutionPct}%)`);
  } else if (overnightResolutionPct !== null && overnightResolutionPct < 50) {
    yellowTriggers.push(`Obniżona nocna rezolucja obrzęku (R_noc = ${overnightResolutionPct}%)`);
  }

  if (weightDelta72hKg !== null && weightDelta72hKg >= 2.0) {
    redTriggers.push(`Przyrost masy ciała +${weightDelta72hKg} kg w 72 h (kryterium ESC ≥ 2,0 kg)`);
  } else if (weightDelta24hKg !== null && weightDelta24hKg >= 1.0) {
    yellowTriggers.push(`Szybki przyrost masy ciała +${weightDelta24hKg} kg w 24 h`);
  } else if (weightDelta72hKg !== null && weightDelta72hKg >= 1.0) {
    yellowTriggers.push(`Wzrost masy ciała +${weightDelta72hKg} kg w 72 h`);
  }

  if (diurnalGainPct !== null && diurnalGainPct >= 6.0) {
    yellowTriggers.push(`Wysoki dobowy przyrost grawitacyjny (+${diurnalGainPct}% / +${diurnalGainMl} ml)`);
  }

  if (waistDeltaPct !== null && waistDeltaPct >= 4.0) {
    yellowTriggers.push(`Równoległa retencja w pasie nad biodrami (+${waistDeltaPct}% / +${waistDeltaMl} ml)`);
  }

  let riskLevel: ChfRiskLevel = 'green';
  let riskLabelPl = 'ZIELONY · Stan stabilny';
  let clinicalSummaryPl =
    'Brak cech postępującej kumulacji płynów między pomiarami porannymi i wieczornymi.';
  let recommendedActionPl =
    'Kontynuuj regularne pomiary zaraz po przebudzeniu i przed spoczynkiem wieczornym.';

  if (redTriggers.length > 0) {
    riskLevel = 'red';
    riskLabelPl = 'CZERWONY · Wysokie ryzyko zaostrzenia CHF';
    clinicalSummaryPl =
      'Wykryto istotną retencję płynów nieustępującą po nocy i/lub przyrost masy ciała przekraczający próg alarmowy.';
    recommendedActionPl =
      'Pilnie skontaktuj się z lekarzem prowadzącym lub poradnią niewydolności serca (oceń duszność wysiłkową i orthopnoea).';
  } else if (yellowTriggers.length > 0) {
    riskLevel = 'yellow';
    riskLabelPl = 'ŻÓŁTY · Wczesny trend retencji płynów';
    clinicalSummaryPl =
      'Obserwowany jest wczesny trend zatrzymywania wody lub wolniejsze ustępowanie obrzęku przez noc.';
    recommendedActionPl =
      'Zwiększ czujność: powtórz pomiar rano i wieczorem, sprawdź masę ciała, podaż sodu/płynów i rozważ telekonsultację.';
  } else if (morningDays.length === 0 || (eveningDays.length === 0 && morningDays.length < 2)) {
    riskLevel = 'insufficient_data';
    riskLabelPl = 'Częściowa baza — dodaj drugi pomiar (Rano + Wieczór)';
    clinicalSummaryPl =
      'Zapisano początkowy pomiar. Do wyliczenia nocnej rezolucji (R_noc) i trendu porannego potrzebna jest para Rano → Wieczór → następne Rano.';
    recommendedActionPl =
      'Wykonaj kolejny skan przed spoczynkiem wieczornym (lub jutro rano po przebudzeniu) w tej samej pozycji.';
  }

  const triggersPl = [...redTriggers, ...yellowTriggers];
  if (unilateralAsymmetryFlag && asymmetryPct !== null) {
    triggersPl.unshift(
      `Uwaga różnicowa: asymetria podudzi ${asymmetryPct}% (większa strona: ${asymmetrySidePl ?? 'jednostronnie'}) — wyklucz przyczynę naczyniową / DVT`,
    );
  }

  return {
    riskLevel,
    riskLabelPl,
    bilateralCalvesAvailable,
    daysTracked: days.length,
    baselineMorningVolumeMl,
    latestMorningVolumeMl,
    latestEveningVolumeMl,
    morningCumulationMl,
    morningCumulationPct,
    consecutiveElevatedMornings,
    overnightResolutionPct,
    consecutiveLowResolutionNights,
    diurnalGainMl,
    diurnalGainPct,
    waistDeltaMl,
    waistDeltaPct,
    asymmetryPct,
    unilateralAsymmetryFlag,
    asymmetrySidePl,
    weightDelta24hKg,
    weightDelta72hKg,
    triggersPl,
    clinicalSummaryPl,
    recommendedActionPl,
    mdrDisclaimerPl,
  };
}
