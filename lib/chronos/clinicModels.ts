import { formatLocalDateOnly } from './calendarSync';

export interface ClinicParameterRange {
  label: string;
  value: string;
}

export interface ClinicDeviceRecord {
  id: string;
  name: string;
  modelOrSerial: string;
  clinicLocation: string; // User-fillable clinic location field ("" when awaiting completion)
  roomName: string;
  status: 'operational' | 'in_use' | 'maintenance';
  usedHours: number;
  maxServiceHours: number;
  usedPulses: number;
  maxPulses: number;
  lastServiceDate: string;
  nextServiceDate: string;
  wearNotes: string;
  ownerId: string;
  collaboratorEmails: string[];
  // Specyfikacja kliniczna, zdjęcie aparatu i zakresy parametrów pracy (z dokumentacji PDF)
  imageUrl?: string;
  category?: string;
  technologySummary?: string;
  parameterRanges?: ClinicParameterRange[];
  handpiecesSummary?: string;
  indicationsSummary?: string;
  sourceDocument?: string;
}

export interface ClinicTreatmentRecord {
  id: string;
  deviceId: string;
  deviceName: string;
  clinicLocation: string; // User-fillable clinic location field
  procedureName: string;
  patientRef: string;
  operatorName: string;
  scheduledDate: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  plannedPulses: number;
  durationMinutes: number;
  status: 'planned' | 'confirmed' | 'completed' | 'cancelled';
  usageLogged: boolean;
  notes: string;
  ownerId: string;
  collaboratorEmails: string[];
}

export const LEGACY_DEMO_DEVICE_IDS = new Set(['dev_demo_1', 'dev_demo_2', 'dev_demo_3']);

export function getMondayOfWeek(anchorDateStr: string): Date {
  const parsed = anchorDateStr ? new Date(`${anchorDateStr.slice(0, 10)}T12:00:00`) : new Date();
  const safe = isNaN(parsed.getTime()) ? new Date() : parsed;
  const dayOfWeek = (safe.getDay() + 6) % 7; // 0 = Monday, 6 = Sunday
  const monday = new Date(safe);
  monday.setDate(safe.getDate() - dayOfWeek);
  monday.setHours(0, 0, 0, 0);
  return monday;
}

export function buildWeekDays(anchorDateStr: string): Array<{
  dateStr: string;
  shortDay: string;
  dayNumber: number;
  monthShort: string;
}> {
  const shortLabels = ['Pon', 'Wt', 'Śr', 'Czw', 'Pt', 'Sob', 'Ndz'];
  const monday = getMondayOfWeek(anchorDateStr);

  return shortLabels.map((shortDay, idx) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + idx);
    return {
      dateStr: formatLocalDateOnly(d),
      shortDay,
      dayNumber: d.getDate(),
      monthShort: d.toLocaleDateString('pl-PL', { month: 'short' }),
    };
  });
}

export function computeMinutesBetween(startTime: string, endTime: string): number {
  const [sh, sm] = startTime.split(':').map(Number);
  const [eh, em] = endTime.split(':').map(Number);
  if ([sh, sm, eh, em].some((n) => Number.isNaN(n))) return 60;
  const diff = eh * 60 + em - (sh * 60 + sm);
  return diff > 0 ? Math.min(diff, 1440) : 60;
}

export function createInitialDemoDevices(): ClinicDeviceRecord[] {
  const today = new Date();
  const daysAgo = (n: number) => formatLocalDateOnly(new Date(today.getTime() - 86400000 * n));
  const daysFromNow = (n: number) => formatLocalDateOnly(new Date(today.getTime() + 86400000 * n));
  const mainClinic = 'BM Clinic · ul. Targowa 44, Warszawa';

  return [
    {
      id: 'dev_secret_rf2',
      name: 'Secret RF® 2.0',
      modelOrSerial: 'ILOODA-SRF20-CE/FDA',
      clinicLocation: mainClinic,
      roomName: 'Gabinet Estetyki i RF 1',
      status: 'operational',
      usedHours: 12,
      maxServiceHours: 600,
      usedPulses: 4200,
      maxPulses: 250000,
      lastServiceDate: daysAgo(24),
      nextServiceDate: daysFromNow(65),
      wearNotes: 'Smooth Needling™ skalibrowane. Zapasy kartridży 10/25/64 pin oraz końcówek SmartCure™ w normie.',
      ownerId: 'local_owner',
      collaboratorEmails: ['biuro@bmclinic.co'],
      imageUrl: '/devices/secret-rf-2.webp',
      category: 'RF Mikroigłowa + Mono-Polar RF',
      technologySummary:
        'System frakcyjnej radiofrekwencji mikroigłowej (Smooth Needling™) z modułem Mono-Polar RF i termokoagulacją SmartCure™ do liftingu, redukcji blizn i przebudowy kolagenu.',
      parameterRanges: [
        { label: 'Częstotliwość RF', value: '2 MHz' },
        { label: 'Moc maks.', value: '25 W (10/25 pin) · 70 W (64 pin) · 9 W (SmartCure)' },
        { label: 'Głębokość igieł', value: '0.5–3.5 mm (skok 0.1 mm, ø 0.25 mm)' },
        { label: 'Czas emisji RF', value: '50–950 ms (Mono-Polar: 1–50 min)' },
        { label: 'Intensywność', value: '0–100% (skok 10%)' },
        { label: 'Repetycja', value: '0.2 / 0.5 / 0.8 / 1 / 2 s / single' },
      ],
      handpiecesSummary:
        '2× głowica RF mikroigłowa (kartridże 10 / 25 / 64 pin półizolowane i nieizolowane), Mono-Polar RF (ø 15 mm), SmartCure™ (igły K3i ø 0.075 mm, AC-01 1.5 mm, kaniule 27G/22G/19G).',
      indicationsSummary:
        'Lifting niechirurgiczny, zmarszczki, blizny potrądzikowe, rozstępy, nadpotliwość, ujędrnianie skóry, zmiany naczyniowe i trądzik.',
      sourceDocument: 'Secret_20.pdf',
    },
    {
      id: 'dev_angieultra_hifu_6in1',
      name: 'ANGIEULTRA 6-in-1 HIFU (FU5)',
      modelOrSerial: 'ANGIE-FU5-6IN1',
      clinicLocation: mainClinic,
      roomName: 'Gabinet Estetyki i RF 1',
      status: 'operational',
      usedHours: 10,
      maxServiceHours: 600,
      usedPulses: 2800,
      maxPulses: 200000,
      lastServiceDate: daysAgo(16),
      nextServiceDate: daysFromNow(74),
      wearNotes: 'Komplet 14 kartridży (1.5–13 mm), głowice 12D, HI 360°, Lipohifu, DEP, Fractional RF i ginekologiczna sprawdzone.',
      ownerId: 'local_owner',
      collaboratorEmails: ['biuro@bmclinic.co'],
      imageUrl: '/devices/angieultra-hifu-6in1.webp',
      category: 'Ultradźwięki HIFU 6-w-1 + Lipohifu + DEP + RF',
      technologySummary:
        'Pionowa platforma 6-w-1 łącząca skupione ultradźwięki HIFU (single-line i multi-line 12D do warstwy SMAS), Lipohifu 24×24, precyzyjną głowicę HI 360°, bezigłową elektroporację DEP, Fractional RF oraz głowicę ginekologiczną.',
      parameterRanges: [
        { label: 'Częstotliwość kartridży', value: '4–7 MHz (silnik Japan Motor)' },
        { label: 'Energia HIFU', value: '0.1–3.0 J (twarz 0.7–1.5 J · ciało 1.0–2.0 J)' },
        { label: 'Głębokości twarz / ciało', value: '1.5 / 2.0 / 3.0 / 4.5 mm · 6.0 / 8.0 / 9.0 / 12.0 / 13.0 mm' },
        { label: 'Kartridże / Linie', value: '14 szt. · Multi-row maks. 12 linii · HI 360° (40 000 strz.)' },
        { label: 'Tryb ginekologiczny', value: '3.0 / 4.5 mm · 0.7–1.2 J · 360° (144 strzały)' },
        { label: 'Ekran / Zasilanie / Waga', value: '12.1" dotykowy · 110/220 V · 92 kg' },
      ],
      handpiecesSummary:
        '6 głowic: 12D HIFU (single + multi-line), Lipohifu (24×24, 8/13 mm), HI 360° (okolice oczu/ust/nosa), DEP (bezigłowe wprowadzanie substancji), Fractional RF (S/M/L, 0.5–1.2 mm), Vaginal HIFU 360°.',
      indicationsSummary:
        'Nieoperacyjny lifting twarzy (SMAS), szyi i dekoltu, modelowanie owalu i linii żuchwy, okolica oka, redukcja tkanki tłuszczowej brzucha/ud/ramion, ujędrnianie po ciąży, ginekologia estetyczna.',
      sourceDocument: 'Vertical_6_in_1_HIFU_machine_catalog.pdf + Kocham Milenkę/HiFu',
    },
    {
      id: 'dev_plasmapro_ps30',
      name: 'PlasmaPro™ PS30 (Fusion Plasma)',
      modelOrSerial: 'WKL-PS30-FUSION',
      clinicLocation: mainClinic,
      roomName: 'Gabinet Estetyki i RF 1',
      status: 'operational',
      usedHours: 6,
      maxServiceHours: 500,
      usedPulses: 1500,
      maxPulses: 150000,
      lastServiceDate: daysAgo(18),
      nextServiceDate: daysFromNow(72),
      wearNotes: 'Sprawdzić ciśnienie reduktora Argonu/Helu (0.1–0.2 MPa) oraz czystość gazu ≥ 99.9% przed sesją.',
      ownerId: 'local_owner',
      collaboratorEmails: ['biuro@bmclinic.co'],
      imageUrl: '/devices/plasmapro-ps30.webp',
      category: 'Zimna i Ciepła Plazma 2-w-1',
      technologySummary:
        'System Fusion Cold & Hot Plasma jonizujący argon lub hel (lub w trybie bezgazowym) do sterylizacji, leczenia trądziku, liftingu powiek, redukcji przebarwień i blizn.',
      parameterRanges: [
        { label: 'Temp. zimnej plazmy', value: '30–70°C (bez uszkodzeń termicznych)' },
        { label: 'Tryby pracy', value: 'Ciągły (Continuous) / Impulsowy (Pulse)' },
        { label: 'Gaz roboczy', value: 'Argon lub Hel (≥ 99.9%) / bezgazowo' },
        { label: 'Ciśnienie / przepływ', value: '0.1–0.2 MPa · przepływ 90–100%' },
        { label: 'Czas sesji / odstęp', value: '20–30 min (komplet 60–90 min), co 6–8 tyg.' },
        { label: 'Zasilanie / Ekran', value: '110–220 V · ekran 12" · 15 kg' },
      ],
      handpiecesSummary:
        '1 rękojeść + 11 sond wielorazowych: Hyper Plasma A/B, Plasma Roller/Derma, Diamond Plasma, Plasma Jet, Ozone Plasma.',
      indicationsSummary:
        'Odmładzanie, lifting powiek/szyi/brzucha, trądzik i dezynfekcja skóry oraz skóry głowy, przebarwienia/melasma, blizny, rozstępy, usuwanie punktowych zmian.',
      sourceDocument: 'PS30_CATALOGUE_2.pdf + English_PS30_user_manual_2.pdf',
    },
    {
      id: 'dev_lavclear_1927_1550',
      name: 'Cocoon LavClear® 1927 / 1550 nm',
      modelOrSerial: 'CCN-LAVCLEAR-DUAL',
      clinicLocation: mainClinic,
      roomName: 'Gabinet Laseroterapii 1',
      status: 'operational',
      usedHours: 10,
      maxServiceHours: 600,
      usedPulses: 4800,
      maxPulses: 300000,
      lastServiceDate: daysAgo(21),
      nextServiceDate: daysFromNow(60),
      wearNotes: 'Optyka tulowa 1927/1550 nm czysta, skaner frakcyjny i końcówki ginekologiczne po przeglądzie.',
      ownerId: 'local_owner',
      collaboratorEmails: ['biuro@bmclinic.co'],
      imageUrl: '/devices/cocoon-lavclear-1927-1550.webp',
      category: 'Laser Tulowy Dualny 1927/1550 nm',
      technologySummary:
        'Dualny frakcyjny laser tulowy (ablacyjny i nieablacyjny) łączący głęboką przebudowę skóry właściwej (1550 nm) z redukcją przebarwień naskórkowych (1927 nm), bezpieczny dla ciemniejszych fototypów.',
      parameterRanges: [
        { label: 'Długości fali', value: '1927 nm / 1550 nm' },
        { label: 'Moc lasera', value: '30 W / 40 W' },
        { label: 'Rozmiar plamki', value: '0–200 µm' },
        { label: 'Szerokość impulsu', value: '0.1 µs – 5 ms' },
        { label: 'Pole skanowania', value: '1×1 mm – 8×8 mm' },
        { label: 'Odstęp punktów', value: '0.1–2 mm' },
      ],
      handpiecesSummary:
        'Tryby: Non-invasive (lifting), Fractional (naskórek + skóra właściwa), Sliding (szybkie skanowanie), Private (3 końcówki do ginekologii estetycznej).',
      indicationsSummary:
        'Melasma, przebarwienia posłoneczne/starcze, zmarszczki, blizny, rozstępy, rozszerzone pory, łysienie łojotokowe, ginekologia estetyczna.',
      sourceDocument: 'Cocoon_1927nm+1550nm.pdf',
    },
    {
      id: 'dev_picoking_el950',
      name: 'Winkonlaser PicoKing™ EL950',
      modelOrSerial: 'WKL-EL950-PICO',
      clinicLocation: mainClinic,
      roomName: 'Gabinet Laseroterapii 1',
      status: 'operational',
      usedHours: 12,
      maxServiceHours: 600,
      usedPulses: 7500,
      maxPulses: 500000,
      lastServiceDate: daysAgo(15),
      nextServiceDate: daysFromNow(75),
      wearNotes: '7-przegubowe ramię optyczne wyjustowane, profil wiązki Flat-Top w normie.',
      ownerId: 'local_owner',
      collaboratorEmails: ['biuro@bmclinic.co'],
      imageUrl: '/devices/picoking-el950.webp',
      category: 'Laser Pikosekundowy Nd:YAG / Aleksandrytowy',
      technologySummary:
        'Laser pikosekundowy z 7-przegubowym ramieniem optycznym i wiązką Flat-Top (efekt fotoakustyczny PressureWave) do usuwania tatuaży wszystkich kolorów, przebarwień i blizn.',
      parameterRanges: [
        { label: 'Długości fali', value: '1064 / 532 / 755 nm (+1320 nm Carbon; opc. 585/650 nm)' },
        { label: 'Czas impulsu', value: '750 ps (450–750 ps)' },
        { label: 'Energia impulsu', value: '1200–3000 mJ @ 1064 nm · 600 mJ @ 532 nm' },
        { label: 'Long Pulse 1064 nm', value: '1–50 J/cm²' },
        { label: 'Częstotliwość', value: '1–10 Hz' },
        { label: 'Plamka / Moc', value: '2–10 mm · 3000 W · ekran 15.6"' },
      ],
      handpiecesSummary:
        'Głowice: 1064/532 nm, Honeycomb 755 nm, Round Honeycomb, Square Lattice, Big Spot, Carbon Peel 1320 nm (opc. 650 nm / 585 nm).',
      indicationsSummary:
        'Tatuaże wszystkich kolorów, melasma, przebarwienia, blizny potrądzikowe, zmarszczki, peeling węglowy Hollywood, fotoodmładzanie.',
      sourceDocument: 'EL950catalogue(1).pdf + English_EL950_user_manual_2.pdf',
    },
    {
      id: 'dev_cl300_dual',
      name: 'Winkonlaser CL300 (755 + 1064 nm)',
      modelOrSerial: 'WKL-CL300-DUAL',
      clinicLocation: mainClinic,
      roomName: 'Gabinet Laseroterapii 2',
      status: 'operational',
      usedHours: 10,
      maxServiceHours: 600,
      usedPulses: 6400,
      maxPulses: 500000,
      lastServiceDate: daysAgo(12),
      nextServiceDate: daysFromNow(78),
      wearNotes: 'Światłowód i chłodzenie wodne sprawdzone; weryfikować poziom kriogenu R134a dla opcji DCD (10–50 ms).',
      ownerId: 'local_owner',
      collaboratorEmails: ['biuro@bmclinic.co'],
      imageUrl: '/devices/cl300-long-pulse.webp',
      category: 'Laser Długopulsowy Aleksandryt + Nd:YAG',
      technologySummary:
        'Dwufalowy światłowodowy laser długopulsowy Aleksandrytowy (755 nm) + Nd:YAG (1064 nm) do depilacji wszystkich fototypów, zamykania naczyń i leczenia grzybicy paznokci.',
      parameterRanges: [
        { label: 'Długości fali', value: '755 nm (Aleksandryt) + 1064 nm (Nd:YAG)' },
        { label: 'Energia / Fluencja', value: 'do 60 J @ 755 nm · do 110 J @ 1064 nm (1–110 J/cm²)' },
        { label: 'Szerokość impulsu', value: '0.25–100 ms' },
        { label: 'Częstotliwość', value: '0.5–10 Hz' },
        { label: 'Moc / Plamki', value: '5000 W · 7 plamek: 3/12/16/18 mm (opc. 6/10/24 mm)' },
        { label: 'Chłodzenie', value: 'Wodne + opc. DCD kriogen R134a (10–50 ms)' },
      ],
      handpiecesSummary:
        'Światłowodowa głowica długopulsowa z wymiennymi soczewkami plamki 3 / 12 / 16 / 18 mm (opcjonalnie 6 / 10 / 24 mm) i modułem chłodzenia DCD.',
      indicationsSummary:
        'Depilacja laserowa (fototypy I–VI), teleangiektazje, rumień, żyły siatkowate nóg (1–3 mm), naczyniaki, onychomikoza, odmładzanie nieablacyjne.',
      sourceDocument: 'English_CL300_2.pdf',
    },
    {
      id: 'dev_dm60_areslite',
      name: 'Winkonlaser DM60 (AresLite®)',
      modelOrSerial: 'WKL-DM60-4WAVE',
      clinicLocation: mainClinic,
      roomName: 'Gabinet Laseroterapii 2',
      status: 'in_use',
      usedHours: 14,
      maxServiceHours: 800,
      usedPulses: 18500,
      maxPulses: 2000000,
      lastServiceDate: daysAgo(19),
      nextServiceDate: daysFromNow(70),
      wearNotes: 'Pasek USA Coherent stabilny, zbiornik wody 6 L wymieniony. 4 magnetyczne końcówki + sonda mieszków gotowe.',
      ownerId: 'local_owner',
      collaboratorEmails: ['biuro@bmclinic.co'],
      imageUrl: '/devices/dm60-areslite.webp',
      category: 'Laser Diodowy Depilacyjny 4-Falowy',
      technologySummary:
        'Bez-kryształowy laser diodowy dużej mocy (USA Coherent) z 4 długościami fal (755+808+940+1064 nm) i 4 magnetycznymi końcówkami do szybkiej depilacji fototypów I–VI.',
      parameterRanges: [
        { label: 'Długości fali', value: '808 nm / 4 fale: 755+808+940+1064 nm' },
        { label: 'Moc wyjściowa', value: '5000 W (laser bar 1800 W / 3000 W)' },
        { label: 'Częstotliwość', value: '1–20 Hz (FHR domyślnie 10 Hz)' },
        { label: 'Gęstość energii', value: '3–25 J/cm² (twarz / SR: 6–8 J)' },
        { label: 'Plamki magnetyczne', value: 'ø 6 mm · 12×12 · 12×24 · 12×36 mm' },
        { label: 'Chłodzenie / Ekran', value: 'Powietrze+Woda+TEC+Szafir (6 L) · 15.6"' },
      ],
      handpiecesSummary:
        'Tryby FHR (10 Hz szybkie skanowanie), HR (depilacja), SR (odmładzanie/pory); 4 końcówki magnetyczne (nos/uszy, twarz, bikini/pachy, duże partie) + sonda detekcji mieszków.',
      indicationsSummary:
        'Trwała depilacja laserowa wszystkich fototypów (I–VI) i partii ciała, odmładzanie skóry i zwężanie porów.',
      sourceDocument: 'English_DM60.pdf',
    },
    {
      id: 'dev_ipl_bm14',
      name: 'System Vertical IPL (BM14)',
      modelOrSerial: 'BM14-VIPL-2000W',
      clinicLocation: mainClinic,
      roomName: 'Gabinet Fototerapii & IPL',
      status: 'operational',
      usedHours: 6,
      maxServiceHours: 500,
      usedPulses: 3200,
      maxPulses: 300000,
      lastServiceDate: daysAgo(28),
      nextServiceDate: daysFromNow(62),
      wearNotes: 'Chłodzenie kontaktowe do -15°C sprawne, zestaw filtrów (480 / 550 / 640 nm standard + opcjonalne 430–750 nm) czysty.',
      ownerId: 'local_owner',
      collaboratorEmails: ['biuro@bmclinic.co'],
      imageUrl: '/devices/vertical-ipl-bm14.webp',
      category: 'Intensywne Światło Pulsacyjne (Vertical IPL + RF)',
      technologySummary:
        'Wielofunkcyjna platforma Vertical IPL + RF z aktywnym chłodzeniem kontaktowym do -15°C i wymiennymi filtrami falowymi (430–750 / 1200 nm) do fotoodmładzania, depilacji i terapii naczyń/trądziku.',
      parameterRanges: [
        { label: 'Filtry falowe', value: '480 / 550 / 640 nm (std) · 9 filtrów 430–750 / 1200 nm' },
        { label: 'Gęstość energii', value: '1–50 J/cm²' },
        { label: 'Częstotliwość / Impuls', value: '1–10 Hz · szerokość 1–15 ms · interwał 1–5 s' },
        { label: 'Rozmiar plamki', value: '10×40 mm / 12×30 mm' },
        { label: 'Moc wyjściowa', value: '2000 W (zasilacz impulsowy 1500 W)' },
        { label: 'Chłodzenie / Ekran', value: 'do -15°C (5 poziomów) · ekran 12.1" · 37 kg' },
      ],
      handpiecesSummary:
        'Głowica Vertical IPL + RF z wymiennymi filtrami (430/480/515/550/560/590/640/695/750 nm) i programami HR, SR, AR, VR, WR, PR.',
      indicationsSummary:
        'Fotoepilacja, fotoodmładzanie, redukcja rumienia i pajączków, leczenie trądziku, redukcja przebarwień i zmarszczek.',
      sourceDocument: 'IPL_Catalog.pdf + English_User_Manual-IPL.pdf',
    },
    {
      id: 'dev_ems_emt_rf_sculpt',
      name: 'EMS EMT RF SCULPT',
      modelOrSerial: 'HIEMT-EMS-RF-4CH',
      clinicLocation: mainClinic,
      roomName: 'Gabinet Modelowania Sylwetki',
      status: 'operational',
      usedHours: 8,
      maxServiceHours: 1000,
      usedPulses: 16, // sesje 30-minutowe
      maxPulses: 2000,
      lastServiceDate: daysAgo(30),
      nextServiceDate: daysFromNow(90),
      wearNotes: 'System bez materiałów eksploatacyjnych (4 kanały, 5 głowic). Chłodzenie wodno-powietrzne w normie.',
      ownerId: 'local_owner',
      collaboratorEmails: ['biuro@bmclinic.co'],
      imageUrl: '/devices/ems-emt-rf-sculpt.webp',
      category: 'Modelowanie Sylwetki 3-w-1 (HIEMT + EMS + RF)',
      technologySummary:
        'Czterokanałowy system nieinwazyjnego budowania mięśni i lipolizy łączący pole elektromagnetyczne HIEMT, stymulację EMS oraz radiofrekwencję RF (bez materiałów eksploatacyjnych).',
      parameterRanges: [
        { label: 'Moc zasilania', value: '3600 VA (AC 100–240 V, 50/60 Hz)' },
        { label: 'Częstotliwość EMT', value: '1–10 Hz (relaksacja) / 30–120 Hz (skurcz)' },
        { label: 'Kanały / Głowice', value: '4 kanały · 5 głowic w standardzie' },
        { label: 'Czas sesji / Seria', value: '30 min (4–8 zabiegów co 2–3 dni)' },
        { label: 'Chłodzenie', value: 'Wodne + powietrzne' },
        { label: 'Waga / Wymiary', value: '124 kg · 51.5×62.2×114.5 cm' },
      ],
      handpiecesSummary:
        '5 głowic: EMT+RF Flat (chłodzone wodą), EMT+EMS Concave (powietrzne), EMT Shoulder & Neck, poduszka EMT mięśni dna miednicy.',
      indicationsSummary:
        'Budowa mięśni, redukcja tkanki tłuszczowej, lifting pośladków, ujędrnianie brzucha/ramion/ud/łydek, trening mięśni dna miednicy.',
      sourceDocument: 'EMS_EMT_RF_SCULPT_catalog.pdf',
    },
    {
      id: 'dev_pmst_neo',
      name: 'Physio Magneto Neo (PMST-Neo)',
      modelOrSerial: 'PMST-NEO-NIRS',
      clinicLocation: mainClinic,
      roomName: 'Gabinet Fizjoterapii & Regeneracji',
      status: 'operational',
      usedHours: 4,
      maxServiceHours: 1000,
      usedPulses: 12, // sesje terapeutyczne
      maxPulses: 3000,
      lastServiceDate: daysAgo(14),
      nextServiceDate: daysFromNow(105),
      wearNotes: 'Pierścień PMST oraz uchwyt NIRS sprawne (możliwa praca równoczesna). Kontrola statywu i chłodzenia OK.',
      ownerId: 'local_owner',
      collaboratorEmails: ['biuro@bmclinic.co'],
      imageUrl: '/devices/pmst-neo.webp',
      category: 'Magnetoterapia PMST + Fototerapia NIRS',
      technologySummary:
        'Dwumodułowy aparat do fizjoterapii i regeneracji łączący pulsacyjne pole magnetyczne wysokiej/niskiej częstotliwości (ST/MT) ze spektroskopią bliskiej podczerwieni NIRS (praca osobna lub równoczesna).',
      parameterRanges: [
        { label: 'PMST-ST (supertransd.)', value: '1000–3000 Hz (F1: 1 kHz, F2: 3 kHz, F3: 2 kHz)' },
        { label: 'PMST-MT (magnetotransd.)', value: '1–100 Hz (F1: 1–35, F2: 1–50, F3: 1–28 Hz)' },
        { label: 'Intensywność PM / NIRS', value: 'PM: 5–100% · NIRS: 10–100%' },
        { label: 'Długości fali NIRS', value: '620–660 nm (widzialne) + 940 nm (IR)' },
        { label: 'Częstotliwość NIRS', value: 'Tryb ciągły – 100 Hz' },
        { label: 'Czas sesji / Ekran', value: 'PM: 5–20 min · NIRS: 20–30 min (6–8 sesji co 3–5 dni) · 10.4"' },
      ],
      handpiecesSummary:
        'Uchwyt pierścieniowy PM na ramieniu statywowym + uchwyt NIRS (możliwy montaż współosiowy wewnątrz pierścienia PM).',
      indicationsSummary:
        'Bóle mięśni i stawów, urazy i obrzęki stawowe, zapalenia ścięgien (Achilles, łokieć, bark, cieśń nadgarstka), dyskopatie szyjne/lędźwiowe, regeneracja tkanek i poprawa krążenia.',
      sourceDocument: 'Instrukcja_obsługi_w_języku_polskim.pdf',
    },
  ];
}

export function upgradeOrEnrichClinicDevices(existing: ClinicDeviceRecord[]): {
  devices: ClinicDeviceRecord[];
  changed: boolean;
} {
  const catalog = createInitialDemoDevices();
  if (!Array.isArray(existing) || existing.length === 0) {
    return { devices: catalog, changed: true };
  }

  // Automatyczny upgrade, jeśli w localStorage/chmurze zostały wyłącznie 3 stare urządzenia demonstracyjne
  const isOnlyLegacyDemo = existing.every((d) => LEGACY_DEMO_DEVICE_IDS.has(d.id));
  if (isOnlyLegacyDemo) {
    return { devices: catalog, changed: true };
  }

  const catalogById = new Map(catalog.map((d) => [d.id, d]));
  const catalogByName = new Map(catalog.map((d) => [d.name.trim().toLowerCase(), d]));
  let changed = false;

  const enriched = existing.map((device) => {
    const match =
      catalogById.get(device.id) || catalogByName.get((device.name || '').trim().toLowerCase());
    if (!match) return device;
    const LEGACY_INFLATED_HOURS: Record<string, number> = {
      dev_secret_rf2: 142.5,
      dev_angieultra_hifu_6in1: 112,
      dev_plasmapro_ps30: 88,
      dev_lavclear_1927_1550: 164,
      dev_picoking_el950: 210.5,
      dev_cl300_dual: 195,
      dev_dm60_areslite: 284,
      dev_ipl_bm14: 118,
      dev_ems_emt_rf_sculpt: 176,
      dev_pmst_neo: 94,
    };
    const hasLegacyInflatedUsage = LEGACY_INFLATED_HOURS[device.id] === device.usedHours;
    const needsEnrich =
      hasLegacyInflatedUsage ||
      !device.imageUrl ||
      !device.parameterRanges ||
      device.parameterRanges.length === 0 ||
      !device.technologySummary ||
      !device.category;
    if (!needsEnrich) {
      return device;
    }
    changed = true;
    return {
      ...device,
      usedHours: hasLegacyInflatedUsage ? match.usedHours : device.usedHours,
      usedPulses: hasLegacyInflatedUsage ? match.usedPulses : device.usedPulses,
      imageUrl: device.imageUrl || match.imageUrl,
      category: device.category || match.category,
      technologySummary: device.technologySummary || match.technologySummary,
      parameterRanges:
        device.parameterRanges && device.parameterRanges.length > 0
          ? device.parameterRanges
          : match.parameterRanges,
      handpiecesSummary: device.handpiecesSummary || match.handpiecesSummary,
      indicationsSummary: device.indicationsSummary || match.indicationsSummary,
      sourceDocument: device.sourceDocument || match.sourceDocument,
    };
  });

  // Automatyczne dołączenie ANGIEULTRA 6-in-1 HIFU, jeśli w pamięci jest poprzedni 9-elementowy katalog PDF
  const hasHifu = enriched.some((d) => d.id === 'dev_angieultra_hifu_6in1');
  const hasSecretAndPico =
    enriched.some((d) => d.id === 'dev_secret_rf2') &&
    enriched.some((d) => d.id === 'dev_picoking_el950');
  if (!hasHifu && hasSecretAndPico) {
    const hifuItem = catalogById.get('dev_angieultra_hifu_6in1');
    if (hifuItem) {
      enriched.splice(1, 0, hifuItem);
      changed = true;
    }
  }

  return { devices: enriched, changed };
}

export function mergeMissingCatalogDevices(existing: ClinicDeviceRecord[]): {
  devices: ClinicDeviceRecord[];
  addedCount: number;
} {
  const { devices: base } = upgradeOrEnrichClinicDevices(existing);
  const catalog = createInitialDemoDevices();
  const existingIds = new Set(base.map((d) => d.id));
  const existingNames = new Set(base.map((d) => d.name.trim().toLowerCase()));

  const toAdd = catalog.filter(
    (item) => !existingIds.has(item.id) && !existingNames.has(item.name.trim().toLowerCase()),
  );
  return {
    devices: [...base, ...toAdd],
    addedCount: toAdd.length,
  };
}

export function createInitialDemoTreatments(): ClinicTreatmentRecord[] {
  const today = new Date();
  const todayStr = formatLocalDateOnly(today);
  const tomorrowStr = formatLocalDateOnly(new Date(today.getTime() + 86400000));
  const plusTwoStr = formatLocalDateOnly(new Date(today.getTime() + 86400000 * 2));
  const mainClinic = 'BM Clinic · ul. Targowa 44, Warszawa';

  return [
    {
      id: 'trt_demo_1',
      deviceId: 'dev_picoking_el950',
      deviceName: 'Winkonlaser PicoKing™ EL950',
      clinicLocation: mainClinic,
      procedureName: 'Laserowe usuwanie przebarwień / melasmy (755/1064 nm)',
      patientRef: 'Karta #BM-408',
      operatorName: 'dr Jan Bujok',
      scheduledDate: todayStr,
      startTime: '10:00',
      endTime: '11:00',
      plannedPulses: 1600,
      durationMinutes: 60,
      status: 'confirmed',
      usageLogged: false,
      notes: 'Głowica Honeycomb 755 nm, 750 ps, 5 Hz, plamka 6 mm.',
      ownerId: 'local_owner',
      collaboratorEmails: ['biuro@bmclinic.co'],
    },
    {
      id: 'trt_demo_2',
      deviceId: 'dev_secret_rf2',
      deviceName: 'Secret RF® 2.0',
      clinicLocation: mainClinic,
      procedureName: 'Termolifting RF mikroigłowy (twarz + szyja)',
      patientRef: 'Karta #BM-419',
      operatorName: 'dr Jan Bujok',
      scheduledDate: tomorrowStr,
      startTime: '12:00',
      endTime: '13:00',
      plannedPulses: 850,
      durationMinutes: 60,
      status: 'planned',
      usageLogged: false,
      notes: 'Kartridż 25 pin izolowany, głębokość 1.2–2.0 mm, 2 MHz, emisja 200 ms.',
      ownerId: 'local_owner',
      collaboratorEmails: ['biuro@bmclinic.co'],
    },
    {
      id: 'trt_demo_3',
      deviceId: 'dev_angieultra_hifu_6in1',
      deviceName: 'ANGIEULTRA 6-in-1 HIFU (FU5)',
      clinicLocation: mainClinic,
      procedureName: 'Lifting bezoperacyjny owalu i szyi HIFU 12D (SMAS 3.0 + 4.5 mm)',
      patientRef: 'Karta #BM-452',
      operatorName: 'dr Jan Bujok',
      scheduledDate: plusTwoStr,
      startTime: '14:00',
      endTime: '15:00',
      plannedPulses: 380,
      durationMinutes: 60,
      status: 'planned',
      usageLogged: false,
      notes: 'Kartridż 3.0 mm (0.8–1.2 J) + 4.5 mm (1.0–1.5 J), okolica oka HI 360° 1.5 mm.',
      ownerId: 'local_owner',
      collaboratorEmails: ['biuro@bmclinic.co'],
    },
  ];
}
