// Server-only module containing internal MSC-MATRIX V2 documentation.
// Loaded dynamically ONLY inside getMscMatrixDocFn after server-side admin verification.

export type MscTextSpan = string | { code: string } | { strong: string };

export type MscBlock =
  | { type: "p"; spans: MscTextSpan[]; mono?: boolean }
  | { type: "ul"; items: MscTextSpan[][] }
  | { type: "table"; headers: string[]; rows: MscTextSpan[][][] }
  | { type: "subsection"; title: string; blocks: MscBlock[] };

export interface MscSectionData {
  title: string;
  blocks: MscBlock[];
}

export interface MscMatrixDocPayload {
  eyebrow: string;
  title: string;
  subtitle: string;
  sections: MscSectionData[];
}

export const MSC_MATRIX_DOC: MscMatrixDocPayload = {
  eyebrow: "Dokumentacja referencyjna",
  title: "MSC-MATRIX V2",
  subtitle:
    "System kodowania MySkinCode — wersja 2. Dokumentacja referencyjna dla pacjentek, profesjonalistek i administracji.",
  sections: [
    {
      title: "Dlaczego kod?",
      blocks: [
        {
          type: "p",
          spans: [
            "System kodowania MSC nie jest ozdobą estetyczną. Pełni trzy konkretne role operacyjne w ekosystemie MySkinCode.",
          ],
        },
        {
          type: "subsection",
          title: "1. Autentyczność kliniczna",
          blocks: [
            {
              type: "p",
              spans: [
                'Pacjentka, która słyszy „masz cerę mieszaną z lekką reaktywnością" dostaje ogólnik — informację, którą mogłaby znaleźć w dowolnym magazynie beauty. Ta sama pacjentka, która słyszy „w bazie figurujesz jako ',
                { code: "MSC-SEB-G2/VAS-G1" },
                ', dlatego w protokole idziemy etapem CAP przed laserem" dostaje sygnał: to jest kontrolowany język medyczny, nie opinia sprzedażowa. Takim samym kodowaniem posługują się ICD-10 w medycynie i ATC w farmacji.',
              ],
            },
          ],
        },
        {
          type: "subsection",
          title: "2. Lingua franca zespołu",
          blocks: [
            {
              type: "p",
              spans: [
                "Recepcjonistka wpisuje kod pacjentki do kalendarza zabiegowego, kosmetolog widzi ten sam kod na tablecie w gabinecie, admin (właściciel) widzi agregaty tych samych kodów w dashboardzie. Nikt nie musi parafrazować — kod jest taki sam na każdym poziomie komunikacji.",
              ],
            },
          ],
        },
        {
          type: "subsection",
          title: "3. Stabilna taksonomia w czasie",
          blocks: [
            {
              type: "p",
              spans: [
                "Jak skóra pacjentki przechodzi z ",
                { code: "MSC-SEB-G2" },
                " przez ",
                { code: "MSC-SEB-G1" },
                " do ",
                { code: "MSC-REM-G0" },
                ' w ciągu sześciu miesięcy, jest to wymierny KPI gabinetu. Bez kodów mamy „była lepsza niż ostatnio" — z kodami mamy „migracja G2 → G1 w oknie 90 dni po 4 sesjach CAP".',
              ],
            },
          ],
        },
      ],
    },
    {
      title: "Format kodu",
      blocks: [
        {
          type: "p",
          spans: [
            "Każdy kod MSC składa się z trzech elementów oddzielonych myślnikami, opcjonalnie rozszerzonych o drugi (współistniejący) fenotyp po ukośniku.",
          ],
        },
        { type: "p", mono: true, spans: ["MSC-[FENOTYP]-[STOPIEŃ]"] },
        {
          type: "p",
          spans: ["Albo — przy współistniejącym, klinicznie istotnym drugim fenotypie:"],
        },
        { type: "p", mono: true, spans: ["MSC-[FENOTYP]-[STOPIEŃ]/[FENOTYP]-[STOPIEŃ]"] },
        {
          type: "ul",
          items: [
            [
              { strong: "Primary fenotyp" },
              " — dominujący kierunek kliniczny, określa wybór protokołu zabiegowego.",
            ],
            [
              { strong: "Stopień zaawansowania" },
              " — głębokość i rozległość zmian (G0-G3), wpływa na etapowanie zabiegu.",
            ],
            [
              { strong: "Secondary fenotyp (opcjonalny)" },
              " — współistniejący czynnik, który modyfikuje parametry protokołu (np. chłodzenie przy VAS-G1).",
            ],
          ],
        },
      ],
    },
    {
      title: "Katalog fenotypów",
      blocks: [
        {
          type: "p",
          spans: [
            "Dziewięć fenotypów pokrywa spektrum stanów od skóry zdrowej (NOR) przez klasyczne profile kosmetologiczne (XER, OIL, MIX) przez stany kliniczne z komponentą zapalną lub naczyniową (SEB, VAS) aż do problemów architektonicznych i pozabiegowych (AGE, CIC, REM).",
          ],
        },
        {
          type: "table",
          headers: ["Kod", "Nazwa źródłowa", "PL label", "Enum", "Opis kliniczny"],
          rows: [
            [["SEB"], ["Seborrheic"], ["Łojotokowa"], [{ code: "seborrhoeic" }], ["Skóra oporna, łojotokowa — sebum z komponentą zapalną, drobne złuszczanie w strefach łojotokowych (fałdy nosowe, czoło, okolica międzybrwiowa)."]],
            [["XER"], ["Xerosis"], ["Sucha"], [{ code: "dry" }], ["Skóra sucha z uszkodzoną barierą hydrolipidową (BHL) — matowość, szorstkość, napięcie po myciu, wysoki TEWL."]],
            [["VAS"], ["Vascularis"], ["Naczynkowo-reaktywna"], [{ code: "vascular_reactive" }], ["Skóra naczynkowo-reaktywna — rumień rozlany, flushing po ciepłych bodźcach, telangiektazje, nadwrażliwość bariery."]],
            [["AGE"], ["Ageing 40+"], ["Dojrzała / opadająca"], [{ code: "mature_sagging" }], ["Cera 40+ z dyschromiami, opadająca (ptoza), ścieńczała, utrata jędrności, nierówny koloryt starzeniowy."]],
            [["OIL"], ["Oleosus"], ["Tłusta"], [{ code: "oily" }], ["Cera tłusta (Oleosus) — nadmiar sebum, rozszerzone pory w strefie T bez dominującej komponenty zapalnej (odróżnienie od SEB)."]],
            [["MIX"], ["Mixta"], ["Mieszana"], [{ code: "combination" }], ["Cera mieszana (Mixta) — strefa T tłusta, policzki suche lub neutralne. Wymaga pielęgnacji strefowej."]],
            [["NOR"], ["Normalis"], ["Normalna"], [{ code: "normal" }], ["Cera normalna (Normalis) — bariera w równowadze, bez dominujących defektów. Priorytetem jest utrzymanie i fotoprotekcja."]],
            [["CIC"], ["Cicatrix"], ["Z bliznami"], [{ code: "scarred" }], ["Skóra z bliznami (Cicatrix) — trwałe defekty architektoniczne: atroficzne potrądzikowe (boxcar, ice-pick, rolling), hipertroficzne, pozabiegowe."]],
            [["REM"], ["Remodeled"], ["Przebudowana"], [{ code: "remodeled" }], ["Skóra przebudowana (Remodeled) po serii zabiegów gabinetowych (laser frakcyjny, RF mikroigłowa, peelingi medyczne). W fazie utrzymania — wymaga łagodnej pielęgnacji podtrzymującej."]],
          ],
        },
      ],
    },
    {
      title: "Stopnie zaawansowania",
      blocks: [
        {
          type: "p",
          spans: [
            "Cztery stopnie reprezentują progresję zmian od równowagi (G0) do defektu utrwalonego (G3). G0 jest nowością wprowadzoną w V2 — V1 miała tylko G1-G3, ponieważ nie obsługiwała cer bez defektu (NOR, REM).",
          ],
        },
        {
          type: "table",
          headers: ["Kod", "Nazwa", "Dostępne dla", "Opis"],
          rows: [
            [["G0"], ["Równowaga / utrzymanie"], ["tylko NOR i REM"], ["Profil bariery bez defektu (NOR baseline) albo stabilna faza po zabiegach (REM). Priorytetem jest podtrzymanie efektu."]],
            [["G1"], ["Defekt powierzchowny / Łagodny"], ["wszystkie fenotypy poza NOR"], ["Zmiany ograniczone do naskórka. Bariera zachowana. Pielęgnacja domowa wystarcza; zabiegi gabinetowe są opcją etapową."]],
            [["G2"], ["Defekt strukturalny / Umiarkowany"], ["wszystkie fenotypy poza NOR"], ["Zmiany obejmują barierę lub warstwę brodawkowatą skóry właściwej. Protokół łączony: pielęgnacja + ukierunkowane zabiegi hi-tech."]],
            [["G3"], ["Defekt utrwalony / Oporny"], ["wszystkie fenotypy poza NOR"], ["Zmiany głębokie, wymagają przebudowy macierzy lub SMAS. Etapowy plan zabiegowy z fazą przygotowawczą i konsolidacją rezultatu."]],
          ],
        },
        {
          type: "subsection",
          title: "Reguła wyprowadzania stopnia z sygnałów AI",
          blocks: [
            {
              type: "p",
              spans: [
                "Gdy system analizy AI zwraca listę obserwowanych cech z oceną severity ",
                { code: "low" },
                " / ",
                { code: "medium" },
                " / ",
                { code: "high" },
                ", stopień jest wyprowadzany deterministycznie wg reguł:",
              ],
            },
            {
              type: "ul",
              items: [
                ["Dowolna cecha z severity ", { code: "high" }, " → G3"],
                [
                  "Dwie lub więcej cech ",
                  { code: "medium" },
                  " albo pojedyncza cecha bariery (",
                  { code: "barrier_impairment" },
                  " / ",
                  { code: "dehydration_signs" },
                  " / ",
                  { code: "dry_patches" },
                  ") w severity ",
                  { code: "medium" },
                  " lub ",
                  { code: "high" },
                  " → G2",
                ],
                ["Brak istotnych cech + fenotyp akceptujący G0 (NOR, REM) → G0"],
                ["Pozostałe przypadki → G1"],
              ],
            },
            {
              type: "p",
              spans: [
                "Profesjonalistka może nadpisać stopień ręcznie w panelu — to sygnał pomocniczy z analizy zdjęcia, nie ostateczna kwalifikacja medyczna.",
              ],
            },
          ],
        },
      ],
    },
    {
      title: "Notacja multi-fenotyp",
      blocks: [
        {
          type: "p",
          spans: [
            'Rzeczywiste pacjentki rzadko są „czyste". Ktoś bywa jednocześnie łojotokowa i reaktywna naczyniowo, ktoś inny dojrzała z bliznami potrądzikowymi z młodości. System kodowania obsługuje to jawnie przez notację primary + secondary.',
          ],
        },
        {
          type: "subsection",
          title: "Zasady",
          blocks: [
            {
              type: "ul",
              items: [
                ["Zawsze jest jeden primary fenotyp + grade. To dominujący kierunek protokołu."],
                ["Opcjonalnie jeden secondary — współistniejący czynnik klinicznie istotny dla modyfikacji parametrów zabiegu."],
                ["Nigdy więcej niż dwa fenotypy. Trzeci czynnik idzie do notatki klinicznej, nie do kodu."],
                ["Separator: ukośnik ", { code: "/" }, " bez spacji. ", { code: "MSC-SEB-G2/VAS-G1" }, " jest jednym kodem, nie dwoma."],
              ],
            },
          ],
        },
        {
          type: "subsection",
          title: "Przykłady",
          blocks: [
            {
              type: "table",
              headers: ["Kod multi-fenotyp", "Interpretacja kliniczna"],
              rows: [
                [[{ code: "MSC-SEB-G2/VAS-G1" }], ["Łojotokowa G2 ze współistniejącą komponentą naczyniową G1 — w protokole chłodzenie kontaktowe przy każdej procedurze termicznej."]],
                [[{ code: "MSC-AGE-G2/CIC-G1" }], ["Dojrzała z pojedynczymi bliznami potrądzikowymi z młodości — plan łączony: HIFU dla owalu + laser dla blizn."]],
                [[{ code: "MSC-XER-G2/REM-G0" }], ["Sucha bariera, ale w fazie utrzymania po serii zabiegów — priorytetem jest regeneracja, nie eskalacja."]],
                [[{ code: "MSC-OIL-G1/MIX-G1" }], ["Tłustość z elementami strefowymi — lekka pielęgnacja strefowa, kontrola sebum bez odtłuszczania policzków."]],
                [[{ code: "MSC-CIC-G3/VAS-G1" }], ["Głębokie blizny z komponentą naczyniową — laser hybrydowy z przedłużonym chłodzeniem i niższą energią początkową."]],
              ],
            },
          ],
        },
      ],
    },
    {
      title: "Przykłady kodów i kierunków protokołu",
      blocks: [
        {
          type: "p",
          spans: [
            "Wybrane kombinacje fenotyp-stopień z rekomendowanym kierunkiem działania. Pełne protokoły SOP (Standardy Operacyjne) znajdują się w panelu profesjonalistki.",
          ],
        },
        {
          type: "table",
          headers: ["Kod MSC", "Scenariusz kliniczny", "Kierunek protokołu"],
          rows: [
            [[{ code: "MSC-SEB-G1" }], ["Początkowy łojotok, drobne zaskórniki"], ["Rutyna domowa: łagodne oczyszczanie pH 5, BHA 1-2% punktowo, nawilżenie z niacynamidem. Zabiegi opcjonalne."]],
            [[{ code: "MSC-SEB-G2" }], ["Aktywny trądzik grudkowo-krostkowy"], ["Zimna plazma (CAP) 1-2× tyg. + LED. Etap przygotowawczy przed laserami."]],
            [[{ code: "MSC-SEB-G3" }], ["Trądzik bliznowaciejący, zrosty"], ["Etapowy plan: CAP → laser hybrydowy 1550/1927 nm → LED → ocena po 6 mies."]],
            [[{ code: "MSC-XER-G2" }], ["Sucha skóra z osłabioną barierą, dehydratacja"], ["CAP + LED/PBM 1-2× tyg. 4-6 tyg., rutyna ceramidy + kwas hialuronowy."]],
            [[{ code: "MSC-VAS-G2" }], ["Rozlany rumień + teleangiektazje"], ["Faza przygotowawcza CAP + PBM, potem Nd:YAG long-pulse 1064 nm z chłodzeniem kontaktowym."]],
            [[{ code: "MSC-AGE-G2" }], ["Dojrzała, opadająca z dyschromiami"], ["HIFU jako fundament liftingu, laser hybrydowy dla jakości skóry, PBM między sesjami."]],
            [[{ code: "MSC-CIC-G3" }], ["Blizny potrądzikowe rolling + atroficzne"], ["Etap 1 CAP (stabilizacja zapalenia) → Etap 2 laser hybrydowy 1550/1927 nm × 3 sesje → Etap 3 LED."]],
            [[{ code: "MSC-REM-G0" }], ["Stabilna skóra po serii zabiegów (faza utrzymania)"], ["Łagodna rutyna: ceramidy, niskie stęż. witaminy C, SPF 50. Bez retinoidów 4-6 tyg. po ostatnim zabiegu."]],
            [[{ code: "MSC-NOR-G0" }], ["Bariera w równowadze, bez defektów"], ["Utrzymanie: łagodne oczyszczanie, antyoksydanty, SPF 30+, profilaktyczne PBM."]],
          ],
        },
      ],
    },
    {
      title: "Model 3-modułowy",
      blocks: [
        {
          type: "p",
          spans: [
            "Kod MSC funkcjonuje jako wspólny język na trzech poziomach: pacjentki, profesjonalistki i administracji. Każdy moduł ma inną relację do kodu, ale wszyscy operują na tym samym słowniku.",
          ],
        },
        {
          type: "subsection",
          title: "Moduł 1 — Pacjentka",
          blocks: [
            {
              type: "p",
              spans: [
                'Pacjentka jest głównym odbiorcą autentyczności kodu. Portal pokazuje jej kod po każdej analizie jako „swoje oznaczenie" w systemie.',
              ],
            },
            {
              type: "ul",
              items: [
                [{ strong: "Karta diagnozy" }, ": po analizie widzi kod MSC + polską nazwę + rozwijany opis kliniczny."],
                [{ strong: "Timeline kodów w czasie" }, ": chronologiczny widok wszystkich analiz z oznaczonymi migracjami (np. SEB-G3 → SEB-G2 → REM-G0)."],
                [{ strong: "Komunikacja w gabinecie" }, ': dzwoniąc mówi „jestem MSC-SEB-G2" — recepcjonistka od razu widzi dostępne protokoły.'],
                [{ strong: "Edukacja" }, ": kliknięcie w kod otwiera krótki opis — co znaczy fenotyp, co znaczy stopień, czego unikać."],
              ],
            },
          ],
        },
        {
          type: "subsection",
          title: "Moduł 2 — Profesjonalistka",
          blocks: [
            {
              type: "p",
              spans: [
                "Profesjonalistka (kosmetolog / operator urządzeń) operuje na poziomie kod → Standard Operacyjny (SOP). Panel ma cztery funkcje.",
              ],
            },
            {
              type: "ul",
              items: [
                [{ strong: "Wpisz kod → zobacz protokół" }, ": pole z autocomplete, po wpisaniu ", { code: "MSC-CIC-G2" }, " system pokazuje rekomendowany SOP etapowany."],
                [{ strong: "Zaktualizuj kod pacjentki" }, ": po wizycie ustawia nowy kod; system automatycznie tworzy wpis w serii analiz z deltą vs poprzednia wizyta."],
                [{ strong: "Panel multi-fenotyp" }, ': toggle „dodaj secondary" z wyborem fenotypu + grade z dropdownów, walidacja kolizji klinicznych.'],
                [{ strong: "Briefing przed wizytą" }, ": side-by-side porównanie ostatnich dwóch wizyt z deltą jako podsumowaniem tekstowym."],
              ],
            },
          ],
        },
        {
          type: "subsection",
          title: "Moduł 3 — Admin",
          blocks: [
            {
              type: "p",
              spans: [
                "Admin (właściciel / osoba zarządzająca siecią gabinetów) zarządza meta-modelem MSC i obserwuje wzorce populacyjne.",
              ],
            },
            {
              type: "ul",
              items: [
                [{ strong: "CMS katalogu MSC-MATRIX" }, ": edycja opisów fenotypów, stopni, aliasów do enumu bez re-deploymentu aplikacji."],
                [{ strong: "Dashboard dystrybucji" }, ": heatmap fenotyp × grade (ile pacjentek w każdej komórce), sankey migracji kod → kod w czasie."],
                [{ strong: "Skuteczność protokołów" }, ": średni czas migracji G3 → G2, odsetek pacjentek które osiągnęły REM-G0 w 6 miesięcy."],
                [{ strong: "Reguły walidacji multi-fenotyp" }, ": definiuje które pary primary/secondary są dozwolone (np. NOR nigdy z secondary G3)."],
                [{ strong: "Tuning progów inferencji" }, ": na podstawie różnic między automatycznym kodem AI a ręcznymi nadpisaniami profesjonalistek."],
              ],
            },
          ],
        },
      ],
    },
    {
      title: "Scenariusze end-to-end",
      blocks: [
        {
          type: "subsection",
          title: "Scenariusz 1 — łojotok z komponentą naczyniową",
          blocks: [
            {
              type: "p",
              spans: [
                "Pacjentka (33 lata) wykonuje zdjęcie aplikacją w domu rano, 30 minut po myciu twarzy, bez kosmetyków.",
              ],
            },
            {
              type: "ul",
              items: [
                [{ strong: "Krok 1" }, ": AI zwraca skinType ", { code: "seborrhoeic" }, " + observedCharacteristics z ", { code: "shine" }, " i ", { code: "comedonal_congestion" }, " na ", { code: "medium" }, ". System buduje kod ", { code: "MSC-SEB-G2" }, "."],
                [{ strong: "Krok 2" }, ': Pacjentka w portalu widzi kartę diagnozy. Dzwoni do gabinetu, mówi „MSC-SEB-G2". Recepcjonistka umawia wizytę na protokół przygotowawczy CAP.'],
                [{ strong: "Krok 3" }, ": Profesjonalistka podczas wizyty widzi w panelu dodatkowo wyraźny rumień rozlany na policzkach. Dodaje secondary VAS-G1. Kod finalny: ", { code: "MSC-SEB-G2/VAS-G1" }, "."],
                [{ strong: "Krok 4" }, ": SOP pokazuje Etap 1: CAP 1-2× tyg. przez 4 tyg. + PBM (LED czerwony + 445 nm). Dzięki secondary VAS system ostrzega o chłodzeniu kontaktowym przy wszystkich procedurach termicznych."],
                [{ strong: "Krok 5" }, ": Po 4 tygodniach pacjentka robi nowe zdjęcie. Nowy kod: ", { code: "MSC-SEB-G1/VAS-G1" }, '. Delta: „Grade primary SEB zmniejszył się z G2 na G1. Secondary VAS utrzymany." W timeline\'u pacjentka widzi progres.'],
              ],
            },
          ],
        },
        {
          type: "subsection",
          title: "Scenariusz 2 — blizny potrądzikowe z czasów szkoły średniej",
          blocks: [
            {
              type: "p",
              spans: [
                "Pacjentka (29 lat) z widocznymi bliznami rolling + boxcar na policzkach, pierwsza wizyta.",
              ],
            },
            {
              type: "ul",
              items: [
                [{ strong: "Krok 1" }, ": AI zwraca skinType ", { code: "scarred" }, " + ", { code: "texture_irregularity" }, " high. Kod: ", { code: "MSC-CIC-G3" }, "."],
                [{ strong: "Krok 2" }, ': Portal pokazuje opis kliniczny: „Wymaga przebudowy macierzy. Etapowy plan: faza przygotowawcza → przebudowa laserowa → regeneracja → ocena po 6 miesiącach."'],
                [{ strong: "Krok 3" }, ": SOP dla CIC-G3: Etap 1 CAP (3-4 tyg. stabilizacji + edukacja post-care), Etap 2 laser hybrydowy 1550/1927 nm × 3 sesje co 4 tyg., Etap 3 LED w oknach między sesjami."],
                [{ strong: "Krok 4" }, ": Po 6 tygodniach (po Etapie 1): kod aktualizowany na ", { code: "MSC-CIC-G3" }, " (bez zmiany — stabilizacja, nie jeszcze przebudowa). Po Etapie 2 pierwszym (10 tydz.): ", { code: "MSC-CIC-G2/REM-G0" }, " — blizny spłycone, ale skóra jest przebudowana i wymaga utrzymania."],
                [{ strong: "Krok 5" }, ": Po całej serii (6 miesięcy): ", { code: "MSC-REM-G0" }, ". Pacjentka widzi w timeline całą drogę CIC-G3 → CIC-G2/REM-G0 → REM-G0 jako wymierny efekt zabiegu."],
              ],
            },
          ],
        },
      ],
    },
    {
      title: "Migracja i kompatybilność",
      blocks: [
        {
          type: "p",
          spans: [
            "MSC-MATRIX V2 jest w pełni kompatybilny wstecz z V1. Kody ",
            { code: "MSC-SEB-G2" },
            ", ",
            { code: "MSC-XER-G1" },
            ", ",
            { code: "MSC-VAS-G3" },
            ", ",
            { code: "MSC-AGE-G2" },
            " z poprzedniej wersji są parsowane identycznie. Nowe fenotypy (OIL, MIX, NOR, CIC, REM) oraz stopień G0 rozszerzają katalog bez wpływu na istniejące rekordy. Migracja bazy danych nie jest wymagana — kod jest wyprowadzany dynamicznie z istniejącego pola ",
            { code: "skinType" },
            " i ",
            { code: "observedCharacteristics" },
            " przy każdym odczycie.",
          ],
        },
        {
          type: "subsection",
          title: "Poziomy V1",
          blocks: [
            {
              type: "ul",
              items: [
                [{ code: "MSC-SEB-G1/G2/G3" }, " — Łojotokowa w 3 stopniach"],
                [{ code: "MSC-XER-G1/G2/G3" }, " — Sucha w 3 stopniach"],
                [{ code: "MSC-VAS-G1/G2/G3" }, " — Naczynkowo-reaktywna w 3 stopniach"],
                [{ code: "MSC-AGE-G1/G2/G3" }, " — Dojrzała w 3 stopniach"],
              ],
            },
          ],
        },
        {
          type: "subsection",
          title: "Nowe w V2",
          blocks: [
            {
              type: "ul",
              items: [
                [{ code: "MSC-OIL-G1/G2/G3" }, " — Tłusta (Oleosus) w 3 stopniach"],
                [{ code: "MSC-MIX-G1/G2/G3" }, " — Mieszana (Mixta) w 3 stopniach"],
                [{ code: "MSC-NOR-G0" }, " — Normalna (Normalis), tylko G0 (baseline)"],
                [{ code: "MSC-CIC-G1/G2/G3" }, " — Z bliznami (Cicatrix) w 3 stopniach"],
                [{ code: "MSC-REM-G0/G1/G2/G3" }, " — Przebudowana (Remodeled), wszystkie 4 stopnie (G0 = stabilna)"],
              ],
            },
          ],
        },
      ],
    },
  ],
};