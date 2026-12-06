import { createFileRoute } from "@tanstack/react-router";
import {
  buildNdYagHubHead,
  CL300_CLUSTERS,
  NdYagHubLayout,
  type HubFaqItem,
  type HubSection,
  type HubSource,
} from "@/components/NdYagHubLayout";

const PATH = "/wiedza/cl300-ustawienia-parametrow" as const;
const TITLE = "Ustawienia CL300: fluencja, impuls i plamka 755/1064 nm";
const DESC =
  "Jak dobrać ustawienia CL300: fala 755/1064 nm, fluencja, czas impulsu, plamka 3–24 mm, częstotliwość, próba plamki i punkty końcowe zabiegu.";

export const Route = createFileRoute("/wiedza/cl300-ustawienia-parametrow")({
  head: () =>
    buildNdYagHubHead({
      path: PATH,
      title: TITLE,
      description: DESC,
      breadcrumbName: "CL300 — ustawienia parametrów",
    }),
  component: Cl300UstawieniaParametrowPage,
});

const SECTIONS: readonly HubSection[] = [
  {
    id: "cztery-parametry",
    title: "Fluencja, impuls, plamka i częstotliwość — jak współpracują?",
    intro:
      "Wynik zabiegu nie zależy od jednej liczby. Fluencja określa energię na powierzchnię, czas impulsu tempo dostarczenia energii, plamka wpływa na geometrię wiązki i tempo pracy, a częstotliwość oraz chłodzenie zmieniają kumulację ciepła.",
    paragraphs: [
      "Przeglądy kliniczne konsekwentnie łączą skuteczność z doborem tych parametrów do chromoforu, fototypu i obszaru. Nie istnieje jedno uniwersalne ustawienie dla wszystkich pacjentów — dlatego przed właściwą sesją wykonuje się test próbny (próbę plamki), aby potwierdzić reakcję skóry bez ryzyka oparzenia lub zmian pigmentacyjnych.",
    ],
  },
  {
    id: "wybor-dlugosci-fali",
    title: "Wybór długości fali: 755 nm Aleksandryt czy 1064 nm Nd:YAG",
    subsections: [
      {
        title: "755 nm — jasna, nieopalona skóra i płytsze cele",
        paragraphs: [
          "Fala 755 nm ma wysokie powinowactwo do melaniny. Jest typowo wykorzystywana w epilacji nieopalonych fototypów I–III oraz w wybranych powierzchownych zmianach barwnikowych. Przy opaleniznie i ciemniejszych fototypach rośnie konkurencja melaniny naskórkowej o energię.",
        ],
      },
      {
        title: "1064 nm — głębsza penetracja i mniejsza absorpcja naskórkowa",
        paragraphs: [
          "Fala 1064 nm jest często preferowana w epilacji fototypów IV–VI oraz w protokołach naczyniowych. W CL300 obejmuje też inne tryby pracy, w tym submilisekundowy impuls 0,1 ms. Każde wskazanie wymaga osobnych ustawień — nie wolno przenosić parametrów epilacji na zabieg naczyniowy czy fotoodmładzanie.",
        ],
      },
    ],
  },
  {
    id: "impuls-i-fluencja",
    title: "Jak dobrać czas impulsu i fluencję?",
    subsections: [
      {
        title: "Czas relaksacji termicznej i grubość włosa",
        paragraphs: [
          "W epilacji impuls dobiera się w odniesieniu do czasu relaksacji termicznej celu i średnicy włosa, zachowując jednocześnie ochronę naskórka. Cieńsze struktury zwykle wymagają krótszego impulsu niż grube włosy, ale ostateczny wybór zależy od technologii i reakcji testowej.",
        ],
      },
      {
        title: "Dlaczego wyższa fluencja nie zawsze znaczy lepiej",
        paragraphs: [
          "Zbyt niska energia może dawać jedynie przejściowy efekt, natomiast zbyt wysoka zwiększa ryzyko bólu, oparzeń, pęcherzy i zmian barwnika. Właściwy punkt wyjścia ustala się na podstawie instrukcji, fototypu i testu prowadzącego do okołomieszkowego rumienia oraz delikatnego obrzęku, bez uszkodzenia naskórka.",
        ],
      },
    ],
  },
  {
    id: "plamka-i-matryca",
    title: "Rozmiar plamki, częstotliwość i orientacyjna matryca CL300",
    intro:
      "Większa plamka ogranicza boczne rozpraszanie i przyspiesza pracę na dużych partiach, ale zmiana plamki wymaga ponownej oceny energii. Częstotliwość nie może przewyższać tempa, przy którym operator kontroluje pokrycie i reakcję skóry.",
    table: {
      caption: "Orientacyjna matryca startowa CL300 — nie zastępuje instrukcji ani próby plamki",
      headers: ["Wskazanie", "Fala", "Czas impulsu", "Plamka", "Częstotliwość / chłodzenie"],
      rows: [
        ["Epilacja (fototypy I–III)", "755 nm Alex", "3–30 ms (wg włosa)", "10–24 mm (wg obszaru)", "0,5–1 Hz · chłodzenie standardowe"],
        ["Epilacja (fototypy IV–VI)", "1064 nm Nd:YAG", "10–60 ms (wg włosa)", "10–24 mm (wg obszaru)", "0,5–1 Hz · chłodzenie intensywne"],
        ["Fotoodmładzanie (Laser Genesis)", "1064 nm Nd:YAG", "0,1 ms", "10–18 mm", "5–10 Hz · 2–3 przejścia · łagodne"],
        ["Teleangiektazje twarzy", "1064 nm Nd:YAG", "1–3 ms (większe do 10 ms)", "3–6 mm", "1 przejście · silne chłodzenie"],
        ["Żyły kończyn 1–3 mm / naczyniaki", "1064 nm Nd:YAG", "10–30 ms", "3–6 mm", "1 przejście · silne chłodzenie"],
        ["Onychomikoza", "1064 nm Nd:YAG", "20–40 ms", "3–6 mm", "1–2 wolne przejścia · chłodzenie wału"],
      ],
    },
    subsections: [
      {
        title: "Dobór plamki do obszaru ciała",
        paragraphs: [
          "Górna warga: zwykle 10 mm; twarz: 10–12 mm; pachy i bikini: 12–16 mm; ramiona, nogi, tułów i plecy: 16–18 mm lub 24 mm przy dużych partiach. Po zmianie średnicy plamki nie przepisuje się automatycznie poprzedniej fluencji bez ponownego testu.",
        ],
      },
    ],
  },
  {
    id: "proba-i-punkty-koncowe",
    title: "Próba plamki i kliniczne punkty końcowe",
    paragraphs: [
      "Zabieg rozpoczyna się od 2–3 plamek testowych w dolnym zakresie przewidzianej fluencji. Energię zwiększa się małymi krokami dopiero po ocenie reakcji skóry, również po odczekaniu, jeśli protokół tego wymaga.",
      "W epilacji celem jest okołomieszkowy rumień i delikatny obrzęk; w zabiegach naczyniowych skurcz lub ściemnienie naczynia bez bielenia naskórka; w fotoodmładzaniu 0,1 ms kontrolowane, jednolite ocieplenie. Brak reakcji nie jest sam w sobie wskazaniem do gwałtownej eskalacji.",
    ],
    callout: {
      title: "Interaktywny dobór w aplikacji",
      text: "W zakładce /cl300 możesz wybrać fototyp, obszar ciała i typ zabiegu, aby otrzymać pasmo startowe. Wynik nadal wymaga weryfikacji z instrukcją urządzenia, kalibracją i próbą plamki.",
    },
  },
];

const FAQ: readonly HubFaqItem[] = [
  {
    question: "Czym jest fluencja w ustawieniach lasera CL300?",
    answer:
      "Fluencja to energia impulsu przypadająca na jednostkę powierzchni, wyrażana w J/cm². Jej dobór zależy od fali, fototypu, wskazania, plamki i reakcji testowej. Większa wartość nie jest automatycznie lepsza, ponieważ wraz ze skutecznością może rosnąć ból i ryzyko uszkodzenia naskórka.",
  },
  {
    question: "Jak dobrać czas impulsu do grubości włosa?",
    answer:
      "Czas impulsu odnosi się do tempa nagrzewania i czasu relaksacji termicznej celu. W epilacji cieńsze włosy zwykle wymagają krótszego impulsu niż grube, lecz naskórek również musi zdążyć oddać ciepło. Ostateczny zakres ustala się według instrukcji CL300 i reakcji na plamki testowe.",
  },
  {
    question: "Czy większa plamka wymaga zwiększenia fluencji?",
    answer:
      "Nie należy automatycznie zwiększać fluencji po zmianie na większą plamkę. Większa średnica ogranicza boczne rozpraszanie i zmienia rozkład energii w głębi, dlatego poprzednie ustawienie może już nie być równoważne. Po zmianie plamki wraca się do bezpiecznego zakresu i wykonuje ponowny test.",
  },
  {
    question: "Czy parametry CL300 są takie same dla każdego pacjenta?",
    answer:
      "Nie. Parametry zależą od wskazania, fototypu, opalenizny, obszaru, grubości i gęstości włosa, chorób, leków oraz reakcji skóry. Tabela jest wyłącznie punktem startowym. Uniwersalne przepisywanie jednego zestawu wszystkim pacjentom zwiększa ryzyko słabego wyniku albo działań niepożądanych.",
  },
  {
    question: "Jaki punkt końcowy jest oczekiwany w depilacji laserowej?",
    answer:
      "Typowym punktem końcowym jest okołomieszkowy rumień z delikatnym obrzękiem, przy zachowanym naskórku. Bielenie, szarzenie, pęcherze lub narastający ból nie są pożądanym efektem i wymagają przerwania eskalacji oraz oceny. Reakcję ocenia się także po odczekaniu, nie tylko natychmiast.",
  },
  {
    question: "Do czego służy impuls 0,1 ms w platformie CL300?",
    answer:
      "Impuls 0,1 ms jest osobnym trybem submilisekundowym, wykorzystywanym w wybranych protokołach nieablacyjnych, a nie standardowym ustawieniem epilacji. Wymaga właściwej częstotliwości, techniki przejść i kontroli ocieplenia. Nie wolno przenosić na niego parametrów zabiegów naczyniowych ani depilacji.",
  },
];

const SOURCES: readonly HubSource[] = [
  {
    title: "Dermatology Practical & Conceptual — Laser Treatment in Hirsutism: An Update",
    url: "https://dpcj.org/index.php/dpc/article/view/dermatol-pract-concept-articleid-dp1002a48/970",
    note: "Przegląd roli fluencji, czasu impulsu, plamki, czasu relaksacji termicznej i testu prowadzącego do okołomieszkowego rumienia oraz obrzęku.",
  },
  {
    title: "PMC — Low-fluence vs. standard fluence hair removal",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3296520/",
    note: "Badanie podkreśla kompromis między redukcją włosów, tolerancją i ryzykiem działań niepożądanych; dotyczy innej technologii niż CL300.",
  },
  {
    title: "PubMed — Nd:YAG 1064 nm w fototypach IV–VI (2025)",
    url: "https://pubmed.ncbi.nlm.nih.gov/40892306/",
    note: "Przykład indywidualizacji fluencji, impulsu i plamki; wartości z publikacji nie są zaleceniami dla CL300.",
  },
];

function Cl300UstawieniaParametrowPage() {
  return (
    <NdYagHubLayout
      currentPath={PATH}
      eyebrow="CL300 · Ustawienia parametrów"
      title="Ustawienia parametrów CL300: fluencja, impuls i plamka 755/1064 nm"
      lead="Praktyczna matryca konfiguracji: zależność fluencji od impulsu i plamki, wybór fali, częstotliwość, chłodzenie oraz próba plamki i kliniczne punkty końcowe."
      sections={SECTIONS}
      faq={FAQ}
      sources={SOURCES}
      clusters={CL300_CLUSTERS}
      clustersNavLabel="Klastry CL300"
      relatedTitle="Pozostałe huby klastra CL300"
    />
  );
}
