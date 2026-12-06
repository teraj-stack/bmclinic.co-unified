import bujokLogoAsset from "@/assets/bujok-logo.webp.asset.json";

export type DeviceParam = { label: string; value: string };

export type DeviceBrand = { name: string; logoUrl: string };

export const BUJOK_MEDICAL: DeviceBrand = {
  name: "Bujok Medical",
  logoUrl: bujokLogoAsset.url,
};

export type Device = {
  id: string;
  name: string;
  short: string;
  category: string;
  params: DeviceParam[];
  brand?: DeviceBrand;
};


const RAW_DEVICES: Device[] = [
  {
    id: "picoking",
    name: "PicoKing EL950",
    short: "Laser pikosekundowy 1064/755/532 nm",
    category: "Laser pigmentowy / odmładzający",
    params: [
      { label: "Długości fali", value: "1064 / 755 / 532 nm" },
      { label: "Czas impulsu", value: "350 ps" },
      { label: "Tryby", value: "Honeycomb 755 nm, Hollywood Peel (carbon), Golden 1064 nm fractional" },
      { label: "Wskazania", value: "melanina, lentigo, tatuaże, faktura, sebostaza, blizny" },
    ],
  },
  {
    id: "cl300",
    name: "CL300",
    short: "Aleksandryt 755 nm + Nd:YAG 1064 nm long-pulse",
    category: "Laser naczyniowy / depilacyjny",
    params: [
      { label: "Długości fali", value: "755 nm + 1064 nm" },
      { label: "Moc szczytowa", value: "5000 W" },
      { label: "Czas impulsu", value: "0,1–300 ms" },
      { label: "Wskazania", value: "naczynia, melasma (dual toning), depilacja każdego fototypu, HSP→neokolagenoza" },
    ],
  },
  {
    id: "ipl",
    name: "BM14 / IPLS1 (IPL)",
    short: "IPL z filtrami 430–750 nm",
    category: "Światło impulsowe",
    params: [
      { label: "Filtry", value: "430 / 480 / 515 / 530 / 560 / 590 / 640 / 695 / 750 nm" },
      { label: "430–480 nm", value: "porfiryny Malassezia i C. acnes" },
      { label: "560–590 nm", value: "naczynia, rumień" },
      { label: "640–750 nm", value: "depilacja, lifting termiczny" },
    ],
  },
  {
    id: "cap",
    name: "CAP — Plazma zimna",
    short: "Cold Atmospheric Plasma (Ar/He)",
    category: "Plazma / sterylizacja",
    params: [
      { label: "Gaz", value: "Argon / Hel" },
      { label: "Mechanizm", value: "ROS/RNS, łuk mikroelektryczny" },
      { label: "Efekty", value: "sterylizacja (Malassezia, S. aureus), stymulacja fibroblastów, natychmiastowe napięcie" },
      { label: "Tryb", value: "non-invasive 1×/tydz." },
    ],
  },
  {
    id: "led",
    name: "LED PBM",
    short: "Photobiomodulation — 4 emitery",
    category: "Światłoterapia",
    params: [
      { label: "470 nm (120 W)", value: "anty-Malassezia / anty-C. acnes" },
      { label: "630 nm", value: "przeciwzapalne, redukcja rumienia" },
      { label: "660 nm", value: "fibroplazja, regeneracja" },
      { label: "850 nm (NIR)", value: "głęboka neokolagenoza, ECM remodeling" },
    ],
  },
  {
    id: "secret",
    name: "Secret 2.0 RF microneedling",
    short: "Frakcyjna RF mikroigłowa",
    category: "RF mikroigłowa",
    params: [
      { label: "Moc", value: "20 W" },
      { label: "Częstotliwość", value: "2 / 4 MHz" },
      { label: "Głowice", value: "bipolarne + monopolarne SmartCure" },
      { label: "Głębokość", value: "500–3000 µm" },
      { label: "Wskazania", value: "blizny, ptoza, remodeling skóry właściwej" },
    ],
  },
  {
    id: "tulowy",
    name: "Laser tulowo-erbowy 1927/1550 nm (Er:Glass + Thulium fiber)",
    short: "Hybrydowy laser frakcyjny nieablacyjny — Er:Glass 1550 nm + Thulium 1927 nm",
    category: "Laser frakcyjny nieablacyjny (NAFL)",
    params: [
      { label: "Długości fali", value: "1550 nm (Er:Glass, głęboko — do 1400 µm) + 1927 nm (Thulium, powierzchownie — do 200 µm)" },
      { label: "Chromofor", value: "woda tkankowa (selektywna fototermoliza)" },
      { label: "Tryby pracy", value: "frakcyjny (MTZ) / przesuwny (sliding) / nieinwazyjny / prywatny" },
      { label: "1550 nm — wskazania", value: "blizny zanikowe i przerostowe, rozstępy, zmarszczki statyczne, gruczoły łojowe, trądzik czynny, remodeling kolagenu" },
      { label: "1927 nm — wskazania", value: "melasma, lentigo, PIH, fotostarzenie, rumień, sebostaza, mikrozłuszczanie MEND" },
      { label: "1550 nm — parametry bazowe (skóra III)", value: "blizny: 10 W / 1,4 ms / 14 mJ / 0,5 mm • zmarszczki/rozstępy: 10 W / 1 ms / 10 mJ / 0,8 mm" },
      { label: "1927 nm — parametry bazowe (skóra III)", value: "pigmentacja/anty-trąd: 8 W / 1 ms / 8 mJ / 1,0 mm • wzrost włosów: 6 W / 1 ms / 6 mJ / 1,0 mm" },
      { label: "Tryb przesuwny 1927/1550 — lifting", value: "6 W / 1 ms / 6 mJ / 1,0 mm" },
      { label: "Tryb nieinwazyjny 1927/1550 — odmładzanie/sebum", value: "5 W / 1 ms / 5 mJ" },
      { label: "Skóra ciemna / wrażliwa / naczyniowa", value: "redukcja mocy o 20–40%, większa szerokość impulsu, większy dystans" },
      { label: "Interwały", value: "frakcyjny 30–60 dni (3–8 sesji), nieinwazyjny 7–15 dni (8–10 sesji)" },
      { label: "Downtime", value: "tryb frakcyjny: rumień 1–3 dni + MEND (zbrązowienie/szorstkość) 3–7 dni; nieinwazyjny: rumień <2 h" },
      { label: "Przeciwwskazania", value: "ciąża/laktacja, aktywna infekcja HSV, izotretynoina <6 mies., fototyp V–VI (wysokie ryzyko PIH — do 33%)" },
    ],
  },

];

export const DEVICES: Device[] = RAW_DEVICES.map((d) => ({ ...d, brand: d.brand ?? BUJOK_MEDICAL }));


export function getDevicesByIds(ids: string[]): Device[] {
  const set = new Set(ids);
  return DEVICES.filter((d) => set.has(d.id));
}

export function formatDevicesForPrompt(devices: Device[]): string {
  if (devices.length === 0) return "Brak — dobierz protokół bez wskazania konkretnego urządzenia.";
  return devices
    .map(
      (d) =>
        `- deviceId: "${d.id}"  ← użyj DOKŁADNIE tej wartości w polu devicePlan[].deviceId (małe litery, bez spacji, bez nazwy handlowej)\n  Nazwa handlowa (NIE wpisuj jej do deviceId): ${d.name} (${d.category})\n  Opis: ${d.short}\n  Parametry:\n${d.params
          .map((p) => `    • ${p.label}: ${p.value}`)
          .join("\n")}`,
    )
    .join("\n");
}
