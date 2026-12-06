import type { SupportedSkinType } from "./skinAnalysisConfig";
import { observedCharacteristicKeys } from "./skinAnalysisConfig";

export type ObservedCharacteristicKey = (typeof observedCharacteristicKeys)[number];

export type HiTechDeviceSeed = {
  slug: string;
  displayName: string;
  technologyFamily: string;
  deviceMode: string | null;
  mechanismSummary: string;
  positioning: string;
  recommendationCopy: string;
  caution: string;
  primaryBenefits: string[];
  suitableSkinTypes: SupportedSkinType[];
  suitableCharacteristics: ObservedCharacteristicKey[];
  supportiveSkinProfiles: string[];
  sourceDocuments: string[];
  downtimeProfile: "minimal" | "short" | "moderate";
  invasivenessLevel: "low" | "medium" | "high";
  evidenceConfidence: "emerging" | "moderate" | "strong";
  rankingWeight: number;
  isProfessionalOnly: number;
};

export const hiTechDeviceSeedCatalog: HiTechDeviceSeed[] = [
  {
    slug: "cold-plasma-cap",
    displayName: "Zimna plazma atmosferyczna",
    technologyFamily: "plazma",
    deviceMode: "CAP / niskotemperaturowa plazma",
    mechanismSummary:
      "Generuje reaktywne formy tlenu i azotu o działaniu przeciwdrobnoustrojowym, przeciwzapalnym i biostymulującym, wspierając regenerację oraz zwiększając przenikalność składników aktywnych.",
    positioning:
      "Technologia delikatna i gabinetowa, najczęściej rozważana przy skórze reaktywnej, trądzikowej albo wymagającej wsparcia regeneracji bez dużego downtime.",
    recommendationCopy:
      "Może pasować do profilu skóry z rumieniem, stanami zapalnymi, skłonnością do niedoskonałości lub potrzebą łagodnej regeneracji pozabiegowej.",
    caution:
      "Dobór protokołu zależy od aktualnego stanu zapalnego, wrażliwości skóry i celu zabiegowego. Analiza jednego zdjęcia nie wystarcza do kwalifikacji ani ustawień parametrów.",
    primaryBenefits: [
      "wsparcie skóry problematycznej i reaktywnej",
      "działanie przeciwdrobnoustrojowe i przeciwzapalne",
      "łagodna regeneracja i biostymulacja",
      "ułatwienie plazmoporacji i pracy z preparatami aktywnymi",
    ],
    suitableSkinTypes: [
      "dry",
      "oily",
      "combination",
      "normal",
      "seborrhoeic",
      "vascular_reactive",
      "scarred",
      "remodeled",
    ],
    suitableCharacteristics: ["redness", "vascular_reactivity", "comedonal_congestion", "barrier_impairment"],
    supportiveSkinProfiles: [
      "skóra reaktywna",
      "skóra trądzikowa",
      "skóra po procedurach wymagająca wyciszenia",
      "skóra łojotokowa wymagająca normalizacji lipidologii powierzchniowej",
      "skóra w fazie przygotowawczej przed przebudową lub laseroterapią",
    ],
    sourceDocuments: [
      "ZimnaPlazma_RewolucjawMedycynieEstetycznej.docx",
      "hi_tech_combination_protocols.md",
      "bliznowaciejaca-skora-hi-tech-wnioski.md",
    ],
    downtimeProfile: "minimal",
    invasivenessLevel: "low",
    evidenceConfidence: "moderate",
    rankingWeight: 3,
    isProfessionalOnly: 1,
  },
  {
    slug: "led-photobiomodulation-pbm",
    displayName: "Fototerapia LED / fotobiomodulacja (PBM)",
    technologyFamily: "fototerapia",
    deviceMode: "LED / PBM 415–850 nm",
    mechanismSummary:
      "Wykorzystuje światło widzialne i bliską podczerwień w zakresie niskoenergetycznym do modulowania procesów zapalnych, aktywności mitochondrialnej i regeneracji skóry bez wywoływania termicznego uszkodzenia tkanek.",
    positioning:
      "W kosmetologii jest to technologia delikatna, niskoobciążająca i gabinetowa, najczęściej rozważana przy skórze reaktywnej, trądzikowej, osłabionej zabiegami albo wymagającej wsparcia gojenia z minimalnym downtime. W praktyce estetycznej bliższa jest fotobiomodulacji LED niż klasycznej fototerapii UV stosowanej w dermatologii klinicznej.",
    recommendationCopy:
      "Może być omawiana przy profilu skóry z zaczerwienieniem, reaktywnością, skłonnością do niedoskonałości albo potrzebą łagodnej regeneracji i wsparcia bariery naskórkowej bez agresywnej rekonwalescencji.",
    caution:
      "Dobór długości fali, dawki energii, czasu ekspozycji i częstotliwości sesji wymaga kwalifikacji specjalisty. Terapia LED/PBM nie jest tożsama z klasyczną fototerapią UV ani z PDT, a pojedyncze zdjęcie nie wystarcza do wyboru parametrów ani oceny przeciwwskazań, w tym leków fotouwrażliwiających.",
    primaryBenefits: [
      "wsparcie wyciszania stanów zapalnych i rumienia",
      "łagodna regeneracja oraz biostymulacja komórkowa",
      "uzupełniające wsparcie skóry trądzikowej i łojotokowej przy odpowiednio dobranym spektrum",
      "minimalny downtime i dobra tolerancja pozabiegowa",
    ],
    suitableSkinTypes: [
      "dry",
      "oily",
      "combination",
      "normal",
      "seborrhoeic",
      "vascular_reactive",
      "scarred",
      "remodeled",
      "mature_sagging",
    ],
    suitableCharacteristics: [
      "redness",
      "vascular_reactivity",
      "comedonal_congestion",
      "barrier_impairment",
      "dehydration_signs",
    ],
    supportiveSkinProfiles: [
      "skóra wrażliwa i reaktywna",
      "skóra trądzikowa",
      "skóra z osłabioną barierą hydrolipidową",
      "skóra wymagająca łagodnej regeneracji pozabiegowej",
    ],
    sourceDocuments: ["PorównanieTrzechTerapiiŚwiatłem.docx", "PorównanieTrzechTerapiiŚwiatłem(5).docx"],
    downtimeProfile: "minimal",
    invasivenessLevel: "low",
    evidenceConfidence: "moderate",
    rankingWeight: 2,
    isProfessionalOnly: 1,
  },
  {
    slug: "carboxytherapy-co2",
    displayName: "Karboksyterapia medycznym CO₂",
    technologyFamily: "karboksyterapia",
    deviceMode: "iniekcyjna stymulacja CO₂",
    mechanismSummary:
      "Podanie kontrolowanej dawki CO₂ nasila mikrokrążenie, efekt Bohra, neoangiogenezę i aktywację fibroblastów, wspierając przebudowę oraz poprawę ukrwienia tkanek.",
    positioning:
      "Technologia wspierająca rewitalizację, mikrokrążenie i przebudowę skóry, częściej rozważana jako element planu zabiegowego niż pojedyncza odpowiedź na każdy typ cery.",
    recommendationCopy:
      "Może być rozważana przy skórze z oznakami osłabionej rewitalizacji, nierównej tekstury, lokalnej wiotkości lub potrzebie poprawy mikrokrążenia.",
    caution:
      "To procedura iniekcyjna wymagająca pełnej kwalifikacji zabiegowej, oceny tolerancji skóry i dobrania obszaru pracy przez specjalistę.",
    primaryBenefits: [
      "poprawa mikrokrążenia i dotlenienia tkanek",
      "wsparcie neokolagenezy i elastyczności",
      "praca nad nierówną teksturą i wybranymi bliznami",
      "rewitalizacja obszarów z gorszym napięciem",
    ],
    suitableSkinTypes: ["dry", "normal", "combination", "mature_sagging", "remodeled"],
    suitableCharacteristics: ["dry_patches", "dehydration_signs", "texture_irregularity", "barrier_impairment"],
    supportiveSkinProfiles: ["skóra z osłabioną rewitalizacją", "skóra wiotka", "skóra z nierówną teksturą"],
    sourceDocuments: ["KarboksyterapiaiLaseryHybrydowe_Mechanizmy(1).docx"],
    downtimeProfile: "short",
    invasivenessLevel: "medium",
    evidenceConfidence: "moderate",
    rankingWeight: 2,
    isProfessionalOnly: 1,
  },
  {
    slug: "nd-yag-long-pulse-1064",
    displayName: "Laser Nd:YAG 1064 nm Long-Pulse",
    technologyFamily: "laser",
    deviceMode: "long-pulse / zjawiska fototermiczne",
    mechanismSummary:
      "Długi impuls oparty na selektywnej fototermolizie zamienia energię w ciepło i pozwala precyzyjnie oddziaływać na głębiej położone struktury przy kontroli czasu relaksacji termicznej.",
    positioning:
      "Technologia gabinetowa najczęściej rozważana przy problemach naczyniowych, głębiej osadzonych strukturach i wybranych wskazaniach estetycznych wymagających większej głębokości działania.",
    recommendationCopy:
      "Może pasować do profilu skóry z widoczną reaktywnością naczyniową, rumieniem lub potrzebą pracy na głębiej położonych strukturach ocenianych już podczas konsultacji zabiegowej.",
    caution:
      "Skuteczność i bezpieczeństwo zależą od właściwego doboru czasu impulsu, energii i chłodzenia do wielkości struktury docelowej oraz fototypu skóry.",
    primaryBenefits: [
      "praca z teleangiektazjami i zmianami naczyniowymi",
      "głębsza penetracja przy relatywnie niskiej absorpcji przez melaninę naskórkową",
      "możliwość selektywnej pracy na strukturach naczyniowych i mieszkach",
    ],
    suitableSkinTypes: ["normal", "combination", "dry", "vascular_reactive"],
    suitableCharacteristics: ["redness", "vascular_reactivity"],
    supportiveSkinProfiles: ["skóra naczyniowa", "skóra z rumieniem", "wyższe fototypy wymagające ostrożnej kwalifikacji"],
    sourceDocuments: ["LaserNdYagLongPulse.pages", "LaserNd_YAGwMedycynieEstetycznej(1).docx"],
    downtimeProfile: "short",
    invasivenessLevel: "medium",
    evidenceConfidence: "strong",
    rankingWeight: 4,
    isProfessionalOnly: 1,
  },
  {
    slug: "nd-yag-picosecond-1064",
    displayName: "Laser Nd:YAG pikosekundowy",
    technologyFamily: "laser",
    deviceMode: "pikosekundowy / fotoakustyczny / Q-switched",
    mechanismSummary:
      "Ultrakrótkie impulsy generują bardzo wysoką moc szczytową i efekt fotoakustyczny, rozbijając docelowe drobiny pigmentu z ograniczeniem dominującego efektu termicznego.",
    positioning:
      "Technologia specjalistyczna rozważana przede wszystkim przy zmianach pigmentacyjnych, wybranych śladach pozapalnych i procedurach wymagających wysoko selektywnej pracy na pigmencie.",
    recommendationCopy:
      "Może być omawiana przy profilu skóry z nierówną teksturą i podejrzeniem komponenty pozapalnej lub pigmentacyjnej, ale kwalifikacja wymaga oceny gabinetowej i pełnego wywiadu.",
    caution:
      "Zakres użycia zależy od fototypu, historii przebarwień pozapalnych i dokładnego wskazania. Selfie nie pozwala samodzielnie dobrać parametrów ani potwierdzić kwalifikacji do lasera.",
    primaryBenefits: [
      "wysoka selektywność pracy na pigmencie",
      "przydatność w procedurach usuwania tatuażu i wybranych zmian pigmentacyjnych",
      "ograniczenie nadmiernego efektu termicznego względem klasycznych trybów grzewczych",
    ],
    suitableSkinTypes: ["normal", "combination", "oily", "dry", "scarred"],
    suitableCharacteristics: ["texture_irregularity", "comedonal_congestion"],
    supportiveSkinProfiles: ["skóra z nierównym kolorytem", "skóra z pozapalnymi śladami", "skóra wymagająca ostrożnej kwalifikacji laserowej"],
    sourceDocuments: ["LaserNdYagpicosekundowy.pages", "LaserNd_YAGwMedycynieEstetycznej(1).docx"],
    downtimeProfile: "short",
    invasivenessLevel: "medium",
    evidenceConfidence: "strong",
    rankingWeight: 3,
    isProfessionalOnly: 1,
  },
  {
    slug: "erbium-thulium-hybrid-1550-1927",
    displayName: "Laser hybrydowy tulowo-erbowy 1550/1927 nm",
    technologyFamily: "laser",
    deviceMode: "frakcyjny 1550/1927 nm",
    mechanismSummary:
      "Fala 1550 nm działa głębiej w skórze właściwej i wspiera przebudowę kolagenową, a 1927 nm działa bardziej powierzchownie na naskórek i komponentę pigmentacyjną, pozwalając łączyć remodelowanie z poprawą kolorytu.",
    positioning:
      "Technologia rozważana przy teksturze, bliznach potrądzikowych, fotostarzeniu i przebarwieniach, gdy potrzebna jest bardziej złożona przebudowa powierzchni i jakości skóry.",
    recommendationCopy:
      "Może dobrze odpowiadać skórze z nierówną teksturą, śladami potrądzikowymi, utratą gładkości i potrzebą bardziej wielowymiarowej przebudowy gabinetowej.",
    caution:
      "Wymaga ostrożnej kwalifikacji przy skórze wrażliwej, aktywnie podrażnionej lub z większym ryzykiem przebarwień pozapalnych. Parametry muszą być dobierane indywidualnie.",
    primaryBenefits: [
      "praca nad bliznami potrądzikowymi i teksturą",
      "wsparcie przebudowy kolagenowej",
      "oddziaływanie na fotouszkodzenia i powierzchowne przebarwienia",
    ],
    suitableSkinTypes: ["oily", "combination", "normal", "scarred", "mature_sagging", "seborrhoeic"],
    suitableCharacteristics: ["texture_irregularity", "visible_pores", "comedonal_congestion"],
    supportiveSkinProfiles: ["skóra z bliznami potrądzikowymi", "skóra fotouszkodzona", "skóra z nierówną teksturą"],
    sourceDocuments: ["LaserTulowo-Erbowy_MechanizmiZastosowanie(1).docx", "KarboksyterapiaiLaseryHybrydowe_Mechanizmy(1).docx"],
    downtimeProfile: "moderate",
    invasivenessLevel: "high",
    evidenceConfidence: "strong",
    rankingWeight: 4,
    isProfessionalOnly: 1,
  },
  {
    slug: "rf-microneedling-secret-2",
    displayName: "Radiofrekwencja mikroigłowa Secret 2.0",
    technologyFamily: "radiofrekwencja",
    deviceMode: "frakcyjna RF mikroigłowa 2/4 MHz",
    mechanismSummary:
      "Łączy kontrolowane mikronakłuwanie z dostarczaniem energii RF bezpośrednio do skóry właściwej, wspierając neokolagenezę, remodelowanie macierzy i bardziej przewidywalną przebudowę niezależną od dominującego chromoforu naskórkowego.",
    positioning:
      "Technologia przebudowująco-rewitalizująca rozważana przy teksturze, porach, bliznach potrądzikowych, wiotkości i fotostarzeniu, zwłaszcza gdy potrzebna jest głębsza stymulacja przy ostrożniejszym podejściu do wyższych fototypów niż w klasycznych technologiach świetlnych.",
    recommendationCopy:
      "Może być omawiana przy skórze z nierówną teksturą, rozszerzonymi porami, bliznami potrądzikowymi, fotostarzeniem lub potrzebą bardziej warstwowej rewitalizacji jakości skóry.",
    caution:
      "Dobór głębokości, rodzaju igieł, energii RF i odstępów między sesjami wymaga pełnej kwalifikacji zabiegowej. Mimo korzystnego profilu dla wyższych fototypów analiza jednego zdjęcia nie wystarcza do doboru parametrów ani wykluczenia przeciwwskazań.",
    primaryBenefits: [
      "przebudowa tekstury, porów i blizn potrądzikowych",
      "stymulacja neokolagenezy i poprawa gęstości skóry",
      "możliwość pracy przy fotostarzeniu, wiotkości i wybranych zmianach naczyniowych w podejściu frakcyjnym",
      "mniejsza zależność od melaniny niż w technologiach stricte świetlnych",
    ],
    suitableSkinTypes: ["dry", "oily", "combination", "normal", "mature_sagging", "scarred", "remodeled"],
    suitableCharacteristics: ["texture_irregularity", "visible_pores", "comedonal_congestion", "dehydration_signs"],
    supportiveSkinProfiles: [
      "skóra z bliznami potrądzikowymi",
      "skóra dojrzała i wiotka",
      "wyższe fototypy wymagające ostrożnej przebudowy",
    ],
    sourceDocuments: ["RadiofrekwencjamikroigłowaSecret2.0.docx", "Raport_RadiofrekwencjaMikroigłowa.docx"],
    downtimeProfile: "short",
    invasivenessLevel: "medium",
    evidenceConfidence: "strong",
    rankingWeight: 3,
    isProfessionalOnly: 1,
  },
  {
    slug: "hifu-focused-ultrasound",
    displayName: "HIFU — zogniskowane ultradźwięki wysokiej intensywności",
    technologyFamily: "ultradźwięki",
    deviceMode: "1.5 / 3.0 / 4.5 mm i głębiej",
    mechanismSummary:
      "Zogniskowana energia ultradźwiękowa tworzy punktowe strefy koagulacji termicznej na kontrolowanej głębokości bez naruszania naskórka, wspierając napięcie i lifting tkanek.",
    positioning:
      "Technologia bardziej związana z wiotkością, utratą napięcia i poprawą owalu niż z podstawowym typem cery. Sprawdza się tam, gdzie celem jest lifting i ujędrnienie w profesjonalnym planie zabiegowym.",
    recommendationCopy:
      "Może być omawiana przy skórze dojrzałej lub z obniżonym napięciem tkanek, gdy specjalista uzna, że priorytetem jest lifting i poprawa jędrności.",
    caution:
      "Kwalifikacja wymaga oceny anatomii, grubości tkanek i obszaru zabiegowego. Niewłaściwa głębokość pracy może niepotrzebnie obciążyć użyteczną tkankę tłuszczową lub okolice nerwów.",
    primaryBenefits: [
      "lifting i ujędrnianie tkanek",
      "praca na głębszych warstwach, w tym SMAS",
      "poprawa owalu i napięcia skóry",
    ],
    suitableSkinTypes: ["dry", "normal", "combination", "mature_sagging"],
    suitableCharacteristics: ["dehydration_signs", "texture_irregularity"],
    supportiveSkinProfiles: ["skóra dojrzała", "skóra wiotka", "profil wymagający poprawy owalu"],
    sourceDocuments: ["MechanizmDziałaniaTechnologiiHIFU(1).docx"],
    downtimeProfile: "minimal",
    invasivenessLevel: "medium",
    evidenceConfidence: "strong",
    rankingWeight: 1,
    isProfessionalOnly: 1,
  },
  {
    slug: "areslite-dm60-diode-hair-removal",
    displayName: "AresLite DM60 — platforma diodowa 755/808/940/1064 nm",
    technologyFamily: "laser",
    deviceMode: "laser diodowy 755/808/940/1064 nm z FAC, SHR/in-motion i trybami rewitalizującymi",
    mechanismSummary:
      "Platforma diodowa łączy cztery długości fali z optyką FAC, szybkim trybem SHR/in-motion i intensywnym chłodzeniem szafirowo-Peltierowym. Poza epilacją wykorzystuje szczególnie pasmo 940 nm do pracy na oksyhemoglobinie oraz szerokopasmowych protokołów fotoodmładzających i łagodnie naczyniowych, o ile kwalifikacja nie wymaga raczej dedykowanego lasera naczyniowego.",
    positioning:
      "AresLite DM60 należy pozycjonować przede wszystkim jako profesjonalną platformę do redukcji owłosienia, ale z dodatkowymi możliwościami krótkiego-downtime'u w rewitalizacji, fotoodmładzaniu i pracy na łagodnym rumieniu lub drobnych teleangiektazjach w wybranych protokołach 940 nm. Nie zastępuje jednak automatycznie laserów stricte naczyniowych ani urządzeń do głębokiej przebudowy tekstury.",
    recommendationCopy:
      "Może być omawiane nie tylko przy redukcji owłosienia, ale również wtedy, gdy specjalista rozważa delikatniejszą terapię rewitalizującą, fotoodmładzającą lub łagodnie naczyniową o krótkim downtime. W analizie twarzy powinno jednak pełnić rolę opcji uzupełniającej, a nie domyślnej odpowiedzi na każdy problem jakości skóry.",
    caution:
      "Kwalifikacja wymaga oceny fototypu, komponenty naczyniowej, stopnia rumienia, koloru i grubości włosa, ekspozycji słonecznej, leków fotouwrażliwiających oraz celu zabiegowego. Parametry fluencji, czasu impulsu, repetycji i chłodzenia muszą być dobierane indywidualnie przez doświadczonego operatora, a przy dominujących zmianach naczyniowych lub potrzebie mocnej przebudowy może być potrzebna inna technologia.",
    primaryBenefits: [
      "szeroki zakres pracy dzięki czterem długościom fali 755, 808, 940 i 1064 nm",
      "wysoka szybkość zabiegu w trybie SHR i in-motion dla większych obszarów",
      "duży nacisk na komfort dzięki chłodzeniu szafirowemu, Peltiera i obiegowi cieczy",
      "możliwość włączenia protokołów rewitalizujących, fotoodmładzających i łagodnie naczyniowych opartych szczególnie na paśmie 940 nm",
    ],
    suitableSkinTypes: ["dry", "oily", "combination", "normal"],
    suitableCharacteristics: ["redness", "vascular_reactivity", "dehydration_signs"],
    supportiveSkinProfiles: [
      "profil konsultacji skoncentrowany na redukcji owłosienia",
      "skóra wymagająca łagodnej rewitalizacji i fotoodmładzania przy krótkim downtime",
      "skóra z łagodnym rumieniem lub drobnymi teleangiektazjami po kwalifikacji specjalistycznej",
      "ciemniejsze fototypy wymagające ostrożnego doboru długości fali",
    ],
    sourceDocuments: ["AnalizaLaseraDepilacyjnegoAresLiteDM60-kopia.docx"],
    downtimeProfile: "minimal",
    invasivenessLevel: "low",
    evidenceConfidence: "moderate",
    rankingWeight: -2,
    isProfessionalOnly: 1,
  },
];
