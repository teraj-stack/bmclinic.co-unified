import { createFileRoute } from "@tanstack/react-router";
import {
  buildNdYagHubHead,
  LASERY_CLUSTERS,
  NdYagHubLayout,
  type HubSection,
} from "@/components/NdYagHubLayout";
import { LASER_IPL_FAQ } from "@/lib/hub-faq-lasery";

const PATH = "/wiedza/laser-ipl-fototerapia" as const;
const TITLE = "Laser IPL, fototerapia i fotoodmładzanie (400–1200 nm) — efekty i przeciwwskazania | Wiedza";
const DESC =
  "Co to jest laser IPL i czy IPL to laser? Fotoodmładzanie IPL, laser IPL na przebarwienia i rumień, filtry 430–750 nm, efekty, przeciwwskazania i różnice vs laser diodowy.";

export const Route = createFileRoute("/wiedza/laser-ipl-fototerapia")({
  head: () =>
    buildNdYagHubHead({
      path: PATH,
      title: TITLE,
      description: DESC,
      breadcrumbName: "IPL i fototerapia",
    }),
  component: LaserIplFototerapiaPage,
});

const SECTIONS: readonly HubSection[] = [
  {
    id: "czy-ipl-to-laser",
    title: "Co to jest laser IPL i czy IPL to laser? Światło szerokopasmowe 400–1200 nm",
    intro:
      "Choć w wyszukiwarkach często pojawia się fraza „laser IPL”, urządzenie IPL (Intense Pulsed Light) nie jest laserem — emituje niespójne, polichromatyczne światło w paśmie 400–1200 nm, kształtowane wymiennymi filtrami odcinającymi.",
    subsections: [
      {
        title: "Rola filtrów odcinających w selektywnej fototermolizie",
        paragraphs: [
          "Filtr odcinający przepuszcza wyłącznie fale dłuższe niż jego wartość graniczna (np. 530 nm przepuszcza 530–1200 nm). Dzięki temu w jednej głowicy — jak w platformie IPL Model BM14/IPLS1 z 9 filtrami (430–750 nm) — można kierować energię w porfiryny (trądzik), hemoglobinę (rumień i drobne naczynka) lub melaninę (plamy posłoneczne i epilacja jasnych fototypów).",
          "W przeciwieństwie do lasera o jednej, wąskiej długości fali, IPL oddziałuje jednocześnie na kilka chromoforów. Jest to zaleta w fotoodmładzaniu (jednoczesna poprawa kolorytu i rumienia), ale ograniczenie przy ciemnej skórze i głębokich zmianach naczyniowych.",
        ],
      },
      {
        title: "Kiedy fototerapia IPL, a kiedy laser diodowy lub inny laser medyczny?",
        paragraphs: [
          "Na rozlany, powierzchowny rumień i fotostarzenie u pacjentów z fototypem I–III fototerapia IPL (laser IPL na rumień i przebarwienia posłoneczne) daje szybki efekt rozjaśnienia i ujednolicenia skóry. W przypadku pojedynczych grubszych naczyń, żył kończyn dolnych, melasmy hormonalnej lub fototypów IV–VI bezpieczniejszy i bardziej selektywny pozostaje laser medyczny (Nd:YAG 1064 nm, KTP 532 nm, PDL 595 nm lub laser pikosekundowy).",
          "W depilacji laser diodowy (np. 808–810 nm), aleksandrytowy 755 nm lub Nd:YAG 1064 nm emituje spójną, monochromatyczną wiązkę skupioną na mieszku włosowym — dlatego zwykle wymaga mniej sesji i ma wyższą powtarzalność niż fotoepilacja IPL.",
        ],
      },
    ],
  },
  {
    id: "filtry-i-parametry-ipl",
    title: "Filtry odcinające i orientacyjne parametry zabiegowe IPL (BM14/IPLS1)",
    intro:
      "Dobór filtra, fluencji (1–50 J/cm²), czasu impulsu (1–15 ms) i częstotliwości (do 10 Hz) zależy od fototypu skóry, głębokości chromoforu oraz tolerancji cieplnej pacjenta.",
    table: {
      caption: "Przegląd zastosowań filtrów IPL 430–750 nm (zakresy orientacyjne — zawsze po próbie plamki)",
      headers: ["Filtr odcinający", "Główny chromofor", "Typowe wskazanie", "Uwagi bezpieczeństwa"],
      rows: [
        ["430 nm", "Porfiryny (C. acnes)", "Trądzik zapalny, łojotok", "Niskie energie, tylko nieopalona skóra I–III"],
        ["530–560 nm", "Melanina + oksyhemoglobina", "Fotoodmładzanie, plamy posłoneczne, piegi", "Unikać w aktywnej melasmie i fototypach IV–VI"],
        ["585–590 nm", "Oksyhemoglobina", "Rozlany rumień, drobne teleangiektazje twarzy", "Dobry profil przy rumieniu; grubsze naczynia → Nd:YAG"],
        ["640–690 nm", "Melanina mieszka włosowego", "Fotoepilacja (fototypy I–III)", "Niższa selektywność niż aleksandryt 755 / Nd:YAG 1064"],
        ["750 nm", "Woda / głębsza melanina", "Delikatne ujędrnienie termiczne, głębsze fototypy III–IV", "Konieczne chłodzenie kontaktowe i próba plamki"],
      ],
    },
    callout: {
      title: "Zasada próby plamki i chłodzenia",
      text: "W każdym zabiegu IPL kluczowe jest przezroczyste sprzężenie żelowe, aktywne chłodzenie kryształu i 1–2 strzały próbne przed pełnym opracowaniem twarzy. Zbyt wysoka fluencja przy opalonej skórze grozi odbarwieniami lub oparzeniem naskórka.",
    },
  },
  {
    id: "przeciwwskazania-i-rekonwalescencja",
    title: "Fotoodmładzanie IPL — efekty, przeciwwskazania i pielęgnacja po zabiegu",
    subsections: [
      {
        title: "Kiedy nie wykonujemy zabiegu IPL",
        paragraphs: [
          "Najczęstszą przyczyną powikłań jest świeża opalenizna (ekspozycja na słońce, solarium lub samoopalacz w ostatnich 4–6 tygodniach) — bogaty w melaninę naskórek pochłania wtedy zbyt dużo światła szerokopasmowego. Medyczne IPL emituje światło widzialne i bliską podczerwień (bez pasma UV), nie jest więc rakotwórcze, ale wymaga ścisłej kwalifikacji.",
        ],
        bullets: [
          "Świeża opalenizna oraz ciemne fototypy V–VI (dla nich bezpieczniejszy jest Nd:YAG 1064 nm).",
          "Ciąża i okres karmienia piersią.",
          "Leki i zioła fotouczulające (m.in. izotretynoina, tetracykliny, dziurawiec, nagietek).",
          "Aktywne infekcje bakteryjne, wirusowe (opryszczka) lub stany zapalne w miejscu zabiegu.",
          "Choroby nowotworowe skóry, podejrzane znamiona barwnikowe i skłonność do bliznowców.",
        ],
      },
      {
        title: "Efekty fotoodmładzania IPL, liczba zabiegów i rekonwalescencja",
        paragraphs: [
          "Pierwsze efekty fotoodmładzania IPL (rozjaśnienie powierzchownych przebarwień posłonecznych, wyciszenie rumienia i wyrównanie kolorytu) pojawiają się zwykle po 1–2 tygodniach od sesji, a pełen rezultat po serii 3–5 zabiegów co 3–4 tygodnie. Po zabiegu występuje łagodny rumień (kilka godzin) oraz przejściowe ściemnienie plam, które złuszczają się w ciągu 5–10 dni. Obowiązuje codzienna fotoprotekcja SPF 50+ przez minimum 4 tygodnie.",
        ],
      },
    ],
  },
];

function LaserIplFototerapiaPage() {
  return (
    <NdYagHubLayout
      currentPath={PATH}
      eyebrow="Technologie laserowe i IPL • Hub"
      title="Laser IPL, fototerapia i fotoodmładzanie (400–1200 nm) — efekty i przeciwwskazania"
      lead="Czym różni się światło szerokopasmowe IPL od lasera medycznego, jak działają filtry odcinające 430–750 nm w fotoodmładzaniu i redukcji rumienia oraz kiedy bezpieczniej wybrać laser Nd:YAG, KTP/PDL lub pikosekundowy."
      sections={SECTIONS}
      faq={LASER_IPL_FAQ.faq}
      clusters={LASERY_CLUSTERS}
      clustersNavLabel="Klaster technologii laserowych i IPL"
      relatedTitle="Pozostałe huby technologii laserowych i IPL"
    />
  );
}