import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";

// Bump FILTERS_DATA_VERSION whenever the filter schema lub zestaw chipów
// (fenotypy / urządzenia) zmienia się w sposób niezgodny wstecz — wszystkie
// zapisane filtry zostaną wtedy automatycznie zresetowane przy najbliższym
// odczycie, bez konieczności ręcznego czyszczenia localStorage przez użytkownika.
const FILTERS_STORAGE_KEY = "msc:filters";
const FILTERS_DATA_VERSION = 2;
type StoredFilters = { query: string; selectedPhenotypes: string[]; selectedDevices: string[] };
type StoredFiltersEnvelope = { v: number } & StoredFilters;
const EMPTY_FILTERS: StoredFilters = { query: "", selectedPhenotypes: [], selectedDevices: [] };

type ReadStoredFiltersResult = { filters: StoredFilters; autoReset: boolean };

function readStoredFilters(): ReadStoredFiltersResult {
  if (typeof window === "undefined") return { filters: EMPTY_FILTERS, autoReset: false };
  try {
    // Posprzątaj po starym kluczu z poprzedniej wersji formatu (msc:filters:v1).
    try { window.localStorage.removeItem("msc:filters:v1"); } catch { /* ignore */ }
    const raw = window.localStorage.getItem(FILTERS_STORAGE_KEY);
    if (!raw) return { filters: EMPTY_FILTERS, autoReset: false };
    const parsed = JSON.parse(raw) as Partial<StoredFiltersEnvelope> | null;
    if (!parsed || typeof parsed !== "object") return { filters: EMPTY_FILTERS, autoReset: false };
    if (parsed.v !== FILTERS_DATA_VERSION) {
      // Wersja danych się zmieniła — wyczyść i wymuś reset.
      try { window.localStorage.removeItem(FILTERS_STORAGE_KEY); } catch { /* ignore */ }
      return { filters: EMPTY_FILTERS, autoReset: true };
    }
    return {
      filters: {
        query: typeof parsed.query === "string" ? parsed.query : "",
        selectedPhenotypes: Array.isArray(parsed.selectedPhenotypes)
          ? parsed.selectedPhenotypes.filter((x): x is string => typeof x === "string")
          : [],
        selectedDevices: Array.isArray(parsed.selectedDevices)
          ? parsed.selectedDevices.filter((x): x is string => typeof x === "string")
          : [],
      },
      autoReset: false,
    };
  } catch {
    return { filters: EMPTY_FILTERS, autoReset: false };
  }
}

function writeStoredFilters(filters: StoredFilters): void {
  if (typeof window === "undefined") return;
  try {
    const envelope: StoredFiltersEnvelope = { v: FILTERS_DATA_VERSION, ...filters };
    window.localStorage.setItem(FILTERS_STORAGE_KEY, JSON.stringify(envelope));
  } catch {
    /* quota / private mode — ignore */
  }
}
import { MscGenerator } from "@/components/MscGenerator";
import { MscImportantBanner } from "@/components/MscImportantBanner";
import bujokLogoAsset from "@/assets/bujok-logo.webp.asset.json";
import { useDeviceBrands } from "@/hooks/use-device-brands";

function CopyCodeButton({ code, className = "" }: { code: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  const onCopy = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(code);
      } else {
        const ta = document.createElement("textarea");
        ta.value = code;
        ta.setAttribute("readonly", "");
        ta.style.position = "absolute";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* noop */
    }
  };
  return (
    <button
      type="button"
      onClick={onCopy}
      aria-label={`Kopiuj kod ${code}`}
      title={`Kopiuj ${code}`}
      className={`inline-flex shrink-0 items-center gap-1 rounded-md border border-primary/40 bg-primary/10 px-2 py-1 text-[11px] font-medium text-primary transition hover:bg-primary/20 ${className}`}
    >
      {copied ? "✓ Skopiowano" : "Kopiuj"}
    </button>
  );
}



const PATH = "/msc";
const URL = `https://myskincode.dev${PATH}`;
const TITLE = "MSC — System kodowania problemów skórnych | MySkinCode";
const DESC =
  "MSC-MATRIX V2: format kodu, katalog 9 fenotypów (SEB, XER, VAS, AGE, OIL, MIX, NOR, CIC, REM), stopnie G0–G3, notacja multi-fenotyp i przykładowe kierunki protokołów.";

// Allowed values for URL params — anything else is dropped to a safe default
// so that hand-crafted / stale / malformed links still render the page.
const PHENOTYPE_CODES = [
  "SEB", "XER", "VAS", "AGE", "OIL", "MIX", "NOR", "CIC", "REM",
] as const;
const DEVICE_IDS = [
  "picoking", "cl300", "ipl", "cap", "led", "secret", "tulowy",
] as const;
const MAX_QUERY_LEN = 80;
const MAX_ARRAY_LEN = 16;

const toStringArray = (v: unknown): string[] => {
  if (typeof v === "string") return [v];
  if (Array.isArray(v)) return v.filter((x): x is string => typeof x === "string");
  return [];
};

const qSchema = z.preprocess(
  (v) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, MAX_QUERY_LEN) : ""),
  z.string(),
);

const phSchema = z.preprocess(
  (v) =>
    Array.from(
      new Set(
        toStringArray(v)
          .slice(0, MAX_ARRAY_LEN)
          .map((s) => s.trim().toUpperCase()),
      ),
    ).filter((s): s is (typeof PHENOTYPE_CODES)[number] =>
      (PHENOTYPE_CODES as readonly string[]).includes(s),
    ),
  z.array(z.enum(PHENOTYPE_CODES)),
);

const devSchema = z.preprocess(
  (v) =>
    Array.from(
      new Set(
        toStringArray(v)
          .slice(0, MAX_ARRAY_LEN)
          .map((s) => s.trim().toLowerCase()),
      ),
    ).filter((s): s is (typeof DEVICE_IDS)[number] =>
      (DEVICE_IDS as readonly string[]).includes(s),
    ),
  z.array(z.enum(DEVICE_IDS)),
);

const mscSearchSchema = z.object({
  q: fallback(qSchema, "").default(""),
  ph: fallback(phSchema, []).default([]),
  dev: fallback(devSchema, []).default([]),
});

export const Route = createFileRoute("/msc")({
  validateSearch: zodValidator(mscSearchSchema),
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:url", content: URL },
      { property: "og:type", content: "article" },
      { property: "og:locale", content: "pl_PL" },
      { property: "og:site_name", content: "myskincode.dev" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: URL }],
  }),
  component: MscPage,
});

type Phenotype = {
  code: string;
  source: string;
  pl: string;
  enumName: string;
  desc: string;
};

const PHENOTYPES: Phenotype[] = [
  { code: "SEB", source: "Seborrheic", pl: "Łojotokowa", enumName: "seborrhoeic",
    desc: "Skóra oporna, łojotokowa — sebum z komponentą zapalną, drobne złuszczanie w strefach łojotokowych (fałdy nosowe, czoło, okolica międzybrwiowa)." },
  { code: "XER", source: "Xerosis", pl: "Sucha", enumName: "dry",
    desc: "Skóra sucha z uszkodzoną barierą hydrolipidową (BHL) — matowość, szorstkość, napięcie po myciu, wysoki TEWL." },
  { code: "VAS", source: "Vascularis", pl: "Naczynkowo-reaktywna", enumName: "vascular_reactive",
    desc: "Skóra naczynkowo-reaktywna — rumień rozlany, flushing po ciepłych bodźcach, telangiektazje, nadwrażliwość bariery." },
  { code: "AGE", source: "Ageing 40+", pl: "Dojrzała / opadająca", enumName: "mature_sagging",
    desc: "Cera 40+ z dyschromiami, opadająca (ptoza), ścieńczała, utrata jędrności, nierówny koloryt starzeniowy." },
  { code: "OIL", source: "Oleosus", pl: "Tłusta", enumName: "oily",
    desc: "Cera tłusta (Oleosus) — nadmiar sebum, rozszerzone pory w strefie T bez dominującej komponenty zapalnej (odróżnienie od SEB)." },
  { code: "MIX", source: "Mixta", pl: "Mieszana", enumName: "combination",
    desc: "Cera mieszana (Mixta) — strefa T tłusta, policzki suche lub neutralne. Wymaga pielęgnacji strefowej." },
  { code: "NOR", source: "Normalis", pl: "Normalna", enumName: "normal",
    desc: "Cera normalna (Normalis) — bariera w równowadze, bez dominujących defektów. Priorytetem jest utrzymanie i fotoprotekcja." },
  { code: "CIC", source: "Cicatrix", pl: "Z bliznami", enumName: "scarred",
    desc: "Skóra z bliznami (Cicatrix) — trwałe defekty architektoniczne: atroficzne potrądzikowe (boxcar, ice-pick, rolling), hipertroficzne, pozabiegowe." },
  { code: "REM", source: "Remodeled", pl: "Przebudowana", enumName: "remodeled",
    desc: "Skóra przebudowana (Remodeled) po serii zabiegów gabinetowych (laser frakcyjny, RF mikroigłowa, peelingi medyczne). W fazie utrzymania — wymaga łagodnej pielęgnacji podtrzymującej." },
];

const GRADES = [
  { code: "G0", name: "Równowaga / utrzymanie", scope: "tylko NOR i REM",
    desc: "Profil bariery bez defektu (NOR baseline) albo stabilna faza po zabiegach (REM). Priorytetem jest podtrzymanie efektu." },
  { code: "G1", name: "Defekt powierzchowny / Łagodny", scope: "wszystkie fenotypy poza NOR",
    desc: "Zmiany ograniczone do naskórka. Bariera zachowana. Pielęgnacja domowa wystarcza; zabiegi gabinetowe są opcją etapową." },
  { code: "G2", name: "Defekt strukturalny / Umiarkowany", scope: "wszystkie fenotypy poza NOR",
    desc: "Zmiany obejmują barierę lub warstwę brodawkowatą skóry właściwej. Protokół łączony: pielęgnacja + ukierunkowane zabiegi hi-tech." },
  { code: "G3", name: "Defekt utrwalony / Oporny", scope: "wszystkie fenotypy poza NOR",
    desc: "Zmiany głębokie, wymagają przebudowy macierzy lub SMAS. Etapowy plan zabiegowy z fazą przygotowawczą i konsolidacją rezultatu." },
];

const MULTI = [
  { code: "MSC-SEB-G2/VAS-G1", desc: "Łojotokowa G2 ze współistniejącą komponentą naczyniową G1 — w protokole chłodzenie kontaktowe przy każdej procedurze termicznej." },
  { code: "MSC-AGE-G2/CIC-G1", desc: "Dojrzała z pojedynczymi bliznami potrądzikowymi z młodości — plan łączony: HIFU dla owalu + laser dla blizn." },
  { code: "MSC-XER-G2/REM-G0", desc: "Sucha bariera, ale w fazie utrzymania po serii zabiegów — priorytetem jest regeneracja, nie eskalacja." },
  { code: "MSC-OIL-G1/MIX-G1", desc: "Tłustość z elementami strefowymi — lekka pielęgnacja strefowa, kontrola sebum bez odtłuszczania policzków." },
  { code: "MSC-CIC-G3/VAS-G1", desc: "Głębokie blizny z komponentą naczyniową — laser hybrydowy z przedłużonym chłodzeniem i niższą energią początkową." },
];

const DEVICES = [
  { id: "picoking", name: "PicoKing EL950", role: "Pikosekundowy laser 1064 / 755 / 532 nm (350 ps, Peak Power w GW). Fotomechaniczne kruszenie melaniny i pigmentów tatuażu bez akumulacji ciepła. Honeycomb 755 nm i Hollywood Peel (carbon)." },
  { id: "cl300", name: "CL300", role: "Hybryda Aleksandryt 755 nm + Nd:YAG 1064 nm long-pulse, 5000 W, impuls od 0,1 ms. Naczynia, depilacja każdego fototypu, dual toning melasmy, neokolagenoza przez HSP." },
  { id: "ipl", name: "BM14 / IPLS1 (IPL)", role: "IPL z filtrami 430 / 480 / 515 / 530 / 560 / 590 / 640 / 695 / 750 nm. 430–480 nm celuje w porfiryny Malassezia i C. acnes; 560–590 nm w naczynia; 640–750 nm depilacja i lifting termiczny." },
  { id: "cap", name: "CAP — Plazma zimna", role: "Jonizacja Ar/He, łuk mikroelektryczny. Sterylizacja powierzchowna (Malassezia, S. aureus), stymulacja fibroblastów wolnymi rodnikami, denaturacja kolagenu → natychmiastowe napięcie." },
  { id: "led", name: "LED PBM", role: "Cztery emitery: 470 nm (120 W, anty-Malassezia / anty-C. acnes), 630 nm (przeciwzapalne), 660 nm (fibroplazja), 850 nm NIR (głęboka neokolagenoza, ECM remodeling)." },
  { id: "secret", name: "Secret 2.0 RF microneedling", role: "Frakcyjna radiofrekwencja mikroigłowa, 20 W, 2/4 MHz, głowice bipolarne + monopolarne SmartCure. Punktowe deponowanie ciepła w skórze właściwej — blizny, ptoza, remodeling." },
  { id: "tulowy", name: "Laser tulowo-erbowy 1927/1550 nm", role: "Hybrydowy laser frakcyjny nieablacyjny (NAFL): Er:Glass 1550 nm (penetracja do 1400 µm — blizny, rozstępy, zmarszczki statyczne, gruczoły łojowe, remodeling kolagenu) + Thulium 1927 nm (penetracja do 200 µm — melasma, lentigo, PIH, fotostarzenie, sebostaza, mechanizm MEND/Melanin Shuttle). Tryby: frakcyjny, przesuwny, nieinwazyjny. U fototypów V–VI ostrożnie — ryzyko PIH do 33%." },
];



const PROTOCOLS = [
  { code: "MSC-SEB-G1", scen: "Początkowy łojotok, drobne zaskórniki, dyskretny rumień okołomieszkowy",
    dir: "Domowo: oczyszczanie pH 5, BHA 1–2%, niacynamid 4–5%. W gabinecie LED 470 nm 1×/tydz. × 4 (fotoinaktywacja porfiryn Malassezia bez antybiotyku)." },
  { code: "MSC-SEB-G2", scen: "Aktywny trądzik grudkowo-krostkowy, Malassezia folliculitis, wysoki TEWL",
    dir: "Sekwencja: CAP non-invasive 1×/tydz. (sterylizacja + redukcja lipaz) → IPL filtr 430 nm × 4 (porfiryny) → LED 470 + 630 nm. Po wyciszeniu PicoKing Hollywood Peel (carbon) na sebostazę strefy T." },
  { code: "MSC-SEB-G3", scen: "Trądzik bliznowaciejący, blizny boxcar/rolling, przewlekły naciek",
    dir: "Etap 1: CAP + LED 470/630 nm × 4–6 tyg. (stabilizacja). Etap 2: Secret 2.0 RF 1500–2000 µm × 3 co 6 tyg. Etap 3: PicoKing 1064 nm Honeycomb na fakturę + LED 850 nm między sesjami. Retinoid miejscowo (NIE izotretynoina doustna 6 mies. przed zabiegami!)." },
  { code: "MSC-XER-G1", scen: "Sucha bariera, napięcie po myciu, łagodna szorstkość",
    dir: "Ceramidy + cholesterol + WKT 3:1:1, kwas hialuronowy o różnej masie. LED 660 + 850 nm 1×/tydz. × 6 (fibroplazja + bariera)." },
  { code: "MSC-XER-G2", scen: "Uszkodzona bariera hydrolipidowa, wysoki TEWL, dehydratacja strukturalna",
    dir: "CAP non-invasive 1×/tydz. × 4 (modulacja immunologiczna bez dysbiozy) + LED 630/660/850 nm. Bezwzględnie BEZ laserów ablacyjnych do odbudowy bariery." },
  { code: "MSC-VAS-G1", scen: "Skłonność do flushingu, pojedyncze teleangiektazje",
    dir: "Przygotowanie LED 630 nm × 6 (przeciwzapalne). IPL filtr 560 nm 1–2 sesje z agresywnym chłodzeniem kontaktowym." },
  { code: "MSC-VAS-G2", scen: "Rozlany rumień, teleangiektazje policzkowe, rosacea naczyniowa",
    dir: "Przygotowanie CAP + LED 630 nm × 4 tyg. → CL300 Nd:YAG 1064 nm long-pulse (10–20 ms) z chłodzeniem kontaktowym × 3 sesje, alternatywnie IPL 560/590 nm. Domowo brimonidyna p.r.n., azelainowy 15%." },
  { code: "MSC-AGE-G2", scen: "Dojrzała, ptoza środkowej twarzy, dyschromie posłoneczne",
    dir: "Secret 2.0 RF (lifting strukturalny) × 3 co 8 tyg. + PicoKing 1064 nm Honeycomb × 4 co 4 tyg. + PicoKing 532 nm Golden punktowo na lentigo. LED 850 nm między sesjami." },
  { code: "MSC-AGE-G3", scen: "Zaawansowana wiotkość, głębokie zmarszczki, fotostarzenie III/IV",
    dir: "Plan 12 mies.: Q1 – CAP + LED reset bariery; Q2 – Secret 2.0 RF (głębokie wkroki 3000 µm) × 3; Q3 – PicoKing Honeycomb + CL300 dla naczyń; Q4 – LED 850 nm konsolidacja, retinaldehyd 0,1%." },
  { code: "MSC-OIL-G2", scen: "Tłustość, rozszerzone pory strefy T bez wyraźnego zapalenia",
    dir: "PicoKing Hollywood Peel (carbon) co 3 tyg. × 4 (sebostaza, zwężenie porów) + LED 470 nm jako prewencja kolonizacji Malassezia. Unikać okluzyjnych filtrów mineralnych w gęstej bazie lipidowej (pożywka dla Malassezia!)." },
  { code: "MSC-MIX-G1", scen: "Strefowo: T tłusta, policzki suche / dehydratacja",
    dir: "Pielęgnacja strefowa: BHA + niacynamid na T, ceramidy na boki. LED full-face 630 + 660 nm 1×/tydz. × 6." },
  { code: "MSC-CIC-G2", scen: "Średnio nasilone blizny potrądzikowe atroficzne",
    dir: "Secret 2.0 RF 1000–1500 µm × 3 co 6 tyg. + PicoKing 1064 nm frakcja Red × 2 między RF + LED 660/850 nm regeneracja. Witamina A miejscowo (NIE doustna)." },
  { code: "MSC-CIC-G3", scen: "Głębokie blizny ice-pick + rolling + box, sztywne zrosty",
    dir: "Etap 1: CAP × 4–6 (rozluźnienie zrostów, modulacja MMP). Etap 2: Secret 2.0 RF 2000–3000 µm SmartCure punktowo × 4 co 8 tyg. Etap 3: PicoKing Golden 1064 nm fractional × 2. Etap 4: LED 850 nm konsolidacja. Pominąć przy izotretynoinie systemowej." },
  { code: "MSC-REM-G0", scen: "Stabilna skóra po serii zabiegów (faza utrzymania)",
    dir: "Łagodna rutyna: ceramidy, witamina C 5–10%, SPF 50 (preferuj filtry chemiczne w lekkiej bazie u skłonnych do Malassezia!). LED 660/850 nm 1×/mies. Bez retinoidów 4–6 tyg. po ostatnim zabiegu." },
  { code: "MSC-NOR-G0", scen: "Bariera w równowadze, profilaktyka",
    dir: "Łagodne oczyszczanie, antyoksydanty, SPF 30+, profilaktyczne LED 660 nm co 4–6 tyg." },
  { code: "MSC-SEB-G2/VAS-G1", scen: "Łojotok z komponentą naczyniową (rosacea papulopustular)",
    dir: "ZAWSZE chłodzenie kontaktowe przy każdym kroku termicznym. CAP + LED 470/630 nm × 6 (Malassezia + rumień jednocześnie) → CL300 Nd:YAG 1064 nm na naczynia z niższą fluencją początkową. Pominąć IPL 430 nm (rozszerza naczynia)." },
  { code: "MSC-AGE-G2/CIC-G2", scen: "Dojrzała z bliznami potrądzikowymi z młodości",
    dir: "Plan łączony: Secret 2.0 RF (jeden zabieg = blizny + lifting) × 4 co 8 tyg. + PicoKing 1064 nm Honeycomb × 3 (jakość skóry + lentigo). LED 850 nm między." },
];

const MALASSEZIA_BULLETS = [
  "Lipazy i fosfolipazy hydrolizują triglicerydy sebum do wolnych kwasów tłuszczowych (m.in. oleinowego) — uszkodzenie błon keratynocytów i drastyczny wzrost TEWL.",
  "Sfingomielinazy rozkładają prekursor ceramidów — utrata cementu międzykomórkowego, wiotkość warstwy rogowej.",
  "Proteazy aspartylowe (MfSAP2) trawią białka adhezyjne — utrata spoistości naskórka.",
  "Wolne kwasy tłuszczowe → przewlekłe zapalenie → makrofagi i fibroblasty produkują MMP (kolagenazy, elastazy) → degradacja kolagenu i elastyny w skórze właściwej. Grzyb nie trawi kolagenu bezpośrednio — to autogenny mechanizm prowadzący do cienkiej, wiotkiej skóry.",
];

const DEVICE_KEYWORDS: Record<string, RegExp> = {
  picoking: /pico/i,
  cl300: /CL\s?300|aleksandryt|nd:?yag/i,
  ipl: /\bIPL\b|BM14|IPLS/i,
  cap: /\bCAP\b|plazma/i,
  led: /\bLED\b|PBM/i,
  secret: /Secret|\bRF\b|microneedl|mikroigł/i,
  tulowy: /tulow|thulium|erbow|1927|1550/i,
};

function matchesDevices(text: string, selected: string[]): boolean {
  if (selected.length === 0) return true;
  return selected.every((id) => DEVICE_KEYWORDS[id]?.test(text));
}

function matchesPhenotypes(code: string, selected: string[]): boolean {
  if (selected.length === 0) return true;
  return selected.some((ph) => code.toUpperCase().includes(ph));
}

function MscPage() {
  const brandOverrides = useDeviceBrands();
  const urlSearch = Route.useSearch();
  const navigate = useNavigate({ from: "/msc" });

  // Source of truth on mount: URL params if any are set, otherwise localStorage.
  const initial = useMemo(() => {
    const urlHasFilters =
      (urlSearch.q && urlSearch.q.length > 0) ||
      (urlSearch.ph && urlSearch.ph.length > 0) ||
      (urlSearch.dev && urlSearch.dev.length > 0);
    if (urlHasFilters) {
      return {
        filters: {
          query: urlSearch.q ?? "",
          selectedPhenotypes: urlSearch.ph ?? [],
          selectedDevices: urlSearch.dev ?? [],
        },
        autoReset: false,
        fromUrl: true,
      };
    }
    const stored = readStoredFilters();
    return { ...stored, fromUrl: false };
  }, []); // intentionally only on mount
  const initialFilters = initial.filters;
  const [query, setQuery] = useState(initialFilters.query);
  const [selectedPhenotypes, setSelectedPhenotypes] = useState<string[]>(initialFilters.selectedPhenotypes);
  const [selectedDevices, setSelectedDevices] = useState<string[]>(initialFilters.selectedDevices);

  // Debounce the search query — filtering and URL/localStorage sync use the
  // debounced value, so each keystroke does not retrigger expensive work.
  const [debouncedQuery, setDebouncedQuery] = useState(query);
  useEffect(() => {
    if (debouncedQuery === query) return;
    const timer = window.setTimeout(() => setDebouncedQuery(query), 250);
    return () => window.clearTimeout(timer);
  }, [query, debouncedQuery]);

  useEffect(() => {
    if (initial.autoReset) {
      toast.info("Zapamiętane filtry zostały zresetowane", {
        description: "Zmieniła się wersja danych MSC — ustawienia wyczyszczone automatycznie.",
      });
    }
  }, [initial.autoReset]);

  // On mount: detect whether the URL params got sanitized (unknown phenotype,
  // unknown device, oversized query, duplicates, etc.) and warn the user that
  // the rendered view may not match what the link literally said.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const raw = new URLSearchParams(window.location.search);
    if (!raw.has("q") && !raw.has("ph") && !raw.has("dev")) return;

    const rawQ = raw.get("q") ?? "";
    const rawPh = raw.getAll("ph").map((s) => s.trim().toUpperCase()).filter(Boolean);
    const rawDev = raw.getAll("dev").map((s) => s.trim().toLowerCase()).filter(Boolean);

    const parsedQ = urlSearch.q ?? "";
    const parsedPh = urlSearch.ph ?? [];
    const parsedDev = urlSearch.dev ?? [];

    const droppedPh = Array.from(new Set(rawPh.filter((p) => !parsedPh.includes(p))));
    const droppedDev = Array.from(new Set(rawDev.filter((d) => !parsedDev.includes(d))));
    const qChanged = raw.has("q") && rawQ !== parsedQ;
    const phDeduped = raw.has("ph") && rawPh.length !== new Set(rawPh).size;
    const devDeduped = raw.has("dev") && rawDev.length !== new Set(rawDev).size;

    const details: { param: string; msg: string }[] = [];
    if (qChanged) {
      details.push({
        param: "q",
        msg: rawQ.length > MAX_QUERY_LEN
          ? `przycięte do ${MAX_QUERY_LEN} znaków`
          : "znormalizowane (whitespace/trim)",
      });
    }
    if (droppedPh.length) {
      details.push({ param: "ph", msg: `pominięto nieznane: ${droppedPh.join(", ")}` });
    }
    if (droppedDev.length) {
      details.push({ param: "dev", msg: `pominięto nieznane: ${droppedDev.join(", ")}` });
    }
    if (phDeduped && !droppedPh.length) {
      details.push({ param: "ph", msg: "usunięto duplikaty" });
    }
    if (devDeduped && !droppedDev.length) {
      details.push({ param: "dev", msg: "usunięto duplikaty" });
    }

    if (details.length === 0) return;

    // Build normalized URL from parsed (already-sanitized) values.
    const normalized = new URLSearchParams();
    if (parsedQ) normalized.set("q", parsedQ);
    for (const p of parsedPh) normalized.append("ph", p);
    for (const d of parsedDev) normalized.append("dev", d);
    const qs = normalized.toString();
    const normalizedUrl =
      window.location.origin + window.location.pathname + (qs ? `?${qs}` : "");

    toast.warning("Parametry URL zostały poprawione", {
      description: details.map((d) => `• ${d.param}: ${d.msg}`).join("\n"),
      duration: 10000,
      action: {
        label: "Kopiuj link",
        onClick: () => {
          if (typeof navigator === "undefined" || !navigator.clipboard) {
            toast.error("Schowek niedostępny w tej przeglądarce");
            return;
          }
          navigator.clipboard.writeText(normalizedUrl).then(
            () => toast.success("Skopiowano poprawiony link"),
            () => toast.error("Nie udało się skopiować linku"),
          );
        },
      },
    });
    // intentionally run once on mount with the initial URL snapshot
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);




  useEffect(() => {
    writeStoredFilters({
      query: debouncedQuery,
      selectedPhenotypes,
      selectedDevices,
    });
  }, [debouncedQuery, selectedPhenotypes, selectedDevices]);

  // Sync state → URL (replace so we don't pollute history on each keystroke).
  useEffect(() => {
    navigate({
      search: () => ({
        ...(debouncedQuery ? { q: debouncedQuery } : {}),
        ...(selectedPhenotypes.length ? { ph: selectedPhenotypes } : {}),
        ...(selectedDevices.length ? { dev: selectedDevices } : {}),
      }),
      replace: true,
      resetScroll: false,
    });
  }, [debouncedQuery, selectedPhenotypes, selectedDevices, navigate]);

  // Sync URL → state on back/forward navigation. Only updates when the URL
  // actually differs from current state so we don't loop with the writer above.
  const urlQ = urlSearch.q ?? "";
  const urlPh = urlSearch.ph ?? [];
  const urlDev = urlSearch.dev ?? [];
  const urlPhKey = urlPh.join("|");
  const urlDevKey = urlDev.join("|");
  useEffect(() => {
    if (urlQ !== debouncedQuery) {
      setQuery(urlQ);
      setDebouncedQuery(urlQ);
    }
    if (urlPhKey !== selectedPhenotypes.join("|")) {
      setSelectedPhenotypes(urlPh);
    }
    if (urlDevKey !== selectedDevices.join("|")) {
      setSelectedDevices(urlDev);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urlQ, urlPhKey, urlDevKey]);

  const q = debouncedQuery.trim().toLowerCase();

  const filteredPhenotypes = useMemo(
    () =>
      PHENOTYPES.filter((p) => {
        const text = `${p.code} ${p.source} ${p.pl} ${p.enumName} ${p.desc}`.toLowerCase();
        if (q && !text.includes(q)) return false;
        if (!matchesPhenotypes(p.code, selectedPhenotypes)) return false;
        // Phenotype rows have no device association — only hide when devices selected if catalog filter is active
        return true;
      }),
    [q, selectedPhenotypes],
  );

  const filteredMulti = useMemo(
    () =>
      MULTI.filter((m) => {
        const text = `${m.code} ${m.desc}`.toLowerCase();
        if (q && !text.includes(q)) return false;
        if (!matchesPhenotypes(m.code, selectedPhenotypes)) return false;
        if (!matchesDevices(m.desc, selectedDevices)) return false;
        return true;
      }),
    [q, selectedPhenotypes, selectedDevices],
  );

  const filteredProtocols = useMemo(
    () =>
      PROTOCOLS.filter((p) => {
        const text = `${p.code} ${p.scen} ${p.dir}`.toLowerCase();
        if (q && !text.includes(q)) return false;
        if (!matchesPhenotypes(p.code, selectedPhenotypes)) return false;
        if (!matchesDevices(`${p.scen} ${p.dir}`, selectedDevices)) return false;
        return true;
      }),
    [q, selectedPhenotypes, selectedDevices],
  );

  const filteredDevices = useMemo(
    () =>
      DEVICES.filter((d) => {
        const text = `${d.name} ${d.role}`.toLowerCase();
        if (q && !text.includes(q)) return false;
        if (selectedDevices.length > 0 && !selectedDevices.includes(d.id)) return false;
        return true;
      }),
    [q, selectedDevices],
  );

  const togglePhenotype = (code: string) =>
    setSelectedPhenotypes((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code],
    );
  const toggleDevice = (id: string) =>
    setSelectedDevices((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id],
    );
  const resetFilters = () => {
    setQuery("");
    setDebouncedQuery("");
    setSelectedPhenotypes([]);
    setSelectedDevices([]);
    try {
      if (typeof window !== "undefined") window.localStorage.removeItem(FILTERS_STORAGE_KEY);
    } catch {
      /* ignore */
    }
    toast.success("Filtry zresetowane", {
      description: "Zapamiętane ustawienia wyszukiwarki MSC zostały wyczyszczone.",
    });
  };

  const hasFilters =
    q.length > 0 || selectedPhenotypes.length > 0 || selectedDevices.length > 0;

  return (

    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <nav aria-label="Ścieżka nawigacji" className="mb-6 flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li><Link to="/" className="hover:text-primary">Strona główna</Link></li>
          <li aria-hidden="true" className="opacity-60">/</li>
          <li aria-current="page" className="text-foreground">MSC</li>
        </ol>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/myskincode-tool"
            className="inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary hover:bg-primary/20 transition"
          >
            📱 Aparat i QR MySkinCode
          </Link>
          <a
            href="http://localhost:3000/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/55 bg-amber-400/15 px-3 py-1 text-xs font-semibold text-amber-200 hover:bg-amber-400/25 transition"
          >
            ← Wróć do Panelu Admina
          </a>
        </div>
      </nav>

      <header className="mb-10">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">MSC-MATRIX V2</p>
        <h1 className="mt-3 font-display text-4xl gold-gradient sm:text-5xl">
          MSC — System kodowania MySkinCode
        </h1>
        <p className="mt-4 text-base text-muted-foreground sm:text-lg">
          Dokumentacja referencyjna systemu kodowania problemów skórnych: format kodu,
          katalog fenotypów, stopnie zaawansowania, notacja multi-fenotyp i kierunki protokołów.
        </p>
      </header>

      <section className="mb-12 rounded-2xl border border-primary/30 bg-primary/5 p-6 sm:p-8">
        <p className="text-xs uppercase tracking-[0.3em] text-primary">Czym jest MySkinCode</p>
        <h2 className="mt-2 font-display text-2xl text-foreground sm:text-3xl">
          MySkinCode — wspólny język diagnozy skóry
        </h2>
        <p className="mt-4 text-sm text-muted-foreground sm:text-base">
          <strong className="text-foreground">MySkinCode (MSC)</strong> to autorski system
          klasyfikacji stanu skóry stworzony przez Bujok Medical. Zamiast opisowych haseł
          („cera wrażliwa", „skóra dojrzała") nadaje każdej kondycji <strong className="text-foreground">jednoznaczny
          kod kliniczny</strong> — analogicznie do ICD-10 w medycynie czy ATC w farmakologii.
          Dzięki temu pacjentka, kosmetolożka, lekarz i recepcja mówią o tej samej skórze
          dokładnie tym samym językiem.
        </p>
        <p className="mt-3 text-sm text-muted-foreground sm:text-base">
          Kod MSC powstaje z połączenia <strong className="text-foreground">fenotypu</strong>
          (dominujący profil skóry — 9 kategorii) i <strong className="text-foreground">stopnia
          zaawansowania</strong> (G0–G3, od równowagi po defekt utrwalony). Opcjonalnie dokładamy
          drugi fenotyp współistniejący, jeśli modyfikuje on dobór zabiegu. Kod jest stabilny w
          czasie — możemy mierzyć, jak migruje po kolejnych zabiegach (np.
          <code className="mx-1 font-mono text-primary">MSC-SEB-G3 → SEB-G2 → REM-G0</code>),
          co staje się obiektywnym KPI skuteczności gabinetu.
        </p>

        <div className="mt-6 rounded-xl border border-border bg-card/60 p-5">
          <p className="text-xs uppercase tracking-wider text-muted-foreground">Przykład użycia — krok po kroku</p>
          <h3 className="mt-2 font-display text-lg text-foreground">
            Pacjentka 34 l. — skóra łojotokowa z naczynkami
          </h3>
          <ol className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li>
              <span className="font-mono text-primary">1.</span>{" "}
              <strong className="text-foreground">Zdjęcie + checklist objawów.</strong> Pacjentka
              robi zdjęcie policzka w aparacie MySkinCode i zaznacza: błyszczenie strefy T,
              okresowe zaczerwienienie, brak świądu. AI rozpoznaje fenotyp dominujący
              <em> seborrhoeic</em> + sygnały naczyniowe.
            </li>
            <li>
              <span className="font-mono text-primary">2.</span>{" "}
              <strong className="text-foreground">Wyznaczenie stopnia.</strong> Encoder
              ocenia cechy: dwa sygnały <em>medium</em> (sebum + drobne złuszczanie) → primary
              dostaje <code className="font-mono text-primary">G2</code>. Komponenta naczyniowa
              ma jeden sygnał <em>low</em> → secondary <code className="font-mono text-primary">G1</code>.
            </li>
            <li>
              <span className="font-mono text-primary">3.</span>{" "}
              <strong className="text-foreground">Złożenie kodu.</strong> Wynik:{" "}
              <code className="font-mono text-base font-semibold text-primary">MSC-SEB-G2/VAS-G1</code>{" "}
              — „Łojotokowa, defekt strukturalny, ze współistniejącym czynnikiem naczyniowym
              (łagodnym)".
            </li>
            <li>
              <span className="font-mono text-primary">4.</span>{" "}
              <strong className="text-foreground">Decyzja protokolarna.</strong> Primary SEB-G2
              kieruje na ścieżkę IPL 430 nm + LED 470 nm (kontrola Malassezia), a secondary VAS-G1
              modyfikuje parametry: niższa energia IPL, dłuższy interwał, brak agresywnych peelingów.
            </li>
            <li>
              <span className="font-mono text-primary">5.</span>{" "}
              <strong className="text-foreground">Monitoring migracji.</strong> Po serii zabiegów
              kolejne zdjęcie nadaje nowy kod, a timeline pacjentki pokazuje obiektywny postęp —
              cel długoterminowy to <code className="font-mono text-primary">MSC-REM-G0</code>{" "}
              (skóra przebudowana, w fazie utrzymania).
            </li>
          </ol>
        </div>

        <p className="mt-5 text-xs text-muted-foreground">
          Pełny katalog fenotypów, stopni i tabela protokołów znajduje się w sekcjach poniżej.
          Kod MSC jest sygnałem wspomagającym (CDSS) — ostateczna decyzja kliniczna należy do
          profesjonalistki.
        </p>
      </section>


      <MscImportantBanner />

      <aside
        role="note"
        aria-label="Bardzo ważne — fotodynamika Malassezia"
        className="relative mb-10 rounded-2xl border-2 border-[#b45309] bg-transparent p-5 shadow-[0_0_0_1px_#b4530933,0_10px_30px_-12px_#7c2d1255] sm:p-6"
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-gradient-to-r from-[#c2410c] to-[#b45309] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-white shadow-sm">
            Bardzo ważne
          </span>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#fdba74]">
            Wrażliwość fotodynamiczna Malassezia
          </span>
        </div>
        <p className="mt-3 text-sm text-foreground/90 sm:text-base">
          Porfiryny <em>Malassezia</em> silnie absorbują 415–470 nm (IPL filtr 430 nm,
          LED 470 nm) → ROS → <strong>śmierć grzyba bez antybiotyku i bez dysbiozy</strong>.
        </p>
      </aside>


      <MscGenerator />

      <section className="mb-12">
        <h2 className="font-display text-2xl gold-gradient">Dlaczego kod?</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {[
            { t: "Autentyczność kliniczna", d: "Kontrolowany język medyczny zamiast ogólników z magazynów beauty — analogicznie do ICD-10 i ATC." },
            { t: "Lingua franca zespołu", d: "Recepcja, gabinet i administracja operują na tym samym kodzie — bez parafrazowania." },
            { t: "Stabilna taksonomia w czasie", d: "Migracja MSC-SEB-G2 → G1 → REM-G0 w 6 miesięcy to mierzalny KPI gabinetu." },
          ].map((it) => (
            <div key={it.t} className="rounded-xl border border-border/60 bg-card/40 p-5">
              <h3 className="font-display text-lg text-foreground">{it.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{it.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="font-display text-2xl gold-gradient">Format kodu</h2>
        <div className="mt-4 space-y-3">
          <div className="rounded-xl border border-border/60 bg-card/40 p-5">
            <code className="font-mono text-lg text-primary">MSC-[FENOTYP]-[STOPIEŃ]</code>
            <p className="mt-2 text-sm text-muted-foreground">Pojedynczy fenotyp dominujący.</p>
          </div>
          <div className="rounded-xl border border-border/60 bg-card/40 p-5">
            <code className="font-mono text-lg text-primary">MSC-[FENOTYP]-[STOPIEŃ]/[FENOTYP]-[STOPIEŃ]</code>
            <p className="mt-2 text-sm text-muted-foreground">Primary + opcjonalny secondary, oddzielone ukośnikiem bez spacji.</p>
          </div>
        </div>
        <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
          <li><span className="text-foreground">Primary fenotyp</span> — dominujący kierunek kliniczny, determinuje wybór protokołu.</li>
          <li><span className="text-foreground">Stopień zaawansowania</span> — głębokość i rozległość zmian (G0–G3).</li>
          <li><span className="text-foreground">Secondary fenotyp</span> (opcjonalny) — czynnik współistniejący modyfikujący parametry zabiegu.</li>
        </ul>
      </section>

      <section
        id="msc-search"
        aria-label="Wyszukiwarka i filtry kodów MSC"
        className="mb-12 rounded-2xl border border-border bg-card/40 p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-primary">Szukaj</p>
            <h2 className="mt-1 font-display text-xl text-foreground sm:text-2xl">
              Znajdź kod, fenotyp lub urządzenie
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Filtruje katalog fenotypów, multi-fenotyp, arsenał urządzeń i tabelę protokołów poniżej.
            </p>
          </div>
          <button
            type="button"
            onClick={resetFilters}
            className="rounded-md border border-border px-3 py-1.5 text-xs text-muted-foreground hover:bg-muted/40 hover:text-foreground"
          >
            {hasFilters ? "Wyczyść filtry" : "Resetuj filtry"}
          </button>
        </div>

        <div className="mt-4">
          <label htmlFor="msc-search-input" className="sr-only">
            Szukaj po nazwie, skrócie lub urządzeniu
          </label>
          <input
            id="msc-search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="np. naczynka, SEB, PicoKing, RF, Malassezia…"
            className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>

        <div className="mt-5">
          <p className="text-xs uppercase tracking-wider text-muted-foreground">Fenotypy</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {PHENOTYPES.map((p) => {
              const active = selectedPhenotypes.includes(p.code);
              return (
                <button
                  key={p.code}
                  type="button"
                  onClick={() => togglePhenotype(p.code)}
                  aria-pressed={active}
                  className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                    active
                      ? "border-primary bg-primary/15 text-primary"
                      : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
                  }`}
                >
                  <span className="font-mono">{p.code}</span>
                  <span className="ml-1.5 opacity-70">{p.pl}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4">
          <p className="text-xs uppercase tracking-wider text-muted-foreground">Urządzenia</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {DEVICES.map((d) => {
              const active = selectedDevices.includes(d.id);
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => toggleDevice(d.id)}
                  aria-pressed={active}
                  className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                    active
                      ? "border-primary bg-primary/15 text-primary"
                      : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
                  }`}
                >
                  {d.name}
                </button>
              );
            })}
          </div>
        </div>

        {hasFilters && (
          <p className="mt-4 text-xs text-muted-foreground">
            Wyniki: {filteredPhenotypes.length} fenotyp(ów) · {filteredMulti.length} multi · {filteredDevices.length} urządzeń · {filteredProtocols.length} protokołów.
          </p>
        )}
      </section>

      <section className="mb-12">

        <h2 className="font-display text-2xl gold-gradient">Katalog fenotypów</h2>
        <p className="mt-3 text-sm text-muted-foreground">
          Dziewięć fenotypów pokrywa spektrum od skóry zdrowej (NOR) przez klasyczne profile
          kosmetologiczne (XER, OIL, MIX) i stany z komponentą zapalną / naczyniową (SEB, VAS),
          aż po problemy architektoniczne i pozabiegowe (AGE, CIC, REM).
        </p>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs uppercase tracking-wider text-muted-foreground">
                <th className="py-3 pr-4">Kod</th>
                <th className="py-3 pr-4">Nazwa źródłowa</th>
                <th className="py-3 pr-4">PL label</th>
                <th className="py-3 pr-4">Enum</th>
                <th className="py-3">Opis kliniczny</th>
              </tr>
            </thead>
            <tbody>
              {filteredPhenotypes.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-6 text-center text-sm text-muted-foreground">
                    Brak fenotypów dla aktualnych filtrów.
                  </td>
                </tr>
              ) : (
                filteredPhenotypes.map((p) => (
                  <tr key={p.code} className="border-b border-border/40 align-top">
                    <td className="py-3 pr-4 font-mono font-semibold text-primary">{p.code}</td>
                    <td className="py-3 pr-4 text-foreground">{p.source}</td>
                    <td className="py-3 pr-4 text-foreground">{p.pl}</td>
                    <td className="py-3 pr-4 font-mono text-xs text-muted-foreground">{p.enumName}</td>
                    <td className="py-3 text-muted-foreground">{p.desc}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="font-display text-2xl gold-gradient">Stopnie zaawansowania</h2>
        <p className="mt-3 text-sm text-muted-foreground">
          Cztery stopnie reprezentują progresję zmian od równowagi (G0) do defektu utrwalonego (G3).
          G0 jest nowością V2 — V1 miała tylko G1–G3 i nie obsługiwała cer bez defektu.
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {GRADES.map((g) => (
            <div key={g.code} className="rounded-xl border border-border/60 bg-card/40 p-5">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-2xl font-semibold text-primary">{g.code}</span>
                <span className="font-display text-base text-foreground">{g.name}</span>
              </div>
              <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{g.scope}</p>
              <p className="mt-3 text-sm text-muted-foreground">{g.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-xl border border-border/60 bg-card/40 p-5">
          <h3 className="font-display text-lg text-foreground">Reguła wyprowadzania stopnia z sygnałów AI</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>• Dowolna cecha z severity <span className="text-foreground">high</span> → G3</li>
            <li>• Dwie lub więcej cech <span className="text-foreground">medium</span>, albo pojedyncza cecha bariery (<code className="font-mono text-xs">barrier_impairment</code>, <code className="font-mono text-xs">dehydration_signs</code>, <code className="font-mono text-xs">dry_patches</code>) w medium/high → G2</li>
            <li>• Brak istotnych cech + fenotyp akceptujący G0 (NOR, REM) → G0</li>
            <li>• Pozostałe przypadki → G1</li>
          </ul>
          <p className="mt-3 text-xs text-muted-foreground">
            Profesjonalistka może nadpisać stopień ręcznie — to sygnał pomocniczy z analizy zdjęcia,
            nie ostateczna kwalifikacja medyczna.
          </p>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="font-display text-2xl gold-gradient">Notacja multi-fenotyp</h2>
        <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
          <li>• Zawsze <span className="text-foreground">jeden primary</span> fenotyp + grade — dominujący kierunek protokołu.</li>
          <li>• Opcjonalnie <span className="text-foreground">jeden secondary</span> — współistniejący czynnik modyfikujący parametry zabiegu.</li>
          <li>• Nigdy więcej niż dwa fenotypy. Trzeci czynnik trafia do notatki klinicznej.</li>
          <li>• Separator: ukośnik <code className="font-mono">/</code> bez spacji.</li>
        </ul>
        <div className="mt-5 space-y-3">
          {filteredMulti.length === 0 ? (
            <p className="rounded-xl border border-dashed border-border/60 p-4 text-sm text-muted-foreground">
              Brak przykładów multi-fenotyp dla aktualnych filtrów.
            </p>
          ) : (
            filteredMulti.map((m) => (
              <div key={m.code} className="rounded-xl border border-border/60 bg-card/40 p-4 sm:flex sm:items-start sm:gap-5">
                <div className="flex shrink-0 items-center gap-2 sm:w-64">
                  <code className="font-mono text-sm font-semibold text-primary">{m.code}</code>
                  <CopyCodeButton code={m.code} />
                </div>
                <p className="mt-2 text-sm text-muted-foreground sm:mt-0">{m.desc}</p>
              </div>
            ))
          )}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="font-display text-2xl gold-gradient">Oś Malassezia → MMP → cienka i wiotka skóra</h2>
        <p className="mt-3 text-sm text-muted-foreground">
          Dlaczego ta oś sterowania protokołem jest tak istotna: enzymy <em>Malassezia</em> nie trawią
          bezpośrednio kolagenu, ale uruchamiają autogenną kaskadę metaloproteinaz gospodarza, która
          niszczy macierz pozakomórkową. Dlatego protokoły dla AGE/CIC/VAS niemal zawsze zaczynają się
          od kontroli mikrobiomu (CAP, LED 470 nm, IPL 430 nm), zanim w ogóle sięgniemy po RF lub Pico.
        </p>
        <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
          {MALASSEZIA_BULLETS.map((b) => (
            <li key={b} className="rounded-lg border border-border/60 bg-card/40 p-3">• {b}</li>
          ))}
        </ul>
      </section>

      <section className="mb-12">
        <h2 className="font-display text-2xl gold-gradient">Arsenał urządzeń (mapowanie do kodów)</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {filteredDevices.length === 0 ? (
            <p className="rounded-xl border border-dashed border-border/60 p-4 text-sm text-muted-foreground sm:col-span-2">
              Brak urządzeń pasujących do filtrów.
            </p>
          ) : (
            filteredDevices.map((d) => {
              const ov = brandOverrides[d.id];
              const logoSrc = ov?.logoUrl ?? bujokLogoAsset.url;
              const brandName = ov?.brandName ?? "Bujok Medical";
              return (
                <div key={d.id} className="rounded-xl border border-border/60 bg-card/40 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-base text-foreground">{d.name}</h3>
                    <img
                      src={logoSrc}
                      alt={brandName}
                      title={brandName}
                      className="h-5 w-auto shrink-0 opacity-80"
                      loading="lazy" decoding="async"
                    />
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{d.role}</p>
                </div>
              );
            })
          )}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="font-display text-2xl gold-gradient">Protokoły MSC ↔ urządzenia</h2>
        <p className="mt-3 text-sm text-muted-foreground">
          Tabela operacyjna: dla każdego kodu MSC sekwencja zabiegów na bazie obecnego arsenału
          (PicoKing EL950, CL300, BM14/IPLS1, CAP plazma, LED PBM, Secret 2.0 RF). Pełne SOP
          w panelu profesjonalistki.
        </p>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs uppercase tracking-wider text-muted-foreground">
                <th className="py-3 pr-4">Kod MSC</th>
                <th className="py-3 pr-4">Scenariusz kliniczny</th>
                <th className="py-3">Kierunek protokołu</th>
              </tr>
            </thead>
            <tbody>
              {filteredProtocols.length === 0 ? (
                <tr>
                  <td colSpan={3} className="py-6 text-center text-sm text-muted-foreground">
                    Brak protokołów dla aktualnych filtrów.
                  </td>
                </tr>
              ) : (
                filteredProtocols.map((p) => (
                  <tr key={p.code} className="border-b border-border/40 align-top">
                    <td className="py-3 pr-4 font-mono font-semibold text-primary">
                      <div className="flex flex-wrap items-center gap-2">
                        <span>{p.code}</span>
                        <CopyCodeButton code={p.code} />
                      </div>
                    </td>
                    <td className="py-3 pr-4 text-foreground">{p.scen}</td>
                    <td className="py-3 text-muted-foreground">{p.dir}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="font-display text-2xl gold-gradient">Model 3-modułowy</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-border/60 bg-card/40 p-5">
            <h3 className="font-display text-lg text-foreground">Pacjentka</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Karta diagnozy z kodem MSC + polską nazwą i opisem klinicznym. Timeline kodów w czasie
              z oznaczonymi migracjami (np. SEB-G3 → SEB-G2 → REM-G0).
            </p>
          </div>
          <div className="rounded-xl border border-border/60 bg-card/40 p-5">
            <h3 className="font-display text-lg text-foreground">Profesjonalistka</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Walidacja i nadpisanie kodu w gabinecie, dodawanie secondary, mapowanie kod → protokół SOP,
              porównania foto przed/po z osią czasu kodów.
            </p>
          </div>
          <div className="rounded-xl border border-border/60 bg-card/40 p-5">
            <h3 className="font-display text-lg text-foreground">Administracja</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              CMS katalogu MSC-MATRIX, dashboard dystrybucji (heatmap fenotyp × grade), sankey migracji,
              metryki skuteczności protokołów, tuning progów inferencji AI.
            </p>
          </div>
        </div>
      </section>

      <section className="mb-4">
        <h2 className="font-display text-2xl gold-gradient">Pełna lista kodów</h2>
        <ul className="mt-4 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
          <li><code className="font-mono text-primary">MSC-SEB-G1/G2/G3</code> — Łojotokowa</li>
          <li><code className="font-mono text-primary">MSC-XER-G1/G2/G3</code> — Sucha</li>
          <li><code className="font-mono text-primary">MSC-VAS-G1/G2/G3</code> — Naczynkowo-reaktywna</li>
          <li><code className="font-mono text-primary">MSC-AGE-G1/G2/G3</code> — Dojrzała</li>
          <li><code className="font-mono text-primary">MSC-OIL-G1/G2/G3</code> — Tłusta (Oleosus)</li>
          <li><code className="font-mono text-primary">MSC-MIX-G1/G2/G3</code> — Mieszana (Mixta)</li>
          <li><code className="font-mono text-primary">MSC-NOR-G0</code> — Normalna (tylko G0, baseline)</li>
          <li><code className="font-mono text-primary">MSC-CIC-G1/G2/G3</code> — Z bliznami (Cicatrix)</li>
          <li><code className="font-mono text-primary">MSC-REM-G0/G1/G2/G3</code> — Przebudowana (Remodeled)</li>
        </ul>
      </section>

      <section className="mt-10 flex justify-center">
        <Link
          to="/msc-matrix"
          className="inline-flex items-center gap-2 rounded-md border border-primary/40 bg-primary/10 px-6 py-3 text-sm font-medium text-primary hover:bg-primary/20"
        >
          ← Powrót do karty MSC-MATRIX
        </Link>
      </section>

    </main>
  );
}
