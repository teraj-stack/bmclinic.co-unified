export type VeinStatus = 'prawidlowa' | 'graniczna' | 'niewydolna' | 'po-zabiegu';
export type DeepVeinStatus = 'drozna' | 'refluks' | 'zakrzepica';
export type LimbSide = 'PKD' | 'LKD';
export type LegView = 'anterior' | 'posterior';

export type VeinId =
  | 'sfj'
  | 'gsv_udo'
  | 'aasv'
  | 'gsv_podudzie'
  | 'perf_dodd'
  | 'perf_boyd'
  | 'perf_cockett'
  | 'spj'
  | 'giacomini'
  | 'ssv_gorny'
  | 'ssv_dolny'
  | 'perf_hach'
  | 'perf_may'
  | 'perf_bassi';

export interface VeinSegmentDef {
  id: VeinId;
  shortCode: string;
  name: string;
  latinName: string;
  view: LegView;
  category: 'ujscie' | 'pien' | 'perforator';
  kind: 'path' | 'node';
  /** SVG path in 0..300 x 0..400 coordinate space (PKD right leg) */
  pathD?: string;
  /** Primary anchor point in 0..300 x 0..400 coordinate space */
  cx: number;
  cy: number;
  /** Optional secondary node points (e.g. Cockett I-III) */
  extraDots?: Array<{ cx: number; cy: number }>;
  /** Label pill side for PKD (automatically mirrored for LKD) */
  labelSide: 'left' | 'right';
  /** Vertical % position for the label pill (0..100) */
  labelTopPct: number;
  patientExplain: string;
  incompetentExplain: string;
  typicalTreatment: string;
}

export interface VeinFinding {
  status: VeinStatus;
  diameterMm?: string;
  refluxSec?: string;
  note?: string;
}

export interface LimbDopplerData {
  deepCFV: DeepVeinStatus;
  deepFV: DeepVeinStatus;
  deepPOPV: DeepVeinStatus;
  veins: Partial<Record<VeinId, VeinFinding>>;
}

export interface DopplerReportState {
  patientLabel: string;
  examDate: string;
  doctorName: string;
  summaryNote: string;
  PKD: LimbDopplerData;
  LKD: LimbDopplerData;
}

export const STATUS_META: Record<
  VeinStatus,
  {
    label: string;
    shortLabel: string;
    stroke: string;
    glow: string;
    pillBg: string;
    pillBorder: string;
    pillText: string;
    dotClass: string;
  }
> = {
  prawidlowa: {
    label: 'Wydolna (prawidłowa)',
    shortLabel: 'Norma',
    stroke: '#2563eb',
    glow: 'rgba(37, 99, 235, 0.45)',
    pillBg: 'bg-white/88',
    pillBorder: 'border-blue-200/90',
    pillText: 'text-[#1e3a8a]',
    dotClass: 'bg-[#2563eb]',
  },
  graniczna: {
    label: 'Poszerzona / refluks graniczny',
    shortLabel: 'Graniczna',
    stroke: '#d97706',
    glow: 'rgba(217, 119, 6, 0.6)',
    pillBg: 'bg-amber-50/95',
    pillBorder: 'border-amber-400',
    pillText: 'text-amber-950',
    dotClass: 'bg-amber-500',
  },
  niewydolna: {
    label: 'Niewydolna (refluks > 0,5 s)',
    shortLabel: 'Niewydolna',
    stroke: '#e11d48',
    glow: 'rgba(225, 29, 72, 0.78)',
    pillBg: 'bg-rose-600',
    pillBorder: 'border-rose-200',
    pillText: 'text-white',
    dotClass: 'bg-rose-500',
  },
  'po-zabiegu': {
    label: 'Zamknięta / po zabiegu',
    shortLabel: 'Zamknięta',
    stroke: '#059669',
    glow: 'rgba(5, 150, 105, 0.5)',
    pillBg: 'bg-emerald-50/95',
    pillBorder: 'border-emerald-400',
    pillText: 'text-emerald-950',
    dotClass: 'bg-emerald-500',
  },
};

export const DEEP_STATUS_META: Record<
  DeepVeinStatus,
  { label: string; badgeClass: string }
> = {
  drozna: {
    label: 'Drożna, bez refluksu i skrzeplin',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  },
  refluks: {
    label: 'Drożna, obecny refluks głęboki',
    badgeClass: 'bg-amber-50 text-amber-900 border-amber-300',
  },
  zakrzepica: {
    label: 'Podejrzenie skrzepliny — pilna ocena',
    badgeClass: 'bg-rose-100 text-rose-900 border-rose-400',
  },
};

/**
 * Anatomiczne definicje głównych pni żylnych, ujść i perforatorów
 * w układzie współrzędnych 300 × 400 dla prawej kończyny dolnej (PKD).
 * Dla lewej kończyny (LKD) obraz oraz współrzędna X są automatycznie odbijane lustrzanie.
 */
export const VEIN_SEGMENTS: VeinSegmentDef[] = [
  // ===== WIDOK PRZEDNIO-PRZYŚRODKOWY (PKD: strona przyśrodkowa po PRAWEJ) =====
  {
    id: 'sfj',
    shortCode: 'SFJ',
    name: 'Ujście odpiszczelowo-udowe',
    latinName: 'Junctio saphenofemoralis',
    view: 'anterior',
    category: 'ujscie',
    kind: 'node',
    cx: 160,
    cy: 46,
    labelSide: 'right',
    labelTopPct: 12,
    patientExplain:
      'Główny „zawór” w pachwinie, w którym powierzchowna żyła odpiszczelowa łączy się z układem żył głębokich.',
    incompetentExplain:
      'Zastawka ujścia w pachwinie jest nieszczelna — krew cofa się z żyły głębokiej w dół nogi (refluks), napędzając poszerzanie żyły odpiszczelowej.',
    typicalTreatment: 'Kwalifikacja do laserowego zamknięcia pnia GSV (EVLT) w znieczuleniu miejscowym.',
  },
  {
    id: 'aasv',
    shortCode: 'AASV',
    name: 'Żyła odpiszczelowa przednia dodatkowa',
    latinName: 'Vena saphena accessoria anterior',
    view: 'anterior',
    category: 'pien',
    kind: 'path',
    pathD: 'M 159 49 C 145 78, 138 112, 141 148',
    cx: 141,
    cy: 102,
    labelSide: 'left',
    labelTopPct: 26,
    patientExplain:
      'Dodatkowy pień żylny biegnący z przodu uda, często bezpośrednio odpowiedzialny za widoczne żylaki przedniej i bocznej części uda.',
    incompetentExplain:
      'Krew cofa się w przednim dopływie na udzie, co wywołuje widoczne, kręte żylaki z przodu uda i w okolicy kolana — nawet gdy główna GSV jest wydolna.',
    typicalTreatment: 'Laserowe zamknięcie (EVLT) lub celowana skleroterapia piankowa pod kontrolą USG.',
  },
  {
    id: 'gsv_udo',
    shortCode: 'GSV udo',
    name: 'Żyła odpiszczelowa wielka (udo)',
    latinName: 'Vena saphena magna — segment udowy',
    view: 'anterior',
    category: 'pien',
    kind: 'path',
    pathD: 'M 160 46 C 169 80, 174 122, 166 168',
    cx: 170,
    cy: 108,
    labelSide: 'right',
    labelTopPct: 27,
    patientExplain:
      'Największa żyła powierzchowna kończyny dolnej, biegnąca po wewnętrznej stronie uda od pachwiny aż do kolana.',
    incompetentExplain:
      'Główny pień po wewnętrznej stronie uda jest niewydolny — zastawki nie domykają się i krew zalega w nodze, powodując ciężkość, obrzęki i żylaki.',
    typicalTreatment: 'Małoinwazyjna ablacja laserowa EVLT (bez cięć i hospitalizacji).',
  },
  {
    id: 'perf_dodd',
    shortCode: 'Dodd',
    name: 'Perforator Dodda',
    latinName: 'Vena perforans femoralis (Dodd)',
    view: 'anterior',
    category: 'perforator',
    kind: 'node',
    cx: 158,
    cy: 132,
    labelSide: 'left',
    labelTopPct: 40,
    patientExplain:
      'Żyła przeszywająca w dolnej części wewnętrznego uda, łącząca układ powierzchowny z żyłą głęboką.',
    incompetentExplain:
      'Nieszczelny perforator Dodda przepuszcza krew pod wyższym ciśnieniem z głębi uda na powierzchnię, tworząc żylaki nad i wokół kolana.',
    typicalTreatment: 'Laserowe zamknięcie perforatora (EVLT) lub skleroterapia piankowa pod USG.',
  },
  {
    id: 'perf_boyd',
    shortCode: 'Boyd',
    name: 'Perforator Boyda',
    latinName: 'Vena perforans paratibialis (Boyd)',
    view: 'anterior',
    category: 'perforator',
    kind: 'node',
    cx: 158,
    cy: 198,
    labelSide: 'right',
    labelTopPct: 49,
    patientExplain:
      'Perforator położony po wewnętrznej stronie łydki, ok. 10 cm poniżej szpary stawu kolanowego.',
    incompetentExplain:
      'Niewydolny perforator Boyda zasila żylaki po wewnętrznej stronie podudzia i może powodować miejscowy obrzęk lub tkliwość pod kolanem.',
    typicalTreatment: 'Celowana skleroterapia piankowa pod kontrolą USG lub termoablacja laserowa.',
  },
  {
    id: 'gsv_podudzie',
    shortCode: 'GSV łydka',
    name: 'Żyła odpiszczelowa wielka (podudzie)',
    latinName: 'Vena saphena magna — segment podudziowy',
    view: 'anterior',
    category: 'pien',
    kind: 'path',
    pathD: 'M 166 168 C 169 208, 166 268, 162 325',
    cx: 166,
    cy: 248,
    labelSide: 'left',
    labelTopPct: 62,
    patientExplain:
      'Dolny odcinek żyły odpiszczelowej biegnący po wewnętrznej stronie łydki aż do okolicy przed kostką przyśrodkową.',
    incompetentExplain:
      'Zaleganie krwi w dolnym odcinku GSV sprzyja obrzękom kostek wieczorem, nocnym skurczom i przebarwieniom skóry nad kostką.',
    typicalTreatment: 'Terapia uciskowa, skleroterapia piankowa lub EVLT odcinka podudziowego (z ochroną nerwu udowo-goleniowego).',
  },
  {
    id: 'perf_cockett',
    shortCode: 'Cockett',
    name: 'Perforatory Cocketta (I–III)',
    latinName: 'Venae perforantes tibiales posteriores',
    view: 'anterior',
    category: 'perforator',
    kind: 'node',
    cx: 155,
    cy: 288,
    extraDots: [
      { cx: 157, cy: 270 },
      { cx: 154, cy: 306 },
    ],
    labelSide: 'right',
    labelTopPct: 72,
    patientExplain:
      'Grupa kluczowych żył przeszywających nad kostką przyśrodkową (na wysokości ok. 7, 13 i 18 cm od podeszwy).',
    incompetentExplain:
      'Niewydolność perforatorów Cocketta silnie obciąża skórę wokół kostki — długotrwale zwiększa ryzyko przebarwień, stwardnień i owrzodzeń żylnych.',
    typicalTreatment: 'Skleroterapia pod kontrolą USG / laserowe zamknięcie perforatora oraz kompresjoterapia.',
  },

  // ===== WIDOK TYLNY (PKD: strona przyśrodkowa po LEWEJ, boczna po PRAWEJ) =====
  {
    id: 'giacomini',
    shortCode: 'Giacomini',
    name: 'Żyła Giacomini',
    latinName: 'Vena intersaphena (Giacomini)',
    view: 'posterior',
    category: 'pien',
    kind: 'path',
    pathD: 'M 147 180 C 143 148, 136 112, 130 78',
    cx: 139,
    cy: 126,
    labelSide: 'left',
    labelTopPct: 31,
    patientExplain:
      'Naczynie łączące żyłę odstrzałkową z tyłu kolana z żyłą odpiszczelową po wewnętrznej stronie uda.',
    incompetentExplain:
      'Cofanie krwi przez żyłę Giacomini przenosi przeciążenie pomiędzy układem przednim (GSV) a tylnym (SSV).',
    typicalTreatment: 'Skleroterapia piankowa pod kontrolą USG lub zamknięcie laserowe podczas zabiegu na pniu głównym.',
  },
  {
    id: 'perf_hach',
    shortCode: 'Hach',
    name: 'Perforator Hacha',
    latinName: 'Vena perforans femoris posterolateralis',
    view: 'posterior',
    category: 'perforator',
    kind: 'node',
    cx: 165,
    cy: 124,
    labelSide: 'right',
    labelTopPct: 31,
    patientExplain:
      'Żyła przeszywająca na tylno-bocznej powierzchni uda.',
    incompetentExplain:
      'Nieszczelny perforator Hacha odpowiada za widoczne żylaki i poszerzone naczynka z tyłu i po zewnętrznej stronie uda.',
    typicalTreatment: 'Skleroterapia piankowa pod kontrolą USG lub metoda CLaCS dla mniejszych splotów.',
  },
  {
    id: 'spj',
    shortCode: 'SPJ',
    name: 'Ujście odstrzałkowo-podkolanowe',
    latinName: 'Junctio saphenopoplitea',
    view: 'posterior',
    category: 'ujscie',
    kind: 'node',
    cx: 147,
    cy: 180,
    labelSide: 'right',
    labelTopPct: 45,
    patientExplain:
      'Główny „zawór” w dole podkolanowym, gdzie żyła odstrzałkowa uchodzi do żyły podkolanowej głębokiej.',
    incompetentExplain:
      'Nieszczelna zastawka pod kolanem powoduje cofanie krwi z żyły podkolanowej w dół tylnej powierzchni łydki.',
    typicalTreatment: 'Kwalifikacja do laserowego zamknięcia żyły odstrzałkowej (EVLT) w znieczuleniu miejscowym.',
  },
  {
    id: 'ssv_gorny',
    shortCode: 'SSV góra',
    name: 'Żyła odstrzałkowa (odcinek bliższy)',
    latinName: 'Vena saphena parva — segment proksymalny',
    view: 'posterior',
    category: 'pien',
    kind: 'path',
    pathD: 'M 147 180 C 149 208, 150 234, 151 258',
    cx: 150,
    cy: 218,
    labelSide: 'left',
    labelTopPct: 54,
    patientExplain:
      'Główny pień żylny biegnący środkiem tylnej powierzchni łydki od dołu podkolanowego w dół.',
    incompetentExplain:
      'Niewydolność górnego odcinka SSV daje uczucie rozpierania łydki, zmęczenia nóg oraz żylaki z tyłu podudzia.',
    typicalTreatment: 'Ablacja laserowa EVLT lub skleroterapia piankowa pod kontrolą USG.',
  },
  {
    id: 'perf_may',
    shortCode: 'May',
    name: 'Perforator Maya (łydkowy)',
    latinName: 'Vena perforans gastrocnemia (May)',
    view: 'posterior',
    category: 'perforator',
    kind: 'node',
    cx: 144,
    cy: 242,
    labelSide: 'right',
    labelTopPct: 61,
    patientExplain:
      'Żyła przeszywająca w środkowej części mięśnia brzuchatego łydki.',
    incompetentExplain:
      'Przepuszcza krew z żył mięśniowych łydki do naczyń powierzchownych, tworząc miejscowe żylaki z tyłu łydki.',
    typicalTreatment: 'Celowana skleroterapia piankowa pod kontrolą USG.',
  },
  {
    id: 'ssv_dolny',
    shortCode: 'SSV dół',
    name: 'Żyła odstrzałkowa (odcinek dalszy)',
    latinName: 'Vena saphena parva — segment dystalny',
    view: 'posterior',
    category: 'pien',
    kind: 'path',
    pathD: 'M 151 258 C 153 288, 157 316, 161 340',
    cx: 156,
    cy: 298,
    labelSide: 'left',
    labelTopPct: 74,
    patientExplain:
      'Dolny odcinek żyły odstrzałkowej kierujący się za kostkę boczną.',
    incompetentExplain:
      'Poszerzenie i refluks w dolnej części SSV mogą powodować obrzęki oraz uczucie ciężkości w okolicy kostki bocznej i ścięgna Achillesa.',
    typicalTreatment: 'Skleroterapia pod USG (bezpieczna dla sąsiedniego nerwu łydkowego) i kompresjoterapia.',
  },
  {
    id: 'perf_bassi',
    shortCode: 'Bassi',
    name: 'Perforator Bassiego',
    latinName: 'Vena perforans paraachillea (Bassi)',
    view: 'posterior',
    category: 'perforator',
    kind: 'node',
    cx: 159,
    cy: 314,
    labelSide: 'right',
    labelTopPct: 79,
    patientExplain:
      'Perforator położony w pobliżu ścięgna Achillesa, ok. 5–7 cm powyżej pięty po stronie bocznej.',
    incompetentExplain:
      'Niewydolny perforator Bassiego nasila drobne żylaki i obrzęki w okolicy tylno-bocznej kostki.',
    typicalTreatment: 'Mikroskleroterapia lub skleroterapia piankowa pod USG.',
  },
];

export const createEmptyLimb = (): LimbDopplerData => ({
  deepCFV: 'drozna',
  deepFV: 'drozna',
  deepPOPV: 'drozna',
  veins: {},
});

export const createDefaultReport = (): DopplerReportState => ({
  patientLabel: '',
  examDate: new Date().toISOString().slice(0, 10),
  doctorName: 'lek. Jan Bujok',
  summaryNote: '',
  PKD: createEmptyLimb(),
  LKD: createEmptyLimb(),
});

export interface DopplerPreset {
  id: string;
  label: string;
  desc: string;
  view: LegView;
  limb: LimbSide;
  focusVein: VeinId;
  build: () => Partial<Record<VeinId, VeinFinding>>;
  note: string;
}

export const DOPPLER_PRESETS: DopplerPreset[] = [
  {
    id: 'norma',
    label: 'Norma (wydolne)',
    desc: 'Wszystkie pnie i perforatory prawidłowe',
    view: 'anterior',
    limb: 'PKD',
    focusVein: 'gsv_udo',
    build: () => ({}),
    note: 'Układ żył głębokich i powierzchownych drożny, bez cech zakrzepicy i bez istotnego refluksu żylnego.',
  },
  {
    id: 'gsv-classic',
    label: 'Niewydolna GSV + SFJ',
    desc: 'Klasyczny refluks żyły odpiszczelowej + Boyd',
    view: 'anterior',
    limb: 'PKD',
    focusVein: 'gsv_udo',
    build: () => ({
      sfj: { status: 'niewydolna', diameterMm: '8.2', refluxSec: '2.4' },
      gsv_udo: { status: 'niewydolna', diameterMm: '6.8', refluxSec: '2.1' },
      gsv_podudzie: { status: 'graniczna', diameterMm: '4.4', refluxSec: '0.6' },
      perf_boyd: { status: 'niewydolna', diameterMm: '3.8', refluxSec: '1.1' },
    }),
    note: 'Stwierdzono niewydolność ujścia SFJ oraz odcinka udowego żyły odpiszczelowej (GSV) z wtórnym refluksem w perforatorze Boyda. Wskazana konsultacja i kwalifikacja do laserowego zamknięcia GSV (EVLT).',
  },
  {
    id: 'ssv-classic',
    label: 'Niewydolna SSV + SPJ',
    desc: 'Refluks żyły odstrzałkowej (widok tylny)',
    view: 'posterior',
    limb: 'LKD',
    focusVein: 'ssv_gorny',
    build: () => ({
      spj: { status: 'niewydolna', diameterMm: '6.4', refluxSec: '1.9' },
      ssv_gorny: { status: 'niewydolna', diameterMm: '5.5', refluxSec: '1.8' },
      ssv_dolny: { status: 'graniczna', diameterMm: '3.9', refluxSec: '0.5' },
    }),
    note: 'Stwierdzono niewydolność ujścia odstrzałkowo-podkolanowego (SPJ) oraz bliższego odcinka żyły odstrzałkowej (SSV). Zalecana kwalifikacja do leczenia małoinwazyjnego (EVLT / skleroterapia pod USG).',
  },
  {
    id: 'aasv',
    label: 'Niewydolna AASV',
    desc: 'Przedni dopływ uda przy wydolnej GSV',
    view: 'anterior',
    limb: 'PKD',
    focusVein: 'aasv',
    build: () => ({
      sfj: { status: 'graniczna', diameterMm: '5.8', refluxSec: '0.7' },
      aasv: { status: 'niewydolna', diameterMm: '5.2', refluxSec: '1.6' },
    }),
    note: 'Główny pień GSV pozostaje wydolny; źródłem refluksu i żylaków przedniej części uda jest niewydolna żyła odpiszczelowa przednia dodatkowa (AASV).',
  },
  {
    id: 'cockett',
    label: 'Perforatory Cocketta',
    desc: 'Izolowana niewydolność nad kostką',
    view: 'anterior',
    limb: 'PKD',
    focusVein: 'perf_cockett',
    build: () => ({
      perf_cockett: { status: 'niewydolna', diameterMm: '4.2', refluxSec: '1.4' },
    }),
    note: 'Pnie główne GSV i SSV wydolne. Wykazano izolowaną niewydolność perforatorów Cocketta nad kostką przyśrodkową — zalecana skleroterapia pod kontrolą USG oraz profilaktyka uciskowa.',
  },
];

export function getVeinFinding(limb: LimbDopplerData, id: VeinId): VeinFinding {
  return limb.veins[id] ?? { status: 'prawidlowa' };
}

export function countLimbFindings(limb: LimbDopplerData) {
  let niewydolna = 0;
  let graniczna = 0;
  let poZabiegu = 0;
  for (const seg of VEIN_SEGMENTS) {
    const st = limb.veins[seg.id]?.status ?? 'prawidlowa';
    if (st === 'niewydolna') niewydolna += 1;
    else if (st === 'graniczna') graniczna += 1;
    else if (st === 'po-zabiegu') poZabiegu += 1;
  }
  return { niewydolna, graniczna, poZabiegu };
}

/**
 * Koduje raport do krótkiego ciągu base64url do umieszczenia w hashu URL (#r=...).
 * Hash nigdy nie jest wysyłany na serwer, co chroni prywatność pacjenta.
 */
export function encodeDopplerReport(report: DopplerReportState): string {
  const stripLimb = (l: LimbDopplerData) => {
    const v: Record<string, VeinFinding> = {};
    for (const [k, f] of Object.entries(l.veins)) {
      if (f && (f.status !== 'prawidlowa' || f.diameterMm || f.refluxSec || f.note)) {
        v[k] = f;
      }
    }
    return {
      cf: l.deepCFV !== 'drozna' ? l.deepCFV : undefined,
      f: l.deepFV !== 'drozna' ? l.deepFV : undefined,
      po: l.deepPOPV !== 'drozna' ? l.deepPOPV : undefined,
      v: Object.keys(v).length ? v : undefined,
    };
  };
  const payload = {
    p: report.patientLabel || undefined,
    d: report.examDate || undefined,
    dr: report.doctorName !== 'lek. Jan Bujok' ? report.doctorName : undefined,
    n: report.summaryNote || undefined,
    R: stripLimb(report.PKD),
    L: stripLimb(report.LKD),
  };
  const json = JSON.stringify(payload);
  const bytes = new TextEncoder().encode(json);
  let bin = '';
  for (let i = 0; i < bytes.length; i += 1) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function decodeDopplerReport(encoded: string): DopplerReportState | null {
  try {
    const padded = encoded.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((encoded.length + 3) % 4);
    const bin = atob(padded);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
    const json = new TextDecoder().decode(bytes);
    const raw = JSON.parse(json) as {
      p?: string;
      d?: string;
      dr?: string;
      n?: string;
      R?: { cf?: DeepVeinStatus; f?: DeepVeinStatus; po?: DeepVeinStatus; v?: Partial<Record<VeinId, VeinFinding>> };
      L?: { cf?: DeepVeinStatus; f?: DeepVeinStatus; po?: DeepVeinStatus; v?: Partial<Record<VeinId, VeinFinding>> };
    };
    const restoreLimb = (r?: { cf?: DeepVeinStatus; f?: DeepVeinStatus; po?: DeepVeinStatus; v?: Partial<Record<VeinId, VeinFinding>> }): LimbDopplerData => ({
      deepCFV: r?.cf ?? 'drozna',
      deepFV: r?.f ?? 'drozna',
      deepPOPV: r?.po ?? 'drozna',
      veins: r?.v ?? {},
    });
    return {
      patientLabel: raw.p ?? '',
      examDate: raw.d ?? new Date().toISOString().slice(0, 10),
      doctorName: raw.dr ?? 'lek. Jan Bujok',
      summaryNote: raw.n ?? '',
      PKD: restoreLimb(raw.R),
      LKD: restoreLimb(raw.L),
    };
  } catch {
    return null;
  }
}
