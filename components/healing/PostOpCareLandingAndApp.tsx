'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Bandage,
  CheckCircle2,
  Clock,
  Home,
  Moon,
  Phone,
  Pill,
  Sun,
  TrendingUp,
} from 'lucide-react';
import LanguageTogglePill from '@/components/i18n/LanguageTogglePill';
import WoundCarePhotoModule from '@/components/healing/WoundCarePhotoModule';
import ClinicalQuickScanner from '@/components/scanner/ClinicalQuickScanner';
import type { CheckInSlot, MascotId, PlushReminderCharacter } from '@/lib/healingCareStore';

export type CareSpecialtyId =
  | 'proktologia'
  | 'flebologia'
  | 'chirurgia'
  | 'medycyna-estetyczna'
  | 'rany-i-oparzenia';

interface SpecialtyModuleConfig {
  id: CareSpecialtyId;
  shortLabel: string;
  fullTitle: string;
  subtitle: string;
  icon: string;
  defaultMascot: MascotId;
  allowedMascots: MascotId[]; // 5 opcji w każdej specjalizacji (w tym Pani Jadwiga jako 5. opcja wszędzie!)
  heroPromise: string;
  procedureExamples: string;
  medsQuestion: string;
  dressingInstruction: string;
  woundHygieneInstruction: string;
  keyComfortReminderTitle: string;
  keyComfortReminderBody: string;
  plushBubbleTip: string;
  expected9DayScores: number[];
  calendar: {
    day: number;
    label: string;
    title: string;
    normal: string;
    careTip: string;
  }[];
}

const SPECIALTY_MODULES: SpecialtyModuleConfig[] = [
  {
    id: 'proktologia',
    shortLabel: 'Proktologia',
    fullTitle: 'Proktologia · Bezpieczne gojenie',
    subtitle: 'Zabiegi LHP, FiLaC, SiLaC i proktologia',
    icon: '🍑',
    defaultMascot: 'peach',
    allowedMascots: ['peach', 'bear', 'hamster', 'emoji', 'jadzia'],
    heroPromise:
      'Pierwsze dni w domu potrafią budzić pytania — idziemy z Tobą spokojnie przez cały 9-dniowy proces.',
    procedureExamples: 'Zabieg proktologiczny (LHP / FiLaC / SiLaC)',
    medsQuestion: 'Czy dziś potrzebna była dodatkowa tabletka przeciwbólowa (ponad plan 5-dniowy)?',
    dressingInstruction:
      'Załóż świeży, miękki jałowy gazik w przewiewnej bawełnianej bieliźnie — bez ciasnych plastrów.',
    woundHygieneInstruction:
      'Po toalecie opłucz okolicę letnią wodą pod prysznicem i osusz przykładając gazik (bez tarcia).',
    keyComfortReminderTitle: '🪑 Specjalna poduszka odciążająca przy siadaniu',
    keyComfortReminderBody:
      'Przy bólu podczas siadania użyj poduszki z wycięciem — całkowicie odciąża okolicę zabiegu, dając jej pełne wakacje od ucisku.',
    plushBubbleTip:
      'Letni prysznic bez tarcia, świeży jałowy gazik i poduszka z wycięciem pod fotel — czysta biomechanika spokoju.',
    expected9DayScores: [10, 11, 12, 13, 14, 15, 16, 17, 18],
    calendar: [
      {
        day: 1,
        label: 'Doba 1–2',
        title: 'Odpoczynek bez ucisku',
        normal: 'Lekkie rozpieranie i drobny ślad na gaziku są na starcie zupełnie naturalne.',
        careTip: 'Letnia woda po toalecie + poduszka całkowicie odciążająca okolicę odbytu.',
      },
      {
        day: 3,
        label: 'Doba 3–4',
        title: 'Spokojny dystans — dopiero początek drogi',
        normal: 'Chwilowe pieczenie w 3. dobie to norma — spójrz na wykres 9 dni, zmierzasz w górę.',
        careTip: 'Pij dużo wody i rób krótkie spacery po mieszkaniu.',
      },
      {
        day: 6,
        label: 'Doba 5–7',
        title: 'Decydująca stabilizacja tkanek',
        normal: 'Lekkie swędzenie i obkurczanie oznacza prawidłową regenerację.',
        careTip: 'Ustaw wskazówki na tarczy — stabilny wykres po 7. dobie zamknie ostrą fazę.',
      },
      {
        day: 9,
        label: 'Doba 8–9',
        title: 'Koniec ostrej fazy gojenia',
        normal: 'Brak spadku krzywej po 7. dobie potwierdza, że ostra faza jest już za Tobą.',
        careTip: 'Kontynuuj miękką dietę i nawodnienie.',
      },
    ],
  },
  {
    id: 'flebologia',
    shortLabel: 'Flebologia',
    fullTitle: 'Flebologia · Bezpieczne gojenie',
    subtitle: 'EVLT, CLaCS i skleroterapia naczynek',
    icon: '🦩',
    defaultMascot: 'flamingo',
    allowedMascots: ['flamingo', 'bear', 'hamster', 'emoji', 'jadzia'],
    heroPromise:
      'Spokojny spacer co godzinę, gładka kompresja pod kolanem i chłodny dystans przez całe 9 dni regeneracji.',
    procedureExamples: 'Zabieg flebologiczny (EVLT / CLaCS / Skleroterapia)',
    medsQuestion: 'Czy dziś potrzebna była dodatkowa tabletka przeciwbólowa ponad zalecenie?',
    dressingInstruction:
      'Sprawdź suche plasterki i wygładź pończochę uciskową — szczególnie w okolicy podkolanowej!',
    woundHygieneInstruction:
      'Po zdjęciu pończochy przemyj skórę letnią wodą, osusz bez tarcia i przejdź się spokojnie.',
    keyComfortReminderTitle: '🦵 Uwaga na okolicę podkolanową przy pończosze!',
    keyComfortReminderBody:
      'Zawsze wygładź pończochę uciskową pod kolanem, aby nie robiła fałdek, nie obcierała skóry i nie powodowała dyskomfortu.',
    plushBubbleTip:
      'Wygładź pończochę w dole podkolanowym — zero zrolowanych fałdek — i zrób 20 minut spokojnego marszu.',
    expected9DayScores: [12, 13, 14, 14, 15, 16, 17, 17, 18],
    calendar: [
      {
        day: 1,
        label: 'Doba 1–2',
        title: 'Lekkie spacery i gładka okolica podkolanowa',
        normal: 'Lekkie ciągnięcie wzdłuż nogi i drobne siniaczki są naturalne.',
        careTip: '20 minut spokojnego marszu + kontrola pończochy pod kolanem.',
      },
      {
        day: 3,
        label: 'Doba 3–4',
        title: 'Wchłanianie zamkniętego naczynia',
        normal: 'Tkliwość w miejscach mikronakłuć świadczy o prawidłowym obkurczaniu żyły.',
        careTip: 'Pilnuj gładkiej pończochy pod kolanem i unikaj gorących kąpieli.',
      },
      {
        day: 6,
        label: 'Doba 5–7',
        title: 'Etap przebudowy („sznureczek” pod skórą)',
        normal: 'Wyczuwalny powrózek to zamknięte naczynie, które stopniowo zanika.',
        careTip: 'W razie dyskomfortu zaznacz go na tarczy — Milenka podpowie łagodny żel.',
      },
      {
        day: 9,
        label: 'Doba 8–9',
        title: 'Koniec ostrej fazy pozabiegowej',
        normal: 'Wysoka krzywa po 7. dobie potwierdza bezpieczne gojenie przed kontrolą USG.',
        careTip: 'Ciesz się codziennymi spacerami bez dawnej ciężkości nóg.',
      },
    ],
  },
  {
    id: 'chirurgia',
    shortLabel: 'Chirurgia',
    fullTitle: 'Chirurgia · Bezpieczne gojenie',
    subtitle: 'Znamiona, szwy, kaszaki i drobne zabiegi',
    icon: '🐹',
    defaultMascot: 'jadzia',
    allowedMascots: ['jadzia', 'hamster', 'bear', 'plaster', 'emoji'],
    heroPromise:
      'Oddziałowa Jadwiga, graficzny opatrunek w kresce dla dorosłych i konkretny 9-dniowy plan bez infantylizmu.',
    procedureExamples: 'Zabieg chirurgii jednego dnia (znamiona/szwy)',
    medsQuestion: 'Czy dziś potrzebna była dodatkowa tabletka przeciwbólowa ponad zalecenie?',
    dressingInstruction:
      'Zdejmij poprzedni opatrunek równolegle do skóry i przyklej świeży, oddychający pasek bez naciągania brzegów.',
    woundHygieneInstruction:
      'Spryskaj szwy zaleconym środkiem odkażającym i delikatnie przyłóż suchy jałowy gazik.',
    keyComfortReminderTitle: '🩹 Suchy opatrunek i chłodne oko Oddziałowej Jadwigi',
    keyComfortReminderBody:
      'Suchy, oddychający opatrunek izoluje szwy od ubrania — wybierz poniżej graficzny styl paska w estetyce kreskówek dla dorosłych.',
    plushBubbleTip:
      'Krótki psik antyseptykiem, przykładamy suchy jałowy gazik bez tarcia i naklejamy świeży opatrunek. Trzy minuty i gotowe.',
    expected9DayScores: [11, 12, 13, 14, 15, 16, 17, 17, 18],
    calendar: [
      {
        day: 1,
        label: 'Doba 1–2',
        title: 'Suchy, bezpieczny plasterek',
        normal: 'Lekka tkliwość po ustąpieniu znieczulenia jest zupełnie naturalna.',
        careTip: 'Przez pierwszą dobę chroń opatrunek przed zamoczeniem.',
      },
      {
        day: 3,
        label: 'Doba 3–4',
        title: 'Krótka toaleta rany i zmiana plastra',
        normal: 'Jasnoróżowy brzeg przy szwach oznacza zdrową pracę tkanek.',
        careTip: 'Odkaź delikatnie, osusz bez pocierania i przyklej świeży plasterek.',
      },
      {
        day: 6,
        label: 'Doba 5–7',
        title: 'Decydujące zrastanie brzegów skóry',
        normal: 'Delikatne swędzenie pod plastrem oznacza, że skóra ładnie się zrasta.',
        careTip: 'Nie drap okolicy szwów i unikaj gwałtownego naciągania skóry.',
      },
      {
        day: 9,
        label: 'Doba 8–9',
        title: 'Koniec ostrej fazy — gotowość do zdjęcia szwów',
        normal: 'Stabilny wykres powyżej 7. doby potwierdza spokojne wygojenie ostrej fazy.',
        careTip: 'Po zdjęciu szwów włączymy żel silikonowy i filtr SPF 50.',
      },
    ],
  },
  {
    id: 'medycyna-estetyczna',
    shortLabel: 'Estetyka',
    fullTitle: 'Medycyna Estetyczna · Bezpieczne gojenie',
    subtitle: 'Laser tulowy, RF mikroigłowa i MySkinCode',
    icon: '💐',
    defaultMascot: 'bouquet',
    allowedMascots: ['bouquet', 'bear', 'hamster', 'emoji', 'jadzia'],
    heroPromise:
      'Nawilżanie i mineralny SPF dzień po dniu prowadzą Twoją skórę do pełnego, kwitnącego bukietu.',
    procedureExamples: 'Protokół laserowy / RF (MySkinCode)',
    medsQuestion: 'Czy potrzebowałaś dziś dodatkowego środka łagodzącego ponad plan domowy?',
    dressingInstruction:
      'Nałóż czystymi dłońmi krem nawilżający, a wychodząc z domu — mineralny filtr SPF 50+.',
    woundHygieneInstruction:
      'Przemyj twarz solą fizjologiczną lub łagodną pianką i osusz ręcznikiem papierowym bez tarcia.',
    keyComfortReminderTitle: '☀️ Codziennie: krem nawilżający + mineralny filtr SPF!',
    keyComfortReminderBody:
      'Krem nawilżający to codzienne ukojenie bariery skóry, a latem i w słońcu mineralny filtr SPF 50+ to jej codzienny parasol ochronny.',
    plushBubbleTip:
      'Porcja kremu barierowego czystymi dłońmi + mineralny SPF 50+. Zero retinolu, zero skubania naskórka i pełen spokój.',
    expected9DayScores: [11, 12, 13, 14, 15, 16, 17, 18, 18],
    calendar: [
      {
        day: 1,
        label: 'Doba 1–2',
        title: 'Ciepło skóry i regularne nawilżanie',
        normal: 'Rumień jak po słońcu uruchamia naturalną przebudowę kolagenu.',
        careTip: 'Krem nawilżający czystymi dłońmi + świeża poszewka na poduszkę.',
      },
      {
        day: 3,
        label: 'Doba 3–4',
        title: 'Mikrozłuszczanie pod ochroną mineralnego SPF',
        normal: 'Lekka szorstkość („kawowy pyłek”) odsłania świeży naskórek.',
        careTip: 'Nie zdrapuj płatków — nawilżaj i stosuj mineralny filtr SPF 50+.',
      },
      {
        day: 6,
        label: 'Doba 5–7',
        title: 'Promienny, gładki naskórek',
        normal: 'Szorstkość mija, a koloryt staje się wyraźnie jaśniejszy.',
        careTip: 'Codziennie rano krem nawilżający i mineralny SPF (jeszcze bez retinolu).',
      },
      {
        day: 9,
        label: 'Doba 8–9',
        title: 'Koniec ostrej fazy — kwitnący efekt!',
        normal: 'Wysoki wykres po 7. dobie potwierdza pełne wyciszenie naskórka.',
        careTip: 'Do zobaczenia na kontrolnym zdjęciu w MySkinCode!',
      },
    ],
  },
  {
    id: 'rany-i-oparzenia',
    shortLabel: 'Rany i oparzenia',
    fullTitle: 'Rany i oparzenia · Bezpieczne gojenie',
    subtitle: 'Rany pozabiegowe, trudno gojące się i oparzeniowe · zdjęcia rany + SLA 2–3 h',
    icon: '🩹',
    defaultMascot: 'plaster',
    allowedMascots: ['plaster', 'jadzia', 'bear', 'hamster', 'emoji'],
    heroPromise:
      'Codzienne zdjęcie rany, ocena wysięku i opatrunków aktywnych oraz szybka informacja zwrotna od lekarza w ciągu 2–3 godzin.',
    procedureExamples: 'Ambulatorium Ran (rany pozabiegowe, trudno gojące się, oparzeniowe)',
    medsQuestion: 'Czy dziś potrzebna była dodatkowa tabletka przeciwbólowa ponad plan lekarski?',
    dressingInstruction:
      'Zmień opatrunek aktywny zgodnie ze schematem chirurga, nie odrywaj na siłę przyschniętych warstw (zwilż solą fizjologiczną).',
    woundHygieneInstruction:
      'Delikatnie oczyść okolicę rany zaleconym preparatem, zrób zdjęcie w dobrym świetle i załóż świeży opatrunek aktywny.',
    keyComfortReminderTitle: '🩹 Codzienne zdjęcie rany i wczesna detekcja (SLA 2–3 h)',
    keyComfortReminderBody:
      'Przy zmianie opatrunku prześlij zdjęcie rany i oceń wysięk oraz brzegi. Wczesna korekta opatrunku przyspiesza naskórkowanie i chroni przed powikłaniami.',
    plushBubbleTip:
      'Delikatne oczyszczenie, zdjęcie rany w dziennym świetle i świeży opatrunek aktywny — lekarz BM Clinic ma bieżący wgląd w postęp gojenia.',
    expected9DayScores: [10, 11, 12, 13, 14, 15, 16, 17, 18],
    calendar: [
      {
        day: 1,
        label: 'Etap 1 · Oczyszczenie',
        title: 'Opracowanie rany i dobór opatrunku aktywnego',
        normal: 'Umiarkowany wysięk i lekka tkliwość na początku procesu oczyszczania rany są naturalne.',
        careTip: 'Stosuj wyłącznie zalecone opatrunki aktywne — unikaj suchych gazików uszkadzających świeży naskórek.',
      },
      {
        day: 3,
        label: 'Etap 2 · Kontrola brzegów',
        title: 'Codzienne zdjęcie i ocena wysięku (SLA 2–3 h)',
        normal: 'Dno rany stopniowo się oczyszcza, a obrzęk i zaczerwienienie wokół brzegów maleją.',
        careTip: 'Wyślij zdjęcie rany przy zmianie opatrunku; przy obfitym wysięku lub gorączce zaznacz pilny alert.',
      },
      {
        day: 6,
        label: 'Etap 3 · Naskórkowanie',
        title: 'Aktywna epitelializacja i zamykanie rany',
        normal: 'Pojawia się delikatny, jasnoróżowy naskórek od brzegów rany oraz zmniejsza się ilość wysięku.',
        careTip: 'Chroń świeży naskórek przed tarciem i utrzymuj wilgotne, czyste środowisko pod opatrunkiem.',
      },
      {
        day: 9,
        label: 'Etap 4 · Prewencja blizn',
        title: 'Ochrona nowej skóry i wczesna terapia laserowa (oparzenia)',
        normal: 'Po zamknięciu naskórka kluczowa jest elastyczność tkanek, aby uniknąć blizn przerostowych i przykurczów.',
        careTip: 'W ranach oparzeniowych ustalamy z lekarzem moment wczesnej interwencji laserowej i fotoprotekcję SPF 50+.',
      },
    ],
  },
];

interface MascotMeta {
  id: MascotId;
  name: string;
  shortName: string;
  badge: string;
  distressedBadge?: string;
  tagline: string;
  greeting: string;
}

const ALL_MASCOTS: Record<MascotId, MascotMeta> = {
  peach: {
    id: 'peach',
    name: 'Brzoskwinia w Aviatorach',
    shortName: 'Brzoskwinia',
    badge: '🍑',
    tagline: 'Dyskrecja, ciemne szkła i zero skrępowania.',
    greeting: 'Brzoskwinia w aviatorach pilnuje 9-dniowego planu — poduszka odciążająca robi tu całą różnicę.',
  },
  flamingo: {
    id: 'flamingo',
    name: 'Flaming Stoik',
    shortName: 'Flaming',
    badge: '🦩',
    tagline: 'Chłodna elegancja, lekki krok i gładka kompresja.',
    greeting: 'Flaming Stoik przypomina: 20 minut marszu i wygładzona pończocha w dole podkolanowym.',
  },
  bouquet: {
    id: 'bouquet',
    name: 'Botanika Pop-Art',
    shortName: 'Botanika',
    badge: '💐',
    distressedBadge: '🥀',
    tagline: 'Wyrazisty kontur, bariera skóry i SPF 50+.',
    greeting: 'Krem barierowy + mineralny SPF 50+ bez kombinowania — skóra odwdzięczy się spokojnym kolorytem.',
  },
  bear: {
    id: 'bear',
    name: 'Niedźwiedź Stoik',
    shortName: 'Niedźwiedź',
    badge: '🐻',
    tagline: 'Stoicki spokój, kubek czarnej kawy i konkret.',
    greeting: 'Niedźwiedź Stoik czuwa nad wykresem — bez paniki, krok po kroku do 9. doby.',
  },
  hamster: {
    id: 'hamster',
    name: 'Chomik Analityk',
    shortName: 'Analityk',
    badge: '🐹',
    tagline: 'Grube oprawki, stoper i twarde dane z 9 dni.',
    greeting: 'Chomik Analityk lubi wykresy rosnące: dwie krótkie informacje dziennie i mamy pełną kontrolę.',
  },
  plaster: {
    id: 'plaster',
    name: 'Opatrunek Graficzny',
    shortName: 'Opatrunek',
    badge: '🩹',
    tagline: 'Komiksowa kreska, raster i minimalistyczny detal.',
    greeting: 'Opatrunek Graficzny pilnuje suchej linii szwów i wspinaczki wykresu do 18 punktów.',
  },
  jadzia: {
    id: 'jadzia',
    name: 'Oddziałowa Jadwiga',
    shortName: 'Jadwiga',
    badge: '👩‍⚕️',
    tagline: 'Okulary cat-eye, podwójne espresso i życzliwa ironia.',
    greeting:
      'Tu Oddziałowa Jadwiga. Widziałam już tysiąc takich zabiegów przed pierwszą kawą — trzymamy się zaleceń i nie dramatyzujemy.',
  },
  emoji: {
    id: 'emoji',
    name: 'Klasyk z Brewką',
    shortName: 'Klasyk',
    badge: '😏',
    distressedBadge: '🤨',
    tagline: 'Uniesiona brew i czytelny sygnał 10:10.',
    greeting: 'Krótko i po dorosłemu — w każdej chwili możesz zmienić postać towarzyszącą.',
  },
};

const PANI_JADZIA_QUOTES: string[] = [
  'Spokojnie, widziałam już tysiąc takich szwów jeszcze przed pierwszym porannym espresso. Zero szorowania rany, jeden konkretny psik antyseptykiem, suchy opatrunek i wracasz do swoich spraw — bez zbędnego bohaterstwa.',
  'Kiedyś owijało się palec trzema metrami gazy tak, że pół dzielnicy pytało o wypadek przy pracy. Dziś przyklejamy cienki oddychający pasek, odhaczamy dobę na wykresie i pozwalamy tkankom robić swoje w ciszy.',
  'Koło piątej doby pod opatrunkiem zacznie lekko swędzieć i gwarantuję, że ręka sama powędruje w tamtą stronę. Nie drapiemy — to fibroblasty spinają kolagen, a nie komary. Podpisano: Jadwiga.',
  'Między podwójną czarną kawą a obchodem przypominam: umyj dłonie, osusz okolicę szwów przykładając jałowy gazik i nie sprawdzaj co pół godziny, „czy już się zrosło”. Zrosło się dokładnie na tyle, na ile miało w tej dobie.',
  'Wskazówki zegara na 10:10 oznaczają nudę kliniczną — a w medycynie nuda to najlepszy możliwy komplement. Jeśli jednak cokolwiek wymaga konsultacji, wysyłasz sygnał Milence jednym kliknięciem, bez czekania do jutra.',
];

type KidsPlasterStyleId = 'stars' | 'hearts' | 'suns' | 'paws';

const KIDS_COLORFUL_PLASTERS: {
  id: KidsPlasterStyleId;
  label: string;
  bgGrad: [string, string];
  padColor: string;
  accentColor: string;
  motif: string;
}[] = [
  {
    id: 'stars',
    label: 'Kreska Noir · Espresso',
    bgGrad: ['#334155', '#1E293B'],
    padColor: '#F8FAFC',
    accentColor: '#0F172A',
    motif: '☕ 10:10',
  },
  {
    id: 'hearts',
    label: 'Pop-Art Kontur',
    bgGrad: ['#4C1D95', '#312E81'],
    padColor: '#F5F3FF',
    accentColor: '#6D28D9',
    motif: '⚡ SPOKÓJ',
  },
  {
    id: 'suns',
    label: 'Bauhaus Szałwia',
    bgGrad: ['#1E5641', '#134E4A'],
    padColor: '#ECFDF5',
    accentColor: '#065F46',
    motif: '▣ BEZ DRAMATU',
  },
  {
    id: 'paws',
    label: 'Tytan Minimal',
    bgGrad: ['#57534E', '#292524'],
    padColor: '#FAF9F6',
    accentColor: '#44403C',
    motif: '✦ PROTOKÓŁ',
  },
];

/**
 * Rozstrzelone kąty (co 27°: -22°, -49°, -76°, -104°, -131°, -158°) + WYRAŹNE EMOTIKONY BUZIEK!
 * Zero nachodzenia na siebie nawet na małym ekranie telefonu!
 */
const LEFT_PAIN_CLOCK_NODES = [
  {
    score: 0,
    angleDeg: -22,
    face: '😌',
    shortLabel: 'Nic nie boli',
    detailLabel: '😌 Nic nie boli (6/6 pkt)',
  },
  {
    score: 1,
    angleDeg: -49,
    face: '🙂',
    shortLabel: 'Malutko',
    detailLabel: '🙂 Malutko — optymalnie (5/6 pkt)',
  },
  {
    score: 2,
    angleDeg: -76,
    face: '😐',
    shortLabel: 'Cokolwiek',
    detailLabel: '😐 Cokolwiek / lekko (4/6 pkt)',
  },
  {
    score: 3,
    angleDeg: -104,
    face: '😕',
    shortLabel: 'Dokucza',
    detailLabel: '😕 Dokucza — wąs opada (3/6 pkt)',
  },
  {
    score: 4,
    angleDeg: -131,
    face: '😣',
    shortLabel: 'Mocno boli',
    detailLabel: '😣 Mocno boli (2/6 pkt)',
  },
  {
    score: 5,
    angleDeg: -158,
    face: '😢',
    shortLabel: 'Bardzo boli',
    detailLabel: '😢 Bardzo boli — pilny kontakt (1/6 pkt)',
  },
];

const RIGHT_DISTRESS_CLOCK_NODES = [
  {
    score: 0,
    angleDeg: 22,
    face: '😌',
    shortLabel: 'Brak objawów',
    detailLabel: '😌 Brak niepokoju (6/6 pkt)',
  },
  {
    score: 1,
    angleDeg: 49,
    face: '😊',
    shortLabel: 'Spokojnie',
    detailLabel: '😊 Spokojne 10:10 (5/6 pkt)',
  },
  {
    score: 2,
    angleDeg: 76,
    face: '🤔',
    shortLabel: 'Pytanie',
    detailLabel: '🤔 Lekki dyskomfort/pytanie (4/6 pkt)',
  },
  {
    score: 3,
    angleDeg: 104,
    face: '😟',
    shortLabel: 'Konsultacja',
    detailLabel: '😟 Budzi niepokój — wąs opada (3/6 pkt)',
  },
  {
    score: 4,
    angleDeg: 131,
    face: '😥',
    shortLabel: 'Duży niepokój',
    detailLabel: '😥 Wyraźny niepokój (2/6 pkt)',
  },
  {
    score: 5,
    angleDeg: 158,
    face: '🫂',
    shortLabel: 'Pilny telefon',
    detailLabel: '🫂 Proszę o pilną rozmowę (1/6 pkt)',
  },
];

type ReminderIntervalId = 'every4h' | 'every6h' | 'morning_evening' | 'after_toilet';

const REMINDER_RHYTHMS: { id: ReminderIntervalId; label: string }[] = [
  { id: 'every4h', label: 'Co 4 godz.' },
  { id: 'every6h', label: 'Co 6 godz.' },
  { id: 'morning_evening', label: '8:00 i 20:00' },
  { id: 'after_toilet', label: 'Po toalecie' },
];

export function computeHealingProgressPoints(
  painLevel: number,
  worryLevel: number,
  extraPainMeds: boolean
): number {
  const painPts = Math.max(1, 6 - Math.min(5, Math.max(0, painLevel)));
  const worryPts = Math.max(1, 6 - Math.min(5, Math.max(0, worryLevel)));
  const medsPts = extraPainMeds ? 2 : 6;
  return Math.min(18, Math.max(3, painPts + worryPts + medsPts));
}

function playGentleCareChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [523.25, 659.25, 783.99].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const start = ctx.currentTime + idx * 0.11;
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.09, start + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.55);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.6);
    });
  } catch {}
}

/** Ikona postaci w estetyce kreskówek dla dorosłych (wyrazisty czarny kontur tuszem, półprzymknięte powieki, asymetryczna brew, okulary/atrybuty) */
function AdultCompanionBadgeSvg({
  id,
  distressed = false,
  className = 'h-12 w-12',
}: {
  id: MascotId;
  distressed?: boolean;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
      <circle cx="42" cy="43" r="31" fill="rgba(26,21,40,0.12)" />
      {id === 'peach' && (
        <g stroke="#1A1528" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M40 18 C24 14, 13 28, 16 45 C18 60, 31 68, 40 69 C49 68, 62 60, 64 45 C67 28, 56 14, 40 18 Z"
            fill="#F6A17A"
          />
          <path d="M40 18 C43 26, 43 40, 40 52" fill="none" stroke="rgba(26,21,40,0.35)" strokeWidth="2" />
          <path d="M41 17 C46 9, 57 10, 56 18 C50 20, 45 19, 41 17 Z" fill="#2E9467" />
          <path d="M19 36 H37 L35 46 Q27 49 21 44 Z" fill="#1E293B" />
          <path d="M43 36 H61 L59 44 Q53 49 45 46 Z" fill="#1E293B" />
          <line x1="37" y1="37" x2="43" y2="37" />
          <line x1="23" y1="39" x2="29" y2="44" stroke="#94A3B8" strokeWidth="1.8" />
          <line x1="47" y1="39" x2="53" y2="44" stroke="#94A3B8" strokeWidth="1.8" />
          <path d={distressed ? 'M21 31 L35 34' : 'M21 32 L35 31'} fill="none" />
          <path d={distressed ? 'M45 34 L59 31' : 'M45 28 Q53 25 60 30'} fill="none" />
          <path d={distressed ? 'M33 57 Q40 53 47 57' : 'M32 55 Q41 59 50 52'} fill="none" />
        </g>
      )}
      {id === 'flamingo' && (
        <g stroke="#1A1528" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="40" cy="40" r="30" fill="#E2E8F0" />
          <path d="M28 68 C27 52, 34 46, 39 36 C42 29, 34 19, 44 16 C53 14, 58 22, 55 30 C52 38, 45 42, 47 68" fill="#E86A92" />
          <path d="M54 24 C63 25, 66 31, 62 36 L53 31 Z" fill="#1E293B" />
          <rect x="42" y="20" width="11" height="8" rx="2" fill="#F8FAFC" />
          <line x1="42" y1="23.5" x2="53" y2="23.5" stroke="#1A1528" strokeWidth="2" />
          <circle cx="48" cy="25.5" r="1.6" fill="#1A1528" stroke="none" />
          <path d="M42 16 L53 14" fill="none" />
        </g>
      )}
      {id === 'bouquet' && (
        <g stroke="#1A1528" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="40" cy="40" r="30" fill="#F5F3FF" strokeWidth="2.4" />
          {/* Zielone łodygi przewiązane wstążką */}
          <path d="M31 40 L37 64 M40 36 L40 65 M49 40 L43 64" fill="none" stroke="#15803D" strokeWidth="3.2" />
          {/* Liście */}
          <path d="M26 49 C19 46, 18 39, 25 38 C28 41, 29 45, 26 49 Z" fill={distressed ? '#94A3B8' : '#22C55E'} />
          <path d="M54 49 C61 46, 62 39, 55 38 C52 41, 51 45, 54 49 Z" fill={distressed ? '#94A3B8' : '#16A34A'} />
          <path d="M34 24 C32 16, 39 13, 41 20 Z" fill={distressed ? '#94A3B8' : '#34D399'} />
          {/* Lewy kwiatek (różowy, 5 płatków) */}
          <g transform="translate(26 32)">
            <circle cx="0" cy="-6" r="4.6" fill={distressed ? '#CBD5E1' : '#F472B6'} />
            <circle cx="5.7" cy="-1.8" r="4.6" fill={distressed ? '#CBD5E1' : '#F472B6'} />
            <circle cx="3.5" cy="4.8" r="4.6" fill={distressed ? '#CBD5E1' : '#F472B6'} />
            <circle cx="-3.5" cy="4.8" r="4.6" fill={distressed ? '#CBD5E1' : '#F472B6'} />
            <circle cx="-5.7" cy="-1.8" r="4.6" fill={distressed ? '#CBD5E1' : '#F472B6'} />
            <circle cx="0" cy="0" r="3.4" fill="#FDE047" />
          </g>
          {/* Prawy kwiatek (lawendowy, 5 płatków) */}
          <g transform="translate(54 32)">
            <circle cx="0" cy="-6" r="4.6" fill={distressed ? '#CBD5E1' : '#A78BFA'} />
            <circle cx="5.7" cy="-1.8" r="4.6" fill={distressed ? '#CBD5E1' : '#A78BFA'} />
            <circle cx="3.5" cy="4.8" r="4.6" fill={distressed ? '#CBD5E1' : '#A78BFA'} />
            <circle cx="-3.5" cy="4.8" r="4.6" fill={distressed ? '#CBD5E1' : '#A78BFA'} />
            <circle cx="-5.7" cy="-1.8" r="4.6" fill={distressed ? '#CBD5E1' : '#A78BFA'} />
            <circle cx="0" cy="0" r="3.4" fill="#FDE68A" />
          </g>
          {/* Środkowy główny kwiat (brzoskwiniowo-koralowy, 5 płatków) */}
          <g transform="translate(40 24)">
            <circle cx="0" cy="-7" r="5.3" fill={distressed ? '#E2E8F0' : '#FB7185'} />
            <circle cx="6.6" cy="-2.2" r="5.3" fill={distressed ? '#E2E8F0' : '#FB7185'} />
            <circle cx="4.1" cy="5.6" r="5.3" fill={distressed ? '#E2E8F0' : '#FB7185'} />
            <circle cx="-4.1" cy="5.6" r="5.3" fill={distressed ? '#E2E8F0' : '#FB7185'} />
            <circle cx="-6.6" cy="-2.2" r="5.3" fill={distressed ? '#E2E8F0' : '#FB7185'} />
            <circle cx="0" cy="0" r="4" fill="#FACC15" />
          </g>
          {/* Kokardka na łodygach */}
          <path d="M35 53 L45 53 L43 58 L37 58 Z" fill="#EC4899" />
          <path d="M35 55.5 C29 52, 29 59, 35 56.5 Z" fill="#F472B6" />
          <path d="M45 55.5 C51 52, 51 59, 45 56.5 Z" fill="#F472B6" />
        </g>
      )}
      {id === 'bear' && (
        <g stroke="#1A1528" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="22" cy="22" r="9" fill="#8C6246" />
          <circle cx="58" cy="22" r="9" fill="#8C6246" />
          <rect x="17" y="18" width="46" height="48" rx="20" fill="#9C6F52" />
          <ellipse cx="40" cy="49" rx="13" ry="10" fill="#D6BCAA" />
          <rect x="36" y="42" width="8" height="5" rx="2.5" fill="#1A1528" />
          <rect x="25" y="31" width="11" height="8" rx="3" fill="#FFFFFF" />
          <rect x="44" y="31" width="11" height="8" rx="3" fill="#FFFFFF" />
          <path d="M25 34.5 H36 M44 34.5 H55" stroke="#1A1528" strokeWidth="2.2" />
          <circle cx="31" cy="36.5" r="1.8" fill="#1A1528" stroke="none" />
          <circle cx="50" cy="36.5" r="1.8" fill="#1A1528" stroke="none" />
          <path d="M24 27 L36 28" fill="none" />
          <path d="M44 25 Q50 22 56 26" fill="none" />
          <path d={distressed ? 'M34 54 L46 54' : 'M34 53 Q41 56 48 51'} fill="none" />
        </g>
      )}
      {id === 'hamster' && (
        <g stroke="#1A1528" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="23" cy="22" r="9" fill="#C99364" />
          <circle cx="57" cy="22" r="9" fill="#C99364" />
          <rect x="17" y="20" width="46" height="46" rx="21" fill="#DFA878" />
          <circle cx="31" cy="37" r="8.5" fill="#FFFFFF" strokeWidth="3.2" />
          <circle cx="49" cy="37" r="8.5" fill="#FFFFFF" strokeWidth="3.2" />
          <line x1="39.5" y1="37" x2="40.5" y2="37" strokeWidth="3.2" />
          <line x1="23" y1="35" x2="39" y2="35" strokeWidth="2" />
          <line x1="41" y1="35" x2="57" y2="35" strokeWidth="2" />
          <circle cx="32" cy="38.5" r="1.8" fill="#1A1528" stroke="none" />
          <circle cx="50" cy="38.5" r="1.8" fill="#1A1528" stroke="none" />
          <path d="M44 25 Q51 22 57 26" fill="none" />
          <path d="M34 52 Q40 55 47 51" fill="none" />
        </g>
      )}
      {id === 'plaster' && (
        <g stroke="#1A1528" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <g transform="rotate(-18 40 40)">
            <rect x="10" y="25" width="60" height="30" rx="14" fill="#334155" />
            <rect x="27" y="28" width="26" height="24" rx="6" fill="#F8FAFC" />
            <line x1="32" y1="36" x2="38" y2="36" />
            <line x1="42" y1="35" x2="48" y2="34" />
            <circle cx="35" cy="39" r="1.6" fill="#1A1528" stroke="none" />
            <circle cx="45" cy="39" r="1.6" fill="#1A1528" stroke="none" />
            <path d="M35 46 Q41 49 46 45" fill="none" />
          </g>
        </g>
      )}
      {id === 'jadzia' && (
        <g stroke="#1A1528" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 36 C20 18, 60 18, 58 36" fill="#CBD5E1" />
          <path d="M25 22 L30 11 H50 L55 22 Z" fill="#FFFFFF" />
          <path d="M40 14 V19 M37.5 16.5 H42.5" stroke="#1E6B4B" strokeWidth="2.4" />
          <rect x="22" y="24" width="36" height="40" rx="17" fill="#F4D5C2" />
          <path d="M20 36 L37 37 L35 44 L23 43 Z" fill="#FDF2F8" stroke="#6B1D49" strokeWidth="2.8" />
          <path d="M60 36 L43 37 L45 44 L57 43 Z" fill="#FDF2F8" stroke="#6B1D49" strokeWidth="2.8" />
          <line x1="37" y1="38" x2="43" y2="38" stroke="#6B1D49" strokeWidth="2.4" />
          <circle cx="30" cy="40.5" r="1.7" fill="#1A1528" stroke="none" />
          <circle cx="50" cy="40.5" r="1.7" fill="#1A1528" stroke="none" />
          <path d="M44 31 Q51 28 57 32" fill="none" />
          <path d="M34 53 Q41 56 47 51" fill="none" stroke="#7F1D1D" />
        </g>
      )}
      {id === 'emoji' && (
        <g stroke="#1A1528" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="40" cy="40" r="28" fill={distressed ? '#FDE68A' : '#A7F3D0'} />
          <rect x="24" y="33" width="12" height="8" rx="3" fill="#FFFFFF" />
          <rect x="44" y="33" width="12" height="8" rx="3" fill="#FFFFFF" />
          <line x1="24" y1="36.5" x2="36" y2="36.5" />
          <line x1="44" y1="36.5" x2="56" y2="36.5" />
          <circle cx="31" cy="38.5" r="1.7" fill="#1A1528" stroke="none" />
          <circle cx="51" cy="38.5" r="1.7" fill="#1A1528" stroke="none" />
          <path d="M24 29 L35 30" fill="none" />
          <path d={distressed ? 'M44 30 L56 27' : 'M44 26 Q51 23 57 28'} fill="none" />
          <path d={distressed ? 'M33 53 Q40 49 47 53' : 'M32 51 Q41 56 50 49'} fill="none" />
        </g>
      )}
    </svg>
  );
}

/** Graficzny pasek opatrunkowy SVG w stylistyce kreskówek dla dorosłych */
function ColorfulKidsPlasterSvg({
  variant,
  selected,
}: {
  variant: (typeof KIDS_COLORFUL_PLASTERS)[number];
  selected: boolean;
}) {
  return (
    <svg
      viewBox="0 0 180 68"
      className={`h-16 w-full drop-shadow transition-transform ${
        selected ? 'scale-[1.03]' : ''
      }`}
      role="img"
      aria-label={variant.label}
    >
      <defs>
        <linearGradient id={`kp-${variant.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={variant.bgGrad[0]} />
          <stop offset="100%" stopColor={variant.bgGrad[1]} />
        </linearGradient>
      </defs>
      <rect
        x="4"
        y="6"
        width="172"
        height="56"
        rx="18"
        fill={`url(#kp-${variant.id})`}
        stroke="#1A1528"
        strokeWidth="3"
      />
      <line x1="16" y1="16" x2="26" y2="52" stroke="rgba(255,255,255,0.22)" strokeWidth="2" />
      <line x1="24" y1="16" x2="34" y2="52" stroke="rgba(255,255,255,0.16)" strokeWidth="2" />
      <line x1="146" y1="16" x2="156" y2="52" stroke="rgba(255,255,255,0.22)" strokeWidth="2" />
      <line x1="154" y1="16" x2="164" y2="52" stroke="rgba(255,255,255,0.16)" strokeWidth="2" />
      <rect
        x="40"
        y="12"
        width="100"
        height="44"
        rx="10"
        fill={variant.padColor}
        stroke="#1A1528"
        strokeWidth="2.4"
      />
      <text
        x="90"
        y="38.5"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="800"
        letterSpacing="0.05em"
        fill={variant.accentColor}
      >
        {variant.motif}
      </text>
    </svg>
  );
}

/** Duży portret postaci w nurcie „Adult Animation” (wyrazisty kontur tuszem, półprzymknięte powieki, uniesiona brew, espresso i podkładka kliniczna) */
function CareHelperAvatar({
  character,
  celebrating,
}: {
  character: PlushReminderCharacter;
  celebrating: boolean;
}) {
  return (
    <div className="relative flex h-36 w-36 sm:h-40 sm:w-40 shrink-0 items-center justify-center select-none mx-auto sm:mx-0">
      <div
        aria-hidden="true"
        className="absolute inset-1 rounded-3xl bg-gradient-to-tr from-[#CBD5E1] via-[#E2E8F0] to-[#D1FAE5] border-2 border-[#1A1528]/15"
      />
      {character === 'jadzia' ? (
        <svg
          viewBox="12 8 136 144"
          className={`relative z-10 h-full w-full p-1 transition-transform duration-300 ${
            celebrating ? 'scale-105' : ''
          }`}
          role="img"
          aria-label="Oddziałowa Jadwiga w stylistyce kreskówki dla dorosłych"
        >
          <g stroke="#1A1528" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M24 148 C28 114, 132 114, 136 148 Z" fill="#F8FAFC" />
            <polygon points="65,116 80,144 95,116" fill="#1E293B" />
            <path d="M58 116 L72 146 M102 116 L88 146" fill="none" />
            <path d="M36 74 C30 38, 52 20, 80 20 C108 20, 130 38, 124 74 Z" fill="#CBD5E1" />
            <path d="M46 38 Q80 28 114 38" fill="none" stroke="#94A3B8" strokeWidth="2.2" />
            <polygon points="44,40 53,13 107,13 116,40" fill="#FFFFFF" />
            <path d="M80 19 V31 M74 25 H86" stroke="#1E6B4B" strokeWidth="3.2" />
            <path
              d="M47 54 C47 38, 113 38, 113 54 L110 86 C108 104, 92 114, 80 114 C68 114, 52 104, 50 86 Z"
              fill="#F3D3BD"
            />
            <path d="M55 88 L61 91 M105 88 L99 91" stroke="rgba(26,21,40,0.45)" strokeWidth="2" />
            <polygon points="42,64 76,67 72,79 47,77" fill="#FFF1F2" stroke="#6B1D49" strokeWidth="3.2" />
            <polygon points="118,64 84,67 88,79 113,77" fill="#FFF1F2" stroke="#6B1D49" strokeWidth="3.2" />
            <line x1="76" y1="69" x2="84" y2="69" stroke="#6B1D49" strokeWidth="3" />
            <line x1="48" y1="69.5" x2="72" y2="70.5" strokeWidth="2.2" />
            <line x1="88" y1="70.5" x2="112" y2="69.5" strokeWidth="2.2" />
            <circle cx="62" cy="73.5" r="2.6" fill="#1A1528" stroke="none" />
            <circle cx="98" cy="73.5" r="2.6" fill="#1A1528" stroke="none" />
            <path d="M49 58 L71 60" fill="none" />
            <path d="M88 56 Q101 50 112 57" fill="none" />
            <path d="M80 71 L77 86 L83 87" fill="none" strokeWidth="2.2" />
            <path d="M68 97 Q82 102 93 94" fill="none" stroke="#7F1D1D" strokeWidth="3" />
            <rect x="102" y="114" width="28" height="30" rx="5" fill="#1E293B" />
            <path d="M130 120 H136 C139 120, 139 136, 136 136 H130" fill="none" />
            <text x="116" y="133" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#A7F3D0" stroke="none">
              2×☕
            </text>
            <path d="M111 108 Q114 102 111 97 M121 108 Q124 102 121 97" fill="none" stroke="#64748B" strokeWidth="2" />
          </g>
        </svg>
      ) : character === 'bear' ? (
        <svg
          viewBox="12 10 136 142"
          className={`relative z-10 h-full w-full p-1 transition-transform duration-300 ${
            celebrating ? 'scale-105' : ''
          }`}
          role="img"
          aria-label="Niedźwiedź Stoik w stylistyce kreskówki dla dorosłych"
        >
          <g stroke="#1A1528" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 148 C24 112, 136 112, 140 148 Z" fill="#1E293B" />
            <rect x="60" y="108" width="40" height="16" rx="5" fill="#334155" />
            <circle cx="42" cy="34" r="14" fill="#7C5338" />
            <circle cx="118" cy="34" r="14" fill="#7C5338" />
            <rect x="34" y="28" width="92" height="86" rx="30" fill="#8D6043" />
            <path d="M42 84 L49 88 M43 91 L50 95" stroke="rgba(26,21,40,0.4)" strokeWidth="2" />
            <rect x="58" y="72" width="44" height="32" rx="14" fill="#D5B8A3" />
            <rect x="72" y="74" width="16" height="9" rx="4" fill="#1A1528" />
            <circle cx="66" cy="94" r="1" fill="#1A1528" stroke="none" />
            <circle cx="71" cy="97" r="1" fill="#1A1528" stroke="none" />
            <circle cx="89" cy="97" r="1" fill="#1A1528" stroke="none" />
            <circle cx="94" cy="94" r="1" fill="#1A1528" stroke="none" />
            <rect x="48" y="50" width="22" height="15" rx="5" fill="#FFFFFF" />
            <rect x="90" y="50" width="22" height="15" rx="5" fill="#FFFFFF" />
            <rect x="48" y="50" width="22" height="7.5" rx="3" fill="#6E4730" />
            <rect x="90" y="50" width="22" height="7.5" rx="3" fill="#6E4730" />
            <circle cx="60" cy="60.5" r="2.5" fill="#1A1528" stroke="none" />
            <circle cx="102" cy="60.5" r="2.5" fill="#1A1528" stroke="none" />
            <path d="M47 44 L69 46" fill="none" />
            <path d="M91 42 Q103 36 114 43" fill="none" />
            <path d="M69 92 Q81 95 92 89" fill="none" />
            <rect x="30" y="124" width="34" height="14" rx="5" fill="#E2E8F0" />
            <line x1="43" y1="124" x2="43" y2="138" />
            <line x1="51" y1="124" x2="51" y2="138" />
            <rect x="102" y="118" width="24" height="26" rx="4" fill="#F8FAFC" />
            <text x="114" y="135" textAnchor="middle" fontSize="9" fontWeight="800" fill="#1A1528" stroke="none">
              OK
            </text>
          </g>
        </svg>
      ) : (
        <svg
          viewBox="12 10 136 142"
          className={`relative z-10 h-full w-full p-1 transition-transform duration-300 ${
            celebrating ? 'scale-105' : ''
          }`}
          role="img"
          aria-label="Chomik Analityk w stylistyce kreskówki dla dorosłych"
        >
          <g stroke="#1A1528" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M26 148 C30 116, 130 116, 134 148 Z" fill="#E2E8F0" />
            <polygon points="68,116 80,130 92,116" fill="#0F172A" />
            <circle cx="44" cy="36" r="14" fill="#C68B59" />
            <circle cx="116" cy="36" r="14" fill="#C68B59" />
            <rect x="36" y="30" width="88" height="86" rx="34" fill="#DDA16E" />
            <path d="M54 84 C54 70, 106 70, 106 84 L102 112 H58 Z" fill="#FAF5EF" />
            <circle cx="62" cy="60" r="15" fill="#FFFFFF" strokeWidth="4" />
            <circle cx="98" cy="60" r="15" fill="#FFFFFF" strokeWidth="4" />
            <line x1="77" y1="60" x2="83" y2="60" strokeWidth="4" />
            <line x1="36" y1="58" x2="47" y2="59" strokeWidth="3.2" />
            <line x1="113" y1="59" x2="124" y2="58" strokeWidth="3.2" />
            <line x1="48" y1="56" x2="76" y2="56" strokeWidth="2.4" />
            <line x1="84" y1="56" x2="112" y2="56" strokeWidth="2.4" />
            <circle cx="64" cy="62" r="2.6" fill="#1A1528" stroke="none" />
            <circle cx="100" cy="62" r="2.6" fill="#1A1528" stroke="none" />
            <path d="M90 41 Q102 36 112 43" fill="none" />
            <polygon points="76,75 84,75 80,81" fill="#1A1528" />
            <path d="M70 91 Q81 95 91 88" fill="none" />
            <rect x="92" y="112" width="34" height="32" rx="5" fill="#FFFFFF" />
            <polyline points="97,136 105,130 113,126 121,119" fill="none" stroke="#1E6B4B" strokeWidth="2.8" />
          </g>
        </svg>
      )}
    </div>
  );
}

/** Wyraziste, niezależne od fontów systemowych ikony SVG buziek na Tarczy Zegarowej 10:10 */
function ClockMoodFaceSvg({
  score,
  side,
}: {
  score: number;
  side: 'pain' | 'worry';
}) {
  const palette: Record<number, { bg: string; rim: string; cheek: string; ink: string }> = {
    0: { bg: '#D1FAE5', rim: '#059669', cheek: '#6EE7B7', ink: '#064E3B' },
    1: { bg: '#ECFCCB', rim: '#65A30D', cheek: '#BEF264', ink: '#365314' },
    2: { bg: '#FEF9C3', rim: '#CA8A04', cheek: '#FDE047', ink: '#713F12' },
    3: { bg: '#FFEDD5', rim: '#EA580C', cheek: '#FDBA74', ink: '#7C2D12' },
    4: { bg: '#FFE4E6', rim: '#E11D48', cheek: '#FDA4AF', ink: '#881337' },
    5: { bg: '#FECDD3', rim: '#BE123C', cheek: '#FB7185', ink: '#4C0519' },
  };
  const c = palette[score] ?? palette[1];
  return (
    <svg
      viewBox="0 0 36 36"
      className="h-7 w-7 sm:h-8 sm:w-8 shrink-0 drop-shadow-[0_1px_2px_rgba(0,0,0,0.12)]"
      aria-hidden="true"
    >
      <circle cx="18" cy="18" r="16" fill={c.bg} stroke={c.rim} strokeWidth="2.2" />
      <circle cx="18" cy="18" r="13.5" fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth="1" />
      {score <= 1 && (
        <>
          <circle cx="10.5" cy="21" r="2.2" fill={c.cheek} opacity="0.7" />
          <circle cx="25.5" cy="21" r="2.2" fill={c.cheek} opacity="0.7" />
        </>
      )}
      {/* Oczy */}
      {score === 0 && (
        <>
          <path d="M10.5 15.5 Q13 12.8 15.5 15.5" fill="none" stroke={c.ink} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M20.5 15.5 Q23 12.8 25.5 15.5" fill="none" stroke={c.ink} strokeWidth="2.2" strokeLinecap="round" />
        </>
      )}
      {score === 1 && (
        <>
          <circle cx="13" cy="15" r="2" fill={c.ink} />
          <circle cx="23" cy="15" r="2" fill={c.ink} />
        </>
      )}
      {score === 2 && (
        <>
          <circle cx="13" cy="15.5" r="1.9" fill={c.ink} />
          <circle cx="23" cy="15.5" r="1.9" fill={c.ink} />
          {side === 'worry' && (
            <path d="M20.5 11.5 Q23.5 10 26 11.8" fill="none" stroke={c.ink} strokeWidth="1.7" strokeLinecap="round" />
          )}
        </>
      )}
      {score === 3 && (
        <>
          <circle cx="13" cy="16" r="1.9" fill={c.ink} />
          <circle cx="23" cy="16" r="1.9" fill={c.ink} />
          <path d="M10 12.5 L15.5 11.2" fill="none" stroke={c.ink} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M26 12.5 L20.5 11.2" fill="none" stroke={c.ink} strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}
      {score === 4 && (
        <>
          <path d="M10.5 13.5 L15 16 L10.5 18" fill="none" stroke={c.ink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M25.5 13.5 L21 16 L25.5 18" fill="none" stroke={c.ink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {score === 5 && (
        <>
          <circle cx="13" cy="15.5" r="2" fill={c.ink} />
          <circle cx="23" cy="15.5" r="2" fill={c.ink} />
          <path d="M10 12 L15.5 10.5" fill="none" stroke={c.ink} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M26 12 L20.5 10.5" fill="none" stroke={c.ink} strokeWidth="1.8" strokeLinecap="round" />
          {side === 'pain' ? (
            <path d="M11 19 C9.5 22, 12.5 23, 12 20.5 Z" fill="#0284C7" />
          ) : (
            <path d="M25 19 C23.5 22, 26.5 23, 26 20.5 Z" fill="#0284C7" />
          )}
        </>
      )}
      {/* Usta */}
      {score === 0 && (
        <path d="M12 21.5 Q18 27 24 21.5" fill="none" stroke={c.ink} strokeWidth="2.3" strokeLinecap="round" />
      )}
      {score === 1 && (
        <path d="M13 22 Q18 25.8 23 22" fill="none" stroke={c.ink} strokeWidth="2.2" strokeLinecap="round" />
      )}
      {score === 2 && (
        <line x1="13" y1="23.5" x2="23" y2="23.5" stroke={c.ink} strokeWidth="2.2" strokeLinecap="round" />
      )}
      {score === 3 && (
        <path d="M13 25 Q18 21.8 23 25" fill="none" stroke={c.ink} strokeWidth="2.2" strokeLinecap="round" />
      )}
      {score === 4 && (
        <path d="M12.5 25.5 Q18 21 23.5 25.5" fill="none" stroke={c.ink} strokeWidth="2.3" strokeLinecap="round" />
      )}
      {score === 5 && (
        <path d="M12 26 Q18 20.5 24 26" fill="none" stroke={c.ink} strokeWidth="2.4" strokeLinecap="round" />
      )}
    </svg>
  );
}

/**
 * POWIĘKSZONA, ROZSTRZELONA TARCZA ZEGAROWA (WSKAZÓWKI-WĄSY 10:10)
 * - Duże emotikony buziek na każdym przycisku (jak w skali liniowej!) + zero nachodzenia!
 * - Pastelowo-pistacjowa zieleń (#2E9467 / #A7F3D0) dla pozytywnych objawów i uniesionych wąsów!
 */
function MustacheClockRosetta({
  painLevel,
  worryLevel,
  onSelectPain,
  onSelectWorry,
  centerMascot,
  compactMobile,
}: {
  painLevel: number;
  worryLevel: number;
  onSelectPain: (v: number) => void;
  onSelectWorry: (v: number) => void;
  centerMascot: MascotMeta;
  compactMobile: boolean;
}) {
  const leftNode = LEFT_PAIN_CLOCK_NODES[painLevel] || LEFT_PAIN_CLOCK_NODES[1];
  const rightNode = RIGHT_DISTRESS_CLOCK_NODES[worryLevel] || RIGHT_DISTRESS_CLOCK_NODES[1];
  const isDrooping = painLevel >= 3 || worryLevel >= 3;
  const centerIcon =
    isDrooping && centerMascot.distressedBadge
      ? centerMascot.distressedBadge
      : centerMascot.badge;

  // Większy promień rozstrzelenia (42.5%), dzięki czemu 6 przycisków po lewej i 6 po prawej nigdy na siebie nie nachodzi!
  const getPosPct = (angleDeg: number) => {
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    const radiusX = 41.8;
    const radiusY = 42.8;
    return {
      left: `${(50 + radiusX * Math.cos(rad)).toFixed(3)}%`,
      top: `${(50 + radiusY * Math.sin(rad)).toFixed(3)}%`,
    };
  };

  return (
    <div className="space-y-3.5">
      {/* Zwięzłe 2 etykiety osi */}
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-2xl bg-[#E5F7EC]/90 border border-white px-3 py-2">
          <div className="font-bold text-[#1D5E41]">← Lewy wąs: Ból</div>
          <div className="text-[11px] font-medium text-[#2A4E3E] truncate">
            {leftNode.detailLabel}
          </div>
        </div>
        <div className="rounded-2xl bg-[#E5F7EC]/90 border border-white px-3 py-2 text-right">
          <div className="font-bold text-[#1D5E41]">Prawy wąs: Niepokój →</div>
          <div className="text-[11px] font-medium text-[#2A4E3E] truncate">
            {rightNode.detailLabel}
          </div>
        </div>
      </div>

      {/* Powiększona, rozstrzelona rozeta: 460px wysokości na telefonie, 540px na szerszym ekranie */}
      <div
        className={`relative mx-auto w-full select-none ${
          compactMobile ? 'h-[490px] max-w-[435px]' : 'h-[505px] sm:h-[600px] max-w-[600px]'
        }`}
      >
        <svg
          viewBox="0 0 460 460"
          className="h-full w-full drop-shadow-[0_20px_42px_rgba(46,92,74,0.14)]"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="clockDialGlass" cx="50%" cy="40%" r="58%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.97)" />
              <stop offset="65%" stopColor="rgba(235,248,240,0.9)" />
              <stop offset="100%" stopColor="rgba(222,216,246,0.92)" />
            </radialGradient>
            {/* Wyraźna pastelowo-pistacjowa zieleń w górnej części tarczy! */}
            <linearGradient id="pistachioCalmZone" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(154, 230, 180, 0.62)" />
              <stop offset="65%" stopColor="rgba(187, 247, 208, 0.38)" />
              <stop offset="100%" stopColor="rgba(209, 250, 229, 0.12)" />
            </linearGradient>
            <linearGradient id="lowerAlertArc" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(244, 182, 212, 0.08)" />
              <stop offset="100%" stopColor="rgba(232, 126, 168, 0.34)" />
            </linearGradient>
          </defs>

          <circle
            cx="230"
            cy="230"
            r="218"
            fill="url(#clockDialGlass)"
            stroke="#FFFFFF"
            strokeWidth="4.5"
          />
          {/* Górna półkula w pastelowo-pistacjowej zieleni */}
          <path d="M 16 230 A 214 214 0 0 1 444 230 Z" fill="url(#pistachioCalmZone)" />
          {/* Dolna półkula dla opuszczonych wskazówek */}
          <path d="M 16 230 A 214 214 0 0 0 444 230 Z" fill="url(#lowerAlertArc)" />

          <line
            x1="44"
            y1="230"
            x2="416"
            y2="230"
            stroke="rgba(56, 142, 102, 0.32)"
            strokeWidth="1.8"
            strokeDasharray="6 5"
          />

          <circle
            cx="230"
            cy="230"
            r="116"
            fill="rgba(255,255,255,0.64)"
            stroke="rgba(167, 243, 208, 0.95)"
            strokeWidth="2.5"
          />

          <text
            x="230"
            y="142"
            textAnchor="middle"
            fill="#1D6B48"
            fontSize="11"
            fontWeight="800"
            letterSpacing="0.07em"
          >
            DOBRE GOJENIE · 10:10
          </text>
          <text
            x="230"
            y="328"
            textAnchor="middle"
            fill="#932B62"
            fontSize="11"
            fontWeight="800"
            letterSpacing="0.07em"
          >
            PILNY KONTAKT MILENKI
          </text>

          {/* LEWY WĄS ZEGARA: Pastelowo-pistacjowa zieleń dla 0..2, róż dla 3..5 */}
          <g
            style={{
              transform: `rotate(${leftNode.angleDeg}deg)`,
              transformOrigin: '230px 230px',
              transition: 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <path
              d="M 230 230 C 223 190, 224 146, 230 104 C 232 92, 222 88, 219 95"
              fill="none"
              stroke={painLevel >= 3 ? '#A62B69' : '#2E9467'}
              strokeWidth="10"
              strokeLinecap="round"
            />
            <circle
              cx="230"
              cy="100"
              r="7.5"
              fill={painLevel >= 3 ? '#E0639E' : '#86EFAC'}
              stroke="#FFFFFF"
              strokeWidth="2.2"
            />
          </g>

          {/* PRAWY WĄS ZEGARA: Pastelowo-pistacjowa zieleń dla 0..2, róż dla 3..5 */}
          <g
            style={{
              transform: `rotate(${rightNode.angleDeg}deg)`,
              transformOrigin: '230px 230px',
              transition: 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <path
              d="M 230 230 C 237 190, 236 146, 230 104 C 228 92, 238 88, 241 95"
              fill="none"
              stroke={worryLevel >= 3 ? '#A62B69' : '#2E9467'}
              strokeWidth="10"
              strokeLinecap="round"
            />
            <circle
              cx="230"
              cy="100"
              r="7.5"
              fill={worryLevel >= 3 ? '#E0639E' : '#86EFAC'}
              stroke="#FFFFFF"
              strokeWidth="2.2"
            />
          </g>
        </svg>

        {/* Centralny medalion wypełniony dużą ikoną towarzysza */}
        <div
          className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-[70px] w-[70px] items-center justify-center rounded-full border-2 border-white shadow-[0_8px_22px_rgba(40,96,72,0.24)] ${
            isDrooping
              ? 'bg-gradient-to-b from-white to-[#F9DCEB]'
              : 'bg-gradient-to-b from-white to-[#D1FAE5]'
          }`}
        >
          <AdultCompanionBadgeSvg id={centerMascot.id} distressed={isDrooping} className="h-14 w-14" />
        </div>

        {/* 6 rozstrzelonych przycisków LEWEJ połowy z dużymi buźkami emotikon */}
        {LEFT_PAIN_CLOCK_NODES.map((node) => {
          const active = painLevel === node.score;
          const pos = getPosPct(node.angleDeg);
          const lowerZone = node.score >= 3;
          return (
            <button
              key={`pain-${node.score}`}
              type="button"
              onClick={() => onSelectPain(node.score)}
              style={pos}
              aria-label={node.detailLabel}
              className={`absolute -translate-x-1/2 -translate-y-1/2 min-w-[94px] sm:min-w-[122px] px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-2xl flex items-center gap-2 shadow-sm transition-all cursor-pointer ${
                active
                  ? lowerZone
                    ? 'sg-jewel-rose scale-105 z-20'
                    : 'sg-jewel-pistachio scale-105 z-20'
                  : lowerZone
                    ? 'sg-chip hover:scale-105 z-10'
                    : 'sg-chip-pistachio hover:scale-105 z-10'
              }`}
            >
              <ClockMoodFaceSvg score={node.score} side="pain" />
              <span className="text-[11px] sm:text-[12.5px] font-bold leading-tight text-left">
                {node.shortLabel}
              </span>
            </button>
          );
        })}

        {/* 6 rozstrzelonych przycisków PRAWEJ połowy z dużymi buźkami emotikon */}
        {RIGHT_DISTRESS_CLOCK_NODES.map((node) => {
          const active = worryLevel === node.score;
          const pos = getPosPct(node.angleDeg);
          const lowerZone = node.score >= 3;
          return (
            <button
              key={`worry-${node.score}`}
              type="button"
              onClick={() => onSelectWorry(node.score)}
              style={pos}
              aria-label={node.detailLabel}
              className={`absolute -translate-x-1/2 -translate-y-1/2 min-w-[94px] sm:min-w-[122px] px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-2xl flex items-center justify-end gap-2 shadow-sm transition-all cursor-pointer ${
                active
                  ? lowerZone
                    ? 'sg-jewel-rose scale-105 z-20'
                    : 'sg-jewel-pistachio scale-105 z-20'
                  : lowerZone
                    ? 'sg-chip hover:scale-105 z-10'
                    : 'sg-chip-pistachio hover:scale-105 z-10'
              }`}
            >
              <span className="text-[11px] sm:text-[12.5px] font-bold leading-tight text-right">
                {node.shortLabel}
              </span>
              <ClockMoodFaceSvg score={node.score} side="worry" />
            </button>
          );
        })}
      </div>

      <div
        className={`rounded-2xl px-4 py-3 text-xs sm:text-sm font-semibold flex flex-wrap items-center justify-between gap-2 border ${
          isDrooping
            ? 'bg-[#FCE8F2] border-[#E598BF] text-[#6E1D49]'
            : 'bg-[#DFF7E8] border-[#96E0B7] text-[#175438]'
        }`}
      >
        <span>
          {isDrooping
            ? '📞 Opuszczone wąsy — Milenka otrzyma sygnał do pilnej rozmowy.'
            : '🌿 Pistacjowe wąsy uniesione (10:10) — spokojne, prawidłowe gojenie!'}
        </span>
        <button
          type="button"
          onClick={() => {
            onSelectPain(1);
            onSelectWorry(1);
          }}
          className="underline font-bold cursor-pointer shrink-0"
        >
          Ustaw 10:10
        </button>
      </div>
    </div>
  );
}

/** SEKCJA 5 — Interaktywny 9-Dniowy Wykres Liniowy Wznoszący (indywidualne punkty dla każdej doby!) */
function NineDayAscendingHealingChart({
  currentDay,
  onSelectDay,
  expected9DayScores,
  recordedByDay,
  onUpdateDayScore,
  onResetCurve,
}: {
  currentDay: number;
  onSelectDay: (d: number) => void;
  expected9DayScores: number[];
  recordedByDay: Record<number, number>;
  onUpdateDayScore: (day: number, score: number) => void;
  onResetCurve: () => void;
}) {
  const chartW = 540;
  const chartH = 236;
  const padL = 38;
  const padR = 18;
  const padT = 28;
  const padB = 34;
  const plotW = chartW - padL - padR;
  const plotH = chartH - padT - padB;

  const xForDay = (day: number) => padL + ((day - 1) / 8) * plotW;
  const yForPts = (pts: number) => padT + ((18 - Math.max(0, Math.min(18, pts))) / 18) * plotH;

  const getScoreForDay = (d: number) =>
    typeof recordedByDay[d] === 'number'
      ? recordedByDay[d]
      : expected9DayScores[d - 1] ?? Math.min(18, 8 + d);

  const selectedDayScore = getScoreForDay(currentDay);

  const expectedPath = expected9DayScores
    .map((pts, idx) => `${idx === 0 ? 'M' : 'L'} ${xForDay(idx + 1).toFixed(1)} ${yForPts(pts).toFixed(1)}`)
    .join(' ');

  const patientPointsList: { day: number; pts: number }[] = [];
  for (let d = 1; d <= currentDay; d++) {
    patientPointsList.push({ day: d, pts: getScoreForDay(d) });
  }

  const patientPath = patientPointsList
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${xForDay(p.day).toFixed(1)} ${yForPts(p.pts).toFixed(1)}`)
    .join(' ');

  const patientArea =
    patientPointsList.length > 0
      ? `${patientPath} L ${xForDay(currentDay).toFixed(1)} ${(padT + plotH).toFixed(1)} L ${xForDay(1).toFixed(1)} ${(padT + plotH).toFixed(1)} Z`
      : '';

  const day7Pts = currentDay >= 7 ? getScoreForDay(7) : null;
  const droppedAfterDay7 =
    currentDay > 7 && day7Pts !== null && selectedDayScore < day7Pts - 2;
  const acutePhaseCompleted = currentDay >= 8 && !droppedAfterDay7 && selectedDayScore >= 13;

  const handleSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const relX = ((e.clientX - rect.left) / rect.width) * chartW;
    const relY = ((e.clientY - rect.top) / rect.height) * chartH;
    const rawDay = Math.round(((relX - padL) / plotW) * 8) + 1;
    const clampedDay = Math.max(1, Math.min(9, rawDay));
    const rawPts = Math.round(18 - ((relY - padT) / plotH) * 18);
    const clampedPts = Math.max(3, Math.min(18, rawPts));
    onSelectDay(clampedDay);
    onUpdateDayScore(clampedDay, clampedPts);
  };

  return (
    <section
      id="wykres-gojenia"
      className="scroll-mt-32 sg-glass-surface rounded-[28px] p-5 sm:p-7 space-y-4 overflow-hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="sg-chip-pistachio px-3 py-1 text-xs font-bold">
            📈 9-Dniowy Wykres Gojenia (3–18 pkt · Interaktywny)
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-fraunces)] text-xl sm:text-2xl font-normal text-[#1E1638]">
            Krzywa wznosząca — zmierzasz do celu
          </h2>
          <p className="mt-0.5 text-xs sm:text-sm text-[#4D456B]">
            5.–7. doba jest decydująca — brak spadku po 7. dobie potwierdza koniec ostrej fazy gojenia. Kliknij dowolną dobę lub punkt na wykresie, aby sprawdzić dynamikę!
          </p>
        </div>

        <div className="rounded-2xl bg-[#DFF7E8] border border-white px-4 py-2 text-center">
          <div className="text-[10px] font-bold text-[#1D6B48]">DOBA {currentDay} / 9</div>
          <div className="text-xl font-bold text-[#154931]">{selectedDayScore}/18 pkt</div>
        </div>
      </div>

      {/* Zwięzłe pigułki Doba 1..9 z indywidualnym wynikiem każdego dnia */}
      <div className="grid grid-cols-5 sm:grid-cols-9 gap-1.5">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => {
          const active = currentDay === d;
          const dPts = getScoreForDay(d);
          return (
            <button
              key={`day-pill-${d}`}
              type="button"
              onClick={() => onSelectDay(d)}
              className={`min-h-[42px] rounded-xl px-1 py-1 text-xs font-bold cursor-pointer transition flex flex-col items-center justify-center leading-tight ${
                active ? 'sg-jewel-pistachio' : 'sg-chip'
              }`}
            >
              <span>D{d}</span>
              <span className="text-[10px] opacity-80">{dPts}p</span>
            </button>
          );
        })}
      </div>

      {/* Interaktywny pasek dopasowania punktów dla wybranej doby (połączony na żywo z Rozetą 10:10) */}
      <div className="sg-puffy-row px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2.5 text-xs">
        <div className="font-bold text-[#1D5E41]">
          Wynik Doby {currentDay}: <span className="text-sm">{selectedDayScore}/18 pkt</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onUpdateDayScore(currentDay, Math.max(3, selectedDayScore - 2))}
            className="sg-chip min-h-[32px] px-2.5 py-1 font-bold cursor-pointer"
          >
            −2 pkt
          </button>
          <input
            type="range"
            min={3}
            max={18}
            value={selectedDayScore}
            onChange={(e) => onUpdateDayScore(currentDay, Number(e.target.value))}
            aria-label={`Punkty komfortu dla Doby ${currentDay}`}
            className="w-28 sm:w-36 accent-[#2E9467] cursor-pointer"
          />
          <button
            type="button"
            onClick={() => onUpdateDayScore(currentDay, Math.min(18, selectedDayScore + 2))}
            className="sg-chip min-h-[32px] px-2.5 py-1 font-bold cursor-pointer"
          >
            +2 pkt
          </button>
          <button
            type="button"
            onClick={onResetCurve}
            className="underline text-[#4D456B] hover:text-[#1E1638] font-semibold px-1.5 cursor-pointer"
          >
            Wzorcowa krzywa
          </button>
        </div>
      </div>

      {/* W 100% responsywny i klikalny wykres SVG */}
      <div className="sg-puffy-row p-2.5 sm:p-4">
        <svg
          viewBox={`0 0 ${chartW} ${chartH}`}
          onClick={handleSvgClick}
          className="w-full h-auto block cursor-crosshair"
          role="img"
          aria-label="Dziewięciodniowy interaktywny wykres liniowy procesu gojenia"
        >
          <defs>
            <linearGradient id="pistachioCurveArea" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(46, 148, 103, 0.38)" />
              <stop offset="100%" stopColor="rgba(167, 243, 208, 0.04)" />
            </linearGradient>
          </defs>

          <rect
            x={xForDay(5)}
            y={padT}
            width={xForDay(7) - xForDay(5)}
            height={plotH}
            rx="8"
            fill="rgba(180, 142, 232, 0.16)"
          />
          <text
            x={(xForDay(5) + xForDay(7)) / 2}
            y={padT + 13}
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="800"
            fill="#5B2D96"
          >
            5–7 DECYDUJĄCA
          </text>

          <rect
            x={xForDay(7)}
            y={padT}
            width={xForDay(9) - xForDay(7)}
            height={plotH}
            rx="8"
            fill="rgba(134, 239, 172, 0.28)"
          />
          <text
            x={(xForDay(7) + xForDay(9)) / 2}
            y={padT + 13}
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="800"
            fill="#166534"
          >
            KONIEC OSTREJ
          </text>

          {[0, 6, 12, 18].map((tick) => (
            <g key={`y-${tick}`}>
              <line
                x1={padL}
                y1={yForPts(tick)}
                x2={chartW - padR}
                y2={yForPts(tick)}
                stroke="rgba(76, 98, 88, 0.16)"
                strokeDasharray={tick === 18 ? undefined : '4 4'}
              />
              <text
                x={padL - 6}
                y={yForPts(tick) + 4}
                textAnchor="end"
                fontSize="10.5"
                fontWeight="700"
                fill="#4E456E"
              >
                {tick}
              </text>
            </g>
          ))}

          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
            <text
              key={`x-${d}`}
              x={xForDay(d)}
              y={chartH - 10}
              textAnchor="middle"
              fontSize="11"
              fontWeight={d === currentDay ? '800' : '600'}
              fill={d === currentDay ? '#1D6B48' : '#4E456E'}
            >
              D{d}
            </text>
          ))}

          <path
            d={expectedPath}
            fill="none"
            stroke="#8B7AB8"
            strokeWidth="2.2"
            strokeDasharray="5 5"
          />

          {patientArea && <path d={patientArea} fill="url(#pistachioCurveArea)" />}

          <path
            d={patientPath}
            fill="none"
            stroke={droppedAfterDay7 ? '#B83268' : '#2E9467'}
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {patientPointsList.map((p) => {
            const isToday = p.day === currentDay;
            return (
              <g key={`pt-${p.day}`}>
                <circle
                  cx={xForDay(p.day)}
                  cy={yForPts(p.pts)}
                  r={isToday ? 8 : 5.5}
                  fill={isToday ? (droppedAfterDay7 ? '#B83268' : '#2E9467') : '#FFFFFF'}
                  stroke={droppedAfterDay7 && isToday ? '#B83268' : '#2E9467'}
                  strokeWidth="3"
                />
                <text
                  x={xForDay(p.day)}
                  y={yForPts(p.pts) - 11}
                  textAnchor="middle"
                  fontSize={isToday ? '11.5' : '9.5'}
                  fontWeight="800"
                  fill={isToday ? '#154931' : '#4E456E'}
                >
                  {p.pts}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div
        className={`rounded-2xl border px-4 py-2.5 text-xs sm:text-sm font-medium ${
          droppedAfterDay7
            ? 'bg-[#FCE8F2] border-[#E87EA8] text-[#7A1E48]'
            : 'bg-[#DFF7E8]/90 border-[#9AE6B4] text-[#164E35]'
        }`}
      >
        {acutePhaseCompleted
          ? '🌿 Po 7. dobie bez spadku — ostra faza gojenia zakończona pomyślnie!'
          : droppedAfterDay7
            ? '📞 Wykryto spadek po 7. dobie — wyślij wiadomość do Milenki powyżej, aby spokojnie skonsultować objawy.'
            : `🌿 Doba ${currentDay} z 9 (${selectedDayScore}/18 pkt) — krzywa rośnie w stronę 18 pkt pełnego komfortu.`}
      </div>
    </section>
  );
}

export default function PostOpCareLandingAndApp({
  initialSpecialty,
}: {
  initialSpecialty?: CareSpecialtyId;
}) {
  const [specialty, setSpecialty] = useState<CareSpecialtyId>(initialSpecialty || 'proktologia');
  const [mascot, setMascot] = useState<MascotId>(
    SPECIALTY_MODULES.find((s) => s.id === (initialSpecialty || 'proktologia'))?.defaultMascot ||
      'peach'
  );
  const [selectedCalendarTab, setSelectedCalendarTab] = useState<number>(1);
  const [healingDay9, setHealingDay9] = useState<number>(3);
  const [recordedScoresByDay, setRecordedScoresByDay] = useState<Record<number, number>>({
    1: 9,
    2: 11,
    3: 13,
  });
  const [qrModalData, setQrModalData] = useState<{ mobileUrl: string; svg: string } | null>(null);
  const [qrLoading, setQrLoading] = useState<boolean>(false);
  const [kidsPlasterId, setKidsPlasterId] = useState<KidsPlasterStyleId>('suns');

  const [slot, setSlot] = useState<CheckInSlot>('morning');
  const [displayName, setDisplayName] = useState('');
  const [phone, setPhone] = useState('');
  const [painLevel, setPainLevel] = useState<number>(1);
  const [worryLevel, setWorryLevel] = useState<number>(1);
  const [extraPainMeds, setExtraPainMeds] = useState<boolean>(false);
  const [patientNote, setPatientNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [nameValidationPrompt, setNameValidationPrompt] = useState(false);
  const [feedback, setFeedback] = useState<{ message: string; escalated: boolean } | null>(null);
  const [phonePreviewMode, setPhonePreviewMode] = useState(false);
  const [deferredPwaPrompt, setDeferredPwaPrompt] = useState<(Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> }) | null>(null);
  const [pwaModalOpen, setPwaModalOpen] = useState(false);

  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw-safeheal.js').catch(() => {});
    }
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPwaPrompt(e as Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> });
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    return () => window.removeEventListener('beforeinstallprompt', onBeforeInstall);
  }, []);

  async function handleInstallSafeHealPwa() {
    if (deferredPwaPrompt && typeof deferredPwaPrompt.prompt === 'function') {
      try {
        await deferredPwaPrompt.prompt();
        setDeferredPwaPrompt(null);
        return;
      } catch {}
    }
    setPwaModalOpen(true);
  }
  const [milenkaCustomPhoto, setMilenkaCustomPhoto] = useState<string | null>(null);

  const [morningSentToday, setMorningSentToday] = useState(false);
  const [afternoonSentToday, setAfternoonSentToday] = useState(false);

  const [plushHelper, setPlushHelper] = useState<PlushReminderCharacter>(
    initialSpecialty === 'chirurgia' ? 'jadzia' : 'bear'
  );
  const [jadziaQuoteIdx, setJadziaQuoteIdx] = useState<number>(0);
  const [reminderRhythm, setReminderRhythm] = useState<ReminderIntervalId>('morning_evening');
  const [dressingDoneToday, setDressingDoneToday] = useState<boolean>(false);
  const [hygieneDoneToday, setHygieneDoneToday] = useState<boolean>(false);
  const [mascotCelebrating, setMascotCelebrating] = useState<boolean>(false);
  const [mascotToast, setMascotToast] = useState<string | null>(null);

  const activeSpec =
    SPECIALTY_MODULES.find((s) => s.id === specialty) || SPECIALTY_MODULES[0];

  useEffect(() => {
    const hr = new Date().getHours();
    setSlot(hr < 14 ? 'morning' : 'afternoon');
    const tKey = new Date().toISOString().slice(0, 10);
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const qSpec = urlParams.get('dzial') as CareSpecialtyId | null;
      const targetSpec =
        qSpec && SPECIALTY_MODULES.some((m) => m.id === qSpec) ? qSpec : specialty;
      if (qSpec && SPECIALTY_MODULES.some((m) => m.id === qSpec)) {
        setSpecialty(qSpec);
      }
      const mod = SPECIALTY_MODULES.find((m) => m.id === targetSpec) || SPECIALTY_MODULES[0];
      const savedM = localStorage.getItem(`bm_care_mascot_${targetSpec}`) as MascotId | null;
      if (savedM && mod.allowedMascots.includes(savedM)) {
        setMascot(savedM);
      } else {
        setMascot(mod.defaultMascot);
      }
      const savedPlush = localStorage.getItem('bm_care_plush_helper') as PlushReminderCharacter | null;
      if (savedPlush === 'bear' || savedPlush === 'hamster' || savedPlush === 'jadzia') {
        setPlushHelper(savedPlush);
      } else if (targetSpec === 'chirurgia') {
        setPlushHelper('jadzia');
      }
      const savedScores = localStorage.getItem(`bm_9day_scores_${targetSpec}`);
      if (savedScores) {
        setRecordedScoresByDay(JSON.parse(savedScores));
      }
      const savedName = localStorage.getItem('bm_care_patient_name');
      if (savedName) setDisplayName(savedName);
      const savedPhone = localStorage.getItem('bm_care_patient_phone');
      if (savedPhone) setPhone(savedPhone);
      const savedPhoto = localStorage.getItem('bm_milenka_portrait');
      if (savedPhoto) setMilenkaCustomPhoto(savedPhoto);

      if (localStorage.getItem(`bm_msg_${tKey}_morning`) === '1') setMorningSentToday(true);
      if (localStorage.getItem(`bm_msg_${tKey}_afternoon`) === '1') setAfternoonSentToday(true);
      if (localStorage.getItem(`bm_wc_${tKey}_dressing`) === '1') setDressingDoneToday(true);
      if (localStorage.getItem(`bm_wc_${tKey}_hygiene`) === '1') setHygieneDoneToday(true);
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSelectSpecialty = (id: CareSpecialtyId) => {
    setSpecialty(id);
    if (id === 'chirurgia') setPlushHelper('jadzia');
    const mod = SPECIALTY_MODULES.find((s) => s.id === id) || SPECIALTY_MODULES[0];
    setSelectedCalendarTab(mod.calendar[0]?.day || 1);
    try {
      const savedForSpec = localStorage.getItem(`bm_care_mascot_${id}`) as MascotId | null;
      if (savedForSpec && mod.allowedMascots.includes(savedForSpec)) {
        setMascot(savedForSpec);
      } else {
        setMascot(mod.defaultMascot);
      }
      const savedScores = localStorage.getItem(`bm_9day_scores_${id}`);
      const seedFromMod: Record<number, number> = {};
      mod.expected9DayScores.forEach((sc, idx) => {
        seedFromMod[idx + 1] = sc;
      });
      setRecordedScoresByDay(savedScores ? JSON.parse(savedScores) : seedFromMod);
    } catch {
      setMascot(mod.defaultMascot);
    }
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(10);
    }
  };

  const handlePickMascot = (id: MascotId) => {
    setMascot(id);
    if (id === 'jadzia') setPlushHelper('jadzia');
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(10);
    }
    try {
      localStorage.setItem(`bm_care_mascot_${specialty}`, id);
    } catch {}
  };

  const handlePickPlushHelper = (ch: PlushReminderCharacter) => {
    setPlushHelper(ch);
    try {
      localStorage.setItem('bm_care_plush_helper', ch);
    } catch {}
  };

  const handleMilenkaPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      if (dataUrl) {
        setMilenkaCustomPhoto(dataUrl);
        try {
          localStorage.setItem('bm_milenka_portrait', dataUrl);
        } catch {}
      }
    };
    reader.readAsDataURL(file);
  };

  const triggerMascotPreviewReminder = async () => {
    playGentleCareChime();
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate([18, 40, 18]);
    }
    setMascotCelebrating(true);
    setTimeout(() => setMascotCelebrating(false), 1800);

    const plushLabel =
      plushHelper === 'jadzia'
        ? '👩‍⚕️ Oddziałowa Jadwiga'
        : plushHelper === 'bear'
          ? '🐻 Niedźwiedź Stoik'
          : '🐹 Chomik Analityk';
    const msg =
      plushHelper === 'jadzia'
        ? `👩‍⚕️ Pani Jadwiga: ${PANI_JADZIA_QUOTES[jadziaQuoteIdx]}`
        : `${plushLabel} (${activeSpec.shortLabel}): ${activeSpec.plushBubbleTip}`;
    setMascotToast(msg);

    if (typeof window !== 'undefined' && 'Notification' in window) {
      try {
        if (Notification.permission === 'granted') {
          new Notification(`${plushLabel} · Bezpieczne gojenie`, { body: msg });
        } else if (Notification.permission !== 'denied') {
          const perm = await Notification.requestPermission();
          if (perm === 'granted') {
            new Notification(`${plushLabel} · Bezpieczne gojenie`, { body: msg });
          }
        }
      } catch {}
    }
  };

  const handleCompleteWoundTask = async (taskType: 'dressing_change' | 'wound_hygiene') => {
    playGentleCareChime();
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(15);
    }
    setMascotCelebrating(true);
    setTimeout(() => setMascotCelebrating(false), 1800);

    const plushLabel =
      plushHelper === 'jadzia'
        ? '👩‍⚕️ Oddziałowa Jadwiga'
        : plushHelper === 'bear'
          ? '🐻 Niedźwiedź Stoik'
          : '🐹 Chomik Analityk';
    const tKey = new Date().toISOString().slice(0, 10);
    if (taskType === 'dressing_change') {
      setDressingDoneToday(true);
      setMascotToast(`${plushLabel}: świeży opatrunek odhaczony — zgodnie ze sztuką. ✓`);
      try {
        localStorage.setItem(`bm_wc_${tKey}_dressing`, '1');
      } catch {}
    } else {
      setHygieneDoneToday(true);
      setMascotToast(`${plushLabel}: higiena okolicy zabiegowej odhaczona — czysta robota. ✓`);
      try {
        localStorage.setItem(`bm_wc_${tKey}_hygiene`, '1');
      } catch {}
    }

    try {
      await fetch('/api/healing-care', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'log-wound-care',
          displayName: displayName.trim() || `Pacjent (${activeSpec.shortLabel})`,
          specialty,
          plushMascot: plushHelper,
          taskType,
        }),
      });
    } catch {}
  };

  const liveTodayPoints = computeHealingProgressPoints(painLevel, worryLevel, extraPainMeds);

  const persistDayScore = (day: number, pts: number) => {
    setRecordedScoresByDay((prev) => {
      const next = { ...prev, [day]: pts };
      try {
        localStorage.setItem(`bm_9day_scores_${specialty}`, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const handleSelectPainInteractive = (nextPain: number) => {
    setPainLevel(nextPain);
    persistDayScore(healingDay9, computeHealingProgressPoints(nextPain, worryLevel, extraPainMeds));
  };

  const handleSelectWorryInteractive = (nextWorry: number) => {
    setWorryLevel(nextWorry);
    persistDayScore(healingDay9, computeHealingProgressPoints(painLevel, nextWorry, extraPainMeds));
  };

  const handleToggleExtraMedsInteractive = (nextExtra: boolean) => {
    setExtraPainMeds(nextExtra);
    persistDayScore(healingDay9, computeHealingProgressPoints(painLevel, worryLevel, nextExtra));
  };

  const handleOpenQrPreview = async () => {
    setQrLoading(true);
    try {
      const res = await fetch(`/api/mobile-qr?path=${encodeURIComponent('/prowadzenie-gojenia?dzial=' + specialty)}`);
      const data = await res.json();
      const resolvedUrl = data?.url || data?.mobileUrl;
      if (data?.svg && resolvedUrl) {
        setQrModalData({ mobileUrl: resolvedUrl, svg: data.svg });
      }
    } catch {} finally {
      setQrLoading(false);
    }
  };

  const handleSubmitContact = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!displayName.trim()) {
      setNameValidationPrompt(true);
      return;
    }
    setNameValidationPrompt(false);
    setSubmitting(true);
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(14);
    }
    const tKey = new Date().toISOString().slice(0, 10);
    const updatedScores = { ...recordedScoresByDay, [healingDay9]: liveTodayPoints };
    setRecordedScoresByDay(updatedScores);
    try {
      localStorage.setItem('bm_care_patient_name', displayName.trim());
      if (phone.trim()) localStorage.setItem('bm_care_patient_phone', phone.trim());
      localStorage.setItem(`bm_9day_scores_${specialty}`, JSON.stringify(updatedScores));
    } catch {}

    try {
      const res = await fetch('/api/healing-care', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          displayName: displayName.trim(),
          phone: phone.trim(),
          specialty,
          procedureName: activeSpec.procedureExamples,
          dayAfterOp: healingDay9,
          slot,
          mascot,
          painLevel,
          worryLevel,
          discomfortLevel: worryLevel,
          extraPainMeds,
          dressingChanged: dressingDoneToday,
          woundHygieneDone: hygieneDoneToday,
          patientNote,
        }),
      });
      const data = await res.json();
      if (slot === 'morning') {
        setMorningSentToday(true);
        try {
          localStorage.setItem(`bm_msg_${tKey}_morning`, '1');
        } catch {}
      } else {
        setAfternoonSentToday(true);
        try {
          localStorage.setItem(`bm_msg_${tKey}_afternoon`, '1');
        } catch {}
      }
      setFeedback({
        message:
          data.reassuranceMessage ||
          'Dziękujemy! Twoja wiadomość dotarła do Milenki — jesteśmy obok Ciebie 🩹',
        escalated: Boolean(data.escalatedCareLoop),
      });
      setPatientNote('');
    } catch {
      setFeedback({
        message:
          'Zapisaliśmy Twoją wiadomość dla Milenki. W razie potrzeby zadzwoń: +48 510 432 361 🩹',
        escalated: false,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const allowedCompanions = activeSpec.allowedMascots.map((id) => ALL_MASCOTS[id]);
  const activeMascot = ALL_MASCOTS[mascot] || ALL_MASCOTS[activeSpec.defaultMascot];
  const isClockDrooping = painLevel >= 3 || worryLevel >= 3;
  const activeBadgeDisplay =
    isClockDrooping && activeMascot.distressedBadge
      ? activeMascot.distressedBadge
      : activeMascot.badge;
  const activeCalendarItem =
    activeSpec.calendar.find((d) => d.day === selectedCalendarTab) || activeSpec.calendar[0];

  return (
    <div className="sg-liquid-canvas min-h-dvh overflow-x-hidden text-[#231C3D] selection:bg-[#BBF7D0] selection:text-[#14432B]">
      <style>{`
        #bm-unified-backdrop { display: none !important; }

        @keyframes sgMascotFloat {
          0%, 100% { transform: translateY(0px) rotate(-1deg); }
          50% { transform: translateY(-5px) rotate(1.5deg); }
        }
        .sg-mascot-float {
          animation: sgMascotFloat 3.6s ease-in-out infinite;
        }

        .sg-liquid-canvas {
          background:
            radial-gradient(circle at 14% 14%, rgba(198, 246, 213, 0.72) 0%, transparent 45%),
            radial-gradient(circle at 86% 18%, rgba(210, 222, 252, 0.88) 0%, transparent 50%),
            radial-gradient(circle at 22% 72%, rgba(226, 216, 249, 0.84) 0%, transparent 52%),
            radial-gradient(circle at 84% 82%, rgba(246, 224, 240, 0.82) 0%, transparent 50%),
            linear-gradient(180deg, #EDF4F2 0%, #E5E2F5 54%, #DDD8EE 100%);
        }

        .sg-glass-surface {
          background: linear-gradient(
            165deg,
            rgba(255, 255, 255, 0.86) 0%,
            rgba(241, 238, 252, 0.74) 52%,
            rgba(229, 224, 246, 0.78) 100%
          );
          border: 1.5px solid rgba(255, 255, 255, 0.94);
          box-shadow:
            inset 0 2px 3px rgba(255, 255, 255, 0.96),
            inset 0 -3px 8px rgba(132, 112, 184, 0.16),
            0 16px 36px rgba(64, 46, 118, 0.1);
          backdrop-filter: blur(20px) saturate(145%);
          -webkit-backdrop-filter: blur(20px) saturate(145%);
        }

        .sg-puffy-row {
          position: relative;
          border-radius: 20px;
          background: linear-gradient(
            180deg,
            rgba(255, 255, 255, 0.9) 0%,
            rgba(235, 231, 249, 0.72) 54%,
            rgba(218, 212, 240, 0.82) 100%
          );
          border: 1.5px solid rgba(255, 255, 255, 0.96);
          box-shadow:
            inset 0 2.5px 2.5px rgba(255, 255, 255, 0.98),
            inset 0 -3px 6px rgba(124, 105, 176, 0.24),
            0 8px 18px rgba(68, 50, 120, 0.1);
          transition: transform 160ms ease, box-shadow 180ms ease, border-color 180ms ease;
        }
        .sg-puffy-row:active { transform: scale(0.985); }
        .sg-puffy-row.is-selected {
          background: linear-gradient(
            180deg,
            rgba(255, 255, 255, 0.96) 0%,
            rgba(222, 249, 233, 0.84) 55%,
            rgba(196, 239, 214, 0.9) 100%
          );
          border-color: rgba(56, 158, 112, 0.72);
          box-shadow:
            inset 0 3px 3px rgba(255, 255, 255, 1),
            inset 0 -3px 7px rgba(46, 148, 103, 0.25),
            0 10px 22px rgba(46, 148, 103, 0.18);
        }

        .sg-chip {
          border-radius: 999px;
          background: linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(230,225,245,0.86) 100%);
          border: 1.5px solid rgba(255,255,255,0.96);
          color: #2B224B;
          box-shadow: inset 0 1.5px 2px #fff, 0 4px 10px rgba(70,52,120,0.09);
          transition: all 160ms ease;
        }
        .sg-chip.is-active {
          background: linear-gradient(180deg, #6E3BB5 0%, #481D87 54%, #351269 100%);
          border-color: rgba(235, 216, 255, 0.72);
          color: #FFFFFF;
          box-shadow:
            inset 0 2px 3px rgba(255,255,255,0.68),
            inset 0 -2px 5px rgba(22,5,48,0.65),
            0 8px 18px rgba(72, 29, 135, 0.34);
        }

        /* Pastelowo-pistacjowe pigułki i klejnoty dla pozytywnych objawów! */
        .sg-chip-pistachio {
          border-radius: 999px;
          background: linear-gradient(180deg, rgba(255,255,255,0.94) 0%, rgba(209,250,229,0.88) 100%);
          border: 1.5px solid rgba(167, 243, 208, 0.96);
          color: #164E35;
          box-shadow: inset 0 1.5px 2px #fff, 0 4px 10px rgba(34,112,78,0.1);
          transition: all 160ms ease;
        }
        .sg-jewel-pistachio {
          border-radius: 999px;
          color: #0F3926;
          border: 1.5px solid rgba(255, 255, 255, 0.95);
          background: linear-gradient(
            180deg,
            #D9F9E6 0%,
            #9AE6B4 48%,
            #68D391 88%,
            #B2F5CE 100%
          );
          box-shadow:
            inset 0 2.5px 4px rgba(255, 255, 255, 0.92),
            inset 0 -2px 5px rgba(22, 101, 52, 0.35),
            0 10px 22px rgba(46, 148, 103, 0.32);
          transition: transform 160ms ease, filter 160ms ease;
        }

        .sg-jewel-amethyst {
          border-radius: 999px;
          color: #FFFFFF;
          border: 1.5px solid rgba(242, 224, 255, 0.76);
          background: linear-gradient(
            180deg,
            #966CC9 0%,
            #5C2E98 46%,
            #3C1770 84%,
            #7044AC 100%
          );
          box-shadow:
            inset 0 2.5px 4px rgba(255, 255, 255, 0.82),
            inset 0 -3px 7px rgba(22, 5, 50, 0.7),
            0 12px 26px rgba(68, 28, 126, 0.38);
        }

        .sg-jewel-rose {
          border-radius: 999px;
          color: #FFFFFF;
          border: 1.5px solid rgba(255, 232, 246, 0.82);
          background: linear-gradient(
            180deg,
            #9E4A82 0%,
            #7E2E64 48%,
            #5C1B47 85%,
            #7A2D60 100%
          );
          box-shadow:
            inset 0 2.5px 4px rgba(255, 255, 255, 0.84),
            inset 0 -3px 7px rgba(52, 12, 38, 0.65),
            0 12px 26px rgba(128, 44, 98, 0.34);
        }

        .sg-search-pill {
          border-radius: 999px;
          background: linear-gradient(180deg, rgba(255,255,255,0.88), rgba(235,230,248,0.78));
          border: 1.5px solid rgba(255,255,255,0.96);
          box-shadow: inset 0 2px 4px rgba(110,92,160,0.08), 0 6px 14px rgba(68,50,120,0.08);
        }
      `}</style>

      <div className="mx-auto max-w-5xl px-3 pt-4 pb-28 sm:px-6 lg:px-8 space-y-6">
        {/* Kompaktowy, czytelny nagłówek */}
        <header className="sg-glass-surface rounded-[24px] px-4 py-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="sg-chip inline-flex min-h-[38px] items-center px-3 py-1 text-xs font-semibold no-underline"
            >
              ← BM Clinic
            </Link>
            <span className="font-[family-name:var(--font-fraunces)] text-base sm:text-xl font-semibold text-[#231C3D]">
              😊 Bezpieczne gojenie
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <LanguageTogglePill lightSurface />
            <button
              type="button"
              onClick={handleInstallSafeHealPwa}
              className="sg-jewel-pistachio inline-flex min-h-[38px] items-center gap-1.5 px-3.5 py-1 text-xs font-bold cursor-pointer"
            >
              📲 Zainstaluj Bezpieczne gojenie
            </button>
            <button
              type="button"
              onClick={handleOpenQrPreview}
              className="sg-chip-pistachio inline-flex min-h-[38px] items-center px-3.5 py-1 text-xs font-bold cursor-pointer"
            >
              📱 {qrLoading ? 'Generuję QR…' : 'Podgląd QR na telefon'}
            </button>
            <button
              type="button"
              onClick={() => setPhonePreviewMode((v) => !v)}
              className="hidden md:inline-flex sg-chip min-h-[38px] items-center px-3.5 py-1 text-xs font-semibold cursor-pointer"
            >
              📱 {phonePreviewMode ? 'Szeroki ekran' : 'Widok iPhone'}
            </button>
            <a
              href="tel:+48510432361"
              className="sg-jewel-amethyst inline-flex min-h-[38px] items-center px-3.5 py-1 text-xs font-semibold no-underline"
            >
              📞 Telefon
            </a>
          </div>
        </header>

        {qrModalData && (
          <div className="sg-glass-surface rounded-[26px] p-5 flex flex-col sm:flex-row items-center justify-between gap-4 border-2 border-[#9AE6B4]">
            <div className="space-y-1.5 text-center sm:text-left">
              <div className="text-xs font-bold uppercase tracking-wider text-[#1D6B48]">
                📱 Szybki podgląd aplikacji na telefonie (HTTPS)
              </div>
              <p className="text-sm font-semibold text-[#1E1638]">
                Zeskanuj kod aparatem iPhone’a lub Androida — otworzy się od razu dział: {activeSpec.shortLabel}
              </p>
              <a
                href={qrModalData.mobileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-xs font-mono text-[#1D6B48] underline break-all"
              >
                {qrModalData.mobileUrl}
              </a>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <div
                className="h-36 w-36 rounded-2xl bg-white p-2 shadow-md [&>svg]:h-full [&>svg]:w-full"
                dangerouslySetInnerHTML={{ __html: qrModalData.svg }}
              />
              <button
                type="button"
                onClick={() => setQrModalData(null)}
                className="sg-chip min-h-[38px] px-3 py-1.5 text-xs font-bold cursor-pointer"
              >
                Zamknij ✕
              </button>
            </div>
          </div>
        )}

        {/* Kontener z naprawionym widokiem iPhone (overflow-hidden, zero wypychania obrazów na bok!) */}
        <div
          className={
            phonePreviewMode
              ? 'mx-auto w-full max-w-[420px] overflow-hidden rounded-[42px] border-[8px] border-[#262138] sg-liquid-canvas p-3.5 shadow-[0_32px_80px_rgba(38,28,74,0.34)] space-y-5'
              : 'space-y-7'
          }
        >
          {/* =====================================================================
              SEKCJA 1 — 4 DZIAŁY Z DUŻYMI, WYPEŁNIAJĄCYMI POLE OBRAZAMI
             ===================================================================== */}
          <section className="sg-glass-surface rounded-[28px] p-5 sm:p-7 space-y-4">
            <div className="flex items-center justify-between text-xs font-semibold text-[#4D6359]">
              <span>🌿 Krok 1 · Wybierz swój dział</span>
              <span>9-dniowy proces gojenia</span>
            </div>

            <h1 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-normal text-[#1E1638]">
              Po jakim zabiegu otaczamy Cię opieką?
            </h1>

            {/* Duże przyciski działów — ikona wypełnia całe pole kafelka */}
            <div className={`grid gap-3 ${phonePreviewMode ? 'grid-cols-1' : 'sm:grid-cols-2'}`}>
              {SPECIALTY_MODULES.map((mod) => {
                const isSelected = mod.id === specialty;
                const isWoundsFullRow = !phonePreviewMode && mod.id === 'rany-i-oparzenia';
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => handleSelectSpecialty(mod.id)}
                    className={`sg-puffy-row min-h-[82px] w-full p-2.5 text-left flex items-center gap-3.5 cursor-pointer ${
                      isSelected ? 'is-selected' : ''
                    } ${isWoundsFullRow ? 'sm:col-span-2' : ''}`}
                  >
                    <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/90 shadow-inner border border-white">
                      <AdultCompanionBadgeSvg id={mod.defaultMascot} className="h-14 w-14" />
                    </span>
                    <div className="min-w-0 flex-1 pr-6">
                      <div className="text-base font-bold text-[#21193C]">{mod.shortLabel}</div>
                      <div className="mt-0.5 text-xs text-[#4D456B] leading-snug">
                        {mod.subtitle}
                      </div>
                    </div>
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="absolute right-3 bottom-3 flex h-6 w-6 items-center justify-center rounded-full bg-[#2E9467] text-xs font-bold text-white shadow"
                      >
                        ✓
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </section>

          {specialty === 'rany-i-oparzenia' && (
            <div id="modul-rany-i-oparzenia" className="scroll-mt-32">
              <WoundCarePhotoModule
                displayName={displayName}
                phone={phone}
                onDisplayNameChange={setDisplayName}
                onPhoneChange={setPhone}
                compactMobile={phonePreviewMode}
              />
            </div>
          )}

          {/* =====================================================================
              SEKCJA 2 — MILENKA + KRÓTKA WSKAZÓWKA DZIAŁU (NAPRAWIONY UKŁAD TELEFONU!)
             ===================================================================== */}
          <section className="sg-glass-surface rounded-[28px] p-5 sm:p-7 space-y-4 overflow-hidden">
            <div
              className={`grid gap-4 items-center ${
                phonePreviewMode ? 'grid-cols-1 text-center' : 'md:grid-cols-[168px_1fr]'
              }`}
            >
              <div className="flex flex-col items-center space-y-2 mx-auto">
                <div className="relative h-36 w-36 overflow-hidden rounded-[26px] border-2 border-white bg-gradient-to-br from-[#DFF7E8] via-[#EAE4F9] to-[#F7E3F0] shadow-md flex items-center justify-center">
                  {milenkaCustomPhoto ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={milenkaCustomPhoto}
                      alt="Milenka — BM Clinic"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="text-[76px] leading-none" aria-hidden="true">
                      👩🏼‍⚕️
                    </span>
                  )}
                  <span className="absolute bottom-1.5 inset-x-2 rounded-full bg-white/92 py-0.5 text-center text-[10px] font-bold text-[#1D6B48] shadow">
                    Milenka · BM Clinic
                  </span>
                </div>

                <label className="sg-chip cursor-pointer px-3 py-1 text-[11px] font-semibold">
                  <span>Zmień zdjęcie</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleMilenkaPhotoUpload}
                    className="hidden"
                  />
                </label>
              </div>

              <div className={`space-y-2.5 min-w-0 ${phonePreviewMode ? 'text-left' : ''}`}>
                <h2 className="font-[family-name:var(--font-fraunces)] text-xl sm:text-2xl font-normal text-[#1E1638] leading-snug">
                  „Cześć, tu Milenka 😊 Jesteśmy z Tobą przez wszystkie 9 dni.”
                </h2>
                <p className="text-xs sm:text-sm leading-relaxed text-[#484066]">
                  {activeSpec.heroPromise}
                </p>
                <div className="sg-puffy-row is-selected p-3.5 space-y-1">
                  <div className="text-xs sm:text-sm font-bold text-[#164E35]">
                    {activeSpec.keyComfortReminderTitle}
                  </div>
                  <p className="text-xs text-[#264738] leading-relaxed">
                    {activeSpec.keyComfortReminderBody}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* =====================================================================
              SEKCJA 3 — ODDZIAŁOWA JADWIGA / NIEDŹWIEDŹ STOIK / CHOMIK ANALITYK + PASKI GRAFICZNE
             ===================================================================== */}
          <section
            id="maskotka-opatrunek"
            className="sg-glass-surface rounded-[28px] p-5 sm:p-7 space-y-4 overflow-hidden"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-[family-name:var(--font-fraunces)] text-xl sm:text-2xl font-normal text-[#1E1638]">
                Przypomnienie o opatrunku i toalecie rany
              </h2>
              <button
                type="button"
                onClick={triggerMascotPreviewReminder}
                className="sg-jewel-pistachio min-h-[38px] px-4 py-1.5 text-xs font-bold cursor-pointer"
              >
                🔔 Test przypomnienia
              </button>
            </div>

            {/* Duże przyciski wyboru pomocnika opatrunkowego */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {(
                [
                  { id: 'bear', mascotId: 'bear' as MascotId, label: 'Niedźwiedź Stoik' },
                  { id: 'hamster', mascotId: 'hamster' as MascotId, label: 'Chomik Analityk' },
                  { id: 'jadzia', mascotId: 'jadzia' as MascotId, label: 'Oddziałowa Jadwiga' },
                ] as const
              ).map((h) => (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => handlePickPlushHelper(h.id)}
                  className={`min-h-[62px] rounded-2xl px-3 py-2 flex items-center justify-center gap-2.5 font-bold text-xs cursor-pointer transition ${
                    plushHelper === h.id ? 'sg-jewel-pistachio' : 'sg-chip'
                  }`}
                >
                  <AdultCompanionBadgeSvg id={h.mascotId} className="h-10 w-10 shrink-0" />
                  <span>{h.label}</span>
                </button>
              ))}
            </div>

            <div
              className={`sg-puffy-row is-selected p-4 flex items-center gap-4 ${
                phonePreviewMode ? 'flex-col text-center' : 'flex-col sm:flex-row'
              }`}
            >
              <CareHelperAvatar character={plushHelper} celebrating={mascotCelebrating} />
              <div className="space-y-2 min-w-0 flex-1">
                <p className="text-sm sm:text-base font-medium text-[#1E1638] leading-snug">
                  „
                  {plushHelper === 'jadzia'
                    ? PANI_JADZIA_QUOTES[jadziaQuoteIdx]
                    : activeSpec.plushBubbleTip}
                  ”
                </p>
                {plushHelper === 'jadzia' && (
                  <button
                    type="button"
                    onClick={() => setJadziaQuoteIdx((i) => (i + 1) % PANI_JADZIA_QUOTES.length)}
                    className="sg-chip px-3.5 py-1.5 text-xs font-bold text-[#1D6B48] cursor-pointer"
                  >
                    💬 Kolejny komentarz Oddziałowej Jadwigi ({jadziaQuoteIdx + 1}/{PANI_JADZIA_QUOTES.length})
                  </button>
                )}
              </div>
            </div>

            {/* Graficzne paski opatrunkowe w stylistyce kreskówek dla dorosłych */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {KIDS_COLORFUL_PLASTERS.map((pl) => {
                const isSel = kidsPlasterId === pl.id;
                return (
                  <button
                    key={pl.id}
                    type="button"
                    onClick={() => setKidsPlasterId(pl.id)}
                    className={`rounded-2xl p-2 border transition cursor-pointer ${
                      isSel
                        ? 'bg-[#E5F7EC] border-[#2E9467] shadow-md'
                        : 'bg-white/65 border-white hover:bg-white/85'
                    }`}
                  >
                    <ColorfulKidsPlasterSvg variant={pl} selected={isSel} />
                    <span className="mt-1 block text-[11px] font-bold text-[#21193C]">
                      {pl.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {REMINDER_RHYTHMS.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setReminderRhythm(r.id)}
                  className={`min-h-[36px] px-3.5 py-1 text-xs font-semibold cursor-pointer ${
                    reminderRhythm === r.id ? 'sg-jewel-pistachio' : 'sg-chip'
                  }`}
                >
                  🔔 {r.label}
                </button>
              ))}
            </div>

            <div className={`grid gap-3 ${phonePreviewMode ? 'grid-cols-1' : 'md:grid-cols-2'}`}>
              <div className={`sg-puffy-row p-4 space-y-2.5 ${dressingDoneToday ? 'is-selected' : ''}`}>
                <div className="text-sm font-bold text-[#21193C]">🩹 1. Opatrunek / Ochrona</div>
                <p className="text-xs text-[#4C446C] leading-relaxed">
                  {activeSpec.dressingInstruction}
                </p>
                <button
                  type="button"
                  onClick={() => handleCompleteWoundTask('dressing_change')}
                  className={`${
                    dressingDoneToday ? 'sg-jewel-pistachio' : 'sg-jewel-amethyst'
                  } min-h-[44px] w-full px-4 py-2 text-xs font-bold cursor-pointer`}
                >
                  {dressingDoneToday ? '✓ Opatrunek wykonany dziś' : 'Potwierdź zmianę opatrunku'}
                </button>
              </div>

              <div className={`sg-puffy-row p-4 space-y-2.5 ${hygieneDoneToday ? 'is-selected' : ''}`}>
                <div className="text-sm font-bold text-[#21193C]">🫧 2. Toaleta rany</div>
                <p className="text-xs text-[#4C446C] leading-relaxed">
                  {activeSpec.woundHygieneInstruction}
                </p>
                <button
                  type="button"
                  onClick={() => handleCompleteWoundTask('wound_hygiene')}
                  className={`${
                    hygieneDoneToday ? 'sg-jewel-pistachio' : 'sg-jewel-rose'
                  } min-h-[44px] w-full px-4 py-2 text-xs font-bold cursor-pointer`}
                >
                  {hygieneDoneToday ? '✓ Toaleta wykonana dziś' : 'Potwierdź toaletę rany'}
                </button>
              </div>
            </div>

            {mascotToast && (
              <div className="rounded-2xl bg-[#DFF7E8] border border-[#86EFAC] px-4 py-3 text-xs sm:text-sm font-medium text-[#154931] flex items-center justify-between gap-2">
                <span>{mascotToast}</span>
                <button
                  type="button"
                  onClick={() => setMascotToast(null)}
                  className="font-bold underline shrink-0 cursor-pointer"
                >
                  OK
                </button>
              </div>
            )}
          </section>

          {/* =====================================================================
              SEKCJA 4 — 5 TOWARZYSZY PROCESU GOJENIA + KALENDARZ + ROZETA ZEGAROWA
             ===================================================================== */}
          <section
            id="kontakt-z-milenka"
            className="scroll-mt-32 sg-glass-surface rounded-[28px] p-5 sm:p-7 space-y-6 overflow-hidden"
          >
            {/* 1. 5 opcji towarzysza spokojnego procesu gojenia (z Panią Jadwigą jako 5. opcją w każdym dziale!) */}
            <div className="space-y-3">
              <h2 className="font-[family-name:var(--font-fraunces)] text-xl sm:text-2xl font-normal text-[#1E1638]">
                1. Towarzysz spokojnego procesu gojenia
              </h2>
              <div
                className={`grid gap-2.5 ${
                  phonePreviewMode ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-5'
                }`}
              >
                {allowedCompanions.map((m) => {
                  const selected = m.id === mascot;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => handlePickMascot(m.id)}
                      className={`sg-puffy-row p-3 flex flex-col items-center text-center gap-1.5 cursor-pointer ${
                        selected ? 'is-selected' : ''
                      }`}
                    >
                      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/90 border border-white shadow-inner">
                        <AdultCompanionBadgeSvg id={m.id} distressed={isClockDrooping} className="h-14 w-14" />
                      </span>
                      <span className="text-xs font-bold text-[#21193C] leading-tight">
                        {m.shortName}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Kompaktowy Kalendarz Procesu Gojenia */}
            <div className="space-y-2.5 border-t border-white/60 pt-5">
              <h2 className="font-[family-name:var(--font-fraunces)] text-xl sm:text-2xl font-normal text-[#1E1638]">
                2. Kalendarz gojenia — {activeSpec.shortLabel}
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {activeSpec.calendar.map((d) => {
                  const active = d.day === selectedCalendarTab;
                  return (
                    <button
                      key={d.day}
                      type="button"
                      onClick={() => {
                        setSelectedCalendarTab(d.day);
                        setHealingDay9(Math.min(9, d.day));
                      }}
                      className={`min-h-[40px] px-3 py-1.5 text-xs font-bold cursor-pointer ${
                        active ? 'sg-jewel-pistachio' : 'sg-chip'
                      }`}
                    >
                      {d.label}
                    </button>
                  );
                })}
              </div>

              <div className="sg-puffy-row p-4 space-y-1">
                <div className="text-sm font-bold text-[#21193C]">{activeCalendarItem.title}</div>
                <p className="text-xs text-[#4A426A] leading-relaxed">
                  <strong>Naturalne dziś:</strong> {activeCalendarItem.normal}
                </p>
                <p className="text-xs text-[#165B3D] font-medium leading-relaxed">
                  <strong>Wskazówka:</strong> {activeCalendarItem.careTip}
                </p>
              </div>
            </div>

            {/* 3. Powiększona Rozeta Zegarowa 10:10 z dużymi emotikonami + regularny kontakt z Milenką */}
            <form id="tarcza-zegarowa" onSubmit={handleSubmitContact} className="scroll-mt-32 space-y-4 border-t border-white/60 pt-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-[family-name:var(--font-fraunces)] text-xl sm:text-2xl font-normal text-[#1E1638]">
                  3. Tarcza Zegarowa — wiadomość do Milenki
                </h2>

                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSlot('morning')}
                    className={`inline-flex min-h-[38px] items-center gap-1.5 px-3.5 py-1 text-xs font-bold cursor-pointer ${
                      slot === 'morning' ? 'sg-jewel-pistachio' : 'sg-chip'
                    }`}
                  >
                    <Sun className="h-3.5 w-3.5 text-amber-600" />
                    <span>Rano {morningSentToday ? '✓' : ''}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSlot('afternoon')}
                    className={`inline-flex min-h-[38px] items-center gap-1.5 px-3.5 py-1 text-xs font-bold cursor-pointer ${
                      slot === 'afternoon' ? 'sg-jewel-pistachio' : 'sg-chip'
                    }`}
                  >
                    <Moon className="h-3.5 w-3.5 text-indigo-600" />
                    <span>Popołudnie {afternoonSentToday ? '✓' : ''}</span>
                  </button>
                </div>
              </div>

              {/* Zwięzły pasek stałego kontaktu z Milenką (Rano i Popołudnie) */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div
                  className={`rounded-xl px-3 py-2 border font-semibold ${
                    morningSentToday
                      ? 'bg-[#DFF7E8] border-[#68D391] text-[#154931]'
                      : 'bg-white/75 border-white text-[#4E456E]'
                  }`}
                >
                  ☀️ Kontakt rano: {morningSentToday ? '✓ Wysłano' : 'Czekamy na znak'}
                </div>
                <div
                  className={`rounded-xl px-3 py-2 border font-semibold ${
                    afternoonSentToday
                      ? 'bg-[#DFF7E8] border-[#68D391] text-[#154931]'
                      : 'bg-white/75 border-white text-[#4E456E]'
                  }`}
                >
                  🌙 Kontakt po południu: {afternoonSentToday ? '✓ Wysłano' : 'Czekamy na znak'}
                </div>
              </div>

              <div className={`grid gap-2.5 ${phonePreviewMode ? 'grid-cols-1' : 'sm:grid-cols-3'}`}>
                <div>
                  <input
                    type="text"
                    required
                    value={displayName}
                    onChange={(e) => {
                      setDisplayName(e.target.value);
                      if (nameValidationPrompt && e.target.value.trim()) {
                        setNameValidationPrompt(false);
                      }
                    }}
                    placeholder="Twoje imię (np. Pani Kasia) *"
                    className="sg-search-pill w-full min-h-[46px] px-4 py-2 text-sm text-[#21193C] placeholder:text-[#6E668C] focus:outline-none"
                  />
                  {nameValidationPrompt && (
                    <p className="mt-1 text-xs font-semibold text-[#8E2F6B]">
                      Wpisz swoje imię 🩹
                    </p>
                  )}
                </div>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Telefon (np. 600 123 456)"
                  className="sg-search-pill w-full min-h-[46px] px-4 py-2 text-sm text-[#21193C] placeholder:text-[#6E668C] focus:outline-none"
                />
                <select
                  value={healingDay9}
                  onChange={(e) => setHealingDay9(Number(e.target.value))}
                  aria-label="Wybierz dobę gojenia"
                  className="sg-search-pill w-full min-h-[46px] px-4 py-2 text-sm font-semibold text-[#21193C] focus:outline-none cursor-pointer"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
                    <option key={d} value={d}>
                      Doba {d} z 9
                    </option>
                  ))}
                </select>
              </div>

              {/* Pytanie nr 2 + Rozstrzelona Tarcza Zegarowa z dużymi emotikonami i pistacjową zielenią */}
              <div className="space-y-2">
                <p className="text-xs sm:text-sm font-bold text-[#231B42] text-center">
                  Czy występują objawy, które powodują u Ciebie niepokój w kontekście procesu gojenia?
                </p>
                <MustacheClockRosetta
                  painLevel={painLevel}
                  worryLevel={worryLevel}
                  onSelectPain={handleSelectPainInteractive}
                  onSelectWorry={handleSelectWorryInteractive}
                  centerMascot={activeMascot}
                  compactMobile={phonePreviewMode}
                />
              </div>

              <div className="sg-puffy-row p-3.5 space-y-2.5">
                <div className="text-xs sm:text-sm font-bold text-[#21193C]">
                  {activeSpec.medsQuestion}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleToggleExtraMedsInteractive(false)}
                    className={`inline-flex min-h-[44px] items-center justify-center gap-2 px-4 py-2 text-xs font-bold cursor-pointer ${
                      !extraPainMeds ? 'sg-jewel-pistachio' : 'sg-chip'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
                    <span>Nie, wystarczył plan podstawowy</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleToggleExtraMedsInteractive(true)}
                    className={`inline-flex min-h-[44px] items-center justify-center gap-2 px-4 py-2 text-xs font-bold cursor-pointer ${
                      extraPainMeds ? 'sg-jewel-rose' : 'sg-chip'
                    }`}
                  >
                    <Pill className="h-4 w-4 shrink-0" />
                    <span>Tak, dodatkowa tabletka</span>
                  </button>
                </div>
              </div>

              <textarea
                rows={2}
                value={patientNote}
                onChange={(e) => setPatientNote(e.target.value)}
                placeholder="Krótka wiadomość własnymi słowami (opcjonalnie)…"
                className="sg-search-pill !rounded-2xl w-full px-4 py-2.5 text-sm text-[#21193C] placeholder:text-[#6E668C] focus:outline-none"
              />

              <button
                type="submit"
                disabled={submitting}
                className="sg-jewel-amethyst w-full min-h-[54px] px-6 py-3 text-base font-bold disabled:opacity-60 cursor-pointer"
              >
                {submitting
                  ? 'Wysyłamy wiadomość do Milenki…'
                  : `${activeBadgeDisplay} Wyślij wiadomość do Milenki`}
              </button>

              {feedback && (
                <div className="sg-puffy-row is-selected p-4 space-y-1">
                  <div className="text-sm font-bold text-[#154931]">
                    {feedback.escalated
                      ? '📞 Włączyliśmy Pętlę Wzmożonej Opieki'
                      : '🌿 Wiadomość wysłana do Milenki!'}
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#254436]">
                    {feedback.message}
                  </p>
                </div>
              )}
            </form>
          </section>

          {/* =====================================================================
              SEKCJA 5 — 9-DNIOWY WYKRES LINIOWY WZNOSZĄCY (0–18 PKT)
             ===================================================================== */}
          <NineDayAscendingHealingChart
            currentDay={healingDay9}
            onSelectDay={setHealingDay9}
            expected9DayScores={activeSpec.expected9DayScores}
            recordedByDay={recordedScoresByDay}
            onUpdateDayScore={persistDayScore}
            onResetCurve={() => {
              const resetMap: Record<number, number> = {};
              activeSpec.expected9DayScores.forEach((sc, idx) => {
                resetMap[idx + 1] = sc;
              });
              setRecordedScoresByDay(resetMap);
              try {
                localStorage.setItem(`bm_9day_scores_${specialty}`, JSON.stringify(resetMap));
              } catch {}
            }}
          />

          {/* =====================================================================
              SEKCJA 5B — SZYBKIE PRZEJŚCIE DO MODUŁU RAN I OPARZEŃ (POD WYKRESEM)
             ===================================================================== */}
          {specialty !== 'rany-i-oparzenia' && (
            <section className="sg-glass-surface rounded-[28px] p-5 sm:p-6 border-2 border-[#A7F3D0] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                  <Bandage className="h-3.5 w-3.5 text-emerald-700" />
                  <span>5. Dział · Ambulatorium Ran i Oparzeń</span>
                </div>
                <h2 className="font-[family-name:var(--font-fraunces)] text-xl font-semibold text-[#1E1638]">
                  Moduł prowadzenia ran — codzienne zdjęcia i ocena lekarza
                </h2>
                <p className="text-xs sm:text-sm text-[#4B436B]">
                  Prześlij zdjęcie rany pozabiegowej, trudno gojącej się lub oparzeniowej, zaznacz wysięk i opatrunek aktywny — zespół odpowiada w 2–3 godziny.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    handleSelectSpecialty('rany-i-oparzenia');
                    setTimeout(() => {
                      document
                        .getElementById('modul-rany-i-oparzenia')
                        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }, 80);
                  }}
                  className="sg-jewel-pistachio inline-flex min-h-[46px] items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold cursor-pointer"
                >
                  <Bandage className="h-4 w-4" />
                  <span>Otwórz moduł Rany i oparzenia (Skaner 3D + QR)</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </section>
          )}

          {/* =====================================================================
              SEKCJA 5C — INTEGRALNY SEGMENT MYSCODE (GŁĘBOKI GRANAT · LIVE 4 Hz)
             ===================================================================== */}
          <section id="modul-myskincode" className="scroll-mt-32 space-y-3">
            <ClinicalQuickScanner embedded initialMode="skin" />
          </section>

          {/* =====================================================================
              SEKCJA 6 — POBIERZ APLIKACJĘ NA TELEFON
             ===================================================================== */}
          <section
            id="pobierz-aplikacje"
            className="sg-glass-surface rounded-[28px] p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <h2 className="font-[family-name:var(--font-fraunces)] text-xl font-semibold text-[#1E1638]">
                📲 Zainstaluj aplikację „Bezpieczne gojenie” na ekranie telefonu
              </h2>
              <p className="text-xs sm:text-sm text-[#4B436B]">
                Działa pełnoekranowo z ikony na telefonie (iOS / Android) i łączy się w czasie rzeczywistym z bazą danych BM Clinic oraz opieką Pani Milenki.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto shrink-0">
              <button
                type="button"
                onClick={handleInstallSafeHealPwa}
                className="sg-jewel-pistachio inline-flex min-h-[48px] flex-1 sm:flex-initial items-center justify-center gap-2 px-6 py-2.5 text-sm font-bold cursor-pointer"
              >
                📲 Dodaj Bezpieczne gojenie do telefonu
              </button>
              <a
                href="/api/healing-care/app-bundle"
                download="Bezpieczne-gojenie-BM-Clinic.html"
                className="sg-chip inline-flex min-h-[48px] items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-bold no-underline"
              >
                ⬇️ Plik skrótu HTML
              </a>
            </div>
          </section>

          {pwaModalOpen && (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4"
              onClick={() => setPwaModalOpen(false)}
            >
              <div
                className="sg-glass-surface max-w-md w-full rounded-[28px] p-6 space-y-4 text-[#1E1638]"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/brand/icons/safeheal-192.png" alt="Bezpieczne gojenie" width={48} height={48} className="h-12 w-12 rounded-2xl shadow-md" />
                    <div>
                      <h3 className="font-[family-name:var(--font-fraunces)] text-xl font-semibold">Bezpieczne gojenie · BM Clinic</h3>
                      <p className="text-xs text-[#4B436B]">Aplikacja przeglądarkowa spójna z bazą kliniki</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPwaModalOpen(false)}
                    className="sg-chip h-9 w-9 flex items-center justify-center text-sm font-bold cursor-pointer"
                  >
                    ✕
                  </button>
                </div>

                <div className="space-y-3 text-xs sm:text-sm leading-relaxed">
                  <div className="rounded-2xl bg-white/85 border border-white p-3.5 space-y-1">
                    <strong className="block text-[#1D6B48]">🍏 iPhone / iPad (Safari):</strong>
                    <p>1. Stuknij ikonę <strong>Udostępnij ⬆️</strong> na dolnym pasku przeglądarki.</p>
                    <p>2. Wybierz <strong>„Dodaj do ekranu początkowego” ➕</strong> i zatwierdź.</p>
                  </div>
                  <div className="rounded-2xl bg-white/85 border border-white p-3.5 space-y-1">
                    <strong className="block text-[#1D6B48]">🤖 Android (Chrome / Samsung):</strong>
                    <p>1. Stuknij menu <strong>⋮</strong> w prawym górnym rogu przeglądarki.</p>
                    <p>2. Wybierz <strong>„Zainstaluj aplikację”</strong> lub <strong>„Dodaj do ekranu głównego”</strong>.</p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-1">
                  <a
                    href="/api/healing-care/app-bundle"
                    download="Bezpieczne-gojenie-BM-Clinic.html"
                    className="sg-chip px-4 py-2.5 text-xs font-bold no-underline"
                  >
                    ⬇️ Pobierz plik Bezpieczne-gojenie.html
                  </a>
                  <button
                    type="button"
                    onClick={() => setPwaModalOpen(false)}
                    className="sg-jewel-pistachio px-5 py-2.5 text-xs font-bold cursor-pointer"
                  >
                    Gotowe ✓
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Dolny pasek mobilny */}
      <nav
        aria-label="Dolny pasek aplikacji Bezpieczne gojenie"
        className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 w-[min(95vw,460px)] sg-glass-surface rounded-full px-4 py-2.5 flex items-center justify-around text-[11px] font-bold text-[#2F284F]"
      >
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex flex-col items-center gap-1 cursor-pointer"
        >
          <Home className="h-[18px] w-[18px] text-[#3B3263]" />
          <span>Działy</span>
        </button>
        <button
          type="button"
          onClick={() => {
            handleSelectSpecialty('rany-i-oparzenia');
            setTimeout(() => {
              document
                .getElementById('modul-rany-i-oparzenia')
                ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 80);
          }}
          className={`flex flex-col items-center gap-1 cursor-pointer ${
            specialty === 'rany-i-oparzenia' ? 'text-[#1D6B48]' : ''
          }`}
        >
          <Bandage className="h-[18px] w-[18px]" />
          <span>Rany</span>
        </button>
        <a
          href="#tarcza-zegarowa"
          className="flex flex-col items-center gap-1 text-[#1D6B48] no-underline"
        >
          <Clock className="h-[18px] w-[18px]" />
          <span>Zegar 10:10</span>
        </a>
        <a href="#wykres-gojenia" className="flex flex-col items-center gap-1 no-underline">
          <TrendingUp className="h-[18px] w-[18px] text-[#3B3263]" />
          <span>9 Dni</span>
        </a>
        <a href="tel:+48510432361" className="flex flex-col items-center gap-1 no-underline">
          <Phone className="h-[18px] w-[18px] text-[#3B3263]" />
          <span>Telefon</span>
        </a>
      </nav>
    </div>
  );
}
