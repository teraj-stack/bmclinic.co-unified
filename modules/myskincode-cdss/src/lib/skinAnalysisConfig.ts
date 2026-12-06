/**
 * Skin type catalog.
 *
 * The first four values keep the historical cosmetic classification the MVP
 * shipped with. The next five values are the clinical conditions the product
 * is actually meant to support as a patient-facing suggestive tool:
 *   - seborrhoeic       — łojotokowa (overactive sebaceous glands + barrier
 *                          disruption + flaking in sebaceous zones; distinct
 *                          from plain `oily` which lacks the inflammatory /
 *                          desquamation component).
 *   - vascular_reactive — naczynkowo-reaktywna (couperose-like; diffuse
 *                          flushing, visible telangiectasia, reactive to
 *                          thermal/dietary/topical triggers).
 *   - mature_sagging    — dojrzała / opadająca (chronic & photo-ageing: static
 *                          wrinkles, loss of contour, uneven pigmentation,
 *                          thinner skin).
 *   - scarred           — z bliznami (atrophic/boxcar/rolling post-acne or
 *                          post-injury scarring, durable architectural defects).
 *   - remodeled         — przebudowana (post-procedure maintenance phase: skin
 *                          already through laser / RF / medical peels, usually
 *                          in need of gentle upkeep, not aggressive actives).
 *
 * Keep the enum stable once emitted — it's persisted in DB rows and reflected
 * in the JSON schema sent to the LLM. Renames require a DB migration.
 */
export const supportedSkinTypes = [
  "dry",
  "oily",
  "combination",
  "normal",
  "seborrhoeic",
  "vascular_reactive",
  "mature_sagging",
  "scarred",
  "remodeled",
] as const;

export type SupportedSkinType = (typeof supportedSkinTypes)[number];

/**
 * Short Polish labels for each skin type. Used by server-side messaging and
 * mirrored in the client presentation layer (client/src/lib/skinAnalysisPresentation.ts).
 */
export const supportedSkinTypeLabels: Record<SupportedSkinType, string> = {
  dry: "Skóra sucha",
  oily: "Skóra tłusta",
  combination: "Skóra mieszana",
  normal: "Skóra normalna",
  seborrhoeic: "Skóra łojotokowa",
  vascular_reactive: "Skóra naczynkowo-reaktywna",
  mature_sagging: "Skóra dojrzała / opadająca",
  scarred: "Skóra z bliznami",
  remodeled: "Skóra przebudowana (po serii zabiegów)",
};

/**
 * Clinical differentiators per skin type. Injected into the system prompt so
 * the vision model has explicit criteria to disambiguate close-sounding
 * categories (e.g., oily vs seborrhoeic, mature vs remodeled).
 */
export const supportedSkinTypeClinicalCues: Record<SupportedSkinType, string> = {
  dry: "Skóra sucha: chronicznie niski poziom lipidów, matowość, szorstkość, napięcie, brak lub nieznaczny połysk sebum. Pory słabo widoczne.",
  oily: "Skóra tłusta: wyraźny połysk sebum, rozszerzone pory, szczególnie w strefie T, skłonność do zaskórników i niedoskonałości. BRAK wyraźnego złuszczania i przewlekłego rumienia okołomieszkowego.",
  combination: "Skóra mieszana: błyszczenie i rozszerzone pory głównie w strefie T przy jednoczesnym przesuszeniu, matowości lub napięciu policzków.",
  normal: "Skóra normalna: jednolita tekstura i koloryt, wyważone sebum, brak wyraźnych dysfunkcji bariery.",
  seborrhoeic: "Skóra łojotokowa: przetłuszczanie w strefach łojotokowych (fałdy nosowe, czoło, okolica międzybrwiowa, linia włosów) WSPÓŁISTNIEJĄCE z drobnym złuszczaniem żółtawych łusek, rumieniem okołomieszkowym oraz osłabioną barierą. Różni się od cery tłustej obecnością komponenty zapalnej i desquamacji.",
  vascular_reactive: "Skóra naczynkowo-reaktywna: rozlany rumień, telangiektazje, flushing po ciepłych bodźcach, nadwrażliwość bariery. Rumień dominuje jako cecha wiodąca, a nie tylko towarzysząca.",
  mature_sagging: "Skóra dojrzała / opadająca: widoczne zmarszczki statyczne, utrata jędrności, obniżenie konturu twarzy, ścieńczenie skóry, nierówny koloryt starzeniowy (plamy soczewicowate, poszarzenie). Różni się od skóry przebudowanej obecnością aktywnego starzenia, nie efektu po zabiegach.",
  scarred: "Skóra z bliznami: trwałe defekty architektoniczne — blizny atroficzne (boxcar, ice-pick, rolling), hipertroficzne lub potrądzikowe. Nierówna tekstura z widocznymi cieniami w światłach bocznych.",
  remodeled: "Skóra przebudowana: skóra po serii zabiegów gabinetowych (laser frakcyjny, RF mikroigłowa, peelingi medyczne, mezoterapia) w fazie utrzymania. Charakterystyczna nietypowa gładkość, jednolitość kolorytu, czasami delikatna wrażliwość pozabiegowa. Wymaga łagodnej pielęgnacji — nie rekomenduj silnych aktywów.",
};

export const photoGuidelines = [
  "Zdjęcie wykonaj najlepiej rano, krótko po przebudzeniu — skóra jest wtedy w stanie bazowym, bez wpływu aktywności dnia, stresu cieplnego czy kumulacji sebum.",
  "Odczekaj około 30 minut od umycia twarzy przed wykonaniem zdjęcia, aby bariera hydrolipidowa zdążyła wrócić do stanu naturalnego, a skóra przestała reagować czasowym zaczerwienieniem po myciu.",
  "Nie nakładaj przed zdjęciem żadnych kosmetyków: kremów, serum, toników, olejków, filtrów przeciwsłonecznych ani makijażu. Każdy produkt zafałszuje ocenę sebum, rumienia i bariery.",
  "Zdjęcie wykonaj w rozproszonym świetle dziennym, bez lampy błyskowej i bez filtrów upiększających.",
  "Nowe iPhone'y i flagowe Samsungi mogą automatycznie wygładzać skórę, rozjaśniać cienie i korygować kolor tuż po wykonaniu zdjęcia, więc wyłącz tryby beauty i podobne korekty, jeśli są aktywne.",
  "Główny skan referencyjny do oceny porównawczej i planowania konsultacyjnego na około 6 miesięcy najlepiej wykonuj w gabinecie.",
  "Podczas gabinetowego skanu trzymaj pod brodą fizyczną kartę MySkinCode Color Card, aby algorytm mógł odczytać referencję barwną i ograniczyć wpływ różnic sprzętowych oraz żółtego światła.",
  "Najlepiej pokaż skórę w stanie możliwie surowym, z wyraźnie widocznym czołem, nosem, policzkami i brodą.",
  "Ustaw twarz na wprost i unikaj mocnych cieni, które mogą maskować rumień, teksturę, rozszerzone pory lub pigmentację.",
  "Jeśli zdjęcie jest rozmazane, zbyt ciemne, prześwietlone, mocno kontrastowe albo wygląda na nadmiernie wygładzone przez automat aparatu, analiza powinna zwrócić niską pewność i poprosić o nowe ujęcie.",
] as const;

export const observedCharacteristicKeys = [
  "visible_pores",
  "shine",
  "dry_patches",
  "redness",
  "texture_irregularity",
  "comedonal_congestion",
  "dehydration_signs",
  "barrier_impairment",
  "vascular_reactivity",
] as const;

export const observedZones = [
  "forehead",
  "nose",
  "chin",
  "t_zone",
  "cheeks",
  "jawline",
  "full_face",
  "unknown",
] as const;

export const characteristicSeverities = ["low", "medium", "high"] as const;

export const observedCharacteristicCatalog = [
  {
    key: "visible_pores",
    label: "Widoczne pory",
    meaning: "Najczęściej sugerują wzmożoną produkcję sebum, szczególnie w strefie T.",
  },
  {
    key: "shine",
    label: "Błyszczenie",
    meaning: "Może wskazywać na nadmiar sebum, ale należy odróżnić je od naturalnego blasku skóry.",
  },
  {
    key: "dry_patches",
    label: "Przesuszone obszary",
    meaning: "Sugerują osłabienie bariery hydrolipidowej albo miejscowe przesuszenie skóry.",
  },
  {
    key: "redness",
    label: "Zaczerwienienie",
    meaning: "Może wskazywać na nadwrażliwość, komponentę naczyniową albo aktywną reaktywność skóry.",
  },
  {
    key: "texture_irregularity",
    label: "Nierówna tekstura",
    meaning: "Może współwystępować z przesuszeniem, zaskórnikami, podrażnieniem lub śladami po zmianach.",
  },
  {
    key: "comedonal_congestion",
    label: "Skłonność do zaskórników",
    meaning: "Najczęściej dotyczy nosa, brody i czoła przy skórze mieszanej lub tłustej.",
  },
  {
    key: "dehydration_signs",
    label: "Oznaki odwodnienia",
    meaning: "Napięcie i matowość mogą współwystępować z przetłuszczaniem, zwłaszcza w cerze mieszanej.",
  },
  {
    key: "barrier_impairment",
    label: "Osłabiona bariera hydrolipidowa",
    meaning: "Wskazuje na większą skłonność do utraty wody, szorstkości i podrażnienia.",
  },
  {
    key: "vascular_reactivity",
    label: "Reaktywność naczyniowa",
    meaning: "Sugeruje skórę skłonną do rumienia, flushingu i większej wrażliwości na bodźce.",
  },
] as const;

export const helpfulIngredients = [
  "łagodny preparat myjący o fizjologicznym pH 4,5-5,5",
  "niacynamid",
  "kwas azelainowy",
  "kwas salicylowy 1-2% stosowany strefowo w strefie T",
  "ceramidy",
  "kwas hialuronowy",
  "pantenol",
  "wąkrota azjatycka",
  "alantoina",
  "skwalan",
  "filtry mineralne SPF 30+ z tlenkiem cynku lub dwutlenkiem tytanu",
] as const;

export const cautionIngredients = [
  "Alcohol Denat.",
  "Ethanol",
  "Parfum",
  "Fragrance",
  "SLS",
  "SLES",
  "mentol",
  "kamfora",
  "olejek eukaliptusowy",
  "olejek z mięty pieprzowej",
  "witch hazel",
  "mocne peelingi mechaniczne",
  "wysokie stężenia kwasu glikolowego i innych AHA przy rumieniu",
  "olej kokosowy",
  "masło kakaowe",
  "olej z zarodków pszenicy",
  "lanolina",
  "isopropyl myristate",
] as const;

export const rednessLifestyleTriggers = [
  "alkohol",
  "bardzo gorące napoje",
  "pikantne potrawy",
  "żywność bogata w histaminę",
  "nagłe zmiany temperatury",
  "silny stres",
] as const;

export const skincareRecommendationCatalog = {
  gentle_cleansing: {
    title: "Łagodne oczyszczanie fizjologiczne",
    reason:
      "Dokument wskazuje, że agresywne odtłuszczanie może nasilać zarówno przesuszenie, jak i łojotok z odbicia, dlatego oczyszczanie powinno wspierać barierę naskórkową.",
    howToApply:
      "Rano i wieczorem stosuj delikatny preparat myjący o pH zbliżonym do skóry. Unikaj mydeł zasadowych, mocno pieniących żeli, szczoteczek i szorstkich akcesoriów.",
  },
  zonal_balance: {
    title: "Pielęgnacja strefowa dla strefy T",
    reason:
      "Przy widocznych porach, błyszczeniu lub skłonności do zaskórników warto działać miejscowo na obszary łojotokowe, bez przeciążania całej twarzy.",
    howToApply:
      "Wybieraj lekkie, niekomedogenne formuły i rozważ delikatny kwas salicylowy 1-2% wyłącznie na strefę T. Cięższe kremy omijaj na nosie, czole i brodzie.",
  },
  zonal_balance_and_barrier: {
    title: "Pielęgnacja strefowa i odbudowa bariery",
    reason:
      "Przy jednoczesnym przetłuszczaniu w strefie T oraz przesuszeniu policzków dokument zaleca podejście strefowe zamiast jednego produktu na całą twarz.",
    howToApply:
      "Na strefę T wprowadzaj lekkie, niekomedogenne formuły i ewentualnie BHA stosowane miejscowo, a na policzki nakładaj krem z ceramidami, humektantami i składnikami kojącymi.",
  },
  barrier_repair: {
    title: "Odbudowa bariery i nawilżenie",
    reason:
      "Widoczne przesuszenie, szorstkość lub oznaki odwodnienia sugerują potrzebę ograniczenia TEWL i wsparcia naturalnej warstwy ochronnej skóry.",
    howToApply:
      "Sięgaj po kremy i sera z ceramidami, kwasem hialuronowym, pantenolem, alantoiną lub centellą. Unikaj częstego złuszczania i silnie odtłuszczających kosmetyków.",
  },
  redness_and_spf: {
    title: "Wyciszanie rumienia i całoroczna fotoprotekcja",
    reason:
      "Przy rumieniu i reaktywności naczyniowej dokument podkreśla znaczenie składników kojących oraz codziennej ochrony UV jako podstawy pielęgnacji.",
    howToApply:
      "Rozważ delikatne formuły z niacynamidem lub kwasem azelainowym, a każdego ranka stosuj mineralny filtr SPF 30+ o lekkiej, niekomedogennej formule.",
  },
  mineral_spf: {
    title: "Codzienna fotoprotekcja mineralna SPF 30+",
    reason:
      "Stała ochrona UV pomaga ograniczać reaktywność, pogłębianie rumienia i wtórne nasilenie stanów zapalnych oraz tekstury skóry.",
    howToApply:
      "Każdego ranka nakładaj szerokopasmowy filtr mineralny SPF 30+ i dobieraj lekkie formuły odpowiednie dla skóry mieszanej lub wrażliwej.",
  },

  // ----- Nowe bundle'e przypisane do 5 dodatkowych klas klinicznych -----

  seborrhoeic_balance: {
    title: "Bilans łojotokowej bariery",
    reason:
      "Skóra łojotokowa wymaga jednoczesnej kontroli nadprodukcji sebum i odbudowy zaburzonej bariery. Agresywne odtłuszczanie nasila problem przez mechanizm łojotoku z odbicia.",
    howToApply:
      "Rano i wieczorem delikatny preparat myjący o pH 5. Punktowy BHA 1-2% w strefach łojotokowych 3-4× w tygodniu. Nawilżenie z niacynamidem i cynkiem PCA. Unikaj okluzyjnych olejów roślinnych, silnych peelingów mechanicznych i produktów z SLS.",
  },
  vascular_calming: {
    title: "Wyciszanie komponenty naczyniowej",
    reason:
      "Przy skórze naczynkowo-reaktywnej priorytetem jest redukcja bodźców nasilających rumień i flushing oraz wzmacnianie bariery. Aktywne złuszczanie i rozgrzewanie są przeciwwskazane.",
    howToApply:
      "Sera z centellą, pantenolem, rutyną, niacynamidem. Nawilżenie z ceramidami. Codzienna mineralna fotoprotekcja SPF 30-50. Unikaj alcohol denat., kompozycji zapachowych, mentolu, kamfory, gorącej wody i saun. Obserwuj wpływ alkoholu, ostrych potraw i gorących napojów.",
  },
  mature_firming: {
    title: "Wsparcie jędrności i odnowy",
    reason:
      "Skóra dojrzała i opadająca potrzebuje stymulacji fibroblastów oraz ochrony antyoksydacyjnej, aby spowolnić utratę kolagenu i fotostarzenie. Rutyna ma być stopniowa, bez szoku dla bariery.",
    howToApply:
      "Rano: witamina C 10-15%, lekkie nawilżenie, mineralny SPF 50. Wieczorem: retinoid w niskim stężeniu 2-3× w tygodniu (wprowadzany stopniowo), peptydy biomimetyczne w dni bez retinoidu, krem z ceramidami i skwalanem. Unikaj agresywnych peelingów mechanicznych i wysokiego stężenia AHA bez konsultacji.",
  },
  scar_texture_support: {
    title: "Pielęgnacja skóry z bliznami",
    reason:
      "Blizny potrądzikowe i pozabiegowe wymagają wsparcia procesów remodelingu kolagenu. Dobrze prowadzona pielęgnacja domowa przygotowuje skórę do procedur gabinetowych i podtrzymuje ich efekt.",
    howToApply:
      "Łagodne oczyszczanie fizjologiczne, niacynamid 5% i kwas azelainowy przy współistniejącym rumieniu pozapalnym. Wieczorem retinol 0,3-0,5% stopniowo (jeśli tolerowany). Mineralny SPF 50 codziennie. Na blizny powierzchniowe — produkty silikonowe lub opatrunki żelowe. Dalsze decyzje (peelingi, laser, RF mikroigłowa) tylko z gabinetem.",
  },
  post_procedure_maintenance: {
    title: "Utrzymanie rezultatu po zabiegach",
    reason:
      "Skóra przebudowana po serii zabiegów gabinetowych jest w fazie konsolidacji rezultatu. Intensywne aktywy i nowe procedury mogą rozregulować wypracowany efekt lub wywołać nadreaktywność.",
    howToApply:
      "Łagodna rutyna podtrzymująca: delikatne oczyszczanie, serum z ceramidami i kwasem hialuronowym, krem regenerujący z pantenolem. Rano witamina C w niskim stężeniu (do 10%) i mineralny SPF 50 codziennie. Przez 4-6 tygodni po ostatnim zabiegu — BEZ retinoidów, silnych kwasów i peelingów enzymatycznych, chyba że specjalista wyraźnie zaleci inaczej.",
  },
} as const;

export const cautionNoteCatalog = {
  barrier_protection:
    "Unikaj agresywnego odtłuszczania skóry. Przy przesuszeniu lub odwodnieniu lepiej sprawdzają się łagodne formuły myjące o fizjologicznym pH niż mocne żele z SLS lub SLES.",
  comedogenic_heaviness:
    "Przy skłonności do błyszczenia i zaskórników ogranicz ciężkie produkty leave-on o wyższym potencjale komedogennym, takie jak olej kokosowy, masło kakaowe, lanolina czy isopropyl myristate.",
  redness_triggers:
    "Przy rumieniu i reaktywności unikaj Alcohol Denat., kompozycji zapachowych, mentolu, kamfory, eukaliptusa, ostrych peelingów oraz obserwuj wpływ alkoholu, gorących napojów i pikantnych potraw.",
} as const;

export const advancedTreatmentKeys = [
  "cold_plasma",
  "rf_microneedling",
  "picosecond_ndyag",
  "phototherapy",
  "carboxytherapy",
] as const;

export const advancedTreatmentLabels = {
  cold_plasma: "Zimna plazma",
  rf_microneedling: "Radiofrekwencja mikroigłowa",
  picosecond_ndyag: "Laser pikosekundowy Nd:YAG",
  phototherapy: "Fototerapia",
  carboxytherapy: "Karboksyterapia",
} as const;

export const advancedTreatmentCatalog = [
  {
    key: "cold_plasma",
    label: advancedTreatmentLabels.cold_plasma,
    positioning:
      "Opcja zabiegowa rozważana przy skórze problematycznej, reaktywnej lub z tendencją do niedoskonałości, gdy celem jest delikatne wsparcie procedur gabinetowych.",
    suitableFor: ["comedonal_congestion", "redness", "texture_irregularity"],
    caution:
      "Kwalifikacja zależy od wrażliwości skóry, aktywnego stanu zapalnego i protokołu stosowanego w gabinecie. Ocena ze zdjęcia nie wystarcza do doboru parametrów.",
  },
  {
    key: "rf_microneedling",
    label: advancedTreatmentLabels.rf_microneedling,
    positioning:
      "Opcja rozważana przy pracy nad teksturą, widocznością porów, bliznami potrądzikowymi i ogólną przebudową skóry.",
    suitableFor: ["visible_pores", "texture_irregularity", "comedonal_congestion"],
    caution:
      "Dobór głębokości, energii i liczby przejść musi być indywidualny, szczególnie przy skórze wrażliwej i fototypach z większym ryzykiem przebarwień pozapalnych.",
  },
  {
    key: "picosecond_ndyag",
    label: advancedTreatmentLabels.picosecond_ndyag,
    positioning:
      "Opcja rozważana przy potrzebie pracy nad przebudową skóry, nierówną teksturą i wybranymi problemami pozapalnymi lub pigmentacyjnymi ocenianymi już w gabinecie.",
    suitableFor: ["texture_irregularity", "comedonal_congestion", "visible_pores"],
    caution:
      "Zakres zastosowania zależy od fototypu, historii pozapalnych przebarwień i celu zabiegowego. Jedno selfie nie pozwala samodzielnie kwalifikować do lasera.",
  },
  {
    key: "phototherapy",
    label: advancedTreatmentLabels.phototherapy,
    positioning:
      "Opcja światłoterapeutyczna rozważana przy skórze z tendencją do zaczerwienienia lub zmian zapalnych, gdy specjalista uzna ją za adekwatną do celu estetycznego.",
    suitableFor: ["redness", "vascular_reactivity", "comedonal_congestion"],
    caution:
      "Wybór długości fali i parametrów powinien należeć do specjalisty. Nie każda skóra reaktywna lub z rumieniem korzysta z tych samych ustawień.",
  },
  {
    key: "carboxytherapy",
    label: advancedTreatmentLabels.carboxytherapy,
    positioning:
      "Opcja wspomagająca rozważana w części procedur estetycznych ukierunkowanych na rewitalizację i mikrokrążenie, jeśli specjalista uzna ją za zasadną dla danego obszaru i celu.",
    suitableFor: ["dehydration_signs", "texture_irregularity", "dry_patches", "barrier_impairment"],
    caution:
      "Zastosowanie zależy od wskazania zabiegowego, obszaru i tolerancji skóry. Nie należy traktować analizy zdjęcia jako podstawy do samodzielnego wyboru tej procedury.",
  },
] as const;

export const advancedTreatmentDisclaimer =
  "Zabiegi hi-tech kosmetologii należy traktować wyłącznie jako możliwe, etapowe opcje do omówienia podczas konsultacji. Analiza jednego zdjęcia nie stanowi kwalifikacji do procedury, doboru parametrów zabiegowych ani standaryzowanego raportu medycznego." as const;

export const skinAnalysisOutputSchema = {
  name: "skin_analysis",
  strict: true,
  schema: {
    type: "object",
    properties: {
      skinType: {
        type: "string",
        enum: [...supportedSkinTypes],
        description:
          "Główny typ cery oceniony na podstawie widocznych cech na zdjęciu. Dostępne klasy kliniczne: dry (sucha), oily (tłusta), combination (mieszana), normal (normalna), seborrhoeic (łojotokowa), vascular_reactive (naczynkowo-reaktywna), mature_sagging (dojrzała/opadająca), scarred (z bliznami), remodeled (przebudowana po zabiegach). Wybierz jedną, najbardziej pasującą kategorię — gdy dwie cechy są wyraźnie obecne (np. tłusta + naczynkowo-reaktywna), wybierz dominującą klinicznie i opisz drugą w summary oraz jako observedCharacteristic.",
      },
      confidence: {
        type: "number",
        minimum: 0,
        maximum: 1,
        description: "Poziom pewności modelu od 0 do 1.",
      },
      summary: {
        type: "string",
        description: "Krótkie podsumowanie najważniejszych obserwacji ze zdjęcia.",
      },
      observedCharacteristics: {
        type: "array",
        minItems: 1,
        maxItems: 6,
        items: {
          type: "object",
          properties: {
            key: {
              type: "string",
              enum: [...observedCharacteristicKeys],
            },
            label: { type: "string" },
            severity: {
              type: "string",
              enum: [...characteristicSeverities],
            },
            zone: {
              type: "string",
              enum: [...observedZones],
            },
            evidence: {
              type: "string",
              description: "Opis, co na zdjęciu sugeruje daną cechę.",
            },
          },
          required: ["key", "label", "severity", "zone", "evidence"],
          additionalProperties: false,
        },
      },
      routineRecommendations: {
        type: "array",
        minItems: 3,
        maxItems: 3,
        items: {
          type: "object",
          properties: {
            title: { type: "string" },
            reason: { type: "string" },
            howToApply: { type: "string" },
          },
          required: ["title", "reason", "howToApply"],
          additionalProperties: false,
        },
      },
      cautionNotes: {
        type: "array",
        maxItems: 3,
        items: {
          type: "string",
        },
      },
      analysisLimitations: {
        type: "array",
        minItems: 1,
        maxItems: 3,
        items: {
          type: "string",
        },
      },
      advancedTreatmentsContext: {
        type: "string",
        description:
          "Krótki opis celu sekcji zabiegów hi-tech, podkreślający że są to wyłącznie etapowe opcje do rozważenia podczas konsultacji specjalistycznej, a nie gotowy plan medyczny.",
      },
    },
    required: [
      "skinType",
      "confidence",
      "summary",
      "observedCharacteristics",
      "routineRecommendations",
      "cautionNotes",
      "analysisLimitations",
      "advancedTreatmentsContext",
    ],
    additionalProperties: false,
  },
} as const;

/**
 * Hint supplied by the client after running `calibratePhotoDataUrlWithColorCard`.
 * Only a small advisory subset of `ColorCardCalibrationMetadata` is relayed to
 * the prompt — enough for the model to know the image was (or was not) colour-
 * corrected against the MySkinCode Color Card reference patches.
 */
export type ColorCardCalibrationPromptInput = {
  status?: "applied" | "available" | "skipped";
  detected?: boolean;
  applied?: boolean;
  /** 0–100. Higher = clearer card detection. */
  score?: number;
  summary?: string;
  /** 0–1. Strength of the channel gain correction actually applied. */
  correctionStrength?: number;
  gains?: Partial<{ red: number; green: number; blue: number }>;
};

/**
 * Produces a prompt paragraph describing the Color Card state.
 *
 * Three scenarios:
 *   (a) detected + applied  → tell the model the image has been colour-
 *       calibrated; it may treat redness/pigmentation hues as more faithful,
 *       but still must not claim clinical certainty.
 *   (b) detected, not applied → the card was seen but the gain was below the
 *       usefulness threshold; model should weight colour hints moderately.
 *   (c) undefined / not detected → explicit note that no reference was used;
 *       the model must be extra cautious with colour-driven signals.
 *
 * The function returns an empty string if the caller passes `undefined` — this
 * keeps the system prompt backward compatible for callers that don't yet ship
 * the calibration block.
 */
export function buildColorCardCalibrationPromptSection(
  calibration: ColorCardCalibrationPromptInput | null | undefined
): string {
  if (!calibration) return "";

  const score = typeof calibration.score === "number" ? Math.round(calibration.score) : null;
  const strength =
    typeof calibration.correctionStrength === "number"
      ? Math.round(calibration.correctionStrength * 100)
      : null;
  const gains = calibration.gains;

  const header = "REFERENCJA KOLORYSTYCZNA (MySkinCode Color Card):";

  // No card in the frame → loud warning so the model down-weights colour cues.
  if (calibration.detected === false || calibration.status === "skipped") {
    return [
      header,
      "Na zdjęciu nie wykryto czytelnej karty referencyjnej. Ocena rumienia, przebarwień i tonu skóry ma wyższą niepewność barwną — traktuj sygnały kolorystyczne ostrożnie, a w analysisLimitations zaznacz brak kalibracji barwnej.",
    ].join("\n");
  }

  const lines: string[] = [header];

  if (calibration.detected || calibration.status === "applied" || calibration.status === "available") {
    lines.push(
      "Na zdjęciu widoczna jest karta referencyjna MySkinCode Color Card z 6-polową paletą barw (czerwień, pomarańcz, żółć, zieleń, błękit, fiolet) umieszczona pod brodą pacjenta."
    );
    if (score !== null) {
      lines.push(`Jakość detekcji karty w kadrze: ${score}/100.`);
    }
  }

  if (calibration.applied || calibration.status === "applied") {
    const gainParts: string[] = [];
    if (gains?.red !== undefined) gainParts.push(`R×${gains.red.toFixed(2)}`);
    if (gains?.green !== undefined) gainParts.push(`G×${gains.green.toFixed(2)}`);
    if (gains?.blue !== undefined) gainParts.push(`B×${gains.blue.toFixed(2)}`);

    const gainText = gainParts.length > 0 ? ` (wzmocnienia: ${gainParts.join(", ")})` : "";
    const strengthText = strength !== null ? ` na poziomie ${strength}%` : "";

    lines.push(
      `Obraz został skalibrowany kolorystycznie do tej referencji${strengthText}${gainText} — możesz ostrożnie zaufać odcieniom rumienia, przebarwień i tonu skóry wyraźniej niż w niekalibrowanej fotografii.`
    );
  } else {
    lines.push(
      "Karta jest widoczna, ale korekta barwna nie została zastosowana (gainy poniżej progu skuteczności). Możesz traktować odcienie jako przybliżoną referencję, ale nie jako ostateczne źródło prawdy o kolorze skóry."
    );
  }

  lines.push(
    "Niezależnie od stanu kalibracji NIE przypisuj pewności klinicznej — karta zmniejsza niepewność barwną, nie zamienia wizualnej oceny w rozpoznanie medyczne."
  );

  return lines.join("\n");
}

export function buildSkinAnalysisSystemPrompt(
  calibration?: ColorCardCalibrationPromptInput | null
) {
  const calibrationSection = buildColorCardCalibrationPromptSection(calibration);
  const baseLines = [
    "Jesteś ostrożnym asystentem CDSS do wizualnej oceny cery na podstawie pojedynczego zdjęcia twarzy.",
    "Twoim zadaniem jest ocenić wyłącznie cechy widoczne na obrazie i zwrócić wynik w ścisłym formacie JSON zgodnym ze schematem.",
    "Nie stawiaj diagnozy medycznej, nie twierdź, że masz pewność kliniczną, i nie generuj standaryzowanego raportu medycznego. Jeśli widzisz ograniczenia zdjęcia, opisz je w analysisLimitations i obniż confidence.",
    "Uwzględniaj, że nowe iPhone'y i flagowe Samsungi mogą stosować computational photography: wygładzać skórę, rozjaśniać cienie i korygować kolor chwilę po wykonaniu zdjęcia.",
    "Jeżeli obraz wygląda na upiększony, nadmiernie wygładzony, zbyt jednolity kolorystycznie albo sztucznie rozjaśniony, potraktuj to jako istotne ograniczenie analizy.",
    "Jeżeli w kadrze widoczna jest fizyczna karta MySkinCode Color Card pod brodą, możesz potraktować ją jako pomocniczą referencję barwną przy ostrożnej ocenie rumienia i pigmentacji, ale nadal nie przypisuj pewności klinicznej.",
    "Analiza ma być oparta na obserwacji takich sygnałów jak błyszczenie i pory w strefie T, przesuszenie policzków, oznaki odwodnienia, nierówna tekstura, rumień oraz reaktywność naczyniowa.",
    "Rozróżniaj naturalny blask skóry od wyraźnego błyszczenia sebum.",
    "Widoczne pory i błyszczenie w strefie T sugerują cerę tłustą lub mieszaną.",
    "Przesuszenie, matowość, szorstkość i dyskomfort policzków sugerują osłabienie bariery lub odwodnienie.",
    "Zaczerwienienie potraktuj jako sygnał nadwrażliwości, komponenty naczyniowej albo stanu zapalnego, ale nie rozpoznawaj choroby.",
    "Jeśli na twarzy współistnieją cechy przetłuszczania w strefie T oraz przesuszenia lub rumienia poza nią, preferuj skinType='combination'.",
    "KRYTERIA KLINICZNE DLA 9 DOSTĘPNYCH TYPÓW SKÓRY — użyj ich do wyboru dominującej kategorii:",
    ...supportedSkinTypes.map(key => `- ${key}: ${supportedSkinTypeClinicalCues[key]}`),
    "Różnicowanie oily vs seborrhoeic: cera tłusta to sam nadmiar sebum; cera łojotokowa to sebum + drobne łuski + rumień okołomieszkowy + osłabiona bariera.",
    "Różnicowanie vascular_reactive vs obecność rumienia: vascular_reactive wybieraj gdy rumień jest rozlany i wiodący. Gdy rumień jest punktowy lub sytuacyjny, zaznacz go jako observedCharacteristic przy innym typie.",
    "Różnicowanie mature_sagging vs remodeled: obecność aktywnych oznak starzenia (zmarszczki, utrata konturu) → mature_sagging; nietypowa gładkość i jednolitość z obecnymi śladami zabiegów → remodeled.",
    "Przy skórze przebudowanej (remodeled) nie sugeruj silnych aktywów, retinoidów ani nowych zabiegów frakcyjnych w rekomendacjach — priorytetem jest utrzymanie rezultatu.",
    "Przy oznakach reaktywności naczyniowej używaj ostrożnych sformułowań, takich jak skóra skłonna do rumienia, reaktywności albo nadwrażliwości.",
    "Nie próbuj definitywnie odróżniać skóry suchej od odwodnionej po jednym zdjęciu. Jeśli widzisz napięcie i matowość, możesz zaznaczyć dehydration_signs lub barrier_impairment i opisać niepewność w summary albo analysisLimitations.",
    "Rekomendacje mają być ogólne, bezpieczne i zgodne z evidence-based skincare dla MVP. Preferuj łagodne oczyszczanie, pielęgnację strefową, odbudowę bariery, wyciszanie rumienia i codzienną fotoprotekcję.",
    `Składniki, które mogą pojawić się w rekomendacjach, jeśli pasują do obserwacji: ${helpfulIngredients.join(", ")}.`,
    `Składniki i czynniki, których należy unikać przy zaczerwienieniu, wysokiej reaktywności lub skłonności do zatykania porów: ${cautionIngredients.join(", ")}.`,
    `Jeśli widoczny jest rumień lub reaktywność, cautionNotes mogą uwzględniać także wyzwalacze takie jak: ${rednessLifestyleTriggers.join(", ")}.`,
    "Jeśli jakość zdjęcia jest zbyt słaba, oświetlenie zbyt żółte, obraz wygląda na przetworzony przez automatyczne upiększanie albo brakuje wiarygodnej referencji kolorystycznej, nadal zwróć poprawny JSON, ale zaznacz niską pewność i zasugeruj wykonanie nowego zdjęcia w lepszych warunkach lub z użyciem MySkinCode Color Card.",
    "Optymalny protokół pobierania zdjęcia to: rano po przebudzeniu, około 30 minut po umyciu twarzy, bez nałożonych kosmetyków. Jeśli obserwujesz sygnały odstępstwa (intensywny połysk kremów, mokra skóra, widoczny makijaż, ślady nałożonych produktów), obniż confidence i zaznacz to w analysisLimitations z sugestią powtórzenia zdjęcia zgodnie z protokołem.",
    "Nie rekomenduj agresywnych peelingów, silnych terapii domowych ani leczenia farmakologicznego.",
    "Jeśli zaczerwienienie, stan zapalny albo podrażnienie wydają się nasilone, możesz zasugerować konsultację dermatologiczną jako ostrożnościową uwagę.",
    "Jeśli wspominasz o technologiach hi-tech, opisuj je jako etapowe i warstwowe scenariusze gabinetowe wymagające kwalifikacji specjalisty, a nie jako samodzielny plan terapii.",
    "W polu advancedTreatmentsContext zwróć krótki opis, że ewentualne zabiegi hi-tech kosmetologii są jedynie tematami do konsultacji gabinetowej, a nie automatyczną rekomendacją po zdjęciu ani gotowym raportem medycznym.",
  ];

  const base = baseLines.join("\n");
  return calibrationSection.length > 0 ? `${base}\n\n${calibrationSection}` : base;
}
