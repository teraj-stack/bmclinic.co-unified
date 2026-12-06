import { createFileRoute } from "@tanstack/react-router";
import {
  buildNdYagHubHead,
  NdYagHubLayout,
  type HubFaqItem,
  type HubSection,
} from "@/components/NdYagHubLayout";

const PATH = "/wiedza/nd-yag-parametry" as const;
const TITLE = "Parametry lasera Nd:YAG 1064 nm (CL300) — impuls, plamka, fluencja | Wiedza";
const DESC =
  "Przewodnik po parametrach Nd:YAG 1064 nm w CL300: zakres impulsu 0,1–300 ms, plamki 3–24 mm, fluencja 1–110 J/cm², dobór wg fototypu i wskazania oraz test plamki.";

export const Route = createFileRoute("/wiedza/nd-yag-parametry")({
  head: () =>
    buildNdYagHubHead({
      path: PATH,
      title: TITLE,
      description: DESC,
      breadcrumbName: "Nd:YAG — parametry",
    }),
  component: NdYagParametryPage,
});

const SECTIONS: readonly HubSection[] = [
  {
    id: "cztery-zmienne",
    title: "Cztery kluczowe zmienne zabiegowe Nd:YAG 1064 nm",
    intro:
      "Skuteczność i bezpieczeństwo zabiegu Nd:YAG wynikają z jednoczesnego zestrojenia czasu impulsu, rozmiaru plamki, fluencji oraz chłodzenia.",
    subsections: [
      {
        title: "Czas impulsu (0,1–300 ms) i zasada TRT",
        paragraphs: [
          "Czas impulsu musi być krótszy lub zbliżony do czasu relaksacji termicznej struktury docelowej, ale wystarczająco długi, by chronić naskórek przy wyższych fototypach.",
          "W CL300 regulacja obejmuje zakres od 0,1 ms (Laser Genesis, neokolageneza) przez 1–3 ms (mikronaczynia) aż po 10–60 ms (epilacja fototypów IV–VI, żyły kończyn, onychomikoza).",
        ],
      },
      {
        title: "Rozmiar plamki (3–24 mm) a głębokość penetracji",
        paragraphs: [
          "Większa plamka (12–24 mm) zmniejsza straty wynikające z rozpraszania bocznego fotonów, dzięki czemu energia dociera głębiej przy niższej fluencji powierzchniowej. Małe plamki (3–6 mm) stosuje się do punktowych naczyń, naczyniaków i płytek paznokciowych.",
        ],
      },
      {
        title: "Fluencja (1–110 J/cm²) i chłodzenie",
        paragraphs: [
          "Zawsze rozpoczyna się od dolnej granicy pasma referencyjnego i miareczkuje małymi krokami do uzyskania pożądanego punktu końcowego (np. okołomieszkowy rumień/obrzęk przy epilacji lub skurcz naczynia bez bielenia naskórka).",
          "Chłodzenie intensywne (kontaktowe / kriogeniczne) jest obowiązkowe przy epilacji i naczyniach, natomiast w fotoodmładzaniu 0,1 ms stosuje się chłodzenie łagodne, aby nie wygaszać kumulatywnego podgrzania skóry właściwej (40–42 °C).",
        ],
      },
    ],
  },
  {
    id: "tabela-referencyjna",
    title: "Tabela pasm referencyjnych CL300 (Nd:YAG 1064 nm)",
    intro:
      "Poniższe zakresy odpowiadają logice rekomendacji w kalkulatorze CL300 i służą wyłącznie jako punkt wyjścia dla wykwalifikowanego personelu.",
    table: {
      caption: "Pasma startowe Nd:YAG 1064 nm wg wskazania (wartości referencyjne CL300)",
      headers: ["Wskazanie", "Czas impulsu", "Plamka", "Częstotliwość / technika", "Chłodzenie"],
      rows: [
        ["Fotoodmładzanie (0,1 ms)", "0,1 ms", "10–18 mm (wg obszaru)", "5–10 Hz · 2–3 przejścia kumulatywne", "Łagodne"],
        ["Teleangiektazje twarzy", "1–3 ms", "3–6 mm", "1 przejście, overlap maks. 10–15%", "Silne"],
        ["Żyły kończyn 1–3 mm", "10–30 ms", "3–6 mm", "1 przejście, bez stackingu", "Silne"],
        ["Epilacja fototypy IV–VI", "10–60 ms (wg grubości włosa)", "10–18 mm", "0,5–1 Hz · overlap 10–15%", "Intensywne"],
        ["Onychomikoza", "20–40 ms", "3–6 mm", "1–2 wolne przejścia do ocieplenia płytki", "Skóra okołopaznokciowa"],
      ],
    },
    callout: {
      title: "Obowiązkowa próba plamki",
      text: "Przed właściwą procedurą wykonaj 2–3 plamki testowe i oceń reakcję tkankową. Nigdy nie nakładaj impulsów w tym samym punkcie (stacking) w zabiegach wysokoenergetycznych.",
    },
  },
  {
    id: "korekta-fototyp",
    title: "Korekta parametrów w zależności od fototypu Fitzpatricka",
    paragraphs: [
      "Wraz ze wzrostem zawartości melaniny w naskórku (fototypy IV, V, VI) obniża się fluencję startową (w epilacji orientacyjnie o 2–6 J/cm² w stosunku do fototypów I–III) oraz wydłuża czas impulsu, dając naskórkowi więcej czasu na odprowadzenie ciepła.",
      "Dla fototypów I–III bez opalenizny w epilacji i powierzchownych zmianach barwnikowych preferuje się zwykle krótszą falę 755 nm (aleksandryt), natomiast Nd:YAG 1064 nm jest wyborem pierwszego rzutu dla fototypów IV–VI oraz wszystkich wskazań naczyniowych i submilisekundowej neokolagenezy.",
    ],
  },
];

const FAQ: readonly HubFaqItem[] = [
  {
    question: "Czy tabele parametrów Nd:YAG można stosować bez próby plamki?",
    answer:
      "Nie. Wartości z tabel są wyłącznie pasmami startowymi. Każdy pacjent ma inną reaktywność naskórka, gęstość naczyń i grubość skóry, dlatego zawsze wykonuje się 2–3 plamki testowe i miareczkuje energię od dolnej granicy.",
  },
  {
    question: "Dlaczego przy grubszym włosie wydłuża się czas impulsu?",
    answer:
      "Grubszy mieszek włosowy ma większą objętość i dłuższy czas relaksacji termicznej (30–60 ms w Nd:YAG). Wydłużenie impulsu pozwala równomiernie podgrzać cały mieszek przy jednoczesnej ochronie naskórka.",
  },
  {
    question: "Kiedy wybrać plamkę 24 mm, a kiedy 3–6 mm?",
    answer:
      "Duże plamki (16–24 mm) stosuje się na rozległych obszarach ciała (plecy, nogi, ramiona) oraz przy głębokiej penetracji w epilacji i fotoodmładzaniu. Małe plamki (3–6 mm) zapewniają precyzję w punktowych zmianach naczyniowych, naczyniakach i na płytce paznokciowej.",
  },
  {
    question: "Gdzie mogę szybko dobrać orientacyjne pasmo startowe dla CL300?",
    answer:
      "W aplikacji dostępny jest interaktywny kalkulator parametrów na stronie /cl300, który uwzględnia fototyp Fitzpatricka, obszar ciała i rodzaj zabiegu.",
  },
];

function NdYagParametryPage() {
  return (
    <NdYagHubLayout
      currentPath={PATH}
      eyebrow="Nd:YAG 1064 nm · Parametry"
      title="Parametry lasera Nd:YAG 1064 nm (CL300) — impuls, plamka i fluencja"
      lead="Jak dobierać czas impulsu (0,1–300 ms), rozmiar plamki (3–24 mm), fluencję (1–110 J/cm²) i chłodzenie w zależności od fototypu oraz wskazania klinicznego."
      sections={SECTIONS}
      faq={FAQ}
    />
  );
}