import fs from 'fs';
import path from 'path';

export type ShopCategory =
  | 'services'
  | 'packages'
  | 'post_op'
  | 'hygiene'
  | 'supplements'
  | 'skincare';

export interface ShopInventoryProduct {
  id: string;
  sku: string;
  name: string;
  category: ShopCategory;
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  stock: number;
  minStock?: number;
  location?: string;
  supplier?: string;
  description: string;
  medicalNote: string;
  badge?: string;
  requiresConsultation: boolean;
}

export interface ShopInventorySummary {
  totalSku: number;
  totalItems: number;
  totalValuePln: number;
  lowStockCount: number;
  outOfStockCount: number;
}

const DATA_FILE = path.join(process.cwd(), 'chronos-vault-module', 'data', 'shop-inventory.json');

export const CATEGORY_LABELS: Record<ShopCategory, string> = {
  services: 'Usługi & E-Konsultacje',
  packages: 'Pakiety Zabiegowe',
  post_op: 'Preparaty Po Zabiegach',
  hygiene: 'Higiena & Pielęgnacja',
  supplements: 'Suplementy & Błonnik',
  skincare: 'Dermokosmetyki',
};

export const INITIAL_SHOP_INVENTORY: ShopInventoryProduct[] =  [
  {
    "id": "e-konsultacja-proktologiczna",
    "sku": "CML-EKON-01",
    "name": "E-Konsultacja Proktologiczna (Dr Jan Bujok)",
    "category": "services",
    "categoryLabel": "Usługi & E-Konsultacje",
    "price": 250,
    "originalPrice": 300,
    "stock": 45,
    "minStock": 10,
    "location": "Telemedycyna / Online",
    "supplier": "Zespół BM Clinic",
    "description": "Pierwszorazowa lub kontrolna konsultacja wideo/telefoniczna. Wywiad, analiza wyników badań i kwalifikacja do zabiegu LHP/FiLaC.",
    "medicalNote": "W cenie: zalecenia lekarskie, wystawienie e-recepty / e-zwolnienia L4 jeśli są wskazania medyczne.",
    "badge": "Polecane",
    "requiresConsultation": false
  },
  {
    "id": "pakiet-proktologia-kompleks",
    "sku": "CML-PAK-02",
    "name": "Pakiet Diagnostyczny: Konsultacja Proktologiczna + Anoskopia + Kwalifikacja",
    "category": "packages",
    "categoryLabel": "Pakiety Zabiegowe",
    "price": 450,
    "originalPrice": 500,
    "stock": 20,
    "minStock": 8,
    "location": "Gabinet ul. Targowa 44 · Strefa A",
    "supplier": "BM Clinic Warszawa",
    "description": "Kompleksowa stacjonarna diagnostyka w gabinecie CML Warszawa: badanie per rectum, anoskopia wideo, plan leczenia.",
    "medicalNote": "Gwarancja natychmiastowego przerwania badania w przypadku dolegliwości bólowych.",
    "badge": "Bestseller",
    "requiresConsultation": false
  },
  {
    "id": "zestaw-gojenie-lhp",
    "sku": "CML-POST-03",
    "name": "Zestaw Regeneracyjny CML po zabiegu LHP / FiLaC",
    "category": "post_op",
    "categoryLabel": "Preparaty Po Zabiegach",
    "price": 189,
    "originalPrice": 220,
    "stock": 14,
    "minStock": 10,
    "location": "Apteczka Główna · Regał P1",
    "supplier": "CML Pharma Polska",
    "description": "Medyczny żel łagodzący z kwasem hialuronowym, srebrem koloidalnym i nagietkiem oraz sterylny kompres regenerujący.",
    "medicalNote": "Skład zatwierdzony przez dr. Jana Bujoka do stosowania od 1. doby po laseroterapii.",
    "badge": "Medyczny Must-Have",
    "requiresConsultation": false
  },
  {
    "id": "dermokosmetyk-procto-cleanse",
    "sku": "CML-SKIN-04",
    "name": "Specjalistyczna Pianka do Higieny Intymnej CML ProctoCleanse 150ml",
    "category": "hygiene",
    "categoryLabel": "Higiena & Pielęgnacja",
    "price": 79,
    "stock": 60,
    "minStock": 15,
    "location": "Magazyn Główny · Regał H2",
    "supplier": "CML Lab Derm",
    "description": "Hipoalergiczna pianka do codziennej higieny brzeżnej z ekstraktem z kory dębu i pantenolem. pH neutralne dla skóry.",
    "medicalNote": "Bez parabenów, bez SLS, łagodzi świąd i pieczenie.",
    "requiresConsultation": false
  },
  {
    "id": "chusteczki-procto-wipes",
    "sku": "CML-HYG-07",
    "name": "Medyczne Chusteczki Nawilżane CML ProctoWipes (40 szt.)",
    "category": "hygiene",
    "categoryLabel": "Higiena & Pielęgnacja",
    "price": 39,
    "stock": 85,
    "minStock": 20,
    "location": "Magazyn Główny · Regał H2",
    "supplier": "CML Lab Derm",
    "description": "Biurowy i podróżny niezbędnik higieniczny z alantoiną, rumiankiem i kwasem mlekowym. 100% biodegradowalne.",
    "medicalNote": "Zastępuje tradycyjny papier toaletowy bez podrażniania anodermy.",
    "badge": "Nowość",
    "requiresConsultation": false
  },
  {
    "id": "blonnik-psyllium-pro",
    "sku": "CML-SUP-08",
    "name": "Błonnik Witalny CML Psyllium Pro 300g (Mielona Łuska Babki Jajowatej)",
    "category": "supplements",
    "categoryLabel": "Suplementy & Błonnik",
    "price": 69,
    "originalPrice": 85,
    "stock": 42,
    "minStock": 12,
    "location": "Magazyn Suchy · Regał S1",
    "supplier": "BioMedica Nutra",
    "description": "Frakcjonowana łuska babki jajowatej pęczniejąca w jelitach. Wiąże wodę, zmiękcza masę kałową i likwiduje bolesne zaparcia.",
    "medicalNote": "Zalecenie proktologiczne: stosować 1 miarkę rano z 250ml wody przed wypróżnieniem.",
    "badge": "Rekomendacja CML",
    "requiresConsultation": false
  },
  {
    "id": "czopki-oslonowe-proctohyal",
    "sku": "CML-SUP-09",
    "name": "Czopki Osłonowo-Nawilżające CML ProctoHyal (10 szt.)",
    "category": "supplements",
    "categoryLabel": "Suplementy & Błonnik",
    "price": 59,
    "stock": 35,
    "minStock": 12,
    "location": "Chłodnia Medyczna · Półka C2",
    "supplier": "CML Pharma Polska",
    "description": "Czopki z nisko- i wysokocząsteczkowym kwasem hialuronowym oraz masłem shea. Tworzą warstwę ochronną w kanale odbytu.",
    "medicalNote": "Regeneracja nabłonka po podrażnieniach i mikrourazach.",
    "requiresConsultation": false
  },
  {
    "id": "e-recepta-kontynuacja",
    "sku": "CML-EREP-05",
    "name": "Kontynuacja Terapii Leko-Zastępczej (E-Recepta)",
    "category": "services",
    "categoryLabel": "Usługi & E-Konsultacje",
    "price": 120,
    "stock": 100,
    "minStock": 15,
    "location": "Telemedycyna / Online",
    "supplier": "Zespół BM Clinic",
    "description": "Szybki wniosek o przedłużenie maści relaksujących zwieracz lub czopków przeciwzapalnych dla stałych pacjentów CML.",
    "medicalNote": "Wymaga uprzedniej przynajmniej 1 stacjonarnej wizyty w klinice CML.",
    "requiresConsultation": true
  },
  {
    "id": "pakiet-laser-lhp-pre",
    "sku": "CML-PAK-06",
    "name": "Kwalifikacja do Zabiegu LHP",
    "category": "packages",
    "categoryLabel": "Pakiety Zabiegowe",
    "price": 400,
    "stock": 15,
    "minStock": 10,
    "location": "Gabinet Proktologiczny · ul. Targowa 44",
    "supplier": "BM Clinic Warszawa",
    "description": "Kwalifikacja lekarska przed laserowym leczeniem hemoroidów (LHP): ocena kliniczna, omówienie przebiegu zabiegu, znieczulenia i planu gojenia.",
    "medicalNote": "Niezbędna konsultacja kwalifikacyjna przed laserowym zabiegiem LHP.",
    "requiresConsultation": false
  },
  {
    "id": "pakiet-flebologia-doppler",
    "sku": "CML-FLB-10",
    "name": "Pakiet Flebologiczny: Konsultacja + USG Doppler Żył Kończyn Dolnych",
    "category": "packages",
    "categoryLabel": "Pakiety Zabiegowe",
    "price": 450,
    "originalPrice": 520,
    "stock": 18,
    "minStock": 6,
    "location": "Pracownia USG · Gabinet 3",
    "supplier": "BM Clinic Flebologia",
    "description": "Pełna mapa hemodynamiczna żył powierzchownych i głębokich z kwalifikacją do skleroterapii lub ablacji laserowej EVLA.",
    "medicalNote": "Badanie bezbolesne w pozycji stojącej i leżącej; opis z mapą refluksu od ręki.",
    "badge": "Flebologia",
    "requiresConsultation": false
  },
  {
    "id": "ponczochy-kompresyjne-ccl2",
    "sku": "CML-FLB-11",
    "name": "Medyczne Pończochy Kompresyjne Klasy II CCL2 (Dobór Pomiarowy)",
    "category": "post_op",
    "categoryLabel": "Preparaty Po Zabiegach",
    "price": 290,
    "stock": 9,
    "minStock": 10,
    "location": "Magazyn Flebologiczny · Regał F1",
    "supplier": "Sigvaris / Medi Polska",
    "description": "Graduowana kompresja medyczna 23–32 mmHg stosowana bezpośrednio po skleroterapii i laserowym zamykaniu żył.",
    "medicalNote": "Dobór rozmiaru (S–XXL, długość regular/long) wykonywany w gabinecie przed zabiegiem.",
    "badge": "Po skleroterapii",
    "requiresConsultation": false
  },
  {
    "id": "zel-veincalm-diosmina",
    "sku": "CML-FLB-12",
    "name": "Żel Chłodzący z Diosminą i Kasztanowcem CML VeinCalm 200ml",
    "category": "skincare",
    "categoryLabel": "Dermokosmetyki",
    "price": 89,
    "originalPrice": 105,
    "stock": 32,
    "minStock": 10,
    "location": "Apteczka Główna · Regał F2",
    "supplier": "CML Lab Derm",
    "description": "Lekki żel flebologiczny zmniejszający uczucie ciężkich nóg, obrzęki wieczorne i mikrokrwiaki po zabiegach naczyniowych.",
    "medicalNote": "Nie stosować bezpośrednio na otwarte wkłucia w pierwszej dobie po zabiegu.",
    "requiresConsultation": false
  },
  {
    "id": "zestaw-po-skleroterapii",
    "sku": "CML-FLB-13",
    "name": "Zestaw Kompresyjny Po Skleroterapii i EVLA (Opaska + Wałki + Spray)",
    "category": "post_op",
    "categoryLabel": "Preparaty Po Zabiegach",
    "price": 165,
    "stock": 6,
    "minStock": 10,
    "location": "Magazyn Zabiegowy · Strefa F",
    "supplier": "Lohmann & Rauscher",
    "description": "Komplet opatrunków uciskowych, gazików podkładowych i aerozolu antyseptycznego na pierwsze 72h po zabiegu na żyłach.",
    "medicalNote": "Wydawany pacjentowi po skleroterapii pajączków i żylaków siatkowatych.",
    "badge": "Niski stan",
    "requiresConsultation": false
  },
  {
    "id": "zestaw-opatrunek-chirurgia",
    "sku": "CML-CHR-14",
    "name": "Zestaw Opatrunkowy Po Wycięciu Znamion i Zmian Skórnych",
    "category": "post_op",
    "categoryLabel": "Preparaty Po Zabiegach",
    "price": 74,
    "stock": 48,
    "minStock": 15,
    "location": "Gabinet Chirurgiczny · Szafa C1",
    "supplier": "Hartmann Medical",
    "description": "Sterylne plastry włókninowe Cosmopor, kompresy jałowe oraz antyseptyk bezalkoholowy do zmiany opatrunku w domu.",
    "medicalNote": "Do pielęgnacji szwów chirurgicznych do momentu zdjęcia nitek (7–14 dni).",
    "requiresConsultation": false
  },
  {
    "id": "zel-silikonowy-scarfix",
    "sku": "CML-CHR-15",
    "name": "Medyczny Żel Silikonowy na Blizny CML ScarFix 30g",
    "category": "skincare",
    "categoryLabel": "Dermokosmetyki",
    "price": 129,
    "originalPrice": 155,
    "stock": 24,
    "minStock": 8,
    "location": "Apteczka Główna · Regał D1",
    "supplier": "CML Lab Derm",
    "description": "Przezroczysty żel z polimeryzowanym silikonem medycznym i witaminą E zapobiegający przerostowi blizn pooperacyjnych.",
    "medicalNote": "Stosować po pełnym zagojeniu naskórka (ok. 14–21 dni od wycięcia zmiany).",
    "badge": "Chirurgia",
    "requiresConsultation": false
  },
  {
    "id": "ekonsultacja-chirurgiczna",
    "sku": "CML-CHR-16",
    "name": "E-Konsultacja Chirurgiczna + Ocena Zdjęć Zmiany Skórnej",
    "category": "services",
    "categoryLabel": "Usługi & E-Konsultacje",
    "price": 220,
    "stock": 30,
    "minStock": 8,
    "location": "Telemedycyna / Online",
    "supplier": "Zespół BM Clinic",
    "description": "Wstępna kwalifikacja online do usunięcia tłuszczaka, kaszaka, włókniaka lub wrastającego paznokcia w chirurgii jednego dnia.",
    "medicalNote": "Możliwość przesłania zdjęcia zmiany przed połączeniem wideo.",
    "requiresConsultation": false
  },
  {
    "id": "serum-po-laserze-tulowym",
    "sku": "CML-EST-17",
    "name": "Serum Peptydowo-Hialuronowe Po Laserze Tulowym i Virtue RF 30ml",
    "category": "skincare",
    "categoryLabel": "Dermokosmetyki",
    "price": 240,
    "originalPrice": 280,
    "stock": 16,
    "minStock": 8,
    "location": "Strefa Estetyki · Gabinet E1",
    "supplier": "BM Aesthetics Lab",
    "description": "Sterylne serum odbudowujące barierę hydrolipidową po radiofrekwencji mikroigłowej i zabiegach laserowych.",
    "medicalNote": "Przyspiesza reepitelializację i wycisza rumień pozabiegowy w pierwszych 48h.",
    "badge": "Estetyka",
    "requiresConsultation": false
  },
  {
    "id": "krem-barierowy-spf50",
    "sku": "CML-EST-18",
    "name": "Krem Barierowy SPF 50+ Po PicoKing i Plazmie He-Tech 50ml",
    "category": "skincare",
    "categoryLabel": "Dermokosmetyki",
    "price": 145,
    "stock": 27,
    "minStock": 10,
    "location": "Strefa Estetyki · Gabinet E1",
    "supplier": "BM Aesthetics Lab",
    "description": "Fotoprotekcja szerokopasmowa UVA/UVB/HEV bez filtrów drażniących — obowiązkowa ochrona po usuwaniu przebarwień i blizn.",
    "medicalNote": "Chroni przed wtórną hiperpigmentacją pozapalną po zabiegach laserowych.",
    "requiresConsultation": false
  },
  {
    "id": "maska-hydrozelowa-estetyka",
    "sku": "CML-EST-19",
    "name": "Chłodząca Maska Hydrożelowa Po Zabiegach Estetycznych (5 szt.)",
    "category": "post_op",
    "categoryLabel": "Preparaty Po Zabiegach",
    "price": 175,
    "stock": 7,
    "minStock": 10,
    "location": "Chłodnia Estetyki · Półka E2",
    "supplier": "BM Aesthetics Lab",
    "description": "Płatki celulozowo-hydrożelowe z pantenolem B5 i ektoiną do bezpośredniego ukojenia skóry po Virtue RF oraz plazmie helowej.",
    "medicalNote": "Przechowywać w temperaturze 4–12°C; stosować bezpośrednio po zabiegu.",
    "requiresConsultation": false
  },
  {
    "id": "pakiet-analiza-skory-3d",
    "sku": "CML-EST-20",
    "name": "Konsultacja Estetyczna z Cyfrową Analizą Skóry 3D",
    "category": "packages",
    "categoryLabel": "Pakiety Zabiegowe",
    "price": 300,
    "originalPrice": 350,
    "stock": 15,
    "minStock": 5,
    "location": "Strefa Estetyki · Pracownia 3D",
    "supplier": "BM Clinic Estetyka",
    "description": "Komputerowa ocena naczynek, porów, przebarwień i gęstości skóry wraz z indywidualnym planem terapii na rok.",
    "medicalNote": "Kwota konsultacji odliczana od pierwszego zabiegu laserowego powyżej 1200 zł.",
    "badge": "VIP Estetyka",
    "requiresConsultation": false
  },
  {
    "id": "swiatlowod-radialny-1470nm",
    "sku": "CML-MAT-21",
    "name": "Światłowód Jednorazowy Radialny 1470nm (FiLaC / EVLA — Rozchód Zabiegowy)",
    "category": "post_op",
    "categoryLabel": "Preparaty Po Zabiegach",
    "price": 890,
    "stock": 4,
    "minStock": 8,
    "location": "Sala Zabiegowa · Magazyn Sterylny",
    "supplier": "Biolitec / LaserMed PL",
    "description": "Sterylne włókno laserowe 360° do ablacji przetok odbytu (FiLaC) oraz żył odpiszczelowych (EVLA). Pozycja rozchodowa.",
    "medicalNote": "Wyrób medyczny kl. IIb — wyłącznie do użytku na bloku zabiegowym kliniki.",
    "badge": "Krytyczny stan",
    "requiresConsultation": true
  },
  {
    "id": "pianka-preop-chx2",
    "sku": "CML-HYG-22",
    "name": "Roztwór Myjący Pre-Op z Chlorheksydyną 2% CML Prep 250ml",
    "category": "hygiene",
    "categoryLabel": "Higiena & Pielęgnacja",
    "price": 55,
    "stock": 52,
    "minStock": 15,
    "location": "Magazyn Główny · Regał H1",
    "supplier": "Schülke Polska",
    "description": "Antybakteryjny preparat do przygotowania skóry wieczorem przed oraz rano w dniu planowanego zabiegu chirurgicznego.",
    "medicalNote": "Zmniejsza florę bakteryjną i ryzyko infekcji miejsca operowanego.",
    "requiresConsultation": false
  },
  {
    "id": "regencollagen-saszetki",
    "sku": "CML-SUP-23",
    "name": "Kolagen Peptydowy + Witamina C 1000mg CML RegenCollagen (30 sasz.)",
    "category": "supplements",
    "categoryLabel": "Suplementy & Błonnik",
    "price": 139,
    "originalPrice": 165,
    "stock": 19,
    "minStock": 10,
    "location": "Magazyn Suchy · Regał S2",
    "supplier": "BioMedica Nutra",
    "description": "Hydrolizowane peptydy kolagenowe typu I i III z cynkiem i miedzią wspierające gojenie tkanek po zabiegach proktologicznych i estetycznych.",
    "medicalNote": "Zalecana kuracja 30 dni po zabiegu lub laseroterapii.",
    "requiresConsultation": false
  },
  {
    "id": "kompres-alginianowy-steril",
    "sku": "CML-POST-24",
    "name": "Sterylny Kompres Alginianowy na Rany Przewlekłe 10x10cm (10 szt.)",
    "category": "post_op",
    "categoryLabel": "Preparaty Po Zabiegach",
    "price": 110,
    "stock": 0,
    "minStock": 10,
    "location": "Sala Zabiegowa · Szafa Opatrunkowa",
    "supplier": "ConvaTec Polska",
    "description": "Chłonny opatrunek alginianowo-wapniowy po zabiegu wycięcia torbieli pilonidalnej oraz trudno gojących się ubytków skóry.",
    "medicalNote": "Wymaga pilnego domówienia z hurtowni — stan magazynowy 0 szt.",
    "badge": "Do zamówienia",
    "requiresConsultation": false
  }
];

function writeAtomic(products: ShopInventoryProduct[]): void {
  fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
  const tmpFile = `${DATA_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(products, null, 2), 'utf8');
  fs.renameSync(tmpFile, DATA_FILE);
}

export function getShopInventory(): ShopInventoryProduct[] {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      writeAtomic(INITIAL_SHOP_INVENTORY);
      return INITIAL_SHOP_INVENTORY;
    }
    const parsed = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed as ShopInventoryProduct[];
    }
  } catch {
    // Fall back to defaults below
  }
  return INITIAL_SHOP_INVENTORY;
}

export function summarizeInventory(products: ShopInventoryProduct[]): ShopInventorySummary {
  return {
    totalSku: products.length,
    totalItems: products.reduce((sum, p) => sum + Math.max(0, p.stock), 0),
    totalValuePln: products.reduce((sum, p) => sum + Math.max(0, p.price) * Math.max(0, p.stock), 0),
    lowStockCount: products.filter((p) => p.stock > 0 && p.stock <= (p.minStock ?? 10)).length,
    outOfStockCount: products.filter((p) => p.stock === 0).length,
  };
}

export function updateInventoryProduct(
  patch: Partial<ShopInventoryProduct> & { id: string }
): ShopInventoryProduct[] {
  const current = getShopInventory();
  const next = current.map((item) => {
    if (item.id !== patch.id) return item;
    const category = (patch.category || item.category) as ShopCategory;
    return {
      ...item,
      ...patch,
      category,
      categoryLabel: CATEGORY_LABELS[category] || item.categoryLabel,
      price: Math.max(0, Number(patch.price ?? item.price) || 0),
      stock: Math.max(0, Number(patch.stock ?? item.stock) || 0),
    };
  });
  writeAtomic(next);
  return next;
}

export function addInventoryProduct(
  draft: Omit<ShopInventoryProduct, 'id' | 'categoryLabel'> & { id?: string }
): ShopInventoryProduct[] {
  const current = getShopInventory();
  const slugBase =
    draft.id ||
    draft.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') ||
    `cml-${Date.now()}`;
  const uniqueId = current.some((p) => p.id === slugBase)
    ? `${slugBase}-${Date.now().toString().slice(-4)}`
    : slugBase;
  const category = (draft.category || 'post_op') as ShopCategory;
  const created: ShopInventoryProduct = {
    id: uniqueId,
    sku: draft.sku || `CML-SKU-${Date.now().toString().slice(-4)}`,
    name: draft.name,
    category,
    categoryLabel: CATEGORY_LABELS[category] || 'Preparaty Po Zabiegach',
    price: Math.max(0, Number(draft.price) || 0),
    originalPrice: draft.originalPrice ? Math.max(0, Number(draft.originalPrice)) : undefined,
    stock: Math.max(0, Number(draft.stock) || 0),
    minStock: draft.minStock !== undefined ? Math.max(1, Number(draft.minStock) || 10) : 10,
    location: draft.location || 'Magazyn Główny · ul. Targowa 44',
    supplier: draft.supplier || 'BM Clinic',
    description: draft.description || 'Produkt medyczny BM Clinic / CML.',
    medicalNote: draft.medicalNote || 'Skonsultowane z zespołem chirurgicznym.',
    badge: draft.badge || undefined,
    requiresConsultation: Boolean(draft.requiresConsultation),
  };
  const next = [created, ...current];
  writeAtomic(next);
  return next;
}

export function deleteInventoryProduct(id: string): ShopInventoryProduct[] {
  const current = getShopInventory();
  const next = current.filter((p) => p.id !== id);
  writeAtomic(next);
  return next;
}

export function resetInventoryProducts(): ShopInventoryProduct[] {
  writeAtomic(INITIAL_SHOP_INVENTORY);
  return INITIAL_SHOP_INVENTORY;
}
