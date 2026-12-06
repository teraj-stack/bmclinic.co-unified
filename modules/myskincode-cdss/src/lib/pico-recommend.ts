// Logika doboru parametrów dla lasera pikosekundowego EL950 (Winkonlaser Picolaser)
// Źródło: instrukcja EL950 — strony 12–14 (tabele Parameters).
// Długości fal: 1064 nm / 755 nm / 532 nm. Tryby: Standard, Dual Pulse / PTP, Multipulse, Long Pulse.
// UWAGA: wartości referencyjne. Każdy zabieg wymaga testu plamki przez wykwalifikowany personel.

export type Phototype = "I" | "II" | "III" | "IV" | "V" | "VI";

export type PicoFunction =
  | "tattoo-dark"        // czarny, granatowy, niebieski, fiolet
  | "tattoo-warm"        // czerwony, pomarańczowy, żółty, zielony
  | "tattoo-light"       // jasny tatuaż / znamię barwnikowe
  | "spot-mole"          // przebarwienia punktowe / piegi / pieprzyki
  | "onychomycosis"      // grzybica paznokci
  | "pores-hair"         // rozszerzone pory / cienki włos meszkowy
  | "rejuvenation-fine"  // lekkie przebarwienia / odmładzanie pełnotwarzowe
  | "pigment-deep"       // głębokie / oporne przebarwienia
  | "broad-pores"        // duża powierzchnia — sweeping
  | "melasma"            // melasma / rozjaśnianie
  | "carbon-peel";       // Hollywood / Black Doll Peel

export type PicoMode = "standard" | "dual-ptp" | "multipulse" | "long-pulse";

export interface PicoRecommendation {
  mode: PicoMode;
  modeLabel: string;
  handpiece: string;
  wavelength: string;
  spotSize: string;
  frequency: string;
  energy: string;
  interval: string;
  cautions: string[];
}

const MODE_LABEL: Record<PicoMode, string> = {
  "standard": "Standard",
  "dual-ptp": "Dual Pulse / PTP",
  "multipulse": "Multipulse",
  "long-pulse": "Long Pulse",
};

interface FuncDef {
  mode: PicoMode;
  handpiece: string;
  wavelength: string;
  spotSize: string;
  frequency: string;
  energy: string;
  interval: string;
  cautions: string[];
}

// Bazowa tabela z instrukcji EL950 (str. 12–14)
const TABLE: Record<PicoFunction, FuncDef> = {
  "tattoo-dark": {
    mode: "standard",
    handpiece: "Domyślny (srebrny)",
    wavelength: "1064 nm",
    spotSize: "4–10 mm",
    frequency: "2–4 Hz",
    energy: "100–900 mJ",
    interval: "30–60 dni",
    cautions: [
      "Tatuaże ciemne (czarny, granatowy, niebieski, fiolet) — 1064 nm.",
      "Start od niższej energii i większej plamki; zmniejszaj plamkę, by zwiększyć gęstość energii.",
    ],
  },
  "tattoo-warm": {
    mode: "standard",
    handpiece: "Domyślny (srebrny)",
    wavelength: "532 nm",
    spotSize: "5–10 mm",
    frequency: "2–3 Hz",
    energy: "50–600 mJ",
    interval: "45–60 dni",
    cautions: [
      "Tatuaże ciepłe (czerwony, pomarańczowy, żółty, zielony) — 532 nm.",
      "532 nm silnie absorbowane przez melaninę — ostrożnie u fototypów IV–VI.",
    ],
  },
  "tattoo-light": {
    mode: "dual-ptp",
    handpiece: "Domyślny (srebrny)",
    wavelength: "1064 nm",
    spotSize: "3–10 mm",
    frequency: "2–3 Hz",
    energy: "600–2000 mJ",
    interval: "30–45 dni",
    cautions: [
      "Tryb Dual Pulse / Multipulse — energia rozbita na dwa szybkie strzały.",
      "Bezpieczniejsze dla fototypów IV–VI i znamion barwnikowych.",
      "Tylko domyślna głowica, tylko 1064 nm.",
    ],
  },
  "spot-mole": {
    mode: "standard",
    handpiece: "Domyślny (srebrny)",
    wavelength: "1064 nm lub 532 nm",
    spotSize: "2–5 mm",
    frequency: "1–2 Hz",
    energy: "100–300 mJ",
    interval: "30–45 dni",
    cautions: [
      "Punktowe przebarwienia / piegi / pieprzyki — mała plamka, niska częstotliwość.",
      "Cel: natychmiastowe rozjaśnienie/zmętnienie zmiany bez bielenia skóry wokół.",
    ],
  },
  "onychomycosis": {
    mode: "standard",
    handpiece: "Domyślny (srebrny)",
    wavelength: "1064 nm",
    spotSize: "4–7 mm",
    frequency: "3–5 Hz",
    energy: "600–900 mJ",
    interval: "30–45 dni",
    cautions: [
      "Realistyczne oczekiwania — często terapia łączona z leczeniem przeciwgrzybiczym.",
      "Równomierne ocieplenie płytki, kilka przejść bez stackingu.",
    ],
  },
  "pores-hair": {
    mode: "long-pulse",
    handpiece: "Domyślny (srebrny) lub Blue",
    wavelength: "1064 nm",
    spotSize: "10 mm",
    frequency: "0,5–1 Hz",
    energy: "od 12 J/cm² (fluencja)",
    interval: "30 dni",
    cautions: [
      "Long Pulse = mechanizm fototermiczny (nie fotomechaniczny).",
      "Wyłącznie plamka 10 mm dla redukcji włosa — mniejsza grozi oparzeniem.",
      "Nie do długich sesji ogólnoustrojowych — tylko twarz/szyja.",
    ],
  },
  "rejuvenation-fine": {
    mode: "standard",
    handpiece: "Red (mikrosoczewki, siatka okrągła)",
    wavelength: "1064 nm lub 532 nm",
    spotSize: "Default (fraction. siatka)",
    frequency: "3–7 Hz",
    energy: "600+ mJ",
    interval: "30–45 dni",
    cautions: [
      "Fraction. mikrowiązki — szybka regeneracja, mały downtime.",
      "Lekkie przebarwienia / piegi nienaczyniowe / fotoodmładzanie pełnotwarzowe.",
    ],
  },
  "pigment-deep": {
    mode: "standard",
    handpiece: "Golden (mikrosoczewki, siatka kwadratowa)",
    wavelength: "1064 nm",
    spotSize: "Default (fraction. siatka)",
    frequency: "3–7 Hz",
    energy: "600+ mJ",
    interval: "30–45 dni",
    cautions: [
      "Dedykowane do głębokich / opornych przebarwień.",
      "Łączyć z fotoprotekcją SPF 50+ między sesjami.",
    ],
  },
  "broad-pores": {
    mode: "standard",
    handpiece: "Blue (rozproszona, duża plamka)",
    wavelength: "1064 nm",
    spotSize: "Default",
    frequency: "3–6 Hz",
    energy: "600+ mJ",
    interval: "30–45 dni",
    cautions: [
      "Sonda Blue = pojedyncza rozproszona plamka, niższa energia szczytowa.",
      "Praca dużymi przejściami — pory, ujednolicenie tonu, łagodne odświeżenie.",
    ],
  },
  "melasma": {
    mode: "standard",
    handpiece: "Honeycomb (755 nm)",
    wavelength: "755 nm",
    spotSize: "Default (honeycomb)",
    frequency: "3–6 Hz",
    energy: "600+ mJ",
    interval: "30–45 dni",
    cautions: [
      "755 nm ≈ 3× silniejsza absorpcja melaniny niż 1064 nm — najselektywniejsza.",
      "Fototypy IV–VI: zaczynaj od najniższej energii, krótkie pasy testowe.",
    ],
  },
  "carbon-peel": {
    mode: "standard",
    handpiece: "Carbon Peeling",
    wavelength: "1064 nm",
    spotSize: "Default",
    frequency: "2–4 Hz",
    energy: "500–1000 mJ",
    interval: "7–14 dni",
    cautions: [
      "Nałóż cienką warstwę lotionu węglowego, odczekaj aż wniknie w pory.",
      "Zabieg powierzchowny — krótkie odstępy, seria 4–6 sesji.",
    ],
  },
};

export const FUNCTION_LABELS: Record<PicoFunction, string> = {
  "tattoo-dark": "Tatuaż — kolory zimne (czarny, granatowy, niebieski, fiolet)",
  "tattoo-warm": "Tatuaż — kolory ciepłe (czerwony, pomarańczowy, żółty, zielony)",
  "tattoo-light": "Tatuaż jasny / znamię barwnikowe",
  "spot-mole": "Piegi / przebarwienia punktowe / pieprzyki",
  "onychomycosis": "Grzybica paznokci",
  "pores-hair": "Rozszerzone pory / cienki włos meszkowy",
  "rejuvenation-fine": "Fotoodmładzanie / lekkie przebarwienia",
  "pigment-deep": "Głębokie / oporne przebarwienia",
  "broad-pores": "Duża powierzchnia / sweeping",
  "melasma": "Melasma / rozjaśnianie skóry",
  "carbon-peel": "Carbon peel (Hollywood / Black Doll)",
};

export const FUNCTION_GROUPS: { group: string; items: PicoFunction[] }[] = [
  { group: "Tatuaże", items: ["tattoo-dark", "tattoo-warm", "tattoo-light"] },
  { group: "Przebarwienia", items: ["spot-mole", "rejuvenation-fine", "pigment-deep", "melasma"] },
  { group: "Skóra / pory", items: ["broad-pores", "pores-hair", "carbon-peel"] },
  { group: "Inne", items: ["onychomycosis"] },
];

const phototypeCaution = (p: Phototype, fn: PicoFunction): string[] => {
  const notes: string[] = [];
  if ((p === "V" || p === "VI") && (fn === "tattoo-warm" || fn === "melasma" || fn === "rejuvenation-fine")) {
    notes.push("Fototyp V–VI: zacznij od najniższej energii (np. −20%) i wydłuż odstępy między sesjami.");
  }
  if ((p === "I" || p === "II") && fn === "melasma") {
    notes.push("Fototyp I–II: 755 nm zwykle akceptowane dobrze — celuj w środek zakresu energii.");
  }
  if ((p === "IV" || p === "V" || p === "VI") && fn === "tattoo-light") {
    notes.push("Dla ciemniejszych fototypów preferuj tryb Multipulse zamiast Dual Pulse, by zminimalizować PIH.");
  }
  return notes;
};

export function recommend(fn: PicoFunction, phototype: Phototype): PicoRecommendation {
  const def = TABLE[fn];
  return {
    mode: def.mode,
    modeLabel: MODE_LABEL[def.mode],
    handpiece: def.handpiece,
    wavelength: def.wavelength,
    spotSize: def.spotSize,
    frequency: def.frequency,
    energy: def.energy,
    interval: def.interval,
    cautions: [...def.cautions, ...phototypeCaution(phototype, fn)],
  };
}
