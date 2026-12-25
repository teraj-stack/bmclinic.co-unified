import { POST_OP_PROCEDURES } from '@/lib/postOpRecommendationsData';

export type PatientMaterialCategory =
  | 'all'
  | 'proktologia'
  | 'flebologia'
  | 'chirurgia'
  | 'estetyka';

export interface PatientMaterialSection {
  heading: string;
  body: string;
  bullets?: string[];
}

export interface PatientMaterialChecklistItem {
  id: string;
  label: string;
}

export interface PatientMaterial {
  id: string;
  category: Exclude<PatientMaterialCategory, 'all'>;
  badge: string;
  title: string;
  readingTime: string;
  summary: string;
  sections: PatientMaterialSection[];
  checklist: PatientMaterialChecklistItem[];
  redFlags: string[];
  pdfHref?: string;
  pdfLabel?: string;
  secondaryPdfHref?: string;
  secondaryPdfLabel?: string;
  relatedHref: string;
  relatedLabel: string;
  isPostOp?: boolean;
  procedureCode?: string;
  protectedReadOnly?: boolean;
  keyAlert?: string;
}

export const MATERIAL_CATEGORIES: { id: PatientMaterialCategory; label: string }[] = [
  { id: 'all', label: 'Wszystkie materiały' },
  { id: 'proktologia', label: 'Proktologia' },
  { id: 'flebologia', label: 'Flebologia i żylaki' },
  { id: 'chirurgia', label: 'Chirurgia ogólna' },
  { id: 'estetyka', label: 'Medycyna Estetyczna' },
];

const BASE_PATIENT_MATERIALS: PatientMaterial[] = [
  {
    id: 'proktologia-przygotowanie',
    category: 'proktologia',
    badge: 'Proktologia · Przed wizytą i zabiegiem',
    title: 'Przygotowanie do konsultacji proktologicznej, anoskopii i zabiegów LHP / FiLaC / SiLaC',
    readingTime: '4 min czytania',
    summary:
      'Praktyczny przewodnik przed pierwszą wizytą oraz zabiegami laserowymi w proktologii: jak wygląda badanie, co przygotować i jak zadbać o pełen komfort.',
    sections: [
      {
        heading: 'Jak przygotować się w dniu wizyty',
        body: 'Do standardowej konsultacji proktologicznej i anoskopii nie jest potrzebna głodówka ani obciążające oczyszczanie jelita. Wystarczy naturalne wypróżnienie oraz standardowa higiena intymna przed wyjściem z domu.',
        bullets: [
          'Zjedz lekki posiłek — nie przychodź na czczo, chyba że lekarz wcześniej zalecił inaczej.',
          'Jeśli planowany jest zabieg laserowy (LHP, FiLaC, SiLaC), wykonaj wcześniej zleconą morfologię oraz układ krzepnięcia.',
          'Zabierz listę przyjmowanych leków (szczególnie przeciwkrzepliwych i przeciwpłytkowych) oraz wcześniejsze opisy badań.',
          'W przypadku silnego stresu lub bólu poinformuj personel na początku wizyty — dobierzemy znieczulenie miejscowe i komfortową pozycję.',
        ],
      },
      {
        heading: 'Przebieg badania i prywatność',
        body: 'Badanie trwa zwykle kilka minut, odbywa się w pozycji bocznej z zachowaniem pełnej intymności (jednorazowa odzież zabiegowa) oraz w znieczuleniu żelem miejscowym.',
      },
    ],
    checklist: [
      { id: 'prok-prep-1', label: 'Spisana lista stałych leków i alergii' },
      { id: 'prok-prep-2', label: 'Wyniki podstawowych badań krwi (przed zabiegiem laserowym)' },
      { id: 'prok-prep-3', label: 'Luźne, wygodne ubranie na powrót do domu' },
    ],
    redFlags: [
      'Nagły, bardzo silny ból okolicy odbytu z gorączką powyżej 38°C',
      'Masywne krwawienie ze skrzepami lub zawroty głowy',
    ],
    pdfHref: '/przewodniki/filac-przetoka-laser',
    pdfLabel: 'Otwórz interaktywny schemat FiLaC →',
    secondaryPdfHref: '/przewodniki/hemoroidy-lekarz-odpowiada',
    secondaryPdfLabel: 'Interaktywne FAQ proktologiczne →',
    relatedHref: '/uslugi/proktologia',
    relatedLabel: 'Zobacz strefę Proktologii',
  },
  {
    id: 'proktologia-po-zabiegu',
    category: 'proktologia',
    badge: 'Proktologia · Rekonwalescencja',
    title: 'Zalecenia po zabiegach LHP, FiLaC, SiLaC oraz leczeniu szczeliny',
    readingTime: '5 min czytania',
    summary:
      'Pierwsze 14 dni po zabiegu proktologicznym: higiena bez podrażnień, dieta ułatwiająca wypróżnienia, łagodzenie dyskomfortu i powrót do aktywności.',
    sections: [
      {
        heading: 'Higiena i pielęgnacja przez pierwsze 14 dni',
        body: 'Delikatne przemywanie letnią wodą zamiast pocierania papierem toaletowym wyraźnie przyspiesza gojenie i zmniejsza obrzęk.',
        bullets: [
          'Po każdym wypróżnieniu opłucz okolicę zabiegową letnią wodą (prysznic lub bidet) i osusz miękkim ręcznikiem przez przykładanie.',
          'Unikaj perfumowanych chusteczek i długich gorących kąpieli w wannie przez pierwszy tydzień.',
          'Stosuj zalecone maści lub czopki dokładnie według schematu z karty wypisowej.',
        ],
      },
      {
        heading: 'Dieta i rytm wypróżnień',
        body: 'Kluczowe jest utrzymanie miękkiego stolca bez konieczności parcia — dzięki temu tkanki goją się równomiernie i bez mikrourazów.',
        bullets: [
          'Wypijaj minimum 2 litry wody dziennie oraz wprowadź błonnik rozpuszczalny (np. babka jajowata, siemię lniane, gotowane warzywa).',
          'Ogranicz na 10–14 dni alkohol, bardzo ostre przyprawy oraz nadmiar kawy.',
          'Do pracy biurowej większość pacjentów wraca po 2–5 dniach; ciężki trening siłowy i jazdę na rowerze odłóż na 2–3 tygodnie.',
        ],
      },
    ],
    checklist: [
      { id: 'prok-post-1', label: 'Przygotowane leki z karty zaleceń i środek osłaniający wypróżnienia' },
      { id: 'prok-post-2', label: 'Minimum 2 l wody dziennie w pierwszym tygodniu po zabiegu' },
      { id: 'prok-post-3', label: 'Umówiona wizyta kontrolna zgodnie z zaleceniem lekarza' },
    ],
    redFlags: [
      'Zatrzymanie moczu lub całkowita niemożność oddania stolca przez ponad 3 dni mimo diety',
      'Narastający obrzęk, ropna wydzielina z wysoką gorączką lub obfite krwawienie',
    ],
    pdfHref: '/przewodniki/checklista-profilaktyka-hemoroidow',
    pdfLabel: 'Interaktywna checklista przed wizytą →',
    secondaryPdfHref: '/przewodniki/powrot-do-komfortu',
    secondaryPdfLabel: 'Przewodnik „Powrót do Komfortu” →',
    relatedHref: '/uslugi/proktologia',
    relatedLabel: 'Konsultacje proktologiczne',
  },
  {
    id: 'proktologia-ebm-profilaktyka',
    category: 'proktologia',
    badge: 'Proktologia · Profilaktyka',
    title: 'Jak zapobiegać nawrotom: dieta, woda i nawyki w toalecie',
    readingTime: '4 min czytania',
    summary:
      'Zasady oparte na badaniach klinicznych (Evidence-Based Medicine), które chronią przed nawrotem dolegliwości proktologicznych na co dzień.',
    sections: [
      {
        heading: 'Zasada 3 minut w toalecie',
        body: 'Długie przesiadywanie w toalecie (np. ze smartfonem) zwiększa ciśnienie w splocie żylnym odbytu. Korzystaj z toalety wyłącznie przy wyraźnym parciu i używaj niskiego podnóżka pod stopy, aby rozluźnić mięsień łonowo-odbytniczy.',
        bullets: [
          'Błonnik docelowy: 25–35 g na dobę wprowadzany stopniowo wraz z płynami.',
          'Codzienny ruch: minimum 20–30 minut marszu poprawia perystaltykę i ukrwienie dna miednicy.',
          'Regularna pora posiłków stabilizuje odruch wypróżnienia bez środków drażniących.',
        ],
      },
    ],
    checklist: [
      { id: 'prok-ebm-1', label: 'Podnóżek pod stopy w toalecie i ograniczenie czasu siedzenia do ok. 3–5 min' },
      { id: 'prok-ebm-2', label: 'Codzienna porcja warzyw/błonnika i min. 1,5–2 l wody' },
    ],
    redFlags: [
      'Zmiana rytmu wypróżnień trwająca powyżej 4 tygodni lub niezamierzona utrata masy ciała',
    ],
    pdfHref: '/przewodniki/zrodla-ebm-proktologia',
    pdfLabel: 'Interaktywny poradnik profilaktyki →',
    secondaryPdfHref: '/przewodniki/hemoroidy-od-a-do-z',
    secondaryPdfLabel: 'Interaktywny przewodnik od A do Z →',
    relatedHref: '/wiedza',
    relatedLabel: 'Więcej opracowań w Bazie Wiedzy',
  },
  {
    id: 'flebologia-przygotowanie',
    category: 'flebologia',
    badge: 'Flebologia · Przed EVLT / CLaCS / Skleroterapią',
    title: 'Przygotowanie do laserowego leczenia żylaków (EVLT), CLaCS i skleroterapii',
    readingTime: '4 min czytania',
    summary:
      'Co zrobić przed wejściem do gabinetu flebologicznego: nawodnienie, brak balsamów na skórze nóg, dobór pończochy uciskowej oraz dokumentacja USG Doppler.',
    sections: [
      {
        heading: 'W dzień zabiegu — skóra i nawodnienie',
        body: 'Zabiegi EVLT, CLaCS oraz skleroterapia odbywają się w warunkach ambulatoryjnych i od razu po nich wracasz o własnych siłach do codziennego funkcjonowania.',
        bullets: [
          'Nie nakładaj na nogi balsamów, kremów, olejków ani samoopalaczy w dniu zabiegu (utrudniają przyczepność opatrunków i działanie lasera).',
          'Wypij 1–2 szklanki wody na godzinę przed wizytą — dobrze nawodnione naczynia ułatwiają pracę lekarza.',
          'Załóż luźne spodnie lub spódnicę oraz wygodne buty na płaskiej podeszwie (po zabiegu założysz pończochę uciskową i pójdziesz na krótki spacer).',
          'Nie musisz golić całych nóg tuż przed wyjściem — ewentualne drobne podrażnienia maszynką lepiej wyeliminować 2 dni wcześniej.',
        ],
      },
      {
        heading: 'Co zabrać ze sobą',
        body: 'Zabierz aktualny wynik USG Doppler żył kończyn dolnych (jeśli był wykonywany poza naszą kliniką) oraz zaleconą klasę wyrobu uciskowego, jeśli została już wcześniej dobrana.',
      },
    ],
    checklist: [
      { id: 'fleb-prep-1', label: 'Skóra nóg czysta, bez balsamu i kremu w dniu zabiegu' },
      { id: 'fleb-prep-2', label: 'Wygodne, luźne spodnie i buty do 20-minutowego spaceru po zabiegu' },
      { id: 'fleb-prep-3', label: 'Zabrane USG Doppler oraz lista leków' },
    ],
    redFlags: [
      'Świeża infekcja skóry nogi, gorączka lub nagły obrzęk łydki przed zabiegiem — zadzwoń przed wizytą',
    ],
    pdfHref: '/przewodniki/evlt-laserowe-leczenie-zylakow',
    pdfLabel: 'Interaktywny schemat EVLT — laser na żylaki →',
    relatedHref: '/uslugi/zylaki-naczynka',
    relatedLabel: 'Zobacz strefę Flebologii',
  },
  {
    id: 'flebologia-po-zabiegu',
    category: 'flebologia',
    badge: 'Flebologia · Po EVLT i CLaCS',
    title: 'Rekonwalescencja po EVLT, CLaCS i skleroterapii — spacery, kompresja, słońce',
    readingTime: '5 min czytania',
    summary:
      'Pierwsze godziny i tygodnie po zamknięciu żylaków lub pajączków: kiedy chodzić, jak nosić pończochę uciskową i dlaczego nie warto przegrzewać nóg.',
    sections: [
      {
        heading: 'Pierwszy spacer bezpośrednio po zabiegu',
        body: 'Bezpośrednio po opuszczeniu gabinetu zalecany jest spokojny 20–30 minutowy spacer. Praca mięśni łydki uruchamia pompę mięśniową, poprawia odpływ krwi żyłami głębokimi i minimalizuje ryzyko zakrzepicy.',
        bullets: [
          'Unikaj długiego stania w miejscu i wielogodzinnego siedzenia z opuszczonymi nogami przez pierwsze 48 godzin.',
          'Noś wyrób uciskowy dokładnie przez okres wskazany przez flebologa (zwykle 7–14 dni po EVLT / skleroterapii w dzień).',
          'Przez 3–4 tygodnie chroń miejsca po CLaCS i skleroterapii przed słońcem i solarium (filtr SPF 50), aby zapobiec przebarwieniom.',
          'Saunę, gorące kąpiele oraz intensywny sport siłowy odłóż na ok. 2 tygodnie.',
        ],
      },
      {
        heading: 'Co jest naturalnym etapem gojenia',
        body: 'Niewielkie zasinienia, przejściowe zgrubienie lub delikatne ciągnięcie wzdłuż zamkniętej żyły mogą utrzymywać się 2–6 tygodni i stopniowo ustępują w miarę wchłaniania naczynia.',
      },
    ],
    checklist: [
      { id: 'fleb-post-1', label: 'Wykonany 20–30 min spacer bezpośrednio po wyjściu z kliniki' },
      { id: 'fleb-post-2', label: 'Codzienne spacery i unikanie gorących kąpieli/sauny przez 14 dni' },
      { id: 'fleb-post-3', label: 'Ochrona SPF 50 na miejsca po CLaCS / skleroterapii' },
    ],
    redFlags: [
      'Nagły, bolesny obrzęk całej łydki lub uda, duszność, ból w klatce piersiowej',
      'Gorączka oraz szybko szerzące się zaczerwienienie i ucieplenie skóry',
    ],
    pdfHref: '/przewodniki/clacs-pajaczki-naczyniowe',
    pdfLabel: 'Interaktywny przewodnik CLaCS i Pajączki →',
    relatedHref: '/flebologia',
    relatedLabel: 'Flebologia BM Clinic',
  },
  {
    id: 'flebologia-cwiczenia',
    category: 'flebologia',
    badge: 'Flebologia · Profilaktyka domowa',
    title: 'Ćwiczenia pompy mięśniowej łydki i codzienna profilaktyka żylaków',
    readingTime: '3 min czytania',
    summary:
      'Prosty zestaw 4 ćwiczeń do wykonania przy biurku i wieczorem w domu — odciąża układ żylny i zmniejsza uczucie ciężkich nóg.',
    sections: [
      {
        heading: '4 ćwiczenia na co dzień (5 minut)',
        body: 'Krew żylna wraca z nóg ku górze głównie dzięki pracy mięśni łydki oraz ruchom stawu skokowego.',
        bullets: [
          'Wspięcia na palce: 20 powtórzeń co 2 godziny pracy siedzącej lub stojącej.',
          'Krążenia stóp i zgięcia grzbietowe („pompa kostki”): 15 powtórzeń na każdą nogę pod biurkiem.',
          'Wieczorne uniesienie nóg o 15–20 cm ponad poziom serca przez 10 minut po powrocie do domu.',
          'Chłodny prysznic od kostek w górę na zakończenie kąpieli.',
        ],
      },
    ],
    checklist: [
      { id: 'fleb-ex-1', label: 'Przerwa co 60–90 min przy pracy siedzącej na krótkie rozruszanie stóp' },
      { id: 'fleb-ex-2', label: 'Pobrany arkusz ćwiczeń do domu' },
    ],
    redFlags: [
      'Nasilający się jednostronny obrzęk kostki nieustępujący po nocy',
    ],
    pdfHref: '/przewodniki/cwiczenia-profilaktyka-zylakow',
    pdfLabel: 'Otwórz interaktywny zestaw ćwiczeń →',
    relatedHref: '/uslugi/zylaki-naczynka',
    relatedLabel: 'Umów USG Doppler',
  },
  {
    id: 'chirurgia-ogolna-rany',
    category: 'chirurgia',
    badge: 'Chirurgia ogólna · Przed i po zabiegu',
    title: 'Przygotowanie i pielęgnacja rany po usunięciu znamion, tłuszczaków i torbieli',
    readingTime: '4 min czytania',
    summary:
      'Zasady dbania o opatrunek, zdjęcie szwów, ocena histopatologiczna oraz prosta pielęgnacja blizny dla uzyskania estetycznego efektu.',
    sections: [
      {
        heading: 'Przed drobnym zabiegiem chirurgicznym',
        body: 'Zabiegi w znieczuleniu miejscowym trwają zwykle 20–45 minut i pozwalają na natychmiastowy powrót do domu.',
        bullets: [
          'Nie odstawiaj samodzielnie leków przeciwkrzepliwych bez wcześniejszego uzgodnienia z lekarzem — zgłoś je przed wyznaczeniem terminu.',
          'W przypadku zmian na głowie lub tułowiu wybierz rozpinane, luźne ubranie, które nie uciska opatrunku.',
        ],
      },
      {
        heading: 'Pielęgnacja szwów i oczekiwanie na wynik histopatologii',
        body: 'Utrzymuj opatrunek suchy przez pierwsze 24–48 godzin, a następnie przemywaj okolicę zgodnie z zaleceniem i zmieniaj jałowy opatrunek.',
        bullets: [
          'Termin zdjęcia szwów wynosi zwykle 7–14 dni w zależności od okolicy ciała.',
          'Każde usunięte znamię podejrzane dermatoskopowo trafia do badania histopatologicznego — wynik omawiany jest podczas kontroli lub telefonicznie.',
          'Po zagojeniu chroń świeżą bliznę przed słońcem (SPF 50) przez min. 3–6 miesięcy.',
        ],
      },
    ],
    checklist: [
      { id: 'chir-1', label: 'Zapas jałowych opatrunków i środka odkażającego w domu' },
      { id: 'chir-2', label: 'Zapisany termin zdjęcia szwów i odbioru wyniku histopatologii' },
    ],
    redFlags: [
      'Rozejście się brzegów rany, narastający ból pulsujący, ropny wyciek lub gorączka',
    ],
    relatedHref: '/uslugi/chirurgia-ogolna',
    relatedLabel: 'Zobacz strefę Chirurgii Ogólnej',
  },
  {
    id: 'estetyka-przygotowanie-opieka',
    category: 'estetyka',
    badge: 'Medycyna Estetyczna · Procedury i gojenie',
    title: 'Przygotowanie i opieka pozabiegowa w Medycynie Estetycznej i Regeneracyjnej',
    readingTime: '3 min czytania',
    summary:
      'Jak przygotować skórę przed zabiegami laserowymi i regeneracyjnymi oraz jak wspierać barierę hydrolipidową w pierwszych dniach po procedurze.',
    sections: [
      {
        heading: 'Przed zabiegiem estetycznym lub laserowym',
        body: 'Stabilna kondycja skóry i brak świeżej opalenizny zwiększają bezpieczeństwo oraz przewidywalność efektu.',
        bullets: [
          'Na 2–4 tygodnie przed zabiegami laserowymi unikaj intensywnego opalania i samoopalaczy w obszarze zabiegowym.',
          'Odstaw silne kwasy złuszczające i retinoidy na 5–7 dni przed wizytą, o ile lekarz nie zaleci inaczej.',
          'Poinformuj o skłonności do opryszczki — przy zabiegach w okolicy ust możemy zalecić profilaktykę.',
        ],
      },
      {
        heading: 'Po zabiegu — łagodzenie i fotoprotekcja',
        body: 'Stosuj łagodne preparaty barierowe, unikaj sauny, basenu i intensywnego wysiłku przez 48–72 godziny oraz nakładaj codziennie krem z filtrem SPF 50+.',
      },
    ],
    checklist: [
      { id: 'est-1', label: 'Odstawione retinoidy i silne kwasy przed zabiegiem' },
      { id: 'est-2', label: 'Przygotowany łagodny krem regenerujący i filtr SPF 50+' },
    ],
    redFlags: [
      'Silny ból, pęcherze, objawy reakcji alergicznej lub wysiew opryszczki po zabiegu',
    ],
    relatedHref: '/medycyna-estetyczna',
    relatedLabel: 'Strefa Medycyny Estetycznej',
  },
];

export const POST_OP_PATIENT_MATERIALS: PatientMaterial[] = POST_OP_PROCEDURES.map((proc) => ({
  id: `postop-${proc.slug}`,
  category: proc.zone,
  badge: proc.badge,
  title: proc.title,
  readingTime: proc.readTime,
  summary: proc.subtitle,
  sections: proc.sections,
  checklist: proc.checklist.map((c) => ({
    id: `pm-${c.id}`,
    label: c.label,
  })),
  redFlags: proc.redFlags,
  pdfHref: `/przewodniki/${proc.slug}`,
  pdfLabel: 'Otwórz pełny przewodnik ze schematem →',
  relatedHref: proc.relatedHref,
  relatedLabel: proc.relatedLabel,
  isPostOp: true,
  procedureCode: proc.code,
  protectedReadOnly: true,
  keyAlert: proc.keyAlert,
}));

export const PATIENT_MATERIALS: PatientMaterial[] = [
  ...POST_OP_PATIENT_MATERIALS,
  ...BASE_PATIENT_MATERIALS,
];
