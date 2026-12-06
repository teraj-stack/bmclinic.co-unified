import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import ledAsset from "@/assets/led/lampa-led.jpg.asset.json";
import ledHeroAsset from "@/assets/led/led-hero-wlasc.png.asset.json";
import ledHeroAssetAvif from "@/assets/led/led-hero-wlasc.png.avif.asset.json";
import ledHeroAssetWebp from "@/assets/led/led-hero-wlasc.png.webp.asset.json";
import { PictureCdn } from "@/components/PictureCdn";
import ledRodzajeAsset from "@/assets/led/led-rodzaje.png.asset.json";
import ledPortretAsset from "@/assets/led/led-portret.png.asset.json";
import ledSpektrum3pasmaAsset from "@/assets/led/led-spektrum-3pasma.png.asset.json";
import ledSpektrumPelneAsset from "@/assets/led/led-spektrum-pelne.jpg.asset.json";
import ledSpektrumPorownanieAsset from "@/assets/led/led-spektrum-porownanie.jpg.asset.json";
import logoAsset from "@/assets/bujok-logo.webp.asset.json";
import logoAsset__avif from "@/assets/bujok-logo.webp.avif.asset.json";
import logoAsset__webp from "@/assets/bujok-logo.webp.webp.asset.json";
import { DeviceSpectrumChart } from "@/components/led/DeviceSpectrumChart";

export const Route = createFileRoute("/led")({
  head: () => ({
    meta: [
      { title: "Lampa LED — Bujok Medical" },
      {
        name: "description",
        content:
          "Lampa LED — system fototerapii ze światłem czerwonym, niebieskim, żółtym i bliską podczerwienią. Parametry zabiegowe, wskazania i protokoły.",
      },
      { property: "og:title", content: "Lampa LED — Bujok Medical" },
      {
        property: "og:description",
        content:
          "System fototerapii LED z konfigurowalnymi ramionami emitującymi światło o różnych długościach fali.",
      },
      { property: "og:image", content: ledAsset.url },
      { property: "og:url", content: "https://myskincode.dev/led" },
      { property: "og:type", content: "product" },
    ],
    links: [{ rel: "canonical", href: "https://myskincode.dev/led" }],
  }),
  component: LedPage,
});

type Wavelength = {
  id: string;
  name: string;
  nm: string;
  color: string; // tailwind bg class for swatch
  indications: string[];
  defaults: { powerPct: number; minutes: number };
};

const WAVELENGTHS: Wavelength[] = [
  {
    id: "red",
    name: "Czerwony",
    nm: "630–660 nm",
    color: "bg-red-500",
    indications: ["Regeneracja", "Stymulacja kolagenu", "Anti-aging"],
    defaults: { powerPct: 80, minutes: 20 },
  },
  {
    id: "blue",
    name: "Niebieski",
    nm: "415–470 nm",
    color: "bg-sky-500",
    indications: ["Trądzik zapalny", "Działanie antybakteryjne (C. acnes)"],
    defaults: { powerPct: 70, minutes: 15 },
  },
  {
    id: "yellow",
    name: "Żółty",
    nm: "585–595 nm",
    color: "bg-yellow-400",
    indications: ["Zaczerwienienia", "Rozjaśnianie", "Działanie kojące"],
    defaults: { powerPct: 60, minutes: 15 },
  },
  {
    id: "nir",
    name: "Bliska podczerwień",
    nm: "830–850 nm",
    color: "bg-rose-900",
    indications: ["Gojenie głębokie", "Stany zapalne", "Mikrokrążenie"],
    defaults: { powerPct: 85, minutes: 25 },
  },
];

const STORAGE_KEY = "led-settings.v1";

type Settings = {
  wavelengthId: string;
  powerPct: number;
  minutes: number;
  distanceCm: number;
  pulse: boolean;
  notes: string;
};

const DEFAULTS: Settings = {
  wavelengthId: "red",
  powerPct: 80,
  minutes: 20,
  distanceCm: 15,
  pulse: false,
  notes: "",
};

function useSettings(): [Settings, (s: Settings) => void, () => void] {
  const [s, setS] = useState<Settings>(DEFAULTS);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setS({ ...DEFAULTS, ...(JSON.parse(raw) as Settings) });
    } catch {
      /* noop */
    }
  }, []);

  const save = (next: Settings) => {
    setS(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* noop */
    }
  };

  const reset = () => save(DEFAULTS);

  return [s, save, reset];
}

function LedPage() {


  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6 pb-20">
      {/* Header */}
      <section className="pt-10 sm:pt-14 flex items-start justify-between gap-4">
        <div>
          <Link to="/" className="text-[10px] uppercase tracking-[0.3em] text-primary hover:text-primary/80">
            ← Katalog urządzeń
          </Link>
          <h1 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-light">Lampa LED</h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-muted-foreground">
            System fototerapii z modułowymi ramionami emitującymi światło o różnych długościach fali —
            do regeneracji, leczenia trądziku, kojenia zaczerwienień i głębokiej biostymulacji.
          </p>
        </div>
        <PictureCdn fallback={logoAsset} avif={logoAsset__avif} webp={logoAsset__webp} alt="" className="hidden sm:block h-12 w-12 opacity-90" />
      </section>

      {/* Hero image */}
      <section className="mt-8 overflow-hidden rounded-xl bg-black gold-border">
        <PictureCdn
          fallback={ledHeroAsset}
          avif={ledHeroAssetAvif}
          webp={ledHeroAssetWebp}
          alt="Lampa LED — widok urządzenia z ramionami światła czerwonego i niebieskiego"
          className="w-full h-auto object-contain"
          width={1600}
          height={1200}
          loading="eager"
          fetchPriority="high"
        />
      </section>

      {/* Opis */}
      <section className="mt-12 grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 space-y-4">
          <h2 className="font-display text-xl sm:text-2xl">Opis urządzenia</h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Lampa LED to nieinwazyjne urządzenie do fototerapii wykorzystujące światło o ściśle
            określonych długościach fali. Modułowe ramiona pozwalają objąć twarz oraz dekolt z optymalną
            geometrią naświetlania, a panel sterowania umożliwia precyzyjny dobór mocy i czasu zabiegu.
          </p>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Zabiegi LED wspomagają regenerację skóry, stymulują produkcję kolagenu, działają
            antybakteryjnie i przeciwzapalnie. Mogą być stosowane samodzielnie lub jako uzupełnienie
            zabiegów laserowych i plazmowych.
          </p>
        </div>
        <aside className="rounded-xl border border-primary/20 bg-card p-5 space-y-3">
          <h3 className="text-[10px] uppercase tracking-[0.3em] text-primary">Specyfikacja</h3>
          <dl className="text-sm space-y-2">
            <div className="flex justify-between gap-3 border-b border-border/40 pb-2">
              <dt className="text-muted-foreground">Długości fali</dt>
              <dd>4 kanały</dd>
            </div>
            <div className="flex justify-between gap-3 border-b border-border/40 pb-2">
              <dt className="text-muted-foreground">Ramiona</dt>
              <dd>2 × regulowane</dd>
            </div>
            <div className="flex justify-between gap-3 border-b border-border/40 pb-2">
              <dt className="text-muted-foreground">Sterowanie</dt>
              <dd>Ekran dotykowy</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-muted-foreground">Mobilność</dt>
              <dd>Kółka z blokadą</dd>
            </div>
          </dl>
        </aside>
      </section>

      {/* Spektrum z logów urządzeń */}
      <section className="mt-12 space-y-3">
        <h2 className="font-display text-xl sm:text-2xl">Spektrum z logów urządzeń</h2>
        <DeviceSpectrumChart />
      </section>

      {/* Raport kliniczny HLT */}
      <ClinicalReport />

      {/* Galeria */}
      <GalleryWithFilters />


    </main>
  );
}

type GalleryCategory = "device" | "treatment" | "spectrum";

function useActiveSection(ids: ReadonlyArray<string>): string {
  const [active, setActive] = useState<string>(ids[0] ?? "");
  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) return;
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    if (els.length === 0) return;
    const visible = new Map<string, number>();
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.set(e.target.id, e.intersectionRatio);
          else visible.delete(e.target.id);
        }
        if (visible.size > 0) {
          const top = [...visible.entries()].sort((a, b) => b[1] - a[1])[0][0];
          setActive(top);
        } else {
          const scrollY = window.scrollY + 120;
          let best = els[0].id;
          for (const el of els) {
            if (el.offsetTop <= scrollY) best = el.id;
          }
          setActive(best);
        }
      },
      { rootMargin: "-96px 0px -55% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [ids]);
  return active;
}

function ReadingProgress({
  items,
  active,
}: {
  items: ReadonlyArray<readonly [string, string]>;
  active: string;
}) {
  const idx = Math.max(0, items.findIndex(([id]) => id === active));
  const pct = items.length > 0 ? ((idx + 1) / items.length) * 100 : 0;
  const label = items[idx]?.[1] ?? "";
  return (
    <div
      className="fixed inset-x-0 top-0 z-50 pointer-events-none"
      role="progressbar"
      aria-label="Postęp czytania raportu"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pct)}
      aria-valuetext={label}
    >
      <div className="h-1 bg-background/40 backdrop-blur-sm">
        <div
          className="h-full bg-primary transition-[width] duration-300 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

function TableOfContents({
  items,
  active,
}: {
  items: ReadonlyArray<readonly [string, string]>;
  active: string;
}) {
  return (
    <nav aria-label="Spis treści raportu" className="rounded-xl border border-primary/20 bg-card p-5">
      <h3 className="text-[10px] uppercase tracking-[0.3em] text-primary mb-3">Spis treści</h3>
      <ol className="grid gap-1 sm:grid-cols-2 text-sm">
        {items.map(([id, label]) => {
          const isActive = id === active;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={isActive ? "location" : undefined}
                className={
                  "block rounded-md px-2 py-1.5 border-l-2 transition-colors " +
                  (isActive
                    ? "border-primary bg-primary/10 text-primary font-medium"
                    : "border-transparent text-foreground hover:text-primary hover:border-primary/40")
                }
              >
                {label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}




function ClinicalReport() {
  const tocItems = [
    ["wprowadzenie", "1. Wprowadzenie i paradygmat HLT"],
    ["biofizyka", "2. Biofizyka światła i emisja 400 W"],
    ["atp-dipole", "3. Pozamitochondrialna synteza ATP"],
    ["malassezia-445", "4. Fototerapia 445 nm — Malassezia"],
    ["spektrum-pasm", "5. Kompleksowe spektrum HLT"],
    ["triada-stem", "6. Triada 595 + 660 + 870 nm i STEM"],
    ["rewitalizacja", "7. HLT w medycynie rewitalizacyjnej"],
    ["dozymetria", "8. Wytyczne zabiegowe — dozymetria"],
    ["konkluzje", "9. Konkluzje eksperckie"],
  ] as const;
  const ids = tocItems.map(([id]) => id);
  const active = useActiveSection(ids);

  return (
    <section className="mt-16 space-y-10 text-sm sm:text-base leading-relaxed text-muted-foreground">
      <ReadingProgress items={tocItems} active={active} />
      <header className="space-y-3">
        <span className="text-[10px] uppercase tracking-[0.3em] text-primary">Raport kliniczny</span>
        <h2 className="font-display text-2xl sm:text-3xl text-foreground">
          Innowacje w zaawansowanej fotobiomodulacji: kompleksowy raport kliniczny na temat technologii
          High Light Therapy (HLT) w medycynie estetycznej i regeneracyjnej
        </h2>
      </header>

      <TableOfContents items={tocItems} active={active} />




      <article className="space-y-4">
        <h3 id="wprowadzenie" className="font-display text-xl text-foreground scroll-mt-24">
          1. Wprowadzenie do nowoczesnej fotomedycyny i paradygmat High Light Therapy (HLT)
        </h3>
        <p>
          Współczesna medycyna estetyczna, dermatologia kliniczna oraz inżynieria biomedyczna znajdują się
          w punkcie zwrotnym, w którym inwazyjne, silnie ablacyjne procedury ustępują miejsca wysoce
          precyzyjnym technologiom stymulującym naturalne procesy naprawcze organizmu. W centrum tej
          ewolucji znajduje się fotobiomodulacja (PBM — Photobiomodulation), dyscyplina kliniczna
          wykorzystująca niejonizujące promieniowanie elektromagnetyczne w zakresie światła widzialnego
          oraz bliskiej podczerwieni (NIR) do wywoływania endogennych zmian fotochemicznych i
          fotofizycznych w tkankach. Najwyższym stopniem ewolucji tej dziedziny jest technologia High
          Light Therapy (HLT), wykorzystująca matryce wielodiodowe (LED) o bezprecedensowej gęstości
          mocy — osiągające w modułach terapeutycznych potężną energię całkowitą na poziomie 400 W.
        </p>
        <p>
          W przeciwieństwie do klasycznych interwencji laserowych, opartych z reguły na zjawisku
          selektywnej fototermolizy (gdzie celem jest termiczna destrukcja wybranego chromoforu), HLT
          inicjuje kaskady naprawcze na poziomie subkomórkowym bez wywoływania destrukcyjnego stresu
          termicznego. Rola zaawansowanych urządzeń HLT w nowoczesnych protokołach klinicznych polega
          na wielokierunkowej, nieablacyjnej stymulacji komórkowej: od bezpośredniej, fotodynamicznej
          eliminacji patogenów, poprzez subtelną modulację procesów zapalnych śródbłonka naczyniowego,
          aż po potężną indukcję syntezy nowych włókien kolagenowych i aktywację puli uśpionych komórek
          macierzystych (STEM).
        </p>
        <p>
          Zdolność do jednoczesnej lub sekwencyjnej emisji wielu długości fal — w tym kluczowych punktów
          spektralnych 445 nm, 595 nm, 660 nm oraz 870 nm — czyni HLT najistotniejszym katalizatorem i
          narzędziem komplementarnym dla złożonych protokołów zabiegowych. W medycynie rewitalizacyjnej
          pozwala na osiągnięcie maksymalnych rezultatów terapeutycznych przy drastycznym skróceniu
          okresu rekonwalescencji.
        </p>
      </article>

      <article className="space-y-4">
        <h3 id="biofizyka" className="font-display text-xl text-foreground scroll-mt-24">
          2. Biofizyka oddziaływania światła z tkanką: optyka skóry i emisja 400 W
        </h3>
        <h4 className="font-display text-lg text-foreground/90">2.1. Zjawisko rozpraszania i absorpcji</h4>
        <p>
          Skóra jest ośrodkiem silnie niejednorodnym optycznie. Promieniowanie padające na powierzchnię
          naskórka ulega odbiciu, transmisji, absorpcji oraz rozpraszaniu. W tkankach miękkich dominującym
          mechanizmem determinującym głębokość penetracji światła widzialnego i NIR jest rozpraszanie
          typu Mie, wywoływane głównie przez gęstą sieć włókien kolagenowych w skórze właściwej.
        </p>
        <p>Głównymi endogennymi chromoforami są:</p>
        <ul className="list-disc pl-6 space-y-1">
          <li>
            <span className="text-foreground">Melanina</span> — silnie absorbuje fale krótkie (UV, fiolet,
            niebieskie) i stopniowo zmniejsza absorpcję ku falom długim.
          </li>
          <li>
            <span className="text-foreground">Oksy- i deoksyhemoglobina</span> — piki absorpcji w paśmie
            niebieskim (Soret) oraz żółto-zielonym (~540–595 nm).
          </li>
          <li>
            <span className="text-foreground">Woda</span> — niska absorpcja w świetle widzialnym, rośnie
            powyżej 950 nm; przy 870 nm umiarkowana, pozwala na głęboką penetrację i zjawiska
            reologiczne (zmiany lepkości).
          </li>
          <li>
            <span className="text-foreground">Kompleksy białkowe i enzymatyczne</span> — oksydaza
            cytochromu c, porfiryny endogenne (bakteryjne i grzybicze) oraz syntaza ATP.
          </li>
        </ul>
        <h4 className="font-display text-lg text-foreground/90">2.2. Uzasadnienie mocy emisyjnej 400 W</h4>
        <p>
          Klasyczne LLLT używało źródeł o mocy kilku–kilkudziesięciu mW. W przypadku niekoherentnych
          źródeł LED skutkowało to drastycznym spadkiem fluencji już kilkadziesiąt mikrometrów pod
          naskórkiem. Energia rzędu 400 W generuje irradiancję wystarczającą, by — po odliczeniu strat
          rozpraszania i absorpcji w naskórku — do warstwy siateczkowatej skóry właściwej, powięzi i
          tkanki tłuszczowej dotarła klinicznie istotna dawka fotonów. Wysoka dawka przełamuje progi
          aktywacji ujęte w krzywej Arndta–Schulza, bez efektu koagulacji termicznej dzięki chłodzeniu
          modułu.
        </p>
      </article>

      <article className="space-y-4">
        <h3 id="atp-dipole" className="font-display text-xl text-foreground scroll-mt-24">
          3. Pozamitochondrialna synteza ATP i mechanika ruchu dipoli w cytoplazmie
        </h3>
        <p>
          Klasyczna teoria chemiosmotyczna Mitchella (Nobel 1978) zakładała, że produkcja ATP w
          warunkach tlenowych zachodzi niemal wyłącznie wewnątrz mitochondriów, a głównym akceptorem
          fotonów w PBM jest oksydaza cytochromu c (kompleks IV). Skuteczność HLT w tkankach
          niedokrwionych wymusiła rewizję tych dogmatów: udowodniono ekstramitochondrialną syntezę
          ATP powiązaną z modulacją fotoniczną.
        </p>
        <h4 className="font-display text-lg text-foreground/90">
          3.1. Maszyneria ekstramitochondrialna — produkcja energii bez tlenu
        </h4>
        <p>
          Kompleksy syntazy ATP występują również w cytoplazmie, błonach komórkowych oraz osłonkach
          mielinowych aksonów (znaczenie dla reinerwacji uszkodzonej skóry). Ich aktywność jest w dużej
          mierze niezależna od potencjału chemiosmotycznego mitochondriów — w odpowiednich warunkach
          świetlnych mogą produkować ATP całkowicie bez udziału tlenu. Ma to kolosalne znaczenie po
          resurfacingu, peelingach czy oparzeniach, gdy lokalna hipoksja zwykle popycha fibroblasty ku
          apoptozie lub przewlekłemu zapaleniu.
        </p>
        <h4 className="font-display text-lg text-foreground/90">
          3.2. Woda międzyfazowa, lepkość i kinetyka ruchu dipoli
        </h4>
        <p>
          Cytoplazma w dużej mierze tworzy strukturę wody międzyfazowej — zorganizowanych warstw
          cząsteczek zaadsorbowanych do organelli i enzymów. Wraz z wiekiem, urazem czy stresem
          oksydacyjnym wzrasta jej lepkość, blokując mechanicznie rotor syntazy ATP. Fotony 660 nm i
          870 nm są częściowo absorbowane przez wodę i elementy polarne, wywołując wzbudzenie
          rotacyjno-oscylacyjne dipoli (relaksacja dipolowa). Skutki:
        </p>
        <ul className="list-disc pl-6 space-y-1">
          <li>
            <span className="text-foreground">Redukcja lepkości cytoplazmy</span> — rozbicie sztywnych
            warstw wody międzyfazowej wokół nanomotorów syntazy ATP, drastyczny spadek tarcia.
          </li>
          <li>
            <span className="text-foreground">Transdukcja momentu obrotowego</span> — energia ruchu
            dipoli przenoszona na asymetryczne struktury rotora syntazy generuje czysty moment obrotowy,
            wymuszający fosforylację ADP → ATP w podjednostce katalitycznej.
          </li>
        </ul>
        <p>
          Następuje zamiana energii światła na energię mechaniczną obrotu białka, a następnie na energię
          chemiczną wiązania wysokoenergetycznego ATP — niezwykle szybkie tło dla procesów naprawczych.
        </p>
      </article>

      <article className="space-y-4">
        <h3 id="malassezia-445" className="font-display text-xl text-foreground scroll-mt-24">
          4. Fototerapia 445 nm: destrukcja zakażeń grzybiczych z rodzaju Malassezia
        </h3>
        <h4 className="font-display text-lg text-foreground/90">
          4.1. Patofizjologia Malassezia i powszechność zakażeń
        </h4>
        <p>
          Lipofilne grzyby drożdżopodobne (M. furfur, M. globosa, M. sympodialis, M. restricta) są częścią
          fizjologicznego mikrobiomu skóry. Kolonizują obszary o największej gęstości gruczołów łojowych
          (skóra głowy, twarz, klatka piersiowa). W warunkach sprzyjających (łojotok, maceracja po
          zabiegach, dysbioza) transformują do formy strzępkowej, wywołując ŁZS, łupież pstry, trądzik
          grzybiczy mieszków włosowych i zaostrzenia AZS. Kuracje azolami często napotykają rosnącą
          oporność.
        </p>
        <h4 className="font-display text-lg text-foreground/90">
          4.2. Endogenne fluorofory i obrazowanie diagnostyczne
        </h4>
        <p>
          Malassezia metabolizują L-tryptofan (z potu) do indolowych związków: malassezyny, pityriacitryny,
          pityrialaktonu, pityriarubin i pityriaizocitryny. Akumulują też endogenne porfiryny (jak
          C. acnes) i flawiny. Pod wzbudzeniem UVA (lampa Wooda, ~365 nm) elektrony tych metabolitów
          przechodzą w stan wzbudzony, dając charakterystyczną żółto-zielonkawą do pomarańczowo-brązowej
          fluorescencję ognisk zakażenia.
        </p>
        <h4 className="font-display text-lg text-foreground/90">
          4.3. Reakcja fotodynamiczna — destrukcja Malassezia
        </h4>
        <p>
          Pasmo 445 nm trafia w pasma Soreta porfiryn i lokalne piki metabolitów tryptofanu. Kaskada
          fotofizyczna typu II:
        </p>
        <ul className="list-disc pl-6 space-y-1">
          <li>
            <span className="text-foreground">Fotowzbudzenie</span> — endogenne fotouczulacze przechodzą
            ze stanu podstawowego do stanu singletowego, a poprzez przejście międzysystemowe do stabilnego
            stanu trypletowego.
          </li>
          <li>
            <span className="text-foreground">Generacja ROS</span> — transfer energii do O₂ daje
            destrukcyjny tlen singletowy (¹O₂) i rodniki ponadtlenkowe.
          </li>
          <li>
            <span className="text-foreground">Efekt bójczy</span> — peroksydacja lipidów błon, denaturacja
            enzymów oddechowych, fragmentacja DNA grzyba; apoptoza i martwica drożdżaków.
          </li>
        </ul>
        <p>
          Sterylizacja ognisk zachodzi bez doustnych ani zewnętrznych antymikotyków, eliminując ryzyko
          oporności. Cenne wsparcie w rosacea i opornych dermatozach twarzy.
        </p>
      </article>

      <article className="space-y-4">
        <h3 id="spektrum-pasm" className="font-display text-xl text-foreground scroll-mt-24">
          5. Kompleksowe spektrum HLT — siedem głównych pasm
        </h3>
        <div className="overflow-x-auto rounded-lg gold-border">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-card text-foreground">
              <tr>
                <th className="px-3 py-2 font-medium">Kolor światła</th>
                <th className="px-3 py-2 font-medium">Zakres (nm)</th>
                <th className="px-3 py-2 font-medium">Główne działanie</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/40">
              <tr>
                <td className="px-3 py-2 text-foreground">Purple (fiolet)</td>
                <td className="px-3 py-2">400–420</td>
                <td className="px-3 py-2">
                  Synergia czerwieni i niebieskiego; eliminacja toksyn, działanie przeciwzapalne i
                  antybakteryjne, poprawa mikroperfuzji.
                </td>
              </tr>
              <tr>
                <td className="px-3 py-2 text-foreground">Blue (niebieskie)</td>
                <td className="px-3 py-2">430–450</td>
                <td className="px-3 py-2">
                  Sebostasis, trądzik pospolity, fotodynamiczna eliminacja P. acnes i Malassezia
                  (kluczowe 445 nm), likwidacja zaskórników.
                </td>
              </tr>
              <tr>
                <td className="px-3 py-2 text-foreground">Cyan (cyjan)</td>
                <td className="px-3 py-2">500–520</td>
                <td className="px-3 py-2">
                  Działanie łagodzące i uspokajające po peelingach i iniekcjach; wspomaga obkurczanie
                  teleangiektazji.
                </td>
              </tr>
              <tr>
                <td className="px-3 py-2 text-foreground">Yellow (żółte)</td>
                <td className="px-3 py-2">570–600</td>
                <td className="px-3 py-2">
                  Anti-aging powierzchniowo-naczyniowy; 595 nm wycisza komórki prozapalne, redukuje
                  erytemę (rosacea, po ablacji), stymuluje wczesny kolagen.
                </td>
              </tr>
              <tr>
                <td className="px-3 py-2 text-foreground">Orange (pomarańczowe)</td>
                <td className="px-3 py-2">590–630</td>
                <td className="px-3 py-2">
                  Przywracanie blasku, rewitalizacja zmatowiałej cery, regulacja odnowy naskórka.
                </td>
              </tr>
              <tr>
                <td className="px-3 py-2 text-foreground">White (białe)</td>
                <td className="px-3 py-2">400–700</td>
                <td className="px-3 py-2">
                  Globalna stymulacja metabolizmu tkankowego, redukcja drobnych zmarszczek, wzrost
                  turn-over komórek.
                </td>
              </tr>
              <tr>
                <td className="px-3 py-2 text-foreground">Red (czerwone)</td>
                <td className="px-3 py-2">630–700</td>
                <td className="px-3 py-2">
                  Królowa PBM (660 nm); poprawa mikrokrążenia i drenażu limfatycznego, wsparcie
                  mitochondriów, ogólne odmłodzenie.
                </td>
              </tr>
              <tr>
                <td className="px-3 py-2 text-foreground">NIR (bliska podczerwień)</td>
                <td className="px-3 py-2">830–870</td>
                <td className="px-3 py-2">
                  Głęboka skóra właściwa, powięź, tkanka tłuszczowa; budowa kolagenu, rotacja dipoli i
                  pozamitochondrialna synteza ATP.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </article>

      <article className="space-y-4">
        <h3 id="triada-stem" className="font-display text-xl text-foreground scroll-mt-24">
          6. Synergia złotego standardu: 595 nm + 660 nm + 870 nm oraz indukcja puli STEM
        </h3>
        <h4 className="font-display text-lg text-foreground/90">6.1. Architektura triady optycznej</h4>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <span className="text-foreground">595 nm (żółto-pomarańczowa)</span> — redukcja śródbłonka
            naczyń włośniczkowych, obkurczenie mikronaczyń uwalniających IL-1 i TNF-α, tłumienie rumienia
            po zabiegach i w rosacea (sub-purpuric anti-inflammatory effect).
          </li>
          <li>
            <span className="text-foreground">660 nm (czerwona)</span> — penetracja całej skóry właściwej,
            stymulacja fibroblastów i ekstramitochondrialnej syntezy ATP poprzez modulację drgań wody
            wokół kompleksów białkowych.
          </li>
          <li>
            <span className="text-foreground">870 nm (NIR)</span> — sięga powięzi i tłuszczu (~4–5 mm),
            kluczowa dla niekoagulacyjnej, masywnej produkcji nowego kolagenu.
          </li>
        </ul>
        <h4 className="font-display text-lg text-foreground/90">6.2. Indukowanie puli komórek STEM</h4>
        <p>
          Triada (zwłaszcza 660 nm + 870 nm) indukuje uśpione dorosłe mezenchymalne komórki macierzyste
          oraz ADSC (Adipose-Derived Stem Cells). Spadek lepkości i wybuch tleno-niezależnego ATP
          wysyłają sygnał ratunkowy: STEM wznawiają proliferację i migrują do warstwy brodawkowatej,
          gdzie pod wpływem 870 nm dedyferencjują się w młode fibroblasty i miofibroblasty. Efekt:
          przebudowa bliznowata i trwałe odmłodzenie rusztowania powięziowego — niemożliwe przy
          klasycznych laserach bez szoku termicznego.
        </p>
      </article>

      <article className="space-y-4">
        <h3 id="rewitalizacja" className="font-display text-xl text-foreground scroll-mt-24">7. Rola HLT w medycynie rewitalizacyjnej</h3>
        <h4 className="font-display text-lg text-foreground/90">7.1. Anti-aging i terapia blizn</h4>
        <p>
          Fotomechaniczna modulacja syntazy ATP wzmaga produkcję kolagenu typu I i cross-linking
          elastyny. Po kilkunastu dniach serii naświetleń pacjent obserwuje wypełnienie tkanek,
          wyostrzenie trójkąta młodości oraz spłycenie atroficznych blizn potrądzikowych.
        </p>
        <h4 className="font-display text-lg text-foreground/90">
          7.2. Redukcja zmian pigmentacyjnych (melazma, dyschromie, PIH)
        </h4>
        <p>
          595 nm i fale dłuższe wygaszają reaktywność melanocytu i przerywają szlak sygnału zapalnego
          keratynocyt → melanocyt. Skóra odzyskuje homeostazę, produkcja melaniny stopniowo wraca do
          normy. W bielactwie (Vitiligo) stymulacja świetlna hamuje autodestrukcję i toruje drogę
          repigmentacji z dna mieszka do warstwy bazalnej.
        </p>
        <h4 className="font-display text-lg text-foreground/90">
          7.3. Resurfacing bez długiej rekonwalescencji
        </h4>
        <p>
          Po laserach CO₂ lub Er:YAG: dzień 0 — 595 nm (likwidacja ostrego odczynu); kolejne dni — 660 nm
          + 870 nm. Reepitelizacja przyspieszona o 50–60 %, kolagen bez bliznowatych nieregularności
          (aktywacja STEM), drastyczne ograniczenie ryzyka przebarwień.
        </p>
        <h4 className="font-display text-lg text-foreground/90">7.4. Przeciwwskazania</h4>
        <div className="overflow-x-auto rounded-lg gold-border">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-card text-foreground">
              <tr>
                <th className="px-3 py-2 font-medium">Kategoria</th>
                <th className="px-3 py-2 font-medium">Stany / schorzenia</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/40">
              <tr>
                <td className="px-3 py-2 text-foreground align-top">Bezwzględne</td>
                <td className="px-3 py-2">
                  Aktywne nowotwory skóry (czerniak, BCC) bez resekcji; nowotwory narządów i czynna
                  immunoterapia w ostatnich 5 latach (ryzyko proliferacji przez ATP). Porfirie, toczeń
                  układowy (LE), padaczka fotogenna (tryby pulsacyjne).
                </td>
              </tr>
              <tr>
                <td className="px-3 py-2 text-foreground align-top">Względne</td>
                <td className="px-3 py-2">
                  Silne fotouczulacze i chemioterapeutyki ogólnoustrojowe (np. niektóre tetracykliny —
                  wymagana czujność i modyfikacja dawek). Aktywne zakażenia w stanach gorączki, ciężka
                  immunosupresja, nieustabilizowane nadczynności gruczołów.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </article>

      <article className="space-y-4">
        <h3 id="dozymetria" className="font-display text-xl text-foreground scroll-mt-24">
          8. Wytyczne zabiegowe — minimalny czas naświetlania
        </h3>
        <p>
          Dawkowanie podlega zasadzie dwufazowej (krzywa Arndta–Schulza / Hormesis): odpowiednia gęstość
          minimalna stymuluje, nadmiar hamuje (bio-inhibicja, fotouszkodzenia wolnorodnikowe). Moc 400 W
          skraca podaż fotonową i daje pewność wywołania sygnału fizykalnego.
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <span className="text-foreground">Destrukcja Malassezia (445 nm)</span> — ok. 3–5 min na pole
            (skóra głowy, klatka piersiowa); precyzja chroni keratynocyty przed nadmiarem ROS.
          </li>
          <li>
            <span className="text-foreground">Redukcja erytemy i rumienia (595 nm)</span> — 8–12 min na
            sektor naczyniowy.
          </li>
          <li>
            <span className="text-foreground">Neokolagenoza i matrix (660 nm + 870 nm NIR)</span> — 15–20
            min; przekroczenie czasu grozi przejściem w bio-inhibicję.
          </li>
        </ul>
      </article>

      <article className="space-y-4">
        <h3 id="konkluzje" className="font-display text-xl text-foreground scroll-mt-24">
          9. Konkluzje eksperckie i zmiana architektury medycyny
        </h3>
        <p>
          Platforma HLT z matrycą 400 W jest jednym z najsilniejszych nieablacyjnych czynników regeneracji
          układowej dla medycyny estetycznej i regeneracyjnej. Trzy filary zmiany paradygmatu:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <span className="text-foreground">Odnowa biologiczna po resurfacingu</span> — ukierunkowany
            ruch dipoli wody międzyfazowej obniża lepkość, napędza wirnik syntazy ATP i uwalnia STEM z
            uśpienia; skrócony czas powrotu do sprawności i natychmiastowe efekty anti-aging bez
            bolesnej ablacji.
          </li>
          <li>
            <span className="text-foreground">Koniec uporczywej farmakoterapii infekcyjnej</span> —
            pasmo 445 nm uruchamia endogenne fotouczulacze (porfiryny, indole) Malassezia i niszczy
            patogen czysto fizykalnie, bez doustnych antymikotyków i bez ryzyka oporności.
          </li>
          <li>
            <span className="text-foreground">Tło wyciszenia i bezpieczeństwo naczyń</span> — 595 nm
            stabilizuje powierzchowne ukrwienie, redukuje erytemę i obrzęk, wspierając homeostazę
            leczonej tkanki.
          </li>
        </ul>
        <p>
          Implementacja HLT LED to nie relaksacyjne opromieniowanie skóry, lecz nieodłączny filar
          stymulacji zjawisk komórkowych — narzędzie nowoczesnej medycyny opartej na fizyce
          fotomedycyny rewitalizacyjnej.
        </p>
      </article>
    </section>
  );
}



const GALLERY_ITEMS: Array<{
  src: string;
  alt: string;
  categories: GalleryCategory[];
  fit: "cover" | "contain";
}> = [
  { src: ledAsset.url, alt: "Lampa LED — widok ogólny", categories: ["device"], fit: "cover" },
  { src: ledRodzajeAsset.url, alt: "Rodzaje światła LED — długości fali i penetracja skóry", categories: ["device", "spectrum"], fit: "cover" },
  { src: ledPortretAsset.url, alt: "Zabieg LED — sesja fototerapii twarzy", categories: ["treatment"], fit: "cover" },
  { src: ledSpektrum3pasmaAsset.url, alt: "Spektrum lampy LED 590 nm, 670 nm, 870 nm", categories: ["spectrum"], fit: "contain" },
  { src: ledSpektrumPelneAsset.url, alt: "Pełne spektrum lampy LED — zakresy długości fal", categories: ["spectrum"], fit: "contain" },
  { src: ledSpektrumPorownanieAsset.url, alt: "Porównanie spektrów świecenia: światło dzienne, żarówka, świetlówka, halogen, LED zimny i ciepły biały", categories: ["spectrum"], fit: "contain" },
];

const FILTERS: Array<{ id: GalleryCategory; label: string }> = [
  { id: "spectrum", label: "Spektra świecenia" },
  { id: "device", label: "Urządzenie" },
  { id: "treatment", label: "Zabieg" },
];

const PRESETS: Array<{ id: string; label: string; categories: GalleryCategory[] }> = [
  { id: "device-spectrum", label: "Urządzenie + Spektra", categories: ["device", "spectrum"] },
  { id: "treatment-spectrum", label: "Zabieg + Spektra", categories: ["treatment", "spectrum"] },
  { id: "only-spectrum", label: "Tylko spektra", categories: ["spectrum"] },
];

function sameSet(a: GalleryCategory[], b: GalleryCategory[]) {
  if (a.length !== b.length) return false;
  return a.every((x) => b.includes(x));
}

type CustomPreset = { id: string; label: string; categories: GalleryCategory[] };
const CUSTOM_PRESETS_KEY = "led-gallery-presets.v1";

function GalleryWithFilters() {
  const [active, setActive] = useState<GalleryCategory[]>([]);
  const [custom, setCustom] = useState<CustomPreset[]>([]);
  const [savingName, setSavingName] = useState("");
  const [showSave, setShowSave] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(CUSTOM_PRESETS_KEY);
      if (raw) setCustom(JSON.parse(raw) as CustomPreset[]);
    } catch {
      /* noop */
    }
  }, []);

  const persist = (next: CustomPreset[]) => {
    setCustom(next);
    try {
      localStorage.setItem(CUSTOM_PRESETS_KEY, JSON.stringify(next));
    } catch {
      /* noop */
    }
  };

  const saveCurrent = () => {
    const label = savingName.trim();
    if (!label || active.length === 0) return;
    const preset: CustomPreset = {
      id: `c-${Date.now()}`,
      label,
      categories: [...active],
    };
    persist([...custom, preset]);
    setSavingName("");
    setShowSave(false);
  };

  const removeCustom = (id: string) => persist(custom.filter((p) => p.id !== id));

  const toggle = (id: GalleryCategory) =>
    setActive((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));


  const items =
    active.length === 0
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((i) => active.every((cat) => i.categories.includes(cat)));

  return (
    <section className="mt-12">
      <div className="mb-4 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-xl sm:text-2xl">Zdjęcia</h2>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtry galerii (wielokrotny wybór)">
            <button
              type="button"
              aria-pressed={active.length === 0}
              onClick={() => setActive([])}
              className={
                "rounded-full px-3 py-1.5 text-sm transition-colors " +
                (active.length === 0
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-transparent text-muted-foreground hover:text-foreground hover:border-primary/50")
              }
            >
              Wszystkie
            </button>
            {FILTERS.map((f) => {
              const isOn = active.includes(f.id);
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={isOn}
                  onClick={() => toggle(f.id)}
                  className={
                    "rounded-full px-3 py-1.5 text-sm transition-colors " +
                    (isOn
                      ? "bg-primary text-primary-foreground"
                      : "border border-border bg-transparent text-muted-foreground hover:text-foreground hover:border-primary/50")
                  }
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Szybkie zestawy filtrów">
          <span className="text-[10px] uppercase tracking-[0.3em] text-primary">Szybkie zestawy</span>
          {PRESETS.map((p) => {
            const isOn = sameSet(active, p.categories);
            return (
              <button
                key={p.id}
                type="button"
                aria-pressed={isOn}
                onClick={() => setActive(isOn ? [] : [...p.categories])}
                className={
                  "rounded-full px-3 py-1.5 text-xs transition-colors " +
                  (isOn
                    ? "bg-primary text-primary-foreground"
                    : "border border-primary/40 bg-transparent text-foreground hover:border-primary")
                }
              >
                {p.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Moje zestawy filtrów">
          <span className="text-[10px] uppercase tracking-[0.3em] text-primary">Moje zestawy</span>
          {custom.length === 0 && (
            <span className="text-xs text-muted-foreground">Brak — zapisz aktualny wybór poniżej.</span>
          )}
          {custom.map((p) => {
            const isOn = sameSet(active, p.categories);
            return (
              <span
                key={p.id}
                className={
                  "inline-flex items-center gap-1 rounded-full pl-3 pr-1 py-1 text-xs transition-colors " +
                  (isOn
                    ? "bg-primary text-primary-foreground"
                    : "border border-primary/40 bg-transparent text-foreground hover:border-primary")
                }
              >
                <button
                  type="button"
                  aria-pressed={isOn}
                  onClick={() => setActive(isOn ? [] : [...p.categories])}
                  className="font-medium"
                  title={`Filtry: ${p.categories.join(", ")}`}
                >
                  {p.label}
                </button>
                <button
                  type="button"
                  onClick={() => removeCustom(p.id)}
                  aria-label={`Usuń zestaw ${p.label}`}
                  className="ml-1 grid h-5 w-5 place-items-center rounded-full text-current hover:bg-background/20"
                >
                  ×
                </button>
              </span>
            );
          })}

          {!showSave ? (
            <button
              type="button"
              onClick={() => setShowSave(true)}
              disabled={active.length === 0}
              className="rounded-full border border-dashed border-primary/50 px-3 py-1.5 text-xs text-primary transition-colors hover:bg-primary/10 disabled:opacity-40 disabled:cursor-not-allowed"
              title={active.length === 0 ? "Najpierw wybierz filtry" : "Zapisz aktualny wybór jako zestaw"}
            >
              + Zapisz aktualny wybór
            </button>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full border border-primary/40 bg-background pl-2 py-0.5">
              <input
                type="text"
                value={savingName}
                onChange={(e) => setSavingName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") saveCurrent();
                  if (e.key === "Escape") {
                    setShowSave(false);
                    setSavingName("");
                  }
                }}
                placeholder="Nazwa zestawu"
                autoFocus
                className="bg-transparent text-xs outline-none placeholder:text-muted-foreground/60 w-36"
              />
              <button
                type="button"
                onClick={saveCurrent}
                disabled={!savingName.trim()}
                className="rounded-full bg-primary px-2 py-1 text-xs text-primary-foreground disabled:opacity-40"
              >
                Zapisz
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowSave(false);
                  setSavingName("");
                }}
                aria-label="Anuluj"
                className="grid h-6 w-6 place-items-center rounded-full text-muted-foreground hover:text-foreground"
              >
                ×
              </button>
            </span>
          )}
        </div>
      </div>


      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {items.map((item) => (
          <div key={item.src} className={"aspect-[4/3] overflow-hidden rounded-lg gold-border " + (item.fit === "contain" ? "bg-white" : "bg-black")}>
            <img
              src={item.src}
              alt={item.alt}
              className={"h-full w-full " + (item.fit === "cover" ? "object-cover" : "object-contain")} loading="lazy" decoding="async"
            />
          </div>
        ))}
      </div>
      {items.length === 0 && (
        <p className="mt-4 text-sm text-muted-foreground">Brak zdjęć pasujących do wybranych filtrów.</p>
      )}
    </section>
  );
}
