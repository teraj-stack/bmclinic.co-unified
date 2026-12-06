import { createFileRoute } from "@tanstack/react-router";
import {
  buildNdYagHubHead,
  CL300_CLUSTERS,
  NdYagHubLayout,
  type HubFaqItem,
  type HubSection,
  type HubSource,
} from "@/components/NdYagHubLayout";

const PATH = "/wiedza/cl300-vs-gentlemax-pro" as const;
const TITLE = "CL300 vs GentleMax Pro — porównanie 755/1064 nm";
const DESC =
  "CL300 i Candela GentleMax Pro: porównanie fal 755/1064 nm, impulsu, plamek i chłodzenia DCD oraz różnice między GentleMax Pro a Pro Plus.";

export const Route = createFileRoute("/wiedza/cl300-vs-gentlemax-pro")({
  head: () =>
    buildNdYagHubHead({
      path: PATH,
      title: TITLE,
      description: DESC,
      breadcrumbName: "CL300 vs GentleMax Pro",
    }),
  component: Cl300VsGentleMaxProPage,
});

const SECTIONS: readonly HubSection[] = [
  {
    id: "wspolny-fundament",
    title: "CL300 i GentleMax Pro: wspólna klasa 755/1064 nm",
    intro:
      "Obie platformy łączą laser aleksandrytowy 755 nm i Nd:YAG 1064 nm. Ta sama para długości fal nie oznacza jednak identycznego zakresu impulsów, energii dostępnej przy konkretnej plamce, chłodzenia ani kosztu eksploatacji.",
    paragraphs: [
      "Fala 755 nm jest typowo wykorzystywana przy jasnej, nieopalonej skórze i płytszych celach barwnikowych, a 1064 nm przy ciemniejszych fototypach oraz głębszych strukturach. Zakres rzeczywistych wskazań zależy od certyfikacji, instrukcji i konfiguracji konkretnego urządzenia.",
    ],
  },
  {
    id: "zestawienie-techniczne",
    title: "Porównanie techniczne CL300 i Candela GentleMax Pro",
    table: {
      caption: "Zestawienie CL300 z GentleMax Pro — nie z GentleMax Pro Plus; konfiguracje mogą się różnić",
      headers: ["Parametr / obszar", "CL300", "Candela GentleMax Pro"],
      rows: [
        ["Długości fali", "755 nm Aleksandryt + 1064 nm Nd:YAG", "755 nm Aleksandryt + 1064 nm Nd:YAG"],
        ["Zakres czasu impulsu", "0,1–300 ms (deklarowany krok 0,1 ms)", "0,25–100 ms"],
        ["Rozmiary plamek", "3, 6, 10, 12, 16, 18 i 24 mm", "Standard 1,5–18 mm; opcje 20, 22 i 24 mm zależnie od konfiguracji"],
        ["Profil i moc impulsu", "5000 W szczytu, bank 88 000 µF, IGBT — dane platformy CL300", "Energia zależna od fali i plamki; sprawdzić tabelę producenta"],
        ["Chłodzenie", "Konfiguracja kriogeniczna / kontaktowa według protokołu", "DCD™ z kriogenem lub kompatybilność z chłodzeniem powietrznym"],
        ["Odrębny nowszy wariant", "Nie dotyczy", "GentleMax Pro Plus — inne opcje plamek i energii; nie utożsamiać z Pro"],
      ],
    },
    subsections: [
      {
        title: "Dlaczego sama maksymalna fluencja nie wystarcza",
        paragraphs: [
          "Przy porównaniu trzeba zestawiać energię, fluencję i zakres impulsu dla tej samej średnicy plamki. Broszura GentleMax Pro pokazuje różne zakresy fluencji dla poszczególnych plamek, dlatego pojedyncza maksymalna wartość nie opisuje pracy całego systemu.",
        ],
      },
      {
        title: "Impuls 0,1–300 ms w CL300",
        paragraphs: [
          "Szeroki deklarowany zakres CL300 obejmuje krótkie tryby submilisekundowe i dłuższe impulsy. W praktyce należy porównywać nie sam zakres, lecz dostępność powtarzalnych parametrów dla konkretnego wskazania, fototypu, plamki i protokołu chłodzenia.",
        ],
      },
    ],
  },
  {
    id: "pro-vs-pro-plus",
    title: "GentleMax Pro a GentleMax Pro Plus — dlaczego to rozróżnienie ma znaczenie?",
    paragraphs: [
      "Wyniki Firecrawl często mieszają informacje o całej rodzinie Gentle Pro. GentleMax Pro Plus jest nowszym wariantem i nie powinien być traktowany jako synonim GentleMax Pro. Oficjalne materiały dla Pro Plus opisują m.in. większe plamki do 26 mm i krótki impuls 2 ms jako element wyróżniający ten wariant.",
      "Przed zakupem lub porównaniem oferty należy spisać pełną nazwę modelu, rok, zainstalowane głowice i dostępne plamki. Parametry Pro Plus nie mogą być automatycznie wpisane w tabelę starszego GentleMax Pro.",
    ],
  },
  {
    id: "chlodzenie-i-koszty",
    title: "Chłodzenie DCD, komfort i koszt pracy",
    subsections: [
      {
        title: "Co daje DCD w GentleMax Pro",
        paragraphs: [
          "Dynamic Cooling Device (DCD) dostarcza dawkę kriogenu powiązaną z impulsem laserowym, wspierając ochronę naskórka i powtarzalność chłodzenia. Materiały producenta opisują także warianty współpracy z chłodzeniem powietrznym — rzeczywista konfiguracja wymaga potwierdzenia w ofercie.",
        ],
      },
      {
        title: "Całkowity koszt zamiast samej ceny zakupu",
        paragraphs: [
          "Do kalkulacji należy doliczyć materiały eksploatacyjne, w tym kriogen przy DCD, serwis, przeglądy, dostępność części, szkolenie i przestoje. Porównanie CL300 i GentleMax Pro powinno obejmować koszt serii zabiegów na typowych partiach, a nie tylko cenę urządzenia lub koszt jednego impulsu.",
        ],
      },
    ],
  },
  {
    id: "jak-wybrac",
    title: "CL300 czy GentleMax Pro — co wybrać do kliniki?",
    subsections: [
      {
        title: "Kiedy CL300 może lepiej odpowiadać profilowi pracy",
        paragraphs: [
          "CL300 warto rozważyć, gdy potrzebny jest szeroki zakres impulsów, praca z różnymi wskazaniami i plamka 24 mm, a oferta potwierdza wymagane parametry, szkolenie oraz serwis. Deklaracje techniczne należy zweryfikować podczas demonstracji na konkretnej konfiguracji.",
        ],
      },
      {
        title: "Kiedy przewagą GentleMax Pro jest ekosystem producenta",
        paragraphs: [
          "GentleMax Pro może być atrakcyjny dla klinik ceniących rozpoznawalność marki, doświadczenie z systemem DCD i dostęp do sieci serwisowej. Warto jednak porównać wariant Pro z Pro Plus oraz sprawdzić dostępność plamek, koszt kriogenu i warunki gwarancji.",
        ],
      },
    ],
    callout: {
      title: "Lista kontrolna przed decyzją",
      text: "Porównaj identyczne wskazania i plamki, pełny model urządzenia, rzeczywistą energię przy danej plamce, chłodzenie, koszty roczne, szkolenie, serwis i dokumentację kliniczną. Nie wybieraj na podstawie jednej maksymalnej liczby z broszury.",
    },
  },
];

const FAQ: readonly HubFaqItem[] = [
  {
    question: "Czy CL300 i GentleMax Pro używają tych samych długości fal?",
    answer:
      "Tak, oba systemy należą do klasy łączącej aleksandryt 755 nm i Nd:YAG 1064 nm. Różnice dotyczą m.in. zakresu impulsów, energii przy konkretnych plamkach, konfiguracji chłodzenia i kosztów pracy. Ta sama para fal nie oznacza identycznych protokołów ani zamiennego przenoszenia ustawień.",
  },
  {
    question: "Czym GentleMax Pro różni się od GentleMax Pro Plus?",
    answer:
      "GentleMax Pro Plus jest nowszym wariantem z odmiennymi opcjami plamek i energii; oficjalne materiały opisują dla niego plamki do 26 mm. Starszego GentleMax Pro nie należy opisywać parametrami Pro Plus. Przy porównaniu trzeba sprawdzić pełną nazwę, rok, głowice i tabelę techniczną oferowanego egzemplarza.",
  },
  {
    question: "Czy GentleMax Pro oferuje plamkę 24 mm?",
    answer:
      "Broszura GentleMax Pro wymienia standardowe plamki do 18 mm oraz opcjonalny system z plamkami 20, 22 i 24 mm. Dostępność zależy od konfiguracji, więc samej nazwy urządzenia nie wystarcza do potwierdzenia obecności 24 mm. W CL300 plamka 24 mm należy do deklarowanego zakresu 3–24 mm.",
  },
  {
    question: "Na czym polega chłodzenie DCD w GentleMax Pro?",
    answer:
      "Dynamic Cooling Device uwalnia kontrolowaną dawkę kriogenu w powiązaniu z impulsem, wspomagając ochronę naskórka i komfort. System wymaga materiału eksploatacyjnego oraz serwisu, a część konfiguracji może współpracować z chłodzeniem powietrznym. Koszt i dostępność należy uwzględnić w kalkulacji.",
  },
  {
    question: "Czy większy zakres impulsu oznacza lepszy laser?",
    answer:
      "Nie sam w sobie. Zakres impulsu zwiększa elastyczność, ale wynik zależy także od powtarzalnej energii przy wybranej plamce, chłodzenia, kalibracji, wskazania i operatora. Najlepsze porównanie obejmuje ten sam zabieg i identyczne warunki demonstracji, a nie pojedynczą maksymalną wartość w specyfikacji.",
  },
  {
    question: "Co porównać przed zakupem CL300 lub GentleMax Pro?",
    answer:
      "Należy porównać pełny model, dostępne plamki, energię i impuls dla konkretnych wskazań, chłodzenie oraz dokumentację kliniczną. Równie ważne są cena zakupu, kriogen i inne materiały, serwis, gwarancja, szkolenie, dostępność części oraz przewidywany koszt jednej sesji w rzeczywistym profilu kliniki.",
  },
];

const SOURCES: readonly HubSource[] = [
  {
    title: "Candela GentleMax Pro — broszura techniczna",
    url: "https://www.imdad.com/-/media/Brochures/GentleMax-Pro-brochure.pdf",
    note: "Źródło dla zakresu 0,25–100 ms, standardowych i opcjonalnych plamek oraz wariantów chłodzenia DCD i powietrznego.",
  },
  {
    title: "Candela Medical — rodzina Gentle Pro",
    url: "https://candelamedical.com/products/gentle-pro-series/",
    note: "Aktualna prezentacja producenta i opis działania DCD; treści rodziny Gentle Pro wymagają rozróżnienia konkretnych modeli.",
  },
  {
    title: "GentleMax Pro Plus — materiał Candela o nowych funkcjach",
    url: "https://marketing.candelamedical.com/rs/620-HCU-218/images/PU01813EN-RevB-GMPP-New-Features-and-Enhanced-Capabilities-for-LHR-LR.pdf",
    note: "Odniesienie dla Pro Plus, w tym plamek do 26 mm i impulsu 2 ms; nie jest specyfikacją starszego GentleMax Pro.",
  },
];

function Cl300VsGentleMaxProPage() {
  return (
    <NdYagHubLayout
      currentPath={PATH}
      eyebrow="CL300 · Porównanie"
      title="CL300 czy GentleMax Pro? Porównanie platform 755/1064 nm"
      lead="Technika, plamki i impulsy bez mieszania wariantów Pro i Pro Plus, chłodzenie DCD oraz praktyczna lista kosztów i kryteriów wyboru dla kliniki."
      sections={SECTIONS}
      faq={FAQ}
      sources={SOURCES}
      clusters={CL300_CLUSTERS}
      clustersNavLabel="Klastry CL300"
      relatedTitle="Pozostałe huby klastra CL300"
    />
  );
}
