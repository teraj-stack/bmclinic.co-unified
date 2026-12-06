import { createFileRoute } from "@tanstack/react-router";
import {
  buildNdYagHubHead,
  NdYagHubLayout,
  type HubFaqItem,
  type HubSection,
} from "@/components/NdYagHubLayout";

const PATH = "/wiedza/nd-yag-naczynka" as const;
const TITLE = "Laserowe zamykanie naczynek Nd:YAG 1064 nm — twarz, rumień i nogi | Wiedza";
const DESC =
  "Laserowe zamykanie naczynek na twarzy i nogach laserem Nd:YAG 1064 nm (CL300): impulsy 1–3 ms na teleangiektazje, rumień i trądzik różowaty oraz 10–30 ms na żyły nóg i naczyniaki rubinowe.";

export const Route = createFileRoute("/wiedza/nd-yag-naczynka")({
  head: () =>
    buildNdYagHubHead({
      path: PATH,
      title: TITLE,
      description: DESC,
      breadcrumbName: "Nd:YAG — naczynka",
    }),
  component: NdYagNaczynkaPage,
});

const SECTIONS: readonly HubSection[] = [
  {
    id: "mechanizm-naczyniowy",
    title: "Laserowe zamykanie naczynek — jak fala 1064 nm zamyka naczynia krwionośne",
    intro:
      "Hemoglobina i oksyhemoglobina pochłaniają energię fali 1064 nm, zamieniając ją w ciepło, które koaguluje krew i obkurcza ścianę naczynia bez nacinania skóry.",
    subsections: [
      {
        title: "Dobór impulsu do średnicy naczynia",
        paragraphs: [
          "Im cieńsze naczynie, tym krótszy jest jego czas relaksacji termicznej (TRT). Zbyt długi impuls (np. 20–40 ms) na drobnych kapilarach twarzy powoduje ucieczkę ciepła do sąsiedniej skóry właściwej i zwiększa ryzyko podrażnienia lub purpury.",
          "W platformie CL300 regulacja impulsu pozwala prowadzić zarówno precyzyjne zamykanie naczynek na twarzy (1–3 ms, w tym rumień, trądzik różowaty i naczyniaki rubinowe), jak i głębokie zamykanie naczynek na nogach o średnicy 1–3 mm (10–30 ms).",
        ],
      },
    ],
  },
  {
    id: "wskazania-twarz-i-nogi",
    title: "Wskazania: teleangiektazje twarzy, rumień, żyły nóg i naczyniaki",
    subsections: [
      {
        title: "Mikronaczynia twarzy i rumień w trądziku różowatym (1–3 ms)",
        paragraphs: [
          "Krótkie impulsy 1–3 ms przy plamce 3–6 mm i silnym chłodzeniu kontaktowym lub kriogenicznym koagulują cienkie pajączki i rumień bez wybroczyn. Dodatkowo ograniczają neoangiogenezę, co wydłuża remisję rumienia.",
          "Zabieg wykonuje się pojedynczym przejściem z maksymalnym nakładaniem (overlap) 10–15% i nigdy nie strzela się w obrębie kostnej krawędzi oczodołu.",
        ],
      },
      {
        title: "Żyły kończyn dolnych 1–3 mm i naczyniaki głębokie (10–30 ms)",
        paragraphs: [
          "Dla większych, głębiej położonych pni żylnych oraz zmian naczyniakowatych stosuje się dłuższe impulsy 10–30 ms i plamkę 3–6 mm, dążąc do natychmiastowego ściemnienia lub skurczu naczynia bez bielenia naskórka.",
        ],
        bullets: [
          "Przed zamykaniem żył kończyn konieczna jest diagnostyka naczyniowa (USG Doppler) wykluczająca refluks żył głębokich.",
          "Odstępy między sesjami: twarz i naczyniaki co 6–8 tygodni, żyły kończyn co 8–12 tygodni.",
        ],
      },
    ],
    table: {
      caption: "Zakresy referencyjne Nd:YAG 1064 nm w medycynie naczyniowej (CL300)",
      headers: ["Wskazanie", "Czas impulsu", "Plamka", "Punkt końcowy", "Odstęp sesji"],
      rows: [
        ["Teleangiektazje twarzy / rumień", "1–3 ms (większe do 10 ms)", "3–6 mm", "Skurcz naczynia bez bielenia naskórka", "6–8 tyg."],
        ["Żyły kończyn 1–3 mm", "10–30 ms", "3–6 mm", "Natychmiastowe ściemnienie / skurcz bez plamicy", "8–12 tyg."],
        ["Naczyniaki głębsze / mieszane", "10–30 ms", "3–6 mm", "Zmiana koloru / zapadnięcie zmiany", "6–8 tyg."],
      ],
    },
  },
  {
    id: "bezpieczenstwo-i-rekonwalescencja",
    title: "Przeciwwskazania i zalecenia po zamykaniu naczynek",
    paragraphs: [
      "Bezpośrednio po zabiegu może pojawić się przejściowy rumień i niewielki obrzęk wzdłuż zamkniętego naczynia. W kolejnych tygodniach układ odpornościowy stopniowo wchłania skoagulowaną strukturę.",
      "Przez 2–4 tygodnie po zabiegu należy unikać ekspozycji na słońce i solarium, sauny, gorących kąpieli oraz intensywnego wysiłku fizycznego bezpośrednio po procedurze, a na twarz stosować filtr SPF 50+.",
    ],
    callout: {
      title: "Kiedy nie wykonywać zabiegu",
      text: "Przeciwwskazaniem są m.in. nieleczona niewydolność żylna (refluks w USG), świeża opalenizna, ciąża i laktacja, aktywna opryszczka lub infekcja w polu zabiegowym oraz terapia izotretinoiną (odstęp 6 mies.).",
    },
  },
];

const FAQ: readonly HubFaqItem[] = [
  {
    question: "Czy po zamykaniu naczynek Nd:YAG na twarzy zostają siniaki?",
    answer:
      "Przy zastosowaniu krótkich impulsów 1–3 ms dopasowanych do TRT drobnych kapilar koagulacja zachodzi bez purpury i wybroczyn, w przeciwieństwie do klasycznych, zbyt długich impulsów lub części zabiegów laserem barwnikowym.",
  },
  {
    question: "Ile zabiegów potrzeba, aby zamknąć pajączki na twarzy lub nogach?",
    answer:
      "Pojedyncze drobne naczynia potrafią zamknąć się po 1–2 sesjach, natomiast rozległy rumień lub naczynia kończyn zwykle wymagają serii 2–4 zabiegów w odstępach 6–12 tygodni.",
  },
  {
    question: "Czy Nd:YAG nadaje się do leczenia żylaków kończyn?",
    answer:
      "Laser przezskórny Nd:YAG 1064 nm służy do zamykania naczyń o średnicy ok. 1–3 mm. Duże żylaki i refluks pni żylnych wymagają najpierw oceny flebologicznej i USG Doppler — dopiero po ich wyleczeniu zamyka się drobne naczynia resztkowe.",
  },
  {
    question: "Dlaczego chłodzenie jest tak ważne przy zabiegach naczyniowych?",
    answer:
      "Aktywne chłodzenie kontaktowe lub kriogeniczne chroni naskórek przed przegrzaniem i poprawia komfort pacjenta, jednocześnie pozwalając zdeponować wymaganą energię w głębiej położonym naczyniu.",
  },
];

function NdYagNaczynkaPage() {
  return (
    <NdYagHubLayout
      currentPath={PATH}
      eyebrow="Nd:YAG 1064 nm · Naczynka"
      title="Laser Nd:YAG 1064 nm na naczynka, rumień i żyły kończyn"
      lead="Jak precyzyjny dobór czasu impulsu (1–3 ms dla mikronaczyń twarzy, 10–30 ms dla żył kończyn i naczyniaków) oraz silne chłodzenie w platformie CL300 pozwalają skutecznie zamykać naczynia bez zbędnego uszkodzenia naskórka."
      sections={SECTIONS}
      faq={FAQ}
    />
  );
}