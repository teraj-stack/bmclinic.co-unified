import { createFileRoute } from "@tanstack/react-router";
import {
  buildNdYagHubHead,
  CL300_CLUSTERS,
  NdYagHubLayout,
  type HubFaqItem,
  type HubSection,
  type HubSource,
} from "@/components/NdYagHubLayout";

const PATH = "/wiedza/cl300-laser-na-przebarwienia-melasma" as const;
const TITLE = "Laser Nd:YAG 1064 nm na przebarwienia i melasmę — CL300";
const DESC =
  "Laser na przebarwienia i melasmę: jak działa Nd:YAG 1064 nm w CL300, dobór fali 1064/755 nm, liczba zabiegów i profilaktyka nawrotów PIH.";

export const Route = createFileRoute("/wiedza/cl300-laser-na-przebarwienia-melasma")({
  head: () =>
    buildNdYagHubHead({
      path: PATH,
      title: TITLE,
      description: DESC,
      breadcrumbName: "CL300 — przebarwienia i melasma",
    }),
  component: Cl300LaserNaPrzebarwieniaMelasmaPage,
});

const SECTIONS: readonly HubSection[] = [
  {
    id: "jaki-laser-na-przebarwienia",
    title: "Jaki laser na przebarwienia? Rodzaj zmiany decyduje o długości fali",
    intro:
      "Nie każde przebarwienie reaguje na tę samą technologię. Skuteczne i bezpieczne laserowe usuwanie przebarwień zaczyna się od odróżnienia zmian powierzchownych (posłonecznych, piegów, plam soczewicowatych) od przewlekłej melasmy i przebarwień pozapalnych (PIH).",
    subsections: [
      {
        title: "Przebarwienia posłoneczne a melasma hormonalna",
        paragraphs: [
          "Plamy posłoneczne, plamy soczewicowate i piegi leżą płytko w naskórku, dlatego u jasnych fototypów (I–III) dobrze odpowiadają na krótsze fale silnie pochłaniane przez melaninę, takie jak aleksandryt 755 nm. Po zabiegu zmiana przejściowo ciemnieje, a krótka rekonwalescencja polega na łagodnym złuszczaniu naskórka.",
          "Melasma (ostuda) oraz przebarwienia pozapalne mają inne podłoże: towarzyszy im nadreaktywność melanocytów, stan zapalny oraz poszerzona sieć mikronaczyń w skórze właściwej. Zbyt agresywne podgrzanie naskórka może wywołać przebarwienia po laserze (efekt odbicia / PIH), dlatego w ostudzie stosuje się submilisekundowy laser Nd:YAG 1064 nm w niskiej fluencji.",
        ],
      },
      {
        title: "Rola dwufalowej platformy CL300 (755 nm + 1064 nm)",
        paragraphs: [
          "Połączenie fal 755 nm i 1064 nm w jednym systemie pozwala dobrać mechanizm działania do głębokości pigmentu, fototypu skóry i obecności komponenty naczyniowej, zamiast stosować jeden schemat dla wszystkich dyschromii.",
        ],
      },
    ],
  },
  {
    id: "laser-nd-yag-1064-melasma",
    title: "Laser Nd:YAG 1064 nm w melasmie — jak działa i dlaczego oszczędza naskórek",
    intro:
      "Fala 1064 nm jest słabiej pochłaniana przez melaninę naskórkową niż 755 nm, dzięki czemu penetruje głębiej do skóry właściwej i pozwala pracować w trybie łagodnej modulacji bez uszkadzania warstwy rogowej.",
    subsections: [
      {
        title: "Submilisekundowy impuls 0,1 ms i komponenta naczyniowa",
        paragraphs: [
          "W platformie CL300 krótki impuls 0,1 ms przy niskiej, równomiernie podawanej energii delikatnie podgrzewa skórę właściwą. Taki tryb wspiera wyciszenie mikronaczyń zasilających ogniska melasmy i stabilizację błony podstawnej bez wywoływania strupów czy bielenia naskórka.",
          "Dzięki mniejszemu obciążeniu cieplnemu powierzchni skóry Nd:YAG 1064 nm jest bezpieczniejszym wyborem dla fototypów III–V oraz skóry skłonnej do przebarwień pozapalnych.",
        ],
      },
      {
        title: "Kiedy laser to element terapii skojarzonej",
        paragraphs: [
          "W melasmie sam laser rzadko wystarcza do trwałego efektu. Najlepsze rezultaty daje połączenie łagodnych sesji Nd:YAG 1064 nm z codzienną fotoprotekcją SPF 50+ (UVA + światło widzialne) oraz leczeniem miejscowym hamującym melanogenezę, dobranym przez lekarza.",
        ],
      },
    ],
  },
  {
    id: "dobor-fali-i-parametrow-cl300",
    title: "Dobór fali 1064 nm vs 755 nm i orientacyjne parametry w CL300",
    intro:
      "Poniższe zestawienie porządkuje wybór długości fali oraz ogólne kierunki ustawień w zależności od typu przebarwienia. Konkretne wartości zawsze wymagają oceny dermatoskopowej, próby plamki i zgodności z instrukcją CL300.",
    table: {
      caption: "Porównanie strategii CL300 dla głównych typów przebarwień",
      headers: ["Typ przebarwienia", "Preferowana fala CL300", "Charakter zabiegu", "Oczekiwany punkt końcowy"],
      rows: [
        [
          "Melasma (mieszana / naczyniowa)",
          "Nd:YAG 1064 nm (0,1 ms)",
          "Łagodne, powtarzalne przejścia o niskiej fluencji; bez ablacji",
          "Jednolite, subtelne ocieplenie i łagodny rumień bez obrzęku",
        ],
        [
          "Przebarwienia pozapalne (PIH)",
          "Nd:YAG 1064 nm",
          "Konserwatywne parametry po wygaszeniu aktywnego stanu zapalnego",
          "Brak bielenia i podrażnienia; stopniowe rozjaśnianie w serii",
        ],
        [
          "Plamy posłoneczne i piegi (fototyp I–III)",
          "Aleksandryt 755 nm (punktowo)",
          "Krótki impuls dobrany do płaskiej, wyraźnie odgraniczonej zmiany",
          "Delikatne ściemnienie zmiany bez pęcherzy; złuszczenie w 5–10 dni",
        ],
        [
          "Dyschromia z tłem rumieniowym",
          "Nd:YAG 1064 nm (etapowo)",
          "Najpierw wyciszenie komponenty naczyniowej, potem ocena pigmentu",
          "Stopniowe wyrównanie kolorytu przy minimalnym ryzyku odbicia",
        ],
      ],
    },
    callout: {
      title: "Ważne przed kwalifikacją zmiany barwnikowej",
      text: "Każde podejrzane lub nietypowe znamię barwnikowe wymaga oceny dermatoskopowej przed użyciem lasera. Zmian o niepewnym charakterze nie usuwa się laserowo.",
    },
  },
  {
    id: "ile-zabiegow-i-pielegnacja",
    title: "Ile zabiegów na przebarwienia i jak zapobiegać nawrotom?",
    subsections: [
      {
        title: "Plan serii i odstępy między sesjami",
        paragraphs: [
          "Powierzchowne plamy posłoneczne reagują zwykle po 1–3 zabiegach w odstępach 4 tygodni. W melasmie i przebarwieniach głębszych planuje się serię 4–6 łagodnych sesji Nd:YAG 1064 nm co 3–4 tygodnie oraz okresowe zabiegi podtrzymujące.",
        ],
      },
      {
        title: "Przygotowanie i zasady pozabiegowe",
        paragraphs: [
          "Na 2–4 tygodnie przed wizytą należy zrezygnować z opalania i samoopalaczy, a na 5–7 dni odstawić drażniące kwasy oraz retinoidy. Po zabiegu podstawą jest łagodna pielęgnacja barierowa i rygorystyczna ochrona SPF 50+ z reaplikacją w ciągu dnia.",
        ],
        bullets: [
          "Unikanie sauny, gorących kąpieli i intensywnego tarcia skóry przez 48 godzin.",
          "Brak zdrapywania ewentualnego złuszczania po zabiegu punktowym 755 nm.",
          "Kontynuacja kremów hamujących tyrozynazę (np. kwas azelainowy, traneksamowy, niacynamid) zgodnie z zaleceniem lekarza.",
        ],
      },
    ],
  },
];

const FAQ: readonly HubFaqItem[] = [
  {
    question: "Jaki laser na przebarwienia wybrać przy melasmie?",
    answer:
      "W melasmie preferuje się łagodne protokoły oszczędzające naskórek, w tym laser Nd:YAG 1064 nm o krótkim impulsie (w CL300 tryb submilisekundowy 0,1 ms). Pozwala on wyciszać tło naczyniowe i stopniowo rozjaśniać zmiany z niższym ryzykiem efektu odbicia niż agresywne zabiegi powierzchowne.",
  },
  {
    question: "Czy laser Nd:YAG 1064 nm usuwa wszystkie rodzaje przebarwień?",
    answer:
      "Nie. Nd:YAG 1064 nm sprawdza się szczególnie w melasmie z komponentą naczyniową, przebarwieniach głębszych i u ciemniejszych fototypów. Płytkie plamy posłoneczne u jasnej skóry (I–III) częściej wymagają fali 755 nm, dlatego w CL300 dobiera się długość fali do konkretnego typu zmiany.",
  },
  {
    question: "Ile zabiegów laserem na przebarwienia potrzeba do efektu?",
    answer:
      "Dla pojedynczych plam posłonecznych często wystarcza 1–3 zabiegi co około 4 tygodnie. Melasma ma charakter przewlekły i zwykle wymaga serii 4–6 łagodnych sesji co 3–4 tygodnie w połączeniu z leczeniem miejscowym i fotoprotekcją.",
  },
  {
    question: "Czy po laserowym usuwaniu przebarwień plamy mogą wrócić?",
    answer:
      "Tak, szczególnie w przypadku melasmy, która reaguje na promieniowanie UV, światło widzialne, ciepło i czynniki hormonalne. Ryzyko nawrotu ogranicza codzienna ochrona SPF 50+, unikanie przegrzewania skóry oraz terapia podtrzymująca.",
  },
  {
    question: "Co lepsze na przebarwienia: laser czy kuracja miejscowa?",
    answer:
      "W melasmie najlepsze efekty przynosi połączenie obu metod. Preparaty miejscowe hamują produkcję melaniny na co dzień, a delikatny laser Nd:YAG 1064 nm wspiera wyciszenie mikronaczyń i wyrównanie kolorytu bez długiej rekonwalescencji.",
  },
  {
    question: "Czy laser Nd:YAG 1064 nm na melasmę jest bolesny i wymaga rekonwalescencji?",
    answer:
      "Zabieg w trybie submilisekundowym 0,1 ms jest zwykle odczuwany jako łagodne, narastające ciepło. Skóra może być lekko zaróżowiona przez kilkadziesiąt minut do kilku godzin, bez strupów i bez konieczności wyłączania się z codziennych aktywności.",
  },
];

const SOURCES: readonly HubSource[] = [
  {
    title: "PubMed — Rola lasera Nd:YAG 1064 nm w terapii melasmy i komponenty naczyniowej",
    url: "https://pubmed.ncbi.nlm.nih.gov/32329140/",
    note: "Przegląd kliniczny wskazujący znaczenie łagodnych protokołów 1064 nm oraz leczenia skojarzonego w ograniczaniu nawrotów melasmy.",
  },
  {
    title: "PubMed — Porównanie metod laserowych w zaburzeniach barwnikowych i PIH",
    url: "https://pubmed.ncbi.nlm.nih.gov/35124854/",
    note: "Omówienie doboru długości fali do głębokości pigmentu, fototypu skóry i profilaktyki przebarwień pozapalnych.",
  },
];

function Cl300LaserNaPrzebarwieniaMelasmaPage() {
  return (
    <NdYagHubLayout
      currentPath={PATH}
      eyebrow="CL300 · Przebarwienia i melasma"
      title="Laser Nd:YAG 1064 nm na melasmę i przebarwienia — protokoły CL300"
      lead="Jaki laser na przebarwienia wybrać w zależności od rodzaju zmiany, jak działa fala 1064 nm w melasmie, kiedy sięgnąć po 755 nm oraz jak zaplanować serię i fotoprotekcję bez ryzyka odbicia PIH."
      sections={SECTIONS}
      faq={FAQ}
      sources={SOURCES}
      clusters={CL300_CLUSTERS}
      clustersNavLabel="Klastry CL300"
      relatedTitle="Pozostałe huby klastra CL300"
    />
  );
}