import { createFileRoute } from "@tanstack/react-router";
import {
  buildNdYagHubHead,
  NdYagHubLayout,
  PRZEBARWIENIA_CLUSTERS,
  type HubFaqItem,
  type HubSection,
  type HubSource,
} from "@/components/NdYagHubLayout";

const PATH = "/wiedza/laser-na-przebarwienia" as const;
const TITLE = "Laser na przebarwienia — rodzaje, parametry i FAQ";
const DESC =
  "Laser na przebarwienia twarzy i dłoni: jak działa, jaki laser wybrać (pikosekundowy, tulowy 1927 nm, Nd:YAG 1064 nm, 755 nm), tabela parametrów i FAQ.";

export const Route = createFileRoute("/wiedza/laser-na-przebarwienia")({
  head: () =>
    buildNdYagHubHead({
      path: PATH,
      title: TITLE,
      description: DESC,
      breadcrumbName: "Laser na przebarwienia",
    }),
  component: LaserNaPrzebarwieniaPage,
});

const SECTIONS: readonly HubSection[] = [
  {
    id: "jak-dziala-laser-na-przebarwienia",
    title: "Jak działa laser na przebarwienia?",
    intro:
      "Laserowe usuwanie przebarwień polega na celowanym rozbiciu skupisk melaniny bez uszkadzania sąsiednich tkanek. O skuteczności i bezpieczeństwie decyduje jednak nie sama moc urządzenia, lecz dopasowanie długości fali i czasu impulsu do głębokości pigmentu oraz fototypu skóry.",
    subsections: [
      {
        title: "Selektywna fototermoliza a efekt fotomechaniczny",
        paragraphs: [
          "Lasery długo- i submilisekundowe (np. aleksandryt 755 nm, Nd:YAG 1064 nm), frakcyjne nieablacyjne (tulowy 1927 nm) oraz fototerapia IPL (szerokopasmowe światło z filtrami odcinającymi) działają głównie termicznie: melanina lub woda w strefie pigmentu pochłania energię, co prowadzi do kontrolowanego złuszczenia albo przebudowy zmiany.",
          "Lasery pikosekundowe (np. EL950 532/755/1064 nm) dostarczają ultrakrótki impuls, w którym dominuje fala fotoakustyczna (fotomechaniczna). Rozbija ona barwnik na drobniejsze cząstki przy mniejszym obciążeniu cieplnym naskórka, co ogranicza ryzyko podrażnień i przebarwień pozapalnych.",
        ],
      },
      {
        title: "Dlaczego rodzaj przebarwienia decyduje o wyborze metody",
        paragraphs: [
          "Płytkie plamy posłoneczne i piegi leżą głównie w naskórku, więc reagują szybko na krótsze fale. Melasma (ostuda) oraz przebarwienia pozapalne (PIH) mają dodatkowo komponentę naczyniową i nadreaktywność melanocytów — zbyt agresywne podgrzanie może wywołać efekt odbicia.",
        ],
      },
    ],
  },
  {
    id: "jaki-laser-na-przebarwienia",
    title: "Jaki laser na przebarwienia wybrać? Dobór technologii do typu plam",
    subsections: [
      {
        title: "Przebarwienia posłoneczne, piegi i plamy na dłoniach",
        paragraphs: [
          "Na dobrze odgraniczone plamy soczewicowate na twarzy, dekolcie i grzbietach dłoni u fototypów I–III najlepiej sprawdzają się fale silnie pochłaniane przez melaninę: pikosekundowy 532 nm, punktowy aleksandryt 755 nm (CL300) lub frakcyjny laser tulowy 1927 nm przy rozlanym fotostarzeniu.",
        ],
      },
      {
        title: "Przebarwienia hormonalne (melasma / ostuda)",
        paragraphs: [
          "W melasmie priorytetem jest oszczędzanie naskórka i wyciszenie tła naczyniowego. Stosuje się łagodne serie Nd:YAG 1064 nm w trybie submilisekundowym 0,1 ms (CL300) lub frakcyjne głowice pikosekundowe 755 nm (Honeycomb) i 1064 nm o niskiej gęstości energii.",
        ],
      },
      {
        title: "Przebarwienia pozapalne (PIH) oraz blizny z przebarwieniami",
        paragraphs: [
          "Po wygaszeniu aktywnego trądziku lub stanu zapalnego bezpiecznym kierunkiem są protokoły 1064 nm (CL300 lub Pico frakcyjny). Gdy przebarwieniom towarzyszą blizny zanikowe lub nierówna tekstura, rozważa się etapowe łączenie z laserem nieablacyjnym 1550/1927 nm.",
        ],
      },
    ],
  },
  {
    id: "tabela-parametrow-laserow",
    title: "Tabela porównawcza laserów na przebarwienia i orientacyjnych parametrów",
    intro:
      "Zestawienie porządkuje technologie stosowane w gabinetach Bujok Medical. Konkretne wartości energii, plamki i liczby przejść zawsze dobiera lekarz po ocenie dermatoskopowej i próbie plamki, zgodnie z instrukcją urządzenia.",
    table: {
      caption: "Dobór długości fali, mechanizmu i kierunku parametrów do rodzaju przebarwień",
      headers: ["Technologia / fala", "Mechanizm i penetracja", "Główne wskazania i fototypy", "Kierunek parametrów i punkt końcowy"],
      rows: [
        [
          "Pico EL950 — 532 nm",
          "Fotomechaniczny; płytki naskórek",
          "Plamy posłoneczne, piegi, plamy dłoni (fototyp I–III)",
          "Niska energia startowa, pojedyncze przejście; delikatne zmatowienie bez pęcherzy",
        ],
        [
          "Pico EL950 — 755 nm Honeycomb / 1064 nm frakcyjny",
          "Fotomechaniczny frakcyjny; naskórek i skóra właściwa",
          "Melasma oporna, głęboki pigment, fotoodmładzanie (fototyp I–IV)",
          "Niska–średnia gęstość energii w serii; łagodny rumień bez naruszenia ciągłości skóry",
        ],
        [
          "CL300 — Aleksandryt 755 nm",
          "Fototermiczny; wysoka absorpcja w melaninie",
          "Wyraźne plamy soczewicowate i piegi (fototyp I–III)",
          "Krótki impuls i precyzyjna plamka punktowa; lekkie ściemnienie i złuszczenie w 5–10 dni",
        ],
        [
          "CL300 — Nd:YAG 1064 nm (0,1 ms)",
          "Submilisekundowy; głębsza penetracja, niska absorpcja naskórkowa",
          "Melasma z komponentą naczyniową, PIH, fototypy III–V",
          "Impuls 0,1 ms, niska fluencja, równomierne przejścia; subtelne ciepło i łagodny rumień",
        ],
        [
          "Laser tulowy 1927 nm / Er:YAG-glass 1550 nm",
          "Frakcyjny nieablacyjny; granica skórno-naskórkowa i skóra właściwa",
          "Rozlane przebarwienia posłoneczne, fotostarzenie, blizny + dyschromia",
          "Kontrolowana gęstość mikrokolumn; krótkotrwały rumień i drobnopłatkowe złuszczanie 3–5 dni",
        ],
      ],
    },
    callout: {
      title: "Kwalifikacja dermatoskopowa przed zabiegiem",
      text: "Przed laseroterapią każda niejednoznaczna zmiana barwnikowa musi zostać oceniona dermatoskopowo przez lekarza. Znamion atypowych ani zmian podejrzanych onkologicznie nie usuwa się laserem.",
    },
  },
  {
    id: "ile-zabiegow-gojenie-i-nawroty",
    title: "Ile zabiegów potrzeba, jak wygląda gojenie i jak zapobiegać nawrotom?",
    subsections: [
      {
        title: "Plan serii i rekonwalescencja",
        paragraphs: [
          "Pojedyncze plamy posłoneczne zwykle rozjaśniają się po 1–3 zabiegach wykonywanych co 4 tygodnie. Melasma i głębsze przebarwienia wymagają cierpliwej serii 4–6 łagodnych sesji co 3–4 tygodnie oraz okresowego podtrzymania efektu.",
          "Po zabiegach celowanych w płytki pigment (532 nm, 755 nm, 1927 nm) zmiany mogą przez 3–7 dni wyglądać na ciemniejsze, po czym stopniowo się złuszczają. Łagodne protokoły Nd:YAG 1064 nm (0,1 ms) dają zwykle jedynie krótkotrwałe zaróżowienie bez wyłączania z codziennych zajęć.",
        ],
      },
      {
        title: "Co robić, gdy przebarwienia wracają lub słabo reagują?",
        paragraphs: [
          "Brak pełnego efektu po laserze wynika najczęściej z błędnej kwalifikacji zmiany (np. głębokiej melasmy leczonej jak zwykła plama posłoneczna), niedostatecznej fotoprotekcji lub aktywnych bodźców hormonalnych i zapalnych. W takich przypadkach najlepsze wyniki przynosi terapia skojarzona z lekami i kosmeceutykami hamującymi melanogenezę.",
        ],
        bullets: [
          "Minimum 2–4 tygodnie bez opalania i samoopalaczy przed zabiegiem.",
          "Odstawienie drażniących retinoidów i mocnych kwasów na 5–7 dni przed wizytą.",
          "Codzienny filtr SPF 50+ (ochrona UVA i światło widzialne) z reaplikacją w ciągu dnia.",
          "Wsparcie pielęgnacją zaleconą przez lekarza (np. kwas azelainowy, traneksamowy, niacynamid).",
        ],
      },
    ],
  },
];

const FAQ: readonly HubFaqItem[] = [
  {
    question: "Jaki laser na przebarwienia na twarzy jest najskuteczniejszy?",
    answer:
      "Nie istnieje jeden uniwersalny laser dla wszystkich przebarwień. Na płaskie plamy posłoneczne u jasnej skóry bardzo dobrze działają 532 nm (pikosekundowy), aleksandryt 755 nm oraz laser tulowy 1927 nm. Przy melasmie, PIH i ciemniejszych fototypach bezpieczniejszym wyborem są łagodne protokoły Nd:YAG 1064 nm (0,1 ms) lub frakcyjny laser pikosekundowy.",
  },
  {
    question: "Jaki laser wybrać na przebarwienia hormonalne (melasmę)?",
    answer:
      "W melasmie hormonalnej wybiera się procedury o niskim ryzyku przegrzania naskórka — przede wszystkim submilisekundowy Nd:YAG 1064 nm (CL300) lub frakcyjny pikosekundowy 755/1064 nm, zawsze w połączeniu z fotoprotekcją SPF 50+ i miejscowym hamowaniem melanogenezy.",
  },
  {
    question: "Jaki laser sprawdza się na przebarwienia na dłoniach?",
    answer:
      "Przebarwienia na grzbietach dłoni to najczęściej plamy soczewicowate posłoneczne. Dobrze reagują na punktowe zabiegi pikosekundowe 532 nm, aleksandryt 755 nm lub frakcyjny laser tulowy 1927 nm, zwykle w 1–3 sesjach połączonych z ochroną UV dłoni.",
  },
  {
    question: "Co lepsze na przebarwienia: laser czy Cosmelan / peelingi?",
    answer:
      "Dla pojedynczych plam posłonecznych laser daje szybszy i bardziej precyzyjny efekt niż peelingi. W rozległej melasmie metody te nie wykluczają się — kuracje miejscowe (w tym terapie depigmentujące) wyciszają produkcję melaniny na co dzień, a łagodny laser wspiera redukcję opornego pigmentu i tła naczyniowego.",
  },
  {
    question: "Co zrobić, jeżeli laser nie pomaga na przebarwienia?",
    answer:
      "Należy ponownie zweryfikować rozpoznanie (dermatoskopia, głębokość pigmentu, komponenta naczyniowa), zmienić długość fali lub przejść na terapię skojarzoną z preparatami miejscowymi. Częstą przyczyną braku poprawy jest ekspozycja na promieniowanie UVA, światło widzialne lub ciepło mimo pozornie unikania słońca.",
  },
  {
    question: "Ile zabiegów laserem na przebarwienia potrzeba i jak długo goi się skóra?",
    answer:
      "Plamy posłoneczne wymagają zwykle 1–3 zabiegów co 4 tygodnie, a melasma 4–6 łagodnych sesji co 3–4 tygodnie. Przy zmianach powierzchownych ściemnienie i delikatne złuszczanie trwa 3–10 dni; po łagodnym Nd:YAG 1064 nm skóra bywa zaróżowiona jedynie przez kilka godzin.",
  },
  {
    question: "Kiedy nie należy wykonywać laserowego usuwania przebarwień?",
    answer:
      "Przeciwwskazaniami są m.in. świeża opalenizna, aktywne infekcje lub stany zapalne w miejscu zabiegu, przyjmowanie leków fotouczulających, ciąża oraz niejasny charakter zmiany barwnikowej przed oceną dermatoskopową.",
  },
];

const SOURCES: readonly HubSource[] = [
  {
    title: "PubMed — Porównanie metod laserowych w zaburzeniach barwnikowych i PIH",
    url: "https://pubmed.ncbi.nlm.nih.gov/35124854/",
    note: "Przegląd doboru długości fali i czasu impulsu do głębokości pigmentu, fototypu skóry oraz ograniczania przebarwień pozapalnych.",
  },
  {
    title: "PubMed — Rola lasera Nd:YAG 1064 nm w terapii melasmy i komponenty naczyniowej",
    url: "https://pubmed.ncbi.nlm.nih.gov/32329140/",
    note: "Znaczenie łagodnych protokołów 1064 nm oraz leczenia skojarzonego w redukcji nawrotów ostudy.",
  },
];

function LaserNaPrzebarwieniaPage() {
  return (
    <NdYagHubLayout
      currentPath={PATH}
      eyebrow="Przewodnik · Laseroterapia"
      title="Laser na przebarwienia — jak działa, jaki wybrać i tabela parametrów"
      lead="Kompletny przewodnik po laserowym usuwaniu przebarwień twarzy i dłoni: mechanizm działania, dobór technologii (pikosekundowy EL950, tulowy 1927 nm, CL300 755/1064 nm), tabela parametrów, liczba zabiegów i odpowiedzi na najczęstsze pytania."
      sections={SECTIONS}
      faq={FAQ}
      sources={SOURCES}
      clusters={PRZEBARWIENIA_CLUSTERS}
      clustersNavLabel="Klastry przebarwień i laseroterapii"
      relatedTitle="Powiązane przewodniki o przebarwieniach i laserach"
    />
  );
}