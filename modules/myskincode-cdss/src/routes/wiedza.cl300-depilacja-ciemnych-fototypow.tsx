import { createFileRoute } from "@tanstack/react-router";
import {
  buildNdYagHubHead,
  CL300_CLUSTERS,
  NdYagHubLayout,
  type HubFaqItem,
  type HubSection,
  type HubSource,
} from "@/components/NdYagHubLayout";

const PATH = "/wiedza/cl300-depilacja-ciemnych-fototypow" as const;
const TITLE = "Depilacja ciemnej skóry IV–VI — CL300 Nd:YAG 1064 nm";
const DESC =
  "Depilacja laserowa fototypów IV–VI: Nd:YAG 1064 nm, dobór impulsu, fluencji i chłodzenia w CL300 oraz zasady ograniczania ryzyka oparzeń i PIH.";

export const Route = createFileRoute("/wiedza/cl300-depilacja-ciemnych-fototypow")({
  head: () =>
    buildNdYagHubHead({
      path: PATH,
      title: TITLE,
      description: DESC,
      breadcrumbName: "CL300 — depilacja ciemnych fototypów",
    }),
  component: Cl300DepilacjaCiemnychFototypowPage,
});

const SECTIONS: readonly HubSection[] = [
  {
    id: "bezpieczenstwo-ciemnej-skory",
    title: "Czy depilacja laserowa ciemnej skóry jest bezpieczna?",
    intro:
      "Depilacja fototypów Fitzpatricka IV–VI może być skuteczna i bezpieczna, ale wymaga właściwej długości fali, ochrony naskórka oraz konserwatywnego doboru energii. Wynik zależy też od obszaru, włosa, opalenizny i doświadczenia operatora.",
    subsections: [
      {
        title: "Dlaczego melanina naskórkowa zmienia dobór parametrów",
        paragraphs: [
          "W ciemniejszej skórze melanina w naskórku silniej konkurkuje z mieszkiem włosowym o pochłanianie światła. Podczas gdy laser aleksandrytowy 755 nm jest pierwszym wyborem dla jasnych fototypów I–III, a laser diodowy 808–810 nm wymaga ostrożności w fototypie V–VI, długoimpulsowy Nd:YAG 1064 nm omija większość barwnika naskórkowego i dociera głębiej do brodawki włosa.",
          "Publikacje dotyczące długoimpulsowego Nd:YAG 1064 nm opisują skuteczną redukcję owłosienia w fototypach IV–VI, lecz nie przenoszą automatycznie parametrów jednego urządzenia na inne. Protokół CL300 zawsze opiera się na wykluczeniu przeciwwskazań (świeża opalenizna, leki fotouczulające, aktywne stany zapalne), instrukcji urządzenia i próbie plamki.",
        ],
      },
      {
        title: "Możliwe działania niepożądane i punkt kontroli",
        paragraphs: [
          "Oczekiwanym punktem końcowym jest okołomieszkowy rumień i delikatny obrzęk. Bielenie, szarzenie naskórka, narastający ból lub pęcherze nie są pożądanym punktem końcowym i wymagają przerwania eskalacji parametrów oraz oceny skóry.",
        ],
      },
    ],
  },
  {
    id: "nd-yag-1064-vs-755",
    title: "Dlaczego w fototypach IV–VI preferuje się Nd:YAG 1064 nm?",
    subsections: [
      {
        title: "1064 nm zamiast wysokiej absorpcji melaniny przy 755 nm",
        paragraphs: [
          "Fala aleksandrytowa 755 nm dobrze odpowiada na nieopalonej skórze I–III, jednak przy większej zawartości melaniny rośnie konkurencja naskórka o energię. Nd:YAG 1064 nm charakteryzuje się niższą absorpcją w melaninie naskórkowej i głębszą penetracją, dlatego jest często wybierany do epilacji ciemnej skóry.",
          "Nie jest to zasada zastępująca kwalifikację. Świeża opalenizna, skłonność do PIH, leki fotouczulające i stan skóry nadal wymagają osobnej oceny — również przy 1064 nm.",
        ],
      },
      {
        title: "Długi impuls i chłodzenie naskórka",
        paragraphs: [
          "Wydłużenie impulsu daje naskórkowi więcej czasu na odprowadzenie ciepła, a chłodzenie przed, w trakcie i po impulsie ogranicza przegrzanie powierzchni. Czas impulsu dobiera się do grubości włosa i reakcji skóry, a nie wyłącznie do fototypu.",
        ],
      },
    ],
  },
  {
    id: "parametry-cl300-iv-vi",
    title: "Parametry CL300 dla fototypów IV–VI: impuls, fluencja i plamka",
    intro:
      "W kalkulatorze CL300 dla fototypów IV–VI system wybiera Nd:YAG 1064 nm, wydłuża impuls i obniża fluencję startową względem jasnej skóry. Poniższe pasma są punktem wyjścia do testu, a nie uniwersalnym protokołem ani wartościami zapożyczonymi z badań innych laserów.",
    table: {
      caption: "Orientacyjne pasma startowe CL300 (Nd:YAG 1064 nm, fototypy IV–VI)",
      headers: ["Typ włosa", "Czas impulsu", "Fluencja startowa IV", "Fluencja startowa V", "Fluencja startowa VI"],
      rows: [
        ["Włos cienki", "10–20 ms", "12–20 J/cm²", "10–18 J/cm²", "8–16 J/cm²"],
        ["Włos średni", "20–40 ms", "16–26 J/cm²", "14–24 J/cm²", "12–22 J/cm²"],
        ["Włos gruby", "30–60 ms", "22–38 J/cm²", "20–36 J/cm²", "18–34 J/cm²"],
      ],
    },
    subsections: [
      {
        title: "Plamka, overlap i próba przed serią",
        paragraphs: [
          "Dla twarzy i górnej wargi stosuje się plamki 10–12 mm, dla pach i bikini 12–16 mm, a dla dużych partii ciała 16–24 mm. Większa plamka zmienia rozpraszanie światła i tempo pracy, dlatego po jej zmianie ponawia się ocenę reakcji skóry.",
        ],
        bullets: [
          "Częstotliwość 0,5–1 Hz i nakładanie 10–15%; bez wielokrotnego kumulowania impulsów w jednym punkcie.",
          "Start od dolnej granicy pasma i 2–3 plamki testowe; ocena także po odczekaniu, ponieważ reakcja może być opóźniona.",
          "Eskalacja fluencji małymi krokami dopiero po ocenie naskórka i tolerancji zabiegu.",
        ],
      },
    ],
    callout: {
      title: "Badania kliniczne a ustawienia CL300",
      text: "Wyniki Firecrawl obejmują m.in. badania Nd:YAG z impulsem 20–40 ms i plamką 10–12 mm oraz inne protokoły długoimpulsowe. Opisują one zależności kliniczne, ale nie zastępują tabeli startowej, instrukcji ani kalibracji konkretnego CL300.",
    },
  },
  {
    id: "przygotowanie-liczba-sesji",
    title: "Przygotowanie, liczba zabiegów i profilaktyka PIH",
    subsections: [
      {
        title: "Przed zabiegiem i po zabiegu",
        paragraphs: [
          "Skórę zwykle goli się około 24 godziny przed zabiegiem. Woskowanie, wyrywanie pęsetą i depilator usuwają chromofor, dlatego należy ich unikać zgodnie z przyjętym protokołem. Świeża opalenizna wymaga odroczenia i ponownej kwalifikacji.",
          "Po zabiegu zaleca się łagodne chłodzenie, unikanie gorących kąpieli, sauny i intensywnego tarcia przez około 48 godzin oraz fotoprotekcję SPF 50+ na odsłoniętych partiach.",
        ],
      },
      {
        title: "Dlaczego liczba sesji bywa różna",
        paragraphs: [
          "Liczba zabiegów zależy od cyklu wzrostu włosa, obszaru, gęstości i grubości owłosienia oraz przyjętych parametrów. Konserwatywniejsza fluencja może wymagać większej liczby sesji; typowo planuje się serię 6–8 zabiegów, ale bez gwarancji identycznego wyniku u każdej osoby.",
        ],
      },
    ],
  },
];

const FAQ: readonly HubFaqItem[] = [
  {
    question: "Czy depilacja laserowa jest bezpieczna dla fototypów V i VI?",
    answer:
      "Może być bezpieczna po właściwej kwalifikacji, zwykle z długoimpulsowym Nd:YAG 1064 nm, odpowiednim chłodzeniem i konserwatywnymi parametrami. Kluczowa jest próba plamki oraz ocena opóźnionej reakcji. Nawet właściwa technologia nie eliminuje ryzyka oparzenia, PIH czy bolesności.",
  },
  {
    question: "Dlaczego do ciemnej skóry wybiera się Nd:YAG 1064 nm?",
    answer:
      "Fala 1064 nm jest słabiej absorbowana przez melaninę naskórkową niż 755 nm i penetruje głębiej, co pomaga kierować energię do mieszka przy większym oszczędzeniu naskórka. Nadal trzeba uwzględnić opaleniznę, grubość włosa, chłodzenie i indywidualną reakcję skóry.",
  },
  {
    question: "Ile zabiegów depilacji potrzebuje ciemniejsza skóra?",
    answer:
      "Najczęściej planuje się serię 6–8 zabiegów, ale rzeczywista liczba zależy od obszaru, fazy wzrostu, gęstości i grubości włosa oraz tolerowanych parametrów. Przy bardziej konserwatywnej fluencji seria bywa dłuższa. Nie można z góry zagwarantować identycznej redukcji owłosienia.",
  },
  {
    question: "Czy opalona skóra może być poddana depilacji Nd:YAG?",
    answer:
      "Świeża opalenizna zwiększa ilość melaniny w naskórku i ryzyko działań niepożądanych także przy 1064 nm. Zabieg należy odroczyć i ponownie ocenić skórę zamiast jedynie obniżać energię. Fotoprotekcja i zgodność z zaleceniami przedzabiegowymi pozostają konieczne.",
  },
  {
    question: "Na czym polega próba plamki w fototypach IV–VI?",
    answer:
      "Operator wykonuje zwykle 2–3 impulsy testowe od dolnej granicy przewidzianego pasma, a następnie ocenia rumień, obrzęk, ból i stan naskórka także po odczekaniu. Dopiero prawidłowa reakcja pozwala kontynuować lub stopniowo zmieniać parametry. Bielenie i pęcherze są sygnałem ostrzegawczym.",
  },
  {
    question: "Jak ograniczyć ryzyko przebarwień po depilacji laserowej?",
    answer:
      "Ryzyko PIH ogranicza prawidłowa kwalifikacja, unikanie świeżej opalenizny, odpowiednia fala i impuls, skuteczne chłodzenie oraz brak kumulowania strzałów w jednym miejscu. Po zabiegu ważne są łagodna pielęgnacja, brak tarcia i fotoprotekcja. Narastająca reakcja wymaga oceny specjalisty.",
  },
];

const SOURCES: readonly HubSource[] = [
  {
    title: "PubMed — Nd:YAG 1064 nm w fototypach IV–VI (2025)",
    url: "https://pubmed.ncbi.nlm.nih.gov/40892306/",
    note: "Badanie 55 kobiet; parametry dobierano indywidualnie, z zakresem 25–40 J/cm², 20–40 ms i plamką 10–12 mm na innym urządzeniu.",
  },
  {
    title: "Journal of Drugs in Dermatology — Nd:YAG w fototypach IV–VI",
    url: "https://jddonline.com/articles/ndyag-laser-hair-removal-in-fitzpatrick-skin-types-iv-to-vi-S1545961613P0366X",
    note: "Opis praktyki klinicznej, znaczenie chłodzenia naskórka oraz zależność liczby sesji od obszaru i owłosienia.",
  },
  {
    title: "JAMA Dermatology — długoimpulsowy Nd:YAG w skórze pigmentowanej",
    url: "https://jamanetwork.com/journals/jamadermatology/fullarticle/478428",
    note: "Badanie kliniczno-histologiczne; opisuje redukcję włosów oraz możliwe przejściowe zmiany pigmentacyjne i pęcherze.",
  },
];

function Cl300DepilacjaCiemnychFototypowPage() {
  return (
    <NdYagHubLayout
      currentPath={PATH}
      eyebrow="CL300 · Depilacja IV–VI"
      title="Depilacja laserowa ciemnej skóry (IV–VI): Nd:YAG 1064 nm w CL300"
      lead="Bezpieczeństwo, wybór 1064 nm zamiast 755 nm, zależność impulsu i fluencji od włosa oraz praktyczne zasady testu plamki, chłodzenia i profilaktyki PIH."
      sections={SECTIONS}
      faq={FAQ}
      sources={SOURCES}
      clusters={CL300_CLUSTERS}
      clustersNavLabel="Klastry CL300"
      relatedTitle="Pozostałe huby klastra CL300"
    />
  );
}
