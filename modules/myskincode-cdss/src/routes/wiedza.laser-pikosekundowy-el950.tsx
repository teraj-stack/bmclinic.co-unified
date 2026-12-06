import { createFileRoute } from "@tanstack/react-router";
import {
  buildNdYagHubHead,
  LASERY_CLUSTERS,
  NdYagHubLayout,
  type HubSection,
} from "@/components/NdYagHubLayout";
import { LASER_PIKOSEKUNDOWY_FAQ } from "@/lib/hub-faq-lasery";

const PATH = "/wiedza/laser-pikosekundowy-el950" as const;
const TITLE = "Laser pikosekundowy EL950 (pico) — efekty, usuwanie tatuażu i przebarwień | Wiedza";
const DESC =
  "Laser pikosekundowy EL950 (532/755/1064 nm): efekty, laser do usuwania tatuażu i makijażu permanentnego, przebarwienia, blizny, porównanie z Q-Switched oraz przeciwwskazania.";

export const Route = createFileRoute("/wiedza/laser-pikosekundowy-el950")({
  head: () =>
    buildNdYagHubHead({
      path: PATH,
      title: TITLE,
      description: DESC,
      breadcrumbName: "Laser pikosekundowy EL950",
    }),
  component: LaserPikosekundowyEl950Page,
});

const SECTIONS: readonly HubSection[] = [
  {
    id: "efekt-fotomechaniczny",
    title: "Efekt fotomechaniczny (fotoakustyczny) — dlaczego pikosekunda zmienia zasady?",
    intro:
      "Laser pikosekundowy dostarcza energię w impulsach trwających ułamki miliardowej części sekundy. Zamiast polegać głównie na nagrzewaniu tkanki, generuje falę akustyczną rozbijającą cząsteczki pigmentu na mikroskopijny pył.",
    subsections: [
      {
        title: "Laser pikosekundowy (laser pico) vs nanosekundowy Q-Switch (Q-Switched)",
        paragraphs: [
          "W starszych laserach Q-Switch (Q-Switched) dłuższy impuls nanosekundowy generuje większą dyfuzję ciepła do otaczającej skóry, co zwiększa ryzyko obrzęku, blizn i przebarwień pozapalnych (PIH). Impuls pikosekundowy (laser pico) ogranicza strefę uszkodzenia termicznego, ułatwiając makrofagom szybsze usunięcie rozdrobnionego barwnika.",
          "W platformie Winkonlaser EL950 dostępne są cztery tryby pracy (Standard, Dual Pulse, Multipulse, Long Pulse) oraz trzy długości fal (1064 nm, 755 nm i 532 nm), pozwalające dostosować zabieg do głębokości pigmentu, koloru tatuażu i fototypu skóry.",
        ],
      },
      {
        title: "Zjawisko LIOB w sondach frakcyjnych (Honeycomb, Red, Golden)",
        paragraphs: [
          "Soczewki frakcyjne skupiają wiązkę pikosekundową w mikropunktach wywołujących zjawisko LIOB (Laser-Induced Optical Breakdown) — mikroskopijne kawitacje wewnątrz skóry przy zachowaniu ciągłości naskórka. Uruchamia to przebudowę kolagenu i elastyny w bliznach potrądzikowych i fotostarzeniu przy 12–48 godzinach lekkiego rumienia.",
        ],
      },
    ],
  },
  {
    id: "dlugosci-fal-i-sondy-el950",
    title: "Długości fal i sondy lasera pikosekundowego EL950",
    table: {
      caption: "Dobór długości fali i głowicy w laserze pikosekundowym EL950 (parametry startowe zależą od fototypu)",
      headers: ["Długość fali / Sonda", "Mechanizm i głębokość", "Główne wskazania", "Rekonwalescencja"],
      rows: [
        ["1064 nm (standard)", "Głęboki pigment, niskie ryzyko dla naskórka", "Ciemne tatuaże (czarny, granat), głębokie dyschromie, fototypy III–VI", "Rumień 1–2 dni (tatuaż: strupki 7–14 dni)"],
        ["532 nm (standard)", "Płytki pigment, wysoka absorpcja w melaninie", "Ciepłe kolory tatuażu (czerwień, pomarańcz), płytkie plamy soczewicowate (I–II)", "Ściemnienie plam i delikatne złuszczanie 5–10 dni"],
        ["Honeycomb 755 nm (frakcyjna)", "Heksagonalna siatka mikrowiązek (LIOB)", "Melasma, fotoodmładzanie pigmentacyjne, wyrównanie kolorytu", "Łagodny rumień 12–48 h"],
        ["Red 1064 / 532 nm (frakcyjna okrągła)", "Frakcyjne mikrowiązki", "Odmładzanie, lekkie przebarwienia, poprawa tekstury i porów", "Rumień 12–24 h"],
        ["Golden 1064 nm (frakcyjna kwadratowa)", "Głębsza siatka frakcyjna (LIOB)", "Głęboka pigmentacja, melasma oporna, blizny potrądzikowe i pozapalne", "Rumień 24–48 h"],
      ],
    },
    callout: {
      title: "Kiedy pikosekunda, a kiedy tulowy 1927 nm lub Nd:YAG 1064 nm",
      text: "Laser pikosekundowy jest pierwszym wyborem w usuwaniu tatuaży, makijażu permanentnego i punktowych przebarwień oraz w nieablacyjnej przebudowie blizn. Gdy głównym problemem jest komponenta naczyniowa melasmy lub rumień, łączy się go z submilisekundowym Nd:YAG 1064 nm (CL300), a w powierzchownym odświeżeniu z LADD — z laserem tulowym 1927 nm.",
    },
  },
  {
    id: "bezpieczenstwo-i-seria-pico",
    title: "Laser pikosekundowy — efekty, usuwanie tatuażu i makijażu permanentnego oraz przeciwwskazania",
    subsections: [
      {
        title: "Laser do usuwania tatuażu i makijażu permanentnego — dobór fali",
        paragraphs: [
          "W usuwaniu tatuażu laserem pikosekundowym długość fali dobiera się do koloru barwnika: 1064 nm celuje w czerń i ciemny granat (bezpieczna także dla wyższych fototypów), 532 nm rozbija odcienie czerwone, pomarańczowe i brązowe, a 755 nm wspiera redukcję zieleni i błękitów.",
          "Jako laser do usuwania makijażu permanentnego (brwi, kontur ust) EL950 wymaga zawsze próby plamki na małym fragmencie pigmentu — barwniki z domieszką tlenków żelaza lub dwutlenku tytanu mogą przejściowo zmienić odcień (tzw. paradoksalne ściemnienie lub ocieplenie koloru), co planuje się w kolejnych sesjach.",
        ],
      },
      {
        title: "Efekty lasera pikosekundowego, liczba sesji i odstępy",
        paragraphs: [
          "W zabiegach laserem pikosekundowym na przebarwienia i poprawę tekstury pierwsze efekty rozjaśnienia widać zwykle po 2–3 tygodniach (seria 2–4 sesji co 3–4 tygodnie). Przebudowa blizn potrądzikowych wymaga 3–5 zabiegów co 4–6 tygodni, a usunięcie tatuażu średnio 4–8 sesji co 6–8 tygodni, aby układ limfatyczny zdążył usunąć rozdrobniony tusz.",
          "Przez 4 tygodnie przed i po zabiegu obowiązuje ścisła ochrona SPF 50+ oraz unikanie opalania i preparatów drażniących (retinoidy, kwasy).",
        ],
      },
      {
        title: "Przeciwwskazania do zabiegu laserem pikosekundowym",
        paragraphs: [
          "Kwalifikacja do zabiegu laserem pikosekundowym obejmuje ocenę fototypu skóry, głębokości zmiany oraz wykluczenie stanów zwiększających ryzyko przebarwień pozapalnych lub opóźnionego gojenia.",
        ],
        bullets: [
          "Świeża opalenizna (słońce, solarium, samoopalacz w ostatnich 4 tygodniach).",
          "Ciąża i okres karmienia piersią.",
          "Aktywne infekcje bakteryjne, wirusowe (opryszczka) lub stany zapalne w polu zabiegowym.",
          "Leki i zioła fotouczulające oraz doustna terapia izotretynoiną.",
          "Choroby nowotworowe skóry, podejrzane znamiona barwnikowe i skłonność do bliznowców.",
        ],
      },
    ],
  },
];

function LaserPikosekundowyEl950Page() {
  return (
    <NdYagHubLayout
      currentPath={PATH}
      eyebrow="Technologie laserowe i IPL • Hub"
      title="Laser pikosekundowy EL950 (532 / 755 / 1064 nm) — efekty, przebarwienia, blizny i usuwanie tatuażu"
      lead="Jak laser pikosekundowy (laser pico) z efektem fotomechanicznym i zjawiskiem LIOB w sondach Honeycomb, Red i Golden usuwa tatuaże, makijaż permanentny i przebarwienia oraz przebudowuje blizny przy minimalnym obciążeniu cieplnym skóry."
      sections={SECTIONS}
      faq={LASER_PIKOSEKUNDOWY_FAQ.faq}
      clusters={LASERY_CLUSTERS}
      clustersNavLabel="Klaster technologii laserowych i IPL"
      relatedTitle="Pozostałe huby technologii laserowych i IPL"
    />
  );
}