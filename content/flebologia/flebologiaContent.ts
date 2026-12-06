import type { ConcernId } from '@/config/clinical/flebologiaRules';

export const FLEBO_MEDICAL_METADATA = {
  authorName: 'lek. Jan Bujok',
  authorQualifications: 'Specjalista chirurgii ogólnej, flebolog, proktolog (BM Clinic)',
  reviewDate: '2026-12-06',
  contentStatus: 'Wersja robocza v1.0 — wymaga zatwierdzenia lekarskiego przed publikacją',
  sources: [
    'European Society for Vascular Surgery (ESVS) 2022 Clinical Practice Guidelines on the Management of Chronic Venous Disease of the Lower Limbs',
    'Polskie Towarzystwo Flebologiczne — zalecenia diagnostyki ultrasonograficznej żył kończyn dolnych',
    'NICE Guideline NG158 — Venous thromboembolic diseases: diagnosis, management and thrombophilia testing',
  ],
};

export interface EducationDifferentiationCard {
  id: string;
  title: string;
  oneSentenceSummary: string;
  diagramType: 'valves' | 'pump' | 'edema' | 'micro';
  whatItMayMean: string;
  whatNext: string;
  expandedDetails: string;
  practicalNote: string;
  sourceAndDate: string;
}

/**
 * F03 — Edukacja i różnicowanie (bez stawiania diagnozy i bez automatycznego kierowania wyłącznie wg pory dnia).
 */
export const EDUCATION_CARDS: EducationDifferentiationCard[] = [
  {
    id: 'zastawki-i-refluks',
    title: 'Zastawki żylne i zjawisko refluksu',
    oneSentenceSummary:
      'Zdrowe zastawki działają jak jednokierunkowe płatki kierujące krew ku górze, a ich niedomykalność powoduje cofanie się fali krwi (refluks).',
    diagramType: 'valves',
    whatItMayMean:
      'Może sprzyjać poszerzaniu żył powierzchownych, uczuciu rozpierania łydek pod koniec dnia lub powstawaniu sieci drobnych naczynek zasilanych głębiej położonym naczyniem.',
    whatNext:
      'Ocenę pracy zastawek przeprowadza lekarz w trakcie badania USG Doppler w pozycji stojącej lub leżącej.',
    expandedDetails:
      'Sam wygląd skóry nie mówi o stanie głębszych pni żylnych: niekiedy pod drobnymi pajączkami kryje się niewydolna żyła odpiszczelowa lub odstrzałkowa, a innym razem układ głównych pni jest w pełni wydolny.',
    practicalNote:
      'Ciekawostka kliniczna: w pozycji stojącej ciśnienie hydrostatyczne w żyłach na poziomie kostki jest najwyższe i spada natychmiast podczas dynamicznego marszu.',
    sourceAndDate: 'Wytyczne ESVS 2022 · Przegląd treści: 2026-12-06 (do akceptacji lekarskiej)',
  },
  {
    id: 'pompa-miesniowa',
    title: 'Pompa mięśniowa łydki a długie stanie i siedzenie',
    oneSentenceSummary:
      'Mięśnie łydki podczas każdego kroku uciskają żyły głębokie, pomagając przepompować krew z powrotem w stronę serca.',
    diagramType: 'pump',
    whatItMayMean:
      'Wielogodzinna praca stojąca lub siedząca przy biurku osłabia pracę pompy mięśniowej, ale podobne zmęczenie łydek bywa też związane z przeciążeniem mięśniowo-powięziowym lub ograniczoną ruchomością stawu skokowego.',
    whatNext:
      'Podczas konsultacji lekarz pyta o charakter pracy, ruchomość stawów skokowych oraz reakcję nóg na krótki spacer.',
    expandedDetails:
      'Wspomaganie powrotu żylnego obejmuje regularne zginanie stóp (wspinanie na palce i pięty), unikanie ciasnej odzieży w pachwinach oraz ruch co 45–60 minut.',
    practicalNote:
      'Już kilkanaście rytmicznych zgięć grzbietowych stopy uruchamia pompę stawowo-mięśniową łydki.',
    sourceAndDate: 'ESVS 2022 / PTF · Przegląd treści: 2026-12-06 (do akceptacji lekarskiej)',
  },
  {
    id: 'roznicowanie-obrzeku-i-bolu',
    title: 'Różnicowanie obrzęków i bólu kończyn dolnych',
    oneSentenceSummary:
      'Podobne puchnięcie lub ból nóg mogą mieć podłoże żylne, limfatyczne, stawowe, mięśniowe, neurologiczne lub ogólnoustrojowe.',
    diagramType: 'edema',
    whatItMayMean:
      'Wieczorny obrzęk wokół kostek zmniejszający się po odpoczynku może sugerować komponent żylny, ale nie rozstrzyga diagnozy; dolegliwości obecne od rana, obustronne lub powiązane z lekami mogą wymagać innego kierunku diagnostyki (np. internistycznej, kardiologicznej, nefrologicznej lub ortopedycznej).',
    whatNext:
      'Nie kieruj się wyłącznie porą dnia — lekarz podczas wywiadu i badania oceni, czy przyczyna leży w układzie żylnym, czy wskazana jest konsultacja innej specjalności.',
    expandedDetails:
      ' Niektóre leki (np. wybrani antagoniści wapnia stosowani w nadciśnieniu), choroba zwyrodnieniowa stawów kolanowych (torbiel Bakera) czy obrzęk tłuszczowy (lipedema) mogą naśladować objawy żylne.',
    practicalNote:
      'Zabierz na wizytę pełną listę przyjmowanych na stałe leków — często stanowi ona kluczową wskazówkę w różnicowaniu obrzęków.',
    sourceAndDate: 'ESVS 2022 · Przegląd treści: 2026-12-06 (do akceptacji lekarskiej)',
  },
  {
    id: 'mikrokrazenie-i-teleangiektazje',
    title: 'Mikrokrążenie, pajączki i żyły siatkowate',
    oneSentenceSummary:
      'Teleangiektazje („pajączki”) to poszerzone drobne naczynia śródskórne o średnicy poniżej 1 mm, a żyły siatkowate leżą nieco głębiej pod skórą (1–3 mm).',
    diagramType: 'micro',
    whatItMayMean:
      'Często stanowią głównie kwestię estetyczną i nie muszą oznaczać poważnej choroby żył, choć niekiedy bywają zasilane przez większe naczynie niewidoczne gołym okiem.',
    whatNext:
      'Lekarz ocenia, czy wystarczy ukierunkowana ocena naczyń zasilających dany obszar, czy pełne badanie USG Duplex Doppler.',
    expandedDetails:
      'Zamknięcie wyłącznie powierzchownego pajączka bez zaopatrzenia naczynia zasilającego może sprzyjać szybszemu pojawianiu się nowych zmian w tej samej okolicy.',
    practicalNote:
      'Wygląd nóg jest cechą indywidualną — zabiegi estetyczne rozważa się wyłącznie wtedy, gdy pacjent sam odczuwa taką potrzebę.',
    sourceAndDate: 'ESVS 2022 · Przegląd treści: 2026-12-06 (do akceptacji lekarskiej)',
  },
];

/**
 * F05 — Przewodnik po diagnostyce i USG Doppler.
 */
export const DIAGNOSTICS_LEVELS = [
  {
    step: '01',
    title: 'Konsultacja lekarska i badanie przedmiotowe',
    scope:
      'Zebranie uporządkowanego wywiadu, oglądanie i badanie palpacyjne kończyn (w tym w pozycji stojącej), ocena skóry, tętna obwodowego oraz różnicowanie przyczyn pozanaczyniowych.',
    note: 'Stanowi punkt wyjścia do dobrania celowanego zakresu obrazowania — pozwala uniknąć zbędnej diagnostyki.',
  },
  {
    step: '02',
    title: 'Ukierunkowana ocena ultrasonograficzna',
    scope:
      'Celowana ocena naczyń w wybranym obszarze (np. sprawdzenie żył siatkowatych zasilających lokalne skupisko pajączków u pacjenta bez objawów przewlekłej niewydolności żylnej).',
    note: 'Ważne: ograniczony skan celowany nie jest zamiennikiem pełnego badania USG Duplex Doppler tam, gdzie występują objawy kliniczne lub podejrzenie patologii pni głębokich/powierzchownych.',
  },
  {
    step: '03',
    title: 'Pełne badanie USG Duplex Doppler żył kończyn dolnych',
    scope:
      'Kompleksowe obrazowanie układu żył głębokich, powierzchownych i przeszywających (perforatorów) z oceną drożności (próba uciskowa) oraz przepływu i wydolności zastawek w kolorowym Dopplerze i Dopplerze spektralnym.',
    note: 'Niezbędne przed kwalifikacją do leczenia żylaków oraz przy obrzękach, bólu, zmianach skórnych lub podejrzeniu zakrzepicy.',
  },
];

export interface FlebologiaProcedureSpec {
  id: string;
  slug: string;
  name: string;
  priceDisplay: string;
  priceVerificationTag: string;
  problem: string;
  mechanism: string;
  options: string;
  qualification: string;
  course: string;
  benefitsAndLimits: string;
  risksAndAlternatives: string;
  recovery: string;
  consultationCtaLabel: string;
}

/**
 * F06 — Katalog procedur wg obowiązkowego 9-punktowego szablonu z Master Briefu (bez gwarancji efektu).
 */
export const FLEBOLOGIA_PROCEDURES: FlebologiaProcedureSpec[] = [
  {
    id: 'proc-usg-konsultacja',
    slug: 'usg-doppler',
    name: 'Konsultacja flebologiczna i diagnostyka USG Duplex Doppler',
    priceDisplay: 'Konsultacja: 350 zł · USG Doppler żył: 400 zł (wg cennika roboczego BM Clinic)',
    priceVerificationTag: 'Zakres pakietu i aktualna cena do potwierdzenia z profilem kliniki przed publikacją',
    problem: 'Dolegliwości kończyn dolnych (ciężkość, obrzęki, ból), widoczne poszerzenia żylne lub potrzeba weryfikacji stanu układu żylnego.',
    mechanism: 'Fala ultradźwiękowa pozwala w czasie rzeczywistym zobrazować światło naczyń, ich podatność na ucisk głowicą oraz kierunek i prędkość przepływu krwi.',
    options: 'Badanie jednostronne lub obustronne, ukierunkowane lub pełne badanie Duplex Doppler w zależności od pytania klinicznego.',
    qualification: 'Badanie nieinwazyjne, nie wymaga bycia na czczo ani skierowania.',
    course: 'Wykonywane najczęściej w pozycji stojącej i leżącej z użyciem żelu ultrasonograficznego; trwa zwykle 15–30 minut i kończy się opisem lekarskim.',
    benefitsAndLimits: 'Bezbolesne, powtarzalne i bezpieczne (także w ciąży). Samo badanie obrazowe wymaga interpretacji łącznie z objawami klinicznymi pacjenta.',
    risksAndAlternatives: 'Brak promieniowania jonizującego i znanych powikłań badania przezskórnego. W wybranych sytuacjach naczyniowych lekarz może zalecić poszerzoną diagnostykę obrazową (np. flebografię TK/MR) lub laboratoryjną.',
    recovery: 'Natychmiastowy powrót do codziennych czynności bezpośrednio po wyjściu z gabinetu.',
    consultationCtaLabel: 'Umów konsultację diagnostyczną',
  },
  {
    id: 'proc-leczenie-zylakow',
    slug: 'zylaki',
    name: 'Małoinwazyjne leczenie żylaków kończyn dolnych (techniki wewnątrznaczyniowe)',
    priceDisplay: 'Wycena indywidualna po mapowaniu USG Doppler [DO POTWIERDZENIA PRZEZ KLINIKĘ]',
    priceVerificationTag: 'Dokładne oferowane systemy (np. laser endowaskularny EVLT) i widełki cenowe do zatwierdzenia przez lekarza',
    problem: 'Niewydolność głównych pni żylnych powierzchownych i żylaki kończyn dolnych potwierdzone w badaniu USG Duplex Doppler.',
    mechanism: 'Zamknięcie niewydolnego odcinka naczynia od wewnątrz energią termiczną (np. światłowodem laserowym) lub metodą chemiczno-mechaniczną pod kontrolą USG, co wyłącza patologiczny refluks.',
    options: 'Ablacja wewnątrznaczyniowa (np. EVLT), miniflebektomia uzupełniająca, skleroterapia pod kontrolą USG lub postępowanie zachowawcze.',
    qualification: 'Wyłącznie po pełnym badaniu USG Duplex Doppler, ocenie ogólnego stanu zdrowia, przyjmowanych leków i wykluczeniu przeciwwskazań przez lekarza.',
    course: 'Zabieg w trybie jednego dnia w znieczuleniu miejscowym (tumescencyjnym) pod bieżącą kontrolą ultrasonograficzną, zakończony założeniem wyrobu uciskowego i spacerem.',
    benefitsAndLimits: 'Brak konieczności hospitalizacji i mniejszy uraz tkanek niż w klasycznym strippingu. Nie gwarantuje, że w przyszłości nie rozwiną się nowe poszerzenia żylne w innych odcinkach (choroba ma charakter przewlekły).',
    risksAndAlternatives: 'Możliwe ryzyka obejmują m.in.: zasinienia, tkliwość wzdłuż zamkniętej żyły, przebarwienia, przejściowe zaburzenia czucia skórnego, krwawienie/krwiak, oparzenie termiczne, infekcję, zakrzepicę żył głębokich lub rekanalizację naczynia. Alternatywą jest leczenie zachowawcze (kompresjoterapia) lub zabieg klasyczny.',
    recovery: 'Chodzenie zalecane od pierwszego dnia; powrót do pracy biurowej zwykle po 1–3 dniach; czas kompresjoterapii i ograniczenia wysiłku ustala indywidualnie lekarz.',
    consultationCtaLabel: 'Umów kwalifikację z USG Doppler',
  },
  {
    id: 'proc-skleroterapia',
    slug: 'zabiegi',
    name: 'Skleroterapia płynowa i piankowa żył kończyn dolnych',
    priceDisplay: 'od 450 zł / sesja (wg cennika roboczego BM Clinic — do potwierdzenia)',
    priceVerificationTag: 'Cena i liczba ewentualnych sesji zależna od rozległości zmian — do potwierdzenia przez lekarza',
    problem: 'Żyły siatkowate, drobne i średnie żylaki dopływów oraz pajączki naczyniowe.',
    mechanism: 'Podanie cienką igłą środka obliterującego (w postaci płynu lub pianki), który wywołuje kontrolowaną reakcję śródbłonka, włóknienie i stopniowe wchłonięcie zamkniętego naczynia.',
    options: 'Mikroskleroterapia płynowa drobnych naczyń oraz skleroterapia piankowa większych naczyń (także pod kontrolą USG).',
    qualification: 'Konsultacja lekarska z oceną wydolności układu żylnego, wywiadem alergicznym i zakrzepowym.',
    course: 'Seria precyzyjnych mikronakłuć w warunkach ambulatoryjnych (ok. 20–40 minut) bez konieczności znieczulenia ogólnego.',
    benefitsAndLimits: 'Małoinwazyjna procedura bez nacięć skóry. Wchłanianie naczyń następuje stopniowo przez tygodnie/miesiące i często wymaga kilku etapów; nie daje gwarancji całkowitego usunięcia 100% zmian.',
    risksAndAlternatives: 'Możliwe działania niepożądane: przejściowe siniaki, stwardnienia podskórne, przebarwienia hemosyderynowe, wtórna drobna sieć naczynek (matting), odczyn zapalny, rzadko martwica skóry, reakcja alergiczna, przejściowe zaburzenia widzenia/migrena lub powikłania zakrzepowo-zatorowe. Alternatywa: laser przezskórny lub obserwacja/kompresja.',
    recovery: 'Bezpośrednio po zabiegu spacer 20–30 minut; stosowanie pończochy uciskowej i ochrona przed ekspozycją UV ściśle według indywidualnych zaleceń lekarza.',
    consultationCtaLabel: 'Zapytaj o kwalifikację do skleroterapii',
  },
  {
    id: 'proc-teleangiektazje',
    slug: 'pajaczki',
    name: 'Leczenie teleangiektazji („pajączków”) i drobnych naczyń powierzchownych',
    priceDisplay: 'od 400–420 zł / obszar (wg cennika roboczego BM Clinic — do potwierdzenia)',
    priceVerificationTag: 'Dobór technologii (laser naczyniowy / CLaCS / mikroskleroterapia) do potwierdzenia z kliniką',
    problem: 'Powierzchowne czerwone, fioletowe lub sine pajączki naczyniowe na udach, łydkach i okolicach kostek.',
    mechanism: 'Selektywne pochłanianie energii świetlnej lasera przez hemoglobinę i/lub zamknięcie naczynia mikroskleroterapią po wcześniejszej ocenie naczyń zasilających.',
    options: 'Laseroterapia przezskórna, procedury łączone (np. chłodzenie + laser + skleroterapia, jeśli wskazane) lub obserwacja (zmiany czysto estetyczne nie wymagają leczenia medycznego).',
    qualification: 'Ocena fototypu skóry, braku świeżej opalenizny oraz sprawdzenie, czy pajączki nie są wtórne do niewydolności głębszych żył.',
    course: 'Zabieg ambulatoryjny trwający ok. 20–40 minut z chłodzeniem kontaktowym lub nawiewowym chroniącym naskórek.',
    benefitsAndLimits: 'Precyzyjne działanie na bardzo cienkie naczynka trudne do nakłucia igłą. Efekt rozwija się stopniowo i może wymagać powtórzeń.',
    risksAndAlternatives: 'Ryzyka: rumień, obrzęk okołonaczyniowy, drobne strupki, przebarwienia lub odbarwienia (zwłaszcza przy ekspozycji na słońce), oparzenie naskórka lub nawrót naczynek. Alternatywą jest rezygnacja z zabiegu estetycznego lub kamuflaż dermokosmetyczny.',
    recovery: 'Bezwzględna ochrona przed słońcem i solarium w okresie gojenia; unikanie gorących kąpieli i sauny przez pierwsze dni zgodnie z kartą zaleceń.',
    consultationCtaLabel: 'Umów ocenę pajączków i naczyń',
  },
];

/**
 * F08 — Oś czasu leczenia i rekonwalescencji (bez samodzielnego generowania dawek leków i ucisku).
 */
export const RECOVERY_TIMELINE_STEPS = [
  {
    stage: '1. Przed konsultacją',
    summary: 'Zapisz od kiedy trwają objawy, listę przyjmowanych leków oraz ewentualne wcześniejsze wyniki USG Doppler.',
  },
  {
    stage: '2. Kwalifikacja lekarska',
    summary: 'Badanie lekarskie i USG Doppler pozwalają ustalić, czy leczenie zabiegowe jest w ogóle wskazane, czy wystarczy postępowanie zachowawcze.',
  },
  {
    stage: '3. Przygotowanie do procedury',
    summary: 'Otrzymujesz imienne zalecenia od lekarza i formularz świadomej zgody do spokojnego przeczytania w domu. Nigdy nie odstawiaj samodzielnie leków przeciwkrzepliwych bez decyzji lekarza.',
  },
  {
    stage: '4. Dzień zabiegu',
    summary: 'Procedura ambulatoryjna w znieczuleniu miejscowym (jeśli dotyczy), założenie opatrunku/wyrobu uciskowego dobranego przez lekarza i spokojny spacer przed powrotem do domu.',
  },
  {
    stage: '5. Pierwsze dni w domu',
    summary: 'Regularne spacery, unikanie długiego bezruchu, gorących kąpieli i sauny; stosowanie wyrobu uciskowego wyłącznie według pisemnej karty informacyjnej z wizyty.',
  },
  {
    stage: '6. Wizyta kontrolna',
    summary: 'Ocena gojenia i kontrolne USG (jeśli wykonywano zabieg wewnątrznaczyniowy) oraz omówienie dalszej profilaktyki.',
  },
  {
    stage: '7. Sygnały alarmowe po zabiegu i pomoc poza godzinami pracy',
    summary: 'Narastający silny ból, nagły obrzęk kończyny, gorączka, krwawienie z miejsca wkłucia wymagają pilnego kontaktu z kliniką (+48 510 432 361 w godz. pracy), a przy duszności lub bólu w klatce piersiowej — natychmiastowego wezwania 112 / 999.',
  },
];

/**
 * F09 — Wzory zgód informacyjnych (nazwane wg procedur).
 */
export const CONSENT_DOCUMENTS = [
  {
    id: 'zgoda-skleroterapia',
    title: 'Informacja i świadoma zgoda: Skleroterapia żył kończyn dolnych',
    scope: 'Opis przebiegu, możliwych powikłań, alternatyw, miejsca na pytania pacjenta, podpisy oraz klauzula RODO.',
    status: 'Wzór do weryfikacji prawno-lekarskiej przed publikacją',
  },
  {
    id: 'zgoda-wewnatrznaczyniowa',
    title: 'Informacja i świadoma zgoda: Wewnątrznaczyniowe leczenie żylaków (EVLT)',
    scope: 'Kwalifikacja USG, znieczulenie tumescencyjne, ryzyko krwawienia/zakrzepicy/przebarwień, zalecenia i podpisy.',
    status: 'Wzór do weryfikacji prawno-lekarskiej przed publikacją',
  },
  {
    id: 'zgoda-laser-teleangiektazje',
    title: 'Informacja i świadoma zgoda: Laserowe zamykanie teleangiektazji kończyn dolnych',
    scope: 'Przeciwwskazania (opalenizna, leki fotouczulające), ochrona UV, realne oczekiwania estetyczne i podpisy.',
    status: 'Wzór do weryfikacji prawno-lekarskiej przed publikacją',
  },
];

/**
 * F10 — Słownik języka pacjentów (mapowanie potocznych sformułowań bez stygmatyzacji i bez diagnozowania).
 */
export const PATIENT_LANGUAGE_DICTIONARY: Array<{
  colloquialPhrase: string;
  segmentLabel: string;
  empatheticExplanation: string;
  targetConcern: ConcernId;
  subpageHref: string;
}> = [
  {
    colloquialPhrase: '„Sine pajączki / popękane naczynka na udach”',
    segmentLabel: 'Wejście estetyczne',
    empatheticExplanation:
      'Drobne naczynka śródskórne są bardzo częste i same w sobie nie oznaczają groźnej choroby, ale przed ich zamknięciem warto ocenić naczynia zasilające.',
    targetConcern: 'pajaczki',
    subpageHref: '/flebologia/pajaczki',
  },
  {
    colloquialPhrase: '„Brzydkie nogi / grube łydki”',
    segmentLabel: 'Wejście estetyczne (bez medykalizacji wyglądu)',
    empatheticExplanation:
      'Kształt i obwód łydek zależą od budowy anatomicznej, tkanki mięśniowej i tłuszczowej lub zatrzymywania płynów. Wygląd nóg nie jest chorobą — konsultacja pomaga jedynie sprawdzić, czy występuje komponent naczyniowy lub obrzękowy.',
    targetConcern: 'obrzeki',
    subpageHref: '/flebologia/obrzek-nog',
  },
  {
    colloquialPhrase: '„Wystające, kręte żyły na łydce”',
    segmentLabel: 'Wejście estetyczno-objawowe',
    empatheticExplanation:
      'Uwypuklone żyły powierzchowne wymagają spokojnej oceny USG Duplex Doppler, aby sprawdzić pracę zastawek głównych pni żylnych.',
    targetConcern: 'zylaki',
    subpageHref: '/flebologia/zylaki',
  },
  {
    colloquialPhrase: '„Puchną mi kostki i zostaje ślad po skarpetkach”',
    segmentLabel: 'Wejście objawowe',
    empatheticExplanation:
      'Obrzęk okolicy kostek może mieć przyczynę żylną, limfatyczną, polekową lub ogólnoustrojową — uporządkowany wywiad ułatwia lekarzowi różnicowanie.',
    targetConcern: 'obrzeki',
    subpageHref: '/flebologia/obrzek-nog',
  },
  {
    colloquialPhrase: '„Ciężkie, ołowiane nogi pod koniec pracy”',
    segmentLabel: 'Wejście objawowe',
    empatheticExplanation:
      'Uczucie ciężkości po wielogodzinnym staniu lub siedzeniu warto omówić pod kątem pracy pompy mięśniowej oraz wydolności zastawek żylnych.',
    targetConcern: 'ciezkosc',
    subpageHref: '/flebologia/ciezkie-nogi',
  },
  {
    colloquialPhrase: '„Czy to zakrzepica? Boli i spuchła mi jedna łydka”',
    segmentLabel: 'Wejście pilne (priorytet bezpieczeństwa)',
    empatheticExplanation:
      'Nagły jednostronny ból lub obrzęk wymaga pilnej oceny lekarskiej tego samego dnia, a przy duszności lub bólu w klatce piersiowej — wezwania 112/999.',
    targetConcern: 'zakrzepica',
    subpageHref: '/flebologia/zakrzepica',
  },
];

export interface FlebologiaSeoSubpage {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  defaultConcern: ConcernId;
  isUrgentSafetyPage?: boolean;
  sections: Array<{ heading: string; paragraphs: string[] }>;
  relatedSlugs: string[];
}

/**
 * Sekcja 6 — 9 dedykowanych podstron intencyjnych SEO/AEO z unikalną treścią, autorem, datą i wejściem do właściwej ścieżki.
 */
export const FLEBOLOGIA_SEO_SUBPAGES: Record<string, FlebologiaSeoSubpage> = {
  zylaki: {
    slug: 'zylaki',
    metaTitle: 'Żylaki kończyn dolnych — przyczyny, USG Doppler i możliwości leczenia | BM Clinic',
    metaDescription:
      'Skąd biorą się żylaki nóg, na czym polega badanie USG Duplex Doppler i jakie są metody postępowania zachowawczego oraz małoinwazyjnego w BM Clinic Warszawa.',
    h1: 'Żylaki kończyn dolnych — od zrozumienia mechanizmu do spokojnej kwalifikacji',
    lead: 'Poszerzone, kręte żyły powierzchowne są częstym objawem przewlekłej choroby żylnej, ale właściwe postępowanie zawsze zaczyna się od wywiadu i badania USG Duplex Doppler.',
    defaultConcern: 'zylaki',
    sections: [
      {
        heading: 'Skąd biorą się poszerzone żyły powierzchowne?',
        paragraphs: [
          'Gdy zastawki żylne nie domykają się prawidłowo, część krwi cofa się pod wpływem grawitacji (zjawisko refluksu), zwiększając ciśnienie w ścianie żył powierzchownych.',
          'Nie każda widoczna żyła pod skórą jest żylakiem wymagającym zabiegu — u osób szczupłych i aktywnych fizycznie prawidłowe żyły powierzchowne mogą naturalnie prześwitywać.',
        ],
      },
      {
        heading: 'Jak przebiega ocena i jakie są możliwości postępowania?',
        paragraphs: [
          'Podczas konsultacji lekarz wykonuje badanie przedmiotowe oraz USG Duplex Doppler, oceniając drożność żył głębokich i wydolność zastawek.',
          'Zależnie od wyniku i oczekiwań pacjenta omawiane są opcje zachowawcze (ruch, kompresjoterapia) lub zabiegowe (techniki wewnątrznaczyniowe, miniflebektomia, skleroterapia) wraz z ich ograniczeniami i możliwym ryzykiem.',
        ],
      },
    ],
    relatedSlugs: ['usg-doppler', 'zabiegi', 'ciezkie-nogi'],
  },
  pajaczki: {
    slug: 'pajaczki',
    metaTitle: 'Pajączki na nogach (teleangiektazje) — skąd powstają i kiedy badać USG | BM Clinic',
    metaDescription:
      'Czerwone i sine pajączki naczyniowe na udach oraz łydkach: rola naczyń zasilających, ocena lekarska i możliwości redukcji w BM Clinic.',
    h1: 'Pajączki naczyniowe na nogach — estetyka a układ żylny',
    lead: 'Drobne czerwone lub fioletowe naczynka śródskórne często nie oznaczają choroby żył głębokich, jednak przed planowaniem zabiegu lekarz ocenia, czy nie zasila ich głębiej położone naczynie.',
    defaultConcern: 'pajaczki',
    sections: [
      {
        heading: 'Czy pajączki zawsze oznaczają niewydolność żylną?',
        paragraphs: [
          'U wielu osób teleangiektazje mają charakter wyłącznie estetyczny i nie wymagają leczenia medycznego, o ile nie przeszkadzają samemu pacjentowi.',
          'Jeżeli jednak towarzyszą im uczucie ciężkości, puchnięcie kostek lub gęsta sieć naczyń w okolicy kostki przyśrodkowej (*corona phlebectatica*), wskazane jest pełne badanie USG Duplex Doppler.',
        ],
      },
      {
        heading: 'Dlaczego ważna jest ocena żył siatkowatych zasilających?',
        paragraphs: [
          'Zamknięcie jedynie najdrobniejszych gałązek śródskórnych z pominięciem niewydolnej żyły siatkowatej zwiększa ryzyko szybkiego nawrotu lub powstania przebarwień.',
        ],
      },
    ],
    relatedSlugs: ['usg-doppler', 'zabiegi', 'zylaki'],
  },
  'obrzek-nog': {
    slug: 'obrzek-nog',
    metaTitle: 'Obrzęk nóg i kostek — możliwe przyczyny żylne i pozanaczyniowe | BM Clinic',
    metaDescription:
      'Puchnięcie kostek i łydek wieczorem lub od rana: różnicowanie przyczyn żylnych, limfatycznych, polekowych i pilnych sygnałów alarmowych.',
    h1: 'Obrzęk nóg i kostek — jak przygotować wywiad do różnicowania przyczyn',
    lead: 'Puchnięcie kończyn dolnych nie jest jedną chorobą: może wynikać z przeciążenia układu żylnego, chłonnego, stosowanych leków, chorób ogólnoustrojowych lub — gdy pojawia się nagle w jednej nodze — wymagać pilnego wykluczenia zakrzepicy.',
    defaultConcern: 'obrzeki',
    sections: [
      {
        heading: 'Jedna noga czy obie? Od rana czy wieczorem?',
        paragraphs: [
          'Obrzęk narastający pod koniec dnia i zmniejszający się po nocnym odpoczynku może wskazywać na udział układu żylnego, ale nie przesądza diagnozy.',
          'Nagły jednostronny obrzęk całej łydki lub kończyny wymaga pilnej oceny lekarskiej tego samego dnia w kierunku zakrzepicy żył głębokich.',
        ],
      },
      {
        heading: 'Co warto zanotować przed konsultacją?',
        paragraphs: [
          'Przygotuj spis wszystkich przyjmowanych leków, informację od kiedy pojawia się obrzęk oraz czy obejmuje również grzbiet stopy i palce.',
        ],
      },
    ],
    relatedSlugs: ['zakrzepica', 'ciezkie-nogi', 'usg-doppler'],
  },
  'ciezkie-nogi': {
    slug: 'ciezkie-nogi',
    metaTitle: 'Uczucie ciężkich nóg — praca pompy mięśniowej i diagnostyka | BM Clinic',
    metaDescription:
      'Zmęczone, ciężkie łydki po pracy stojącej lub siedzącej: jak działa pompa mięśniowa i kiedy warto wykonać badanie żył USG Doppler.',
    h1: 'Ciężkie nogi — kiedy zmęczenie wynika z układu żylnego?',
    lead: 'Uczucie rozpierania i ołowianych łydek po wielu godzinach stania lub siedzenia to jeden z najczęstszych powodów zgłoszenia na konsultację flebologiczną.',
    defaultConcern: 'ciezkosc',
    sections: [
      {
        heading: 'Wpływ pozycji ciała i ruchu na powrót żylny',
        paragraphs: [
          'Dolegliwości żylne zwykle nasilają się w bezruchu i w wysokiej temperaturze otoczenia, a łagodnieją podczas energicznego spaceru lub po odpoczynku z uniesionymi kończynami.',
          'Podobne odczucia mogą jednak powodować schorzenia kręgosłupa lędźwiowo-krzyżowego, przeciążenia mięśniowe czy niedobory elektrolitowe — dlatego wywiad lekarski obejmuje szerszy kontekst zdrowotny.',
        ],
      },
    ],
    relatedSlugs: ['obrzek-nog', 'bol-nog', 'przygotowanie-do-wizyty'],
  },
  'bol-nog': {
    slug: 'bol-nog',
    metaTitle: 'Ból nóg i łydek — przyczyny naczyniowe, mięśniowe i objawy alarmowe | BM Clinic',
    metaDescription:
      'Kiedy ból łydki wynika z niewydolności żylnej, przeciążenia lub stawów, a kiedy wymaga pilnej diagnostyki w kierunku zakrzepicy lub niedokrwienia.',
    h1: 'Ból kończyn dolnych — na co zwrócić uwagę przed wizytą u lekarza',
    lead: 'Charakter bólu (rozpieranie wieczorne, ból podczas marszu ustępujący po zatrzymaniu się czy nagły ból spoczynkowy jednej łydki) naprowadza lekarza na zupełnie różne kierunki diagnostyki.',
    defaultConcern: 'bol',
    sections: [
      {
        heading: 'Różne mechanizmy bólu kończyn dolnych',
        paragraphs: [
          'Tępe rozpieranie i nocne kurcze łydek bywają opisywane przy przewlekłej chorobie żylnej, natomiast ból łydki wymuszający zatrzymanie się po przejściu stałego dystansu (chromanie przestankowe) wymaga oceny tętniczej.',
          'Nagły ból jednej łydki połączony z obrzękiem lub ociepleniem skóry jest sygnałem do pilnej konsultacji lekarskiej tego samego dnia.',
        ],
      },
    ],
    relatedSlugs: ['zakrzepica', 'obrzek-nog', 'usg-doppler'],
  },
  zakrzepica: {
    slug: 'zakrzepica',
    metaTitle: 'Podejrzenie zakrzepicy żył — objawy alarmowe i pilna ścieżka pomocy | BM Clinic',
    metaDescription:
      'Kiedy wezwać pogotowie ratunkowe 112/999, a kiedy zgłosić się na pilne badanie lekarskie tego samego dnia przy podejrzeniu zakrzepicy żył głębokich.',
    h1: 'Obawa przed zakrzepicą — informacje bezpieczeństwa i pilna pomoc',
    lead: 'Zakrzepica żył głębokich może prowadzić do groźnej dla życia zatorowości płucnej. Żadna strona internetowa ani ankieta nie służy do wykluczania zakrzepicy — poniżej znajdziesz zasady pilnego postępowania.',
    defaultConcern: 'zakrzepica',
    isUrgentSafetyPage: true,
    sections: [
      {
        heading: '1. Kiedy natychmiast dzwonić pod numer 112 lub 999?',
        paragraphs: [
          'Wezwij niezwłocznie pomoc ratunkową (112 / 999), jeśli wystąpi nagła duszność, ból w klatce piersiowej (zwłaszcza nasilający się przy wdechu), zasłabnięcie, omdlenie lub krwioplucie.',
        ],
      },
      {
        heading: '2. Kiedy potrzebna jest pilna ocena lekarska tego samego dnia?',
        paragraphs: [
          'Zgłoś się pilnie tego samego dnia do lekarza lub na SOR / izbę przyjęć przy nowym jednostronnym obrzęku łydki lub całej nogi, nagłym bólu łydki, wzmożonym uciepleniu lub zaczerwienieniu kończyny — szczególnie po operacji, unieruchomieniu, długiej podróży, w ciąży, połogu lub przy przebytej wcześniej zakrzepicy.',
          'Pamiętaj: brak typowych objawów nie wyklucza zakrzepicy. O wskazaniach do oceny klinicznej, oznaczenia D-dimeru i badania USG Duplex decyduje lekarz.',
        ],
      },
    ],
    relatedSlugs: ['obrzek-nog', 'bol-nog', 'usg-doppler'],
  },
  'usg-doppler': {
    slug: 'usg-doppler',
    metaTitle: 'USG Duplex Doppler żył nóg Warszawa — jak wygląda badanie | BM Clinic',
    metaDescription:
      'Na czym polega badanie USG Duplex Doppler żył kończyn dolnych, czym różni się od skanu celowanego i jak przygotować się do wizyty.',
    h1: 'Badanie USG Duplex Doppler żył kończyn dolnych — przewodnik dla pacjenta',
    lead: 'Ultrasonografia dopplerowska pozwala bezboleśnie zajrzeć do wnętrza naczyń żylnych, sprawdzić ich drożność oraz kierunek przepływu krwi przed podjęciem decyzji o leczeniu.',
    defaultConcern: 'zylaki',
    sections: [
      {
        heading: 'Pełne badanie Duplex Doppler a ocena celowana',
        paragraphs: [
          'Pełne badanie USG Duplex obejmuje układ żył głębokich, powierzchownych i przeszywających. Jest standardem przy obrzękach, bólu, żylakach i kwalifikacji zabiegowej.',
          'Badanie trwa kilkanaście–kilkadziesiąt minut, nie wymaga bycia na czczo i odbywa się najczęściej w pozycji stojącej oraz leżącej.',
        ],
      },
    ],
    relatedSlugs: ['przygotowanie-do-wizyty', 'zylaki', 'zabiegi'],
  },
  zabiegi: {
    slug: 'zabiegi',
    metaTitle: 'Zabiegi flebologiczne — możliwości, kwalifikacja, ryzyka i alternatywy | BM Clinic',
    metaDescription:
      'Przegląd metod leczenia żylaków i teleangiektazji: kwalifikacja lekarska, przebieg, ograniczenia, możliwe powikłania i postępowanie zachowawcze.',
    h1: 'Przewodnik po zabiegach flebologicznych i metodach zachowawczych',
    lead: 'Dobór metody postępowania zależy od wyniku badania USG Doppler, ogólnego stanu zdrowia i potrzeb pacjenta — zabieg rozważa się wyłącznie wtedy, gdy istnieją ku temu uzasadnione wskazania.',
    defaultConcern: 'zylaki',
    sections: [
      {
        heading: 'Zasada świadomej kwalifikacji',
        paragraphs: [
          'Każda procedura medyczna ma swoje wskazania, ograniczenia, alternatywy (w tym leczenie zachowawcze wyrobami uciskowymi) oraz ryzyko działań niepożądanych, które lekarz omawia indywidualnie przed podjęciem decyzji.',
        ],
      },
    ],
    relatedSlugs: ['usg-doppler', 'zylaki', 'pajaczki'],
  },
  'przygotowanie-do-wizyty': {
    slug: 'przygotowanie-do-wizyty',
    metaTitle: 'Jak przygotować się do konsultacji flebologicznej i USG Doppler | BM Clinic',
    metaDescription:
      'Praktyczna lista przygotowania przed pierwszą wizytą u flebologa w BM Clinic: dokumentacja, lista leków, ubiór i pytania do lekarza.',
    h1: 'Przygotowanie do konsultacji flebologicznej — praktyczny przewodnik',
    lead: 'Dobre przygotowanie skraca formalną część wywiadu w gabinecie i pozwala poświęcić więcej czasu na badanie USG oraz spokojne omówienie Twoich pytań.',
    defaultConcern: 'ciezkosc',
    sections: [
      {
        heading: 'Co zabrać i o czym pamiętać w dniu wizyty?',
        paragraphs: [
          'Nie musisz być na czczo. Załóż wygodne ubranie umożliwiające swobodne odsłonięcie kończyn dolnych od pachwin do stóp i w dniu badania nie nakładaj tłustych balsamów ani samoopalaczy na skórę nóg.',
          'Zabierz wcześniejsze opisy USG Doppler, karty wypisowe ze szpitala oraz listę wszystkich przyjmowanych leków i suplementów.',
        ],
      },
    ],
    relatedSlugs: ['usg-doppler', 'ciezkie-nogi', 'obrzek-nog'],
  },
};
