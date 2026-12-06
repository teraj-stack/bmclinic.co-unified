import { createFileRoute } from "@tanstack/react-router";
import {
  buildNdYagHubHead,
  NdYagHubLayout,
  type HubFaqItem,
  type HubSection,
} from "@/components/NdYagHubLayout";

const PATH = "/wiedza/nd-yag-melasma" as const;
const TITLE = "Laser Nd:YAG 1064 nm na melasmę — Dual Toning i kontrola nawrotów | Wiedza";
const DESC =
  "Jak laser Nd:YAG 1064 nm (CL300) wspiera leczenie melasmy, ostudy i PIH: wyciszenie komponenty naczyniowej, protokół Dual Toning 0,1 ms i zasady bezpieczeństwa.";

export const Route = createFileRoute("/wiedza/nd-yag-melasma")({
  head: () =>
    buildNdYagHubHead({
      path: PATH,
      title: TITLE,
      description: DESC,
      breadcrumbName: "Nd:YAG — melasma",
    }),
  component: NdYagMelasmaPage,
});

const SECTIONS: readonly HubSection[] = [
  {
    id: "patofizjologia-melasmy",
    title: "Dlaczego melasma nawraca i gdzie działa Nd:YAG 1064 nm",
    intro:
      "Melasma (ostuda) nie jest wyłącznie nadmiarem melaniny w naskórku — w odróżnieniu od pojedynczych plam soczewicowatych jest przewlekłym zaburzeniem z wyraźną komponentą naczyniową, zapalną (mastocyty) oraz uszkodzeniem błony podstawnej.",
    subsections: [
      {
        title: "Rola nadmiernego unaczynienia i stanu zapalnego",
        paragraphs: [
          "W ogniskach melasmy obserwuje się poszerzoną sieć mikronaczyń i wzmożoną ekspresję VEGF, co stale pobudza melanocyty do syntezy barwnika. Agresywne, wysokotermiczne zabiegi powierzchowne często wywołują efekt odbicia (rebound hyperpigmentation).",
          "Fala 1064 nm działa głębiej i delikatniej dla naskórka, dzięki czemu pozwala modulować komponentę naczyniowo-zapalną oraz przebudowywać błonę podstawną bez drażnienia warstwy rogowej.",
        ],
      },
      {
        title: "Kiedy sam pigment naskórkowy wymaga ostrożności",
        paragraphs: [
          "W melasmie mieszanej i skórnej kluczowe jest unikanie przegrzewania naskórka. Zbyt wysoka fluencja lub długi impuls mogą wywołać przebarwienia po laserze — czyli przebarwienia pozapalne (PIH) oraz paradoksalną hiperpigmentację, szczególnie w fototypach III–V.",
        ],
      },
    ],
  },
  {
    id: "protokol-dual-toning",
    title: "Protokół Dual Toning i submilisekundowy impuls 0,1 ms",
    intro:
      "W platformie CL300 terapię melasmy prowadzi się w trybie łagodnych, powtarzalnych sesji zamiast pojedynczego agresywnego zabiegu.",
    subsections: [
      {
        title: "Jak działa impuls 0,1 ms w melasmie",
        paragraphs: [
          "Czas trwania impulsu 0,1 ms odpowiada czasowi relaksacji termicznej melanocytu. Umożliwia subtelne podgrzanie skóry właściwej (40–42 °C), obkurczenie mikronaczyń zasilających ognisko i poprawę jakości macierzy bez bielenia czy złuszczania naskórka.",
        ],
        bullets: [
          "Tryb submilisekundowy Nd:YAG 1064 nm (0,1 ms) — redukcja tła naczyniowego i stymulacja odnowy błony podstawnej.",
          "Ostrożne łączenie z 755 nm wyłącznie w wybranych, płytkich ogniskach u niskich fototypów po wykluczeniu aktywnego stanu zapalnego.",
          "Seria 4–6 zabiegów co 3–4 tygodnie w połączeniu z leczeniem miejscowym i fotoprotekcją.",
        ],
      },
    ],
    table: {
      caption: "Porównanie strategii laserowych w melasmie",
      headers: ["Podejście", "Główny cel", "Ryzyko PIH / odbicia", "Miejsce w terapii"],
      rows: [
        ["Nd:YAG 1064 nm (0,1 ms)", "Mikronaczynia, skóra właściwa, błona podstawna", "Niskie przy konserwatywnej fluencji", "Podstawa wyciszania komponenty naczyniowej i nawrotów"],
        ["Aleksandryt 755 nm (płytko)", "Powierzchowne skupiska melaniny", "Umiarkowane–wysokie przy aktywnej melasmie", "Wyłącznie wybrane dyschromie / fototypy I–III"],
        ["Terapia skojarzona (laser + dermokosmetyki)", "Hamowanie tyrozynazy + naczynia + bariera", "Najniższe", "Standard długoterminowej kontroli melasmy"],
      ],
    },
  },
  {
    id: "przygotowanie-i-fotoprotekcja",
    title: "Przygotowanie skóry i pielęgnacja pozabiegowa",
    paragraphs: [
      "Bez rygorystycznej ochrony przeciwsłonecznej (SPF 50+ z ochroną przed UVA i światłem widzialnym, reaplikacja co 2–3 godziny) każdy protokół laserowy w melasmie będzie narażony na szybki nawrót.",
      "Przed zabiegiem należy odstawić preparaty drażniące (silne retinoidy, kwasy) na 5–7 dni i wykluczyć świeżą opaleniznę. Po zabiegu stosuje się łagodne preparaty barierowe oraz inhibitory melanogenezy zalecone przez lekarza.",
    ],
    callout: {
      title: "Zasada bezpieczeństwa",
      text: "W aktywnej melasmie celem nie jest natychmiastowe zbielenie ani strup. Prawidłowy punkt końcowy dla Nd:YAG 0,1 ms to delikatne, jednolite ocieplenie i łagodny rumień bez obrzęku naskórka.",
    },
  },
];

const FAQ: readonly HubFaqItem[] = [
  {
    question: "Czy laser Nd:YAG 1064 nm może pogorszyć melasmę?",
    answer:
      "Może, jeśli zostanie użyty ze zbyt wysoką energią, bez chłodzenia lub bez fotoprotekcji po zabiegu. Przy protokole submilisekundowym 0,1 ms o niskiej–średniej fluencji ryzyko podrażnienia naskórka i efektu odbicia jest znacznie niższe niż w agresywnych zabiegach ablacyjnych.",
  },
  {
    question: "Ile zabiegów Nd:YAG potrzeba przy melasmie?",
    answer:
      "Zazwyczaj planuje się serię 4–6 zabiegów w odstępach 3–4 tygodni, a następnie zabiegi podtrzymujące zgodnie z porą roku i reakcją skóry.",
  },
  {
    question: "Czy melasmę leczy się samym laserem?",
    answer:
      "Najlepsze i najtrwalsze efekty daje terapia skojarzona: delikatna laseroterapia Nd:YAG 1064 nm, miejscowe inhibitory tyrozynazy (np. kwas azelainowy, traneksamowy, niacynamid) oraz codzienna fotoprotekcja SPF 50+.",
  },
  {
    question: "Czy zabieg na melasmę można wykonywać latem?",
    answer:
      "W okresie silnego nasłonecznienia zawsze ocenia się ekspozycję pacjenta na UV. Choć 1064 nm ma niski profil ryzyka dla naskórka, świeża opalenizna stanowi przeciwwskazanie (wymagany odstęp 1–4 tygodnie).",
  },
];

function NdYagMelasmaPage() {
  return (
    <NdYagHubLayout
      currentPath={PATH}
      eyebrow="Nd:YAG 1064 nm · Melasma"
      title="Laser Nd:YAG 1064 nm w terapii melasmy i przebarwień"
      lead="Dlaczego kontrola melasmy wymaga wyciszenia komponenty naczyniowej i zapalnej, jak działa submilisekundowy protokół Dual Toning 0,1 ms w CL300 oraz jak minimalizować ryzyko nawrotów i PIH."
      sections={SECTIONS}
      faq={FAQ}
    />
  );
}