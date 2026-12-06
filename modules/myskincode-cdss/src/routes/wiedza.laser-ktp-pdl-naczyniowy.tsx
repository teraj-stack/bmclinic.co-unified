import { createFileRoute } from "@tanstack/react-router";
import {
  buildNdYagHubHead,
  LASERY_CLUSTERS,
  NdYagHubLayout,
  type HubSection,
} from "@/components/NdYagHubLayout";
import { LASER_KTP_PDL_FAQ } from "@/lib/hub-faq-lasery";

const PATH = "/wiedza/laser-ktp-pdl-naczyniowy" as const;
const TITLE = "Laser naczyniowy KTP 532, PDL 595 i Nd:YAG 1064 — zamykanie naczynek | Wiedza";
const DESC =
  "Laserowe zamykanie naczynek na twarzy i nogach, usuwanie pajączków i rumienia laserem KTP 532 nm, PDL 595 nm i Nd:YAG 1064 nm. Porównanie, gojenie twarzy i purpura.";

export const Route = createFileRoute("/wiedza/laser-ktp-pdl-naczyniowy")({
  head: () =>
    buildNdYagHubHead({
      path: PATH,
      title: TITLE,
      description: DESC,
      breadcrumbName: "Lasery naczyniowe KTP / PDL / Nd:YAG",
    }),
  component: LaserKtpPdlNaczyniowyPage,
});

const SECTIONS: readonly HubSection[] = [
  {
    id: "dlaczego-trzy-dlugosci-fal",
    title: "Dlaczego w terapii naczyniowej stosuje się trzy długości fal?",
    intro:
      "Skuteczne laserowe zamykanie naczynek opiera się na selektywnej fototermolizie hemoglobiny. Różne średnice i głębokości naczyń — od płytkiego rumienia twarzy po niebieskie żyły nóg — mają jednak inne piki absorpcji i czasy relaksacji termicznej (TRT).",
    subsections: [
      {
        title: "KTP 532 nm — precyzja na płytkich, czerwonych teleangiektazjach",
        paragraphs: [
          "Fala 532 nm leży blisko silnego piku absorpcji oksyhemoglobiny, ale penetruje płytko (ok. 0,5–1 mm) i jest równie intensywnie pochłaniana przez melaninę. Dzięki temu laser KTP 532 nm bardzo dobrze sprawdza się w usuwaniu naczynek na twarzy (pojedyncze, jasnoczerwone teleangiektazje) oraz naczyniaków rubinowych u jasnych fototypów I–II, zwykle bez rozległej purpury.",
          "Ograniczeniem KTP 532 nm jest niższa skuteczność w rozlanym rumieniu i głębszych naczyniach oraz podwyższone ryzyko przebarwień pozapalnych u osób opalonych i o fototypach III–VI.",
        ],
      },
      {
        title: "PDL 585–595 nm — referencyjna fala na rozlany rumień i trądzik różowaty",
        paragraphs: [
          "Pulsacyjny laser barwnikowy (laser PDL, Pulsed Dye Laser) pracuje w zakresie 585–595 nm, łącząc wysokie powinowactwo do oksyhemoglobiny z głębszą penetracją niż KTP (ok. 1–1,5 mm). Jest uznawany za standard w usuwaniu rumienia laserem, trądziku różowatym (postać rumieniowo-teleangiektatyczna) oraz malformacjach kapilarnych (naczyniaki płaskie).",
          "Klasyczne krótkie impulsy PDL mogą wywoływać purpurę (przejściowe wybroczyny utrzymujące się 7–14 dni), choć nowsze protokoły wieloimpulsowe (sub-purpuric) ograniczają ten efekt kosztem większej liczby sesji.",
        ],
      },
      {
        title: "Nd:YAG 1064 nm — głębokie naczynia, żyły nóg i bezpurpurowy profil",
        paragraphs: [
          "Fala 1064 nm dociera do 3–4 mm w głąb skóry przy minimalnej konkurencji ze strony melaniny naskórkowej. Pozwala prowadzić laserowe zamykanie naczynek na nogach i usuwanie pajączków na nogach (niebieskawe żyły 1–3 mm, impuls 10–30 ms), zamykać oporne naczynia skrzydełek nosa oraz — przy krótkich impulsach 1–3 ms w platformie CL300 — drobne naczynka twarzy i głębszy komponent rumienia bez purpury.",
        ],
      },
    ],
  },
  {
    id: "tabela-porownawcza-naczyniowe",
    title: "Porównanie laserów naczyniowych: KTP 532 nm vs PDL 595 nm vs Nd:YAG 1064 nm",
    table: {
      caption: "Zestawienie parametrów fizycznych i zastosowań klinicznych głównych laserów naczyniowych",
      headers: ["Parametr / Wskazanie", "KTP 532 nm", "PDL 585–595 nm", "Nd:YAG 1064 nm (np. CL300)"],
      rows: [
        ["Głębokość penetracji", "Płytka (~0,5–1 mm)", "Płytka–średnia (~1–1,5 mm)", "Głęboka (do ~3–4 mm)"],
        ["Absorpcja w melaninie", "Wysoka (tylko I–II/III)", "Średnia (ostrożnie IV+)", "Niska (bezpieczny I–VI)"],
        ["Drobne czerwone naczynka twarzy", "Bardzo dobra", "Bardzo dobra", "Dobra (impulsy 1–3 ms)"],
        ["Rozlany rumień / trądzik różowaty", "Umiarkowana", "Bardzo dobra (standard)", "Dobra (głęboki komponent rumienia)"],
        ["Naczyniaki rubinowe", "Bardzo dobra", "Dobra", "Bardzo dobra (1–2 sesje)"],
        ["Niebieskie żyły nóg (1–3 mm)", "Nieodpowiedni", "Zbyt płytki", "Pierwszy wybór (10–30 ms)"],
        ["Ryzyko purpury (siniaków)", "Niskie", "Średnie–wysokie (w pełnej energii)", "Minimalne przy krótkich impulsach"],
      ],
    },
    callout: {
      title: "Kiedy łączyć technologie zamiast szukać jednego lasera",
      text: "W trądziku różowatym i złożonych zmianach naczyniowych często najlepsze efekty daje sekwencja: wyciszenie głębszych naczyń zasilających falą Nd:YAG 1064 nm, a następnie dopracowanie powierzchownego rumienia za pomocą IPL lub PDL 595 nm.",
    },
  },
  {
    id: "kwalifikacja-i-bezpieczenstwo",
    title: "Laserowe zamykanie naczynek na twarzy i nogach — kwalifikacja i gojenie",
    subsections: [
      {
        title: "Twarz vs kończyny dolne — różne wymagania diagnostyczne",
        paragraphs: [
          "Przed zamykaniem naczynek na nogach i usuwaniem pajączków na nogach należy wykluczyć niewydolność głównych pni żylnych (USG Doppler). Zamykanie drobnych naczyń zasilanych przez refluks żylny prowadzi do szybkich nawrotów — najpierw leczy się przyczynę flebologiczną, a laser przezskórny domyka naczynia resztkowe.",
        ],
      },
      {
        title: "Jak długo goi się twarz po zamykaniu naczynek laserem?",
        paragraphs: [
          "Po laserowym zamykaniu naczynek na twarzy (KTP 532 nm lub krótkopulsowy Nd:YAG 1064 nm) zaczerwienienie i lekki obrzęk ustępują zazwyczaj w ciągu 1–3 dni. Drobne, punktowe strupki — jeśli się pojawią nad powierzchownym naczynkiem — złuszczają się samoistnie w 5–7 dni i nie wolno ich zdrapywać.",
          "Po klasycznym zabiegu laserem barwnikowym PDL w trybie purpurowym przejściowe zasinienia (purpura) utrzymują się 7–14 dni. Ostateczne wchłonięcie zamkniętego naczynia przez organizm trwa 2–6 tygodni. Przez 48–72 h należy unikać sauny, gorących kąpieli i intensywnego wysiłku, a przez minimum 4 tygodnie stosować filtr SPF 50+.",
        ],
      },
    ],
  },
];

function LaserKtpPdlNaczyniowyPage() {
  return (
    <NdYagHubLayout
      currentPath={PATH}
      eyebrow="Technologie laserowe i IPL • Hub"
      title="Laser naczyniowy: KTP 532 nm, PDL 595 nm i Nd:YAG 1064 nm"
      lead="Który laser naczyniowy wybrać na zamykanie naczynek na twarzy, usuwanie rumienia laserem, trądzik różowaty i usuwanie pajączków na nogach? Porównanie głębokości penetracji, gojenia i ryzyka purpury."
      sections={SECTIONS}
      faq={LASER_KTP_PDL_FAQ.faq}
      clusters={LASERY_CLUSTERS}
      clustersNavLabel="Klaster technologii laserowych i IPL"
      relatedTitle="Pozostałe huby technologii laserowych i IPL"
    />
  );
}