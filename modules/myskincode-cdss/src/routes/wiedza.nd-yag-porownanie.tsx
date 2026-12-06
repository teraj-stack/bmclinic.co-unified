import { createFileRoute } from "@tanstack/react-router";
import {
  buildNdYagHubHead,
  NdYagHubLayout,
  type HubFaqItem,
  type HubSection,
} from "@/components/NdYagHubLayout";

const PATH = "/wiedza/nd-yag-porownanie" as const;
const TITLE = "Laser Nd:YAG 1064 nm (CL300) — porównanie z konkurencją i technologiami | Wiedza";
const DESC =
  "Porównanie Nd:YAG 1064 nm CL300 (5000 W, 0,1 ms, plamka 24 mm) z klasycznymi laserami długoimpulsowymi, aleksandrytem 755 nm, IPL oraz KTP 532 / PDL 595 nm.";

export const Route = createFileRoute("/wiedza/nd-yag-porownanie")({
  head: () =>
    buildNdYagHubHead({
      path: PATH,
      title: TITLE,
      description: DESC,
      breadcrumbName: "Nd:YAG — porównanie",
    }),
  component: NdYagPorownaniePage,
});

const SECTIONS: readonly HubSection[] = [
  {
    id: "cl300-vs-klasyczne-ndyag",
    title: "CL300 (0,1 ms, 5000 W, 24 mm) vs klasyczne lasery Nd:YAG",
    intro:
      "Różnice między platformami Nd:YAG 1064 nm nie wynikają z samej długości fali, lecz ze stabilności impulsu, minimalnego czasu trwania i mocy szczytowej przy dużej plamce.",
    subsections: [
      {
        title: "Dlaczego minimalny impuls 0,1 ms zmienia zakres zabiegów",
        paragraphs: [
          "Wiele starszych systemów długoimpulsowych zaczyna regulację od 5–10 ms lub 20 ms. Taki zakres wystarcza do epilacji i grubszych żył kończyn, ale nie pozwala na precyzyjne trafienie w TRT melanocytu (0,1 ms) ani bezpurpurowe zamykanie mikronaczyń twarzy (1–3 ms).",
          "CL300 łączy impuls od 0,1 ms z bankiem kondensatorów 88 000 µF i mocą szczytową 5000 W, utrzymując płaski profil energetyczny nawet przy plamce 24 mm i skracając sesje na dużych partiach o 40–50% względem mniejszych plamek.",
        ],
      },
    ],
    table: {
      caption: "Porównanie techniczne CL300 Nd:YAG z typowymi platformami starszej generacji",
      headers: ["Cecha", "CL300 (755 + 1064 nm)", "Starsze systemy Nd:YAG / laser diodowy"],
      rows: [
        ["Minimalny czas impulsu", "0,1 ms (submilisekundowy)", "Zwykle 3–10 ms lub więcej"],
        ["Maksymalna plamka", "24 mm (pełny zakres 3–24 mm)", "Często 12–18 mm"],
        ["Moc szczytowa", "5000 W, prostokątny profil (IGBT)", "Niższa moc → spadek fluencji przy dużej plamce"],
        ["Zakres fototypów", "I–VI (synergia 755 nm + 1064 nm)", "Często ograniczony w jednej fali"],
        ["Mikronaczynia twarzy", "1–3 ms bez purpury", "Ryzyko dyfuzji ciepła przy długich impulsach"],
      ],
    },
  },
  {
    id: "ndyag-vs-inne-technologie",
    title: "Nd:YAG 1064 nm vs Aleksandryt 755 nm, IPL i KTP/PDL",
    intro:
      "Żadna pojedyncza technologia nie zastąpi wszystkich pozostałych — kluczowy jest dobór długości fali do głębokości zmiany i fototypu skóry.",
    table: {
      caption: "Porównanie kliniczne technologii laserowych i świetlnych",
      headers: ["Technologia", "Głębokość i główny cel", "Fototypy", "Najlepsze zastosowanie"],
      rows: [
        ["Nd:YAG 1064 nm", "Do 4 mm: głębokie naczynia, kolagen, mieszek", "I–VI", "Naczynia twarzy i nóg, melasma (0,1 ms), epilacja IV–VI, fotoodmładzanie"],
        ["Aleksandryt 755 nm", "Płytsza: wysoka absorpcja w melaninie", "I–III (nieopalone)", "Epilacja jasnych fototypów, powierzchowne dyschromie"],
        ["KTP 532 nm / PDL 595 nm", "Powierzchowne naczynia i rumień", "I–III", "Bardzo płytkie, czerwone kapilary; wyższe ryzyko purpury (PDL)"],
        ["IPL (światło szerokopasmowe)", "Powierzchowne, niespójne spektrum", "I–III", "Łagodny fotoodmładzający rumień i płytkie przebarwienia; słabsza penetracja w żyłach"],
      ],
    },
    subsections: [
      {
        title: "Kiedy przewaga leży po stronie platformy dwufalowej (755 + 1064 nm)",
        paragraphs: [
          "Posiadanie obu fal w jednej platformie (jak CL300) eliminuje kompromisy: fototypy I–III w epilacji otrzymują maksymalną absorpcję 755 nm, a pacjenci z fototypem IV–VI, naczyniami, melasmą lub potrzebą przebudowy zero-downtime korzystają z 1064 nm.",
        ],
      },
    ],
  },
  {
    id: "kryteria-wyboru-klinika",
    title: "Na co zwrócić uwagę przy wyborze platformy Nd:YAG do kliniki",
    paragraphs: [
      "Przy porównywaniu ofert producentów warto weryfikować nie tylko deklarowaną długość fali 1064 nm, ale trzy parametry realnie decydujące o pracy gabinetu: stabilność fluencji przy maksymalnej plamce, minimalny czas impulsu (czy schodzi poniżej 1 ms) oraz wydajność chłodzenia przy częstotliwości 5–10 Hz.",
    ],
    callout: {
      title: "Podsumowanie porównawcze",
      text: "Nd:YAG 1064 nm w konfiguracji 5000 W / 0,1–300 ms / 3–24 mm zastępuje w codziennej praktyce kilka węższych urządzeń — pokrywając naczynia, epilację całoroczną, melasmę i neokolagenezę bez rekonwalescencji.",
    },
  },
];

const FAQ: readonly HubFaqItem[] = [
  {
    question: "Czy Nd:YAG 1064 nm jest lepszy od IPL na naczynka?",
    answer:
      "Dla wyraźnych teleangiektazji, głębszych naczyń skrzydełek nosa i żył kończyn dolnych laser Nd:YAG 1064 nm jest znacznie bardziej precyzyjny i penetruje głębiej niż IPL. IPL sprawdza się głównie przy bardzo płytkim, rozlanym rumieniu na jasnych fototypach.",
  },
  {
    question: "Czym różni się Nd:YAG długoimpulsowy od lasera pikosekundowego (np. EL950)?",
    answer:
      "Laser pikosekundowy działa głównie fotomechanicznie (fala akustyczna krusząca pigment tatuażu i przebarwień w pikosekundach). Nd:YAG 0,1–300 ms działa fototermicznie — zamyka naczynia, usuwa owłosienie i przebudowuje kolagen kontrolowanym ciepłem.",
  },
  {
    question: "Czy do epilacji lepiej wybrać aleksandryt 755 nm czy Nd:YAG 1064 nm?",
    answer:
      "Dla jasnej, nieopalonej skóry (fototypy I–III) wyższą skuteczność w melaninie zapewnia 755 nm. Dla fototypów IV–VI oraz skóry z wyższym ryzykiem PIH bezpieczniejszym wyborem jest 1064 nm. Platforma dwufalowa CL300 daje dostęp do obu.",
  },
  {
    question: "Dlaczego prostokątny kształt impulsu ma znaczenie w porównaniu urządzeń?",
    answer:
      "Prostokątny profil oznacza równą gęstość mocy od początku do końca strzału, bez niebezpiecznych pików na starcie i bez „ogona” energetycznego podgrzewającego naskórek bez efektu klinicznego.",
  },
];

function NdYagPorownaniePage() {
  return (
    <NdYagHubLayout
      currentPath={PATH}
      eyebrow="Nd:YAG 1064 nm · Porównanie"
      title="Laser Nd:YAG 1064 nm (CL300) — porównanie z konkurencją i innymi technologiami"
      lead="Rzeczowe zestawienie platformy CL300 Nd:YAG (5000 W, impuls 0,1–300 ms, plamka do 24 mm) ze starszymi systemami długoimpulsowymi, aleksandrytem 755 nm, IPL oraz laserami KTP/PDL."
      sections={SECTIONS}
      faq={FAQ}
    />
  );
}