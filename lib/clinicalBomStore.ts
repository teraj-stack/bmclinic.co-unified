import fs from 'node:fs';
import path from 'node:path';

export type ClinicalSpecialty =
  | 'proktologia'
  | 'flebologia'
  | 'chirurgia'
  | 'estetyka'
  | 'wspolne';

export interface ClinicalDevice {
  id: string;
  code: string;
  name: string;
  specialty: ClinicalSpecialty;
  specialtyLabel: string;
  room: string;
  status: 'sprawne' | 'przeglad' | 'do_uzupelnienia';
  consumablesNote: string;
  lastCheck?: string;
}

export interface ClinicalConsumable {
  id: string;
  sku: string;
  name: string;
  category: 'swiatlowody' | 'strzykawki_igly' | 'opatrunki' | 'leki_zele' | 'chirurgia_jednorazowe';
  unit: string;
  stock: number;
  minStock: number;
  unitCostPln: number;
  supplier: string;
}

export interface BomLineItem {
  consumableId: string;
  qty: number;
}

export interface ProcedureBomKit {
  id: string;
  code: string;
  name: string;
  specialty: ClinicalSpecialty;
  specialtyLabel: string;
  deviceIds: string[];
  photoVerified: boolean;
  notes: string;
  items: BomLineItem[];
}

export interface BomConsumptionLogEntry {
  id: string;
  timestamp: string;
  kitId: string;
  kitName: string;
  performedBy: string;
  patientRef?: string;
  totalCostPln: number;
  deducted: Array<{ consumableId: string; name: string; qty: number; unit: string }>;
}

export interface ClinicalBomState {
  devices: ClinicalDevice[];
  consumables: ClinicalConsumable[];
  kits: ProcedureBomKit[];
  logs: BomConsumptionLogEntry[];
  updatedAt: string;
}

const DATA_FILE = path.join(process.cwd(), 'data', 'clinical-bom-state.json');

const INITIAL_DEVICES: ClinicalDevice[] = [
  {
    id: 'dev-laser-1470',
    code: 'BM-DEV-01',
    name: 'Laser diodowy 1470 nm (LHP / FiLaC / SiLaC / EVLT)',
    specialty: 'proktologia',
    specialtyLabel: 'Proktologia & Flebologia',
    room: 'Sala Zabiegowa A · ul. Targowa 44',
    status: 'sprawne',
    consumablesNote: 'Wymaga jałowych światłowodów radialnych (LHP, FiLaC 360°, EVLT) + gogli 1470 nm.',
    lastCheck: '2026-12-01',
  },
  {
    id: 'dev-usg-doppler',
    code: 'BM-DEV-02',
    name: 'USG Duplex Doppler przenośny (głowica liniowa naczyniowa)',
    specialty: 'flebologia',
    specialtyLabel: 'Flebologia',
    room: 'Gabinet Flebologii · ul. Targowa 44',
    status: 'do_uzupelnienia',
    consumablesNote: 'Wymaga osłonek jałowych na głowicę i żelu USG (do potwierdzenia oprogramowanie — #921).',
    lastCheck: '2026-12-08',
  },
  {
    id: 'dev-wideoanoskop',
    code: 'BM-DEV-03',
    name: 'Wideoanoskop & Rektoskop diagnostyczny',
    specialty: 'proktologia',
    specialtyLabel: 'Proktologia',
    room: 'Gabinet Proktologii · ul. Targowa 44',
    status: 'sprawne',
    consumablesNote: 'Jednorazowe wzierniki anoskopowe/rektoskopowe + żel znieczulający.',
    lastCheck: '2026-12-01',
  },
  {
    id: 'dev-ligator-barron',
    code: 'BM-DEV-04',
    name: 'Ligator hemoroidalny Barrona (ssący)',
    specialty: 'proktologia',
    specialtyLabel: 'Proktologia',
    room: 'Gabinet Proktologii · ul. Targowa 44',
    status: 'sprawne',
    consumablesNote: 'Jałowe opaski gumowe Barrona (lateksowe/bezlateksowe).',
    lastCheck: '2026-12-01',
  },
  {
    id: 'dev-diatermia',
    code: 'BM-DEV-05',
    name: 'Diatermia chirurgiczna / Koagulator (Chirurgia 1-dnia)',
    specialty: 'chirurgia',
    specialtyLabel: 'Chirurgia Ogólna',
    room: 'Sala Zabiegowa A · ul. Targowa 44',
    status: 'sprawne',
    consumablesNote: 'Elektrody jednorazowe, ostrza skalpela nr 15, szwy i pojemniki histopatologiczne.',
    lastCheck: '2026-12-01',
  },
  {
    id: 'dev-laser-co2',
    code: 'BM-DEV-06',
    name: 'Laser CO2 chirurgiczny (znamiona, brodawki, paznokieć)',
    specialty: 'chirurgia',
    specialtyLabel: 'Chirurgia & Proktologia',
    room: 'Sala Zabiegowa A · ul. Targowa 44',
    status: 'sprawne',
    consumablesNote: 'Filtry ewakuatora dymu, końcówki ochronne, znieczulenie miejscowe.',
    lastCheck: '2026-12-01',
  },
  {
    id: 'dev-thul-1927',
    code: 'BM-DEV-07',
    name: 'Laser tulowo-erbowy frakcyjny 1927/1550 nm',
    specialty: 'estetyka',
    specialtyLabel: 'Medycyna Estetyczna',
    room: 'Gabinet Estetyki · ul. Targowa 44',
    status: 'sprawne',
    consumablesNote: 'Maski pozabiegowe medical-grade, esencje regeneracyjne, krem SPF 50+.',
    lastCheck: '2026-12-01',
  },
  {
    id: 'dev-alex-yag',
    code: 'BM-DEV-08',
    name: 'Laser długoimpulsowy Alex/Nd:YAG 755/1064 nm (CL300 / CLaCS)',
    specialty: 'flebologia',
    specialtyLabel: 'Flebologia & Estetyka',
    room: 'Gabinet Estetyki · ul. Targowa 44',
    status: 'sprawne',
    consumablesNote: 'Okienka ochronne, chłodzenie kriogeniczne, żel chłodzący.',
    lastCheck: '2026-12-01',
  },
  {
    id: 'dev-picolaser',
    code: 'BM-DEV-09',
    name: 'Picolaser EL950 (PicoKing) — 532/755/1064 nm',
    specialty: 'estetyka',
    specialtyLabel: 'Medycyna Estetyczna',
    room: 'Gabinet Estetyki · ul. Targowa 44',
    status: 'sprawne',
    consumablesNote: 'Osłonki optyczne, gogle ochronne, maski chłodzące.',
    lastCheck: '2026-12-01',
  },
  {
    id: 'dev-plasmapro',
    code: 'BM-DEV-10',
    name: 'PlasmaPro PS30 — generator zimnej plazmy (argon/hel)',
    specialty: 'estetyka',
    specialtyLabel: 'Medycyna Estetyczna & Rany',
    room: 'Gabinet Estetyki · ul. Targowa 44',
    status: 'sprawne',
    consumablesNote: 'Butle gazowe argon/hel + jednorazowe końcówki plazmowe.',
    lastCheck: '2026-12-01',
  },
];

const INITIAL_CONSUMABLES: ClinicalConsumable[] = [
  { id: 'con-fiber-lhp', sku: 'MAT-FIB-LHP', name: 'Światłowód radialny LHP 1470 nm (hemoroidy)', category: 'swiatlowody', unit: 'szt.', stock: 8, minStock: 4, unitCostPln: 950, supplier: 'Biolitec / LaserMed' },
  { id: 'con-fiber-filac', sku: 'MAT-FIB-FILAC', name: 'Światłowód radialny FiLaC 360° (przetoka okołoodbytnicza)', category: 'swiatlowody', unit: 'szt.', stock: 6, minStock: 3, unitCostPln: 1100, supplier: 'Biolitec / LaserMed' },
  { id: 'con-fiber-evlt', sku: 'MAT-FIB-EVLT', name: 'Światłowód radialny EVLT + zestaw wprowadzający 6F', category: 'swiatlowody', unit: 'zest.', stock: 7, minStock: 4, unitCostPln: 890, supplier: 'Vascular Laser PL' },
  { id: 'con-barron-ring', sku: 'MAT-PRO-BAR', name: 'Opaski gumowe Barrona (jałowe)', category: 'chirurgia_jednorazowe', unit: 'szt.', stock: 40, minStock: 15, unitCostPln: 12, supplier: 'MedProkto' },
  { id: 'con-anoskop-disp', sku: 'MAT-PRO-ANO', name: 'Wziernik anoskopowy jednorazowy z podświetleniem', category: 'chirurgia_jednorazowe', unit: 'szt.', stock: 50, minStock: 20, unitCostPln: 14, supplier: 'MedProkto' },
  { id: 'con-syr-2ml', sku: 'MAT-SYR-02', name: 'Strzykawka jednorazowa 2 ml (Luer-Lock)', category: 'strzykawki_igly', unit: 'szt.', stock: 120, minStock: 40, unitCostPln: 0.6, supplier: 'B.Braun / KD' },
  { id: 'con-syr-5ml', sku: 'MAT-SYR-05', name: 'Strzykawka jednorazowa 5 ml (Luer-Lock)', category: 'strzykawki_igly', unit: 'szt.', stock: 140, minStock: 50, unitCostPln: 0.8, supplier: 'B.Braun / KD' },
  { id: 'con-syr-10ml', sku: 'MAT-SYR-10', name: 'Strzykawka jednorazowa 10 ml (Luer-Lock)', category: 'strzykawki_igly', unit: 'szt.', stock: 100, minStock: 40, unitCostPln: 1.1, supplier: 'B.Braun / KD' },
  { id: 'con-syr-20ml', sku: 'MAT-SYR-20', name: 'Strzykawka jednorazowa 20 ml (tumescencja EVLT)', category: 'strzykawki_igly', unit: 'szt.', stock: 80, minStock: 30, unitCostPln: 1.5, supplier: 'B.Braun / KD' },
  { id: 'con-ndl-30g', sku: 'MAT-NDL-30G', name: 'Igła iniekcyjna 30G (skleroterapia / znieczulenie delikatne)', category: 'strzykawki_igly', unit: 'szt.', stock: 150, minStock: 50, unitCostPln: 0.4, supplier: 'BD Microlance' },
  { id: 'con-ndl-27g', sku: 'MAT-NDL-27G', name: 'Igła iniekcyjna 27G (znieczulenie miejscowe)', category: 'strzykawki_igly', unit: 'szt.', stock: 140, minStock: 50, unitCostPln: 0.35, supplier: 'BD Microlance' },
  { id: 'con-ndl-21g', sku: 'MAT-NDL-21G', name: 'Igła 21G (nacieranie / tumescencja / pobieranie)', category: 'strzykawki_igly', unit: 'szt.', stock: 150, minStock: 50, unitCostPln: 0.3, supplier: 'BD Microlance' },
  { id: 'con-tessari', sku: 'MAT-FLE-TES', name: 'Kranik trójdrożny (metoda Tessari do piany)', category: 'strzykawki_igly', unit: 'szt.', stock: 45, minStock: 15, unitCostPln: 4.5, supplier: 'Vascular PL' },
  { id: 'con-ligno', sku: 'MAT-LEK-LIG', name: 'Lignokaina 1–2% (ampułka 10 ml, znieczulenie miejscowe)', category: 'leki_zele', unit: 'amp.', stock: 60, minStock: 20, unitCostPln: 6, supplier: 'Hurtownia Farm.' },
  { id: 'con-sklero', sku: 'MAT-LEK-SKL', name: 'Preparat sklerotyzujący (Aethoxysklerol 0.5–2%, 2 ml)', category: 'leki_zele', unit: 'amp.', stock: 30, minStock: 10, unitCostPln: 38, supplier: 'Hurtownia Farm.' },
  { id: 'con-usg-cover', sku: 'MAT-USG-COV', name: 'Osłonka jałowa na głowicę USG + żel jałowy', category: 'chirurgia_jednorazowe', unit: 'zest.', stock: 35, minStock: 15, unitCostPln: 22, supplier: 'Civco / MedLine' },
  { id: 'con-gloves-sterile', sku: 'MAT-OPR-GLV', name: 'Rękawiczki chirurgiczne jałowe (para)', category: 'opatrunki', unit: 'para', stock: 90, minStock: 30, unitCostPln: 6.5, supplier: 'Ansell / Mercator' },
  { id: 'con-gauze-sterile', sku: 'MAT-OPR-GAZ', name: 'Kompresy z gazy jałowej 10×10 cm (opak. 5 szt.)', category: 'opatrunki', unit: 'opak.', stock: 120, minStock: 40, unitCostPln: 3.2, supplier: 'Matopat / TZMO' },
  { id: 'con-dressing', sku: 'MAT-OPR-DRS', name: 'Opatrunek chłonny jałowy + plaster / bandaż kohezyjny', category: 'opatrunki', unit: 'zest.', stock: 85, minStock: 25, unitCostPln: 9, supplier: 'Hartmann / TZMO' },
  { id: 'con-blade-15', sku: 'MAT-CHI-B15', name: 'Ostrze skalpela jednorazowe nr 15 (jałowe)', category: 'chirurgia_jednorazowe', unit: 'szt.', stock: 70, minStock: 25, unitCostPln: 2.5, supplier: 'Swann-Morton' },
  { id: 'con-suture', sku: 'MAT-CHI-SUT', name: 'Szew chirurgiczny niewchłanialny 4-0 / 5-0 (saszetka)', category: 'chirurgia_jednorazowe', unit: 'szt.', stock: 45, minStock: 15, unitCostPln: 19, supplier: 'Ethicon / B.Braun' },
  { id: 'con-histo-jar', sku: 'MAT-CHI-HIS', name: 'Pojemnik z 10% formaliną (badanie histopatologiczne)', category: 'chirurgia_jednorazowe', unit: 'szt.', stock: 40, minStock: 15, unitCostPln: 8, supplier: 'Diagnostyka Lab' },
];

const INITIAL_KITS: ProcedureBomKit[] = [
  {
    id: 'bom-lhp',
    code: 'BOM-PRO-LHP',
    name: 'LHP — Laserowe leczenie hemoroidów',
    specialty: 'proktologia',
    specialtyLabel: 'Proktologia',
    deviceIds: ['dev-laser-1470', 'dev-wideoanoskop'],
    photoVerified: false,
    notes: 'Standardowy zestaw tacy LHP — do końcowej kalibracji po przesłaniu zdjęcia stanowiska zabiegowego.',
    items: [
      { consumableId: 'con-fiber-lhp', qty: 1 },
      { consumableId: 'con-anoskop-disp', qty: 1 },
      { consumableId: 'con-syr-10ml', qty: 2 },
      { consumableId: 'con-syr-5ml', qty: 1 },
      { consumableId: 'con-ndl-27g', qty: 2 },
      { consumableId: 'con-ndl-21g', qty: 1 },
      { consumableId: 'con-ligno', qty: 2 },
      { consumableId: 'con-gloves-sterile', qty: 2 },
      { consumableId: 'con-gauze-sterile', qty: 3 },
      { consumableId: 'con-dressing', qty: 1 },
    ],
  },
  {
    id: 'bom-filac',
    code: 'BOM-PRO-FILAC',
    name: 'FiLaC — Laserowe leczenie przetoki okołoodbytniczej',
    specialty: 'proktologia',
    specialtyLabel: 'Proktologia',
    deviceIds: ['dev-laser-1470', 'dev-wideoanoskop'],
    photoVerified: false,
    notes: 'Zestaw tacy FiLaC ze światłowodem radialnym 360°.',
    items: [
      { consumableId: 'con-fiber-filac', qty: 1 },
      { consumableId: 'con-anoskop-disp', qty: 1 },
      { consumableId: 'con-syr-10ml', qty: 2 },
      { consumableId: 'con-ndl-27g', qty: 2 },
      { consumableId: 'con-ndl-21g', qty: 1 },
      { consumableId: 'con-ligno', qty: 2 },
      { consumableId: 'con-gloves-sterile', qty: 2 },
      { consumableId: 'con-gauze-sterile', qty: 3 },
      { consumableId: 'con-dressing', qty: 1 },
    ],
  },
  {
    id: 'bom-evlt',
    code: 'BOM-FLE-EVLT',
    name: 'EVLT / EVLA — Laserowe leczenie żylaków',
    specialty: 'flebologia',
    specialtyLabel: 'Flebologia',
    deviceIds: ['dev-laser-1470', 'dev-usg-doppler'],
    photoVerified: false,
    notes: 'Zestaw EVLT + tumescencja pod kontrolą USG Doppler.',
    items: [
      { consumableId: 'con-fiber-evlt', qty: 1 },
      { consumableId: 'con-usg-cover', qty: 1 },
      { consumableId: 'con-syr-20ml', qty: 3 },
      { consumableId: 'con-syr-10ml', qty: 1 },
      { consumableId: 'con-ndl-21g', qty: 3 },
      { consumableId: 'con-ndl-27g', qty: 2 },
      { consumableId: 'con-ligno', qty: 3 },
      { consumableId: 'con-gloves-sterile', qty: 2 },
      { consumableId: 'con-gauze-sterile', qty: 4 },
      { consumableId: 'con-dressing', qty: 2 },
    ],
  },
  {
    id: 'bom-sklero',
    code: 'BOM-FLE-SKL',
    name: 'Skleroterapia piankowa (metoda Tessari)',
    specialty: 'flebologia',
    specialtyLabel: 'Flebologia',
    deviceIds: ['dev-usg-doppler'],
    photoVerified: false,
    notes: 'Szybki zestaw ambulatoryjny do skleroterapii żył i pajączków.',
    items: [
      { consumableId: 'con-sklero', qty: 1 },
      { consumableId: 'con-tessari', qty: 1 },
      { consumableId: 'con-syr-5ml', qty: 2 },
      { consumableId: 'con-ndl-30g', qty: 3 },
      { consumableId: 'con-ndl-21g', qty: 1 },
      { consumableId: 'con-gauze-sterile', qty: 2 },
      { consumableId: 'con-dressing', qty: 1 },
    ],
  },
  {
    id: 'bom-paznokiec',
    code: 'BOM-CHI-PAZ',
    name: 'Laserowe opracowanie wrastającego paznokcia z ablacją macierzy',
    specialty: 'chirurgia',
    specialtyLabel: 'Chirurgia Ogólna',
    deviceIds: ['dev-laser-co2'],
    photoVerified: false,
    notes: 'Znieczulenie przewodowe palca + laserowa ablacja macierzy + opatrunek.',
    items: [
      { consumableId: 'con-syr-5ml', qty: 1 },
      { consumableId: 'con-ndl-27g', qty: 2 },
      { consumableId: 'con-ligno', qty: 1 },
      { consumableId: 'con-gloves-sterile', qty: 1 },
      { consumableId: 'con-gauze-sterile', qty: 2 },
      { consumableId: 'con-dressing', qty: 1 },
    ],
  },
  {
    id: 'bom-znamie',
    code: 'BOM-CHI-ZNA',
    name: 'Chirurgiczne usunięcie znamienia / kaszaka / tłuszczaka',
    specialty: 'chirurgia',
    specialtyLabel: 'Chirurgia Ogólna',
    deviceIds: ['dev-diatermia', 'dev-laser-co2'],
    photoVerified: false,
    notes: 'Wycięcie w znieczuleniu miejscowym ze szwami i histopatologią.',
    items: [
      { consumableId: 'con-syr-5ml', qty: 1 },
      { consumableId: 'con-ndl-27g', qty: 2 },
      { consumableId: 'con-ligno', qty: 1 },
      { consumableId: 'con-blade-15', qty: 1 },
      { consumableId: 'con-suture', qty: 1 },
      { consumableId: 'con-histo-jar', qty: 1 },
      { consumableId: 'con-gloves-sterile', qty: 1 },
      { consumableId: 'con-gauze-sterile', qty: 2 },
      { consumableId: 'con-dressing', qty: 1 },
    ],
  },
];

let memoryState: ClinicalBomState | null = null;

function defaultState(): ClinicalBomState {
  return {
    devices: INITIAL_DEVICES,
    consumables: INITIAL_CONSUMABLES,
    kits: INITIAL_KITS,
    logs: [],
    updatedAt: new Date().toISOString(),
  };
}

export function getClinicalBomState(): ClinicalBomState {
  if (memoryState) return memoryState;
  try {
    if (fs.existsSync(DATA_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')) as ClinicalBomState;
      if (parsed && Array.isArray(parsed.devices) && Array.isArray(parsed.consumables) && Array.isArray(parsed.kits)) {
        memoryState = parsed;
        return memoryState;
      }
    }
  } catch {
    // ignore read error and use defaults
  }
  memoryState = defaultState();
  return memoryState;
}

export function saveClinicalBomState(next: ClinicalBomState): { state: ClinicalBomState; persistedToDisk: boolean } {
  next.updatedAt = new Date().toISOString();
  memoryState = next;
  let persistedToDisk = false;
  try {
    const dir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(DATA_FILE, JSON.stringify(next, null, 2), 'utf8');
    persistedToDisk = true;
  } catch {
    // Serverless read-only FS fallback: keep in memory cleanly
  }
  return { state: next, persistedToDisk };
}

export function deductProcedureBom(
  kitId: string,
  performedBy = 'Milenka / Gabinet',
  patientRef?: string,
): { ok: true; entry: BomConsumptionLogEntry; state: ClinicalBomState } | { ok: false; error: string } {
  const state = structuredClone(getClinicalBomState());
  const kit = state.kits.find((k) => k.id === kitId);
  if (!kit) return { ok: false, error: 'Nie znaleziono zestawu zabiegowego (BOM).' };

  const cMap = new Map(state.consumables.map((c) => [c.id, c]));
  const deducted: BomConsumptionLogEntry['deducted'] = [];
  let totalCostPln = 0;

  for (const item of kit.items) {
    const con = cMap.get(item.consumableId);
    if (!con) continue;
    con.stock = Math.max(0, con.stock - item.qty);
    totalCostPln += con.unitCostPln * item.qty;
    deducted.push({
      consumableId: con.id,
      name: con.name,
      qty: item.qty,
      unit: con.unit,
    });
  }

  const entry: BomConsumptionLogEntry = {
    id: `bomlog_${Date.now()}`,
    timestamp: new Date().toISOString(),
    kitId: kit.id,
    kitName: kit.name,
    performedBy,
    patientRef: patientRef?.trim() || undefined,
    totalCostPln: Math.round(totalCostPln * 100) / 100,
    deducted,
  };

  state.logs = [entry, ...state.logs].slice(0, 50);
  const { state: saved } = saveClinicalBomState(state);
  return { ok: true, entry, state: saved };
}

export function adjustConsumableStock(
  consumableId: string,
  delta: number,
): { ok: true; state: ClinicalBomState } | { ok: false; error: string } {
  const state = structuredClone(getClinicalBomState());
  const con = state.consumables.find((c) => c.id === consumableId);
  if (!con) return { ok: false, error: 'Nie znaleziono materiału zużywalnego.' };
  con.stock = Math.max(0, con.stock + delta);
  const { state: saved } = saveClinicalBomState(state);
  return { ok: true, state: saved };
}
