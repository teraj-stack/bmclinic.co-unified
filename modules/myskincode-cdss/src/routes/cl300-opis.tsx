import { createFileRoute, Link } from "@tanstack/react-router";
import absorptionSpectrum from "@/assets/cl300/spectrum-pochlaniania.png.asset.json";
import skinPenetration from "@/assets/cl300/skin-penetration-who.jpeg.asset.json";
import fototermoliza from "@/assets/cl300/cl300-fototermoliza.png.asset.json";
import fototermolizaAvif from "@/assets/cl300/cl300-fototermoliza.png.avif.asset.json";
import fototermolizaWebp from "@/assets/cl300/cl300-fototermoliza.png.webp.asset.json";
import { PictureCdn } from "@/components/PictureCdn";
import skinPenetration__avif from "@/assets/cl300/skin-penetration-who.jpeg.avif.asset.json";
import skinPenetration__webp from "@/assets/cl300/skin-penetration-who.jpeg.webp.asset.json";
import absorptionSpectrum__avif from "@/assets/cl300/spectrum-pochlaniania.png.avif.asset.json";
import absorptionSpectrum__webp from "@/assets/cl300/spectrum-pochlaniania.png.webp.asset.json";

export const Route = createFileRoute("/cl300-opis")({
  head: () => ({
    meta: [
      { title: "CL300 — Architektura nowoczesnej rewitalizacji skóry | Bujok Medical" },
      {
        name: "description",
        content:
          "Kompleksowa analiza platformy CL300 (755 nm Aleksandryt + 1064 nm Nd:YAG, 5000 W) — fizyka, biofizyka, protokoły anti-aging, melasma, naczynia, epilacja, onychomikoza, ROI kliniki.",
      },
      { property: "og:title", content: "CL300 — Architektura nowoczesnej rewitalizacji skóry" },
      {
        property: "og:description",
        content:
          "Dwufalowa platforma 755/1064 nm o mocy 5000 W i impulsie 0,1 ms — fundament zabiegów zero-downtime w nowoczesnej medycynie estetycznej.",
      },
      { property: "og:url", content: "https://myskincode.dev/cl300-opis" },
      { property: "og:type", content: "article" },
    ],
    links: [{ rel: "canonical", href: "https://myskincode.dev/cl300-opis" }],
  }),
  component: CL300OpisPage,
});

/* =========================================================================
   Komponenty pomocnicze
   ========================================================================= */

function Section({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-14 sm:mt-20">
      {eyebrow && (
        <span className="text-[10px] uppercase tracking-[0.4em] text-primary sm:text-[11px]">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-3 text-2xl font-light gold-gradient sm:text-3xl md:text-4xl">{title}</h2>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
        {children}
      </div>
    </section>
  );
}

function Sub({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-8">
      <h3 className="text-lg font-medium text-foreground sm:text-xl">{title}</h3>
      <div className="mt-3 space-y-4">{children}</div>
    </div>
  );
}

function Stat({
  value,
  label,
  hint,
  accent = false,
}: {
  value: string;
  label: string;
  hint?: string;
  accent?: boolean;
}) {
  return (
    <div
      className={`rounded-lg border p-4 ${
        accent ? "border-primary/40 bg-primary/5" : "border-border bg-card"
      }`}
    >
      <div
        className={`text-[10px] uppercase tracking-widest ${
          accent ? "text-primary" : "text-muted-foreground"
        }`}
      >
        {label}
      </div>
      <div
        className={`mt-2 font-display text-2xl sm:text-3xl ${
          accent ? "text-primary" : "text-foreground"
        }`}
      >
        {value}
      </div>
      {hint && <div className="mt-1 text-xs text-muted-foreground">{hint}</div>}
    </div>
  );
}

function Callout({
  kind = "info",
  title,
  children,
}: {
  kind?: "info" | "warn" | "tip";
  title: string;
  children: React.ReactNode;
}) {
  const color =
    kind === "warn"
      ? "border-destructive/40 bg-destructive/5"
      : kind === "tip"
        ? "border-primary/40 bg-primary/5"
        : "border-border bg-card";
  return (
    <div className={`mt-6 rounded-lg border p-4 sm:p-5 ${color}`}>
      <div className="text-[10px] uppercase tracking-widest text-primary">{title}</div>
      <div className="mt-2 text-sm text-foreground sm:text-base">{children}</div>
    </div>
  );
}

/* =========================================================================
   Wizualizacje SVG
   ========================================================================= */

/** Penetracja długości fali w skórze */
function PenetrationDiagram() {
  return (
    <>
      <figure className="mt-6 overflow-hidden rounded-xl border border-border bg-card p-4">
        <PictureCdn
          fallback={fototermoliza}
          avif={fototermolizaAvif}
          webp={fototermolizaWebp}
          alt="Wielowarstwowa fototermoliza: przekrój działania fal 755 nm aleksandrytowej i 1064 nm Nd:YAG na naskórek, melaninę, mieszek włosowy, kolagen i naczynia krwionośne."
          className="h-auto w-full rounded-lg bg-white"
        />
        <figcaption className="mt-3 text-xs text-muted-foreground">
          Platforma CL300 pozwala na symultaniczną lub kaskadową przebudowę tkankową. Krótsza fala
          <strong className="text-foreground"> 755 nm aleksandrytowa</strong> wyłapuje skupiska
          melaniny w płytkich powłokach naskórka. Fala
          <strong className="text-foreground"> 1064 nm Nd:YAG</strong> omija barierę pigmentacyjną,
          docierając na głębokość nawet 4 mm do łożysk naczyń krwionośnych oraz matrycy kolagenowej.
        </figcaption>
      </figure>
    <figure className="mt-6 overflow-hidden rounded-xl border border-border bg-card p-4">
      <PictureCdn
        fallback={skinPenetration}
        avif={skinPenetration__avif}
        webp={skinPenetration__webp}
        alt="Procent promieniowania docierający do kolejnych warstw skóry (stratum corneum, stratum malpighi, derma, subcutis) w funkcji długości fali 200–10 600 nm. Źródło: WHO 1982."
        className="h-auto w-full rounded-lg bg-white"
      />
      <figcaption className="mt-3 text-xs text-muted-foreground">
        Procent promieniowania docierający do poszczególnych warstw skóry w zależności od długości fali (źródło: WHO 1982).
        W oknie terapeutycznym CL300 — <strong className="text-foreground">755 nm</strong> i
        <strong className="text-foreground"> 1064 nm</strong> — transmisja do skóry właściwej jest najwyższa (65 %),
        co przekłada się na efektywne dotarcie energii do mieszka włosowego i naczyń skóry właściwej przy ograniczonej absorpcji w naskórku.
      </figcaption>
    </figure>
    </>
  );
}

/** Wykres TRT (czas relaksacji termicznej) */
function TRTChart() {
  const items = [
    { label: "Melanosom", value: "1 µs", bar: 5 },
    { label: "Melanocyt (CL300 0,1 ms)", value: "0,1 ms", bar: 18, highlight: true },
    { label: "Mikronaczynia", value: "0,5–2 ms", bar: 26 },
    { label: "Małe naczynia", value: "5–25 ms", bar: 50 },
    { label: "Mieszek włosowy", value: "40–100 ms", bar: 80 },
    { label: "Żyła kończyn 1–3 mm", value: ">100 ms", bar: 100 },
  ];
  return (
    <figure className="mt-6 rounded-xl border border-border bg-card p-4 sm:p-5">
      <div className="text-[10px] uppercase tracking-widest text-primary">
        Czas relaksacji termicznej (TRT) — skala porównawcza
      </div>
      <div className="mt-4 space-y-3">
        {items.map((it) => (
          <div key={it.label} className="flex items-center gap-3">
            <div className="w-44 shrink-0 text-xs text-foreground sm:text-sm">{it.label}</div>
            <div className="relative h-3 flex-1 overflow-hidden rounded-full bg-muted">
              <div
                className={`h-full rounded-full ${
                  it.highlight ? "bg-primary" : "bg-foreground/40"
                }`}
                style={{ width: `${it.bar}%` }}
              />
            </div>
            <div
              className={`w-20 text-right text-xs ${
                it.highlight ? "font-medium text-primary" : "text-muted-foreground"
              }`}
            >
              {it.value}
            </div>
          </div>
        ))}
      </div>
      <figcaption className="mt-4 text-xs text-muted-foreground">
        Impuls 0,1 ms CL300 trafia dokładnie w TRT melanocytu — złoty środek neokolagenezy.
      </figcaption>
    </figure>
  );
}

/** Porównanie reżimów impulsu */
function PulseRegimeChart() {
  const items = [
    { label: "Q-Switched", value: "< 100 ns", note: "Fotomechanika (LIOB) — tatuaże, plamy" },
    { label: "Pikosekundowy", value: "~ 500 ps", note: "Fala uderzeniowa — łamanie pigmentu" },
    {
      label: "CL300 submilisekundowy",
      value: "0,1 ms",
      note: "Sterowana neokolageneza — zero downtime",
      highlight: true,
    },
    { label: "Klasyczny długi impuls", value: "10–100 ms", note: "Epilacja, duże naczynia" },
  ];
  return (
    <figure className="mt-6 rounded-xl border border-border bg-card p-4 sm:p-5">
      <div className="text-[10px] uppercase tracking-widest text-primary">
        Reżimy emisji laserowej — okno terapeutyczne
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {items.map((it) => (
          <div
            key={it.label}
            className={`rounded-lg border p-3 ${
              it.highlight ? "border-primary/50 bg-primary/5" : "border-border bg-background/40"
            }`}
          >
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-sm font-medium text-foreground">{it.label}</span>
              <span
                className={`font-display text-base ${
                  it.highlight ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {it.value}
              </span>
            </div>
            <div className="mt-1 text-xs text-muted-foreground">{it.note}</div>
          </div>
        ))}
      </div>
    </figure>
  );
}

/** Kaskada neokolagenezy — diagram strzałkowy */
function NeocollagenesisCascade() {
  const steps = [
    {
      n: "01",
      title: "Impuls 0,1 ms",
      body: "Submilisekundowy depozyt energii podnosi temperaturę skóry właściwej do 40–42 °C.",
    },
    {
      n: "02",
      title: "Szok cieplny (HSP70)",
      body: "Białka szoku cieplnego mobilizują fibroblasty do naprawy i odbudowy.",
    },
    {
      n: "03",
      title: "Cytokiny TGF-β ↑ · IL-8 ↓",
      body: "Reakcja prozapalna wygasa, środowisko regeneracyjne aktywne.",
    },
    {
      n: "04",
      title: "Synteza kolagenu I / III",
      body: "Neokolageneza i neoelastogeneza — nowa siatka strukturalna skóry.",
    },
    {
      n: "05",
      title: "Remodeling przez makrofagi",
      body: "Stara, glikowana tkanka usunięta. Skóra napięta, jędrna, gładka.",
    },
  ];
  return (
    <div className="mt-6 grid gap-3 sm:grid-cols-5">
      {steps.map((s, i) => (
        <div
          key={s.n}
          className="relative rounded-lg border border-border bg-card p-4"
        >
          <div className="font-display text-xs text-primary">{s.n}</div>
          <div className="mt-1 text-sm font-medium text-foreground">{s.title}</div>
          <div className="mt-2 text-xs leading-relaxed text-muted-foreground">{s.body}</div>
          {i < steps.length - 1 && (
            <div className="absolute -right-2 top-1/2 hidden h-px w-4 bg-primary/40 sm:block" />
          )}
        </div>
      ))}
    </div>
  );
}

/** Wykres ROI — porównanie standard 2000 W vs CL300 5000 W */
function ROIChart() {
  return (
    <figure className="mt-6 rounded-xl border border-border bg-card p-4 sm:p-5">
      <div className="text-[10px] uppercase tracking-widest text-primary">
        Efektywność kliniczna — pacjenci / dzień (8 h pracy)
      </div>
      <svg viewBox="0 0 600 240" className="mt-4 h-auto w-full" role="img" aria-label="ROI standard vs CL300">
        {/* osie */}
        <line x1="60" y1="20" x2="60" y2="200" stroke="currentColor" strokeOpacity="0.2" />
        <line x1="60" y1="200" x2="580" y2="200" stroke="currentColor" strokeOpacity="0.2" />

        {/* siatka */}
        {[0, 5, 10, 15, 20, 25].map((v) => {
          const y = 200 - (v / 25) * 170;
          return (
            <g key={v}>
              <line x1="60" y1={y} x2="580" y2={y} stroke="currentColor" strokeOpacity="0.08" />
              <text x="50" y={y + 4} fontSize="10" textAnchor="end" fill="currentColor" opacity="0.6">
                {v}
              </text>
            </g>
          );
        })}

        {/* słupek standard 10 pacjentów */}
        <rect x="140" y={200 - (10 / 25) * 170} width="120" height={(10 / 25) * 170} fill="hsl(var(--muted-foreground))" opacity="0.5" />
        <text x="200" y="220" fontSize="12" textAnchor="middle" fill="currentColor">Standard 2000 W</text>
        <text x="200" y={200 - (10 / 25) * 170 - 8} fontSize="14" textAnchor="middle" fill="currentColor" fontWeight="600">
          10 / dzień
        </text>

        {/* słupek CL300 22 pacjentów */}
        <rect x="340" y={200 - (22 / 25) * 170} width="120" height={(22 / 25) * 170} fill="hsl(var(--primary))" />
        <text x="400" y="220" fontSize="12" textAnchor="middle" fill="currentColor">CL300 5000 W</text>
        <text x="400" y={200 - (22 / 25) * 170 - 8} fontSize="14" textAnchor="middle" fill="hsl(var(--primary))" fontWeight="700">
          22 / dzień
        </text>

        {/* strzałka wzrostu */}
        <text x="520" y="100" fontSize="22" fill="hsl(var(--primary))" fontWeight="700" textAnchor="middle">
          +120%
        </text>
        <text x="520" y="118" fontSize="10" fill="currentColor" opacity="0.7" textAnchor="middle">
          przerobu kliniki
        </text>
      </svg>
      <figcaption className="mt-3 text-xs text-muted-foreground">
        Zabieg skrócony z 45 do 20 minut przy braku rekonwalescencji = wzrost LTV pacjenta i marży kliniki.
      </figcaption>
    </figure>
  );
}

/** Krzywa absorpcji chromoforów */
function AbsorptionChart() {
  // uproszczona wizualizacja
  return (
    <figure className="mt-6 rounded-xl border border-border bg-card p-4 sm:p-5">
      <div className="text-[10px] uppercase tracking-widest text-primary">
        Powinowactwo długości fali do chromoforów
      </div>
      <PictureCdn
        fallback={absorptionSpectrum}
        avif={absorptionSpectrum__avif}
        webp={absorptionSpectrum__webp}
        alt="Spektrum absorpcji chromoforów skóry (melanina, hemoglobina, woda, adenina) w zakresie 100–10000 nm z zaznaczonymi liniami laserów medycznych (ArF, KrF, XeCl, Ar⁺, He-Ne, Ga-As, Nd:YAG, CO₂)."
        className="mt-4 h-auto w-full rounded-lg bg-white"
      />
      <figcaption className="mt-3 text-xs text-muted-foreground">
        Molowy współczynnik absorpcji ε [10³ l/(mol·cm)] w funkcji długości fali. CL300 wykorzystuje
        linie <strong className="text-foreground">755 nm (Aleksandryt)</strong> oraz
        <strong className="text-foreground"> 1064 nm (Nd:YAG)</strong> — w oknie terapeutycznym,
        gdzie absorpcja melaniny opada wykładniczo, hemoglobina ma drugorzędowy pik (~970 nm),
        a woda pozostaje względnie przezroczysta.
      </figcaption>
    </figure>
  );
}

/** Schemat power budget */
function PowerBudgetDiagram() {
  return (
    <figure className="mt-6 rounded-xl border border-border bg-card p-4 sm:p-5">
      <div className="text-[10px] uppercase tracking-widest text-primary">
        Architektura mocy — dlaczego 5000 W ma znaczenie
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {[
          { t: "Moduły IGBT Infineon", v: "Niemcy", d: "Stabilna dekompresja energii — prostokątny impuls." },
          { t: "Bank kondensatorów", v: "88 000 µF", d: "4 × 22 000 µF — zapas energii dla wysokiej częstotliwości." },
          { t: "Moc szczytowa", v: "5000 W", d: "Duża plamka 24 mm bez utraty fluencji terapeutycznej." },
        ].map((b) => (
          <div key={b.t} className="rounded-lg border border-border bg-background/40 p-3">
            <div className="text-xs uppercase tracking-widest text-muted-foreground">{b.t}</div>
            <div className="mt-1 font-display text-xl text-primary">{b.v}</div>
            <div className="mt-2 text-xs leading-relaxed text-muted-foreground">{b.d}</div>
          </div>
        ))}
      </div>
    </figure>
  );
}

/* =========================================================================
   Strona
   ========================================================================= */

function CL300OpisPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-8 pb-28 sm:px-6 sm:py-12">
      <Link to="/cl300" className="text-xs text-muted-foreground hover:text-primary">
        ← Powrót do CL300
      </Link>

      {/* HERO */}
      <header className="mt-6 sm:mt-8">
        <span className="text-[10px] uppercase tracking-[0.4em] text-primary sm:text-[11px]">
          Raport ekspercki · Medycyna regeneracyjna &amp; anti-aging
        </span>
        <h1 className="mt-4 text-3xl font-light gold-gradient sm:text-4xl md:text-5xl">
          Architektura nowoczesnej rewitalizacji skóry — platforma CL300
        </h1>
        <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Współczesna medycyna estetyczna ewoluuje z wysoce inwazyjnych procedur ablacyjnych
          w stronę precyzyjnych terapii nieablacyjnych. Pacjent oczekuje radykalnej poprawy
          jakości, napięcia i kolorytu skóry — ale stanowczo odrzuca wyłączenie z codziennej
          aktywności. Odpowiedzią inżynierii biomedycznej jest dwufalowa platforma CL300:
          <strong className="text-foreground"> 755 nm Aleksandryt + 1064 nm Nd:YAG </strong>
          z generatorem o mocy szczytowej <strong className="text-foreground">5000 W</strong>{" "}
          i impulsem submilisekundowym <strong className="text-foreground">0,1 ms</strong>.
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-4">
          <Stat value="755 / 1064" label="długości fali [nm]" hint="Alex + Nd:YAG" accent />
          <Stat value="5000 W" label="moc szczytowa" hint="IGBT Infineon" />
          <Stat value="0,1 ms" label="impuls" hint="TRT melanocytu" accent />
          <Stat value="24 mm" label="plamka" hint="kolumna fotonów" />
        </div>
      </header>

      {/* ROZDZIAŁ 1 */}
      <Section eyebrow="Rozdział 1" title="Fizyka i biofizyka platformy CL300">
        <p>
          Skuteczność zabiegu laserowego definiują trzy parametry: długość fali (głębokość
          penetracji i powinowactwo do chromoforów), gęstość energii (fluencja) oraz czas
          impulsu. CL300 łączy te zmienne w jednym, wszechstronnym systemie obejmującym
          pełne spektrum fototypów I–VI.
        </p>

        <Sub title="1.1. Podwójna długość fali — synergia 755 nm i 1064 nm">
          <p>
            <strong className="text-foreground">755 nm (Aleksandryt, Cr³⁺:BeAl₂O₄)</strong> —
            wysoki współczynnik absorpcji przez melaninę. Pierwszoplanowe, bezkonkurencyjne
            narzędzie do leczenia powierzchownych zmian barwnikowych (plamy soczewicowate,
            piegi, rogowacenie słoneczne) u fototypów I–III. Płytka penetracja optyczna
            koncentruje energię w naskórku i górnej warstwie brodawkowatej.
          </p>
          <p>
            <strong className="text-foreground">1064 nm (Nd:YAG, Nd:Y₃Al₅O₁₂)</strong> —
            wnika do 3–4 mm, omijając płytsze struktury. Niskie powinowactwo do melaniny
            naskórkowej radykalnie zwiększa bezpieczeństwo na fototypach IV–VI i skórze
            opalonej. Chromoforami są hemoglobina/oksyhemoglobina w głębokich naczyniach
            oraz woda śródmiąższowa — fundament zabiegów anti-aging.
          </p>
          <PenetrationDiagram />
          <AbsorptionChart />
        </Sub>

        <Sub title="1.2. Architektura mocy — 5000 W jako warunek skuteczności">
          <p>
            Moc szczytowa 5000 W to nie marketing, lecz fundament kliniczny. Konwencjonalne
            lasery 1500–3000 W muszą zmniejszać plamkę, aby zachować terapeutyczną fluencję.
            CL300 — dzięki modułom IGBT Infineon i bankowi kondensatorów 88 000 µF
            (4 × 22 000) — utrzymuje stabilny prostokątny impuls nawet przy plamce 24 mm,
            częstotliwości do 10 Hz i ultrakrótkim profilu 0,1 ms.
          </p>
          <PowerBudgetDiagram />
          <p>
            Duża plamka tworzy kolumnę gęstych fotonów. Środek kolumny działa jak izolator
            dla rozpraszania bocznego, „wpychając" jednorodny strumień światła w głąb
            warstwy siateczkowatej — to umożliwia bezpieczną głęboką stymulację cieplną
            bez przegrzewania naskórka.
          </p>
        </Sub>
      </Section>

      {/* ROZDZIAŁ 2 */}
      <Section
        eyebrow="Rozdział 2"
        title="Impuls 0,1 ms — złoty środek fototermolizy"
      >
        <p>
          Zgodnie z teorią selektywnej fototermolizy (Anderson &amp; Parrish, 1983) czas
          impulsu powinien być równy lub krótszy niż czas relaksacji termicznej (TRT)
          tkanki docelowej. TRT pojedynczego melanocytu wynosi ≈ 0,1 ms — dokładnie tyle,
          ile trwa precyzyjny impuls CL300.
        </p>

        <TRTChart />
        <PulseRegimeChart />

        <p className="mt-6">
          Klasyczne lasery długoimpulsowe (10–100 ms) świetnie destruują masywne mieszki
          włosowe i duże naczynia, ale powodują dyfuzję ciepła do tkanek sąsiadujących —
          ryzyko oparzeń, bólu i przebarwień pozapalnych (PIH). Lasery Q-switched i
          pikosekundowe operują na efekcie fotomechanicznym (LIOB) — doskonałe dla
          tatuaży, słabe dla termicznej neokolagenezy.
        </p>
        <p>
          Impuls 0,1 ms CL300 wypełnia tę lukę: deponuje energię w okienku czasowym
          melanocytów i drobnych kapilar, podnosi bazową temperaturę skóry właściwej do
          40–42 °C, prowokuje wydzielanie białek szoku cieplnego HSP70 i pełną kaskadę
          neokolagenezy — bez okresu rekonwalescencji („zero downtime", lunch-time
          procedure).
        </p>
      </Section>

      {/* ROZDZIAŁ 3 */}
      <Section eyebrow="Rozdział 3" title="Protokoły anti-aging i przebudowa strukturalna">
        <Sub title="3.1. Neokolageneza sterowana kaskadowo (Laser Genesis)">
          <p>
            Sekwencyjne, kumulatywne depozyty ciepła w brodawkowatej i górnej
            siateczkowatej warstwie skóry właściwej. Submilisekundowe impulsy (0,1–0,3 ms)
            podawane z częstotliwością 5–10 Hz „kąpią" fibroblasty w energii termicznej.
            Stara, glikowana lub uszkodzona UV tkanka elastyczna ulega remodelingowi
            przez makrofagi, tworząc nową, gęstą siatkę kolagenu I/III.
          </p>
          <NeocollagenesisCascade />
        </Sub>

        <Sub title="3.2. Zwężanie porów i kontrola sebum">
          <p>
            Przenikliwy Nd:YAG 1064 nm z impulsem 0,1 ms termicznie obkurcza tkankę wokół
            mieszka łojowego, mechanicznie ściągając poszerzone ujścia porów. Jednocześnie
            redukuje aktywność gruczołów łojowych — efekt szczególnie ceniony w łojotoku
            i mikrozapalnym trądziku różowatym. Cera staje się ujednolicona, o wyrównanym
            i zdrowym odcieniu.
          </p>
        </Sub>

        <Callout kind="tip" title="Protokół kliniczny — Laser Genesis CL300">
          Plamka 10–12 mm · fluencja niska–średnia · 5–10 Hz · 2–3 przejścia z lekkim
          overlapem · cel termiczny 40–42 °C w siateczkowatej · seria 4–6 zabiegów co 3–4
          tygodnie · po zabiegu SPF 50+.
        </Callout>
      </Section>

      {/* ROZDZIAŁ 4 */}
      <Section eyebrow="Rozdział 4" title="Inteligentne zarządzanie przebarwieniami">
        <Sub title="4.1. Aleksandryt 755 nm — precyzja naskórkowa">
          <p>
            Piegi, plamy soczewicowate, powierzchowne ogniska melasmy — 755 nm wybiórczo
            wychwytuje melaninę bez naruszania hemoglobiny. Krótki impuls (do 0,1 ms)
            kruszy melanosomy zanim ciepło zdąży rozprzestrzenić się do otaczających
            tkanek. Skuteczność rozjaśniania ~81% vs ~62% dla IPL.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <Stat value="~81%" label="redukcja plam — CL300" accent />
            <Stat value="~62%" label="redukcja plam — IPL" />
          </div>
        </Sub>

        <Sub title="4.2. Dual Toning — melasma, ostuda, PIH">
          <p>
            Melasma to złożone zaburzenie z komponentą zapalną (mastocyty), naczyniową
            (VEGF) i pigmentową. Agresywne nano-/pikosekundy często powodują „rebound
            hyperpigmentation". CL300 w trybie quasi-submilisekundowym Nd:YAG łagodnie
            normalizuje środowisko, redukuje cytokiny zapalne i buduje gęstą barierę
            kolagenową wokół ognisk — bez ryzyka nawrotu.
          </p>
        </Sub>
      </Section>

      {/* ROZDZIAŁ 5 */}
      <Section eyebrow="Rozdział 5" title="Medycyna naczyniowa — od mikronaczyń po żylaki nóg">
        <Sub title="5.1. Trądzik różowaty i drobne teleangiektazje (1–3 ms)">
          <p>
            Najcieńsze kapilary na nozdrzach, czole i policzkach mają TRT rzędu
            mikrosekund–pojedynczych ms. Klasyczne impulsy 20–40 ms powodują wyłącznie
            dyfuzję ciepła i oparzenia. Krótkie impulsy 1–3 ms koagulują naczynie bez
            purpury i wybroczyn. Dodatkowo CL300 hamuje angiogenezę, ograniczając
            nawroty rumienia. Re-zabieg co 6–8 tygodni.
          </p>
        </Sub>

        <Sub title="5.2. Żylaki nóg do 3 mm — Nd:YAG 30–50 ms">
          <p>
            Dla grubych pni żylnych długi impuls 1064 nm generuje gęsty depozyt ciepła
            powodujący kolaps naczynia. Alternatywa dla skleroterapii u pacjentów
            z igłofobią — bez ran chirurgicznych, z dokumentowaną skutecznością na
            grupach ≥ 100 pacjentów po 6 miesiącach.
          </p>
        </Sub>

        <Callout kind="warn" title="Bezpieczeństwo">
          Nigdy nie strzelaj w obrębie kostnej krawędzi oczodołu. Przed zabiegiem żylaków
          kończyn — diagnostyka naczyniowa wykluczająca refluks żył głębokich.
        </Callout>
      </Section>

      {/* ROZDZIAŁ 6 */}
      <Section eyebrow="Rozdział 6" title="Epilacja na wszystkich fototypach (I–VI)">
        <div className="overflow-hidden rounded-xl border border-border">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted/40 text-xs uppercase tracking-widest text-muted-foreground">
              <tr>
                <th className="px-3 py-2">Fototyp</th>
                <th className="px-3 py-2">Długość fali</th>
                <th className="px-3 py-2">Impuls</th>
                <th className="px-3 py-2">Mechanizm</th>
              </tr>
            </thead>
            <tbody className="text-foreground">
              <tr className="border-t border-border">
                <td className="px-3 py-3">I–III</td>
                <td className="px-3 py-3">Aleksandryt 755 nm</td>
                <td className="px-3 py-3">3–20 ms</td>
                <td className="px-3 py-3 text-muted-foreground">Maks. absorpcja melaniny mieszkowej</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-3">IV–VI / skóra opalona</td>
                <td className="px-3 py-3">Nd:YAG 1064 nm</td>
                <td className="px-3 py-3">20–50 ms</td>
                <td className="px-3 py-3 text-muted-foreground">Omija pułapkę naskórkową, niszczy macierz</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-3">Meszek (vellus)</td>
                <td className="px-3 py-3">Aleksandryt 755 nm</td>
                <td className="px-3 py-3">2–10 ms</td>
                <td className="px-3 py-3 text-muted-foreground">Przewaga nad diodami 808 nm</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4">
          Plamka 24 mm + 5000 W szczytu = skrócenie sesji o 40–50% względem starszych
          urządzeń, redukcja overlap failure i większy przerób pacjentów.
        </p>
      </Section>

      {/* ROZDZIAŁ 7 */}
      <Section eyebrow="Rozdział 7" title="Onychomikoza i naczyniaki — alternatywa dla chirurgii">
        <p>
          Głęboki Nd:YAG 1064 nm penetruje rogową płytkę paznokcia i podgrzewa miazgę
          ponad 50 °C, letalnie denaturując dermatofity (Trichophyton rubrum) bez
          chirurgicznego łuszczenia. Alternatywa dla hepatotoksycznej terbinafiny
          i itrakonazolu — szczególnie u diabetyków.
        </p>
        <p>
          Łagodne naczyniaki (haemangioma benign, rubinowe) ulegają koagulacji bez
          ryzyka bliznowacenia — bezpiecznie u dzieci i w pobliżu newralgicznych stref.
        </p>
      </Section>

      {/* ROZDZIAŁ 8 */}
      <Section eyebrow="Rozdział 8" title="Ekonomia kliniki — ROI i zero downtime">
        <ROIChart />
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <Stat value="−55%" label="czas zabiegu" hint="20 min vs 45 min" />
          <Stat value="+120%" label="przerób pacjentów" hint="22 vs 10 / dzień" accent />
          <Stat value="0 dni" label="rekonwalescencja" hint="lunch-time procedure" />
        </div>
        <p className="mt-6">
          Brak jednorazowych kartridży, hermetyczny obwód chłodzenia wodą dejonizowaną,
          trwałe ramię światłowodowe. Minimalne koszty eksploatacji + wzrost LTV pacjenta
          = bezkonkurencyjny model biznesowy nowoczesnej kliniki.
        </p>
      </Section>

      {/* ROZDZIAŁ 9 */}
      <Section eyebrow="Rozdział 9" title="Bezpieczeństwo i przeciwwskazania">
        <p>
          Panel dotykowy 15,6", alarm przepływu wody („water flow alarm"), blokada
          spustu &gt; 1 s, obowiązkowe gogle ochronne. Strefy wykluczone — okolica
          oczodołowa wewnątrz krawędzi kostnej.
        </p>
        <Callout kind="warn" title="Bezwzględne przeciwwskazania">
          <ul className="ml-5 mt-2 list-disc space-y-1.5 text-sm">
            <li>Aktywna opryszczka (HSV), ropne stany bakteryjne w polu zabiegu.</li>
            <li>Choroby autoimmunologiczne fotouczulające (toczeń, pellagra), porfirie.</li>
            <li>Ciąża i okres karmienia.</li>
            <li>Izotretinoina — odstęp 6 miesięcy.</li>
            <li>Świeża opalenizna (UV/solarium) — odstęp 1–4 tygodnie.</li>
          </ul>
        </Callout>
      </Section>

      {/* KONKLUZJA */}
      <Section eyebrow="Konkluzja" title="Rekomendacja dla medycyny regeneracyjnej i anti-aging">
        <p>
          CL300 to kompleksowy system: 755 nm Aleksandryt + 1064 nm Nd:YAG + 5000 W,
          z impulsem 0,1 ms otwierającym dostęp do neokolagenezy bez rekonwalescencji.
          Deklasuje starsze platformy w terapii melasmy, naczyń twarzy, fotoodmładzania,
          epilacji na fototypach IV–VI oraz onychomikozy. Stanowi jedno z najmocniejszych
          narzędzi nowoczesnej medycyny estetycznej, łączące skuteczność kliniczną
          z atrakcyjnym profilem ekonomicznym dla kliniki.
        </p>
      </Section>

      <Section eyebrow="Klastry wiedzy" title="Huby tematyczne Nd:YAG 1064 nm">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { to: "/wiedza/nd-yag-technologia" as const, label: "Technologia 1064 nm", desc: "Fizyka, penetracja, TRT i impuls 0,1 ms." },
            { to: "/wiedza/nd-yag-melasma" as const, label: "Melasma (Dual Toning)", desc: "Komponenta naczyniowa i kontrola PIH." },
            { to: "/wiedza/nd-yag-naczynka" as const, label: "Naczynka i rumień", desc: "Twarz 1–3 ms, żyły kończyn 10–30 ms." },
            { to: "/wiedza/nd-yag-parametry" as const, label: "Parametry CL300", desc: "Impuls, plamka 3–24 mm, fluencja i fototypy." },
            { to: "/wiedza/nd-yag-porownanie" as const, label: "Porównanie z konkurencją", desc: "CL300 vs 755 nm, IPL, KTP/PDL." },
            { to: "/wiedza/cl300-depilacja-ciemnych-fototypow" as const, label: "CL300: depilacja IV–VI", desc: "Bezpieczna epilacja ciemnych fototypów 1064 nm." },
            { to: "/wiedza/cl300-ustawienia-parametrow" as const, label: "CL300: ustawienia parametrów", desc: "Dobór 755/1064 nm, plamek i punktów końcowych." },
            { to: "/wiedza/cl300-vs-gentlemax-pro" as const, label: "CL300 vs GentleMax Pro", desc: "Porównanie obu platform 755/1064 nm." },
            { to: "/wiedza/cl300-laser-na-przebarwienia-melasma" as const, label: "CL300: przebarwienia i melasma", desc: "Laser Nd:YAG 1064 nm i 755 nm na melasmę oraz PIH." },
          ].map((hub) => (
            <Link
              key={hub.to}
              to={hub.to}
              className="rounded-xl border border-border bg-card p-4 transition hover:border-primary/50"
            >
              <div className="text-sm font-medium text-foreground">{hub.label} →</div>
              <p className="mt-1 text-xs text-muted-foreground">{hub.desc}</p>
            </Link>
          ))}
        </div>
      </Section>

      <div className="mt-12 flex flex-wrap gap-3 sm:mt-16">
        <Link
          to="/cl300"
          className="inline-flex items-center gap-2 rounded-lg border border-primary bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
        >
          ← Powrót do podpowiedzi CL300
        </Link>
      </div>
    </main>
  );
}
