// Baza wiedzy objawów MSC — wyekstrahowana przez AI z załączonych raportów klinicznych
// (Łojotokowa, Sucha/Xerosis, Naczyniowo-reaktywna/CEA+ETR, Dojrzała opadająca/Glogau+Merz,
// Blizny/tekstura/PIE/PIH). Każda lista jest stałą — formularz dynamicznie pobiera
// charakterystyczne cechy + objawy prodromalne pasujące do wstępnego fenotypu.

import type { MscPhenotype } from "./msc-code";

export const FENOTYP_HINTS: { value: MscPhenotype | "unknown"; label: string; hint: string }[] = [
  { value: "unknown", label: "Nie wiem — niech AI rozpozna", hint: "Profil dobierze model" },
  { value: "SEB", label: "Łojotokowa (SEB)", hint: "Sebum + zapalenie, strefa T" },
  { value: "XER", label: "Sucha (XER)", hint: "Xerosis, wysoki TEWL, szorstkość" },
  { value: "VAS", label: "Naczyniowo-reaktywna (VAS)", hint: "Rumień, flushing, teleangiektazje" },
  { value: "AGE", label: "Dojrzała / opadająca (AGE)", hint: "Ptoza, dyschromie, atrofia" },
  { value: "OIL", label: "Tłusta (OIL)", hint: "Nadmiar sebum bez zapalenia" },
  { value: "MIX", label: "Mieszana (MIX)", hint: "T tłusta, policzki suche" },
  { value: "NOR", label: "Normalna (NOR)", hint: "Bariera w równowadze" },
  { value: "CIC", label: "Z bliznami (CIC)", hint: "Defekty potrądzikowe" },
  { value: "REM", label: "Przebudowana (REM)", hint: "Faza utrzymania" },
];

export const LUSZCZENIE = [
  { value: "brak", label: "Brak" },
  { value: "drobne", label: "Drobnopłatkowe" },
  { value: "grube", label: "Grubopłatkowe / blaszki" },
  { value: "tluste_zoltawe", label: "Tłuste, żółtawe (łojotokowe)" },
] as const;

export const GRUDKI = [
  { value: "brak", label: "Brak grudek" },
  { value: "pojedyncze", label: "Pojedyncze grudki" },
  { value: "grudki_krosty", label: "Grudki + krosty zapalne" },
  { value: "liczne", label: "Liczne, rozsiane" },
  { value: "guzkowe", label: "Guzkowe / głębokie" },
] as const;

export const TELEANGIEKTAZJE = [
  { value: "brak", label: "Brak" },
  { value: "pojedyncze", label: "Pojedyncze (skrzydełka nosa)" },
  { value: "siatka", label: "Siatka rozsiana (ETR)" },
] as const;

// Skala CEA (Clinician Erythema Assessment) — z raportu naczyniowego
export const RUMIEN_CEA = [
  { value: 0, label: "0 — czysta" },
  { value: 1, label: "1 — śladowe zaczerwienienie" },
  { value: 2, label: "2 — łagodny rumień" },
  { value: 3, label: "3 — umiarkowany rumień" },
  { value: 4, label: "4 — ogniste zaczerwienienie" },
] as const;

// Strefy twarzy z raportów (Topografia ognisk zapalnych + zony łojotokowe + linia żuchwy)
export const LOKALIZACJE = [
  "Strefa T (czoło + nos)",
  "Gładzina (między brwiami)",
  "Skrzydełka nosa",
  "Fałdy nosowo-wargowe",
  "Policzki — środkowo",
  "Policzki — bocznie",
  "Okolice jarzmowe",
  "Broda",
  "Okolice ust (perioral)",
  "Linia żuchwy / owal twarzy",
  "Powieki / dolina łez",
  "Skronie",
  "Owłosiona skóra głowy",
  "Brwi / okolica nadbrwiowa",
  "Szyja i dekolt",
] as const;

// Objawy CHARAKTERYSTYCZNE per fenotyp (z raportów + DermNet/SDASI/Glogau/Merz/Lemperle)
export const OBJAWY_CHARAKTERYSTYCZNE: Record<string, string[]> = {
  SEB: [
    "Błyszczenie strefy T",
    "Tłuste, żółtawe łuski",
    "Rumień łososiowo-różowy w fałdach",
    "Zaskórniki zamknięte (brzegi nosa, broda)",
    "Rozszerzone ujścia łojowe na nosie",
    "Świąd w czasie zaostrzeń (Malassezia)",
  ],
  XER: [
    "Uczucie ściągnięcia po myciu",
    "Drobne łuszczenie / pylenie naskórka",
    "Matowość, spadek L* (CIELAB)",
    "Szorstkość pod palcami",
    "Pieczenie po nakładaniu kosmetyków",
    "Drobne zmarszczki odwodnieniowe",
    "Rumień subkliniczny (uszkodzona bariera)",
  ],
  VAS: [
    "Rumień rozlany (CEA 2–3)",
    "Flushing po wyzwalaczach",
    "Teleangiektazje (skrzydełka nosa, policzki)",
    "Pieczenie / szczypanie po kosmetykach",
    "Nadwrażliwość na temperaturę",
    "Wzór motyla na środku twarzy",
    "Uczucie gorąca bez bodźca",
  ],
  AGE: [
    "Ptoza linii żuchwy (Merz 1–3)",
    "Bruzdy nosowo-wargowe (Lemperle 2–4)",
    "Rynienka łez / tear trough",
    "Lentigines / plamy soczewicowate",
    "Atrofia naskórka (cienka, przeźroczysta)",
    "Pory wertykalne (łezkowate)",
    "Spadek świetlności (Radiance)",
    "Zmarszczki statyczne kącików oczu",
    "Hipertonia mięśni obniżających (maska smutku)",
  ],
  OIL: [
    "Nadmiar sebum bez stanu zapalnego",
    "Rozszerzone pory okrągłe",
    "Świecąca cera w ciągu dnia",
  ],
  MIX: [
    "Tłusta strefa T",
    "Suche policzki",
    "Łuszczenie wokół skrzydełek nosa",
  ],
  NOR: [
    "Jednolity koloryt",
    "Bariera w równowadze, brak TEWL",
    "Brak wykwitów aktywnych",
  ],
  CIC: [
    "Blizny ice-pick (V, <2 mm)",
    "Blizny boxcar (U, 1.5–4 mm)",
    "Blizny rolling (M, >4 mm, faliste)",
    "PIE — rumień pozapalny (dno blizn)",
    "PIH — przebarwienia pozapalne",
    "Rozszerzone, łezkowate pory",
  ],
  REM: [
    "Utrzymanie efektu po serii zabiegów",
    "Stabilny koloryt i tekstura",
  ],
};

// Objawy PRODROMALNE per fenotyp — zwiastuny zaostrzenia (z raportów)
export const OBJAWY_PRODROMALNE: Record<string, string[]> = {
  SEB: [
    "Świąd skóry głowy / brwi 24–48 h przed wykwitem",
    "Wzmożone wydzielanie łoju (Sebum Excretion Rate)",
    "Drobne łuszczenie wokół skrzydełek nosa",
    "Uczucie gorącej strefy T",
    "Zaostrzenie po stresie / niedoborze snu",
  ],
  XER: [
    "Uczucie ściągnięcia po myciu (sygnał TEWL)",
    "Sezonowość — zima / klimatyzacja",
    "Pieczenie po standardowych kosmetykach",
    "Drobne, niewidoczne łuski przy świetle bocznym",
    "Mrowienie / parestezje skórne",
  ],
  VAS: [
    "Uderzenia gorąca po alkoholu / kawie / ostrej potrawie",
    "Pieczenie po SPF lub kwasach AHA/BHA",
    "Flushing emocjonalny (stres, zawstydzenie)",
    "Reakcja na zmianę temperatury (mróz → ciepło)",
    "Uczucie pulsowania w policzkach",
  ],
  AGE: [
    "Subiektywne pogorszenie owalu w lustrze",
    "Poranny obrzęk powiek / doliny łez",
    "Hipertonia mięśnia marszczącego brwi",
    "Pogorszenie po nieprzespanej nocy (deficyt NREM/HGH)",
    "Self-neglect (zaniedbanie pielęgnacji — sygnał psychodermatologiczny)",
  ],
  OIL: [
    "Błyszczenie 2–3 h po umyciu",
    "Większy łojotok przed miesiączką",
  ],
  MIX: [
    "Sezonowe przesunięcia (lato — bardziej tłusta, zima — sucha)",
  ],
  NOR: [],
  CIC: [
    "Zaostrzenie PIE po słońcu",
    "Pociemnienie PIH bez fotoprotekcji",
    "Świąd w obrębie świeżych blizn",
  ],
  REM: [
    "Pogorszenie po przerwaniu protokołu home-care",
  ],
};

// Wyzwalacze uniwersalne (cross-fenotyp)
export const WYZWALACZE = [
  "Alkohol",
  "Ostre potrawy",
  "Gorące napoje",
  "Wysoka temperatura otoczenia",
  "Mróz / wiatr",
  "Stres emocjonalny",
  "Niedobór snu",
  "Słońce / UV - brak ekspozycji",
  "Wahania hormonalne (cykl, menopauza)",
  "Nowe kosmetyki",
  "Kwasy AHA/BHA",
  "Retinoidy",
] as const;

export function getCharakterystyczne(fenotyp: string): string[] {
  return OBJAWY_CHARAKTERYSTYCZNE[fenotyp] ?? [];
}
export function getProdromalne(fenotyp: string): string[] {
  return OBJAWY_PRODROMALNE[fenotyp] ?? [];
}
