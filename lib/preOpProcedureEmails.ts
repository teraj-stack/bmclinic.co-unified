export type PreOpSpecialtyId = 'proktologia' | 'flebologia' | 'chirurgia' | 'estetyka';

export interface ConsentDocumentDef {
  code: string;
  specialty: PreOpSpecialtyId;
  shortTitle: string;
  fullTitle: string;
  docxPath: string;
  prepGuideHref: string;
  prepGuideLabel: string;
  healingHref: string;
  defaultDurationNote: string;
  preOpBullets: string[];
}

export const CONSENT_DOCUMENTS: ConsentDocumentDef[] = [
  // PROKTOLOGIA (P01 - P08)
  {
    code: 'P03',
    specialty: 'proktologia',
    shortTitle: 'Laserowe leczenie hemoroidów (LHP)',
    fullTitle: 'P03 · Informacja i świadoma zgoda — Laserowe leczenie guzków krwawniczych (LHP)',
    docxPath: '/dokumenty/zgody/P03_zgoda_BM_Clinic.docx',
    prepGuideHref: '/mcml/dla-pacjenta/przygotowanie-lhp',
    prepGuideLabel: 'Przewodnik przygotowania do zabiegu LHP',
    healingHref: '/prowadzenie-gojenia?dzial=proktologia',
    defaultDurationNote: 'Zabieg ambulatoryjny ok. 25–35 min · powrót do domu tego samego dnia',
    preOpBullets: [
      'Zjedz lekki posiłek rano — nie trzeba być na czczo przy znieczuleniu miejscowym.',
      'Przygotuj aktualny wynik morfologii oraz układu krzepnięcia (INR / APTT), jeśli został zlecony podczas kwalifikacji.',
      'Nie odstawiaj samodzielnie leków przeciwkrzepliwych bez potwierdzenia z lekarzem prowadzącym.',
    ],
  },
  {
    code: 'P04',
    specialty: 'proktologia',
    shortTitle: 'Laserowe leczenie przetoki (FiLaC)',
    fullTitle: 'P04 · Informacja i świadoma zgoda — Laserowe leczenie przetoki okołoodbytniczej (FiLaC)',
    docxPath: '/dokumenty/zgody/P04_zgoda_BM_Clinic.docx',
    prepGuideHref: '/mcml/dla-pacjenta/przygotowanie-filac',
    prepGuideLabel: 'Instrukcja przygotowania do zabiegu FiLaC',
    healingHref: '/prowadzenie-gojenia?dzial=proktologia',
    defaultDurationNote: 'Procedura oszczędzająca zwieracze · powrót do domu tego samego dnia',
    preOpBullets: [
      'W dniu zabiegu wystarczy naturalne wypróżnienie i delikatna higiena wodą bez drażniących preparatów.',
      'Zabierz dotychczasowe opisy USG transrektalnego / rezonansu miednicy oraz wyniki badań krwi.',
      'Załóż luźne, przewiewne ubranie zapewniające wygodę w drodze powrotnej.',
    ],
  },
  {
    code: 'P08',
    specialty: 'proktologia',
    shortTitle: 'Laserowe leczenie szczeliny odbytu',
    fullTitle: 'P08 · Informacja i świadoma zgoda — Laserowe leczenie szczeliny odbytu',
    docxPath: '/dokumenty/zgody/P08_zgoda_BM_Clinic.docx',
    prepGuideHref: '/mcml/leczenie/szczelina',
    prepGuideLabel: 'Informator o leczeniu szczeliny odbytu',
    healingHref: '/prowadzenie-gojenia?dzial=proktologia',
    defaultDurationNote: 'Zabieg w znieczuleniu miejscowym · ok. 20–30 minut',
    preOpBullets: [
      'Nie wykonuj samodzielnie lewatyw przed zabiegiem — mogłyby dodatkowo podrażnić śluzówkę.',
      'Zadbaj o dobre nawodnienie (min. 1,5–2 l wody dzień przed zabiegiem).',
      'Spisz w ankiecie wszystkie aktualnie stosowane maści i leki doustne.',
    ],
  },
  {
    code: 'P05',
    specialty: 'proktologia',
    shortTitle: 'Leczenie szczeliny toksyną botulinową',
    fullTitle: 'P05 · Informacja i świadoma zgoda — Leczenie szczeliny odbytu toksyną botulinową',
    docxPath: '/dokumenty/zgody/P05_zgoda_BM_Clinic.docx',
    prepGuideHref: '/mcml/leczenie/szczelina',
    prepGuideLabel: 'Przebieg podania toksyny botulinowej w proktologii',
    healingHref: '/prowadzenie-gojenia?dzial=proktologia',
    defaultDurationNote: 'Krótka procedura ambulatoryjna ok. 15 minut',
    preOpBullets: [
      'Nie wymaga bycia na czczo ani specjalnego oczyszczania jelita.',
      'Uzupełnij w ankiecie online informacje o ewentualnych chorobach nerwowo-mięśniowych i alergiach.',
    ],
  },
  {
    code: 'P02',
    specialty: 'proktologia',
    shortTitle: 'Gumkowanie hemoroidów (metoda Barrona / RBL)',
    fullTitle: 'P02 · Informacja i świadoma zgoda — Podwiązanie hemoroidów opaskami gumowymi (RBL)',
    docxPath: '/dokumenty/zgody/P02_zgoda_BM_Clinic.docx',
    prepGuideHref: '/mcml/dla-pacjenta/proktolog-faq',
    prepGuideLabel: 'Najczęstsze pytania przed zabiegiem RBL',
    healingHref: '/prowadzenie-gojenia?dzial=proktologia',
    defaultDurationNote: 'Zabieg ambulatoryjny ok. 15 minut · bez wyłączenia z pracy',
    preOpBullets: [
      'Poinformuj lekarza w ankiecie o przyjmowaniu leków rozrzedzających krew (np. aspiryna, klopidogrel, NOAC).',
      'Zjedz normalne, lekkie śniadanie i zadbaj o nawodnienie.',
    ],
  },
  {
    code: 'P06',
    specialty: 'proktologia',
    shortTitle: 'Usunięcie fałdów okołoodbytniczych',
    fullTitle: 'P06 · Informacja i świadoma zgoda — Plastyka / usunięcie fałdów okołoodbytniczych',
    docxPath: '/dokumenty/zgody/P06_zgoda_BM_Clinic.docx',
    prepGuideHref: '/mcml/dla-pacjenta/faldy-odbytu',
    prepGuideLabel: 'Przewodnik zabiegu usunięcia fałdów brzeżnych',
    healingHref: '/prowadzenie-gojenia?dzial=proktologia',
    defaultDurationNote: 'Zabieg w znieczuleniu miejscowym · ok. 25–35 minut',
    preOpBullets: [
      'Przygotuj luźną bawełnianą bieliznę oraz miękkie opatrunki jałowe na pierwsze dni gojenia.',
      'Uzupełnij ankietę zdrowotną i listę leków online najpóźniej dzień przed wizytą.',
    ],
  },
  {
    code: 'P07',
    specialty: 'proktologia',
    shortTitle: 'Skleroterapia guzków krwawniczych',
    fullTitle: 'P07 · Informacja i świadoma zgoda — Skleroterapia guzków krwawniczych',
    docxPath: '/dokumenty/zgody/P07_zgoda_BM_Clinic.docx',
    prepGuideHref: '/mcml/dla-pacjenta/proktolog-faq',
    prepGuideLabel: 'Wskazówki przed skleroterapią proktologiczną',
    healingHref: '/prowadzenie-gojenia?dzial=proktologia',
    defaultDurationNote: 'Zabieg małoinwazyjny ok. 15–20 minut',
    preOpBullets: [
      'Zgłoś w ankiecie ewentualne uczulenia na środki znieczulające lub sklerozanty.',
      'Po zabiegu możesz samodzielnie wrócić do domu.',
    ],
  },
  {
    code: 'P01',
    specialty: 'proktologia',
    shortTitle: 'Badanie proktologiczne z anoskopią/rektoskopią',
    fullTitle: 'P01 · Informacja i świadoma zgoda — Badanie proktologiczne z anoskopią',
    docxPath: '/dokumenty/zgody/P01_zgoda_BM_Clinic.docx',
    prepGuideHref: '/mcml/dla-pacjenta/proktolog-faq',
    prepGuideLabel: 'Jak przebiega spokojne badanie anoskopowe',
    healingHref: '/prowadzenie-gojenia?dzial=proktologia',
    defaultDurationNote: 'Delikatna diagnostyka w żelu znieczulającym · ok. 15–20 minut',
    preOpBullets: [
      'Nie trzeba być na czczo ani stosować środków przeczyszczających.',
      'Wystarczy spokojne wypełnienie krótkiej ankiety przed wizytą.',
    ],
  },

  // FLEBOLOGIA (F01 - F03 + Z01)
  {
    code: 'F01',
    specialty: 'flebologia',
    shortTitle: 'Laserowe leczenie żylaków (EVLT / EVLA)',
    fullTitle: 'F01 · Informacja i świadoma zgoda — Endowenozna ablacja laserowa żyły (EVLT)',
    docxPath: '/dokumenty/zgody/F01_zgoda_BM_Clinic.docx',
    prepGuideHref: '/mcml/dla-pacjenta/przygotowanie-evlt',
    prepGuideLabel: 'Checklista przygotowania do zabiegu EVLT',
    healingHref: '/prowadzenie-gojenia?dzial=flebologia',
    defaultDurationNote: 'Zabieg w znieczuleniu tumescencyjnym · od razu po zabiegu 20-min spacer',
    preOpBullets: [
      'W dniu zabiegu nie nakładaj na nogi żadnych balsamów, kremów, olejków ani samoopalaczy.',
      'Wypij 2 szklanki wody na godzinę przed wizytą i zjedz lekki posiłek.',
      'Załóż luźne spodnie oraz wygodne płaskie obuwie do spaceru w pończosze uciskowej po zabiegu.',
    ],
  },
  {
    code: 'F02',
    specialty: 'flebologia',
    shortTitle: 'Skleroterapia żylaków i naczynek',
    fullTitle: 'F02 · Informacja i świadoma zgoda — Skleroterapia piankowa/płynowa żył',
    docxPath: '/dokumenty/zgody/F02_zgoda_BM_Clinic.docx',
    prepGuideHref: '/mcml/leczenie/skleroterapia',
    prepGuideLabel: 'Zalecenia przed i po skleroterapii żył',
    healingHref: '/prowadzenie-gojenia?dzial=flebologia',
    defaultDurationNote: 'Zabieg ambulatoryjny ok. 25–30 min · natychmiastowy powrót do aktywności',
    preOpBullets: [
      'Skóra nóg powinna być czysta, bez kremów i balsamów.',
      'Zabierz ze sobą dobraną pończochę uciskową (lub dobierzemy ją na miejscu w klinice).',
      'Po zabiegu zaplanuj spokojny 20–30 minutowy spacer przed podróżą samochodem.',
    ],
  },
  {
    code: 'F03',
    specialty: 'flebologia',
    shortTitle: 'Przezskórny laser naczyniowy / CLaCS (pajączki)',
    fullTitle: 'F03 · Informacja i świadoma zgoda — Przezskórny laser naczyniowy na teleangiektazje',
    docxPath: '/dokumenty/zgody/F03_zgoda_BM_Clinic.docx',
    prepGuideHref: '/mcml/dla-pacjenta/przygotowanie-clacs',
    prepGuideLabel: 'Przygotowanie skóry nóg do zabiegu CLaCS / lasera',
    healingHref: '/prowadzenie-gojenia?dzial=flebologia',
    defaultDurationNote: 'Zabieg z chłodzeniem kontaktowym · bez konieczności wyłączenia z dnia',
    preOpBullets: [
      'Unikaj świeżej opalenizny i samoopalaczy przez minimum 3–4 tygodnie przed zabiegiem.',
      'Nie smaruj nóg balsamami rozświetlającymi ani olejkami w dniu wizyty.',
    ],
  },

  // CHIRURGIA JEDNEGO DNIA (C01 - C04)
  {
    code: 'C01',
    specialty: 'chirurgia',
    shortTitle: 'Usunięcie zmiany skórnej lub podskórnej (znamię, kaszak, tłuszczak)',
    fullTitle: 'C01 · Informacja i świadoma zgoda — Usunięcie zmiany skórnej/podskórnej',
    docxPath: '/dokumenty/zgody/C01_zgoda_BM_Clinic.docx',
    prepGuideHref: '/uslugi/chirurgia-ogolna',
    prepGuideLabel: 'Jak przygotować się do drobnego zabiegu chirurgicznego',
    healingHref: '/prowadzenie-gojenia?dzial=chirurgia-ogolna',
    defaultDurationNote: 'Znieczulenie miejscowe · ok. 20–30 min · rutynowe badanie histopatologiczne',
    preOpBullets: [
      'Zjedz normalny posiłek przed przyjściem do kliniki — nie przychodź na czczo.',
      'Wpisz w ankiecie wszystkie leki stałe (szczególnie przeciwkrzepliwe) i ewentualne uczulenia na lidokainę lub plastry.',
      'Załóż wygodne, luźne ubranie, które nie będzie ocierać miejsca założenia opatrunku.',
    ],
  },
  {
    code: 'C02',
    specialty: 'chirurgia',
    shortTitle: 'Laserowe opracowanie wrastającego paznokcia (laserowa ablacja macierzy)',
    fullTitle: 'C02 · Informacja i świadoma zgoda — Leczenie operacyjne wrastającego paznokcia',
    docxPath: '/dokumenty/zgody/C02_zgoda_BM_Clinic.docx',
    prepGuideHref: '/lp/chirurgia-ogolna#zabiegi-chirurgiczne',
    prepGuideLabel: 'Laserowa ablacja macierzy wrastającego paznokcia krok po kroku',
    healingHref: '/prowadzenie-gojenia?dzial=chirurgia-ogolna',
    defaultDurationNote: 'Znieczulenie przewodowe palca · ok. 25 minut',
    preOpBullets: [
      'Zabierz ze sobą szerokie, otwarte lub luźne obuwie, które zmieści miękki opatrunek na palcu.',
      'W dniu zabiegu umyj stopę łagodnym mydłem i nie nakładaj tłustych maści ani lakieru.',
    ],
  },
  {
    code: 'C03',
    specialty: 'chirurgia',
    shortTitle: 'Chirurgiczne opracowanie rany/drenaż',
    fullTitle: 'C03 · Informacja i świadoma zgoda — Chirurgiczne oczyszczenie i opracowanie rany',
    docxPath: '/dokumenty/zgody/C03_zgoda_BM_Clinic.docx',
    prepGuideHref: '/lp/chirurgia-ogolna#zabiegi-chirurgiczne',
    prepGuideLabel: 'Zasady opieki nad raną i zmiany opatrunków',
    healingHref: '/prowadzenie-gojenia?dzial=chirurgia-ogolna',
    defaultDurationNote: 'Znieczulenie miejscowe · dobór nowoczesnego opatrunku aktywnego',
    preOpBullets: [
      'Wpisz w ankiecie datę ostatniego szczepienia przeciw tężcowi (jeśli pamiętasz) oraz przyjmowane antybiotyki.',
      'Zabierz dotychczasową dokumentację medyczną i listę alergii lekowych.',
    ],
  },
  {
    code: 'C04',
    specialty: 'chirurgia',
    shortTitle: 'Zabieg chirurgiczny w znieczuleniu miejscowym',
    fullTitle: 'C04 · Informacja i świadoma zgoda — Zabieg chirurgiczny w znieczuleniu miejscowym',
    docxPath: '/dokumenty/zgody/C04_zgoda_BM_Clinic.docx',
    prepGuideHref: '/uslugi/chirurgia-ogolna',
    prepGuideLabel: 'Informacje dla pacjenta przed zabiegiem 1-dnia',
    healingHref: '/prowadzenie-gojenia?dzial=chirurgia-ogolna',
    defaultDurationNote: 'Chirurgia jednego dnia · powrót do domu bezpośrednio po zabiegu',
    preOpBullets: [
      'Zjedz lekki posiłek przed wizytą i przyjmij stałe leki zgodnie z ustaleniami z lekarzem.',
      'Uzupełnij ankietę medyczną oraz zgodę C04 wygodnie z telefonu lub komputera.',
    ],
  },

  // MEDYCYNA ESTETYCZNA I LASERY (E01 - E06)
  {
    code: 'E01',
    specialty: 'estetyka',
    shortTitle: 'Laseroterapia skóry (Laser Tulowy 1927 nm / Pikosekundowy)',
    fullTitle: 'E01 · Informacja i świadoma zgoda — Laseroterapia skóry',
    docxPath: '/dokumenty/zgody/E01_zgoda_BM_Clinic.docx',
    prepGuideHref: '/medycyna-estetyczna',
    prepGuideLabel: 'Przygotowanie skóry przed zabiegiem laserowym',
    healingHref: '/prowadzenie-gojenia?dzial=medycyna-estetyczna',
    defaultDurationNote: 'Znieczulenie kremem miejscowym · kwalifikacja fototypu skóry',
    preOpBullets: [
      'Odstaw retinoidy miejscowe, kwasy złuszczające i samoopalacze na 7–14 dni przed zabiegiem.',
      'Zgłoś w ankiecie wszelkie leki i zioła światłouczulające (np. dziurawiec, nagietek, wybrane antybiotyki) oraz skłonność do opryszczki.',
      'Przyjdź bez makijażu lub zmyjemy go delikatnie w gabinecie przed nałożeniem kremu znieczulającego.',
    ],
  },
  {
    code: 'E02',
    specialty: 'estetyka',
    shortTitle: 'Radiofrekwencja mikroigłowa (Virtue RF) / HIFU',
    fullTitle: 'E02 · Informacja i świadoma zgoda — Radiofrekwencja mikroigłowa Virtue RF i lifting HIFU',
    docxPath: '/dokumenty/zgody/E02_zgoda_BM_Clinic.docx',
    prepGuideHref: '/medycyna-estetyczna',
    prepGuideLabel: 'Wskazówki przed zabiegiem Virtue RF / HIFU',
    healingHref: '/prowadzenie-gojenia?dzial=medycyna-estetyczna',
    defaultDurationNote: 'Komfortowe znieczulenie miejscowe · sterylny jednorazowy kartridż',
    preOpBullets: [
      'Zadbaj o intensywne nawodnienie organizmu przez 2 dni przed zabiegiem (wspiera przebudowę kolagenu).',
      'Poinformuj w ankiecie o ewentualnych metalowych implantach w okolicy zabiegowej lub rozruszniku serca.',
    ],
  },
  {
    code: 'E03',
    specialty: 'estetyka',
    shortTitle: 'Terapia IPL, fotobiomodulacja LED i Zimna Plazma',
    fullTitle: 'E03 · Informacja i świadoma zgoda — Terapia IPL, LED i Zimna Plazma Atmosferyczna',
    docxPath: '/dokumenty/zgody/E03_zgoda_BM_Clinic.docx',
    prepGuideHref: '/medycyna-estetyczna',
    prepGuideLabel: 'Przygotowanie do terapii świetlnej IPL i plazmy',
    healingHref: '/prowadzenie-gojenia?dzial=medycyna-estetyczna',
    defaultDurationNote: 'Procedura nieinwazyjna · bez okresu rekonwalescencji',
    preOpBullets: [
      'Unikaj opalania i preparatów fotouczulających przed wizytą.',
      'Uzupełnij krótką kartę kwalifikacji skóry online jednym kliknięciem.',
    ],
  },
  {
    code: 'E04',
    specialty: 'estetyka',
    shortTitle: 'Neuromodulacja toksyną botulinową',
    fullTitle: 'E04 · Informacja i świadoma zgoda — Neuromodulacja toksyną botulinową',
    docxPath: '/dokumenty/zgody/E04_zgoda_BM_Clinic.docx',
    prepGuideHref: '/medycyna-estetyczna',
    prepGuideLabel: 'Zalecenia przed i po podaniu toksyny botulinowej',
    healingHref: '/prowadzenie-gojenia?dzial=medycyna-estetyczna',
    defaultDurationNote: 'Zabieg lekarski ok. 20 minut · precyzyjna kwalifikacja mimiki',
    preOpBullets: [
      'Przez 24 godziny przed zabiegiem unikaj alkoholu oraz — o ile nie zostały zalecone przez lekarza — leków nasilających zasinienia.',
      'Przez 4 godziny po zabiegu nie pochylaj głowy nisko i nie korzystaj z sauny ani treningu.',
    ],
  },
  {
    code: 'E05',
    specialty: 'estetyka',
    shortTitle: 'Mezoterapia igłowa i biostymulatory tkankowe',
    fullTitle: 'E05 · Informacja i świadoma zgoda — Mezoterapia igłowa, biostymulatory i wypełniacze',
    docxPath: '/dokumenty/zgody/E05_zgoda_BM_Clinic.docx',
    prepGuideHref: '/medycyna-estetyczna',
    prepGuideLabel: 'Przygotowanie do biostymulacji i mezoterapii',
    healingHref: '/prowadzenie-gojenia?dzial=medycyna-estetyczna',
    defaultDurationNote: 'Znieczulenie kremem · certyfikowane preparaty medyczne',
    preOpBullets: [
      'Wypij minimum 2 litry wody w dniu poprzedzającym zabieg oraz w dniu wizyty.',
      'Wpisz w ankiecie informacje o wcześniejszych zabiegach estetycznych, chorobach autoimmunologicznych i alergiach.',
    ],
  },
  {
    code: 'E06',
    specialty: 'estetyka',
    shortTitle: 'Modelowanie sylwetki RenaSculpt (HIFEM + EMS + RF)',
    fullTitle: 'E06 · Informacja i świadoma zgoda — Modelowanie sylwetki RenaSculpt',
    docxPath: '/dokumenty/zgody/E06_zgoda_BM_Clinic.docx',
    prepGuideHref: '/renasculpt',
    prepGuideLabel: 'Jak przygotować się do sesji RenaSculpt',
    healingHref: '/prowadzenie-gojenia?dzial=medycyna-estetyczna',
    defaultDurationNote: 'Sesja 30 minut bez znieczulenia i bez rekonwalescencji',
    preOpBullets: [
      'Zdejmij biżuterię i metalowe elementy z okolicy zabiegowej przed sesją.',
      'Potwierdź w ankiecie brak przeciwwskazań elektromagnetycznych (rozrusznik, pompa insulinowa, ciąża).',
    ],
  },
  {
    code: 'Z01',
    specialty: 'flebologia',
    shortTitle: 'Obliteracja naczyniowa (obszar indywidualny)',
    fullTitle: 'Z01 · Informacja i świadoma zgoda — Obliteracja naczyniowa',
    docxPath: '/dokumenty/zgody/Z01_zgoda_BM_Clinic.docx',
    prepGuideHref: '/flebologia',
    prepGuideLabel: 'Informacje przed zabiegiem obliteracji naczyń',
    healingHref: '/prowadzenie-gojenia?dzial=flebologia',
    defaultDurationNote: 'Zakres ustalany indywidualnie podczas badania USG',
    preOpBullets: [
      'Skóra w obszarze zabiegowym powinna być czysta, bez kremów i olejków.',
      'Zabierz dotychczasowe wyniki badań obrazowych oraz wypełnij ankietę online.',
    ],
  },
];

export interface PreOpEmailRenderInput {
  patientName: string;
  consentCode: string;
  procedureDateLabel?: string;
  baseUrl?: string;
  customDoctorNote?: string;
}

interface PaletteStyle {
  badgeLabel: string;
  outerBg: string;
  cardBg: string;
  headerGrad: string;
  headerAccent: string;
  headerTitle: string;
  bodyText: string;
  mutedText: string;
  boxBg: string;
  boxBorder: string;
  primaryBtnGrad: string;
  primaryBtnText: string;
  primaryBtnBorder: string;
  secondaryBtnBg: string;
  secondaryBtnBorder: string;
  secondaryBtnText: string;
}

const PALETTES: Record<PreOpSpecialtyId, PaletteStyle> = {
  proktologia: {
    badgeLabel: 'BM CLINIC · PRZYGOTOWANIE DO ZABIEGU · PROKTOLOGIA',
    outerBg: '#0b181d',
    cardBg: '#0f242c',
    headerGrad: 'linear-gradient(135deg,#081b22 0%,#123842 100%)',
    headerAccent: '#8cf7e8',
    headerTitle: '#f1fcfb',
    bodyText: '#d9f2ef',
    mutedText: '#9ac6c0',
    boxBg: '#0a1b21',
    boxBorder: 'rgba(140,247,232,0.28)',
    primaryBtnGrad: 'linear-gradient(135deg,#8cf7e8 0%,#38bdf8 100%)',
    primaryBtnText: '#062026',
    primaryBtnBorder: '#bafbf2',
    secondaryBtnBg: '#13313b',
    secondaryBtnBorder: 'rgba(140,247,232,0.38)',
    secondaryBtnText: '#ebfefc',
  },
  flebologia: {
    badgeLabel: 'BM CLINIC · PRZYGOTOWANIE DO ZABIEGU · FLEBOLOGIA',
    outerBg: '#191d47',
    cardBg: '#ffffff',
    headerGrad: 'linear-gradient(135deg,#1d2254 0%,#313a87 100%)',
    headerAccent: '#c7d2fe',
    headerTitle: '#ffffff',
    bodyText: '#23264d',
    mutedText: '#585d8a',
    boxBg: '#f4f6ff',
    boxBorder: '#cbd4f7',
    primaryBtnGrad: 'linear-gradient(135deg,#2d3069 0%,#4338ca 100%)',
    primaryBtnText: '#ffffff',
    primaryBtnBorder: '#4f46e5',
    secondaryBtnBg: '#eef1ff',
    secondaryBtnBorder: '#b8c3f4',
    secondaryBtnText: '#1e2152',
  },
  chirurgia: {
    badgeLabel: 'BM CLINIC · PRZYGOTOWANIE DO ZABIEGU · CHIRURGIA 1-DNIA',
    outerBg: '#f6f0f2',
    cardBg: '#ffffff',
    headerGrad: 'linear-gradient(135deg,#fdf7f3 0%,#f5e2d6 100%)',
    headerAccent: '#7a3320',
    headerTitle: '#161538',
    bodyText: '#2d2f4e',
    mutedText: '#656786',
    boxBg: '#fcf8f5',
    boxBorder: '#edd5c5',
    primaryBtnGrad: 'linear-gradient(135deg,#fae2d2 0%,#f5c3a4 55%,#eea77e 100%)',
    primaryBtnText: '#221613',
    primaryBtnBorder: '#efb898',
    secondaryBtnBg: '#fff8f4',
    secondaryBtnBorder: '#e2bda8',
    secondaryBtnText: '#2a1a16',
  },
  estetyka: {
    badgeLabel: 'BM CLINIC · PRZYGOTOWANIE DO ZABIEGU · MEDYCYNA ESTETYCZNA',
    outerBg: '#f4efe7',
    cardBg: '#ffffff',
    headerGrad: 'linear-gradient(135deg,#191713 0%,#2d271c 100%)',
    headerAccent: '#e7c667',
    headerTitle: '#faf5eb',
    bodyText: '#2b261f',
    mutedText: '#6e6558',
    boxBg: '#faf7f1',
    boxBorder: '#e3d5bc',
    primaryBtnGrad: 'linear-gradient(135deg,#f2d379 0%,#d4af37 58%,#b38b22 100%)',
    primaryBtnText: '#17130b',
    primaryBtnBorder: '#e7c667',
    secondaryBtnBg: '#fbf8f2',
    secondaryBtnBorder: '#d8c39e',
    secondaryBtnText: '#262016',
  },
};

export function getConsentByCode(code: string): ConsentDocumentDef {
  return (
    CONSENT_DOCUMENTS.find((d) => d.code.toUpperCase() === code.toUpperCase()) ||
    CONSENT_DOCUMENTS[0]
  );
}

/**
 * Buduje gotową wiadomość HTML dla pacjenta zakwalifikowanego do zabiegu:
 * - ZERO surowych adresów URL w treści wiadomości!
 * - Wszystkie formularze, zgody DOCX i poradniki osadzone jako czytelne, atrakcyjne przyciski-karty.
 */
export function buildPreOpProcedureEmail(input: PreOpEmailRenderInput) {
  const doc = getConsentByCode(input.consentCode);
  const p = PALETTES[doc.specialty];
  const safeName = input.patientName?.trim() || 'Dzień dobry';
  const greeting =
    safeName.toLowerCase() === 'dzień dobry' || safeName.toLowerCase() === 'pacjencie'
      ? 'Dzień dobry'
      : `Dzień dobry, ${safeName}`;
  const dateDisplay = input.procedureDateLabel?.trim() || 'Zgodnie z ustalonym terminem w rejestracji';
  const origin = (input.baseUrl || process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000').replace(/\/$/, '');

  const onlineFormUrl = `${origin}/dokumenty-przed-zabiegiem?kod=${encodeURIComponent(doc.code)}&sekcja=ankieta`;
  const onlineConsentUrl = `${origin}/dokumenty-przed-zabiegiem?kod=${encodeURIComponent(doc.code)}&sekcja=zgoda`;
  const directDocxUrl = `${origin}${doc.docxPath}`;
  const prepGuideUrl = `${origin}${doc.prepGuideHref}`;
  const healingAppUrl = `${origin}${doc.healingHref}`;

  const subject = `BM Clinic — Dokumenty i spokojne przygotowanie przed zabiegiem: ${doc.shortTitle}`;
  const previewText = `Kliknij przyciski w wiadomości, aby wygodnie uzupełnić ankietę i zgodę (${doc.code}) przed zabiegiem w BM Clinic.`;

  const isDarkCard = doc.specialty === 'proktologia';
  const dividerColor = isDarkCard ? 'rgba(255,255,255,0.10)' : '#e9e6ef';
  const footerBg = isDarkCard ? '#08151a' : '#f8f7fb';

  const bulletsHtml = doc.preOpBullets
    .map(
      (b) =>
        `<li style="margin:0 0 8px;padding-left:4px;color:${p.bodyText};font-size:14px;line-height:1.58;">${b}</li>`
    )
    .join('');

  const doctorNoteBlock = input.customDoctorNote?.trim()
    ? `<div style="margin:0 0 22px;padding:15px 18px;border-radius:14px;background:${p.boxBg};border-left:4px solid ${p.primaryBtnBorder};font-size:14px;line-height:1.6;color:${p.bodyText};">
        <strong style="display:block;margin-bottom:4px;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;color:${
          isDarkCard ? p.headerAccent : '#4b4f75'
        };">Indywidualna wskazówka od lekarza</strong>
        ${input.customDoctorNote.trim()}
      </div>`
    : '';

  const htmlBody = `<!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${subject}</title>
</head>
<body style="margin:0;padding:24px 12px;background:${p.outerBg};font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Inter,Arial,sans-serif;color:${p.bodyText};">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;margin:0 auto;background:${p.cardBg};border-radius:24px;overflow:hidden;border:1px solid ${p.boxBorder};box-shadow:0 22px 54px rgba(10,14,32,0.22);">
    <!-- NAGŁÓWEK POWITALNY GOSPODARZA -->
    <tr>
      <td style="padding:30px 32px;background:${p.headerGrad};border-bottom:1px solid ${p.boxBorder};">
        <div style="font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;color:${p.headerAccent};">
          ${p.badgeLabel}
        </div>
        <h1 style="margin:10px 0 8px;font-family:Georgia,'Times New Roman',serif;font-size:25px;line-height:1.26;font-weight:600;color:${p.headerTitle};">
          ${greeting} — przygotowaliśmy komplet dokumentów przed Twoim zabiegiem
        </h1>
        <p style="margin:0;font-size:14px;line-height:1.55;color:${
          doc.specialty === 'chirurgia' ? '#434566' : 'rgba(255,255,255,0.84)'
        };">
          Wszystkie formularze otworzysz bezpośrednio przyciskami poniżej — spokojnie w domu, na telefonie lub komputerze, bez pośpiechu w recepcji.
        </p>
      </td>
    </tr>

    <!-- KARTA PODSUMOWANIA ZABIEGU -->
    <tr>
      <td style="padding:28px 32px 10px;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:${p.boxBg};border:1px solid ${p.boxBorder};border-radius:18px;margin-bottom:22px;">
          <tr>
            <td style="padding:18px 22px;font-size:14px;line-height:1.65;color:${p.bodyText};">
              <div style="font-size:11px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:${p.mutedText};margin-bottom:6px;">
                TWÓJ PLANOWANY ZABIEG W BM CLINIC
              </div>
              <div style="font-size:17px;font-weight:700;margin-bottom:6px;">
                ${doc.shortTitle} <span style="display:inline-block;margin-left:6px;padding:2px 9px;border-radius:999px;font-size:11px;border:1px solid ${p.boxBorder};">Kod dokumentu: ${doc.code}</span>
              </div>
              <div style="margin-bottom:4px;"><strong>Termin zabiegu:</strong> ${dateDisplay}</div>
              <div style="margin-bottom:4px;"><strong>Tryb procedury:</strong> ${doc.defaultDurationNote}</div>
              <div><strong>Miejsce:</strong> BM Clinic · ul. Targowa 44, Warszawa</div>
            </td>
          </tr>
        </table>

        ${doctorNoteBlock}

        <div style="font-size:12px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:${p.mutedText};margin-bottom:12px;">
          KROK 1 Z 2 · KLIKNIJ PRZYCISK I UZUPEŁNIJ DOKUMENTY PRZED ZABIEGIEM
        </div>

        <!-- GŁÓWNY ATRAKCYJNY PRZYCISK 1: ANKIETA MEDYCZNA ONLINE -->
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:12px;">
          <tr>
            <td align="center" style="border-radius:16px;background:${p.primaryBtnGrad};border:1px solid ${p.primaryBtnBorder};box-shadow:0 10px 24px rgba(0,0,0,0.14);">
              <a href="${onlineFormUrl}" target="_blank" rel="noopener" style="display:block;padding:16px 22px;text-decoration:none;color:${p.primaryBtnText};text-align:left;">
                <span style="display:block;font-size:11px;font-weight:800;letter-spacing:0.14em;text-transform:uppercase;opacity:0.82;margin-bottom:3px;">
                  FORMULARZ ONLINE NA TELEFON (OK. 2 MINUTY)
                </span>
                <span style="display:block;font-size:16px;font-weight:800;line-height:1.3;">
                  Wypełnij Ankietę Zdrowotną i Listę Leków Online &rarr;
                </span>
              </a>
            </td>
          </tr>
        </table>

        <!-- ATRAKCYJNY PRZYCISK 2: KONKRETNA ŚWIADOMA ZGODA NA ZABIEG (ONLINE + PODGLĄD) -->
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:12px;">
          <tr>
            <td style="border-radius:16px;background:${p.secondaryBtnBg};border:1.5px solid ${p.secondaryBtnBorder};">
              <a href="${onlineConsentUrl}" target="_blank" rel="noopener" style="display:block;padding:15px 22px;text-decoration:none;color:${p.secondaryBtnText};">
                <span style="display:block;font-size:11px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;opacity:0.78;margin-bottom:3px;">
                  DEDYKOWANY DOKUMENT ZABIEGOWY · KOD ${doc.code}
                </span>
                <span style="display:block;font-size:15px;font-weight:700;line-height:1.35;">
                  Otwórz i potwierdź Świadomą Zgodę: ${doc.shortTitle} &rarr;
                </span>
              </a>
            </td>
          </tr>
        </table>

        <!-- DWIE KOMPAKTOWE KARTY PRZYCISKÓW OBOK SIEBIE: POBIERZ DOCX + PRZEWODNIK PRZYGOTOWANIA -->
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:24px;">
          <tr>
            <td width="49%" valign="top" style="border-radius:14px;background:${p.boxBg};border:1px solid ${p.boxBorder};">
              <a href="${directDocxUrl}" target="_blank" rel="noopener" style="display:block;padding:13px 16px;text-decoration:none;color:${p.bodyText};text-align:center;">
                <span style="display:block;font-size:13px;font-weight:700;margin-bottom:2px;">Pobierz druk do wydruku</span>
                <span style="display:block;font-size:11px;color:${p.mutedText};">Plik Word (${doc.code} · DOCX) &darr;</span>
              </a>
            </td>
            <td width="2%"></td>
            <td width="49%" valign="top" style="border-radius:14px;background:${p.boxBg};border:1px solid ${p.boxBorder};">
              <a href="${prepGuideUrl}" target="_blank" rel="noopener" style="display:block;padding:13px 16px;text-decoration:none;color:${p.bodyText};text-align:center;">
                <span style="display:block;font-size:13px;font-weight:700;margin-bottom:2px;">Jak przygotować się w domu</span>
                <span style="display:block;font-size:11px;color:${p.mutedText};">${doc.prepGuideLabel} &rarr;</span>
              </a>
            </td>
          </tr>
        </table>

        <!-- KRÓTKA CHECKLISTA SPOKOJNEGO PRZYGOTOWANIA -->
        <div style="font-size:12px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:${p.mutedText};margin-bottom:10px;">
          KROK 2 Z 2 · NAJWAŻNIEJSZE WSKAZÓWKI PRZED WEJŚCIEM DO GABINETU
        </div>
        <ul style="margin:0 0 22px;padding-left:20px;">
          ${bulletsHtml}
        </ul>

        <!-- KARTA APLIKACJI OPIEKI POZABIEGOWEJ BEZPIECZNE GOJENIE -->
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:20px;border-radius:16px;background:${p.boxBg};border:1px solid ${p.boxBorder};">
          <tr>
            <td style="padding:16px 20px;">
              <div style="font-size:13px;font-weight:700;color:${p.bodyText};margin-bottom:4px;">
                Opieka po zabiegu · Aplikacja „Bezpieczne gojenie”
              </div>
              <div style="font-size:13px;line-height:1.55;color:${p.mutedText};margin-bottom:12px;">
                Po zabiegu nie zostajesz sam — nasz przewodnik dzień po dniu podpowie zasady pielęgnacji i umożliwi szybki kontakt z Panią Milenką.
              </div>
              <a href="${healingAppUrl}" target="_blank" rel="noopener" style="display:inline-block;padding:10px 18px;border-radius:999px;background:${p.secondaryBtnBg};border:1px solid ${p.secondaryBtnBorder};color:${p.secondaryBtnText};text-decoration:none;font-size:12px;font-weight:700;">
                Zobacz plan opieki po zabiegu &rarr;
              </a>
            </td>
          </tr>
        </table>
        <!-- KARTA CZARNO-ZŁOTEJ MAPY DOJAZDU ZE ZŁOTĄ PINEZKĄ 3D (BEZ SUROWYCH LINKÓW) -->
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:0 0 8px;border-radius:18px;overflow:hidden;background:#080706;border:1.5px solid #c99b3b;">
          <tr>
            <td style="padding:0;">
              <a href="${origin}/kontakt#mapa-dojazdu" target="_blank" rel="noopener" style="display:block;text-decoration:none;color:#fdf8ee;">
                <img src="${origin}/brand/maps/targowa-44-obsidian-gold.png" alt="Mapa dojazdu — BM Clinic, ul. Targowa 44, Warszawa" width="556" style="display:block;width:100%;max-width:556px;height:auto;border:0;" />
                <div style="padding:13px 20px;background:linear-gradient(90deg,#120e08 0%,#1f180d 100%);border-top:1px solid rgba(231,198,103,0.32);font-size:13px;font-weight:700;color:#f6dc99;text-align:center;">
                  Otwórz mapę dojazdu i bezpłatny parking · ul. Targowa 44, Warszawa &rarr;
                </div>
              </a>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- STOPKA Z PRZYCISKAMI KONTAKTU TELEFONICZNEGO I DOJAZDU (BEZ SUROWYCH LINKÓW) -->
    <tr>
      <td style="padding:20px 32px;background:${footerBg};border-top:1px solid ${dividerColor};font-size:12px;line-height:1.6;color:${p.mutedText};">
        <div style="margin-bottom:10px;color:${p.bodyText};font-weight:600;">
          Z wyrazami szacunku i do zobaczenia w klinice,<br />
          dr Jan Bujok, Pani Milenka oraz Zespół BM Clinic
        </div>
        <div style="margin-bottom:12px;">
          BM Clinic · ul. Targowa 44, Warszawa · Poniedziałek–piątek 8:00–20:00
        </div>
        <div>
          <a href="tel:+48510432361" style="display:inline-block;margin:0 8px 6px 0;padding:8px 14px;border-radius:999px;border:1px solid ${p.boxBorder};background:${p.cardBg};color:${p.bodyText};text-decoration:none;font-weight:700;font-size:12px;">
            Zadzwoń do rejestracji: +48 510 432 361
          </a>
          <a href="${origin}/kontakt" target="_blank" rel="noopener" style="display:inline-block;margin:0 0 6px 0;padding:8px 14px;border-radius:999px;border:1px solid ${p.boxBorder};background:${p.cardBg};color:${p.bodyText};text-decoration:none;font-weight:700;font-size:12px;">
            Mapa dojazdu i parking &rarr;
          </a>
        </div>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return {
    doc,
    subject,
    previewText,
    htmlBody,
  };
}
