import type { SpecialtySlug } from '@/lib/specialtyBookingConfig';

export type PostOpZone = 'proktologia' | 'flebologia' | 'chirurgia' | 'estetyka';

export type PostOpDiagramType =
  | 'lhp-laser'
  | 'filac-laser'
  | 'hemoroidy-stages'
  | 'checklist-habits'
  | 'evlt-vein'
  | 'clacs-cryo'
  | 'vein-exercises'
  | 'chirurgia-wound'
  | 'estetyka-skin';

export interface PostOpArticleSection {
  heading: string;
  body: string;
  bullets: string[];
}

export interface PostOpStep {
  code: string;
  label: string;
  title: string;
  summary: string;
  keyTakeaway: string;
  timing: string;
}

export interface PostOpChecklistItem {
  id: string;
  label: string;
  detail: string;
}

export interface PostOpFaqItem {
  q: string;
  a: string;
}

export interface PostOpProcedureArticle {
  code: string;
  slug: string;
  zone: PostOpZone;
  specialtySlug: SpecialtySlug;
  diagramType: PostOpDiagramType;
  badge: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  readTime: string;
  diagramCaption: string;
  keyAlert: string;
  highlights: string[];
  sections: PostOpArticleSection[];
  steps: PostOpStep[];
  checklistTitle: string;
  checklist: PostOpChecklistItem[];
  redFlags: string[];
  faqs: PostOpFaqItem[];
  relatedHref: string;
  relatedLabel: string;
}

export const POST_OP_ZONE_META: Record<
  PostOpZone,
  { label: string; specialtyHref: string; specialtyLabel: string }
> = {
  proktologia: {
    label: 'Proktologia',
    specialtyHref: '/uslugi/proktologia',
    specialtyLabel: 'Strefa Proktologii',
  },
  flebologia: {
    label: 'Flebologia',
    specialtyHref: '/uslugi/zylaki-naczynka',
    specialtyLabel: 'Strefa Flebologii',
  },
  chirurgia: {
    label: 'Chirurgia Ogólna',
    specialtyHref: '/uslugi/chirurgia-ogolna',
    specialtyLabel: 'Strefa Chirurgii',
  },
  estetyka: {
    label: 'Medycyna Estetyczna',
    specialtyHref: '/medycyna-estetyczna',
    specialtyLabel: 'Strefa Estetyki',
  },
};

export const POST_OP_PROCEDURES: PostOpProcedureArticle[] = [
  // =========================================================================
  // 1. PROKTOLOGIA (7 zabiegów)
  // =========================================================================
  {
    code: 'ZAL-P03',
    slug: 'zalecenia-po-laserowym-leczeniu-hemoroidow-lhp',
    zone: 'proktologia',
    specialtySlug: 'proktologia',
    diagramType: 'lhp-laser',
    badge: 'Proktologia · ZAL-P03 · Zalecenia po LHP',
    shortTitle: 'Laserowe leczenie hemoroidów (LHP)',
    title: 'Zalecenia po laserowym leczeniu hemoroidów (LHP)',
    subtitle:
      'Kompletny plan gojenia dzień po dniu po laserowej hemoroidoplastyce LHP: higiena bez podrażnień, miękkie wypróżnianie bez parcia, kontrola obrzęku i bezpieczny powrót do aktywności.',
    readTime: '4 min czytania · 4 etapy',
    diagramCaption:
      'Harmonogram spokojnego gojenia po zabiegu LHP: od pierwszych 48 godzin po obkurczenie splotów i wizytę kontrolną.',
    keyAlert:
      'Najważniejsze po zabiegu LHP: utrzymuj miękki stolec bez parcia (min. 2 l wody + błonnik rozpuszczalny) oraz przemywaj okolicę letnią wodą zamiast pocierać papierem toaletowym.',
    highlights: [
      'Delikatne podmywanie letnią wodą po każdym wypróżnieniu',
      'Min. 2 l wody dziennie i miękki stolec bez parcia',
      'Powrót do pracy biurowej zwykle po 2–5 dniach',
    ],
    sections: [
      {
        heading: '1. Higiena i pielęgnacja okolicy zabiegowej',
        body: 'Zabieg LHP zamyka guzki krwawnicze od wewnątrz przez mikronakłucia bez rozległych ran, ale tkanki przez pierwsze dni wymagają delikatnej higieny.',
        bullets: [
          'Po każdym wypróżnieniu spłucz okolicę letnią wodą (prysznic lub bidet) i delikatnie osusz przykładając czysty, miękki ręcznik lub gazik — bez pocierania papierem.',
          'Przez pierwsze 7–10 dni unikaj długich gorących kąpieli w wannie, sauny, jacuzzi oraz perfumowanych chusteczek nawilżanych.',
          'Stosuj zalecone czopki, maści lub leki przeciwobrzękowe ściśle według indywidualnej karty wypisowej.',
        ],
      },
      {
        heading: '2. Dieta, nawodnienie i pierwsze wypróżnienie',
        body: 'Miękki, uformowany stolec chroni gojącą się śluzówkę przed mikrourazami i zmniejsza odczuwany dyskomfort.',
        bullets: [
          'Wypijaj minimum 2–2,5 litra wody niegazowanej dziennie i włącz błonnik rozpuszczalny (np. babka jajowata, siemię lniane, gotowane warzywa, zupy krem).',
          'Przez 10–14 dni unikaj alkoholu, bardzo ostrych przypraw oraz potraw nasilających zaparcia.',
          'Nie przesiaduj w toalecie dłużej niż 3–5 minut i nie wstrzymuj wypróżnienia ze strachu przed bólem; pomocny jest niski podnóżek pod stopy.',
        ],
      },
      {
        heading: '3. Obrzęk, aktywność i powrót do pracy',
        body: 'Przejściowe uczucie rozpierania, niewielki obrzęk brzeżny lub śladowe plamienie przez pierwsze dni to naturalna reakcja gojących się tkanek po działaniu lasera.',
        bullets: [
          'W pierwszych 48 godzinach odpoczywaj więcej na boku lub leżąc, z krótkimi spokojnymi spacerami po domu.',
          'Powrót do pracy biurowej jest zwykle możliwy po 2–5 dniach; ciężki trening siłowy, jazdę na rowerze i dźwiganie odłóż na 2–3 tygodnie.',
          'Zgłoś się na wizytę kontrolną w wyznaczonym terminie i korzystaj z aplikacji Bezpieczne gojenie.',
        ],
      },
    ],
    steps: [
      {
        code: '01',
        label: 'Doba 1–2',
        title: 'Odpoczynek, leki i pierwsze delikatne mycie',
        summary:
          'Zadbaj o spokój, przyjmij zalecone leki przeciwbólowe i osłonowe zgodnie z kartą, pij dużo wody i odpoczywaj w wygodnej pozycji.',
        keyTakeaway: 'Niewielkie plamienie i uczucie pełności w 1.–2. dobie są naturalne.',
        timing: '0–48 godzin po zabiegu',
      },
      {
        code: '02',
        label: 'Dni 3–7',
        title: 'Miękkie wypróżnianie i higiena wodą',
        summary:
          'Utrzymuj lekkostrawną dietę z błonnikiem rozpuszczalnym i podmywaj się letnią wodą po każdej wizycie w toalecie.',
        keyTakeaway: 'Zasada 3 minut w toalecie bez parcia znacząco przyspiesza gojenie.',
        timing: '1. tydzień rekonwalescencji',
      },
      {
        code: '03',
        label: 'Tydzień 2',
        title: 'Ustępowanie obrzęku i kontrola lekarska',
        summary:
          'Obrzęk brzeżny stopniowo się zmniejsza, a tkanki ulegają przebudowie i obkurczeniu. Zgłoś się na kontrolę gojenia.',
        keyTakeaway: 'Nadal unikaj sauny, gorącej wanny, alkoholu i ciężkiego dźwigania.',
        timing: 'Dni 7–14 po zabiegu',
      },
      {
        code: '04',
        label: 'Tygodnie 3–6',
        title: 'Pełne obkurczenie splotów i powrót do sportu',
        summary:
          'Ostateczny efekt obkurczenia guzków po LHP utrwala się w ciągu 4–6 tygodni. Stopniowo wracasz do pełnej aktywności fizycznej.',
        keyTakeaway: 'Utrzymuj dobre nawyki toaletowe i nawodnienie jako trwałą profilaktykę.',
        timing: 'Pełna stabilizacja efektu',
      },
    ],
    checklistTitle: 'Checklista pacjenta po zabiegu LHP',
    checklist: [
      { id: 'zal-p03-1', label: 'Podmywanie letnią wodą zamiast tarcia papierem', detail: 'Po każdym wypróżnieniu delikatnie opłucz i osusz przez przykładanie.' },
      { id: 'zal-p03-2', label: 'Minimum 2 l wody dziennie i miękki stolec', detail: 'Dieta lekkostrawna z błonnikiem rozpuszczalnym i ewentualny preparat zmiękczający zalecony przez lekarza.' },
      { id: 'zal-p03-3', label: 'Leki z karty wypisowej stosowane regularnie', detail: 'Przestrzegaj dawek leków przeciwbólowych, flebotropowych lub maści.' },
      { id: 'zal-p03-4', label: 'Bez sauny, gorącej kąpieli, alkoholu i roweru przez 14 dni', detail: 'Chroni przed przekrwieniem i nasileniem obrzęku.' },
      { id: 'zal-p03-5', label: 'Zapisany termin wizyty kontrolnej w BM Clinic', detail: 'Ocena gojenia po ok. 7–14 dniach od zabiegu.' },
    ],
    redFlags: [
      'Obfite krwawienie ze skrzepami lub nieustępujące krwawienie jasnoczerwoną krwią',
      'Gorączka powyżej 38°C, dreszcze lub szybko narastający pulsujący ból nieustępujący po lekach',
      'Zatrzymanie moczu albo brak możliwości oddania stolca powyżej 3 dni mimo nawodnienia',
    ],
    faqs: [
      {
        q: 'Czy niewielki obrzęk lub wyczuwalny fałdek kilka dni po LHP oznacza nawrót?',
        a: 'Nie — przejściowy obrzęk tkanek po działaniu lasera jest częsty w pierwszych 7–14 dniach i stopniowo się wchłania. Pełny efekt obkurczenia oceniamy po 4–6 tygodniach.',
      },
      {
        q: 'Kiedy mogę wrócić do prowadzenia auta i treningu na siłowni?',
        a: 'Krótkie trasy autem są zwykle możliwe po 2–3 dniach, natomiast ciężki trening siłowy, przysiady i rower odłóż na 2–3 tygodnie po potwierdzeniu na kontroli.',
      },
    ],
    relatedHref: '/uslugi/proktologia',
    relatedLabel: 'Zobacz strefę Proktologii',
  },
  {
    code: 'ZAL-P04',
    slug: 'zalecenia-po-laserowym-leczeniu-przetoki-filac',
    zone: 'proktologia',
    specialtySlug: 'proktologia',
    diagramType: 'filac-laser',
    badge: 'Proktologia · ZAL-P04 · Zalecenia po FiLaC',
    shortTitle: 'Laserowe leczenie przetoki (FiLaC)',
    title: 'Zalecenia po laserowym leczeniu przetoki okołoodbytniczej (FiLaC)',
    subtitle:
      'Pielęgnacja ujścia zewnętrznego, zmiana opatrunków, ochrona mięśni zwieraczy oraz prawidłowa interpretacja sączenia podczas gojenia kanału przetoki.',
    readTime: '4 min czytania · 4 etapy',
    diagramCaption:
      'Etapy gojenia kanału przetoki po laserowej ablacji FiLaC — stopniowe włóknienie od wewnątrz przy zachowaniu drenażu ujścia zewnętrznego.',
    keyAlert:
      'Po zabiegu FiLaC niewielkie sączenie surowiczo-krwiste z ujścia zewnętrznego przez 2–6 tygodni jest naturalnym elementem oczyszczania i zamykania kanału przetoki — zmieniaj jałowy gazik i utrzymuj czystą okolicę.',
    highlights: [
      'Naturalny drenaż ujścia zewnętrznego przez kilka tygodni',
      'Delikatne płukanie prysznicem i świeży gazik jałowy',
      'Regularne kontrole gojenia kanału w BM Clinic',
    ],
    sections: [
      {
        heading: '1. Pielęgnacja ujścia zewnętrznego i opatrunki',
        body: 'W technice FiLaC kanał przetoki obkurcza się od wewnątrz, natomiast małe ujście na skórze pozostaje początkowo otwarte, aby umożliwić swobodny odpływ wydzieliny.',
        bullets: [
          'Przemywaj okolicę letnim prysznicem 2 razy dziennie oraz po każdym wypróżnieniu; osuszaj delikatnie jałowym gazikiem bez tarcia.',
          'Zakładaj czystą, przewiewną gazę lub miękką wkładkę chłonną i wymieniaj ją kilka razy dziennie, gdy tylko stanie się wilgotna.',
          'Nie wyciskaj ujścia przetoki i nie wprowadzaj samodzielnie żadnych patyczków ani niezalecanych maści w głąb kanału.',
        ],
      },
      {
        heading: '2. Wypróżnienia, dieta i farmakoterapia',
        body: 'Uregulowany, miękki stolec ogranicza mechaniczne podrażnienie ujścia wewnętrznego w kanale odbytu.',
        bullets: [
          'Przyjmij pełny zalecony cykl leków (w tym ewentualnego antybiotyku lub preparatów osłonowych) bez wcześniejszego przerywania.',
          'Pij min. 2 litry wody dziennie, jedz lekkostrawnie z błonnikiem rozpuszczalnym i unikaj alkoholu oraz bardzo ostrych potraw.',
          'W toalecie unikaj parcia i długiego siedzenia — po wypróżnieniu zawsze opłucz okolicę wodą.',
        ],
      },
      {
        heading: '3. Aktywność fizyczna i terminy kontroli',
        body: 'Dzięki oszczędzeniu mięśni zwieraczy rekonwalescencja jest wyraźnie łagodniejsza niż po klasycznej operacji, ale wymaga cierpliwości w pełnym wygojeniu kanału.',
        bullets: [
          'Unikaj basenu, sauny, kąpieli w wannie oraz długiej jazdy na rowerze do czasu pełnego zamknięcia ujścia skórnego.',
          'Spacery i lekkie obowiązki domowe są wskazane od pierwszych dni; ciężki wysiłek fizyczny odłóż na 2–4 tygodnie.',
          'Wizyta kontrolna po 1–2 tygodniach i kolejnych kontrolach pozwala ocenić prawidłowe zamykanie kanału przetoki.',
        ],
      },
    ],
    steps: [
      {
        code: '01',
        label: 'Dni 1–3',
        title: 'Spokojny drenaż i regularna zmiana gazików',
        summary:
          'W pierwszych dniach pojawia się wydzielina surowiczo-krwista. Opłukuj okolicę letnim prysznicem i przykładaj świeże jałowe gaziki.',
        keyTakeaway: 'Nie zatykaj na siłę ujścia zewnętrznego — swobodny odpływ chroni przed ropniem.',
        timing: 'Pierwsze 72 godziny',
      },
      {
        code: '02',
        label: 'Tygodnie 1–2',
        title: 'Pierwsza kontrola i utrzymanie miękkiego stolca',
        summary:
          'Kontynuuj higienę wodą, przyjmuj zalecone leki i zgłoś się na kontrolę chirurgiczną w BM Clinic.',
        keyTakeaway: 'Unikaj wanny, basenu, sauny oraz ciasnej, syntetycznej bielizny.',
        timing: 'Kontrola gojenia po 7–14 dniach',
      },
      {
        code: '03',
        label: 'Tygodnie 3–6',
        title: 'Stopniowe zmniejszanie wydzieliny i włóknienie',
        summary:
          'Kanał przetoki ulega stopniowemu obkurczeniu i zarastaniu. Ilość wydzieliny na gaziku powinna się sukcesywnie zmniejszać.',
        keyTakeaway: 'Zachowuj higienę po każdym wypróżnieniu aż do pełnego zasklepienia skóry.',
        timing: 'Przebudowa kanału',
      },
      {
        code: '04',
        label: 'Po 6–8 tyg.',
        title: 'Ocena końcowa i pełny powrót do sportu',
        summary:
          'Lekarz potwierdza pełne wygojenie ujścia i brak aktywnego stanu zapalnego. Możesz wrócić do pływania, roweru i pełnych treningów.',
        keyTakeaway: 'Przy nawrocie twardego bolesnego zgrubienia zgłoś się niezwłocznie na kontrolę.',
        timing: 'Zamknięcie procesu leczenia',
      },
    ],
    checklistTitle: 'Checklista pacjenta po zabiegu FiLaC',
    checklist: [
      { id: 'zal-p04-1', label: 'Płukanie letnim prysznicem po każdym wypróżnieniu i 2× dziennie', detail: 'Delikatne osuszanie jałowym gazikiem bez pocierania.' },
      { id: 'zal-p04-2', label: 'Regularna wymiana czystego gazika chłonnego', detail: 'Zmieniaj opatrunek, gdy tylko nawilgnie wydzieliną.' },
      { id: 'zal-p04-3', label: 'Przyjęta pełna kuracja leków z karty wypisowej', detail: 'Nie przerywaj samodzielnie zaleconej antybiotykoterapii.' },
      { id: 'zal-p04-4', label: 'Brak basenu, sauny, wanny i jazdy na rowerze do wygojenia', detail: 'Ogranicza ryzyko zakażenia i podrażnienia kanału.' },
      { id: 'zal-p04-5', label: 'Umówiona wizyta kontrolna w BM Clinic', detail: 'Pozwala wcześnie skorygować gojenie i potwierdzić zamknięcie kanału.' },
    ],
    redFlags: [
      'Nagłe zablokowanie odpływu z narastającym pulsującym bólem i twardym guzem w okolicy odbytu',
      'Gorączka powyżej 38°C, dreszcze lub szybko szerzące się zaczerwienienie skóry',
      'Obfite krwawienie wymagające bardzo częstej wymiany opatrunku',
    ],
    faqs: [
      {
        q: 'Czy sączenie po 2–3 tygodniach od FiLaC oznacza, że zabieg się nie udał?',
        a: 'Nie. Gojenie i zarastanie kanału przetoki po laserze FiLaC to proces rozłożony na kilka tygodni, w trakcie którego niewielka wydzielina jest zjawiskiem oczekiwanym. Ocenę przeprowadzamy na kolejnych kontrolach.',
      },
      {
        q: 'Czy mogę normalnie siedzieć po zabiegu FiLaC?',
        a: 'Większość pacjentów może siedzieć już po 2–3 dniach, choć w pierwszym tygodniu warto robić przerwy co 45–60 minut i unikać twardych, uciskających siedzisk.',
      },
    ],
    relatedHref: '/uslugi/proktologia',
    relatedLabel: 'Zobacz strefę Proktologii',
  },
  {
    code: 'ZAL-P09',
    slug: 'zalecenia-po-laserowym-leczeniu-torbieli-wlosowej-silac',
    zone: 'proktologia',
    specialtySlug: 'proktologia',
    diagramType: 'filac-laser',
    badge: 'Proktologia · ZAL-P09 · Zalecenia po SiLaC',
    shortTitle: 'Laserowe leczenie torbieli włosowej (SiLaC)',
    title: 'Zalecenia po laserowym leczeniu torbieli włosowej (SiLaC)',
    subtitle:
      'Opieka nad szparą pośladkową po ablacji zatoki pilonidalnej SiLaC: higiena, opatrunki, ograniczenie ucisku przy siedzeniu oraz profilaktyka wrastania włosów.',
    readTime: '4 min czytania · 4 etapy',
    diagramCaption:
      'Gojenie po zabiegu SiLaC: płukanie niewielkich otworów drenażowych, redukcja ucisku oraz trwała profilaktyka nawrotu torbieli.',
    keyAlert:
      'Kluczem do trwałego efektu po SiLaC jest utrzymywanie czystej, suchej szpary pośladkowej, niedopuszczanie do zalegania luźnych włosów oraz unikanie długotrwałego siedzenia w pierwszych 2 tygodniach.',
    highlights: [
      'Bez rozległej otwartej rany — szybki powrót do chodzenia',
      'Przewiewne opatrunki i codzienne płukanie letnim prysznicem',
      'Depilacja okolicy po pełnym wygojeniu zmniejsza ryzyko nawrotu',
    ],
    sections: [
      {
        heading: '1. Pielęgnacja otworów po zabiegu i zmiana opatrunków',
        body: 'W technice SiLaC oczyszczoną zatokę zamyka się laserowo przez niewielkie otwory w linii pośrodkowej, które przez pierwsze tygodnie służą jako bezpieczny drenaż.',
        bullets: [
          'Dwa razy dziennie delikatnie spłukuj okolicę krzyżową letnim strumieniem prysznica, usuwając ewentualną wydzielinę i luźne włosy z głowy lub pleców.',
          'Osusz skórę jałowym gazikiem bez tarcia, zastosuj zalecony środek odkażający i załóż świeży, oddychający opatrunek.',
          'Wybieraj luźną bawełnianą bieliznę oraz przewiewne spodnie, aby ograniczyć pocenie i otarcia w szparze pośladkowej.',
        ],
      },
      {
        heading: '2. Siedzenie, ruch i powrót do aktywności',
        body: 'Długotrwały ucisk na okolicę kości guzicznej pogarsza ukrwienie i sprzyja gromadzeniu się płynu w gojącej się loży.',
        bullets: [
          'Przez pierwsze 7–14 dni ogranicz długie siedzenie (zwłaszcza na twardych fotelach i długie trasy autem); rób przerwy na chodzenie co 30–45 minut.',
          'Śpij wygodnie na boku lub na brzuchu, jeśli leżenie na plecach powoduje dyskomfort.',
          'Unikaj basenu, sauny, wanny, jazdy na rowerze oraz ćwiczeń obciążających pośladki (przysiady, brzuszki na podłodze) do czasu zagojenia skóry.',
        ],
      },
      {
        heading: '3. Długofalowa profilaktyka nawrotu po wygojeniu',
        body: 'Najczęstszą przyczyną nawrotu torbieli włosowej są luźne włosy wbijające się w skórę szpary pośladkowej w warunkach wilgoci i tarcia.',
        bullets: [
          'Po pełnym wygojeniu skóry (potwierdzonym na kontroli) rozważ trwałą depilację laserową okolicy szpary pośladkowej.',
          'Po myciu włosów pod prysznicem zawsze na końcu dokładnie spłucz okolicę krzyżową, aby nie pozostawały tam opadające włosy.',
        ],
      },
    ],
    steps: [
      {
        code: '01',
        label: 'Dni 1–3',
        title: 'Spokojne spacery i regularne opatrunki',
        summary:
          'W pierwszych dniach występuje niewielkie sączenie surowiczo-krwiste z małych otworów drenażowych. Płucz okolicę letnią wodą i zmieniaj gazik.',
        keyTakeaway: 'Odpoczywaj częściej na boku; unikaj długiego siedzenia.',
        timing: '0–72 godziny po zabiegu',
      },
      {
        code: '02',
        label: 'Tygodnie 1–2',
        title: 'Kontrola chirurgiczna i utrzymanie suchości',
        summary:
          'Noś przewiewną bieliznę bawełnianą, zmieniaj opatrunek 1–2 razy dziennie i zgłoś się na kontrolę w BM Clinic.',
        keyTakeaway: 'Praca przy biurku z przerwami na stanie jest zwykle możliwa po 4–7 dniach.',
        timing: 'Kontrola po 7–14 dniach',
      },
      {
        code: '03',
        label: 'Tygodnie 3–6',
        title: 'Zamykanie otworów i ustępowanie wysięku',
        summary:
          'Zatoka włóknieje, a wysięk stopniowo zanika. Kontynuuj codzienny prysznic okolicy krzyżowej i chroń ją przed urazami.',
        keyTakeaway: 'Nie wyciskaj okolicy rany ani nie usuwaj samodzielnie strupków.',
        timing: 'Pełne naskórkowanie',
      },
      {
        code: '04',
        label: 'Po zagojeniu',
        title: 'Powrót do sportu i profilaktyka owłosienia',
        summary:
          'Po potwierdzeniu pełnego zagojenia wracasz na basen, rower i siłownię oraz wdrażasz profilaktykę depilacyjną.',
        keyTakeaway: 'Depilacja laserowa po wygojeniu znacząco obniża ryzyko nawrotu.',
        timing: 'Ochrona długofalowa',
      },
    ],
    checklistTitle: 'Checklista pacjenta po zabiegu SiLaC',
    checklist: [
      { id: 'zal-p09-1', label: 'Płukanie okolicy krzyżowej prysznicem 2× dziennie', detail: 'Usuwa wydzielinę i luźne włosy ze szpary pośladkowej.' },
      { id: 'zal-p09-2', label: 'Świeży, przewiewny opatrunek jałowy i bawełniana bielizna', detail: 'Zapobiega maceracji skóry i otarciom.' },
      { id: 'zal-p09-3', label: 'Ograniczone siedzenie i przerwy co 30–45 min przez 2 tygodnie', detail: 'Zmniejsza ucisk na gojącą się lożę torbieli.' },
      { id: 'zal-p09-4', label: 'Brak basenu, sauny, wanny i roweru do pełnego zamknięcia skóry', detail: 'Chroni kanał przed wtórnym zakażeniem.' },
      { id: 'zal-p09-5', label: 'Zaplanowana wizyta kontrolna i ocena depilacji profilaktycznej', detail: 'Po wygojeniu lekarz oceni gotowość do powrotu do pełnego sportu.' },
    ],
    redFlags: [
      'Narastający silny ból, twarde bolesne zaczerwienienie lub obrzęk okolicy kości ogonowej',
      'Gorączka powyżej 38°C, dreszcze lub gęsta, cuchnąca ropna wydzielina',
      'Obfite krwawienie nieustępujące po uciśnięciu czystym gazikiem',
    ],
    faqs: [
      {
        q: 'Czy po SiLaC mogę od razu wrócić do pracy zdalnej?',
        a: 'Tak, najlepiej w trybie naprzemiennym (stanie / leżenie na boku / krótkie siedzenie), unikając wielogodzinnego siedzenia bez przerwy w pierwszym tygodniu.',
      },
      {
        q: 'Kiedy mogę zacząć depilację okolicy krzyżowej?',
        a: 'Dopiero po pełnym zagojeniu otworów skórnych potwierdzonym na wizycie kontrolnej — nigdy wcześniej na otwarte lub sączące miejsca.',
      },
    ],
    relatedHref: '/uslugi/proktologia',
    relatedLabel: 'Zobacz strefę Proktologii',
  },
  {
    code: 'ZAL-P02',
    slug: 'zalecenia-po-gumkowaniu-hemoroidow-metoda-barrona',
    zone: 'proktologia',
    specialtySlug: 'proktologia',
    diagramType: 'hemoroidy-stages',
    badge: 'Proktologia · ZAL-P02 · Zalecenia po RBL',
    shortTitle: 'Gumkowanie hemoroidów (Barron / RBL)',
    title: 'Zalecenia po gumkowaniu hemoroidów metodą Barrona (RBL)',
    subtitle:
      'Czego spodziewać się w pierwszych 48 godzinach, kiedy odpada opaska gumowa (dni 5–10) oraz jak zapobiec krwawieniu i dyskomfortowi po zabiegu RBL.',
    readTime: '3 min czytania · 4 etapy',
    diagramCaption:
      'Przebieg gojenia po podwiązaniu opaską gumową (RBL): od uczucia pełności po bezbolesne oddzielenie guzka i kontrolę.',
    keyAlert:
      'Przez pierwsze 24–48 godzin uczucie parcia na stolec po założeniu opaski jest normalne — nie przyj na siłę w toalecie! Między 5. a 10. dniem opaska samoistnie odpada i może pojawić się niewielkie plamienie.',
    highlights: [
      'Uczucie parcia w 1.–2. dobie to naturalny efekt opaski',
      'Opaska odpada samoistnie między 5. a 10. dniem',
      'Bez ciężkiego dźwigania i leków rozrzedzających krew bez zgody',
    ],
    sections: [
      {
        heading: '1. Pierwsze 48 godzin — uczucie pełności i spokój',
        body: 'Opaska gumowa zamyka dopływ krwi do guzka powyżej linii zębatej. Uczucie parcia przypominające potrzebę wypróżnienia mija zwykle po 1–2 dniach.',
        bullets: [
          'Nie chodź do toalety na siłę i nie przyj, gdy czujesz wyłącznie ucisk z opaski.',
          'W razie dyskomfortu przyjmij zalecony lek przeciwbólowy (unikaj samodzielnego stosowania aspiryny i NLPZ zwiększających ryzyko krwawienia, o ile lekarz nie zalecił inaczej).',
          'W dniu zabiegu odpocznij; do pracy biurowej większość pacjentów wraca już następnego dnia.',
        ],
      },
      {
        heading: '2. Dni 5–10 — oddzielenie się opaski i higiena',
        body: 'Zazwyczaj między 5. a 10. dniem podwiązany guzek wraz z gumką oddziela się i zostaje wydalony ze stolcem (często niezauważalnie).',
        bullets: [
          'Niewielkie, jednorazowe plamienie świeżą krwią na papierze w okresie odpadania opaski jest zjawiskiem fizjologicznym.',
          'Pij min. 2 litry wody dziennie i jedz błonnik rozpuszczalny, aby uniknąć twardego stolca mogącemu podrażnić gojącą się powierzchnię.',
          'Po wypróżnieniu opłucz okolicę letnią wodą zamiast trzeć papierem toaletowym.',
        ],
      },
      {
        heading: '3. Czego unikać przez 2 tygodnie',
        body: 'Zbyt duże ciśnienie w jamie brzusznej może doprowadzić do przedwczesnego zsunięcia opaski lub krwawienia.',
        bullets: [
          'Przez 10–14 dni unikaj ciężkiego dźwigania, intensywnego treningu siłowego (martwy ciąg, przysiady), jazdy na rowerze, sauny i gorących kąpieli.',
          'Nie stosuj lewatyw ani czopków bez wyraźnego zalecenia lekarza w trakcie obecności opaski.',
          'Jeśli planowany jest kolejny etap (kolejny guzek), zachowujemy zwykle 3–4 tygodnie przerwy.',
        ],
      },
    ],
    steps: [
      {
        code: '01',
        label: 'Doba 1–2',
        title: 'Spokojny odpoczynek i opanowanie parcia',
        summary:
          'Uczucie pełności w odbycie jest typowe po założeniu gumki. Nie przyj w toalecie i zadbaj o dobre nawodnienie.',
        keyTakeaway: 'Nie bierz samodzielnie aspiryny bez uzgodnienia z lekarzem.',
        timing: '0–48 godzin po RBL',
      },
      {
        code: '02',
        label: 'Dni 3–5',
        title: 'Miękki stolec i brak wysiłku siłowego',
        summary:
          'Powrót do lekkich codziennych zajęć. Utrzymuj dietę bogatą w wodę i błonnik, unikaj długiego przesiadywania w toalecie.',
        keyTakeaway: 'Zero dźwigania ciężarów, sauny i alkoholu.',
        timing: 'Stabilizacja opaski',
      },
      {
        code: '03',
        label: 'Dni 5–10',
        title: 'Samoistne odpadnięcie opaski',
        summary:
          'Guzek ulega zwłóknieniu i oddziela się wraz z gumką. Możliwe śladowe plamienie przy wypróżnieniu.',
        keyTakeaway: 'Delikatne podmywanie wodą wspiera zagojenie drobnej nadżerki.',
        timing: 'Oddzielenie podwiązanego guzka',
      },
      {
        code: '04',
        label: 'Po 3–4 tyg.',
        title: 'Ocena efektu lub kolejny etap',
        summary:
          'Miejsce po guzku całkowicie się wygaja i obkurcza. Podczas wizyty kontrolnej oceniamy, czy wymagany jest kolejny zabieg.',
        keyTakeaway: 'Utrzymuj nawyki z zasady 3 minut w toalecie.',
        timing: 'Kontrola / plan dalszy',
      },
    ],
    checklistTitle: 'Checklista po gumkowaniu metodą Barrona (RBL)',
    checklist: [
      { id: 'zal-p02-1', label: 'Brak parcia przy uczuciu pełności w 1.–2. dobie', detail: 'Uczucie parcia pochodzi od opaski i ustępuje w ciągu 48 godzin.' },
      { id: 'zal-p02-2', label: 'Minimum 2 l wody dziennie i miękki stolec', detail: 'Zapobiega urazom w okresie odpadania opaski (dni 5–10).' },
      { id: 'zal-p02-3', label: 'Podmywanie letnią wodą po wypróżnieniu', detail: 'Bez pocierania i bez niezalecanych czopków.' },
      { id: 'zal-p02-4', label: 'Przerwa od dźwigania, siłowni, sauny i alkoholu (10–14 dni)', detail: 'Minimalizuje ryzyko krwawienia wtórnego.' },
    ],
    redFlags: [
      'Obfite krwawienie (krew kapiąca do muszli lub skrzepy) — pilny kontakt z kliniką lub SOR',
      'Silny, narastający ból nieustępujący po zaleconym leku, gorączka powyżej 38°C lub trudność z oddaniem moczu',
    ],
    faqs: [
      {
        q: 'Nie zauważyłem wypadnięcia opaski — czy to źle?',
        a: 'Zupełnie nie! U większości pacjentów opaska oddziela się niezauważalnie podczas zwykłego wypróżnienia między 5. a 10. dniem.',
      },
      {
        q: 'Czy mogę przyjmować swoje stałe leki kardiologiczne po RBL?',
        a: 'Schemat leków przeciwkrzepliwych i przeciwpłytkowych ustala zawsze lekarz podczas kwalifikacji — nie zmieniaj go samodzielnie.',
      },
    ],
    relatedHref: '/uslugi/proktologia',
    relatedLabel: 'Zobacz strefę Proktologii',
  },
  {
    code: 'ZAL-P05',
    slug: 'zalecenia-po-leczeniu-szczeliny-odbytu-laser-botoks',
    zone: 'proktologia',
    specialtySlug: 'proktologia',
    diagramType: 'lhp-laser',
    badge: 'Proktologia · ZAL-P05/P08 · Szczelina odbytu',
    shortTitle: 'Leczenie szczeliny odbytu (laser / botoks)',
    title: 'Zalecenia po leczeniu szczeliny odbytu (laserowo i toksyną botulinową)',
    subtitle:
      'Jak wspierać rozluźnienie zwieracza, utrzymać bezbolesne wypróżnienia i pozwolić szczelinie całkowicie się wygoić po podaniu toksyny botulinowej lub zabiegu laserowym.',
    readTime: '4 min czytania · 4 etapy',
    diagramCaption:
      'Harmonogram gojenia szczeliny: przerwanie błędnego koła bólu i skurczu mięśnia, poprawa ukrwienia i pełne naskórkowanie.',
    keyAlert:
      'Po podaniu toksyny botulinowej pełny efekt rozluźnienia mięśnia rozwija się w ciągu 7–14 dni i utrzymuje 3–4 miesiące — wykorzystaj ten czas na absolutnie konsekwentne utrzymanie miękkiego stolca i nawodnienia.',
    highlights: [
      'Pełny efekt rozluźnienia po botoksie narasta w 7–14 dni',
      'Konsekwentnie miękki stolec — warunek zagojenia szczeliny',
      'Ciepłe podmywanie rozluźnia mięśnie dna miednicy',
    ],
    sections: [
      {
        heading: '1. Ochrona przed ponownym pęknięciem (miękki stolec)',
        body: 'Nawet pojedyncze twarde wypróżnienie potrafi na nowo rozciągnąć gojący się ubytek śluzówki. Miękki stolec to najważniejszy element całej terapii.',
        bullets: [
          'Wypijaj 2–2,5 litra płynów dziennie i regularnie stosuj zalecony błonnik rozpuszczalny lub łagodny środek osmotyczny (np. makrogole), jeśli zapisał go lekarz.',
          'Korzystaj z niskiego podnóżka pod stopy podczas wypróżniania — prostuje kąt odbytowo-odbytniczy i eliminuje potrzebę parcia.',
          'Unikaj zapierających potraw, alkoholu i bardzo ostrych przypraw przez minimum 3–4 tygodnie.',
        ],
      },
      {
        heading: '2. Higiena, ciepło i zalecone maści',
        body: 'Ciepło i delikatna higiena poprawiają ukrwienie okolicy szczeliny i zmniejszają odruchowy skurcz zwieracza.',
        bullets: [
          'Po każdym wypróżnieniu opłucz okolicę letnią lub przyjemnie ciepłą wodą (prysznic/bidet) i osusz bez tarcia.',
          'Kontynuuj zalecone maści regenerujące lub rozluźniające dokładnie według czasu wskazanego przez proktologa.',
          'Po zabiegu laserowym (P08) unikaj basenu, sauny i gorącej wanny przez 10–14 dni do wstępnego naskórkowania.',
        ],
      },
      {
        heading: '3. Czego oczekiwać po toksynie botulinowej (P05)',
        body: 'Toksyna botulinowa czasowo znosi nadmierne napięcie zwieracza wewnętrznego, otwierając okno do spokojnego wygojenia rany.',
        bullets: [
          'Pierwsza wyraźna ulga pojawia się zwykle po 4–7 dniach, a maksymalny efekt po ok. 14 dniach.',
          'Przejściowe, łagodne uczucie słabszej kontroli gazów w pierwszych tygodniach zdarza się rzadko i jest w pełni odwracalne.',
          'Zgłoś się na kontrolę po 4–6 tygodniach, aby potwierdzić pełne naskórkowanie szczeliny.',
        ],
      },
    ],
    steps: [
      {
        code: '01',
        label: 'Dni 1–3',
        title: 'Nawodnienie i delikatna higiena wodą',
        summary:
          'W pierwszych dniach skup się na miękkim wypróżnianiu bez parcia, ciepłym podmywaniu i stosowaniu leków z karty wypisowej.',
        keyTakeaway: 'Nie przerywaj nagle zaleconych środków zmiękczających stolec.',
        timing: 'Start gojenia',
      },
      {
        code: '02',
        label: 'Dni 4–14',
        title: 'Narastanie ulgi i rozluźnienia mięśnia',
        summary:
          'Po botoksie rozwija się pełne rozluźnienie zwieracza, a po laserze rana oczyszcza się i zaczyna naskórkować.',
        keyTakeaway: 'Ból po wypróżnieniu powinien stopniowo słabnąć z tygodnia na tydzień.',
        timing: 'Rozwój działania terapii',
      },
      {
        code: '03',
        label: 'Tygodnie 3–6',
        title: 'Pełne naskórkowanie i kontrola proktologiczna',
        summary:
          'Nawet gdy ból ustąpi, śluzówka nadal dojrzewa — utrzymuj dietę z błonnikiem i zgłoś się na kontrolę gojenia.',
        keyTakeaway: 'Nie wracaj do twardych stolców, gdy tylko poczujesz ulgę!',
        timing: 'Utrwalenie zagojenia',
      },
      {
        code: '04',
        label: 'Długofalowo',
        title: 'Ochrona przed nawrotem szczeliny',
        summary:
          'Codzienne nawodnienie, ruch i zasada 3 minut w toalecie utrwalają efekt także po wygaśnięciu działania toksyny.',
        keyTakeaway: 'Zdrowy rytm wypróżnień to najlepsza ochrona przed nawrotem.',
        timing: 'Profilaktyka stała',
      },
    ],
    checklistTitle: 'Checklista po leczeniu szczeliny odbytu',
    checklist: [
      { id: 'zal-p05-1', label: 'Miękki stolec codziennie (woda 2–2,5 l + błonnik/makrogole)', detail: 'Absolutny fundament gojenia szczeliny przez min. 4–6 tygodni.' },
      { id: 'zal-p05-2', label: 'Podnóżek pod stopy w toalecie i zero parcia', detail: 'Rozluźnia dno miednicy i chroni gojącą się śluzówkę.' },
      { id: 'zal-p05-3', label: 'Ciepłe podmywanie po wypróżnieniu i zalecone maści', detail: 'Poprawia ukrwienie i komfort.' },
      { id: 'zal-p05-4', label: 'Wizyta kontrolna po 4–6 tygodniach w BM Clinic', detail: 'Potwierdza pełne wygojenie ubytku śluzówki.' },
    ],
    redFlags: [
      'Narastający silny ból, gorączka powyżej 38°C lub twardy, bolesny obrzęk przy odbycie (ryzyko ropnia)',
      'Obfite krwawienie ze skrzepami lub zatrzymanie moczu',
    ],
    faqs: [
      {
        q: 'Po 3 dniach od botoksu nadal czuję ból przy wypróżnieniu — czy lek nie zadziałał?',
        a: 'Toksyna botulinowa zaczyna działać stopniowo po 3–7 dniach, a pełny efekt osiąga ok. 14. dnia. W pierwszym tygodniu kluczowe jest utrzymanie bardzo miękkiego stolca i leków osłonowych.',
      },
      {
        q: 'Czy po laserowym leczeniu szczeliny mogę brać nasiadówki?',
        a: 'Najbezpieczniejsze jest delikatne, krótkie podmywanie ciepłym prysznicem. Długie kąpiele w wannie odłóż na 10–14 dni, chyba że lekarz wyraźnie zaleci krótkie nasiadówki ziołowe.',
      },
    ],
    relatedHref: '/uslugi/proktologia',
    relatedLabel: 'Zobacz strefę Proktologii',
  },
  {
    code: 'ZAL-P06',
    slug: 'zalecenia-po-usunieciu-faldow-okoloodbytniczych',
    zone: 'proktologia',
    specialtySlug: 'proktologia',
    diagramType: 'chirurgia-wound',
    badge: 'Proktologia · ZAL-P06 · Plastyka fałdów',
    shortTitle: 'Laserowa plastyka fałdów okołoodbytniczych',
    title: 'Zalecenia po laserowym usunięciu fałdów okołoodbytniczych',
    subtitle:
      'Pielęgnacja skóry po laserowej plastyce okolicy odbytu bez szwów: delikatna higiena, redukcja przejściowego obrzęku brzeżnego oraz szybki powrót do codzienności.',
    readTime: '3 min czytania · 4 etapy',
    diagramCaption:
      'Etapy estetycznego gojenia skóry po laserowej plastyce fałdów: czyste naskórkowanie, wchłanianie obrzęku i gładki efekt końcowy.',
    keyAlert:
      'Po laserowym usunięciu fałdów unikaj pocierania papierem, noś przewiewną bawełnianą bieliznę i pamiętaj, że przejściowy niewielki obrzęk brzeżny w 1.–2. tygodniu wchłania się stopniowo w ciągu 3–6 tygodni.',
    highlights: [
      'Laserowa precyzja bez klasycznych szwów',
      'Delikatne podmywanie wodą i miękki gazik ochronny',
      'Powrót do pracy biurowej zwykle po 1–3 dniach',
    ],
    sections: [
      {
        heading: '1. Higiena i delikatna pielęgnacja skóry',
        body: 'Skóra okolicy odbytu goi się bardzo sprawnie, jeśli utrzymujemy ją w czystości i bez mechanicznego tarcia.',
        bullets: [
          'Po każdym wypróżnieniu spłucz okolicę letnią wodą i delikatnie osusz przykładając jałowy gazik lub czysty ręcznik.',
          'Przez pierwsze dni stosuj cienką warstwę zaleconego preparatu regenerującego/łagodzącego oraz miękką bawełnianą wkładkę lub gazik.',
          'Nie używaj perfumowanych chusteczek, peelingów ani drażniących płynów do higieny intymnej.',
        ],
      },
      {
        heading: '2. Wypróżnienia, ubranie i aktywność',
        body: 'Każde tarcie obcisłej bielizny lub parcie w toalecie nasila przejściowy obrzęk gojącego się brzegu skóry.',
        bullets: [
          'Wybieraj luźną, bawełnianą bieliznę (bez stringów i szorstkich koronek) przez pierwsze 2–3 tygodnie.',
          'Dbaj o miękki stolec (min. 2 l wody dziennie, błonnik) i unikaj ostrych przypraw oraz alkoholu przez 7–10 dni.',
          'Unikaj basenu, sauny, gorącej wanny, jazdy na rowerze i intensywnego fitnessu przez ok. 14 dni (lub do pełnego zagojenia naskórka).',
        ],
      },
    ],
    steps: [
      {
        code: '01',
        label: 'Doba 1–2',
        title: 'Ochrona gazikiem i spokojny odpoczynek',
        summary:
          'Możliwe niewielkie plamienie na gaziku i lekkie pieczenie po ustąpieniu znieczulenia. Przyjmij zalecony lek przeciwbólowy.',
        keyTakeaway: 'Przewiewna bawełniana bielizna i brak tarcia.',
        timing: '0–48 godzin po zabiegu',
      },
      {
        code: '02',
        label: 'Dni 3–10',
        title: 'Naskórkowanie i codzienna higiena wodą',
        summary:
          'Powierzchnia rany pokrywa się świeżym naskórkiem. Większość pacjentów wraca spokojnie do pracy biurowej już po 1–3 dniach.',
        keyTakeaway: 'Miękki stolec i podmywanie wodą po każdej wizycie w toalecie.',
        timing: 'Aktywne gojenie',
      },
      {
        code: '03',
        label: 'Tygodnie 2–3',
        title: 'Wygładzanie brzegu skóry i kontrola',
        summary:
          'Przejściowy obrzęk wycisza się. Zgłoś się na kontrolę, aby ocenić naskórkowanie i moment powrotu na basen czy rower.',
        keyTakeaway: 'Nie zdrapuj drobnych strupków — odpadną samoistnie.',
        timing: 'Kontrola gojenia',
      },
      {
        code: '04',
        label: 'Tygodnie 4–6',
        title: 'Ostateczny efekt estetyczny i komfort higieny',
        summary:
          'Skóra w pełni się wygładza i odzyskuje naturalny koloryt, zapewniając pełen komfort codziennej higieny.',
        keyTakeaway: 'Pełny efekt estetyczny oceniamy po 4–6 tygodniach.',
        timing: 'Stabilizacja efektu',
      },
    ],
    checklistTitle: 'Checklista po usunięciu fałdów okołoodbytniczych',
    checklist: [
      { id: 'zal-p06-1', label: 'Podmywanie letnią wodą zamiast papieru toaletowego', detail: 'Chroni gojący się naskórek przed otarciami.' },
      { id: 'zal-p06-2', label: 'Luźna bawełniana bielizna przez 2–3 tygodnie', detail: 'Bez ciasnych szwów i materiałów syntetycznych.' },
      { id: 'zal-p06-3', label: 'Miękki stolec (woda + błonnik) i zalecony preparat łagodzący', detail: 'Zmniejsza obrzęk i przyspiesza naskórkowanie.' },
      { id: 'zal-p06-4', label: 'Bez basenu, sauny, wanny i roweru przez 14 dni', detail: 'Do pełnego wygojenia powierzchni skóry.' },
    ],
    redFlags: [
      'Nasilające się krwawienie nieustępujące po delikatnym uciśnięciu gazikiem',
      'Gorączka powyżej 38°C, ropny wyciek lub szybko narastający, bardzo bolesny obrzęk',
    ],
    faqs: [
      {
        q: 'Czy po kilku dniach w miejscu fałdu może pojawić się niewielkie zgrubienie?',
        a: 'Tak, przejściowy obrzęk brzeżny jest naturalnym etapem gojenia po laserze i wchłania się stopniowo w ciągu 3–6 tygodni.',
      },
      {
        q: 'Kiedy mogę wrócić na siłownię i rower?',
        a: 'Lekkie ćwiczenia górnych partii zwykle po 7 dniach, natomiast rower, basen i intensywny trening dolnych partii po ok. 14 dniach i zagojeniu naskórka.',
      },
    ],
    relatedHref: '/uslugi/proktologia',
    relatedLabel: 'Zobacz strefę Proktologii',
  },
  {
    code: 'ZAL-P07',
    slug: 'zalecenia-po-skleroterapii-hemoroidow-i-usunieciu-brodawek',
    zone: 'proktologia',
    specialtySlug: 'proktologia',
    diagramType: 'checklist-habits',
    badge: 'Proktologia · ZAL-P07 · Skleroterapia i brodawki',
    shortTitle: 'Skleroterapia hemoroidów i usunięcie brodawek',
    title: 'Zalecenia po skleroterapii hemoroidów oraz usunięciu brodawek okolicy odbytu',
    subtitle:
      'Zasady gojenia po małoinwazyjnej skleroterapii guzków krwawniczych oraz laserowym lub chirurgicznym usunięciu brodawek (kłykcin) okolicy odbytu.',
    readTime: '3 min czytania · 4 etapy',
    diagramCaption:
      'Spokojne gojenie po skleroterapii hemoroidów lub usunięciu brodawek: higiena, brak podrażnień i kontrola w BM Clinic.',
    keyAlert:
      'Po usunięciu brodawek utrzymuj miejsca suche i czyste, unikaj ich drapania oraz współżycia do czasu pełnego wygojenia skóry; po skleroterapii hemoroidów dbaj przez 7–10 dni o miękki stolec bez parcia.',
    highlights: [
      'Powrót do codziennych aktywności zwykle w 1–2 dni',
      'Delikatne podmywanie wodą bez tarcia i chemii',
      'Kontrola w celu wykluczenia drobnych zmian nawrotowych',
    ],
    sections: [
      {
        heading: '1. Po skleroterapii guzków krwawniczych (P07)',
        body: 'Preparat sklerotyzujący wywołuje kontrolowane zwłóknienie i obkurczenie małych guzków krwawniczych bez ran skórnych.',
        bullets: [
          'Przez 48 godzin może występować łagodne uczucie pełności lub niewielkie plamienie — unikaj parcia w toalecie.',
          'Przez 7–10 dni pij min. 2 l wody dziennie, unikaj alkoholu, ostrych potraw, sauny oraz ciężkiego dźwigania.',
          'Jeśli planowana jest seria zabiegów, kolejną sesję umawiamy zwykle po 3–4 tygodniach.',
        ],
      },
      {
        heading: '2. Po usunięciu brodawek / kłykcin okolicy odbytu',
        body: 'Po precyzyjnym usunięciu zmian skórnych powstają drobne, powierzchowne nadżerki gojące się zazwyczaj w 7–14 dni.',
        bullets: [
          'Przemywaj okolicę letnią wodą 2 razy dziennie i po wypróżnieniu, osuszaj delikatnie jednorazowym gazikiem i stosuj zalecony preparat odkażający/regenerujący.',
          'Unikaj współżycia, basenu, sauny i kąpieli w wannie aż do pełnego zagojenia naskórka.',
          'W przypadku brodawek wirusowych (HPV) bardzo ważna jest kontrola po 4–6 tygodniach oraz omówienie profilaktyki z lekarzem.',
        ],
      },
    ],
    steps: [
      {
        code: '01',
        label: 'Doba 1–2',
        title: 'Spokój, czysta skóra i zero tarcia',
        summary:
          'W pierwszych 48 godzinach oszczędzaj okolicę zabiegową, noś bawełnianą bieliznę i stosuj wyłącznie zalecone środki.',
        keyTakeaway: 'Nie używaj drażniących maści z apteki bez zgody lekarza.',
        timing: '0–48 godzin',
      },
      {
        code: '02',
        label: 'Dni 3–10',
        title: 'Naskórkowanie i miękkie wypróżnienia',
        summary:
          'Drobne strupki po usunięciu brodawek odpadają samoistnie; po skleroterapii guzki stopniowo się obkurczają.',
        keyTakeaway: 'Nie zdrapuj strupków i unikaj basenu oraz sauny.',
        timing: 'Aktywne gojenie',
      },
      {
        code: '03',
        label: 'Tygodnie 2–3',
        title: 'Powrót do pełnej aktywności',
        summary:
          'Skóra i śluzówka odzyskują pełny komfort. Możesz stopniowo wrócić do sportu i normalnych aktywności.',
        keyTakeaway: 'Zachowuj dobrą higienę i obserwuj ewentualne nowe drobne zmiany.',
        timing: 'Zakończenie gojenia',
      },
      {
        code: '04',
        label: 'Kontrola 4–6 tyg.',
        title: 'Wizyta kontrolna i profilaktyka nawrotu',
        summary:
          'Lekarz sprawdza efekt skleroterapii lub potwierdza brak mikroskopijnych zmian odrostowych po brodawkach.',
        keyTakeaway: 'Regularna kontrola gwarantuje trwały rezultat leczenia.',
        timing: 'Ocena końcowa',
      },
    ],
    checklistTitle: 'Checklista po skleroterapii / usunięciu brodawek',
    checklist: [
      { id: 'zal-p07-1', label: 'Delikatne mycie letnią wodą i osuszanie czystym gazikiem', detail: 'Bez pocierania i bez drażniących kosmetyków.' },
      { id: 'zal-p07-2', label: 'Miękki stolec i min. 2 l wody dziennie przez 10 dni', detail: 'Chroni śluzówkę po skleroterapii i skórę po brodawkach.' },
      { id: 'zal-p07-3', label: 'Przerwa od basenu, sauny, wanny i współżycia do zagojenia', detail: 'Zmniejsza ryzyko zakażenia i podrażnień.' },
      { id: 'zal-p07-4', label: 'Umówiona kontrola pozabiegowa w BM Clinic', detail: 'Szczególnie istotna przy zmianach wirusowych (HPV).' },
    ],
    redFlags: [
      'Gorączka powyżej 38°C, narastający silny ból lub ropna wydzielina',
      'Obfite krwawienie nieustępujące po uciśnięciu gazikiem',
    ],
    faqs: [
      {
        q: 'Czy po usunięciu brodawek mogą pojawić się kolejne w sąsiednim miejscu?',
        a: 'Zmiany wirusowe mogą mieć mikroskopijne ogniska w okresie wylęgania — dlatego tak ważna jest wizyta kontrolna po 4–6 tygodniach, pozwalająca od razu zamknąć ewentualny pojedynczy odrost.',
      },
      {
        q: 'Czy po skleroterapii hemoroidów mogę prowadzić samochód?',
        a: 'Tak, po zabiegu można samodzielnie wrócić do domu i następnego dnia podjąć standardowe obowiązki.',
      },
    ],
    relatedHref: '/uslugi/proktologia',
    relatedLabel: 'Zobacz strefę Proktologii',
  },

  // =========================================================================
  // 2. FLEBOLOGIA (4 zabiegi)
  // =========================================================================
  {
    code: 'ZAL-F01',
    slug: 'zalecenia-po-laserowym-leczeniu-zylakow-evlt',
    zone: 'flebologia',
    specialtySlug: 'flebologia',
    diagramType: 'evlt-vein',
    badge: 'Flebologia · ZAL-F01 · Zalecenia po EVLT',
    shortTitle: 'Laserowe leczenie żylaków (EVLT / EVLA)',
    title: 'Zalecenia po laserowym leczeniu żylaków (EVLT / EVLA)',
    subtitle:
      'Pierwszy spacer po wyjściu z kliniki, harmonogram noszenia pończochy uciskowej, naturalne objawy wchłaniania żyły oraz kontrola USG Doppler.',
    readTime: '4 min czytania · 4 etapy',
    diagramCaption:
      'Droga gojenia żyły po wewnątrzżylnej ablacji EVLT: uruchomienie pompy łydkowej, kompresja i zwłóknienie zamkniętego pnia.',
    keyAlert:
      'Bezpośrednio po zabiegu EVLT wykonaj spokojny 20–30 minutowy spacer! Codzienne chodzenie i noszenie zaleconej pończochy uciskowej napędzają odpływ żyłami głębokimi i minimalizują ryzyko zakrzepicy.',
    highlights: [
      'Obowiązkowy 20–30 min spacer od razu po zabiegu',
      'Pończocha uciskowa według schematu flebologa (zwykle 7–14 dni)',
      'Bez sauny, gorących kąpieli i lotów bez konsultacji przez 14 dni',
    ],
    sections: [
      {
        heading: '1. Ruch i pierwsze 48 godzin po zabiegu EVLT',
        body: 'Po ablacji laserowej żyła zostaje zamknięta od wewnątrz bez nacięć chirurgicznych. Aktywność mięśni łydki jest kluczowym lekarstwem przeciwzakrzepowym.',
        bullets: [
          'Zaraz po wyjściu z kliniki wybierz się na spokojny 20–30 minutowy spacer; przez kolejne dni spaceruj codziennie łącznie min. 30–45 minut.',
          'Przez pierwsze 48 godzin unikaj długiego stania w miejscu i wielogodzinnego siedzenia z opuszczonymi nogami — podczas odpoczynku unoś lekko nogę.',
          'Pierwsze 24 godziny po zabiegu nie prowadź samochodu samodzielnie na długich trasach i utrzymaj opatrunek suchy.',
        ],
      },
      {
        heading: '2. Kompresjoterapia (pończocha uciskowa) i opatrunki',
        body: 'Dobrze dobrana pończocha II klasy ucisku (lub zgodnie z zaleceniem lekarza) zmniejsza siniaki, obrzęk i uczucie ciągnięcia wzdłuż żyły.',
        bullets: [
          'W pierwszej dobie (24–48 h, zgodnie z kartą wypisową) noś pończochę w sposób ciągły, a następnie przez kolejne 7–14 dni w ciągu dnia (zdejmowana na noc).',
          'Drobne plasterki po nakłuciach można delikatnie spłukać letnim prysznicem po 48 godzinach — unikaj długiego moczenia.',
          'Przyjmuj zaleconą profilaktykę przeciwzakrzepową dokładnie według dawkowania z wypisu.',
        ],
      },
      {
        heading: '3. Naturalny przebieg gojenia i czego unikać',
        body: 'Zamknięta żyła ulega stopniowemu wchłanianiu przez organizm przez kilka tygodni.',
        bullets: [
          'Przejściowe zasinienia, delikatne zgrubienie lub uczucie „ciągnącej struny” wzdłuż uda/łydki w 1.–3. tygodniu to typowy objaw włóknienia — stopniowo ustępuje.',
          'Przez 14 dni unikaj sauny, gorących kąpieli, solarium, ciężkich treningów siłowych (przysiady, bieganie długodystansowe) oraz długich lotów samolotem bez uzgodnienia.',
          'Chroń miejsca po nakłuciach kremem SPF 50+, aby zapobiec przebarwieniom.',
        ],
      },
    ],
    steps: [
      {
        code: '01',
        label: 'Doba 1',
        title: 'Spacer 20–30 min i stała kompresja',
        summary:
          'Bezpośrednio po zabiegu idź na spokojny spacer. Przez pierwszą dobę utrzymuj pończochę uciskową i suchy opatrunek.',
        keyTakeaway: 'Ruch pompy mięśniowej łydki od pierwszej godziny chroni żyły głębokie.',
        timing: '0–24 godziny po EVLT',
      },
      {
        code: '02',
        label: 'Dni 2–14',
        title: 'Pończocha w dzień i codzienne spacery',
        summary:
          'Zdejmuj pończochę na noc (wg zaleceń), bierz letni prysznic i spaceruj codziennie. Unikaj przegrzewania nóg i długiego bezruchu.',
        keyTakeaway: 'Lekkie ciągnięcie wzdłuż zamkniętej żyły około 7.–10. dnia jest fizjologiczne.',
        timing: 'Pierwsze 2 tygodnie',
      },
      {
        code: '03',
        label: 'Kontrola USG',
        title: 'Wizyta kontrolna z USG Doppler',
        summary:
          'Flebolog ocenia pełne zamknięcie leczonego pnia żylnego oraz prawidłowy przepływ w żyłach głębokich.',
        keyTakeaway: 'Kontrola USG potwierdza bezpieczeństwo i moment zakończenia kompresji.',
        timing: 'Zwykle 7–21 dni po zabiegu',
      },
      {
        code: '04',
        label: 'Tygodnie 4–8',
        title: 'Wchłanianie żyły i pełny powrót do sportu',
        summary:
          'Siniaki i wyczuwalny powrózek stopniowo znikają. Wracasz do pełnej aktywności sportowej i sauny.',
        keyTakeaway: 'Chroń skórę SPF 50+ w okresie słonecznym.',
        timing: 'Pełny efekt estetyczny i zdrowotny',
      },
    ],
    checklistTitle: 'Checklista pacjenta po zabiegu EVLT',
    checklist: [
      { id: 'zal-f01-1', label: 'Wykonany 20–30 min spacer bezpośrednio po wyjściu z BM Clinic', detail: 'Aktywuje pompę łydkową i usprawnia odpływ krwi.' },
      { id: 'zal-f01-2', label: 'Noszenie pończochy uciskowej zgodnie ze schematem flebologa', detail: 'Zwykle pierwsza doba ciągle, potem w dzień przez 7–14 dni.' },
      { id: 'zal-f01-3', label: 'Zalecona profilaktyka przeciwzakrzepowa (jeśli przepisana)', detail: 'Przyjmuj ściśle według karty wypisowej.' },
      { id: 'zal-f01-4', label: 'Bez gorących kąpieli, sauny i ciężkiej siłowni przez 14 dni', detail: 'Chroni zamknięte naczynie przed przekrwieniem.' },
      { id: 'zal-f01-5', label: 'Umówiona kontrola USG Doppler po zabiegu', detail: 'Potwierdza pełne zamknięcie żyły i drożność układu głębokiego.' },
    ],
    redFlags: [
      'Nagły, bolesny i jednostronny obrzęk całej łydki lub uda',
      'Duszność, nagły ból w klatce piersiowej lub krwioplucie — wezwij pilnie pomoc (112)',
      'Gorączka powyżej 38°C, szerzące się zaczerwienienie i silne ucieplenie skóry nogi',
    ],
    faqs: [
      {
        q: 'Około tygodnia po EVLT czuję ciągnięcie wzdłuż uda — czy to normalne?',
        a: 'Tak, to bardzo typowy objaw obkurczania i włóknienia zamkniętej żyły. Pomagają codzienne spacery, pończocha uciskowa oraz w razie potrzeby łagodny lek zalecony na karcie wypisowej.',
      },
      {
        q: 'Czy po EVLT mogę lecieć samolotem?',
        a: 'Loty krótkie i dalekie w ciągu pierwszych 2–4 tygodni po EVLT zawsze skonsultuj z flebologiem podczas kwalifikacji lub kontroli USG Doppler.',
      },
    ],
    relatedHref: '/uslugi/zylaki-naczynka',
    relatedLabel: 'Zobacz strefę Flebologii',
  },
  {
    code: 'ZAL-F02',
    slug: 'zalecenia-po-skleroterapii-zylakow-i-naczynek',
    zone: 'flebologia',
    specialtySlug: 'flebologia',
    diagramType: 'evlt-vein',
    badge: 'Flebologia · ZAL-F02 · Zalecenia po skleroterapii',
    shortTitle: 'Skleroterapia żylaków i naczynek',
    title: 'Zalecenia po skleroterapii żylaków i naczynek (piankowej / płynowej)',
    subtitle:
      'Spacer po zabiegu, noszenie pończochy uciskowej, ochrona przed przebarwieniami (SPF 50+) i etapy wchłaniania zamkniętych żył.',
    readTime: '3 min czytania · 4 etapy',
    diagramCaption:
      'Proces zamykania i wchłaniania naczynia po skleroterapii: kompresja ścian żyły, spacery i stopniowe rozjaśnianie skóry.',
    keyAlert:
      'Zaraz po skleroterapii pospaceruj 20–30 minut w założonej pończosze uciskowej, a przez 3–4 tygodnie bezwzględnie chroń miejsca wkłuć przed słońcem i solarium (SPF 50+), aby uniknąć przebarwień.',
    highlights: [
      '20–30 min spaceru bezpośrednio po podaniu preparatu',
      'Kompresja wspiera równomierne sklejenie ścian żyły',
      'Ochrona UV SPF 50+ przez 3–4 tygodnie przeciw przebarwieniom',
    ],
    sections: [
      {
        heading: '1. Bezpośrednio po zabiegu — spacer i pończocha',
        body: 'Sklerozant powoduje kontrolowane zamknięcie światła żyły, a ucisk pończochy zbliża jej ściany, ograniczając gromadzenie się krwi wewnątrz naczynia.',
        bullets: [
          'Wykonaj 20–30 minutowy spokojny spacer od razu po wyjściu z kliniki, zanim usiądziesz na dłużej w samochodzie.',
          'Noś pończochę uciskową zgodnie z zaleceniem flebologa (zwykle 3–14 dni w dzień w zależności od średnicy leczonych naczyń).',
          'Drobne gaziki uciskowe możesz zdjąć zgodnie z informacją na karcie (zwykle po 24 godzinach).',
        ],
      },
      {
        heading: '2. Czego unikać i jak przebiega znikanie naczyń',
        body: 'Zamknięte naczynia nie znikają od razu — w pierwszych dniach bywają nawet lekko ciemniejsze lub twardsze w dotyku, zanim organizm je wchłonie.',
        bullets: [
          'Przez 14 dni unikaj gorących kąpieli, sauny, basenów termalnych, depilacji woskiem w miejscu zabiegu oraz ciężkich treningów siłowych.',
          'Przez 3–4 tygodnie chroń leczoną okolicę przed promieniowaniem UV (SPF 50+, brak solarium i intensywnego opalania).',
          'Efekt estetyczny rozwija się stopniowo przez 4–12 tygodni; drobne zgrubienia („uwięziony skrzepik”) oceniamy i ewentualnie opróżniamy bezboleśnie na kontroli.',
        ],
      },
    ],
    steps: [
      {
        code: '01',
        label: 'Doba 1',
        title: 'Spacer 20–30 min i utrzymanie ucisku',
        summary:
          'Pospaceruj po zabiegu, unikaj długiego stania w miejscu i noś dobraną pończochę uciskową według wskazówek.',
        keyTakeaway: 'Nie smaruj miejsc wkłuć kremami w dniu zabiegu.',
        timing: 'Pierwsze 24 godziny',
      },
      {
        code: '02',
        label: 'Tydzień 1–2',
        title: 'Kompresja w dzień, letni prysznic i brak ciepła',
        summary:
          'Możliwe drobne siniaki i ściemnienie zamkniętych naczynek — to prawidłowy etap reakcji sklerotyzacji.',
        keyTakeaway: 'Zero sauny, gorących kąpieli i intensywnego słońca.',
        timing: 'Faza włóknienia',
      },
      {
        code: '03',
        label: 'Tygodnie 3–6',
        title: 'Wchłanianie naczyń i wizyta kontrolna',
        summary:
          'Naczynia stopniowo bledną. Podczas kontroli lekarz ocenia efekt oraz potrzebę ewentualnej kolejnej sesji.',
        keyTakeaway: 'Stosuj filtr SPF 50+ na odsłonięte nogi.',
        timing: 'Kontrola efektu',
      },
      {
        code: '04',
        label: 'Tygodnie 6–12',
        title: 'Pełne rozjaśnienie i profilaktyka żylna',
        summary:
          'Skóra odzyskuje równomierny koloryt. Codzienna aktywność łydki i unikanie bezruchu chronią pozostałe żyły.',
        keyTakeaway: 'Duże pajączki i żylaki wchłaniają się nawet do 2–3 miesięcy.',
        timing: 'Rezultat końcowy',
      },
    ],
    checklistTitle: 'Checklista pacjenta po skleroterapii',
    checklist: [
      { id: 'zal-f02-1', label: '20–30 min spaceru bezpośrednio po wyjściu z kliniki', detail: 'Obowiązkowy element po każdej sesji skleroterapii.' },
      { id: 'zal-f02-2', label: 'Noszenie pończochy uciskowej według zaleceń lekarza', detail: 'Zmniejsza ryzyko siniaków i przebarwień.' },
      { id: 'zal-f02-3', label: 'Bez sauny, gorących kąpieli i ciężkich ćwiczeń przez 14 dni', detail: 'Unikaj przegrzewania nóg.' },
      { id: 'zal-f02-4', label: 'Ochrona SPF 50+ i zakaz opalania przez 3–4 tygodnie', detail: 'Chroni skórę przed przebarwieniami hemosyderynowymi.' },
    ],
    redFlags: [
      'Nagły bolesny obrzęk całej łydki, duszność lub ból w klatce piersiowej',
      'Silny ból, pęcherze, owrzodzenie w miejscu podania preparatu lub gorączka',
    ],
    faqs: [
      {
        q: 'Dlaczego po tygodniu pajączki wyglądają chwilowo ciemniej niż przed zabiegiem?',
        a: 'To naturalny znak, że naczynie zamknęło się prawidłowo. Krew w jego wnętrzu stopniowo się wchłania, a naczynie blednie w ciągu 4–12 tygodni.',
      },
      {
        q: 'Czy mogę stosować kremy z heparyną lub arniką na siniaki?',
        a: 'Łagodne preparaty kojące na nieuszkodzoną skórę można włączyć po 24–48 godzinach zgodnie z zaleceniem flebologa na karcie wypisowej.',
      },
    ],
    relatedHref: '/uslugi/zylaki-naczynka',
    relatedLabel: 'Zobacz strefę Flebologii',
  },
  {
    code: 'ZAL-F03',
    slug: 'zalecenia-po-clacs-i-laserowym-zamykaniu-naczynek',
    zone: 'flebologia',
    specialtySlug: 'flebologia',
    diagramType: 'clacs-cryo',
    badge: 'Flebologia · ZAL-F03 · CLaCS i laser naczyniowy',
    shortTitle: 'CLaCS i laserowe zamykanie pajączków',
    title: 'Zalecenia po terapii CLaCS i laserowym zamykaniu naczynek (nogi i twarz)',
    subtitle:
      'Pielęgnacja skóry po laserowym zamykaniu teleangiektazji i terapii CLaCS: fotoprotekcja SPF 50+, chłodzenie rumienia, zakaz przegrzewania i termin oceny efektu.',
    readTime: '3 min czytania · 4 etapy',
    diagramCaption:
      'Etapy wyciszania skóry po CLaCS / laserze naczyniowym: ustępowanie rumienia, bezwzględna ochrona UV i znikanie pajączków.',
    keyAlert:
      'Po zabiegu CLaCS i laserowym zamykaniu naczynek kluczowa jest ochrona przed słońcem (SPF 50+ przez min. 4 tygodnie) oraz unikanie sauny, gorących kąpieli i intensywnego treningu przez 7–14 dni.',
    highlights: [
      'Bez wyłączenia z pracy — powrót do dnia od razu po wizycie',
      'Krem z filtrem SPF 50+ obowiązkowo przez min. 4 tygodnie',
      'Efekt wchłaniania naczynek narasta przez 3–6 tygodni',
    ],
    sections: [
      {
        heading: '1. Pierwsze 48–72 godziny — wyciszenie skóry',
        body: 'Przejściowe zaczerwienienie, lekkie uczucie ciepła lub drobne obrzęki wzdłuż zamkniętych naczynek to oczekiwana reakcja termiczna, ustępująca zwykle w 1–3 dni.',
        bullets: [
          'Stosuj delikatny krem łagodzący/barierowy (np. z pantenolem) bez alkoholu, kwasów i retinolu.',
          'Nie pocieraj i nie zdrapuj ewentualnych drobnych strupków; przy zabiegach na twarzy unikaj makijażu przez pierwsze 24 godziny.',
          'Przez 48–72 godziny unikaj gorącego prysznica, sauny, basenu i intensywnego wysiłku powodującego silne zaczerwienienie skóry.',
        ],
      },
      {
        heading: '2. Ochrona przed przebarwieniami i plan serii',
        body: 'Promieniowanie UV na świeżo naświetlane naczynia zwiększa ryzyko pozapalnych przebarwień.',
        bullets: [
          'Przez minimum 4 tygodnie chroń obszar zabiegowy kremem SPF 50+ i unikaj opalania oraz solarium.',
          'Po terapii CLaCS na nogach warto wykonać spokojny 20-minutowy spacer i stosować zalecenia dotyczące kompresji, jeśli lekarz ją włączył.',
          'Ostateczną ocenę efektu i ewentualną kolejną sesję planujemy po 4–6 tygodniach.',
        ],
      },
    ],
    steps: [
      {
        code: '01',
        label: 'Doba 1–2',
        title: 'Łagodzenie rumienia i delikatne mycie',
        summary:
          'Skóra może być lekko zaróżowiona i cieplejsza. Stosuj wyłącznie łagodny krem regenerujący i chłodny lub letni prysznic.',
        keyTakeaway: 'Bez sauny, gorącej wody, peelingów i makijażu (na twarzy przez 24 h).',
        timing: '0–48 godzin',
      },
      {
        code: '02',
        label: 'Dni 3–14',
        title: 'Ochrona UV i brak przegrzewania',
        summary:
          'Zaczerwienienie ustępuje, a zamknięte pajączki mogą czasowo lekko ściemnieć zanim się wchłoną.',
        keyTakeaway: 'Codziennie SPF 50+ na odsłoniętą skórę; bez depilacji woskiem.',
        timing: 'Pierwsze 2 tygodnie',
      },
      {
        code: '03',
        label: 'Tygodnie 3–6',
        title: 'Stopniowe znikanie pajączków',
        summary:
          'Organizm naturalnie rozkłada i wchłania zamknięte naczynka. Koloryt skóry staje się bardziej jednolity.',
        keyTakeaway: 'Nie oceniaj ostatecznego efektu po 3 dniach — daj skórze 4–6 tygodni.',
        timing: 'Faza wchłaniania',
      },
      {
        code: '04',
        label: 'Po 4–6 tyg.',
        title: 'Kontrola i ewentualny kolejny zabieg',
        summary:
          'Wizyta kontrolna pozwala potwierdzić zamknięcie naczynek i w razie potrzeby domknąć pozostałe drobne gałązki.',
        keyTakeaway: 'Fotoprotekcja utrwala efekty na dłużej.',
        timing: 'Ocena efektu',
      },
    ],
    checklistTitle: 'Checklista po CLaCS i laserze naczyniowym',
    checklist: [
      { id: 'zal-f03-1', label: 'Krem z filtrem SPF 50+ i brak opalania przez min. 4 tygodnie', detail: 'Najważniejsza ochrona przed przebarwieniami pozapalnymi.' },
      { id: 'zal-f03-2', label: 'Łagodny krem barierowy bez kwasów i retinolu', detail: 'Wspiera szybkie wyciszenie rumienia.' },
      { id: 'zal-f03-3', label: 'Bez sauny, gorących kąpieli i intensywnego sportu przez 7–14 dni', detail: 'Zapobiega ponownemu rozszerzaniu się naczyń.' },
      { id: 'zal-f03-4', label: 'Brak drapania drobnych strupków i brak wosku/peelingów', detail: 'Chroni przed podrażnieniem i bliznami.' },
    ],
    redFlags: [
      'Pojawienie się pęcherzy, sączenia lub silnego, narastającego bólu w obszarze zabiegowym',
      'Rozległy, bolesny obrzęk nogi lub objawy reakcji alergicznej',
    ],
    faqs: [
      {
        q: 'Kiedy mogę nałożyć makijaż po zamykaniu naczynek na twarzy?',
        a: 'Zazwyczaj po 24 godzinach, jeśli naskórek jest nienaruszony — wybieraj lekkie kosmetyki mineralne i zmywaj je delikatnie bez pocierania.',
      },
      {
        q: 'Czy po CLaCS na nogach trzeba zawsze nosić pończochę uciskową?',
        a: 'Często nie jest konieczna lub zalecana jest krócej niż po EVLT — decyzję lekarz podejmuje indywidualnie w zależności od wielkości naczyń odżywczych.',
      },
    ],
    relatedHref: '/uslugi/zylaki-naczynka',
    relatedLabel: 'Zobacz strefę Flebologii',
  },
  {
    code: 'ZAL-F04',
    slug: 'zalecenia-po-mikroflebektomii-piankowej',
    zone: 'flebologia',
    specialtySlug: 'flebologia',
    diagramType: 'evlt-vein',
    badge: 'Flebologia · ZAL-F04 · Mikroflebektomia',
    shortTitle: 'Mikroflebektomia piankowa',
    title: 'Zalecenia po mikroflebektomii piankowej (usunięciu żylaków przez mikronakłucia)',
    subtitle:
      'Pielęgnacja mikronakłuć 1–2 mm (plastry Steri-Strip), noszenie pończochy uciskowej, spacery i wchłanianie zasinień bez szwów skórnych.',
    readTime: '4 min czytania · 4 etapy',
    diagramCaption:
      'Gojenie po mikroflebektomii piankowej: ochrona mikronakłuć bez szwów, kompresja i szybki powrót do codziennej aktywności.',
    keyAlert:
      'Mikronakłucia 1–2 mm nie wymagają szwów, ale zabezpieczone są plastrami Steri-Strip i pończochą uciskową — utrzymuj opatrunki suche przez 48 godzin i spaceruj codziennie od dnia zabiegu.',
    highlights: [
      'Mikronakłucia 1–2 mm bez klasycznych szwów skórnych',
      'Pończocha uciskowa i codzienne spacery od 1. dnia',
      'Zasinienia wchłaniają się naturalnie w 2–4 tygodnie',
    ],
    sections: [
      {
        heading: '1. Opatrunki, Steri-Strip i pierwszy prysznic',
        body: 'Przez pierwsze 24–48 godzin z mikronakłuć może pojawić się niewielkie podbarwienie opatrunku płynem znieczulającym — to całkowicie fizjologiczne.',
        bullets: [
          'Utrzymuj pierwszy opatrunek oraz pończochę uciskową suche przez pierwsze 24–48 godzin (zgodnie z kartą wypisową).',
          'Nie odklejaj na siłę wąskich pasków Steri-Strip — pozwól im odkleić się samoistnie po ok. 5–7 dniach lub podczas wizyty kontrolnej.',
          'Po 48 godzinach możliwy jest krótki, letni prysznic (bez długiego moczenia, wanny i pocierania gąbką).',
        ],
      },
      {
        heading: '2. Ruch, kompresja i gojenie skóry',
        body: 'Spokojne chodzenie wspomaga drenaż chłonny i zapobiega zastojowi krwi w żyłach głębokich.',
        bullets: [
          'Spaceruj 20–30 minut po zabiegu oraz codziennie przez kolejne 2 tygodnie; unikaj długotrwałego stania w bezruchu.',
          'Noś pończochę uciskową w dzień przez zalecony okres (zwykle 10–14 dni).',
          'Unikaj sauny, basenu, intensywnego sportu siłowego przez 2–3 tygodnie, a miejsca po nakłuciach chroń SPF 50+ przez minimum 3 miesiące.',
        ],
      },
    ],
    steps: [
      {
        code: '01',
        label: 'Doba 1–2',
        title: 'Suchy opatrunek, pończocha i lekki spacer',
        summary:
          'Możliwe różowe podbarwienie opatrunku płynem tumescencyjnym. Nie zdejmuj plastrów Steri-Strip i noś pończochę.',
        keyTakeaway: 'Odpoczywaj z nogą lekko uniesioną między spacerami.',
        timing: '0–48 godzin',
      },
      {
        code: '02',
        label: 'Dni 3–7',
        title: 'Krótki prysznic i codzienna kompresja',
        summary:
          'Paski Steri-Strip stopniowo się odklejają. Siniaki zmieniają kolor w miarę wchłaniania — to prawidłowy proces.',
        keyTakeaway: 'Nie zdrapuj drobnych strupków w miejscach nakłuć.',
        timing: '1. tydzień po zabiegu',
      },
      {
        code: '03',
        label: 'Tydzień 2',
        title: 'Kontrola gojenia i ocena USG',
        summary:
          'Lekarz ocenia zamknięcie dopływów, gojenie skóry oraz potwierdza zakończenie kompresjoterapii.',
        keyTakeaway: 'Nadal unikaj sauny, basenu i gorących kąpieli do pełnego wygojenia nakłuć.',
        timing: 'Wizyta kontrolna',
      },
      {
        code: '04',
        label: 'Tygodnie 3–8',
        title: 'Wchłonięcie siniaków i ochrona UV',
        summary:
          'Drobne ślady po mikronakłuciach bledną i stają się niemal niewidoczne. Wracasz do pełnej aktywności sportowej.',
        keyTakeaway: 'Stosuj SPF 50+ na nogi w słoneczne dni.',
        timing: 'Efekt końcowy',
      },
    ],
    checklistTitle: 'Checklista pacjenta po mikroflebektomii',
    checklist: [
      { id: 'zal-f04-1', label: 'Suchy opatrunek i stała kompresja w pierwszych 24–48 h', detail: 'Zabezpiecza mikronakłucia i ogranicza siniaki.' },
      { id: 'zal-f04-2', label: 'Nieodrywanie pasków Steri-Strip przed czasem', detail: 'Pozostaw je na 5–7 dni lub do kontroli.' },
      { id: 'zal-f04-3', label: 'Codzienne spacery i pończocha uciskowa w dzień (10–14 dni)', detail: 'Klucz do sprawnej rekonwalescencji.' },
      { id: 'zal-f04-4', label: 'Ochrona SPF 50+ na miejsca nakłuć oraz wizyta kontrolna', detail: 'Zapewnia najwyższy efekt estetyczny skóry.' },
    ],
    redFlags: [
      'Silne, nieustępujące krwawienie przesiąkające przez opatrunek i pończochę mimo uniesienia nogi i ucisku',
      'Nagły, bolesny obrzęk całej łydki/uda, duszność lub ból w klatce piersiowej',
      'Gorączka powyżej 38°C lub ropna wydzielina z mikronakłuć',
    ],
    faqs: [
      {
        q: 'Opatrunek po pierwszej nocy jest lekko zaróżowiony — czy muszę jechać na SOR?',
        a: 'Niewielkie, bladoróżowe podbarwienie opatrunku to zwykle płyn znieczulenia tumescencyjnego i jest normalne w 1. dobie. Pilnej oceny wymaga dopiero aktywne, obfite krwawienie żywoczerwoną krwią.',
      },
      {
        q: 'Czy po mikroflebektomii zostają widoczne blizny?',
        a: 'Nakłucia mają 1–2 mm i goją się bez szwów — przy prawidłowej ochronie SPF 50+ po kilku miesiącach są z reguły praktycznie niewidoczne.',
      },
    ],
    relatedHref: '/uslugi/zylaki-naczynka',
    relatedLabel: 'Zobacz strefę Flebologii',
  },

  // =========================================================================
  // 3. CHIRURGIA OGÓLNA (6 zabiegów)
  // =========================================================================
  {
    code: 'ZAL-C05',
    slug: 'zalecenia-po-operacji-przepukliny-kresy-bialej',
    zone: 'chirurgia',
    specialtySlug: 'chirurgia-ogolna',
    diagramType: 'chirurgia-wound',
    badge: 'Chirurgia Ogólna · ZAL-C05 · Przepuklina kresy białej',
    shortTitle: 'Operacja przepukliny kresy białej',
    title: 'Zalecenia po operacji przepukliny kresy białej — pas przeciwprzepuklinowy i gojenie',
    subtitle:
      'Konkretny harmonogram noszenia pasa przeciwprzepuklinowego w formie gorsetu na rzepy, pielęgnacja rany oraz bezpieczny powrót do aktywności po operacji przepukliny kresy białej.',
    readTime: '4 min czytania · 4 etapy',
    diagramCaption:
      'Harmonogram noszenia pasa przeciwprzepuklinowego i ochrony powłok brzusznych: od zakupu gorsetu na rzepy, przez pierwsze 3 tygodnie, aż po pełny cykl 6–8 tygodni.',
    keyAlert:
      'NAJWAŻNIEJSZA INFORMACJA: Po operacji przepukliny kresy białej należy nosić pas przeciwprzepuklinowy w formie gorsetu (najlepiej zapinany na rzepy), dostępny w sklepie ortopedycznym. Minimalny okres noszenia pasa to 6 tygodni (zalecane 6–8 tygodni). Po ukończeniu 3 tygodni należy zdejmować pas na okres snu.',
    highlights: [
      'Pas przeciwprzepuklinowy (gorset na rzepy) ze sklepu ortopedycznego',
      'Po 3 tygodniach zdejmuj pas na okres snu (w dzień noś dalej)',
      'Łączny czas noszenia: minimum 6–8 tygodni (bezwzględnie min. 6 tyg.)',
    ],
    sections: [
      {
        heading: '1. Pas przeciwprzepuklinowy — jaki wybrać i gdzie kupić?',
        body: 'Prawidłowo dobrany pas stabilizuje powłoki brzuszne, odciąża linię szwów i znacząco zmniejsza ryzyko nawrotu przepukliny.',
        bullets: [
          'Rodzaj pasa: wybierz pas przeciwprzepuklinowy w formie gorsetu brzusznego, najlepiej zapinany na szerokie rzepy — umożliwia płynną regulację dopasowania oraz wygodne zakładanie bez napinania mięśni brzucha.',
          'Gdzie kupić (kluczowa informacja): pas można dostać w sklepie ortopedycznym (sklepie zaopatrzenia medycznego). Personel sklepu pomoże dobrać dokładny rozmiar oraz wysokość gorsetu na podstawie obwodu brzucha.',
          'Jak zakładać: najwygodniej zakładać i zapinać pas w pozycji leżącej na plecach, przy rozluźnionych mięśniach brzucha, na czystą bawełnianą koszulkę lub bezpośrednio nad suchym opatrunkiem — bez uciskania żeber ani utrudniania oddychania.',
        ],
      },
      {
        heading: '2. Harmonogram noszenia pasa przeciwprzepuklinowego',
        body: 'Przestrzeganie poniższego harmonogramu jest podstawą trwałego wygojenia operowanej powięzi kresy białej.',
        bullets: [
          'Tygodnie 1–3 po operacji: pas należy nosić stale w celu pełnej stabilizacji operowanego miejsca (zdejmowany jedynie krótko do higieny i zmiany opatrunku w spokojnej pozycji, bez napinania brzucha).',
          'Po 3 tygodniach (od 4. tygodnia): należy zdejmować pas na okres snu. W ciągu dnia (podczas chodzenia, wstawania i codziennych czynności) pas nosimy nadal.',
          'Łączny czas noszenia — minimum 6–8 tygodni: pas należy nosić minimum przez 6–8 tygodni po operacji — bezwzględnie minimalny okres noszenia pasa to 6 tygodni. Zakończenie noszenia pasa potwierdź podczas kontroli u chirurga.',
        ],
      },
      {
        heading: '3. Pielęgnacja rany, wstawanie i zakaz dźwigania',
        body: 'Gwałtowny wzrost ciśnienia wewnątrzbrzusznego nadmiernie obciąża gojącą się powięź, a czysta rana chroni przed zakażeniem.',
        bullets: [
          'Opatrunek i kąpiel: przez pierwsze 24–48 godzin utrzymuj opatrunek suchy, następnie delikatnie odkażaj i zakładaj świeży, oddychający opatrunek. Do pełnego wygojenia unikaj wanny, basenu i sauny; zdjęcie szwów zwykle po 7–14 dniach.',
          'Wstawanie z łóżka: przez pierwsze tygodnie wstawaj bokiem (przetocz się na bok i podeprzyj rękami), unikając podnoszenia tułowia mięśniami brzucha.',
          'Zakaz dźwigania i ochrona przy kaszlu: nie dźwigaj ciężarów i nie ćwicz brzucha przez okres noszenia pasa (min. 6–8 tygodni). Przy kaszlu lub kichaniu przytrzymuj operowaną okolicę dłonią lub małą poduszką; pij min. 2 l wody dziennie i unikaj zaparć.',
        ],
      },
    ],
    steps: [
      {
        code: '01',
        label: 'Zakup pasa',
        title: 'Pas przeciwprzepuklinowy (gorset na rzepy) ze sklepu ortopedycznego',
        summary:
          'Kup pas przeciwprzepuklinowy w formie gorsetu — najlepiej zapinany na szerokie rzepy. Pas można dostać w sklepie ortopedycznym (sklepie zaopatrzenia medycznego), gdzie personel dobierze rozmiar i wysokość.',
        keyTakeaway: 'Kluczowa informacja: gorset na rzepy kupiony w sklepie ortopedycznym i dobrany do obwodu brzucha.',
        timing: 'Przed zabiegiem lub dzień 1',
      },
      {
        code: '02',
        label: 'Tygodnie 1–3',
        title: 'Stała stabilizacja powłok, wstawanie bokiem i ochrona rany',
        summary:
          'Przez pierwsze 3 tygodnie noś pas stale (z krótkim zdejmowaniem wyłącznie na higienę i zmianę opatrunku w spokojnej pozycji). Zakładaj pas na leżąco przy rozluźnionym brzuchu.',
        keyTakeaway: 'Wstawaj z łóżka bokiem z podparciem rękami, bez napinania brzucha i bez dźwigania.',
        timing: 'Tygodnie 1–3 po operacji',
      },
      {
        code: '03',
        label: 'Po 3. tygodniu',
        title: 'Zdejmowanie pasa na okres snu, noszenie nadal w ciągu dnia',
        summary:
          'Po ukończeniu 3 tygodni od operacji należy zdejmować pas przeciwprzepuklinowy na noc na okres snu. W ciągu dnia nadal noś pas podczas wstawania, chodzenia i codziennych zajęć.',
        keyTakeaway: 'Od 4. tygodnia: bez pasa w nocy na czas snu, z pasem w ciągu dnia.',
        timing: 'Od ukończenia 3. tygodnia',
      },
      {
        code: '04',
        label: 'Min. 6–8 tyg.',
        title: 'Utrwalenie zrostu powięzi i stopniowy powrót do wysiłku',
        summary:
          'Pas należy nosić minimum przez 6–8 tygodni po operacji — bezwzględnie minimalny okres noszenia pasa to 6 tygodni. Powrót do sportu siłowego i cięższego wysiłku po kontroli u chirurga.',
        keyTakeaway: 'Bezwzględne minimum noszenia pasa to 6 tygodni (docelowo 6–8 tygodni).',
        timing: 'Tygodnie 6–8 · kontrola',
      },
    ],
    checklistTitle: 'Checklista pacjenta po operacji przepukliny kresy białej',
    checklist: [
      { id: 'pkb-1', label: 'Kupiony pas przeciwprzepuklinowy (gorset na rzepy)', detail: 'Dostępny w sklepie ortopedycznym / sklepie zaopatrzenia medycznego z doborem obwodu i wysokości.' },
      { id: 'pkb-2', label: 'Tygodnie 1–3: stała stabilizacja i zakładanie na leżąco', detail: 'Zdejmowany tylko krótko do higieny/opatrunku; wstawanie z łóżka bokiem, bez dźwigania.' },
      { id: 'pkb-3', label: 'Po 3 tygodniach: zdejmowanie pasa na okres snu', detail: 'W nocy bez pasa, w ciągu dnia pas noszony nadal.' },
      { id: 'pkb-4', label: 'Dotrzymany minimalny okres 6 tygodni (zalecane 6–8 tygodni)', detail: 'Pełne zakończenie noszenia pasa warto potwierdzić na wizycie kontrolnej.' },
      { id: 'pkb-5', label: 'Kontrola gojenia, zdjęcie szwów i znajomość objawów alarmowych', detail: 'Pilny kontakt z BM Clinic (+48 510 432 361) przy gorączce >38°C, ropnym wycieku lub uwypukleniu blizny.' },
    ],
    redFlags: [
      'Gorączka powyżej 38°C, dreszcze lub ogólne pogorszenie samopoczucia',
      'Narastający silny ból, twardy i bolesny obrzęk albo nowe uwypuklenie w okolicy blizny pooperacyjnej',
      'Rozejście brzegów rany, obfite krwawienie, ropna wydzielina lub szybko szerzące się zaczerwienienie',
    ],
    faqs: [
      {
        q: 'Gdzie kupić pas przeciwprzepuklinowy i jaki dokładnie model wybrać?',
        a: 'Pas przeciwprzepuklinowy można dostać w sklepie ortopedycznym (sklepie zaopatrzenia medycznego). Najlepiej wybrać model w formie gorsetu zapinanego na szerokie rzepy, dopasowany do obwodu i wysokości brzucha.',
      },
      {
        q: 'Kiedy mogę zacząć zdejmować pas na noc?',
        a: 'Po ukończeniu 3 tygodni od operacji należy zdejmować pas przeciwprzepuklinowy na okres snu, nadal nosząc go w ciągu dnia.',
      },
      {
        q: 'Jak długo trzeba nosić pas po operacji przepukliny kresy białej?',
        a: 'Pas należy nosić minimum przez 6–8 tygodni po operacji — minimalny okres noszenia tego pasa to 6 tygodni.',
      },
    ],
    relatedHref: '/uslugi/chirurgia-ogolna',
    relatedLabel: 'Zobacz strefę Chirurgii Ogólnej',
  },
  {
    code: 'ZAL-C02',
    slug: 'zalecenia-po-laserowym-leczeniu-wrastajacego-paznokcia',
    zone: 'chirurgia',
    specialtySlug: 'chirurgia-ogolna',
    diagramType: 'chirurgia-wound',
    badge: 'Chirurgia Ogólna · ZAL-C02 · Wrastający paznokieć',
    shortTitle: 'Laserowe opracowanie wrastającego paznokcia',
    title: 'Zalecenia po laserowym opracowaniu wrastającego paznokcia (ablacja macierzy)',
    subtitle:
      'Pierwsze 48 godzin z uniesieniem stopy, zmiana opatrunku, dobór szerokiego obuwia i prawidłowe obcinanie paznokcia po laserowej ablacji macierzy.',
    readTime: '3 min czytania · 4 etapy',
    diagramCaption:
      'Gojenie palca po laserowej ablacji macierzy wrastającego paznokcia: od spoczynku w 1. dobie do pełnego naskórkowania wału paznokciowego.',
    keyAlert:
      'Przez pierwsze 24–48 godzin oszczędzaj stopę i trzymaj ją lekko uniesioną, noś szerokie/otwarte obuwie bez ucisku na palec oraz zmieniaj jałowy opatrunek po delikatnym odkażeniu.',
    highlights: [
      'Laserowa ablacja macierzy = znacznie mniejszy ból po zabiegu',
      'Szerokie, nieuciskające obuwie przez pierwsze 7–14 dni',
      'Prawidłowe obcinanie paznokcia na prosto chroni przed nawrotem',
    ],
    sections: [
      {
        heading: '1. Pierwsze 48 godzin — uniesienie stopy i opatrunek',
        body: 'Znieczulenie przewodowe palca utrzymuje się zwykle 2–4 godziny po zabiegu. Uniesienie stopy w pierwszej dobie znacząco ogranicza pulsowanie i obrzęk.',
        bullets: [
          'W dniu zabiegu ogranicz chodzenie do minimum i podczas odpoczynku układaj stopę wyżej (na poduszce).',
          'Pierwszy opatrunek utrzymaj suchy przez 24 godziny; jeśli przesiąknie lub lekko przywrze, odmocz go łagodnie roztworem soli fizjologicznej lub środkiem odkażającym — nigdy nie odrywaj na sucho.',
          'W razie potrzeby po ustąpieniu znieczulenia przyjmij zalecony lek przeciwbólowy z karty wypisowej.',
        ],
      },
      {
        heading: '2. Pielęgnacja wału paznokciowego i obuwie',
        body: 'Wał paznokciowy po laserowej ablacji fragmentu macierzy goi się zwykle przez ok. 2–3 tygodnie, początkowo z niewielkim, przejrzystym sączeniem.',
        bullets: [
          'Raz lub dwa razy dziennie przemywaj palec zaleconym preparatem antyseptycznym, dokładnie osusz jałowym gazikiem i zakładaj lekki, oddychający opatrunek.',
          'Przez 7–14 dni noś szerokie, miękkie lub otwarte obuwie oraz czyste bawełniane skarpety — unikaj obcisłych czubków, obcasów i długiego stania.',
          'Do zagojenia wału paznokciowego unikaj basenu, sauny, biegania, piłki nożnej oraz malowania paznokcia lakierem.',
        ],
      },
    ],
    steps: [
      {
        code: '01',
        label: 'Doba 1',
        title: 'Uniesienie stopy i suchy opatrunek',
        summary:
          'Wracasz do domu w szerokim obuwiu. Odpoczywaj ze stopą lekko uniesioną, aby ograniczyć obrzęk i krwawienie.',
        keyTakeaway: 'Nie prowadź auta zaraz po znieczuleniu przewodowym prawej stopy.',
        timing: '0–24 godziny',
      },
      {
        code: '02',
        label: 'Dni 2–7',
        title: 'Delikatne odkażanie i zmiana opatrunku',
        summary:
          'Przemywaj palec zaleconym środkiem odkażającym, odmaczaj gazik przed zdjęciem i zakładaj świeży, luźny opatrunek.',
        keyTakeaway: 'Niewielki przejrzysty wysięk w 1. tygodniu jest fizjologiczny.',
        timing: 'Pierwszy tydzień',
      },
      {
        code: '03',
        label: 'Tygodnie 2–3',
        title: 'Kontrola gojenia i wysychanie wału',
        summary:
          'Wał paznokciowy naskórkuje i przestaje sączyć. Na wizycie kontrolnej lekarz ocenia czystość gojenia.',
        keyTakeaway: 'Nadal bez ciasnych butów, basenu i urazowego sportu.',
        timing: 'Kontrola chirurgiczna',
      },
      {
        code: '04',
        label: 'Po zagojeniu',
        title: 'Powrót do pełnego sportu i profilaktyka',
        summary:
          'Wracasz do biegania, basenu i standardowego obuwia. Obcinaj paznokieć na prosto bez wycinania boków w głąb.',
        keyTakeaway: 'Proste obcinanie i dobrze dobrane obuwie utrzymują trwały efekt.',
        timing: 'Pełne wygojenie',
      },
    ],
    checklistTitle: 'Checklista po zabiegu wrastającego paznokcia',
    checklist: [
      { id: 'zal-c02-1', label: 'Stopa lekko uniesiona w pierwszych 24 godzinach', detail: 'Wyraźnie zmniejsza obrzęk i dyskomfort.' },
      { id: 'zal-c02-2', label: 'Codzienne delikatne odkażanie i świeży gazik jałowy', detail: 'Odmocz opatrunek solą fizjologiczną przed zdjęciem, jeśli przywarł.' },
      { id: 'zal-c02-3', label: 'Szerokie, nieuciskające obuwie przez 7–14 dni', detail: 'Zero ucisku na operowany brzeg palca.' },
      { id: 'zal-c02-4', label: 'Bez basenu, sauny, lakieru do paznokci i biegania do wygojenia', detail: 'Chroni palec przed infekcją i mikrourazami.' },
    ],
    redFlags: [
      'Narastający silny, pulsujący ból palca, znaczny obrzęk i rozszerzające się zaczerwienienie na stopę',
      'Gęsta ropna wydzielina, nieprzyjemny zapach lub gorączka powyżej 38°C',
      'Obfite krwawienie przesiąkające przez opatrunek mimo uniesienia nogi',
    ],
    faqs: [
      {
        q: 'Czy po laserowej ablacji macierzy odrośnie mi wrastający bok paznokcia?',
        a: 'Laser precyzyjnie opracowuje wyłącznie wąski fragment macierzy odpowiedzialny za wrastający brzeg — dzięki temu pozostała płytka rośnie naturalnie, a ryzyko nawrotu jest bardzo niskie.',
      },
      {
        q: 'Kiedy mogę wziąć normalny prysznic?',
        a: 'Zazwyczaj po 24–48 godzinach krótki letni prysznic jest dozwolony — po umyciu natychmiast osusz palec jałowym gazikiem, odkaź i załóż czysty opatrunek.',
      },
    ],
    relatedHref: '/uslugi/chirurgia-ogolna',
    relatedLabel: 'Zobacz strefę Chirurgii Ogólnej',
  },
  {
    code: 'ZAL-C01',
    slug: 'zalecenia-po-usunieciu-znamion-i-zmian-skornych',
    zone: 'chirurgia',
    specialtySlug: 'chirurgia-ogolna',
    diagramType: 'chirurgia-wound',
    badge: 'Chirurgia Ogólna · ZAL-C01 · Znamiona i zmiany skórne',
    shortTitle: 'Usunięcie znamion i zmian skórnych',
    title: 'Zalecenia po chirurgicznym i laserowym usunięciu znamion oraz zmian skórnych',
    subtitle:
      'Pielęgnacja rany ze szwami lub po laserze, termin zdjęcia szwów (7–14 dni), odbiór wyniku histopatologii oraz estetyczna pielęgnacja blizny (SPF 50+).',
    readTime: '4 min czytania · 4 etapy',
    diagramCaption:
      'Etapy gojenia po usunięciu znamienia: ochrona szwów, odbiór histopatologii oraz prewencja blizny i przebarwień.',
    keyAlert:
      'Utrzymuj opatrunek suchy przez pierwsze 24–48 godzin, zgłoś się na zdjęcie szwów w wyznaczonym terminie (7–14 dni) oraz odbierz wynik badania histopatologicznego, a po wygojeniu chroń bliznę filtrem SPF 50+ przez 3–6 miesięcy.',
    highlights: [
      'Suchy opatrunek przez pierwsze 24–48 godzin',
      'Zdjęcie szwów po 7–14 dniach i omówienie histopatologii',
      'Ochrona blizny SPF 50+ i żel silikonowy po zagojeniu',
    ],
    sections: [
      {
        heading: '1. Pielęgnacja rany ze szwami (wycięcie chirurgiczne)',
        body: 'Czysta i nieobciążona rozciąganiem rana goi się szybciej i pozostawia delikatniejszą bliznę.',
        bullets: [
          'Przez pierwsze 24–48 godzin nie mocz opatrunku. Następnie raz dziennie przemywaj linię szwów zaleconym środkiem odkażającym, osuszaj jałowym gazikiem i zakładaj czysty, oddychający plaster.',
          'Do zdjęcia szwów unikaj kąpieli w wannie, basenu, sauny oraz ćwiczeń silnie naciągających skórę w operowanej okolicy (szczególnie na plecach, barkach i stawach).',
          'Zdjęcie szwów odbywa się zwykle po 5–7 dniach na twarzy i po 10–14 dniach na tułowiu i kończynach.',
        ],
      },
      {
        heading: '2. Po laserowym usunięciu łagodnej zmiany (np. włókniak, brodawka)',
        body: 'Po ablacji laserowej na skórze tworzy się drobny, suchy strupek pełniący rolę naturalnego opatrunku.',
        bullets: [
          'Nie zdrapuj i nie odmaczaj strupka na siłę — odpadnie samoistnie zwykle po 7–14 dniach.',
          'Utrzymuj miejsce czyste, odkażaj delikatnie według zaleceń i chroń przed tarciem ubrania.',
        ],
      },
      {
        heading: '3. Wynik histopatologii i pielęgnacja blizny',
        body: 'Każde chirurgicznie wycięte znamię oceniane jest mikroskopowo (histopatologia), a świeża blizna dojrzewa przez kilka miesięcy.',
        bullets: [
          'Pamiętaj o odbiorze i omówieniu wyniku badania histopatologicznego (zwykle po 2–3 tygodniach).',
          'Po pełnym zagojeniu rany i odpadnięciu strupków stosuj krem z filtrem SPF 50+ przez minimum 3–6 miesięcy oraz — według wskazań — żel lub plastry silikonowe na bliznę.',
        ],
      },
    ],
    steps: [
      {
        code: '01',
        label: 'Doba 1–2',
        title: 'Suchy opatrunek i ochrona przed rozciąganiem',
        summary:
          'Nie mocz opatrunku przez pierwsze 24–48 godzin i unikaj gwałtownych ruchów napinających operowaną skórę.',
        keyTakeaway: 'Drobne zaczerwienienie brzegu w pierwszych 2 dniach jest typowe.',
        timing: '0–48 godzin',
      },
      {
        code: '02',
        label: 'Dni 3–14',
        title: 'Codzienna zmiana plastra i zdjęcie szwów',
        summary:
          'Delikatnie odkażaj ranę, zakładaj świeży opatrunek i zgłoś się na wyznaczone zdjęcie szwów.',
        keyTakeaway: 'Bez basenu, sauny, wanny i zdrapywania strupków.',
        timing: 'Tydzień 1–2',
      },
      {
        code: '03',
        label: 'Tygodnie 2–3',
        title: 'Odbiór i omówienie wyniku histopatologii',
        summary:
          'Wynik mikroskopowy potwierdza charakter usuniętej zmiany i kompletność wycięcia.',
        keyTakeaway: 'Zawsze upewnij się, że omówiłeś wynik badania z lekarzem.',
        timing: 'Wynik badania wycinka',
      },
      {
        code: '04',
        label: 'Miesiące 1–6',
        title: 'Pielęgnacja blizny i fotoprotekcja SPF 50+',
        summary:
          'Po wygojeniu naskórka stosuj filtr SPF 50+ i ewentualny preparat silikonowy, aby blizna była jasna i płaska.',
        keyTakeaway: 'Unikanie słońca przez 3–6 mies. zapobiega przebarwieniu blizny.',
        timing: 'Dojrzewanie blizny',
      },
    ],
    checklistTitle: 'Checklista po usunięciu znamienia / zmiany skórnej',
    checklist: [
      { id: 'zal-c01-1', label: 'Suchy opatrunek przez pierwsze 24–48 godzin', detail: 'Chroni świeżo zszytą ranę lub miejsce po laserze.' },
      { id: 'zal-c01-2', label: 'Codzienne delikatne odkażanie i świeży opatrunek', detail: 'Bez pocierania i bez zdrapywania strupków.' },
      { id: 'zal-c01-3', label: 'Zapisany termin zdjęcia szwów (7–14 dni)', detail: 'Nie zdejmuj szwów samodzielnie w domu.' },
      { id: 'zal-c01-4', label: 'Odbiór wyniku histopatologii i ochrona blizny SPF 50+', detail: 'Po pełnym zagojeniu włącz fotoprotekcję na 3–6 miesięcy.' },
    ],
    redFlags: [
      'Rozejście się brzegów rany lub obfite krwawienie przesiąkające przez opatrunek',
      'Narastający pulsujący ból, obrzęk, ropna wydzielina lub gorączka powyżej 38°C',
    ],
    faqs: [
      {
        q: 'Kiedy mogę zacząć stosować maść lub plastry silikonowe na bliznę?',
        a: 'Dopiero po zdjęciu szwów i pełnym zagojeniu naskórka (gdy nie ma już żadnych strupków ani sączenia) — zwykle ok. 2–3 tygodnie po zabiegu.',
      },
      {
        q: 'Czy po usunięciu znamienia na plecach mogę chodzić na siłownię?',
        a: 'Ćwiczenia napinające skórę pleców i klatki piersiowej warto odłożyć na ok. 2–3 tygodnie, aby uniknąć poszerzenia blizny.',
      },
    ],
    relatedHref: '/uslugi/chirurgia-ogolna',
    relatedLabel: 'Zobacz strefę Chirurgii Ogólnej',
  },
  {
    code: 'ZAL-C04',
    slug: 'zalecenia-po-usunieciu-kaszaka-i-tluszczaka',
    zone: 'chirurgia',
    specialtySlug: 'chirurgia-ogolna',
    diagramType: 'chirurgia-wound',
    badge: 'Chirurgia Ogólna · ZAL-C04 · Kaszak i tłuszczak',
    shortTitle: 'Usunięcie kaszaka i tłuszczaka',
    title: 'Zalecenia po chirurgicznym usunięciu kaszaka lub tłuszczaka',
    subtitle:
      'Ochrona loży po wyłuszczeniu guzka podskórnego z torebką, zapobieganie krwiakowi, zmiana opatrunków, zdjęcie szwów i bezpieczny powrót do treningu.',
    readTime: '3 min czytania · 4 etapy',
    diagramCaption:
      'Gojenie loży po usunięciu kaszaka lub tłuszczaka: kontrola opatrunku uciskowego, szwów oraz powrót do pełnej aktywności.',
    keyAlert:
      'Po usunięciu większego kaszaka lub tłuszczaka utrzymuj delikatny opatrunek uciskowy przez pierwsze 24–48 godzin (zapobiega zbieraniu się płynu/krwiaka w loży) i unikaj napinania mięśni tej okolicy przez 2 tygodnie.',
    highlights: [
      'Delikatny opatrunek ochronny/uciskowy w pierwszych 24–48 h',
      'Zdjęcie szwów zwykle po 7–14 dniach w BM Clinic',
      'Ograniczenie dźwigania i ćwiczeń napinających ranę przez 2–3 tyg.',
    ],
    sections: [
      {
        heading: '1. Ochrona loży i opatrunki w pierwszym tygodniu',
        body: 'Wyłuszczenie kaszaka wraz z torebką lub usunięcie tłuszczaka pozostawia niewielką podskórną przestrzeń, która zamyka się w ciągu pierwszych dni.',
        bullets: [
          'Przez pierwsze 24–48 godzin utrzymaj opatrunek suchy i nienaruszony (jeśli założono opatrunek lekko uciskowy — nie zdejmuj go wcześniej niż zalecił lekarz).',
          'Po 48 godzinach zmieniaj jałowy opatrunek raz dziennie po delikatnym odkażeniu linii szwów.',
          'Jeśli zmiana była na owłosionej skórze głowy, umyj włosy delikatnym szamponem dopiero po 48 godzinach (chyba że lekarz zalecił inaczej) i dokładnie osusz okolicę chłodnym nawiewem.',
        ],
      },
      {
        heading: '2. Aktywność, szwy i badanie wycinka',
        body: 'Zbyt szybki wysiłek siłowy w operowanej partii ciała może wywołać krwiak lub rozejście brzegów rany.',
        bullets: [
          'Unikaj basenu, sauny, wanny oraz intensywnych ćwiczeń angażujących operowaną okolicę do czasu zdjęcia szwów (zwykle 7–14 dni) i potwierdzenia zagojenia.',
          'Niewielkie zasinienie skóry wokół rany jest normalne i wchłania się w 1–2 tygodnie.',
          'Zgłoś się na zdjęcie szwów i odbiór ewentualnego wyniku histopatologicznego; po wygojeniu chroń bliznę SPF 50+.',
        ],
      },
    ],
    steps: [
      {
        code: '01',
        label: 'Doba 1–2',
        title: 'Opatrunek uciskowy i oszczędzanie okolicy',
        summary:
          'Utrzymaj suchy opatrunek, unikaj wysiłku i przyjmij zalecony lek przeciwbólowy, jeśli pojawi się lekka tkliwość.',
        keyTakeaway: 'Delikatny ucisk w 1. dobie zmniejsza ryzyko krwiaka w loży.',
        timing: '0–48 godzin',
      },
      {
        code: '02',
        label: 'Dni 3–10',
        title: 'Codzienne odkażanie i świeży opatrunek',
        summary:
          'Krótki letni prysznic bez moczenia rany, delikatne odkażanie i przewiewny opatrunek. Bez basenu i sauny.',
        keyTakeaway: 'Obserwuj, czy w miejscu guzka nie narasta napięty obrzęk.',
        timing: 'Tydzień 1–2',
      },
      {
        code: '03',
        label: 'Dni 7–14',
        title: 'Zdjęcie szwów i kontrola chirurgiczna',
        summary:
          'Chirurg usuwa szwy, ocenia stabilność blizny i potwierdza datę powrotu na siłownię.',
        keyTakeaway: 'Pamiętaj o odbiorze wyniku histopatologii, jeśli zlecono badanie.',
        timing: 'Kontrola w BM Clinic',
      },
      {
        code: '04',
        label: 'Po wygojeniu',
        title: 'Pielęgnacja blizny i pełna aktywność',
        summary:
          'Stopniowy powrót do pełnych treningów oraz fotoprotekcja blizny SPF 50+ przez 3–6 miesięcy.',
        keyTakeaway: 'Wycięcie kaszaka z całą torebką minimalizuje ryzyko nawrotu.',
        timing: 'Utrwalenie efektu',
      },
    ],
    checklistTitle: 'Checklista po usunięciu kaszaka / tłuszczaka',
    checklist: [
      { id: 'zal-c04-1', label: 'Suchy opatrunek przez pierwsze 24–48 godzin', detail: 'Zapobiega zakażeniu i gromadzeniu płynu w loży.' },
      { id: 'zal-c04-2', label: 'Codzienne odkażanie i świeży jałowy opatrunek', detail: 'Bez pocierania i bez długiego moczenia w wannie.' },
      { id: 'zal-c04-3', label: 'Przerwa od dźwigania i treningu operowanej partii (2 tyg.)', detail: 'Chroni linię szwów przed napięciem i poszerzeniem blizny.' },
      { id: 'zal-c04-4', label: 'Termin zdjęcia szwów i ewentualnego wyniku histopatologii', detail: 'Zgodnie z kartą wypisową BM Clinic.' },
    ],
    redFlags: [
      'Szybko narastający, twardy i bolesny obrzęk w miejscu zabiegu (podejrzenie krwiaka)',
      'Ropny wyciek, rozejście szwów, szerzące się zaczerwienienie lub gorączka powyżej 38°C',
    ],
    faqs: [
      {
        q: 'Czuję lekkie stwardnienie pod blizną po 2 tygodniach — czy to nawrót tłuszczaka?',
        a: 'Zazwyczaj jest to naturalna blizna wewnętrzna i obrzęk tkanek, które stopniowo miękną w ciągu 4–8 tygodni. Zawsze oceniamy to na kontroli.',
      },
      {
        q: 'Kiedy mogę umyć włosy po usunięciu kaszaka ze skóry głowy?',
        a: 'Zwykle po 48 godzinach letnią wodą i łagodnym szamponem (bez drapania linii szwów), z dokładnym osuszeniem i ponownym odkażeniem.',
      },
    ],
    relatedHref: '/uslugi/chirurgia-ogolna',
    relatedLabel: 'Zobacz strefę Chirurgii Ogólnej',
  },
  {
    code: 'ZAL-C03',
    slug: 'zalecenia-po-nacieciu-i-drenazu-ropnia',
    zone: 'chirurgia',
    specialtySlug: 'chirurgia-ogolna',
    diagramType: 'chirurgia-wound',
    badge: 'Chirurgia Ogólna · ZAL-C03 · Ropień i zastrzał',
    shortTitle: 'Nacięcie i drenaż ropnia / zastrzału',
    title: 'Zalecenia po nacięciu i drenażu ropnia, zastrzału lub zakażonego kaszaka',
    subtitle:
      'Opieka nad otwartą raną drenażową i sączkiem, częste zmiany opatrunku chłonnego, przyjmowanie antybiotyku oraz obowiązkowe kontrole chirurgiczne.',
    readTime: '3 min czytania · 4 etapy',
    diagramCaption:
      'Etapy leczenia ropnia po nacięciu: swobodny drenaż, oczyszczenie jamy z sączkiem i bezpieczne zagojenie od dna.',
    keyAlert:
      'Rana po nacięciu ropnia celowo nie jest zaszywana — musi goić się od dna przy swobodnym odpływie wydzieliny. Nie wyciągaj samodzielnie sączka przed wyznaczoną kontrolą i nie przerywaj przepisanego antybiotyku.',
    highlights: [
      'Rana goi się na otwarto — celowy drenaż od dna',
      'Nie usuwaj samodzielnie sączka bez polecenia lekarza',
      'Pierwsza kontrola i zmiana sączka zwykle już po 24–48 godzinach',
    ],
    sections: [
      {
        heading: '1. Sączek i częsta zmiana opatrunku chłonnego',
        body: 'W pierwszych 24–72 godzinach odpływ wydzieliny ropno-krwistej przynosi szybką ulgę w bólu, ale wymaga częstej wymiany wierzchniego opatrunku.',
        bullets: [
          'Zewnętrzny opatrunek chłonny wymieniaj 1–3 razy dziennie (lub zawsze, gdy przesiąknie), nie naruszając sączka umieszczonego w jamie ropnia.',
          'Zgłoś się punktualnie na pierwszą kontrolę chirurgiczną (zwykle po 24–48 godzinach) w celu przepłukania rany i wymiany lub usunięcia sączka.',
          'Nie wyciskaj na siłę otoczenia rany i nie nakładaj do jej wnętrza domowych maści bez wyraźnego zalecenia.',
        ],
      },
      {
        heading: '2. Leki, higiena i powrót do aktywności',
        body: 'Pełne wygaszenie zakażenia wymaga połączenia skutecznego drenażu z zaleconą farmakoterapią i higieną.',
        bullets: [
          'Jeśli lekarz przepisał antybiotyk, przyjmij całą dawkę do końca kuracji — nie przerywaj, nawet jeśli ból szybko ustąpił.',
          'Po usunięciu sączka (zgodnie ze wskazówką chirurga) delikatnie płucz ranę roztworem antyseptycznym lub prysznicem i zakładaj jałowy opatrunek.',
          'Unikaj basenu, sauny, kąpieli w wannie i intensywnego wysiłku do czasu pełnego zamknięcia rany; przy zastrzale palca oszczędzaj i lekko unoś dłoń.',
        ],
      },
    ],
    steps: [
      {
        code: '01',
        label: 'Doba 1–2',
        title: 'Swobodny drenaż i pierwsza kontrola sączka',
        summary:
          'Ból wyraźnie słabnie po odbarczeniu ropnia. Zmieniaj wierzchni gazik i zgłoś się na pierwszą kontrolę po 24–48 godzinach.',
        keyTakeaway: 'Nie wyciągaj sączka samodzielnie ani nie zasłaniaj rany nieprzepuszczalną folią.',
        timing: 'Pierwsza kontrola 24–48 h',
      },
      {
        code: '02',
        label: 'Dni 3–7',
        title: 'Oczyszczanie jamy i spadek wydzieliny',
        summary:
          'Zaczerwienienie i obrzęk ustępują, wydzielina staje się przejrzystsza i rzadsza. Kontynuuj zalecone leki i płukanie rany.',
        keyTakeaway: 'Zakończ pełny przepisany cykl antybiotyku.',
        timing: 'Wygaszenie stanu zapalnego',
      },
      {
        code: '03',
        label: 'Tygodnie 2–3',
        title: 'Ziarninowanie i zamykanie rany od dna',
        summary:
          'Jama ropnia wypełnia się zdrową tkanką i stopniowo się zamyka. Zmieniaj jałowy opatrunek do pełnego naskórkowania.',
        keyTakeaway: 'Nadal bez basenu, sauny i kąpieli w wannie.',
        timing: 'Gojenie wtórne',
      },
      {
        code: '04',
        label: 'Po wygojeniu',
        title: 'Ocena końcowa (i ew. usunięcie torebki kaszaka)',
        summary:
          'Jeśli przyczyną ropnia był zakażony kaszak, po całkowitym wygaszeniu zapalenia (zwykle po 4–8 tyg.) planujemy usunięcie jego torebki.',
        keyTakeaway: 'Usunięcie torebki po wygojeniu zapobiega nawrotowi ropnia.',
        timing: 'Profilaktyka nawrotu',
      },
    ],
    checklistTitle: 'Checklista po nacięciu i drenażu ropnia',
    checklist: [
      { id: 'zal-c03-1', label: 'Regularna wymiana zewnętrznego gazika chłonnego', detail: 'Zmieniaj wierzchni opatrunek zawsze po przesiąknięciu.' },
      { id: 'zal-c03-2', label: 'Sączek nienaruszony do wyznaczonej kontroli (24–48 h)', detail: 'Wymianę lub usunięcie sączka prowadzi lekarz.' },
      { id: 'zal-c03-3', label: 'Pełna kuracja zaleconych leków (w tym antybiotyku)', detail: 'Nie przerywaj przed końcem przepisanego schematu.' },
      { id: 'zal-c03-4', label: 'Bez basenu, wanny i sauny do pełnego zamknięcia rany', detail: 'Chroni otwartą jamę przed wtórnym nadkażeniem.' },
    ],
    redFlags: [
      'Narastająca gorączka powyżej 38°C, dreszcze lub szybko szerzące się zaczerwienienie i czerwone smugi na skórze',
      'Ponowne silne narastanie bólu i obrzęku mimo drenażu',
      'Obfite, żywoczerwone krwawienie nieustępujące po uciśnięciu gazikiem',
    ],
    faqs: [
      {
        q: 'Dlaczego chirurg nie zaszył rany po nacięciu ropnia?',
        a: 'Zaszycie zakażonej jamy uwięziłoby bakterie w środku i doprowadziło do natychmiastowego nawrotu ropnia. Gojenie na otwarto od dna jest jedyną bezpieczną metodą.',
      },
      {
        q: 'Co zrobić, jeśli sączek sam wysunął się podczas zmiany opatrunku?',
        a: 'Nie wpychaj go z powrotem! Zabezpiecz ranę jałowym opatrunkiem i skontaktuj się z BM Clinic (+48 510 432 361), aby lekarz ocenił potrzebę ponownego założenia.',
      },
    ],
    relatedHref: '/uslugi/chirurgia-ogolna',
    relatedLabel: 'Zobacz strefę Chirurgii Ogólnej',
  },
  {
    code: 'ZAL-C06',
    slug: 'zalecenia-po-opracowaniu-rany-i-oparzeniu',
    zone: 'chirurgia',
    specialtySlug: 'chirurgia-ogolna',
    diagramType: 'chirurgia-wound',
    badge: 'Chirurgia Ogólna · ZAL-C06 · Ambulatorium Ran',
    shortTitle: 'Opracowanie rany i leczenie oparzeń',
    title: 'Zalecenia po chirurgicznym opracowaniu rany oraz w leczeniu oparzeń',
    subtitle:
      'Zasady prowadzenia nowoczesnych opatrunków aktywnych, higiena rany bez uszkadzania naskórka, ochrona pęcherzy oparzeniowych oraz wczesna prewencja blizn.',
    readTime: '4 min czytania · 4 etapy',
    diagramCaption:
      'Prowadzenie gojenia w Ambulatorium Ran BM Clinic: wilgotne środowisko opatrunków aktywnych, regularne kontrole i profilaktyka blizn.',
    keyAlert:
      'Nowoczesne opatrunki aktywne działają w wilgotnym środowisku — nie zrywaj ich przed wyznaczonym terminem, nie stosuj wody utlenionej ani spirytusu na ranę i nie przekłuwaj samodzielnie pęcherzy oparzeniowych.',
    highlights: [
      'Opatrunki aktywne zmieniane ściśle wg harmonogramu lekarza',
      'Zakaz spirytusu, wody utlenionej i domowych maści na oparzenia',
      'Wsparcie w aplikacji Bezpieczne gojenie i prewencja blizn',
    ],
    sections: [
      {
        heading: '1. Opatrunki aktywne i bezpieczne oczyszczanie rany',
        body: 'Nowoczesne opatrunki specjalistyczne (piankowe, hydrożelowe, ze srebrem lub siatkowe) utrzymują optymalną wilgotność i temperaturę, znacznie przyspieszając naskórkowanie.',
        bullets: [
          'Zmieniaj opatrunek dokładnie co tyle dni, ile wskazał chirurg (zwykle co 2–4 dni — częstsze odrywanie uszkadza świeży naskórek), chyba że przecieknie lub odklei się brzeg.',
          'Do przemywania używaj wyłącznie soli fizjologicznej lub zaleconego lawaseptyku — unikaj wody utlenionej, spirytusu i jodyny na otwartą ranę.',
          'Przy oparzeniu nigdy nie przekłuwaj samodzielnie pęcherzy ani nie nakładaj tłustych domowych substancji (masła, olejów, kremów bez zlecenia).',
        ],
      },
      {
        heading: '2. Odżywianie, kontrola i profilaktyka blizn',
        body: 'Gojenie rozleglejszych ran i oparzeń wymaga odpowiedniej podaży białka, nawodnienia oraz wczesnej oceny jakości blizny.',
        bullets: [
          'Zadbaj o pełnowartościowe białko w diecie, nawodnienie (min. 2 l wody dziennie) i ograniczenie palenia tytoniu, które silnie pogarsza ukrwienie skóry.',
          'W przypadku ran na kończynach unikaj obrzęku (odpoczynek z uniesieniem kończyny, przy ranach podudzi kompresja wyłącznie wg wskazań lekarza).',
          'Po zagojeniu rany oparzeniowej rozpocznij natychmiast fotoprotekcję SPF 50+ (min. 6–12 miesięcy) oraz omów z lekarzem profilaktykę blizn przerostowych (silikon, wczesna laseroterapia).',
        ],
      },
    ],
    steps: [
      {
        code: '01',
        label: 'Faza oczyszczania',
        title: 'Ochrona opatrunku aktywnego i kontrola wysięku',
        summary:
          'Pozwól opatrunkowi specjalistycznemu pracować przez zalecony czas. Zmieniaj go wcześniej tylko przy wyraźnym przesiąknięciu lub odklejeniu.',
        keyTakeaway: 'Umyj dokładnie ręce przed każdą zmianą opatrunku.',
        timing: 'Pierwsze dni po opracowaniu',
      },
      {
        code: '02',
        label: 'Ziarninowanie',
        title: 'Regularne kontrole i dokumentacja w Bezpiecznym gojeniu',
        summary:
          'Lekarz dobiera kolejny rodzaj opatrunku adekwatny do malejącego wysięku i postępu gojenia.',
        keyTakeaway: 'Nie stosuj wody utlenionej ani spirytusu — niszczą młode komórki.',
        timing: 'Kontrole co 3–7 dni',
      },
      {
        code: '03',
        label: 'Naskórkowanie',
        title: 'Ochrona delikatnego, różowego naskórka',
        summary:
          'Świeżo zamknięta skóra jest cienka i wrażliwa na otarcia oraz słońce. Nawilżaj ją wyłącznie zaleconym emolientem.',
        keyTakeaway: 'Unikaj sauny, basenu i ekspozycji na UV.',
        timing: 'Zamknięcie powierzchni rany',
      },
      {
        code: '04',
        label: 'Prewencja blizn',
        title: 'Ochrona SPF 50+, silikon i ewentualny laser',
        summary:
          'Szczególnie po oparzeniach wczesna pielęgnacja blizny i kontrola elastyczności skóry zapobiegają przykurczom i keloidom.',
        keyTakeaway: 'Fotoprotekcja SPF 50+ przez 6–12 miesięcy po oparzeniu.',
        timing: 'Przebudowa blizny',
      },
    ],
    checklistTitle: 'Checklista dla pacjenta Ambulatorium Ran',
    checklist: [
      { id: 'zal-c06-1', label: 'Zmiana opatrunku ściśle wg zaleconego odstępu (lub przy przesiąku)', detail: 'Chroni świeży naskórek przed mechanicznym uszkodzeniem.' },
      { id: 'zal-c06-2', label: 'Przemywanie wyłącznie zaleconym preparatem / solą fizjologiczną', detail: 'Zero wody utlenionej, spirytusu i niezalecanych maści.' },
      { id: 'zal-c06-3', label: 'Zaplanowana kontrola w Ambulatorium Ran BM Clinic', detail: 'Pozwala dostosować opatrunek do aktualnej fazy gojenia.' },
      { id: 'zal-c06-4', label: 'Po wygojeniu: krem SPF 50+ i kontrola profilaktyki blizn', detail: 'Kluczowe zwłaszcza przy ranach oparzeniowych.' },
    ],
    redFlags: [
      'Szybko szerzące się zaczerwienienie, silne ucieplenie wokół rany lub narastający ból pulsujący',
      'Gorączka powyżej 38°C, dreszcze lub nagła zmiana zapachu i koloru wydzieliny na gęstą ropną',
      'Ciemnienie brzegów rany, nasilający się obrzęk kończyny lub krwawienie',
    ],
    faqs: [
      {
        q: 'Czy pod opatrunkiem hydrożelowym/piankowym może być widoczny lekko żelowy nalot?',
        a: 'Tak — wiele opatrunków aktywnych wchodzi w reakcję z wysiękiem tworząc delikatny żel, który łatwo zmywa się solą fizjologiczną przy kolejnej zmianie. Nie jest to ropa, o ile brak nieprzyjemnego zapachu, bólu i zaczerwienienia.',
      },
      {
        q: 'Kiedy warto rozważyć laseroterapię blizny po oparzeniu?',
        a: 'Wczesną ocenę przeprowadzamy już kilka tygodni po pełnym naskórkowaniu — szybka interwencja daje najlepsze efekty w zapobieganiu bliznom przerostowym.',
      },
    ],
    relatedHref: '/uslugi/chirurgia-ogolna',
    relatedLabel: 'Zobacz strefę Chirurgii Ogólnej',
  },

  // =========================================================================
  // 4. MEDYCYNA ESTETYCZNA & LASERY (6 zabiegów)
  // =========================================================================
  {
    code: 'ZAL-E01',
    slug: 'zalecenia-po-laseroterapii-skory-tulowy-pikosekundowy',
    zone: 'estetyka',
    specialtySlug: 'medycyna-estetyczna',
    diagramType: 'estetyka-skin',
    badge: 'Medycyna Estetyczna · ZAL-E01 · Laseroterapia skóry',
    shortTitle: 'Laseroterapia skóry (Tulowy / Pikosekundowy)',
    title: 'Zalecenia po laseroterapii skóry (Laser Tulowy 1927 nm / Er:Glass / Pikosekundowy / Carbon Peel)',
    subtitle:
      'Regeneracja bariery hydrolipidowej, naturalne mikrozłuszczanie, zakaz retinoidów i kwasów oraz bezwzględna fotoprotekcja SPF 50+ po zabiegach laserowych.',
    readTime: '4 min czytania · 4 etapy',
    diagramCaption:
      'Cykl regeneracji skóry po laserze tulowym, frakcyjnym lub pikosekundowym: od rumienia i mikrostrupków po rozświetloną, przebudowaną cerę.',
    keyAlert:
      'Po laseroterapii skóry nakładaj codziennie krem z filtrem SPF 50+ przez minimum 4 tygodnie, stosuj wyłącznie zalecony krem barierowy i nigdy nie zdrapuj mikrostrupków ani łuszczącego się naskórka!',
    highlights: [
      'Bezwzględna fotoprotekcja SPF 50+ przez min. 4 tygodnie',
      'Zero zdrapywania mikrostrupków i zero peelingów/retinolu (14 dni)',
      'Czysty ręcznik, świeża poszewka i brak makijażu przez 24–48 h',
    ],
    sections: [
      {
        heading: '1. Pierwsze 48 godzin — kojenie, czystość i brak makijażu',
        body: 'Bezpośrednio po zabiegu skóra może być zaczerwieniona, lekko obrzęknięta i dawać uczucie ciepła (jak po słońcu) — zwykle wycisza się w ciągu 24–48 godzin.',
        bullets: [
          'Przez pierwsze 24 godziny (po mocniejszym zabiegu 48 godzin) nie nakładaj makijażu i nie dotykaj twarzy brudnymi dłońmi; zmień poszewkę poduszki na świeżą.',
          'Myj skórę wyłącznie delikatnym syndetem/emulsją bez mydła i alkoholu, osuszaj jednorazowym ręcznikiem papierowym bez pocierania.',
          'Nakładaj często zalecony krem regenerujący/barierowy (z pantenolem, ceramidami lub madecassosidem).',
        ],
      },
      {
        heading: '2. Dni 3–10 — mikrozłuszczanie i ochrona przed przebarwieniami',
        body: 'Po laserze tulowym 1927 nm lub frakcyjnym pojawia się efekt delikatnej „szorstkiej siateczki” i drobnego złuszczania — to prawidłowy proces odnowy.',
        bullets: [
          'Pod żadnym pozorem nie zdrapuj mikrostrupków ani łuszczących się skórek i nie rób peelingów — przyspieszone zrywanie grozi przebarwieniem lub blizną.',
          'Odstaw retinoidy, kwasy AHA/BHA, witaminę C o niskim pH i szczoteczki soniczne na minimum 10–14 dni (lub do czasu zaleconego przez lekarza).',
          'Codziennie rano (i reaplikuj w ciągu dnia) stosuj krem SPF 50+; unikaj opalania, solarium, sauny, basenu i intensywnego treningu przez 7–14 dni.',
        ],
      },
    ],
    steps: [
      {
        code: '01',
        label: 'Doba 1–2',
        title: 'Wyciszenie rumienia i sterylna higiena',
        summary:
          'Uczucie ciepła i zaróżowienie ustępują w 24–48 h. Stosuj czystą poszewkę, jednorazowe ręczniki i krem regenerujący.',
        keyTakeaway: 'Bez makijażu przez 24–48 h i bez sauny/treningu.',
        timing: '0–48 godzin',
      },
      {
        code: '02',
        label: 'Dni 3–7',
        title: 'Naturalne mikrozłuszczanie naskórka',
        summary:
          'Skóra może być lekko ciemniejsza i szorstka w dotyku, a następnie równomiernie się złuszcza.',
        keyTakeaway: 'Nie zdrapuj, intensywnie nawilżaj barierowo i chroń SPF 50+.',
        timing: 'Odnowa naskórka',
      },
      {
        code: '03',
        label: 'Tygodnie 2–4',
        title: 'Rozjaśnienie cery i przebudowa kolagenu',
        summary:
          'Skóra staje się gładsza i bardziej jednolita. Powoli wracasz do swojej łagodnej pielęgnacji (retinoidy po zgodzie lekarza).',
        keyTakeaway: 'Fotoprotekcja SPF 50+ obowiązuje przez pełne 4 tygodnie.',
        timing: 'Stabilizacja kolorytu',
      },
      {
        code: '04',
        label: 'Po 4–6 tyg.',
        title: 'Ocena efektu i kolejny zabieg w serii',
        summary:
          'Proces neokolagenezy trwa jeszcze przez kolejne tygodnie. Podczas wizyty oceniamy efekt i planujemy ewentualną kolejną sesję.',
        keyTakeaway: 'Regularna fotoprotekcja utrwala redukcję przebarwień.',
        timing: 'Kontrola / seria',
      },
    ],
    checklistTitle: 'Checklista po laseroterapii skóry',
    checklist: [
      { id: 'zal-e01-1', label: 'Krem SPF 50+ codziennie i zakaz opalania (min. 4 tygodnie)', detail: 'Chroni przed przebarwieniami pozapalnymi.' },
      { id: 'zal-e01-2', label: 'Świeża poszewka, czysty ręcznik i krem barierowy', detail: 'Minimalizuje ryzyko podrażnień i infekcji.' },
      { id: 'zal-e01-3', label: 'Zero zdrapywania mikrostrupków, peelingów, kwasów i retinolu (14 dni)', detail: 'Pozwala naskórkowi odnowić się równomiernie.' },
      { id: 'zal-e01-4', label: 'Bez sauny, basenu i gorących kąpieli przez 7–14 dni', detail: 'Zapobiega nadmiernemu przegrzaniu i obrzękowi.' },
    ],
    redFlags: [
      'Pojawienie się pęcherzy, sączenia lub silnego, narastającego bólu skóry',
      'Wysiew opryszczki (bolesne pęcherzyki w okolicy ust lub twarzy) — pilny kontakt w celu włączenia leczenia',
      'Gorączka lub rozległy obrzęk z nasilonym zaczerwienieniem po 3. dobie',
    ],
    faqs: [
      {
        q: 'Moje przebarwienia po laserze tulowym w 2.–3. dniu stały się chwilowo ciemniejsze — czy to normalne?',
        a: 'Tak! Przejściowe ściemnienie plam barwnikowych („efekt pieprzu”) to oczekiwany objaw rozbicia melaniny — po kilku dniach mikrozłuszcza się i rozjaśnia.',
      },
      {
        q: 'Kiedy mogę wrócić do treningu na siłowni?',
        a: 'Lekki spacer od razu, natomiast intensywny trening z silnym poceniem i przegrzaniem twarzy warto odłożyć na 4–7 dni.',
      },
    ],
    relatedHref: '/medycyna-estetyczna',
    relatedLabel: 'Strefa Medycyny Estetycznej',
  },
  {
    code: 'ZAL-E02',
    slug: 'zalecenia-po-radiofrekwencji-mikroiglowej-virtue-rf-i-hifu',
    zone: 'estetyka',
    specialtySlug: 'medycyna-estetyczna',
    diagramType: 'estetyka-skin',
    badge: 'Medycyna Estetyczna · ZAL-E02 · Virtue RF i HIFU',
    shortTitle: 'Radiofrekwencja Virtue RF i lifting HIFU',
    title: 'Zalecenia po radiofrekwencji mikroigłowej (Virtue RF) i liftingu HIFU (SMAS)',
    subtitle:
      'Jak wspierać przebudowę kolagenu po Virtue RF i HIFU: dlaczego nie wolno stosować leków przeciwzapalnych bez potrzeby, higiena mikronakłuć i nawodnienie.',
    readTime: '4 min czytania · 4 etapy',
    diagramCaption:
      'Neokolageneza po Virtue RF i HIFU: od kontrolowanej stymulacji termicznej przez spokojne gojenie po narastające zagęszczenie i lifting (2–3 mies.).',
    keyAlert:
      'Po Virtue RF i HIFU przebudowa kolagenu opiera się na kontrolowanej reakcji regeneracyjnej — przez 7–14 dni unikaj samodzielnego przyjmowania niesteroidowych leków przeciwzapalnych (np. ibuprofenu), pij dużo wody i chroń skórę SPF 50+.',
    highlights: [
      'Bez makijażu przez 24 h (po Virtue RF) i czysta poszewka',
      'Nie tłum naturalnej przebudowy kolagenu lekami przeciwzapalnymi (NLPZ)',
      'Efekt liftingu i zagęszczenia narasta przez 6–12 tygodni',
    ],
    sections: [
      {
        heading: '1. Pierwsze 24–72 godziny — czysta skóra i nawodnienie',
        body: 'Po Virtue RF skóra jest lekko zaróżowiona przez 12–36 godzin; po HIFU może być delikatnie tkliwa przy dotyku w głębszych warstwach przez kilka dni.',
        bullets: [
          'Po radiofrekwencji mikroigłowej nie nakładaj makijażu przez 24 godziny, unikaj dotykania twarzy i śpij na świeżej poszewce.',
          'Stosuj delikatny krem nawilżająco-regenerujący oraz wypijaj minimum 2–2,5 litra wody dziennie (woda jest niezbędna do syntezy nowego kolagenu).',
          'Przez 48–72 godziny unikaj sauny, gorących kąpieli, basenu, alkoholu i bardzo intensywnego treningu.',
        ],
      },
      {
        heading: '2. Wspieranie efektu neokolagenezy (tygodnie 1–12)',
        body: 'Ostateczny rezultat napięcia i zagęszczenia skóry buduje się stopniowo wraz z produkcją nowych włókien kolagenowych.',
        bullets: [
          'Przez 7–14 dni unikaj samodzielnego zażywania leków przeciwzapalnych (NLPZ, np. ibuprofen, ketoprofen) oraz zimnych okładów lodem — w razie potrzeby dyskomfort po HIFU łagodź wyłącznie zgodnie z zaleceniem lekarza (np. paracetamol).',
          'Odstaw retinoidy, kwasy złuszczające i peelingi mechaniczne na 7–10 dni po Virtue RF.',
          'Stosuj codziennie filtr SPF 50+ przez minimum 4 tygodnie i nie wykonuj masaży drenujących/uciskowych twarzy przez 2 tygodnie.',
        ],
      },
    ],
    steps: [
      {
        code: '01',
        label: 'Doba 1',
        title: 'Spokojne wyciszenie skóry i brak makijażu',
        summary:
          'Delikatny rumień po Virtue RF ustępuje zwykle w ciągu doby. Zapewnij skórze sterylną czystość i krem barierowy.',
        keyTakeaway: 'Nie schładzaj skóry lodem i nie nakładaj makijażu przez 24 h po Virtue RF.',
        timing: '0–24 godziny',
      },
      {
        code: '02',
        label: 'Dni 2–10',
        title: 'Nawodnienie i ochrona przed podrażnieniami',
        summary:
          'Pij min. 2 l wody dziennie, chroń skórę SPF 50+, unikaj sauny, basenu, kwasów i retinolu.',
        keyTakeaway: 'Łagodna tkliwość głęboka wzdłuż linii żuchwy po HIFU jest przejściowa.',
        timing: 'Faza wczesnej przebudowy',
      },
      {
        code: '03',
        label: 'Tygodnie 3–6',
        title: 'Pierwsze widoczne zagęszczenie i poprawa owalu',
        summary:
          'Skóra staje się bardziej sprężysta i gładka. Wracasz do pełnej rutyny pielęgnacyjnej oraz aktywności.',
        keyTakeaway: 'Kontynuuj nawodnienie, białko/witaminę C w diecie i SPF.',
        timing: 'Start widocznego liftingu',
      },
      {
        code: '04',
        label: 'Miesiące 2–3',
        title: 'Pełny efekt przebudowy kolagenu i kontrola',
        summary:
          'Szczytowy rezultat napięcia po HIFU i serii Virtue RF oceniamy po 8–12 tygodniach na wizycie kontrolnej.',
        keyTakeaway: 'Cierpliwość procentuje — kolagen przebudowuje się do 3 miesięcy.',
        timing: 'Rezultat końcowy',
      },
    ],
    checklistTitle: 'Checklista po zabiegu Virtue RF / HIFU',
    checklist: [
      { id: 'zal-e02-1', label: 'Bez makijażu przez 24 h (po Virtue RF) i świeża poszewka', detail: 'Chroni mikrokanały w naskórku.' },
      { id: 'zal-e02-2', label: 'Min. 2–2,5 l wody dziennie i krem regenerujący', detail: 'Wspiera przebudowę kolagenu i elastyny.' },
      { id: 'zal-e02-3', label: 'Unikanie NLPZ (ibuprofenu), sauny, basenu i kwasów przez 7–14 dni', detail: 'Nie hamuje naturalnego efektu stymulacji termicznej.' },
      { id: 'zal-e02-4', label: 'Codzienna fotoprotekcja SPF 50+ przez min. 4 tygodnie', detail: 'Chroni przebudowującą się skórę przed promieniowaniem UV.' },
    ],
    redFlags: [
      'Pęcherze, oparzenie powierzchowne, silny narastający ból lub asymetria ruchomości mięśni twarzy',
      'Utrzymujący się nasilony obrzęk lub objawy zakażenia skóry po 3. dobie',
    ],
    faqs: [
      {
        q: 'Dlaczego nie zaleca się ibuprofenu po HIFU i Virtue RF?',
        a: 'Oba zabiegi pobudzają fibroblasty do produkcji nowego kolagenu poprzez kontrolowany mikrostan zapalny. Silne leki przeciwzapalne mogą osłabić końcowy efekt liftingu.',
      },
      {
        q: 'Kiedy zobaczę pełny efekt po HIFU?',
        a: 'Pierwsze delikatne napięcie bywa widoczne szybko, ale właściwy, naturalny efekt liftingu narasta przez 6–12 tygodni.',
      },
    ],
    relatedHref: '/medycyna-estetyczna',
    relatedLabel: 'Strefa Medycyny Estetycznej',
  },
  {
    code: 'ZAL-E03',
    slug: 'zalecenia-po-ipl-led-i-zimnej-plazmie',
    zone: 'estetyka',
    specialtySlug: 'medycyna-estetyczna',
    diagramType: 'estetyka-skin',
    badge: 'Medycyna Estetyczna · ZAL-E03 · IPL, LED i Zimna Plazma',
    shortTitle: 'Terapia IPL, fotobiomodulacja LED i Zimna Plazma',
    title: 'Zalecenia po terapii IPL, fotobiomodulacji LED oraz Zimnej Plazmie (CAP)',
    subtitle:
      'Delikatna pielęgnacja skóry po zabiegach światłem szerokopasmowym IPL, lampą LED i Zimną Plazmą Atmosferyczną: fotoprotekcja, nawilżanie i brak podrażnień.',
    readTime: '3 min czytania · 4 etapy',
    diagramCaption:
      'Łagodna rekonwalescencja po terapii świetlnej IPL, LED i Zimnej Plazmie: szybki powrót do codzienności i ochrona SPF 50+.',
    keyAlert:
      'Po zabiegu IPL przebarwienia mogą przez kilka dni chwilowo ściemnieć i delikatnie się złuszczyć — nie drap ich, nawilżaj skórę barierowo i nakładaj SPF 50+ przez minimum 4 tygodnie.',
    highlights: [
      'Zabiegi bez okresu wyłączenia z aktywności',
      'SPF 50+ po IPL obowiązkowo przez min. 4 tygodnie',
      'Po Zimnej Plazmie chroń skórę przez 12–24 h przed ciężkim makijażem',
    ],
    sections: [
      {
        heading: '1. Pielęgnacja w pierwszych 48 godzinach',
        body: 'Zabiegi LED i Zimnej Plazmy są niezwykle delikatne i wspierają regenerację; po IPL skóra może być lekko zaróżowiona przez kilka–kilkanaście godzin.',
        bullets: [
          'Stosuj łagodny krem nawilżająco-kojący i myj twarz delikatnym preparatem bez alkoholu i drobinek ściernych.',
          'Po Zimnej Plazmie (która zwiększa przepuszczalność naskórka) unikaj nakładania przypadkowych, ciężkich kosmetyków kolorowych przez 12–24 godziny.',
          'Przez 48–72 godziny po IPL unikaj sauny, gorących kąpieli, basenu i bardzo intensywnego treningu.',
        ],
      },
      {
        heading: '2. Ochrona UV i postępowanie przy przebarwieniach (IPL)',
        body: 'Światło IPL celuje w melaninę i drobne naczynka — właściwa fotoprotekcja decyduje o trwałości efektu.',
        bullets: [
          'Nakładaj codziennie krem SPF 50+ przez minimum 4 tygodnie po IPL i unikaj opalania oraz solarium.',
          'Odstaw retinoidy, kwasy AHA/BHA i peelingi na 5–7 dni po IPL.',
          'Chwilowe ściemnienie zmian barwnikowych po IPL jest normalne — złuszcza się delikatnie w ciągu 5–10 dni bez drapania.',
        ],
      },
    ],
    steps: [
      {
        code: '01',
        label: 'Doba 1',
        title: 'Kojenie i ochrona świeżo pobudzonej skóry',
        summary:
          'Możesz wrócić od razu do codziennych obowiązków. Zastosuj krem barierowy oraz filtr SPF 50+.',
        keyTakeaway: 'Po Zimnej Plazmie odczekaj 12–24 h z ciężkim makijażem.',
        timing: '0–24 godziny',
      },
      {
        code: '02',
        label: 'Dni 2–7',
        title: 'Wyrównywanie kolorytu i nawilżanie',
        summary:
          'Po IPL plamki pigmentowe mogą lekko ściemnieć, a następnie samoistnie się rozjaśnić. Nie rób peelingów.',
        keyTakeaway: 'Bez sauny, gorącej wody i kwasów złuszczających.',
        timing: 'Pierwszy tydzień',
      },
      {
        code: '03',
        label: 'Tygodnie 2–4',
        title: 'Wyciszenie rumienia i poprawa jakości skóry',
        summary:
          'Cera zyskuje spokojniejszy koloryt i gładkość. Kontynuuj codzienny filtr SPF 50+.',
        keyTakeaway: 'Unikaj samoopalaczy i opalania w trakcie serii IPL.',
        timing: 'Utrwalenie efektu',
      },
      {
        code: '04',
        label: 'Kolejna sesja',
        title: 'Kontynuacja planu zabiegowego',
        summary:
          'Dla pełnego efektu redukcji rumienia, zmian trądzikowych lub przebarwień zabiegi wykonuje się w serii co 2–4 tygodnie.',
        keyTakeaway: 'Regularność serii daje najbardziej przewidywalny rezultat.',
        timing: 'Plan terapii',
      },
    ],
    checklistTitle: 'Checklista po IPL, LED i Zimnej Plazmie',
    checklist: [
      { id: 'zal-e03-1', label: 'Krem z filtrem SPF 50+ przez min. 4 tygodnie po IPL', detail: 'Zapobiega nawrotowi przebarwień i podrażnieniom UV.' },
      { id: 'zal-e03-2', label: 'Delikatne mycie i krem regenerujący bez alkoholu i kwasów', detail: 'Wspiera barierę hydrolipidową.' },
      { id: 'zal-e03-3', label: 'Bez sauny, basenu i peelingów przez 3–7 dni', detail: 'Pozwala skórze spokojnie się wyciszyć.' },
      { id: 'zal-e03-4', label: 'Nie zdrapywać ściemnionych plamek po IPL', detail: 'Złuszczą się naturalnie w ciągu tygodnia.' },
    ],
    redFlags: [
      'Pęcherze, silne pieczenie utrzymujące się ponad 24 godziny lub rozległy obrzęk',
      'Objawy reakcji alergicznej lub zaostrzenie opryszczki',
    ],
    faqs: [
      {
        q: 'Czy po fotobiomodulacji LED mogę wrócić od razu do normalnej pielęgnacji i makijażu?',
        a: 'Tak — sama lampa LED nie narusza naskórka i wręcz przyspiesza regenerację skóry. Restrykcje makijażowe dotyczą głównie Zimnej Plazmy (12–24 h) oraz podrażnienia po IPL.',
      },
      {
        q: 'Ile zabiegów IPL potrzeba do wyrównania rumienia?',
        a: 'Zazwyczaj rekomendujemy serię 3–5 zabiegów w odstępach co 3–4 tygodnie — dokładny plan ustalamy podczas kwalifikacji.',
      },
    ],
    relatedHref: '/medycyna-estetyczna',
    relatedLabel: 'Strefa Medycyny Estetycznej',
  },
  {
    code: 'ZAL-E04',
    slug: 'zalecenia-po-toksynie-botulinowej',
    zone: 'estetyka',
    specialtySlug: 'medycyna-estetyczna',
    diagramType: 'estetyka-skin',
    badge: 'Medycyna Estetyczna · ZAL-E04 · Toksyna botulinowa',
    shortTitle: 'Neuromodulacja toksyną botulinową',
    title: 'Zalecenia po podaniu toksyny botulinowej (estetyka / bruksizm / nadpotliwość)',
    subtitle:
      'Kluczowe 4 godziny w pozycji pionowej, zakaz masowania miejsc wkłucia, przerwa od sauny i treningu oraz kiedy pojawia się pełny efekt (4–14 dni).',
    readTime: '3 min czytania · 4 etapy',
    diagramCaption:
      'Harmonogram po podaniu toksyny botulinowej: stabilizacja preparatu w pierwszych 4 godzinach, rozwój działania i kontrola po 14 dniach.',
    keyAlert:
      'Przez pierwsze 4 godziny po zabiegu NIE pochylaj głowy nisko, NIE kładź się i NIE masuj miejsc wkłucia! Przez 24–48 godzin unikaj intensywnego treningu, alkoholu, sauny i lotu samolotem.',
    highlights: [
      'Pierwsze 4 godziny w pozycji pionowej bez schylania głowy',
      'Zakaz masowania i pocierania obszaru wkłucia przez 48 h',
      'Pełny efekt rozwija się stopniowo między 4. a 14. dniem',
    ],
    sections: [
      {
        heading: '1. Złote zasady pierwszych 4 godzin',
        body: 'Prawidłowe ułożenie preparatu w docelowym mięśniu w pierwszych godzinach minimalizuje ryzyko migracji i zapewnia symetryczny, naturalny efekt.',
        bullets: [
          'Przez 4 godziny pozostań w pozycji pionowej — nie kładź się na płasko, nie schylaj nisko głowy (np. wiązanie butów z głową w dół, sprzątanie) i nie zakładaj ciasnych kasków lub opasek uciskających czoło.',
          'Nie dotykaj, nie rozmasowuj i nie uciskaj miejsc podania preparatu.',
          'Przez 12–24 godziny nie nakładaj makijażu bezpośrednio na miejsca wkłuć.',
        ],
      },
      {
        heading: '2. Pierwsze 48 godzin i rozwój pełnego efektu',
        body: 'Toksyna botulinowa nie działa natychmiast — jej wiązanie w złączu nerwowo-mięśniowym trwa kilka dni.',
        bullets: [
          'Przez 24–48 godzin unikaj intensywnego wysiłku fizycznego, sauny, solarium, gorących kąpieli, masażu twarzy oraz spożywania alkoholu.',
          'Przez minimum 14 dni nie wykonuj w tej okolicy zabiegów silnie rozgrzewających (RF, HIFU, lasery) ani intensywnych masaży Kobido.',
          'Pierwsze wygładzenie pojawia się po ok. 3–5 dniach, a pełny efekt po 10–14 dniach (przy bruksizmie zmniejszenie napięcia żwaczy odczuwalne po 2–4 tygodniach).',
        ],
      },
    ],
    steps: [
      {
        code: '01',
        label: 'Godziny 0–4',
        title: 'Pozycja pionowa i zero ucisku',
        summary:
          'Nie kładź się, nie pochylaj głowy nisko i nie dotykaj miejsc wkłucia. Niewielkie ślady po nakłuciach znikają zwykle w 1–2 godziny.',
        keyTakeaway: 'Najważniejsze 4 godziny dla symetrii i bezpieczeństwa efektu.',
        timing: '0–4 godziny po zabiegu',
      },
      {
        code: '02',
        label: 'Doba 1–2',
        title: 'Bez treningu, sauny i alkoholu',
        summary:
          'Unikaj przegrzewania twarzy, siłowni, masażu i gorących kąpieli. Możesz delikatnie myć skórę bez pocierania.',
        keyTakeaway: 'Nie stosuj masaży twarzy ani ciężkiego makijażu w 1. dobie.',
        timing: 'Pierwsze 48 godzin',
      },
      {
        code: '03',
        label: 'Dni 4–14',
        title: 'Stopniowy rozwój działania preparatu',
        summary:
          'Mięśnie stopniowo się rozluźniają (a przy nadpotliwości wyraźnie spada wydzielanie potu). Nie oceniaj symetrii przed upływem pełnych 14 dni.',
        keyTakeaway: 'Unikaj zabiegów termicznych (RF/laser) i Kobido przez 14 dni.',
        timing: 'Narastanie efektu',
      },
      {
        code: '04',
        label: 'Po 14 dniach',
        title: 'Ocena pełnego efektu i ewentualna korekta',
        summary:
          'Po 2 tygodniach oceniamy końcowy, naturalny efekt mimiki (lub rozluźnienie żwaczy po 4 tyg.) i w razie potrzeby wykonujemy drobną korektę.',
        keyTakeaway: 'Efekt utrzymuje się zwykle 3–6 miesięcy (przy nadpotliwości nawet dłużej).',
        timing: 'Kontrola po 2 tyg.',
      },
    ],
    checklistTitle: 'Checklista po podaniu toksyny botulinowej',
    checklist: [
      { id: 'zal-e04-1', label: 'Pozycja pionowa i brak schylania głowy przez pierwsze 4 godziny', detail: 'Chroni przed przemieszczeniem preparatu.' },
      { id: 'zal-e04-2', label: 'Zero masowania, uciskania i makijażu w miejscu wkłuć (24 h)', detail: 'Zapobiega podrażnieniu i migracji.' },
      { id: 'zal-e04-3', label: 'Bez treningu siłowego, sauny i alkoholu przez 24–48 godzin', detail: 'Ogranicza rozszerzanie naczyń i ryzyko siniaków.' },
      { id: 'zal-e04-4', label: 'Ocena pełnego efektu po 14 dniach (bez Kobido/RF przez 2 tyg.)', detail: 'Naturalny efekt rozwija się stopniowo.' },
    ],
    redFlags: [
      'Opadnięcie powieki, podwójne widzenie, zaburzenia połykania lub wyraźna asymetria — skontaktuj się niezwłocznie z kliniką (+48 510 432 361)',
      'Objawy reakcji alergicznej (rozległa pokrzywka, obrzęk, duszność)',
    ],
    faqs: [
      {
        q: 'Minęły 3 dni, a czoło nadal się rusza — czy preparat nie działa?',
        a: 'Spokojnie — toksyna botulinowa zaczyna działać zwykle między 3. a 5. dniem, a pełny efekt osiąga dopiero po 10–14 dniach.',
      },
      {
        q: 'Czy mogę latać samolotem po botoksie?',
        a: 'Dla pełnego bezpieczeństwa zalecamy odczekać minimum 24–48 godzin przed lotem samolotem.',
      },
    ],
    relatedHref: '/medycyna-estetyczna',
    relatedLabel: 'Strefa Medycyny Estetycznej',
  },
  {
    code: 'ZAL-E05',
    slug: 'zalecenia-po-mezoterapii-biostymulatorach-i-wypelniaczach',
    zone: 'estetyka',
    specialtySlug: 'medycyna-estetyczna',
    diagramType: 'estetyka-skin',
    badge: 'Medycyna Estetyczna · ZAL-E05 · Mezoterapia, stymulatory, HA',
    shortTitle: 'Mezoterapia, biostymulatory i wypełniacze HA',
    title: 'Zalecenia po mezoterapii igłowej, biostymulatorach tkankowych i wypełniaczach (HA)',
    subtitle:
      'Higiena po mikronakłuciach, wchłanianie grudek i obrzęku, picie min. 2 l wody dziennie oraz ważne zasady bezpieczeństwa po kwasie hialuronowym.',
    readTime: '4 min czytania · 4 etapy',
    diagramCaption:
      'Gojenie po zabiegach iniekcyjnych: sterylna pierwsza doba, wchłanianie depozytów i obrzęku oraz wiązanie wody przez preparat.',
    keyAlert:
      'Przez 24 godziny zachowaj absolutną czystość skóry (bez makijażu, dotykania twarzy i kontaktu ze zwierzętami), pij min. 2 litry wody dziennie i NIE masuj wypełniacza ani grudek, chyba że lekarz wyraźnie zaleci inaczej.',
    highlights: [
      'Bez makijażu i dotykania miejsc wkłucia przez 24 godziny',
      'Min. 2–2,5 l wody dziennie wzmacnia efekt nawilżenia i HA',
      'Nie masuj preparatu samodzielnie (chyba że zalecił lekarz)',
    ],
    sections: [
      {
        heading: '1. Pierwsze 24–48 godzin — sterylność i spokój',
        body: 'Drobne punkty wkłucia zamykają się szybko, ale w pierwszej dobie wymagają higieny jak każda drobna rana.',
        bullets: [
          'Przez 24 godziny nie nakładaj makijażu, nie dotykaj twarzy dłońmi ani telefonem, używaj jednorazowych ręczników, zmień poszewkę poduszki i unikaj kontaktu twarzy ze zwierzętami domowymi.',
          'Przez 48–72 godziny unikaj basenu, sauny, gorących kąpieli, solarium, alkoholu oraz intensywnego treningu.',
          'Po zabiegach w okolicy ust unikaj gorących napojów, ostrych potraw i całowania przez pierwsze 24 godziny.',
        ],
      },
      {
        heading: '2. Grudki, obrzęk i nawodnienie (tydzień 1–2)',
        body: 'Przejściowy obrzęk, drobne siniaki oraz wyczuwalne depozyty (grudki po mezoterapii lub stymulatorach) to naturalny etap integracji preparatu.',
        bullets: [
          'Wypijaj minimum 2–2,5 litra wody dziennie — kwas hialuronowy i biostymulatory potrzebują odpowiedniego nawodnienia dla optymalnego efektu.',
          'Nie uciskaj i nie masuj miejsc podania wypełniacza; przy wybranych stymulatorach kolagenu wykonuj delikatny masaż wyłącznie wtedy, gdy lekarz poinstruował Cię o konkretnym schemacie.',
          'Chroń ewentualne zasinienia filtrem SPF 50+ (zapobiega utrwaleniu przebarwień) i wstrzymaj się z zabiegami laserowymi/RF/stomatologicznymi przez ok. 2 tygodnie (po HA).',
        ],
      },
    ],
    steps: [
      {
        code: '01',
        label: 'Doba 1',
        title: 'Czysta skóra, brak makijażu i dużo wody',
        summary:
          'Świeża poszewka, delikatne mycie, krem łagodzący i min. 2 l wody. Drobne grudki po mezoterapii wchłaniają się zwykle w 1–3 dni.',
        keyTakeaway: 'Zero makijażu, alkoholu, sauny i dotykania wkłuć.',
        timing: '0–24 godziny',
      },
      {
        code: '02',
        label: 'Dni 2–5',
        title: 'Ustępowanie obrzęku i ewentualnych siniaków',
        summary:
          'Obrzęk (np. po modelowaniu ust lub okolicy oka) stopniowo schodzi. Śpij z głową lekko uniesioną na dodatkowej poduszce.',
        keyTakeaway: 'Nie oceniaj końcowej symetrii podczas utrzymującego się obrzęku.',
        timing: 'Faza wyciszenia',
      },
      {
        code: '03',
        label: 'Tygodnie 1–2',
        title: 'Integracja preparatu i ochrona UV',
        summary:
          'Kwas hialuronowy miękko układa się w tkankach, a biostymulator uruchamia przebudowę. Unikaj sauny, basenu i intensywnego ucisku.',
        keyTakeaway: 'Stosuj SPF 50+, szczególnie na miejsca po siniakach.',
        timing: 'Stabilizacja efektu',
      },
      {
        code: '04',
        label: 'Tygodnie 2–4',
        title: 'Kontrola efektu i plan kolejnej sesji',
        summary:
          'Po 2 tygodniach oceniamy finalny rezultat wypełniacza, a po 3–4 tygodniach realizujemy kolejną sesję serii biostymulacji/mezoterapii.',
        keyTakeaway: 'Dobre nawodnienie przedłuża efekt zabiegu.',
        timing: 'Ocena końcowa',
      },
    ],
    checklistTitle: 'Checklista po mezoterapii, biostymulatorach i HA',
    checklist: [
      { id: 'zal-e05-1', label: 'Bez makijażu i dotykania twarzy przez 24 godziny (świeża poszewka)', detail: 'Chroni punkty wkłuć przed zakażeniem.' },
      { id: 'zal-e05-2', label: 'Minimum 2–2,5 l wody dziennie w pierwszym tygodniu', detail: 'Wspiera wiązanie wody i regenerację tkankową.' },
      { id: 'zal-e05-3', label: 'Bez sauny, basenu, alkoholu i ciężkiego treningu przez 48–72 h', detail: 'Zmniejsza obrzęk i przyspiesza gojenie.' },
      { id: 'zal-e05-4', label: 'Bez samodzielnego masowania (chyba że lekarz zlecił schemat)', detail: 'Zapobiega przemieszczeniu preparatu.' },
    ],
    redFlags: [
      'PILNE po wypełniaczach HA: silny narastający ból, wyraźne zblednięcie lub marmurkowate zasinienie skóry, pęcherzyki albo zaburzenia widzenia — NATYCHMIASTOWY kontakt z lekarzem (+48 510 432 361)!',
      'Twarde, gorące, bolesne guzki, ropny wysięk, gorączka lub wysiew opryszczki',
    ],
    faqs: [
      {
        q: 'Po mezoterapii mam drobne grudki na skórze — kiedy znikną?',
        a: 'To depozyty preparatu podane śródskórnie; zazwyczaj całkowicie się wchłaniają w ciągu 24–72 godzin (przy gęstszych stymulatorach do kilku dni).',
      },
      {
        q: 'Czy mogę przyłożyć zimny okład na obrzęk po kwasie hialuronowym?',
        a: 'Można zastosować delikatny, chłodny (nie lodowaty!) kompres przez czystą, jałową gazę przez 5–10 minut — bez mocnego uciskania i bez bezpośredniego przykładania lodu.',
      },
    ],
    relatedHref: '/medycyna-estetyczna',
    relatedLabel: 'Strefa Medycyny Estetycznej',
  },
  {
    code: 'ZAL-E06',
    slug: 'zalecenia-po-modelowaniu-sylwetki-renasculpt',
    zone: 'estetyka',
    specialtySlug: 'medycyna-estetyczna',
    diagramType: 'vein-exercises',
    badge: 'Medycyna Estetyczna · ZAL-E06 · RenaSculpt',
    shortTitle: 'Modelowanie sylwetki RenaSculpt',
    title: 'Zalecenia po modelowaniu sylwetki RenaSculpt (HIFEM + EMS + RF)',
    subtitle:
      'Nawodnienie, podaż białka, regeneracja mięśni po supramaksymalnych skurczach HIFEM+RF oraz optymalny odstęp między sesjami w serii.',
    readTime: '3 min czytania · 4 etapy',
    diagramCaption:
      'Regeneracja po sesji RenaSculpt: nawodnienie dla metabolizmu tłuszczu i odbudowa włókien mięśniowych w 48 godzin.',
    keyAlert:
      'Po 30-minutowej sesji RenaSculpt wypij min. 2–2,5 litra wody w ciągu doby (wspiera metabolizm komórek tłuszczowych i regenerację mięśni) oraz daj stymulowanej partii mięśniowej 24–48 godzin odpoczynku bez ciężkiego treningu siłowego.',
    highlights: [
      'Brak okresu rekonwalescencji — powrót do dnia natychmiast',
      'Min. 2–2,5 l wody + pełnowartościowe białko wspiera efekt',
      'Przerwa 24–48 h od ciężkiego treningu tej samej partii mięśni',
    ],
    sections: [
      {
        heading: '1. Nawodnienie, odżywianie i regeneracja mięśni',
        body: 'Technologia HIFEM + EMS + RF wywołuje tysiące intensywnych skurczów mięśniowych i delikatne podgrzanie tkanki tłuszczowej — organizm pracuje podobnie jak po bardzo intensywnym treningu.',
        bullets: [
          'W dniu sesji oraz przez kolejne 2 dni wypijaj minimum 2–2,5 litra wody niegazowanej dziennie, aby wesprzeć drenaż limfatyczny i usuwanie produktów przemiany materii.',
          'Zjedz pełnowartościowy posiłek z dobrą porcją białka w ciągu 1–2 godzin po sesji — wspiera odbudowę i zagęszczenie włókien mięśniowych.',
          'Unikaj alkoholu przez 24–48 godzin po zabiegu (odwadnia organizm i obciąża wątrobę metabolizującą uwalniane lipidy).',
        ],
      },
      {
        heading: '2. Aktywność fizyczna i odstępy w serii',
        body: 'Łagodne uczucie zmęczenia mięśni lub delikatnych „zakwasów” w kolejnych 24–48 godzinach jest całkowicie fizjologiczne.',
        bullets: [
          'Spokojny spacer i rozciąganie są jak najbardziej wskazane od razu po sesji; ciężki trening siłowy tej samej partii (np. brzucha lub pośladków) odłóż na 24–48 godzin.',
          'Jeśli skóra jest lekko zaróżowiona po działaniu RF, unikaj gorącej sauny przez 24 godziny.',
          'Optymalna seria to zwykle 4–6 zabiegów wykonywanych co 2–5 dni — pełny efekt wzmocnienia mięśni i redukcji tkanki tłuszczowej rozwija się jeszcze przez 4–8 tygodni po zakończeniu serii.',
        ],
      },
    ],
    steps: [
      {
        code: '01',
        label: 'Doba 1',
        title: 'Intensywne nawodnienie i białkowy posiłek',
        summary:
          'Wypij min. 2–2,5 l wody, postaw na lekkostrawny posiłek z białkiem i zrezygnuj z alkoholu.',
        keyTakeaway: 'Lekkie ciepło skóry i uczucie pracy mięśni mijają szybko.',
        timing: '0–24 godziny po sesji',
      },
      {
        code: '02',
        label: 'Doba 2',
        title: 'Regeneracja mięśni i delikatny ruch',
        summary:
          'Możliwe łagodne uczucie zmęczenia mięśni jak po treningu. Spacer i rozciąganie wspierają regenerację.',
        keyTakeaway: 'Daj stymulowanej partii 24–48 h przerwy od ciężkiej siłowni.',
        timing: '24–48 godzin',
      },
      {
        code: '03',
        label: 'Seria 4–6 sesji',
        title: 'Regularne zabiegi co 2–5 dni',
        summary:
          'Utrzymanie stałego rytmu sesji buduje kumulatywne wzmocnienie mięśni i przebudowę tkanki tłuszczowej.',
        keyTakeaway: 'Stałe nawodnienie i sen przyspieszają rezultaty serii.',
        timing: '2–4 tygodnie serii',
      },
      {
        code: '04',
        label: 'Tygodnie 4–8',
        title: 'Utrwalenie wyrzeźbienia sylwetki',
        summary:
          'Efekt redukcji tkanki tłuszczowej po RF i zagęszczenia mięśni narasta jeszcze przez kilka tygodni po ostatnim zabiegu.',
        keyTakeaway: 'Aktywność fizyczna i sesje przypominające utrzymują efekt.',
        timing: 'Pełny rezultat',
      },
    ],
    checklistTitle: 'Checklista po sesji RenaSculpt',
    checklist: [
      { id: 'zal-e06-1', label: 'Wypite min. 2–2,5 l wody w dniu zabiegu i kolejnego dnia', detail: 'Wspiera drenaż i metabolizm tkanki tłuszczowej.' },
      { id: 'zal-e06-2', label: 'Posiłek z pełnowartościowym białkiem po sesji', detail: 'Dostarcza budulca do wzmocnienia mięśni.' },
      { id: 'zal-e06-3', label: 'Brak alkoholu i ciężkiego treningu tej samej partii przez 24–48 h', detail: 'Umożliwia pełną regenerację włókien mięśniowych.' },
      { id: 'zal-e06-4', label: 'Zaplanowana kolejna sesja z serii (co 2–5 dni)', detail: 'Regularność jest kluczowa dla pełnego efektu.' },
    ],
    redFlags: [
      'Silny, nietypowy ból mięśniowy z ciemnym zabarwieniem moczu lub rozległy obrzęk',
      'Pęcherze, bolesne zaczerwienienie skóry nieustępujące po 24 godzinach lub zawroty głowy',
    ],
    faqs: [
      {
        q: 'Czy po RenaSculpt muszę mieć silne zakwasy, żeby zabieg zadziałał?',
        a: 'Nie! Protokoły RenaSculpt obejmują fazę relaksacji i usuwania kwasu mlekowego, dzięki czemu efektywność skurczów jest bardzo wysoka przy minimalnych lub zerowych zakwasach.',
      },
      {
        q: 'Czy tego samego dnia mogę zrobić trening innej partii ciała?',
        a: 'Lekka aktywność lub trening innej partii są dopuszczalne, o ile czujesz się dobrze i pilnujesz odpowiedniego nawodnienia.',
      },
    ],
    relatedHref: '/renasculpt',
    relatedLabel: 'Zobacz strefę RenaSculpt',
  },
];

export function getPostOpProcedureBySlug(slug: string): PostOpProcedureArticle | undefined {
  return POST_OP_PROCEDURES.find((p) => p.slug === slug);
}

export function getPostOpProceduresByZone(zone: PostOpZone): PostOpProcedureArticle[] {
  return POST_OP_PROCEDURES.filter((p) => p.zone === zone);
}
