import fs from 'node:fs';
import path from 'node:path';

export type MascotId =
  | 'peach'
  | 'flamingo'
  | 'bouquet'
  | 'bear'
  | 'hamster'
  | 'emoji'
  | 'plaster'
  | 'jadzia';
export type PlushReminderCharacter = 'bear' | 'hamster' | 'jadzia';
export type CheckInSlot = 'morning' | 'afternoon';
export type CareSpecialtyKey =
  | 'proktologia'
  | 'flebologia'
  | 'chirurgia'
  | 'medycyna-estetyczna'
  | 'rany-i-oparzenia';
export type WoundCareTaskType = 'dressing_change' | 'wound_hygiene';
export type WoundTypeKey = 'pooperacyjna' | 'trudno-gojaca' | 'oparzeniowa' | 'urazowa';
export type WoundExudateLevel = 'brak' | 'lekki' | 'umiarkowany' | 'obfity';
export type WoundEdgeRedness = 'brak' | 'lekki' | 'nasilony';
export type PatientEngagementStatus =
  | 'ACTIVE_ENGAGED'
  | 'AWAITING_TODAY_MESSAGE'
  | 'EXEMPTED_NO_NEED';

export const VALID_MASCOT_IDS: MascotId[] = [
  'peach',
  'flamingo',
  'bouquet',
  'bear',
  'hamster',
  'emoji',
  'plaster',
  'jadzia',
];

export function getDefaultMascotForSpecialty(specialty: CareSpecialtyKey): MascotId {
  switch (specialty) {
    case 'proktologia':
      return 'peach'; // Brzoskwinka (+ Miś, Chomik, Emotikona do wyboru)
    case 'flebologia':
      return 'flamingo'; // Różowy Flaming (+ Pluszowy Miś, Chomik, Emotikona do wyboru)
    case 'chirurgia':
      return 'hamster'; // Chomiczek (+ Pluszowy Miś, Plasterek, Emotikona do wyboru)
    case 'rany-i-oparzenia':
      return 'plaster'; // Plasterek — moduł prowadzenia ran pozabiegowych, trudno gojących się i oparzeniowych
    case 'medycyna-estetyczna':
    default:
      return 'bouquet'; // Bukiet kwiatów (+ Pluszowy Miś, Chomik, Emotikona do wyboru)
  }
}

export interface HealingCheckInRecord {
  id: string;
  journeyId: string;
  patientName: string;
  procedureName: string;
  specialty: CareSpecialtyKey;
  mascot: MascotId;
  dayAfterOp: number;
  slot: CheckInSlot;
  painLevel: number; // 0..5 (lewa wskazówka-wąs zegara: 0..2 góra 11:30/10:00, 3..5 dół 8:00..6:30)
  worryLevel: number; // 0..5 (prawa wskazówka-wąs zegara: niepokój i dyskomfort gojenia)
  discomfortLevel: number; // 0..5
  extraPainMeds: boolean; // objective indicator beyond 5-day standard plan
  dressingChanged?: boolean;
  woundHygieneDone?: boolean;
  patientNote: string;
  triggeredLoop: boolean;
  createdAt: string;
}

export interface CarePhoneFollowUp {
  id: string;
  journeyId: string;
  patientName: string;
  dateKey: string; // YYYY-MM-DD
  slot: CheckInSlot; // morning | afternoon
  calledBy: string;
  reliefNote: string;
  completedAt: string;
}

export interface WoundHygieneLogRecord {
  id: string;
  journeyId: string;
  patientName: string;
  specialty: CareSpecialtyKey;
  mascot: PlushReminderCharacter;
  taskType: WoundCareTaskType;
  dateKey: string;
  note: string;
  completedAt: string;
}

export interface WoundPhotoEntryRecord {
  id: string;
  journeyId: string;
  patientName: string;
  phone: string;
  woundType: WoundTypeKey;
  dayNumber: number;
  exudate: WoundExudateLevel;
  redness: WoundEdgeRedness;
  feverOrChills: boolean;
  activeDressing: string;
  photoDataUrl: string;
  patientNote: string;
  urgentAlert: boolean;
  slaTargetHours: number;
  doctorFeedback?: string;
  doctorDressingUpdate?: string;
  reviewedBy?: string;
  reviewedAt?: string;
  createdAt: string;
}

export interface PatientJourneyRecord {
  id: string;
  patientCode: string;
  displayName: string;
  phone: string;
  specialty: CareSpecialtyKey;
  procedureName: string;
  procedureDate: string;
  dayAfterOp: number;
  mascot: MascotId;
  mandatoryContactRequired: boolean;
  contactExemptedByPatientChoice: boolean;
  contactExemptionNote: string;
  contactExemptedAt?: string;
  inEscalatedCareLoop: boolean;
  escalationReason: string;
  morningCallTodayDone: boolean;
  afternoonCallTodayDone: boolean;
  morningMessageTodayDone?: boolean;
  afternoonMessageTodayDone?: boolean;
  engagementStatus?: PatientEngagementStatus;
  dressingChangedToday?: boolean;
  woundHygieneDoneToday?: boolean;
  latestPainLevel?: number;
  latestWorryLevel?: number;
  lastCheckInAt: string;
}

interface Baza2State {
  updatedAt: string;
  journeys: PatientJourneyRecord[];
  checkIns: HealingCheckInRecord[];
  phoneCalls: CarePhoneFollowUp[];
  woundCareLogs: WoundHygieneLogRecord[];
  woundPhotos?: WoundPhotoEntryRecord[];
}

const DATA_FILE = path.join(process.cwd(), 'data', 'baza2-healing-care.json');

function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function createSeedState(): Baza2State {
  const now = Date.now();
  const iso = (msAgo: number) => new Date(now - msAgo).toISOString();
  const tKey = todayKey();
  return {
    updatedAt: new Date(now).toISOString(),
    journeys: [
      {
        id: 'jrn-prokto-01',
        patientCode: 'BM-PROKTO-104',
        displayName: 'Pani Marta (Dzień 2 po zabiegu LHP)',
        phone: '+48 602 *** 418',
        specialty: 'proktologia',
        procedureName: 'Laserowa plastyka hemoroidów LHP',
        procedureDate: iso(86400000 * 2),
        dayAfterOp: 2,
        mascot: 'peach',
        mandatoryContactRequired: true,
        contactExemptedByPatientChoice: false,
        contactExemptionNote: '',
        inEscalatedCareLoop: true,
        escalationReason:
          'Włączono Pętlę Wzmożonej Opieki: opuszczona wskazówka niepokoju (3/5), dodatkowa tabletka ponad plan 5-dniowy',
        morningCallTodayDone: true,
        afternoonCallTodayDone: false,
        lastCheckInAt: iso(3600000 * 2),
      },
      {
        id: 'jrn-flebo-01',
        patientCode: 'BM-FLEBO-201',
        displayName: 'Pani Agnieszka (Dzień 2 po laserze EVLT)',
        phone: '+48 604 *** 311',
        specialty: 'flebologia',
        procedureName: 'Laserowe zamykanie żylaków EVLT',
        procedureDate: iso(86400000 * 2),
        dayAfterOp: 2,
        mascot: 'flamingo',
        mandatoryContactRequired: true,
        contactExemptedByPatientChoice: false,
        contactExemptionNote: '',
        inEscalatedCareLoop: false,
        escalationReason: '',
        morningCallTodayDone: false,
        afternoonCallTodayDone: false,
        lastCheckInAt: iso(3600000 * 3),
      },
      {
        id: 'jrn-estetyka-01',
        patientCode: 'BM-EST-402',
        displayName: 'Pani Joanna (Dzień 2 po laserze tulowym 1927 nm)',
        phone: '+48 692 *** 550',
        specialty: 'medycyna-estetyczna',
        procedureName: 'Laser tulowy 1927 nm · Protokół MySkinCode',
        procedureDate: iso(86400000 * 2),
        dayAfterOp: 2,
        mascot: 'bouquet',
        mandatoryContactRequired: true,
        contactExemptedByPatientChoice: false,
        contactExemptionNote: '',
        inEscalatedCareLoop: false,
        escalationReason: '',
        morningCallTodayDone: false,
        afternoonCallTodayDone: false,
        lastCheckInAt: iso(3600000 * 3),
      },
      {
        id: 'jrn-chir-01',
        patientCode: 'BM-CHIR-305',
        displayName: 'Pan Michał (Dzień 3 po usunięciu znamienia)',
        phone: '+48 501 *** 744',
        specialty: 'chirurgia',
        procedureName: 'Chirurgiczne usunięcie znamienia ze szwami',
        procedureDate: iso(86400000 * 3),
        dayAfterOp: 3,
        mascot: 'hamster',
        mandatoryContactRequired: true,
        contactExemptedByPatientChoice: false,
        contactExemptionNote: '',
        inEscalatedCareLoop: false,
        escalationReason: '',
        morningCallTodayDone: false,
        afternoonCallTodayDone: false,
        lastCheckInAt: iso(3600000 * 4),
      },
    ],
    checkIns: [
      {
        id: 'chk-seed-1',
        journeyId: 'jrn-prokto-01',
        patientName: 'Pani Marta (Dzień 2 po zabiegu LHP)',
        procedureName: 'Laserowa plastyka hemoroidów LHP',
        specialty: 'proktologia',
        mascot: 'peach',
        dayAfterOp: 2,
        slot: 'morning',
        painLevel: 3,
        worryLevel: 3,
        discomfortLevel: 3,
        extraPainMeds: true,
        dressingChanged: true,
        woundHygieneDone: true,
        patientNote:
          'Trochę szczypało rano po toalecie, pluszowy miś przypomniał o letniej wodzie i gaziku, wzięłam jedną dodatkową tabletkę.',
        triggeredLoop: true,
        createdAt: iso(3600000 * 2),
      },
      {
        id: 'chk-seed-flebo-1',
        journeyId: 'jrn-flebo-01',
        patientName: 'Pani Agnieszka (Dzień 2 po laserze EVLT)',
        procedureName: 'Laserowe zamykanie żylaków EVLT',
        specialty: 'flebologia',
        mascot: 'flamingo',
        dayAfterOp: 2,
        slot: 'morning',
        painLevel: 1,
        worryLevel: 1,
        discomfortLevel: 1,
        extraPainMeds: false,
        dressingChanged: true,
        woundHygieneDone: true,
        patientNote: 'Pończocha wygodna, zrobiłam 20-minutowy spacer — wskazówki zegara na 10:10!',
        triggeredLoop: false,
        createdAt: iso(3600000 * 3),
      },
      {
        id: 'chk-seed-est-1',
        journeyId: 'jrn-estetyka-01',
        patientName: 'Pani Joanna (Dzień 2 po laserze tulowym 1927 nm)',
        procedureName: 'Laser tulowy 1927 nm · Protokół MySkinCode',
        specialty: 'medycyna-estetyczna',
        mascot: 'bouquet',
        dayAfterOp: 2,
        slot: 'morning',
        painLevel: 0,
        worryLevel: 1,
        discomfortLevel: 1,
        extraPainMeds: false,
        dressingChanged: true,
        woundHygieneDone: true,
        patientNote: 'Czuję się kwitnąco, rumień łagodnieje po kremie regenerującym.',
        triggeredLoop: false,
        createdAt: iso(3600000 * 3),
      },
    ],
    phoneCalls: [
      {
        id: 'call-seed-1',
        journeyId: 'jrn-prokto-01',
        patientName: 'Pani Marta (Dzień 2 po zabiegu LHP)',
        dateKey: tKey,
        slot: 'morning',
        calledBy: 'Milenka',
        reliefNote:
          'Uspokoiłam Panią Martę — delikatne pieczenie w 2. dobie po LHP jest zupełnie naturalne, pochwaliłam za regularną zmianę gazika z przypomnieniem misia.',
        completedAt: iso(3600000 * 1),
      },
    ],
    woundCareLogs: [
      {
        id: 'wc-seed-1',
        journeyId: 'jrn-prokto-01',
        patientName: 'Pani Marta (Dzień 2 po zabiegu LHP)',
        specialty: 'proktologia',
        mascot: 'bear',
        taskType: 'wound_hygiene',
        dateKey: tKey,
        note: 'Pluszowy Miś przypomniał o letnim prysznicu i delikatnej toalecie rany',
        completedAt: iso(3600000 * 2),
      },
      {
        id: 'wc-seed-2',
        journeyId: 'jrn-chir-01',
        patientName: 'Pan Michał (Dzień 3 po usunięciu znamienia)',
        specialty: 'chirurgia',
        mascot: 'hamster',
        taskType: 'dressing_change',
        dateKey: tKey,
        note: 'Pluszowy Chomiczek przypomniał o zmianie jałowego opatrunku nad szwami',
        completedAt: iso(3600000 * 4),
      },
    ],
  };
}

function normalizeState(raw: Baza2State): Baza2State {
  return {
    updatedAt: raw.updatedAt || new Date().toISOString(),
    journeys: (Array.isArray(raw.journeys) ? raw.journeys : []).map((j) => {
      const spec: CareSpecialtyKey = j.specialty || 'proktologia';
      const validM = VALID_MASCOT_IDS.includes(j.mascot)
        ? j.mascot
        : getDefaultMascotForSpecialty(spec);
      // Upgrade legacy default icons on flebologia/estetyka if they were from initial seed
      const upgradedMascot =
        spec === 'flebologia' && j.mascot === 'emoji'
          ? 'flamingo'
          : spec === 'medycyna-estetyczna' && j.mascot === 'hamster' && j.id === 'jrn-est-01'
            ? 'bouquet'
            : validM;
      return {
        ...j,
        specialty: spec,
        mascot: upgradedMascot,
        mandatoryContactRequired:
          typeof j.mandatoryContactRequired === 'boolean' ? j.mandatoryContactRequired : true,
        contactExemptedByPatientChoice: Boolean(j.contactExemptedByPatientChoice),
        contactExemptionNote: j.contactExemptionNote || '',
      };
    }),
    checkIns: (Array.isArray(raw.checkIns) ? raw.checkIns : []).map((c) => {
      const spec: CareSpecialtyKey = c.specialty || 'proktologia';
      return {
        ...c,
        specialty: spec,
        mascot: VALID_MASCOT_IDS.includes(c.mascot)
          ? c.mascot
          : getDefaultMascotForSpecialty(spec),
      };
    }),
    phoneCalls: Array.isArray(raw.phoneCalls) ? raw.phoneCalls : [],
    woundCareLogs: Array.isArray(raw.woundCareLogs) ? raw.woundCareLogs : [],
    woundPhotos: Array.isArray(raw.woundPhotos) ? raw.woundPhotos : [],
  };
}

function readState(): Baza2State {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')) as Baza2State;
      if (parsed && Array.isArray(parsed.journeys) && Array.isArray(parsed.checkIns)) {
        return normalizeState(parsed);
      }
    }
  } catch {}
  const seed = createSeedState();
  writeState(seed);
  return seed;
}

function writeState(state: Baza2State) {
  try {
    fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
    state.updatedAt = new Date().toISOString();
    fs.writeFileSync(DATA_FILE, JSON.stringify(state, null, 2), 'utf8');
  } catch {}
}

export function shouldTriggerEscalationLoop(input: {
  painLevel: number;
  worryLevel: number;
  discomfortLevel: number;
  extraPainMeds: boolean;
}): { triggered: boolean; reason: string } {
  const reasons: string[] = [];
  if (input.painLevel >= 3) reasons.push(`opuszczona lewa wskazówka bólu (${input.painLevel}/5)`);
  if (input.worryLevel >= 3)
    reasons.push(`opuszczona prawa wskazówka niepokoju/dyskomfortu (${input.worryLevel}/5)`);
  else if (input.discomfortLevel >= 3)
    reasons.push(`dyskomfort (${input.discomfortLevel}/5)`);
  if (input.extraPainMeds) reasons.push('dodatkowa tabletka ponad plan 5-dniowy');
  return {
    triggered: reasons.length > 0,
    reason:
      reasons.length > 0
        ? `Opuszczone wskazówki-wąsy na tarczy zegara — ${reasons.join(', ')}`
        : '',
  };
}

export function getHealingCareSnapshot() {
  const state = readState();
  const tKey = todayKey();
  const isAfternoonNow = new Date().getHours() >= 14;

  const journeys: PatientJourneyRecord[] = state.journeys.map((j) => {
    const morningCallDone = state.phoneCalls.some(
      (c) => c.journeyId === j.id && c.dateKey === tKey && c.slot === 'morning'
    );
    const afternoonCallDone = state.phoneCalls.some(
      (c) => c.journeyId === j.id && c.dateKey === tKey && c.slot === 'afternoon'
    );
    const morningMsgDone = state.checkIns.some(
      (c) => c.journeyId === j.id && c.createdAt.slice(0, 10) === tKey && c.slot === 'morning'
    );
    const afternoonMsgDone = state.checkIns.some(
      (c) => c.journeyId === j.id && c.createdAt.slice(0, 10) === tKey && c.slot === 'afternoon'
    );
    const latestCheck = state.checkIns.find((c) => c.journeyId === j.id);

    const dressingChangedToday =
      state.woundCareLogs.some(
        (w) => w.journeyId === j.id && w.dateKey === tKey && w.taskType === 'dressing_change'
      ) ||
      state.checkIns.some(
        (c) => c.journeyId === j.id && c.createdAt.slice(0, 10) === tKey && Boolean(c.dressingChanged)
      );
    const woundHygieneDoneToday =
      state.woundCareLogs.some(
        (w) => w.journeyId === j.id && w.dateKey === tKey && w.taskType === 'wound_hygiene'
      ) ||
      state.checkIns.some(
        (c) => c.journeyId === j.id && c.createdAt.slice(0, 10) === tKey && Boolean(c.woundHygieneDone)
      );

    let engagementStatus: PatientEngagementStatus = 'ACTIVE_ENGAGED';
    if (j.contactExemptedByPatientChoice) {
      engagementStatus = 'EXEMPTED_NO_NEED';
    } else if (!morningMsgDone || (isAfternoonNow && !afternoonMsgDone)) {
      engagementStatus = 'AWAITING_TODAY_MESSAGE';
    }

    return {
      ...j,
      morningCallTodayDone: morningCallDone,
      afternoonCallTodayDone: afternoonCallDone,
      morningMessageTodayDone: morningMsgDone,
      afternoonMessageTodayDone: afternoonMsgDone,
      engagementStatus,
      dressingChangedToday,
      woundHygieneDoneToday,
      latestPainLevel: latestCheck ? latestCheck.painLevel : j.inEscalatedCareLoop ? 3 : 1,
      latestWorryLevel: latestCheck ? latestCheck.worryLevel : j.inEscalatedCareLoop ? 3 : 1,
    };
  });

  const escalatedCount = journeys.filter((j) => j.inEscalatedCareLoop).length;
  const extraMedsCount = state.checkIns.filter((c) => c.extraPainMeds).length;
  const awaitingMandatoryMessageCount = journeys.filter(
    (j) => j.engagementStatus === 'AWAITING_TODAY_MESSAGE'
  ).length;
  const exemptedPatientsCount = journeys.filter(
    (j) => j.contactExemptedByPatientChoice
  ).length;
  const engagedPatientsCount = journeys.filter(
    (j) => !j.contactExemptedByPatientChoice && (j.morningMessageTodayDone || j.afternoonMessageTodayDone)
  ).length;
  const woundCareEventsTodayCount = state.woundCareLogs.filter((w) => w.dateKey === tKey).length;

  const avgWorry =
    state.checkIns.length > 0
      ? Number(
          (state.checkIns.reduce((acc, c) => acc + c.worryLevel, 0) / state.checkIns.length).toFixed(1)
        )
      : 0;

  const woundPhotos = Array.isArray(state.woundPhotos) ? state.woundPhotos : [];
  const pendingWoundReviewsCount = woundPhotos.filter((p) => !p.reviewedAt).length;

  return {
    updatedAt: state.updatedAt,
    summary: {
      totalPatients: journeys.length,
      escalatedCareLoopCount: escalatedCount,
      totalCheckIns: state.checkIns.length,
      extraPainMedsReports: extraMedsCount,
      avgWorryScore: avgWorry,
      callsTodayCount: state.phoneCalls.filter((c) => c.dateKey === tKey).length,
      awaitingMandatoryMessageCount,
      exemptedPatientsCount,
      engagedPatientsCount,
      woundCareEventsTodayCount,
      woundPhotosCount: woundPhotos.length,
      pendingWoundReviewsCount,
    },
    journeys,
    checkIns: state.checkIns.slice(0, 60),
    phoneCalls: state.phoneCalls.slice(0, 40),
    woundCareLogs: state.woundCareLogs.slice(0, 40),
    woundPhotos: woundPhotos.slice(0, 40),
  };
}

export function submitPatientCheckIn(input: {
  displayName?: string;
  phone?: string;
  specialty?: CareSpecialtyKey;
  procedureName?: string;
  dayAfterOp?: number;
  slot: CheckInSlot;
  mascot?: MascotId;
  painLevel: number;
  worryLevel: number;
  discomfortLevel?: number;
  extraPainMeds: boolean;
  dressingChanged?: boolean;
  woundHygieneDone?: boolean;
  patientNote?: string;
}) {
  const state = readState();
  const painLevel = Math.max(0, Math.min(5, Math.round(Number(input.painLevel) || 0)));
  const worryLevel = Math.max(0, Math.min(5, Math.round(Number(input.worryLevel) || 0)));
  const discomfortLevel =
    typeof input.discomfortLevel === 'number'
      ? Math.max(0, Math.min(5, Math.round(input.discomfortLevel)))
      : worryLevel;
  const extraPainMeds = Boolean(input.extraPainMeds);
  const dressingChanged = Boolean(input.dressingChanged);
  const woundHygieneDone = Boolean(input.woundHygieneDone);
  const dayAfterOp = Math.max(1, Math.min(30, Math.round(Number(input.dayAfterOp) || 2)));
  const displayName = (input.displayName || '').trim() || 'Pacjent w opiece domowej';
  const specialty: CareSpecialtyKey = input.specialty || 'proktologia';
  const chosenMascot: MascotId =
    input.mascot && VALID_MASCOT_IDS.includes(input.mascot)
      ? input.mascot
      : getDefaultMascotForSpecialty(specialty);
  const procedureName = (input.procedureName || '').trim() || 'Zabieg w BM Clinic';

  const evalLoop = shouldTriggerEscalationLoop({
    painLevel,
    worryLevel,
    discomfortLevel,
    extraPainMeds,
  });

  let journey = state.journeys.find(
    (j) => j.displayName.toLowerCase() === displayName.toLowerCase()
  );
  if (!journey) {
    journey = {
      id: `jrn-${Date.now().toString(36)}`,
      patientCode: `BM-CARE-${Math.floor(100 + Math.random() * 900)}`,
      displayName,
      phone: (input.phone || '').trim() || 'Kontakt w karcie pacjenta',
      specialty,
      procedureName,
      procedureDate: new Date(Date.now() - dayAfterOp * 86400000).toISOString(),
      dayAfterOp,
      mascot: chosenMascot,
      mandatoryContactRequired: true,
      contactExemptedByPatientChoice: false,
      contactExemptionNote: '',
      inEscalatedCareLoop: evalLoop.triggered,
      escalationReason: evalLoop.reason,
      morningCallTodayDone: false,
      afternoonCallTodayDone: false,
      lastCheckInAt: new Date().toISOString(),
    };
    state.journeys.unshift(journey);
  } else {
    journey.specialty = specialty;
    journey.mascot = chosenMascot; // Patient can change their companion at any point during the healing process!
    journey.dayAfterOp = dayAfterOp;
    journey.lastCheckInAt = new Date().toISOString();
    if (evalLoop.triggered) {
      journey.inEscalatedCareLoop = true;
      journey.escalationReason = evalLoop.reason;
    } else if (painLevel <= 1 && worryLevel <= 1 && discomfortLevel <= 1 && !extraPainMeds) {
      journey.inEscalatedCareLoop = false;
      journey.escalationReason = '';
    }
  }

  const record: HealingCheckInRecord = {
    id: `chk-${Date.now().toString(36)}`,
    journeyId: journey.id,
    patientName: journey.displayName,
    procedureName: journey.procedureName,
    specialty: journey.specialty,
    mascot: chosenMascot,
    dayAfterOp,
    slot: input.slot === 'afternoon' ? 'afternoon' : 'morning',
    painLevel,
    worryLevel,
    discomfortLevel,
    extraPainMeds,
    dressingChanged,
    woundHygieneDone,
    patientNote: (input.patientNote || '').trim().slice(0, 600),
    triggeredLoop: evalLoop.triggered,
    createdAt: new Date().toISOString(),
  };

  state.checkIns.unshift(record);
  writeState(state);

  return {
    ok: true,
    record,
    escalatedCareLoop: evalLoop.triggered,
    reassuranceMessage: evalLoop.triggered
      ? 'Wiadomość dotarła do Milenki 🩹 Widzimy opuszczone wskazówki na tarczy zegara i już włączyliśmy Pętlę Wzmożonej Opieki — Milenka zadzwoni do Ciebie osobiście (rano i po południu), żeby spokojnie wszystko omówić i przynieść Ci ulgę.'
      : 'Dziękujemy! Twoja wiadomość dotarła do Milenki 😊 Wskazówki tarczy układają się w spokojny uśmiech (10:10) — odpoczywaj wygodnie, jesteśmy cały czas obok Ciebie.',
  };
}

export function setPatientContactExemption(input: {
  journeyId: string;
  exempted: boolean;
  note?: string;
  updatedBy?: string;
}) {
  const state = readState();
  const journey = state.journeys.find((j) => j.id === input.journeyId);
  if (!journey) return null;

  journey.contactExemptedByPatientChoice = Boolean(input.exempted);
  if (journey.contactExemptedByPatientChoice) {
    const customNote = (input.note || '').trim();
    journey.contactExemptionNote =
      customNote ||
      `Pacjent nie miał potrzeby codziennej komunikacji w aplikacji — zwolniono w dokumentacji (${input.updatedBy || 'Panel BM Clinic'}) bez wpływu na standard i troskliwość opieki.`;
    journey.contactExemptedAt = new Date().toISOString();
  } else {
    journey.contactExemptionNote = '';
    journey.contactExemptedAt = undefined;
  }

  writeState(state);
  return journey;
}

export function logWoundHygieneEvent(input: {
  displayName?: string;
  specialty?: CareSpecialtyKey;
  mascot?: PlushReminderCharacter;
  taskType: WoundCareTaskType;
  note?: string;
}) {
  const state = readState();
  const displayName = (input.displayName || '').trim() || 'Pacjent w opiece domowej';
  const specialty: CareSpecialtyKey = input.specialty || 'proktologia';
  const plushMascot: PlushReminderCharacter = input.mascot === 'hamster' ? 'hamster' : input.mascot === 'jadzia' ? 'jadzia' : 'bear';
  const plushName = plushMascot === 'jadzia' ? 'Pani Jadzia (pielęgniarka opatrunkowa)' : plushMascot === 'hamster' ? 'Pluszowy Chomiczek' : 'Pluszowy Miś';
  const tKey = todayKey();

  const existingJourney = state.journeys.find(
    (j) => j.displayName.toLowerCase() === displayName.toLowerCase()
  );

  const entry: WoundHygieneLogRecord = {
    id: `wc-${Date.now().toString(36)}`,
    journeyId: existingJourney ? existingJourney.id : 'jrn-self-care',
    patientName: existingJourney ? existingJourney.displayName : displayName,
    specialty,
    mascot: plushMascot,
    taskType: input.taskType === 'dressing_change' ? 'dressing_change' : 'wound_hygiene',
    dateKey: tKey,
    note:
      (input.note || '').trim() ||
      (input.taskType === 'dressing_change'
        ? `${plushName} przypomniał o zmianie opatrunku — wykonano`
        : `${plushName} przypomniał o delikatnej toalecie rany — wykonano`),
    completedAt: new Date().toISOString(),
  };

  state.woundCareLogs.unshift(entry);
  writeState(state);
  return entry;
}

const VALID_WOUND_TYPES = new Set<WoundTypeKey>([
  'pooperacyjna',
  'trudno-gojaca',
  'oparzeniowa',
  'urazowa',
]);
const VALID_EXUDATES = new Set<WoundExudateLevel>(['brak', 'lekki', 'umiarkowany', 'obfity']);
const VALID_REDNESS = new Set<WoundEdgeRedness>(['brak', 'lekki', 'nasilony']);

const WOUND_TYPE_LABELS: Record<WoundTypeKey, string> = {
  pooperacyjna: 'Rana pooperacyjna',
  'trudno-gojaca': 'Rana trudno gojąca się',
  oparzeniowa: 'Rana oparzeniowa (prewencja blizn)',
  urazowa: 'Rana urazowa / przewlekła',
};

export function submitWoundPhotoEntry(input: {
  displayName?: string;
  phone?: string;
  woundType?: WoundTypeKey;
  dayNumber?: number;
  exudate?: WoundExudateLevel;
  redness?: WoundEdgeRedness;
  feverOrChills?: boolean;
  activeDressing?: string;
  photoDataUrl?: string;
  patientNote?: string;
}) {
  const state = readState();
  const displayName = (input.displayName || '').trim() || 'Pacjent Ambulatorium Ran';
  const phone = (input.phone || '').trim() || 'Kontakt w karcie pacjenta';
  const woundType: WoundTypeKey =
    input.woundType && VALID_WOUND_TYPES.has(input.woundType) ? input.woundType : 'pooperacyjna';
  const dayNumber = Math.max(1, Math.min(180, Math.round(Number(input.dayNumber) || 1)));
  const exudate: WoundExudateLevel =
    input.exudate && VALID_EXUDATES.has(input.exudate) ? input.exudate : 'brak';
  const redness: WoundEdgeRedness =
    input.redness && VALID_REDNESS.has(input.redness) ? input.redness : 'brak';
  const feverOrChills = Boolean(input.feverOrChills);
  const activeDressing = (input.activeDressing || '').trim().slice(0, 140) || 'Jałowy opatrunek aktywny';
  const patientNote = (input.patientNote || '').trim().slice(0, 600);
  const rawPhoto = (input.photoDataUrl || '').trim();
  const photoDataUrl =
    /^data:image\/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(rawPhoto) &&
    rawPhoto.length <= 480_000
      ? rawPhoto
      : '';

  const urgentAlert = exudate === 'obfity' || redness === 'nasilony' || feverOrChills;
  const alertReasons: string[] = [];
  if (exudate === 'obfity') alertReasons.push('obfity wysięk z rany');
  if (redness === 'nasilony') alertReasons.push('nasilone zaczerwienienie brzegów rany');
  if (feverOrChills) alertReasons.push('gorączka / dreszcze');

  let journey = state.journeys.find(
    (j) =>
      j.displayName.toLowerCase() === displayName.toLowerCase() &&
      j.specialty === 'rany-i-oparzenia'
  );
  if (!journey) {
    journey = {
      id: `jrn-ran-${Date.now().toString(36)}`,
      patientCode: `BM-RANY-${Math.floor(100 + Math.random() * 900)}`,
      displayName,
      phone,
      specialty: 'rany-i-oparzenia',
      procedureName: WOUND_TYPE_LABELS[woundType],
      procedureDate: new Date(Date.now() - dayNumber * 86400000).toISOString(),
      dayAfterOp: dayNumber,
      mascot: 'plaster',
      mandatoryContactRequired: true,
      contactExemptedByPatientChoice: false,
      contactExemptionNote: '',
      inEscalatedCareLoop: urgentAlert,
      escalationReason: urgentAlert
        ? `Pilny sygnał w module Rany i oparzenia (SLA 2–3 h): ${alertReasons.join(', ')}`
        : '',
      morningCallTodayDone: false,
      afternoonCallTodayDone: false,
      lastCheckInAt: new Date().toISOString(),
    };
    state.journeys.unshift(journey);
  } else {
    journey.dayAfterOp = dayNumber;
    journey.procedureName = WOUND_TYPE_LABELS[woundType];
    journey.lastCheckInAt = new Date().toISOString();
    if (phone !== 'Kontakt w karcie pacjenta') journey.phone = phone;
    if (urgentAlert) {
      journey.inEscalatedCareLoop = true;
      journey.escalationReason = `Pilny sygnał w module Rany i oparzenia (SLA 2–3 h): ${alertReasons.join(', ')}`;
    }
  }

  const entry: WoundPhotoEntryRecord = {
    id: `wp-${Date.now().toString(36)}`,
    journeyId: journey.id,
    patientName: journey.displayName,
    phone: journey.phone,
    woundType,
    dayNumber,
    exudate,
    redness,
    feverOrChills,
    activeDressing,
    photoDataUrl,
    patientNote,
    urgentAlert,
    slaTargetHours: 3,
    createdAt: new Date().toISOString(),
  };

  if (!Array.isArray(state.woundPhotos)) state.woundPhotos = [];
  state.woundPhotos.unshift(entry);
  if (state.woundPhotos.length > 60) {
    state.woundPhotos = state.woundPhotos.slice(0, 60);
  }
  writeState(state);

  return {
    ok: true,
    entry,
    urgentAlert,
    reassuranceMessage: urgentAlert
      ? 'Zdjęcie i pilny sygnał z karty rany trafiły priorytetowo do zespołu BM Clinic — lekarz oceni stan gojenia i skontaktuje się w ciągu 2–3 godzin. W razie gwałtownego pogorszenia zadzwoń pod +48 510 432 361.'
      : 'Dziękujemy! Zdjęcie i obserwacja rany dotarły do lekarza prowadzącego w BM Clinic. Ocenimy postęp gojenia i w razie potrzeby wdrożymy korektę opatrunku w ciągu 2–3 godzin.',
  };
}

export function reviewWoundPhotoEntry(input: {
  entryId: string;
  doctorFeedback: string;
  doctorDressingUpdate?: string;
  reviewedBy?: string;
  clearEscalation?: boolean;
}) {
  const state = readState();
  const list = Array.isArray(state.woundPhotos) ? state.woundPhotos : [];
  const entry = list.find((e) => e.id === input.entryId);
  if (!entry) return null;

  entry.doctorFeedback = (input.doctorFeedback || '').trim().slice(0, 600);
  if (typeof input.doctorDressingUpdate === 'string') {
    entry.doctorDressingUpdate = input.doctorDressingUpdate.trim().slice(0, 200);
  }
  entry.reviewedBy = (input.reviewedBy || 'dr Jan Bujok · Zespół BM Clinic').trim();
  entry.reviewedAt = new Date().toISOString();

  if (input.clearEscalation) {
    const journey = state.journeys.find((j) => j.id === entry.journeyId);
    if (journey) {
      journey.inEscalatedCareLoop = false;
      journey.escalationReason = '';
    }
  }

  writeState(state);
  return entry;
}

export function logCarePhoneFollowUp(input: {
  journeyId: string;
  slot: CheckInSlot;
  calledBy?: string;
  reliefNote?: string;
  closeEscalation?: boolean;
}) {
  const state = readState();
  const journey = state.journeys.find((j) => j.id === input.journeyId);
  if (!journey) return null;

  const entry: CarePhoneFollowUp = {
    id: `call-${Date.now().toString(36)}`,
    journeyId: journey.id,
    patientName: journey.displayName,
    dateKey: todayKey(),
    slot: input.slot === 'afternoon' ? 'afternoon' : 'morning',
    calledBy: (input.calledBy || 'Milenka').trim(),
    reliefNote:
      (input.reliefNote || '').trim() ||
      'Rozmowa telefoniczna z pacjentem — omówiono objawy i przyniesiono ulgę oraz spokój.',
    completedAt: new Date().toISOString(),
  };
  state.phoneCalls.unshift(entry);
  if (input.closeEscalation) {
    journey.inEscalatedCareLoop = false;
    journey.escalationReason = '';
  }
  writeState(state);
  return entry;
}
