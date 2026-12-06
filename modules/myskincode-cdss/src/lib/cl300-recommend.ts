// Logika doboru parametrów dla lasera CL300 (755 nm Alex / 1064 nm Nd:YAG)
// Źródło: instrukcja CL300 — Quick Reference Chart (str. 22–32).
// Zakresy urządzenia: Nd:YAG — fluencja 1–110 J/cm², czas impulsu od 0,5 ms.
// UWAGA: wartości referencyjne. Każdy zabieg wymaga testu plamki przez wykwalifikowany personel.

export type Phototype = "I" | "II" | "III" | "IV" | "V" | "VI";
export type BodyArea =
  | "face"
  | "upper-lip"
  | "axilla"
  | "bikini"
  | "arms"
  | "legs"
  | "trunk"
  | "back";
export type TreatmentType =
  | "hair-fine"
  | "hair-medium"
  | "hair-coarse"
  | "telangiectasia"
  | "leg-veins"
  | "hemangioma"
  | "onychomycosis"
  | "rejuvenation";

export interface Recommendation {
  wavelength: string;
  pulseWidth: string;
  spotSize: string;
  fluence: string;
  frequency: string;
  cooling: string;
  notes: string[];
}

const phototypeNeedsYag = (p: Phototype) => p === "IV" || p === "V" || p === "VI";

const spotByArea: Record<BodyArea, string> = {
  "face": "10–12 mm",
  "upper-lip": "10 mm",
  "axilla": "12–16 mm",
  "bikini": "12–16 mm",
  "arms": "16–18 mm",
  "legs": "16–18 mm",
  "trunk": "16–18 mm",
  "back": "16–18 mm",
};

const hairPulse = (type: TreatmentType, yag: boolean): string => {
  if (type === "hair-fine") return yag ? "10–20 ms" : "3–10 ms";
  if (type === "hair-medium") return yag ? "20–40 ms" : "10–20 ms";
  if (type === "hair-coarse") return yag ? "30–60 ms" : "10–30 ms";
  return "";
};

const hairFluence = (type: TreatmentType, p: Phototype): string => {
  // konserwatywne pasma startowe
  const base: Record<string, [number, number]> = {
    "hair-fine": [14, 22],
    "hair-medium": [18, 28],
    "hair-coarse": [24, 40],
  };
  const [lo, hi] = base[type] ?? [16, 24];
  // niższe dla ciemniejszych fototypów
  const shift = p === "V" ? -4 : p === "VI" ? -6 : p === "IV" ? -2 : 0;
  return `${lo + shift}–${hi + shift} J/cm² (start od dolnej wartości)`;
};

export function recommend(
  phototype: Phototype,
  area: BodyArea,
  treatment: TreatmentType,
): Recommendation {
  const yag = phototypeNeedsYag(phototype) || treatment !== "hair-fine" && treatment !== "hair-medium" && treatment !== "hair-coarse" ? true : false;
  const isHair = treatment.startsWith("hair-");

  if (isHair) {
    const useYag = phototypeNeedsYag(phototype);
    return {
      wavelength: useYag ? "Nd:YAG 1064 nm" : "Aleksandryt 755 nm",
      pulseWidth: hairPulse(treatment, useYag),
      spotSize: spotByArea[area],
      fluence: hairFluence(treatment, phototype),
      frequency: "0,5–1 Hz · overlap 10–15%",
      cooling: useYag ? "Cryogen / kontaktowe — intensywne" : "Cryogen / kontaktowe — standardowe",
      notes: [
        "Wykonaj 2–3 plamki testowe i zwiększaj fluencję małymi krokami do uzyskania okołomieszkowego rumienia/obrzęku.",
        useYag
          ? "Dla fototypów IV–VI lub skóry opalonej preferuj Nd:YAG z dłuższym impulsem i silnym chłodzeniem."
          : "Dla fototypów I–III, nieopalonych — 755 nm zapewnia lepszą absorpcję melaniny.",
        "Nie nakładaj impulsów (stacking). Odstępy: twarz 4–6 tyg., ciało 6–8 tyg.",
      ],
    };
  }

  switch (treatment) {
    case "telangiectasia":
      return {
        wavelength: "Nd:YAG 1064 nm",
        pulseWidth: "1–3 ms (mikronaczynia twarzy — TRT rzędu ms; dla większych/głębszych do 10 ms)",
        spotSize: "3–6 mm",
        fluence: "Start od dolnej wartości tabeli urządzenia, miareczkuj do skurczu naczynia bez bielenia naskórka.",
        frequency: "Pojedyncze przejście, overlap max 10–15%",
        cooling: "Silne chłodzenie kontaktowe / cryogen",
        notes: [
          "Krótki impuls 1–3 ms koaguluje cienkie kapilary (rumień trądziku różowatego, pajączki) bez purpury i wybroczyn — w przeciwieństwie do klasycznych 20–40 ms.",
          "Dodatkowo hamuje angiogenezę, ograniczając nawroty rumienia. Re-zabieg co 6–8 tygodni.",
          "Nigdy nie strzelaj w obrębie kostnej krawędzi oczodołu.",
        ],
      };

    case "leg-veins":
      return {
        wavelength: "Nd:YAG 1064 nm",
        pulseWidth: "10–30 ms",
        spotSize: "3–6 mm",
        fluence: "Konserwatywnie wg tabeli; miareczkuj do natychmiastowego ściemnienia/skurczu naczynia bez plamicy.",
        frequency: "Pojedyncze przejście",
        cooling: "Silne chłodzenie",
        notes: [
          "Naczynia 1–3 mm. Nie leczyć żylaków/refluksu bez diagnostyki naczyniowej.",
          "Re-zabieg co 8–12 tygodni. Unikać słońca.",
        ],
      };
    case "hemangioma":
      return {
        wavelength: "Nd:YAG 1064 nm",
        pulseWidth: "10–30 ms",
        spotSize: "3–6 mm",
        fluence: "Start nisko wg tabeli; miareczkuj do zmiany koloru/zapadnięcia z zachowaniem naskórka.",
        frequency: "Pojedyncze przejście",
        cooling: "Bardzo dobre chłodzenie",
        notes: ["Odstępy 6–8 tygodni.", "Dotyczy zmian głębszych/mieszanych, nie powierzchownych cherry angioma."],
      };
    case "onychomycosis":
      return {
        wavelength: "Nd:YAG 1064 nm",
        pulseWidth: "20–40 ms",
        spotSize: "3–6 mm",
        fluence: "Start nisko wg tabeli; zwiększaj do równomiernego ocieplenia płytki bez uszkodzenia skóry wokół.",
        frequency: "1–2 wolne przejścia",
        cooling: "Chłodzenie skóry okołopaznokciowej",
        notes: ["Odstępy 4–6 tyg.", "Realistyczne oczekiwania — rozważ terapię łączoną z leczeniem standardowym."],
      };
    case "rejuvenation":
      return {
        wavelength: "Nd:YAG 1064 nm (submilisekundowy — Laser Genesis)",
        pulseWidth: "0,1 ms (złoty środek neokolagenezy — TRT melanocytu)",
        spotSize: spotByArea[area],
        fluence: "Niskie–średnie wg tabeli urządzenia; cel: bazowe podgrzanie skóry właściwej do 40–42 °C, rumień bez bielenia.",
        frequency: "5–10 Hz · 2–3 przejścia z lekkim overlapem (kumulatywne depozyty ciepła)",
        cooling: "Cryogen / chłodzenie kontaktowe — łagodne (nie wygaszać efektu termicznego)",
        notes: [
          "Impuls 0,1 ms = czas relaksacji termicznej melanocytu — wyzwala HSP70, TGF-β, syntezę kolagenu I/III i neoelastogenezę bez okresu rekonwalescencji (zero downtime, lunch-time procedure).",
          "Moc szczytowa 5000 W i duża plamka pozwalają deponować energię w warstwie siateczkowatej bez przegrzewania naskórka.",
          "Seria 4–6 zabiegów co 3–4 tygodnie. Rygorystyczna fotoprotekcja po zabiegu (SPF 50+).",
        ],
      };

  }

  // fallback
  return {
    wavelength: yag ? "Nd:YAG 1064 nm" : "Aleksandryt 755 nm",
    pulseWidth: "—",
    spotSize: spotByArea[area],
    fluence: "—",
    frequency: "—",
    cooling: "—",
    notes: [],
  };
}
