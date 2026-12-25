import type { SpecialtySlug } from '@/lib/specialtyBookingConfig';
import {
  POST_OP_PROCEDURES,
  type PostOpArticleSection,
} from '@/lib/postOpRecommendationsData';

export type GuideDiagramType =
  | 'lhp-laser'
  | 'filac-laser'
  | 'hemoroidy-stages'
  | 'checklist-habits'
  | 'evlt-vein'
  | 'clacs-cryo'
  | 'vein-exercises'
  | 'chirurgia-wound'
  | 'estetyka-skin';

export interface GuideStep {
  code: string;
  label: string;
  title: string;
  summary: string;
  keyTakeaway: string;
  timing: string;
}

export interface GuideChecklistItem {
  id: string;
  label: string;
  detail: string;
}

export interface GuideFaqItem {
  q: string;
  a: string;
}

export interface InteractiveGuide {
  slug: string;
  zone: 'proktologia' | 'flebologia' | 'chirurgia' | 'estetyka';
  specialtySlug: SpecialtySlug;
  tag: string;
  title: string;
  subtitle: string;
  readTime: string;
  diagramType: GuideDiagramType;
  diagramCaption: string;
  steps: GuideStep[];
  checklistTitle: string;
  checklist: GuideChecklistItem[];
  faqs: GuideFaqItem[];
  highlights: string[];
  isPostOpRecommendation?: boolean;
  procedureCode?: string;
  protectedReadOnly?: boolean;
  keyAlert?: string;
  sections?: PostOpArticleSection[];
  redFlags?: string[];
}

const BASE_INTERACTIVE_GUIDES: InteractiveGuide[] = [
  {
    slug: 'powrot-do-komfortu',
    zone: 'proktologia',
    specialtySlug: 'proktologia',
    tag: 'Proktologia · Przewodnik Interaktywny',
    title: 'Powrót do Komfortu — Kompletny Przewodnik Proktologiczny',
    subtitle:
      'Krok po kroku przez pierwszą konsultację, nowoczesne leczenie laserowe (LHP, FiLaC, SiLaC) oraz spokojny powrót do codziennej aktywności bez hospitalizacji.',
    readTime: 'Interaktywny schemat · 4 etapy',
    diagramType: 'lhp-laser',
    diagramCaption: 'Schemat drogi pacjenta i precyzyjnego działania wiązki laserowej od wewnątrz bez naruszania zwieraczy.',
    highlights: [
      'Brak lewatywy przed standardową wizytą',
      'Małoinwazyjna proktologia 1-dnia',
      'Wsparcie w aplikacji Bezpieczne gojenie',
    ],
    steps: [
      {
        code: '01',
        label: 'Pierwsza rozmowa',
        title: 'Spokojny wywiad i delikatna diagnostyka',
        summary:
          'Wizyta zaczyna się od rozmowy w cztery oczy, a badanie odbywa się w komfortowej pozycji bocznej z żelem znieczulającym. Lekarz tłumaczy każdy krok, zanim go wykona.',
        keyTakeaway: 'Nie trzeba wykonywać lewatywy — wystarczy zwykła higiena ciepłą wodą.',
        timing: '25–30 min w gabinecie',
      },
      {
        code: '02',
        label: 'Dobór metody',
        title: 'Leczenie zachowawcze lub laser 1-dnia',
        summary:
          'Wiele dolegliwości leczymy skutecznie zachowawczo. Gdy wskazany jest zabieg, stosujemy małoinwazyjne techniki oszczędzające śluzówkę i zwieracze (Barron, LHP, FiLaC, toksyna botulinowa).',
        keyTakeaway: 'Pełna informacja o planie leczenia i kosztach przed każdą decyzją.',
        timing: 'Indywidualna kwalifikacja',
      },
      {
        code: '03',
        label: 'Zabieg laserowy',
        title: 'Precyzyjne działanie od wewnątrz (LHP / FiLaC)',
        summary:
          'Cienki światłowód laserowy zamyka zmienione naczynia lub kanał przetoki od wewnątrz — bez klasycznego wycinania tkanek i bez długiej hospitalizacji.',
        keyTakeaway: 'Powrót do domu tego samego dnia po krótkiej obserwacji.',
        timing: '30–60 min ambulatoryjnie',
      },
      {
        code: '04',
        label: 'Bezpieczne gojenie',
        title: 'Spokojna rekonwalescencja w domu',
        summary:
          'Otrzymujesz proste zalecenia higieny, nawodnienia, miękkiego wypróżniania oraz dostęp do aplikacji Bezpieczne gojenie z dziennym harmonogramem kontroli.',
        keyTakeaway: 'Większość pacjentów wraca do pracy biurowej w 1–3 dni.',
        timing: 'Kontrola gojenia po 7–14 dniach',
      },
    ],
    checklistTitle: 'Interaktywna checklista przed pierwszą wizytą',
    checklist: [
      { id: 'pk-1', label: 'Zapisz główne objawy i czas ich trwania', detail: 'Np. krwawienie, ból przy wypróżnieniu, świąd, wyczuwalny guzek.' },
      { id: 'pk-2', label: 'Przygotuj listę przyjmowanych leków', detail: 'Szczególnie leki przeciwzakrzepowe, maści i czopki stosowane ostatnio.' },
      { id: 'pk-3', label: 'Zadbaj o zwykłą higienę (bez lewatywy)', detail: 'Wystarczy ciepły prysznic — samodzielne wlewki przed konsultacją nie są potrzebne.' },
      { id: 'pk-4', label: 'Zabierz wcześniejsze wyniki badań', detail: 'Np. kolonoskopia, morfologia krwi lub wypisy, jeśli je posiadasz.' },
    ],
    faqs: [
      {
        q: 'Czy badanie proktologiczne boli?',
        a: 'Badanie trwa kilkadziesiąt sekund, wykonywane jest z żelem znieczulającym w komfortowej pozycji na boku. Przy ostrym bólu lekarz ogranicza je do bezpiecznego minimum.',
      },
      {
        q: 'Kiedy mogę wrócić do prowadzenia samochodu i pracy?',
        a: 'Po konsultacji natychmiast, a po zabiegu laserowym (LHP) zazwyczaj już po 1–3 dniach w przypadku pracy biurowej.',
      },
    ],
  },
  {
    slug: 'hemoroidy-od-a-do-z',
    zone: 'proktologia',
    specialtySlug: 'proktologia',
    tag: 'Proktologia · Interaktywna Infografika',
    title: 'Hemoroidy od A do Z — Interaktywny Schemat Stopni i Metod',
    subtitle:
      'Kliknij stopień zaawansowania (I–IV), aby zobaczyć mechanizm powstawania, typowe objawy oraz optymalną metodę leczenia.',
    readTime: 'Schemat 4 stopni · I–IV',
    diagramType: 'hemoroidy-stages',
    diagramCaption: 'Interaktywna wizualizacja stopni choroby hemoroidalnej (I°–IV°) i dopasowanej metody terapii.',
    highlights: [
      'Przejrzyste rozróżnienie stopni I°–IV°',
      'Porównanie: leczenie zachowawcze, Barron i laser LHP',
      'Ochrona błony śluzowej i mięśni zwieraczy',
    ],
    steps: [
      {
        code: 'I°',
        label: 'Stopień I',
        title: 'Powiększone sploty bez wypadania na zewnątrz',
        summary:
          'Guzki pozostają wewnątrz kanału odbytu. Najczęstszym objawem jest bezbolesna jasnoczerwona krew na papierze oraz okresowy świąd lub wilgoć.',
        keyTakeaway: 'Leczenie: zmiana nawyków, błonnik, woda i celowana farmakoterapia.',
        timing: 'Leczenie zachowawcze',
      },
      {
        code: 'II°',
        label: 'Stopień II',
        title: 'Wypadanie przy parciu i samoistny powrót',
        summary:
          'Podczas wypróżniania guzki wysuwają się na zewnątrz, ale po chwili same cofają się do kanału odbytu. Często towarzyszy uczucie niepełnego wypróżnienia.',
        keyTakeaway: 'Leczenie: bezbolesne gumkowanie metodą Barrona lub laser LHP.',
        timing: 'Zabieg ambulatoryjny 20–30 min',
      },
      {
        code: 'III°',
        label: 'Stopień III',
        title: 'Wypadanie wymagające ręcznego odprowadzenia',
        summary:
          'Guzki wysuwają się przy wypróżnianiu lub wysiłku fizycznym i nie cofają się samoistnie — wymagają delikatnego odprowadzenia palcem.',
        keyTakeaway: 'Złoty standard małoinwazyjny: laserowa hemoroidoplastyka LHP.',
        timing: 'Chirurgia 1 dnia · 45 min',
      },
      {
        code: 'IV°',
        label: 'Stopień IV',
        title: 'Guzki stale na zewnątrz z ryzykiem zakrzepu',
        summary:
          'Zaawansowane wypadanie nieodprowadzalne, często z towarzyszącymi fałdami brzeżnymi lub bolesnym obrzękiem zapalnym.',
        keyTakeaway: 'Indywidualnie planowany zabieg łączony (laser LHP + plastyka) z opieką pozabiegową.',
        timing: 'Kwalifikacja chirurgiczna',
      },
    ],
    checklistTitle: 'Sprawdź swoje objawy hemoroidalne',
    checklist: [
      { id: 'hz-1', label: 'Jasnoczerwona krew po wypróżnieniu', detail: 'Najczęstszy sygnał wczesnych hemoroidów — zawsze wymaga potwierdzenia przez lekarza.' },
      { id: 'hz-2', label: 'Uczucie niepełnego wypróżnienia lub ucisku', detail: 'Typowe przy powiększeniu splotów II°–III°.' },
      { id: 'hz-3', label: 'Świąd, pieczenie lub ślady wilgoci na bieliźnie', detail: 'Często wynika z podrażnienia okolicy okołoodbytniczej.' },
      { id: 'hz-4', label: 'Wyczuwalny miękki lub tkliwy guzek po toalecie', detail: 'Pozwala precyzyjnie ocenić stopień zaawansowania podczas konsultacji.' },
    ],
    faqs: [
      {
        q: 'Czy laserowe leczenie hemoroidów (LHP) niszczy śluzówkę?',
        a: 'Nie — energia lasera jest podawana od wewnątrz guzka przez mikronakłucie 2 mm, dzięki czemu śluzówka i zwieracze pozostają nienaruszone.',
      },
      {
        q: 'Czy hemoroidy mogą nawracać po zabiegu?',
        a: 'Trwałość efektu jest bardzo wysoka, szczególnie gdy połączysz zabieg z prawidłowymi nawykami wypróżniania (woda, ruch, brak długiego siedzenia w toalecie).',
      },
    ],
  },
  {
    slug: 'hemoroidy-lekarz-odpowiada',
    zone: 'proktologia',
    specialtySlug: 'proktologia',
    tag: 'Proktologia · Lekarz Odpowiada',
    title: 'Hemoroidy — Lekarz Odpowiada na Najczęstsze Pytania',
    subtitle:
      'Konkretne, spokojne odpowiedzi dr. Jana Bujoka na pytania, które pacjenci najczęściej krępują się zadać przed wizytą.',
    readTime: 'Interaktywne Q&A · 4 filary',
    diagramType: 'lhp-laser',
    diagramCaption: 'Znieczulenie wiedzą — im lepiej rozumiesz przyczyny objawów, tym mniejszy stres przed konsultacją.',
    highlights: [
      'Bez medycznego żargonu i bez oceniania',
      'Rozróżnienie hemoroidów i szczeliny odbytu',
      'Jasne zasady przygotowania i gojenia',
    ],
    steps: [
      {
        code: '01',
        label: 'Ból vs krew',
        title: 'Hemoroidy zazwyczaj nie bolą — ból to często szczelina',
        summary:
          'Silny, piekący ból w trakcie i po wypróżnieniu częściej wskazuje na szczelinę odbytu lub ostry zakrzep brzeżny niż na przewlekłe hemoroidy.',
        keyTakeaway: 'Dokładna diagnoza chroni przed nieskutecznym stosowaniem przypadkowych maści.',
        timing: 'Rozpoznanie w 15 minut',
      },
      {
        code: '02',
        label: 'Maści z apteki',
        title: 'Kiedy leki bez recepty tylko maskują problem?',
        summary:
          'Maści łagodzą przejściowe podrażnienie, ale nie likwidują przyczyny krwawienia ani wypadających splotów żylnych. Przewlekłe stosowanie sterydów może wręcz ścieńczać skórę.',
        keyTakeaway: 'Jeśli objawy wracają po 7–10 dniach, warto je spokojnie zbadać.',
        timing: 'Bezpieczna farmakoterapia',
      },
      {
        code: '03',
        label: 'Ciąża i poród',
        title: 'Bezpieczna proktologia dla kobiet w ciąży i po porodzie',
        summary:
          'Wzrost ciśnienia żylnego w ciąży sprzyja hemoroidom i szczelinom. Dobieramy wyłącznie bezpieczne postępowanie zachowawcze oraz terminy ewentualnego leczenia po połogu.',
        keyTakeaway: 'Szybka ulga bez ryzyka dla mamy i dziecka.',
        timing: 'Indywidualny plan opieki',
      },
      {
        code: '04',
        label: 'Kierowcy i biuro',
        title: 'Jak siedzący tryb życia wpływa na krążenie w miednicy?',
        summary:
          'Wielogodzinne siedzenie bez przerw oraz wstrzymywanie wypróżnień zwiększają zastój żylny. Proste mikro-przerwy co 60 minut realnie zmniejszają objawy.',
        keyTakeaway: 'Połącz aktywność z nawodnieniem 2–2,5 l wody dziennie.',
        timing: 'Codzienna profilaktyka',
      },
    ],
    checklistTitle: 'Szybki test — kiedy umówić konsultację?',
    checklist: [
      { id: 'hl-1', label: 'Krwawienie powtórzyło się więcej niż raz', detail: 'Każde nawracające krwawienie wymaga wykluczenia innych przyczyn w kanale odbytu.' },
      { id: 'hl-2', label: 'Ból utrzymuje się godzinami po toalecie', detail: 'Częsty objaw szczeliny odbytu, którą można skutecznie i łagodnie wyleczyć.' },
      { id: 'hl-3', label: 'Maści z apteki przynoszą tylko krótką ulgę', detail: 'Znak, że potrzebna jest celowana diagnoza zamiast prób i błędów.' },
    ],
    faqs: [
      {
        q: 'Czy przed wizytą trzeba się depilować?',
        a: 'Nie, depilacja okolic intymnych nie jest wymagana ani przed badaniem, ani przed standardową konsultacją.',
      },
      {
        q: 'Czy od razu podczas pierwszej wizyty muszę mieć zabieg?',
        a: 'Nigdy nic nie dzieje się bez Twojej pełnej zgody. Pierwsza wizyta służy spokojnej diagnozie i przedstawieniu opcji leczenia.',
      },
    ],
  },
  {
    slug: 'filac-przetoka-laser',
    zone: 'proktologia',
    specialtySlug: 'proktologia',
    tag: 'Proktologia · Interaktywny Schemat FiLaC',
    title: 'FiLaC — Interaktywny Przewodnik Laserowego Zamykania Przetok',
    subtitle:
      'Zobacz jak włókno radialne 360° zamyka kanał przetoki okołoodbytniczej od środka przy pełnej ochronie mięśni zwieraczy.',
    readTime: 'Schemat FiLaC 360° · 4 etapy',
    diagramType: 'filac-laser',
    diagramCaption: 'Wizualizacja równomiernej emisji radialnej 360° wzdłuż kanału przetoki bez przecinania zwieraczy.',
    highlights: [
      'Pełna ochrona mięśni zwieraczy odbytu',
      'Brak rozległych ran pooperacyjnych',
      'Możliwość powrotu do domu tego samego dnia',
    ],
    steps: [
      {
        code: '01',
        label: 'Mapowanie kanału',
        title: 'Precyzyjna ocena przebiegu przetoki',
        summary:
          'Ustalamy dokładne ujście wewnętrzne i zewnętrzne oraz relację kanału do mięśni zwieraczy (w razie potrzeby z USG transrektalnym lub MRI miednicy).',
        keyTakeaway: 'Dokładna mapa przetoki to podstawa bezpieczeństwa zwieraczy.',
        timing: 'Kwalifikacja przedzabiegowa',
      },
      {
        code: '02',
        label: 'Oczyszczenie',
        title: 'Delikatne przygotowanie światła przetoki',
        summary:
          'Kanał przetoki jest oczyszczany ze zmienionej tkanki zapalnej, a ujście wewnętrzne zabezpieczane tak, aby stworzyć idealne warunki do obkurczenia.',
        keyTakeaway: 'Minimalny uraz otaczających zdrowych tkanek.',
        timing: 'Etap przygotowawczy',
      },
      {
        code: '03',
        label: 'Emisja 360°',
        title: 'Wycofywanie włókna radialnego FiLaC',
        summary:
          'Cienki światłowód emitujący energię dookólnie (360°) jest płynnie wycofywany wzdłuż kanału, termicznie obkurczając i trwale zamykając jego światło od wewnątrz.',
        keyTakeaway: 'Zero cięcia mięśni zwieraczy — pełne zachowanie funkcji kontynencji.',
        timing: 'Procedura ok. 45–60 min',
      },
      {
        code: '04',
        label: 'Kontrola gojenia',
        title: 'Spokojne zamykanie się kanału i opieka',
        summary:
          'Przez pierwsze tygodnie może utrzymywać się niewielkie sączenie surowicze — to naturalny element gojenia. Kontrolujemy postęp w gabinecie oraz przez aplikację Bezpieczne gojenie.',
        keyTakeaway: 'Przejrzyste zalecenia higieny i szybki kontakt z zespołem.',
        timing: 'Kontrole gojenia',
      },
    ],
    checklistTitle: 'Checklista przed zabiegiem FiLaC',
    checklist: [
      { id: 'fl-1', label: 'Wykonane zalecane badania kwalifikacyjne', detail: 'Morfologia, układ krzepnięcia lub MRI, jeśli zlecił je lekarz.' },
      { id: 'fl-2', label: 'Omówienie leków przeciwzakrzepowych', detail: 'Ustal z lekarzem ewentualną modyfikację dawkowania przed zabiegiem.' },
      { id: 'fl-3', label: 'Zaplanowany spokojny powrót do domu', detail: 'Warto zorganizować transport po procedurze w trybie 1 dnia.' },
      { id: 'fl-4', label: 'Dostęp do aplikacji Bezpieczne gojenie', detail: 'Harmonogram higieny i kontroli rany przez kolejne dni po zabiegu.' },
    ],
    faqs: [
      {
        q: 'Dlaczego nie należy odkładać leczenia przetoki?',
        a: 'Nieleczona przetoka nie goi się samoistnie — z czasem może tworzyć rozgałęzienia i nawracające bolesne ropnie okołoodbytnicze.',
      },
      {
        q: 'Czy zabieg FiLaC wymaga pobytu w szpitalu?',
        a: 'Nie — wykonujemy go w trybie chirurgii jednego dnia, z wypisem do domu tego samego dnia.',
      },
    ],
  },
  {
    slug: 'checklista-profilaktyka-hemoroidow',
    zone: 'proktologia',
    specialtySlug: 'proktologia',
    tag: 'Proktologia · Interaktywna Checklista',
    title: 'Interaktywna Checklista Profilaktyki Hemoroidów',
    subtitle:
      'Odznaczaj codzienne nawyki potwierdzone badaniami klinicznymi — zobacz swój wynik profilaktyki w czasie rzeczywistym.',
    readTime: 'Checklista interaktywna · 6 nawyków',
    diagramType: 'checklist-habits',
    diagramCaption: 'Cztery filary zdrowych wypróżnień wg medycyny opartej na faktach: woda, błonnik, pozycja i ruch.',
    highlights: [
      'Zasada 3 minut w toalecie (bez telefonu)',
      'Prawidłowa pozycja z podnóżkiem pod stopy',
      'Mądre nawodnienie + stopniowy błonnik',
    ],
    steps: [
      {
        code: '01',
        label: 'Zasada 3 minut',
        title: 'Toaleta bez smartfona i bez silnego parcia',
        summary:
          'Długie siedzenie na sedesie powoduje grawitacyjny zastój krwi w splotach hemoroidalnych. Ogranicz czas wizyty do 3–5 minut i reaguj na naturalną potrzebę.',
        keyTakeaway: 'Krótszy czas w toalecie = natychmiast mniejsze ciśnienie w splotach żylnych.',
        timing: 'Codzienny nawyk',
      },
      {
        code: '02',
        label: 'Podnóżek 35°',
        title: 'Naturalny kąt wypróżniania (kolana wyżej niż biodra)',
        summary:
          'Ustawienie niskiego stołeczka pod stopy rozluźnia mięsień łonowo-odbytniczy i prostuje końcowy odcinek jelita, eliminując potrzebę parcia.',
        keyTakeaway: 'Prosta zmiana ergonomii chroni przed szczeliną i hemoroidami.',
        timing: 'Każda wizyta w toalecie',
      },
      {
        code: '03',
        label: 'Woda i błonnik',
        title: '25–30 g błonnika zawsze z odpowiednią ilością wody',
        summary:
          'Błonnik bez wody potrafi nasilić zaparcie! Zwiększaj go stopniowo (warzywa, owies, babka jajowata) razem z minimum 2 l płynów dziennie.',
        keyTakeaway: 'Miękki, uformowany stolec to najlepsza ochrona śluzówki.',
        timing: 'Każdy posiłek',
      },
      {
        code: '04',
        label: 'Higiena wodą',
        title: 'Ciepła woda zamiast szorstkiego papieru i chusteczek z alkoholem',
        summary:
          'Podmywanie letnią wodą i delikatne osuszanie miękkim ręcznikiem zapobiega mikropęknięciom naskórka i uporczywemu świądowi.',
        keyTakeaway: 'Unikaj perfumowanych chusteczek nawilżanych przy wrażliwej skórze.',
        timing: 'Po wypróżnieniu',
      },
    ],
    checklistTitle: 'Twój dzienny plan profilaktyki (kliknij, aby odhaczyć)',
    checklist: [
      { id: 'ch-1', label: 'Wypijam minimum 2 litry wody w ciągu dnia', detail: 'Pierwsza szklanka ciepłej wody rano pobudza naturalny odruch jelitowy.' },
      { id: 'ch-2', label: 'Nie zabieram telefonu do toalety (max 3–5 min)', detail: 'Chroni naczynia odbytu przed przewlekłym zastojem żylnym.' },
      { id: 'ch-3', label: 'Stosuję podnóżek pod stopy przy wypróżnianiu', detail: 'Rozluźnia pętlę mięśniową bez konieczności silnego parcia.' },
      { id: 'ch-4', label: 'Wstaję od biurka na 3 minuty ruchu co godzinę', detail: 'Krótki spacer uruchamia krążenie w miednicy mniejszej.' },
      { id: 'ch-5', label: 'Dodaję porcję warzyw lub błonnika do posiłków', detail: 'Wspiera mikrobiotę jelitową i regularny rytm wypróżnień.' },
      { id: 'ch-6', label: 'Dbam o delikatną higienę ciepłą wodą', detail: 'Chroni barierę naskórka przed otarciami i pieczeniem.' },
    ],
    faqs: [
      {
        q: 'Czy sama dieta wystarczy, gdy hemoroidy już wypadają?',
        a: 'Dieta i nawyki zawsze zmniejszają dolegliwości i ryzyko nawrotu, ale przy stopniu II°–IV° warto dodatkowo dobrać leczenie zabiegowe z lekarzem.',
      },
    ],
  },
  {
    slug: 'zrodla-ebm-proktologia',
    zone: 'proktologia',
    specialtySlug: 'proktologia',
    tag: 'Proktologia · Medycyna Oparta na Faktach',
    title: 'Źródła Naukowe i Wytyczne w Proktologii',
    subtitle:
      'Przejrzyste zestawienie międzynarodowych towarzystw naukowych i standardów klinicznych, na których opieramy diagnostykę i leczenie w BM Clinic.',
    readTime: 'Standardy kliniczne · 4 filary',
    diagramType: 'checklist-habits',
    diagramCaption: 'Każda procedura w BM Clinic bazuje na aktualnych wytycznych europejskich (ESCP) i amerykańskich (ASCRS).',
    highlights: [
      'Wytyczne ESCP (European Society of Coloproctology)',
      'Standardy ASCRS (American Society of Colon & Rectal Surgeons)',
      'Bezpieczeństwo laserów diodowych 1470 nm (LHP / FiLaC)',
    ],
    steps: [
      {
        code: '01',
        label: 'ESCP & ASCRS',
        title: 'Wytyczne leczenia choroby hemoroidalnej',
        summary:
          'Europejskie i amerykańskie rekomendacje wskazują na stopniowane leczenie: od modyfikacji diety i błonnika, przez gumkowanie (RBL), po techniki oszczędzające śluzówkę jak LHP.',
        keyTakeaway: 'Ograniczenie bólu pooperacyjnego przy zachowaniu wysokiej skuteczności.',
        timing: 'Wytyczne kliniczne',
      },
      {
        code: '02',
        label: 'Szczelina odbytu',
        title: 'Rola toksyny botulinowej i leczenia celowanego',
        summary:
          'Badania potwierdzają, że chemiczna sfinkterotomia (toksyna botulinowa) pozwala zagoić przewlekłą szczelinę bez trwałego nacinania zwieracza wewnętrznego.',
        keyTakeaway: 'Skuteczna ochrona przed ryzykiem nietrzymania po klasycznej operacji.',
        timing: 'Standard kliniczny',
      },
      {
        code: '03',
        label: 'Laser 1470 nm',
        title: 'Oszczędzanie zwieraczy w przetokach (FiLaC)',
        summary:
          'Wielośrodkowe publikacje potwierdzają wysokie bezpieczeństwo metody FiLaC w zachowaniu funkcji zwieraczy dzięki kontrolowanej penetracji wiązki radialnej 1470 nm.',
        keyTakeaway: 'Priorytetem jest anatomia i bezpieczeństwo pacjenta.',
        timing: 'Technologia 1470 nm',
      },
      {
        code: '04',
        label: 'Mikrobiota',
        title: 'Rola błonnika rozpuszczalnego i nawodnienia',
        summary:
          'Metaanalizy Cochrane potwierdzają, że suplementacja błonnikiem rozpuszczalnym (np. łuska babki jajowatej) istotnie zmniejsza krwawienie i objawy hemoroidalne.',
        keyTakeaway: 'Prosta, udowodniona baza każdej terapii proktologicznej.',
        timing: 'Dowody metaanaliz',
      },
    ],
    checklistTitle: 'Standardy jakości, które sprawdzisz na wizycie',
    checklist: [
      { id: 'ebm-1', label: 'Rozpoznanie poparte badaniem i wywiadem', detail: 'Nigdy nie kwalifikujemy do zabiegu bez rzetelnej diagnostyki.' },
      { id: 'ebm-2', label: 'Omówienie metod alternatywnych i kosztów', detail: 'Znasz zalety i ograniczenia każdej opcji przed podjęciem decyzji.' },
      { id: 'ebm-3', label: 'Zaplanowany harmonogram kontroli po zabiegu', detail: 'Pełne prowadzenie gojenia aż do pełnego komfortu.' },
    ],
    faqs: [
      {
        q: 'Dlaczego w BM Clinic stosujemy laser 1470 nm?',
        a: 'Długość fali 1470 nm jest silnie pochłaniana przez wodę w ścianie naczynia, co pozwala działać płytko, precyzyjnie i z mniejszym odczynem cieplnym w sąsiednich tkankach.',
      },
    ],
  },
  {
    slug: 'clacs-pajaczki-naczyniowe',
    zone: 'flebologia',
    specialtySlug: 'flebologia',
    tag: 'Flebologia · Interaktywny Przewodnik CLaCS',
    title: 'CLaCS i Pajączki Naczyniowe — Interaktywny Przewodnik',
    subtitle:
      'Poznaj synergię lasera przezskórnego, skleroterapii, wizualizacji żył w podczerwieni oraz chłodzenia powietrzem Cryo.',
    readTime: 'Schemat CLaCS · 4 etapy',
    diagramType: 'clacs-cryo',
    diagramCaption: 'Schemat 4-elementowej metody CLaCS: lokalizacja żyły odżywczej → chłodzenie Cryo → laser → mikroskleroterapia.',
    highlights: [
      'Leczy pajączki razem z ukrytą żyłą odżywczą',
      'Komfort dzięki ciągłemu chłodzeniu skóry',
      'Bez wyłączenia z codziennej aktywności',
    ],
    steps: [
      {
        code: '01',
        label: 'USG Doppler',
        title: 'Zawsze najpierw sprawdzamy żyły głębokie i pnie',
        summary:
          'Pajączki na skórze bywają jedynie „wierzchołkiem góry lodowej”. Badanie USG Doppler pozwala upewnić się, że nie ma głębszej niewydolności wymagającej leczenia w pierwszej kolejności.',
        keyTakeaway: 'Trwały efekt estetyczny wymaga najpierw zdrowej hemodynamiki żył.',
        timing: 'Diagnostyka na wizycie',
      },
      {
        code: '02',
        label: 'Podczerwień',
        title: 'Mapowanie żył odżywczych pod powierzchnią skóry',
        summary:
          'W świetle podczerwonym uwidaczniamy głębsze drobne żyły zasilające siatkę pajączków, które są niewidoczne gołym okiem.',
        keyTakeaway: 'Zamknięcie naczynia zasilającego zapobiega szybkim nawrotom.',
        timing: 'Precyzyjna nawigacja',
      },
      {
        code: '03',
        label: 'Cryo + Laser',
        title: 'Chłodzenie skóry i impuls lasera naczyniowego',
        summary:
          'Strumień chłodnego powietrza znieczula skórę i chroni naskórek, a selektywny impuls lasera obkurcza ścianę poszerzonego naczynka.',
        keyTakeaway: 'Znacznie wyższy komfort zabiegu i bezpieczeństwo skóry.',
        timing: '30–45 min w gabinecie',
      },
      {
        code: '04',
        label: 'Skleroterapia',
        title: 'Domknięcie naczynia i spokojne wchłanianie',
        summary:
          'Uzupełniające podanie delikatnego preparatu (skleroterapia) zamyka naczynie od środka. Przez kolejne tygodnie organizm naturalnie wchłania zamknięte pajączki.',
        keyTakeaway: 'Po zabiegu zalecany jest spacer i ochrona przed słońcem SPF 50+.',
        timing: 'Efekt narasta 3–8 tyg.',
      },
    ],
    checklistTitle: 'Checklista przed zabiegiem CLaCS / zamykania naczynek',
    checklist: [
      { id: 'cl-1', label: 'Brak świeżej opalenizny na nogach (min. 3–4 tyg.)', detail: 'Opalona skóra zwiększa ryzyko podrażnienia przy pracy laserem.' },
      { id: 'cl-2', label: 'Bez samoopalaczy i balsamów rozświetlających w dniu wizyty', detail: 'Skóra przed zabiegiem powinna być czysta i sucha.' },
      { id: 'cl-3', label: 'Wygodne, luźne spodnie lub spódnica na powrót', detail: 'Komfort po zabiegu i łatwy spacer bezpośrednio po wyjściu z kliniki.' },
      { id: 'cl-4', label: 'Zaplanowany 20–30 minutowy spacer po zabiegu', detail: 'Ruch mięśni łydki wspiera prawidłowy przepływ krwi w żyłach głębokich.' },
    ],
    faqs: [
      {
        q: 'Ile zabiegów potrzeba, aby usunąć pajączki na nogach?',
        a: 'Zależnie od rozległości siatki naczynek zazwyczaj planujemy 1–3 sesje w odstępach 4–6 tygodni.',
      },
      {
        q: 'Czy po CLaCS muszę nosić pończochy uciskowe?',
        a: 'Często kompresjoterapia nie jest konieczna lub zalecana jest tylko krótkotrwale — lekarz precyzyjnie określa to po ocenie naczyń.',
      },
    ],
  },
  {
    slug: 'evlt-laserowe-leczenie-zylakow',
    zone: 'flebologia',
    specialtySlug: 'flebologia',
    tag: 'Flebologia · Interaktywny Schemat EVLT',
    title: 'EVLT / EVLA — Interaktywny Schemat Laserowego Leczenia Żylaków',
    subtitle:
      'Zobacz krok po kroku, jak wewnątrzżylny laser pod kontrolą USG zamyka niewydolny pień żylny bez cięcia w pachwinie i bez szpitala.',
    readTime: 'Schemat EVLT · 4 etapy',
    diagramType: 'evlt-vein',
    diagramCaption: 'Animowany przekrój żyły: wprowadzenie światłowodu pod kontrolą USG i zamknięcie niewydolnego pnia od środka.',
    highlights: [
      'Znieczulenie miejscowe (tumescencyjne) bez narkozy',
      '100% kontrola obrazu USG przez cały zabieg',
      'Wstajesz i spacerujesz bezpośrednio po zabiegu',
    ],
    steps: [
      {
        code: '01',
        label: 'Mapa USG',
        title: 'Precyzyjne mapowanie żył w pozycji stojącej',
        summary:
          'Bezpośrednio przed zabiegiem lekarz zaznacza na skórze przebieg niewydolnej żyły odpiszczelowej lub odstrzałkowej oraz punktów refluksu pod kontrolą USG Doppler.',
        keyTakeaway: 'Każdy milimetr przebiegu żyły jest dokładnie zaplanowany.',
        timing: '10 min przed zabiegiem',
      },
      {
        code: '02',
        label: 'Znieczulenie',
        title: 'Osłona tumescencyjna wokół żyły',
        summary:
          'Przez jedno drobne wkłucie wprowadzamy cienki światłowód laserowy, a wokół żyły podajemy znieczulenie miejscowe, które jednocześnie znosi ból i chroni otaczające tkanki.',
        keyTakeaway: 'Bez znieczulenia ogólnego i bez cięcia chirurgicznego w pachwinie.',
        timing: 'Pełny komfort bólowy',
      },
      {
        code: '03',
        label: 'Ablacja 360°',
        title: 'Równomierne zamknięcie niewydolnej żyły',
        summary:
          'Podczas powolnego wycofywania włókna laserowego ściana chorej żyły obkurcza się i zamyka od wewnątrz, a krew natychmiast przejmuje zdrowy układ żył głębokich.',
        keyTakeaway: 'Zatrzymanie refluksu żylnego u samego źródła.',
        timing: '45–60 min w gabinecie',
      },
      {
        code: '04',
        label: 'Spacer i ucisk',
        title: 'Pończocha uciskowa i natychmiastowy spacer',
        summary:
          'Zaraz po zabiegu zakładamy dobraną pończochę uciskową II klasy i zalecamy 30-minutowy spokojny spacer. Do codziennych czynności wracasz zwykle kolejnego dnia.',
        keyTakeaway: 'Szybki powrót do codzienności i kontrola USG Doppler po 7–14 dniach.',
        timing: 'Powrót do domu tego samego dnia',
      },
    ],
    checklistTitle: 'Checklista przygotowania do zabiegu EVLT',
    checklist: [
      { id: 'ev-1', label: 'Aktualny wynik badania USG Doppler żył', detail: 'Wykonywane u nas podczas konsultacji kwalifikacyjnej.' },
      { id: 'ev-2', label: 'Dobrana pończocha uciskowa II klasy kompresji', detail: 'Pomagamy w dokładnym doborze rozmiaru przed dniem zabiegu.' },
      { id: 'ev-3', label: 'Lekki posiłek i dobre nawodnienie w dniu zabiegu', detail: 'Nie musisz być na czczo przy znieczuleniu miejscowym.' },
      { id: 'ev-4', label: 'Wygodne buty i luźne spodnie na spacer po wyjściu', detail: 'Bezpośrednio po zabiegu zalecamy spokojny marsz przez ok. 30 minut.' },
    ],
    faqs: [
      {
        q: 'Co dzieje się z krążeniem po zamknięciu chorej żyły?',
        a: 'Niewydolna żyła powierzchowna cofała krew w dół, obciążając nogę. Po jej zamknięciu krążenie poprawia się, bo krew wraca sprawnie zdrowymi żyłami głębokimi.',
      },
      {
        q: 'Czy po EVLT zostają blizny?',
        a: 'Zabieg wykonuje się przez pojedyncze mikronakłucie igłą — nie wymaga zakładania szwów i po wygojeniu nie pozostawia widocznych blizn.',
      },
    ],
  },
  {
    slug: 'cwiczenia-profilaktyka-zylakow',
    zone: 'flebologia',
    specialtySlug: 'flebologia',
    tag: 'Flebologia · Interaktywny Trening Pompy Łydkowej',
    title: 'Ćwiczenia i Profilaktyka Żylaków — Interaktywna Karta Ruchu',
    subtitle:
      'Prosty, 5-minutowy zestaw ćwiczeń uruchamiający pompę mięśniową łydki w pracy przy biurku, w podróży i wieczorem w domu.',
    readTime: 'Interaktywne ćwiczenia · 4 kroki',
    diagramType: 'vein-exercises',
    diagramCaption: 'Mechanizm pompy mięśniowej łydki: rytmiczny skurcz mięśni wypycha krew żylną ku górze przez sprawne zastawki.',
    highlights: [
      'Zmniejsza wieczorne obrzęki i ciężkość nóg',
      'Do wykonania nawet w pracy przy biurku',
      'Idealne wsparcie po zabiegach EVLT i skleroterapii',
    ],
    steps: [
      {
        code: '01',
        label: 'Wspięcia na palce',
        title: '20 powolnych wspięć na palce i opadnięć na pięty',
        summary:
          'Stań stabilnie (możesz oprzeć dłoń o biurko), unieś pięty wysoko na 2 sekundy i powoli opuść. Poczujesz wyraźną pracę mięśni łydek pompujących krew w górę.',
        keyTakeaway: 'Najprostsze i najskuteczniejsze ćwiczenie przeciw obrzękom.',
        timing: '2× dziennie · 60 sekund',
      },
      {
        code: '02',
        label: 'Krążenia stóp',
        title: 'Krążenia w stawach skokowych w pozycji siedzącej',
        summary:
          'Pod biurkiem lub w samolocie wykonuj obszerne krążenia stopami: 15 powtórzeń w prawo i 15 w lewo, a następnie naprzemienne przyciąganie palców do piszczeli.',
        keyTakeaway: 'Przerywa zastój krwi podczas wielogodzinnego siedzenia.',
        timing: 'Co 60–90 minut pracy',
      },
      {
        code: '03',
        label: 'Uniesienie nóg',
        title: 'Wieczorny odpoczynek z nogami powyżej poziomu serca',
        summary:
          'Połóż się na 10–15 minut z łydkami opartymi na poduszkach ok. 15–20 cm wyżej niż tułów. Grawitacja naturalnie odciąża naczynia i redukuje obrzęk kostek.',
        keyTakeaway: 'Uzupełnij chłodnym prysznicem nóg kierowanym od kostek ku udom.',
        timing: '10–15 min wieczorem',
      },
      {
        code: '04',
        label: 'Rytm spaceru',
        title: 'Codzienny żwawy marsz 30 minut i unikanie przegrzewania',
        summary:
          'Regularny spacer, pływanie lub jazda na rowerze wzmacniają zastawki żylne. Unikaj długich gorących kąpieli, sauny i zakładania nogi na nogę.',
        keyTakeaway: 'Konsekwentny codzienny ruch bije na głowę sporadyczne intensywne treningi.',
        timing: '30 min dziennie',
      },
    ],
    checklistTitle: 'Dzisiejszy trening dla lekkich nóg',
    checklist: [
      { id: 'cw-1', label: 'Wykonałem/am 20 wspięć na palce', detail: 'Pobudza pompę mięśniową łydek w mniej niż minutę.' },
      { id: 'cw-2', label: 'Zrobiłem/am serię krążeń stóp przy biurku', detail: 'Chroni kostki przed wieczornym obrzękiem.' },
      { id: 'cw-3', label: 'Minimum 30 minut spaceru lub aktywnego ruchu', detail: 'Poprawia powrót żylny w całych kończynach dolnych.' },
      { id: 'cw-4', label: 'Chłodny prysznic nóg od kostek w górę', detail: 'Obkurcza powierzchowne naczynia i przynosi szybką ulgę.' },
    ],
    faqs: [
      {
        q: 'Czy ćwiczenia usuną już istniejące duże żylaki?',
        a: 'Ćwiczenia świetnie łagodzą objawy i spowalniają postęp choroby, natomiast uszkodzonej zastawki nie cofną — wtedy warto wykonać USG Doppler i zaplanować leczenie.',
      },
    ],
  },
  {
    slug: 'chirurgia-jednego-dnia-gojenie',
    zone: 'chirurgia',
    specialtySlug: 'chirurgia-ogolna',
    tag: 'Chirurgia Ogólna · Interaktywny Przewodnik',
    title: 'Chirurgia Jednego Dnia — Przygotowanie, Znieczulenie i Gojenie Rany',
    subtitle:
      'Wszystko, co warto wiedzieć przed usunięciem zmiany skórnej, kaszaka, tłuszczaka lub wrastającego paznokcia.',
    readTime: 'Schemat 4 etapów · Chirurgia 1-dnia',
    diagramType: 'chirurgia-wound',
    diagramCaption: 'Schemat bezpiecznej drogi zabiegowej: kwalifikacja → znieczulenie miejscowe → estetyczny szew/laser → bezpieczne gojenie.',
    highlights: [
      'Zabieg w znieczuleniu miejscowym bez szpitala',
      'Jasne zasady mycia rany i zmiany opatrunku',
      'Opieka kontrolna i zdjęcie szwów na miejscu',
    ],
    steps: [
      {
        code: '01',
        label: 'Kwalifikacja',
        title: 'Ocena zmiany i dobór metody (laser lub wycięcie)',
        summary:
          'Lekarz bada zmianę (w tym dermatoskopowo przy znamionach) i decyduje, czy optymalne będzie laserowe usunięcie, czy klasyczne wycięcie z badaniem histopatologicznym.',
        keyTakeaway: 'Bezpieczeństwo onkologiczne i estetyka blizny idą w parze.',
        timing: 'Konsultacja 20–30 min',
      },
      {
        code: '02',
        label: 'Znieczulenie',
        title: 'Komfortowe znieczulenie miejscowe lub przewodowe',
        summary:
          'Zabieg jest bezbolesny dzięki precyzyjnemu znieczuleniu miejscowemu. Po 20–45 minutach opuszczasz gabinet o własnych siłach.',
        keyTakeaway: 'Brak narkozy i szybki powrót do domu tego samego dnia.',
        timing: '20–45 min ambulatoryjnie',
      },
      {
        code: '03',
        label: 'Opatrunek',
        title: 'Prosta pielęgnacja rany przez pierwsze dni',
        summary:
          'Pierwsze 24 godziny utrzymuj opatrunek suchy. Następnie delikatnie przemywaj ranę zgodnie z instrukcją i stosuj jałowy opatrunek oddychający.',
        keyTakeaway: 'Nie mocz rany w wannie ani na basenie do czasu wygojenia.',
        timing: 'Pierwsze 7–14 dni',
      },
      {
        code: '04',
        label: 'Szwy i blizna',
        title: 'Kontrola gojenia, zdjęcie szwów i pielęgnacja blizny',
        summary:
          'Po zdjęciu szwów (zwykle 7–14 doba) oraz omówieniu ewentualnego wyniku histopatologii otrzymujesz zalecenia ochrony blizny (silikon + SPF 50+).',
        keyTakeaway: 'Prawidłowa ochrona UV przez 6 miesięcy zapewnia bardzo dyskretną bliznę.',
        timing: 'Kontrola w gabinecie',
      },
    ],
    checklistTitle: 'Checklista przed i po drobnym zabiegu chirurgicznym',
    checklist: [
      { id: 'chj-1', label: 'Zjadłem/am lekki posiłek przed zabiegiem', detail: 'Przy znieczuleniu miejscowym nie należy przychodzić na czczo.' },
      { id: 'chj-2', label: 'Zgłosiłem/am leki rozrzedzające krew i alergie', detail: 'Kluczowe dla bezpiecznego gojenia bez krwiaka.' },
      { id: 'chj-3', label: 'Mam w domu jałowe gaziki i środek do dezynfekcji', detail: 'Ułatwia spokojną zmianę opatrunku po powrocie do domu.' },
      { id: 'chj-4', label: 'Wiem, kiedy przypada kontrola i zdjęcie szwów', detail: 'Termin kontroli ustalamy od razu przy wyjściu z gabinetu.' },
    ],
    faqs: [
      {
        q: 'Czy mogę wziąć prysznic po zabiegu?',
        a: 'Zwykle po 24–48 godzinach możliwy jest krótki, delikatny prysznic z osuszeniem rany czystym gazikiem i założeniem świeżego opatrunku — zawsze potwierdź zalecenie dla swojej okolicy ciała.',
      },
    ],
  },
  {
    slug: 'medycyna-estetyczna-laser-przewodnik',
    zone: 'estetyka',
    specialtySlug: 'medycyna-estetyczna',
    tag: 'Medycyna Estetyczna · Interaktywny Przewodnik',
    title: 'Laseroterapia i Regeneracja Skóry — Bezpieczny Plan Zabiegowy',
    subtitle:
      'Jak przygotować skórę do lasera, uniknąć efektu przerysowania i przyspieszyć regenerację po zabiegach estetycznych.',
    readTime: 'Schemat 4 etapów · Skóra & Lasery',
    diagramType: 'estetyka-skin',
    diagramCaption: 'Warstwowy schemat regeneracji skóry: diagnostyka → precyzyjna stymulacja kolagenu → odbudowa bariery + SPF 50+.',
    highlights: [
      'Naturalny efekt bez przerysowania',
      'Bezpieczna kwalifikacja fototypu skóry',
      'Zasady ochrony SPF 50+ i nawilżania',
    ],
    steps: [
      {
        code: '01',
        label: 'Diagnostyka',
        title: 'Ocena fototypu, bariery skórnej i przeciwwskazań',
        summary:
          'Każdy plan zaczynamy od sprawdzenia stanu skóry, wykluczenia świeżej opalenizny, leków fotouczulających oraz dobrania realnego harmonogramu terapii.',
        keyTakeaway: 'Bezpieczeństwo medyczne stoi zawsze przed trendami.',
        timing: 'Konsultacja kwalifikacyjna',
      },
      {
        code: '02',
        label: 'Przygotowanie',
        title: 'Odstawienie retinoidów, kwasów i słońca przed laserem',
        summary:
          'Na 7–14 dni przed laseroterapią rezygnujemy z retinolu, silnych peelingów i ziół fotouczulających (np. dziurawiec), a na 4 tygodnie wcześniej unikamy opalania.',
        keyTakeaway: 'Dobrze nawilżona, nieopalona skóra goi się szybciej i bez przebarwień.',
        timing: '2–4 tygodnie przed',
      },
      {
        code: '03',
        label: 'Zabieg',
        title: 'Precyzyjna stymulacja z chłodzeniem i komfortem',
        summary:
          'Dobieramy parametry wiązki lasera lub biostymulatora dokładnie do głębokości problemu (rumień, przebarwienia, wiotkość, blizny) — bez efektu maski.',
        keyTakeaway: 'Naturalna przebudowa kolagenu narasta stopniowo w kolejnych tygodniach.',
        timing: '30–50 min w gabinecie',
      },
      {
        code: '04',
        label: 'Regeneracja',
        title: 'Krem łagodzący, brak sauny i obowiązkowy SPF 50+',
        summary:
          'Przez pierwsze dni stosuj wyłącznie łagodną pielęgnację regenerującą, czystą poszewkę poduszki i wysoką fotoprotekcję SPF 50+ każdego ranka.',
        keyTakeaway: 'Ochrona przeciwsłoneczna utrwala efekt i chroni przed przebarwieniami.',
        timing: 'Minimum 4 tygodnie po',
      },
    ],
    checklistTitle: 'Checklista przed zabiegiem laserowym i estetycznym',
    checklist: [
      { id: 'es-1', label: 'Brak świeżej opalenizny i samoopalacza (min. 4 tyg.)', detail: 'Warunek bezpiecznej pracy każdą wiązką laserową.' },
      { id: 'es-2', label: 'Odstawione retinoidy i kwasy na 7–10 dni przed wizytą', detail: 'Zapobiega nadmiernemu podrażnieniu naskórka.' },
      { id: 'es-3', label: 'Sprawdzone leki i zioła pod kątem fotouczulenia', detail: 'Zgłoś antybiotyki, dziurawiec, nagietek oraz skłonność do opryszczki.' },
      { id: 'es-4', label: 'Przygotowany krem SPF 50+ i krem regenerujący', detail: 'Podstawa bezpiecznego gojenia od pierwszego dnia po zabiegu.' },
    ],
    faqs: [
      {
        q: 'Kiedy widać pełny efekt zabiegów regeneracyjnych i laserowych?',
        a: 'Pierwsze odświeżenie skóry pojawia się po 1–2 tygodniach, natomiast przebudowa kolagenu narasta naturalnie przez 6–12 tygodni.',
      },
    ],
  },
];

export const POST_OP_INTERACTIVE_GUIDES: InteractiveGuide[] = POST_OP_PROCEDURES.map((proc) => ({
  slug: proc.slug,
  zone: proc.zone,
  specialtySlug: proc.specialtySlug,
  tag: proc.badge,
  title: proc.title,
  subtitle: proc.subtitle,
  readTime: proc.readTime,
  diagramType: proc.diagramType,
  diagramCaption: proc.diagramCaption,
  steps: proc.steps,
  checklistTitle: proc.checklistTitle,
  checklist: proc.checklist,
  faqs: proc.faqs,
  highlights: proc.highlights,
  isPostOpRecommendation: true,
  procedureCode: proc.code,
  protectedReadOnly: true,
  keyAlert: proc.keyAlert,
  sections: proc.sections,
  redFlags: proc.redFlags,
}));

export const INTERACTIVE_GUIDES: InteractiveGuide[] = [
  ...BASE_INTERACTIVE_GUIDES,
  ...POST_OP_INTERACTIVE_GUIDES,
];

export function getInteractiveGuideBySlug(slug: string): InteractiveGuide | undefined {
  return INTERACTIVE_GUIDES.find((g) => g.slug === slug);
}

export function getInteractiveGuidesByZone(
  zone: InteractiveGuide['zone']
): InteractiveGuide[] {
  return INTERACTIVE_GUIDES.filter((g) => g.zone === zone);
}
