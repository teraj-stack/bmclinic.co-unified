import { createFileRoute } from "@tanstack/react-router";
import {
  buildNdYagHubHead,
  LASERY_CLUSTERS,
  NdYagHubLayout,
  type HubSection,
} from "@/components/NdYagHubLayout";
import { LASER_TULOWY_VS_CO2_FAQ } from "@/lib/hub-faq-lasery";

const PATH = "/wiedza/laser-tulowy-1927-vs-co2" as const;
const TITLE = "Laser tulowy 1927 nm (i 1550 nm) vs laser frakcyjny CO₂ — efekty i gojenie | Wiedza";
const DESC =
  "Laser tulowy 1927 nm i Er:YAG-glass 1550 nm (LavClear) vs ablacyjny laser CO₂ 10 600 nm: porównanie głębokości, rekonwalescencji 2–4 dni, przebarwień, melasmy, blizn i LADD.";

export const Route = createFileRoute("/wiedza/laser-tulowy-1927-vs-co2")({
  head: () =>
    buildNdYagHubHead({
      path: PATH,
      title: TITLE,
      description: DESC,
      breadcrumbName: "Laser tulowy 1927 nm vs CO₂",
    }),
  component: LaserTulowy1927VsCo2Page,
});

const SECTIONS: readonly HubSection[] = [
  {
    id: "mechanizm-tulowy-vs-co2",
    title: "Laser tulowy 1927 nm, Er:YAG-glass 1550 nm i CO₂ 10 600 nm — jak działają?",
    intro:
      "Wszystkie trzy długości fal celują w wodę wewnątrz tkanek, ale różnią się współczynnikiem absorpcji — a co za tym idzie głębokością penetracji, zakresem ablacji naskórka i czasem gojenia.",
    subsections: [
      {
        title: "Laser tulowy 1927 nm — płytka, kontrolowana koagulacja naskórka i LADD",
        paragraphs: [
          "Fala 1927 nm ma wysokie powinowactwo do wody i zatrzymuje się w naskórku oraz na granicy skórno-naskórkowej (ok. 100–300 µm). Działa nieablacyjnie lub subablacyjnie, tworząc mikrostrefy koagulacji bez głębokich ran otwartych.",
          "Dzięki temu laser tulowy świetnie wyrównuje koloryt, redukuje plamy posłoneczne, melasmę i poszerzone pory, a także otwiera mikrokanaliki pod terapię LADD (Laser-Assisted Drug Delivery, np. z PRP lub kwasem traneksamowym) przy 2–4 dniach delikatnego złuszczania.",
        ],
      },
      {
        title: "Er:YAG-glass 1550 nm — głęboka przebudowa nieablacyjna bez długiego gojenia",
        paragraphs: [
          "W dwufalowym systemie LavClear (1927 / 1550 nm) wiązka 1550 nm penetruje znacznie głębiej w skórę właściwą (do ok. 1–1,5 mm), oszczędzając warstwę rogową. Stymuluje neokolagenezę w bliznach potrądzikowych, rozstępach i wiotkości skóry bez konieczności wyłączenia z aktywności na ponad tydzień.",
        ],
      },
      {
        title: "Laser frakcyjny CO₂ 10 600 nm — silna ablacja w głębokich bliznach",
        paragraphs: [
          "Laser CO₂ odparowuje (abluje) kolumny naskórka i skóry właściwej. Daje bardzo silną przebudowę w głębokich bliznach potrądzikowych i utrwalonych zmarszczkach, ale wymaga 7–14 dni gojenia, niesie wyższe ryzyko przedłużonego rumienia i przebarwień pozapalnych (PIH) oraz nie jest pierwszym wyborem w melasmie.",
        ],
      },
    ],
  },
  {
    id: "tabela-porownawcza-frakcyjne",
    title: "Porównanie: laser tulowy 1927 nm vs 1550 nm vs ablacyjny CO₂",
    table: {
      caption: "Różnice kliniczne między laserem tulowym 1927 nm, erbowo-szklanym 1550 nm a ablacyjnym CO₂",
      headers: ["Cecha", "Tulowy 1927 nm (LavClear)", "Er:YAG-glass 1550 nm (LavClear)", "Frakcyjny CO₂ 10 600 nm"],
      rows: [
        ["Tryb działania", "Nieablacyjny / subablacyjny", "Nieablacyjny głęboki", "Ablacyjny (odparowanie)"],
        ["Główna głębokość", "Naskórek i granica (~0,1–0,3 mm)", "Skóra właściwa (~0,5–1,5 mm)", "Naskórek + skóra właściwa"],
        ["Czas rekonwalescencji", "2–4 dni (rumień, szorstkość)", "2–3 dni (rumień, lekki obrzęk)", "7–14 dni (strupki, złuszczanie)"],
        ["Przebarwienia i melasma", "Pierwszy wybór (niskie energie)", "Wspierająco (kolagen)", "Wysokie ryzyko odbicia / PIH"],
        ["Głębokie blizny i zmarszczki", "Umiarkowana poprawa tekstury", "Dobra przebudowa bez ablacji", "Najsilniejszy efekt w serii"],
        ["Bezpieczeństwo fototypów III–V", "Wysokie przy kontroli parametrów", "Wysokie", "Ograniczone (ryzyko PIH)"],
      ],
    },
    callout: {
      title: "Kiedy wybrać protokół dwufalowy 1927 + 1550 nm",
      text: "Jeśli pacjent oczekuje jednocześnie rozjaśnienia przebarwień i poprawy gęstości skóry lub płytszych blizn, a nie może pozwolić sobie na 10-dniowe gojenie po CO₂, sekwencja 1927 nm + 1550 nm (często z LADD) łączy oba cele przy krótkiej rekonwalescencji.",
    },
  },
  {
    id: "wskazania-i-seria-tulowy",
    title: "Efekty lasera tulowego, liczba sesji i pielęgnacja pozabiegowa",
    subsections: [
      {
        title: "Planowanie serii zabiegów",
        paragraphs: [
          "W odświeżeniu kolorytu, redukcji porów i płytkich przebarwień posłonecznych wykonuje się zwykle 2–4 zabiegi w odstępach 4–6 tygodni. W terapii melasmy, blizn lub w trychologii (z LADD) plan obejmuje zazwyczaj 3–5 sesji dobranych do reakcji skóry.",
          "Przez pierwsze 48–72 godziny zaleca się łagodną pielęgnację barierową (bez retinoidów i kwasów) oraz bezwzględną fotoprotekcję SPF 50+ przez minimum 4 tygodnie.",
        ],
      },
    ],
  },
];

function LaserTulowy1927VsCo2Page() {
  return (
    <NdYagHubLayout
      currentPath={PATH}
      eyebrow="Technologie laserowe i IPL • Hub"
      title="Laser tulowy 1927 nm i 1550 nm vs laser frakcyjny CO₂"
      lead="Czym różni się nieablacyjny laser tulowy 1927 nm (LavClear 1927/1550 nm) od ablacyjnego CO₂? Porównanie głębokości działania, efektów na przebarwienia, melasmę i blizny oraz czasu rekonwalescencji."
      sections={SECTIONS}
      faq={LASER_TULOWY_VS_CO2_FAQ.faq}
      clusters={LASERY_CLUSTERS}
      clustersNavLabel="Klaster technologii laserowych i IPL"
      relatedTitle="Pozostałe huby technologii laserowych i IPL"
    />
  );
}