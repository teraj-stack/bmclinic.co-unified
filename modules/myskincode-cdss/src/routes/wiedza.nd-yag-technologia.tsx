import { createFileRoute } from "@tanstack/react-router";
import {
  buildNdYagHubHead,
  NdYagHubLayout,
  type HubFaqItem,
  type HubSection,
} from "@/components/NdYagHubLayout";
import { PictureCdn } from "@/components/PictureCdn";
import fototermoliza from "@/assets/cl300/cl300-fototermoliza.png.asset.json";
import fototermolizaAvif from "@/assets/cl300/cl300-fototermoliza.png.avif.asset.json";
import fototermolizaWebp from "@/assets/cl300/cl300-fototermoliza.png.webp.asset.json";

const PATH = "/wiedza/nd-yag-technologia" as const;
const TITLE = "Laser Nd:YAG 1064 nm — technologia, fizyka i działanie w skórze | Wiedza";
const DESC =
  "Jak działa laser Nd:YAG 1064 nm (CL300): penetracja do 4 mm, chromofory, czas relaksacji termicznej (TRT), impuls submilisekundowy 0,1 ms i moc 5000 W.";

export const Route = createFileRoute("/wiedza/nd-yag-technologia")({
  head: () =>
    buildNdYagHubHead({
      path: PATH,
      title: TITLE,
      description: DESC,
      breadcrumbName: "Nd:YAG — technologia",
    }),
  component: NdYagTechnologiaPage,
});

const SECTIONS: readonly HubSection[] = [
  {
    id: "fizyka-1064",
    title: "Fizyka fali 1064 nm i głębokiej penetracji",
    intro:
      "Długopulsowy laser neodymowo-yagowy (Nd:Y₃Al₅O₁₂) emituje światło bliskiej podczerwieni o długości fali 1064 nm, pracujące w optycznym oknie terapeutycznym skóry. Dobór parametrów zawsze uwzględnia fototyp oraz bezwzględne przeciwwskazania (m.in. świeża opalenizna, ciąża, aktywne infekcje i leki fotouczulające).",
    subsections: [
      {
        title: "Dlaczego 1064 nm dociera do 4 mm w głąb skóry",
        paragraphs: [
          "W przeciwieństwie do krótszych fal (532 nm, 755 nm), promieniowanie 1064 nm wykazuje znacznie niższe rozpraszanie optyczne i umiarkowaną absorpcję przez melaninę naskórkową. Pozwala to energii przejść przez naskórek bez jego nadmiernego przegrzania.",
          "Transmisja do skóry właściwej sięga w tym oknie ok. 65%, dzięki czemu fotony docierają do głębokich naczyń, mieszków włosowych oraz siateczkowatej warstwy kolagenu.",
        ],
      },
      {
        title: "Chromofory docelowe dla fali Nd:YAG",
        paragraphs: [
          "Fala 1064 nm oddziałuje równocześnie na trzy kluczowe chromofory, a selektywność zabiegu określa dobrany czas impulsu i fluencja.",
        ],
        bullets: [
          "Hemoglobina i oksyhemoglobina — cel w terapii teleangiektazji, rumienia, żył kończyn i naczyniaków.",
          "Melanina (głęboka, w mieszku włosowym i skórze właściwej) — bezpieczna epilacja fototypów IV–VI oraz wyciszenie głębokiego pigmentu.",
          "Woda tkankowa — łagodne, objętościowe podgrzanie macierzy kolagenowej (40–42 °C) stymulujące neokolagenezę.",
        ],
      },
    ],
  },
  {
    id: "trt-i-impuls",
    title: "Czas relaksacji termicznej (TRT) i impuls 0,1 ms",
    intro:
      "Selektywna fototermoliza wymaga dopasowania czasu trwania impulsu do czasu stygnięcia (TRT) struktury docelowej.",
    subsections: [
      {
        title: "Impuls submilisekundowy 0,1 ms (Laser Genesis)",
        paragraphs: [
          "TRT pojedynczego melanocytu i najdrobniejszych naczyń włosowatych wynosi ok. 0,1 ms. Klasyczne lasery długoimpulsowe (10–100 ms) nie potrafią zamknąć depozytu ciepła w tej skali, co prowadzi do dyfuzji termicznej do otaczających tkanek.",
          "Platforma CL300 schodzi z impulsem do 0,1 ms przy mocy szczytowej 5000 W, co wyzwala białka szoku cieplnego (HSP70), czynnik TGF-β oraz przebudowę kolagenu typu I i III w procedurze zero-downtime.",
        ],
      },
      {
        title: "Stabilny prostokątny kształt impulsu i plamka 24 mm",
        paragraphs: [
          "Bank kondensatorów 88 000 µF (4 × 22 000 µF) i moduły IGBT Infineon utrzymują płaski, prostokątny profil impulsu bez spadków energii w trakcie strzału — nawet przy największej plamce 24 mm i częstotliwości do 10 Hz.",
        ],
      },
    ],
    table: {
      caption: "Zależność czasu impulsu Nd:YAG 1064 nm od struktury docelowej (TRT)",
      headers: ["Struktura docelowa", "Orientacyjny TRT", "Typowy impuls Nd:YAG", "Efekt kliniczny"],
      rows: [
        ["Melanocyt / mikronaczynia", "~0,1 ms", "0,1–0,3 ms", "Laser Genesis, neokolageneza, wyciszenie rumienia"],
        ["Cienkie kapilary twarzy", "0,5–2 ms", "1–3 ms", "Koagulacja bez purpury, hamowanie angiogenezy"],
        ["Średnie naczynia / włosy", "10–40 ms", "10–40 ms", "Zamykanie naczyń 1–2 mm, epilacja fototypów IV–VI"],
        ["Żyły kończyn 1–3 mm", ">40–100 ms", "10–30 ms+", "Głęboki kolaps termiczny pnia żylnego"],
      ],
    },
  },
  {
    id: "bezpieczenstwo-fototypy",
    title: "Bezpieczeństwo dla fototypów I–VI i skóry opalonej",
    paragraphs: [
      "Niska absorpcja fali 1064 nm przez melaninę naskórkową czyni laser Nd:YAG najbezpieczniejszą długością fali dla ciemniejszych fototypów (Fitzpatrick IV–VI) oraz pacjentów z wysokim ryzykiem przebarwień pozapalnych (PIH).",
      "Kluczowym warunkiem ochrony naskórka pozostaje aktywne chłodzenie kontaktowe lub kriogeniczne oraz indywidualna próba plamki przed serią strzałów.",
    ],
    callout: {
      title: "Wskazówka kliniczna",
      text: "W dwufalowej platformie CL300 fala 1064 nm Nd:YAG uzupełnia aleksandryt 755 nm — pozwala bezpiecznie prowadzić terapie całoroczne oraz łączyć płytką precyzję naskórkową z głęboką przebudową skóry właściwej.",
    },
  },
];

const FAQ: readonly HubFaqItem[] = [
  {
    question: "Czym różni się laser Nd:YAG 1064 nm od lasera aleksandrytowego 755 nm?",
    answer:
      "Aleksandryt 755 nm ma znacznie wyższe powinowactwo do melaniny i działa płycej (fototypy I–III, powierzchowne dyschromie). Nd:YAG 1064 nm omija melaninę naskórkową, dociera do ok. 4 mm w głąb skóry i działa bezpiecznie na fototypach I–VI, naczyniach oraz głębokim kolagenie.",
  },
  {
    question: "Dlaczego impuls 0,1 ms ma znaczenie w laserze Nd:YAG?",
    answer:
      "Czas 0,1 ms odpowiada czasowi relaksacji termicznej melanocytu i drobnych kapilar. Pozwala podgrzać skórę właściwą do 40–42 °C i uruchomić neokolagenezę (HSP70, TGF-β) bez uszkadzania naskórka i bez okresu rekonwalescencji.",
  },
  {
    question: "Czy zabieg laserem Nd:YAG wymaga rekonwalescencji?",
    answer:
      "W trybie submilisekundowym (0,1 ms) jest to zabieg typu lunch-time (zero downtime) z łagodnym rumieniem ustępującym w ciągu kilku godzin. W zabiegach naczyniowych kończyn lub grubszych zmian mogą wystąpić przejściowy obrzęk i zasinienie.",
  },
  {
    question: "Dlaczego w platformie CL300 istotna jest moc szczytowa 5000 W?",
    answer:
      "Wysoka moc szczytowa pozwala utrzymać terapeutyczną fluencję przy dużych plamkach (18–24 mm) i ultrakrótkich impulsach (0,1–3 ms). Większa plamka zmniejsza rozpraszanie fotonów, poprawiając głębokość penetracji i skracając czas sesji.",
  },
];

function NdYagTechnologiaPage() {
  return (
    <NdYagHubLayout
      currentPath={PATH}
      eyebrow="Nd:YAG 1064 nm · Technologia"
      title="Laser Nd:YAG 1064 nm — technologia, fizyka i mechanizm działania"
      lead="Jak fala 1064 nm omija barierę pigmentacyjną naskórka, dociera na głębokość do 4 mm i dlaczego zakres impulsu 0,1–300 ms w CL300 otwiera jednocześnie zabiegi naczyniowe, epilację i neokolagenezę zero-downtime."
      sections={SECTIONS}
      faq={FAQ}
      visualSlot={
        <figure className="mb-10 overflow-hidden rounded-xl border border-border bg-card p-4">
          <PictureCdn
            fallback={fototermoliza}
            avif={fototermolizaAvif}
            webp={fototermolizaWebp}
            alt="Schemat wielowarstwowej fototermolizy: penetracja fali 755 nm i 1064 nm Nd:YAG w naskórku i skórze właściwej."
            className="h-auto w-full rounded-lg"
          />
          <figcaption className="mt-3 text-xs text-muted-foreground">
            Porównanie głębokości działania 755 nm i 1064 nm Nd:YAG — fala 1064 nm dociera do głębokich naczyń i matrycy kolagenowej.
          </figcaption>
        </figure>
      }
    />
  );
}