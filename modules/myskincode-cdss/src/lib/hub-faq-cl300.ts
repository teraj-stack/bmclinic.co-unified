import type { HubFaqPageConfig } from "@/components/HubFaqPageLayout";

export const CL300_DEPILACJA_FAQ: HubFaqPageConfig = {
  path: "/wiedza/cl300-depilacja-ciemnych-fototypow-faq",
  hubPath: "/wiedza/cl300-depilacja-ciemnych-fototypow",
  hubLabel: "CL300 — depilacja ciemnych fototypów",
  eyebrow: "FAQ • Klaster CL300",
  metaTitle: "FAQ: Depilacja laserowa ciemnych fototypów IV–VI (CL300 1064 nm) | Bujok Medical",
  metaDescription:
    "Najczęstsze pytania o bezpieczeństwo depilacji laserowej w fototypach IV–VI falą Nd:YAG 1064 nm: opalenizna, próba plamki, liczba sesji i profilaktyka PIH.",
  h1: "Depilacja ciemnych fototypów IV–VI (CL300) — najczęstsze pytania (FAQ)",
  lead: "Odpowiedzi na najczęstsze pytania o epilację skóry pigmentowanej falą Nd:YAG 1064 nm, próbę plamki i ograniczanie przebarwień pozapalnych.",
  clusterGroup: "cl300",
  faq: [
    {
      question: "Czy depilacja laserowa jest bezpieczna dla fototypów V i VI?",
      answer:
        "Może być bezpieczna po właściwej kwalifikacji, zwykle z długoimpulsowym Nd:YAG 1064 nm, odpowiednim chłodzeniem i konserwatywnymi parametrami. Kluczowa jest próba plamki oraz ocena opóźnionej reakcji. Nawet właściwa technologia nie eliminuje ryzyka oparzenia, PIH czy bolesności.",
    },
    {
      question: "Dlaczego do ciemnej skóry wybiera się Nd:YAG 1064 nm?",
      answer:
        "Fala 1064 nm jest słabiej absorbowana przez melaninę naskórkową niż 755 nm i penetruje głębiej, co pomaga kierować energię do mieszka przy większym oszczędzeniu naskórka. Nadal trzeba uwzględnić opaleniznę, grubość włosa, chłodzenie i indywidualną reakcję skóry.",
    },
    {
      question: "Ile zabiegów depilacji potrzebuje ciemniejsza skóra?",
      answer:
        "Najczęściej planuje się serię 6–8 zabiegów, ale rzeczywista liczba zależy od obszaru, fazy wzrostu, gęstości i grubości włosa oraz tolerowanych parametrów. Przy bardziej konserwatywnej fluencji seria bywa dłuższa. Nie można z góry zagwarantować identycznej redukcji owłosienia.",
    },
    {
      question: "Czy opalona skóra może być poddana depilacji Nd:YAG?",
      answer:
        "Świeża opalenizna zwiększa ilość melaniny w naskórku i ryzyko działań niepożądanych także przy 1064 nm. Zabieg należy odroczyć i ponownie ocenić skórę zamiast jedynie obniżać energię. Fotoprotekcja i zgodność z zaleceniami przedzabiegowymi pozostają konieczne.",
    },
    {
      question: "Na czym polega próba plamki w fototypach IV–VI?",
      answer:
        "Operator wykonuje zwykle 2–3 impulsy testowe od dolnej granicy przewidzianego pasma, a następnie ocenia rumień, obrzęk, ból i stan naskórka także po odczekaniu. Dopiero prawidłowa reakcja pozwala kontynuować lub stopniowo zmieniać parametry. Bielenie i pęcherze są sygnałem ostrzegawczym.",
    },
    {
      question: "Jak ograniczyć ryzyko przebarwień po depilacji laserowej?",
      answer:
        "Ryzyko PIH ogranicza prawidłowa kwalifikacja, unikanie świeżej opalenizny, odpowiednia fala i impuls, skuteczne chłodzenie oraz brak kumulowania strzałów w jednym miejscu. Po zabiegu ważne są łagodna pielęgnacja, brak tarcia i fotoprotekcja. Narastająca reakcja wymaga oceny specjalisty.",
    },
  ],
};

export const CL300_USTAWIENIA_FAQ: HubFaqPageConfig = {
  path: "/wiedza/cl300-ustawienia-parametrow-faq",
  hubPath: "/wiedza/cl300-ustawienia-parametrow",
  hubLabel: "CL300 — ustawienia parametrów",
  eyebrow: "FAQ • Klaster CL300",
  metaTitle: "FAQ: Ustawienia parametrów lasera CL300 (fluencja, impuls, plamka) | Bujok Medical",
  metaDescription:
    "Najczęstsze pytania o dobór fluencji, czasu impulsu, rozmiaru plamki, punktu końcowego epilacji oraz trybu 0,1 ms w platformie CL300.",
  h1: "Ustawienia parametrów lasera CL300 — najczęstsze pytania (FAQ)",
  lead: "Praktyczne odpowiedzi na pytania o współpracę fluencji, czasu impulsu i plamki 3–24 mm oraz ocenę reakcji testowej.",
  clusterGroup: "cl300",
  faq: [
    {
      question: "Czym jest fluencja w ustawieniach lasera CL300?",
      answer:
        "Fluencja to energia impulsu przypadająca na jednostkę powierzchni, wyrażana w J/cm². Jej dobór zależy od fali, fototypu, wskazania, plamki i reakcji testowej. Większa wartość nie jest automatycznie lepsza, ponieważ wraz ze skutecznością może rosnąć ból i ryzyko uszkodzenia naskórka.",
    },
    {
      question: "Jak dobrać czas impulsu do grubości włosa?",
      answer:
        "Czas impulsu odnosi się do tempa nagrzewania i czasu relaksacji termicznej celu. W epilacji cieńsze włosy zwykle wymagają krótszego impulsu niż grube, lecz naskórek również musi zdążyć oddać ciepło. Ostateczny zakres ustala się według instrukcji CL300 i reakcji na plamki testowe.",
    },
    {
      question: "Czy większa plamka wymaga zwiększenia fluencji?",
      answer:
        "Nie należy automatycznie zwiększać fluencji po zmianie na większą plamkę. Większa średnica ogranicza boczne rozpraszanie i zmienia rozkład energii w głębi, dlatego poprzednie ustawienie może już nie być równoważne. Po zmianie plamki wraca się do bezpiecznego zakresu i wykonuje ponowny test.",
    },
    {
      question: "Czy parametry CL300 są takie same dla każdego pacjenta?",
      answer:
        "Nie. Parametry zależą od wskazania, fototypu, opalenizny, obszaru, grubości i gęstości włosa, chorób, leków oraz reakcji skóry. Tabela jest wyłącznie punktem startowym. Uniwersalne przepisywanie jednego zestawu wszystkim pacjentom zwiększa ryzyko słabego wyniku albo działań niepożądanych.",
    },
    {
      question: "Jaki punkt końcowy jest oczekiwany w depilacji laserowej?",
      answer:
        "Typowym punktem końcowym jest okołomieszkowy rumień z delikatnym obrzękiem, przy zachowanym naskórku. Bielenie, szarzenie, pęcherze lub narastający ból nie są pożądanym efektem i wymagają przerwania eskalacji oraz oceny. Reakcję ocenia się także po odczekaniu, nie tylko natychmiast.",
    },
    {
      question: "Do czego służy impuls 0,1 ms w platformie CL300?",
      answer:
        "Impuls 0,1 ms jest osobnym trybem submilisekundowym, wykorzystywanym w wybranych protokołach nieablacyjnych, a nie standardowym ustawieniem epilacji. Wymaga właściwej częstotliwości, techniki przejść i kontroli ocieplenia. Nie wolno przenosić na niego parametrów zabiegów naczyniowych ani depilacji.",
    },
  ],
};

export const CL300_VS_GENTLEMAX_FAQ: HubFaqPageConfig = {
  path: "/wiedza/cl300-vs-gentlemax-pro-faq",
  hubPath: "/wiedza/cl300-vs-gentlemax-pro",
  hubLabel: "CL300 vs GentleMax Pro",
  eyebrow: "FAQ • Klaster CL300",
  metaTitle: "FAQ: CL300 vs GentleMax Pro (i Pro Plus) — pytania porównawcze | Bujok Medical",
  metaDescription:
    "Najczęstsze pytania przy porównaniu CL300 i Candela GentleMax Pro: fale 755/1064 nm, różnica wobec Pro Plus, plamka 24 mm, chłodzenie DCD i koszty.",
  h1: "CL300 vs GentleMax Pro — najczęstsze pytania (FAQ)",
  lead: "Najważniejsze kwestie techniczne i ekonomiczne przy porównywaniu dwufalowych platform 755/1064 nm do kliniki.",
  clusterGroup: "cl300",
  faq: [
    {
      question: "Czy CL300 i GentleMax Pro używają tych samych długości fal?",
      answer:
        "Tak, oba systemy należą do klasy łączącej aleksandryt 755 nm i Nd:YAG 1064 nm. Różnice dotyczą m.in. zakresu impulsów, energii przy konkretnych plamkach, konfiguracji chłodzenia i kosztów pracy. Ta sama para fal nie oznacza identycznych protokołów ani zamiennego przenoszenia ustawień.",
    },
    {
      question: "Czym GentleMax Pro różni się od GentleMax Pro Plus?",
      answer:
        "GentleMax Pro Plus jest nowszym wariantem z odmiennymi opcjami plamek i energii; oficjalne materiały opisują dla niego plamki do 26 mm. Starszego GentleMax Pro nie należy opisywać parametrami Pro Plus. Przy porównaniu trzeba sprawdzić pełną nazwę, rok, głowice i tabelę techniczną oferowanego egzemplarza.",
    },
    {
      question: "Czy GentleMax Pro oferuje plamkę 24 mm?",
      answer:
        "Broszura GentleMax Pro wymienia standardowe plamki do 18 mm oraz opcjonalny system z plamkami 20, 22 i 24 mm. Dostępność zależy od konfiguracji, więc samej nazwy urządzenia nie wystarcza do potwierdzenia obecności 24 mm. W CL300 plamka 24 mm należy do deklarowanego zakresu 3–24 mm.",
    },
    {
      question: "Na czym polega chłodzenie DCD w GentleMax Pro?",
      answer:
        "Dynamic Cooling Device uwalnia kontrolowaną dawkę kriogenu w powiązaniu z impulsem, wspomagając ochronę naskórka i komfort. System wymaga materiału eksploatacyjnego oraz serwisu, a część konfiguracji może współpracować z chłodzeniem powietrznym. Koszt i dostępność należy uwzględnić w kalkulacji.",
    },
    {
      question: "Czy większy zakres impulsu oznacza lepszy laser?",
      answer:
        "Nie sam w sobie. Zakres impulsu zwiększa elastyczność, ale wynik zależy także od powtarzalnej energii przy wybranej plamce, chłodzenia, kalibracji, wskazania i operatora. Najlepsze porównanie obejmuje ten sam zabieg i identyczne warunki demonstracji, a nie pojedynczą maksymalną wartość w specyfikacji.",
    },
    {
      question: "Co porównać przed zakupem CL300 lub GentleMax Pro?",
      answer:
        "Należy porównać pełny model, dostępne plamki, energię i impuls dla konkretnych wskazań, chłodzenie oraz dokumentację kliniczną. Równie ważne są cena zakupu, kriogen i inne materiały, serwis, gwarancja, szkolenie, dostępność części oraz przewidywany koszt jednej sesji w rzeczywistym profilu kliniki.",
    },
  ],
};

export const CL300_MELASMA_FAQ: HubFaqPageConfig = {
  path: "/wiedza/cl300-laser-na-przebarwienia-melasma-faq",
  hubPath: "/wiedza/cl300-laser-na-przebarwienia-melasma",
  hubLabel: "CL300 — przebarwienia i melasma",
  eyebrow: "FAQ • Klaster CL300",
  metaTitle: "FAQ: CL300 (1064/755 nm) na przebarwienia i melasmę | Bujok Medical",
  metaDescription:
    "Odpowiedzi na pytania o laser CL300 w terapii melasmy i przebarwień: wybór fali 1064 vs 755 nm, liczba zabiegów, nawroty, bolesność i pielęgnacja.",
  h1: "CL300 na przebarwienia i melasmę — najczęstsze pytania (FAQ)",
  lead: "Konkretne odpowiedzi na pytania o dobór fali 1064 nm i 755 nm w melasmie, plamach posłonecznych oraz przebarwieniach pozapalnych.",
  clusterGroup: "cl300",
  faq: [
    {
      question: "Jaki laser na przebarwienia wybrać przy melasmie?",
      answer:
        "W melasmie preferuje się łagodne protokoły oszczędzające naskórek, w tym laser Nd:YAG 1064 nm o krótkim impulsie (w CL300 tryb submilisekundowy 0,1 ms). Pozwala on wyciszać tło naczyniowe i stopniowo rozjaśniać zmiany z niższym ryzykiem efektu odbicia niż agresywne zabiegi powierzchowne.",
    },
    {
      question: "Czy laser Nd:YAG 1064 nm usuwa wszystkie rodzaje przebarwień?",
      answer:
        "Nie. Nd:YAG 1064 nm sprawdza się szczególnie w melasmie z komponentą naczyniową, przebarwieniach głębszych i u ciemniejszych fototypów. Płytkie plamy posłoneczne u jasnej skóry (I–III) częściej wymagają fali 755 nm, dlatego w CL300 dobiera się długość fali do konkretnego typu zmiany.",
    },
    {
      question: "Ile zabiegów laserem na przebarwienia potrzeba do efektu?",
      answer:
        "Dla pojedynczych plam posłonecznych często wystarcza 1–3 zabiegi co około 4 tygodnie. Melasma ma charakter przewlekły i zwykle wymaga serii 4–6 łagodnych sesji co 3–4 tygodnie w połączeniu z leczeniem miejscowym i fotoprotekcją.",
    },
    {
      question: "Czy po laserowym usuwaniu przebarwień plamy mogą wrócić?",
      answer:
        "Tak, szczególnie w przypadku melasmy, która reaguje na promieniowanie UV, światło widzialne, ciepło i czynniki hormonalne. Ryzyko nawrotu ogranicza codzienna ochrona SPF 50+, unikanie przegrzewania skóry oraz terapia podtrzymująca.",
    },
    {
      question: "Co lepsze na przebarwienia: laser czy kuracja miejscowa?",
      answer:
        "W melasmie najlepsze efekty przynosi połączenie obu metod. Preparaty miejscowe hamują produkcję melaniny na co dzień, a delikatny laser Nd:YAG 1064 nm wspiera wyciszenie mikronaczyń i wyrównanie kolorytu bez długiej rekonwalescencji.",
    },
    {
      question: "Czy laser Nd:YAG 1064 nm na melasmę jest bolesny i wymaga rekonwalescencji?",
      answer:
        "Zabieg w trybie submilisekundowym 0,1 ms jest zwykle odczuwany jako łagodne, narastające ciepło. Skóra może być lekko zaróżowiona przez kilkadziesiąt minut do kilku godzin, bez strupów i bez konieczności wyłączania się z codziennych aktywności.",
    },
  ],
};

export const LASER_NA_PRZEBARWIENIA_FAQ: HubFaqPageConfig = {
  path: "/wiedza/laser-na-przebarwienia-faq",
  hubPath: "/wiedza/laser-na-przebarwienia",
  hubLabel: "Laser na przebarwienia",
  eyebrow: "FAQ • Przewodnik po laserach na przebarwienia",
  metaTitle: "FAQ: Laser na przebarwienia (twarz, dłonie, melasma) — pytania i odpowiedzi | Bujok Medical",
  metaDescription:
    "Najczęstsze pytania o laserowe usuwanie przebarwień: najskuteczniejsza technologia, melasma hormonalna, dłonie, laser vs Cosmelan, gojenie i przeciwwskazania.",
  h1: "Laser na przebarwienia — najczęstsze pytania (FAQ)",
  lead: "Zestawienie najważniejszych pytań pacjentów i lekarzy o dobór lasera (Pico, tulowy 1927 nm, CL300 755/1064 nm), liczbę sesji, gojenie i przeciwwskazania.",
  clusterGroup: "przebarwienia",
  faq: [
    {
      question: "Jaki laser na przebarwienia na twarzy jest najskuteczniejszy?",
      answer:
        "Nie istnieje jeden uniwersalny laser dla wszystkich przebarwień. Na płaskie plamy posłoneczne u jasnej skóry bardzo dobrze działają 532 nm (pikosekundowy), aleksandryt 755 nm oraz laser tulowy 1927 nm. Przy melasmie, PIH i ciemniejszych fototypach bezpieczniejszym wyborem są łagodne protokoły Nd:YAG 1064 nm (0,1 ms) lub frakcyjny laser pikosekundowy.",
    },
    {
      question: "Jaki laser wybrać na przebarwienia hormonalne (melasmę)?",
      answer:
        "W melasmie hormonalnej wybiera się procedury o niskim ryzyku przegrzania naskórka — przede wszystkim submilisekundowy Nd:YAG 1064 nm (CL300) lub frakcyjny pikosekundowy 755/1064 nm, zawsze w połączeniu z fotoprotekcją SPF 50+ i miejscowym hamowaniem melanogenezy.",
    },
    {
      question: "Jaki laser sprawdza się na przebarwienia na dłoniach?",
      answer:
        "Przebarwienia na grzbietach dłoni to najczęściej plamy soczewicowate posłoneczne. Dobrze reagują na punktowe zabiegi pikosekundowe 532 nm, aleksandryt 755 nm lub frakcyjny laser tulowy 1927 nm, zwykle w 1–3 sesjach połączonych z ochroną UV dłoni.",
    },
    {
      question: "Co lepsze na przebarwienia: laser czy Cosmelan / peelingi?",
      answer:
        "Dla pojedynczych plam posłonecznych laser daje szybszy i bardziej precyzyjny efekt niż peelingi. W rozległej melasmie metody te nie wykluczają się — kuracje miejscowe (w tym terapie depigmentujące) wyciszają produkcję melaniny na co dzień, a łagodny laser wspiera redukcję opornego pigmentu i tła naczyniowego.",
    },
    {
      question: "Co zrobić, jeżeli laser nie pomaga na przebarwienia?",
      answer:
        "Należy ponownie zweryfikować rozpoznanie (dermatoskopia, głębokość pigmentu, komponenta naczyniowa), zmienić długość fali lub przejść na terapię skojarzoną z preparatami miejscowymi. Częstą przyczyną braku poprawy jest ekspozycja na promieniowanie UVA, światło widzialne lub ciepło mimo pozornie unikania słońca.",
    },
    {
      question: "Ile zabiegów laserem na przebarwienia potrzeba i jak długo goi się skóra?",
      answer:
        "Plamy posłoneczne wymagają zwykle 1–3 zabiegów co 4 tygodnie, a melasma 4–6 łagodnych sesji co 3–4 tygodnie. Przy zmianach powierzchownych ściemnienie i delikatne złuszczanie trwa 3–10 dni; po łagodnym Nd:YAG 1064 nm skóra bywa zaróżowiona jedynie przez kilka godzin.",
    },
    {
      question: "Kiedy nie należy wykonywać laserowego usuwania przebarwień?",
      answer:
        "Przeciwwskazaniami są m.in. świeża opalenizna, aktywne infekcje lub stany zapalne w miejscu zabiegu, przyjmowanie leków fotouczulających, ciąża oraz niejasny charakter zmiany barwnikowej przed oceną dermatoskopową.",
    },
    {
      question: "Czym różni się laser na przebarwienia od fototerapii IPL?",
      answer:
        "Laser emituje jedną, spójną długość fali celującą w konkretny chromofor i głębokość (np. 755 nm, 1064 nm lub 1927 nm), natomiast IPL to szerokopasmowe światło polichromatyczne (400–1200 nm z filtrami). IPL dobrze sprawdza się przy powierzchownym fotostarzeniu i plamach posłonecznych na jasnej skórze, ale w melasmie i ciemniejszych fototypach bezpieczniejszy jest precyzyjny laser (Nd:YAG 1064 nm, pikosekundowy lub tulowy).",
    },
  ],
};