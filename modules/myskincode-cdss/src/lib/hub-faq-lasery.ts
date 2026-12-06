import type { HubFaqPageConfig } from "@/components/HubFaqPageLayout";

export const LASER_IPL_FAQ: HubFaqPageConfig = {
  path: "/wiedza/laser-ipl-fototerapia-faq",
  hubPath: "/wiedza/laser-ipl-fototerapia",
  hubLabel: "IPL i fototerapia (400–1200 nm)",
  eyebrow: "FAQ • Technologie laserowe i IPL",
  metaTitle: "FAQ: Laser IPL — czy to laser, fotoodmładzanie, rumień i przeciwwskazania | Bujok Medical",
  metaDescription:
    "Odpowiedzi na najczęstsze pytania o IPL (400–1200 nm): czy IPL to laser, co lepsze na rumień i depilację, skuteczność na trądzik oraz lista przeciwwskazań.",
  h1: "IPL i fototerapia — najczęstsze pytania (FAQ)",
  lead: "Praktyczne odpowiedzi dotyczące działania filtrów odcinających 430–750 nm, różnic między IPL a laserem medycznym, liczby zabiegów i przeciwwskazań.",
  clusterGroup: "lasery",
  faq: [
    {
      question: "Czy IPL to laser?",
      answer:
        "Nie — choć w języku potocznym często używa się określenia „laser IPL”, technicznie IPL (Intense Pulsed Light) jest szerokopasmowym, niespójnym źródłem światła polichromatycznego (400–1200 nm). Zakres roboczy dobiera się wymiennymi filtrami odcinającymi (np. 430–750 nm w systemie BM14/IPLS1), podczas gdy laser emituje jedną, monochromatyczną długość fali.",
    },
    {
      question: "Co jest skuteczniejsze na rumień i naczynka: IPL czy laser?",
      answer:
        "IPL dobrze sprawdza się przy powierzchownym, rozlanym rumieniu i fotostarzeniu na jasnej skórze (fototypy I–III), ponieważ jednocześnie poprawia koloryt i drobne teleangiektazje. Przy pojedynczych, grubszych lub głębiej położonych naczynkach oraz ciemniejszych fototypach wyższą selektywność daje laser naczyniowy (Nd:YAG 1064 nm, KTP 532 nm lub PDL 595 nm).",
    },
    {
      question: "Co lepsze do depilacji: laser czy IPL?",
      answer:
        "Do trwałej redukcji owłosienia wyższą precyzję i powtarzalność zapewniają medyczne lasery epilacyjne — laser diodowy (808–810 nm), aleksandrytowy 755 nm (fototypy I–III) oraz Nd:YAG 1064 nm (fototypy IV–VI). Laser diodowy nie jest urządzeniem IPL: emituje jedną spójną długość fali, podczas gdy IPL to światło szerokopasmowe, które zwykle wymaga większej liczby sesji i nie nadaje się do ciemnej ani opalonej skóry.",
    },
    {
      question: "Czy IPL działa na trądzik i przebarwienia posłoneczne?",
      answer:
        "Tak — krótsze pasma z filtrem ok. 430 nm wspierają redukcję zmian zapalnych trądziku (oddziaływanie na porfiryny Cutibacterium acnes), a filtry 530–560 nm pomagają wyrównywać płytkie plamy posłoneczne i piegi. W melasmie hormonalnej IPL nie jest metodą pierwszego wyboru ze względu na ryzyko przegrzania i efektu odbicia.",
    },
    {
      question: "Czy zabiegi IPL są bezpieczne i czy światło IPL jest rakotwórcze?",
      answer:
        "Medyczne systemy IPL pracują w zakresie światła widzialnego i bliskiej podczerwieni (powyżej 400 nm) — nie emitują promieniowania jonizującego ani pasma UV odpowiedzialnego za kancerogenezę skóry. Kluczowe dla bezpieczeństwa są prawidłowa kwalifikacja fototypu, wykluczenie zmian podejrzanych onkologicznie oraz fotoprotekcja SPF 50+.",
    },
    {
      question: "Jakie są główne przeciwwskazania do fotoodmładzania IPL?",
      answer:
        "Przeciwwskazaniami są m.in. świeża opalenizna (słońce, solarium, samoopalacz w ostatnich 4–6 tygodniach), tatuaż w miejscu zabiegu, ciąża i karmienie piersią, przyjmowanie leków i ziół fotouczulających (w tym retinoidów doustnych), fotodermatozy, padaczka, aktywne infekcje skóry, choroby nowotworowe oraz skłonność do bliznowców.",
    },
    {
      question: "Czy laser IPL można stosować na tatuaż?",
      answer:
        "Nie — tatuaż w polu zabiegowym jest bezwzględnym przeciwwskazaniem do IPL. Ciemny pigment tatuażu intensywnie pochłania szerokopasmowe światło IPL, co grozi bolesnym oparzeniem, pęcherzami i powstaniem blizn. Do bezpiecznego usuwania tatuażu i makijażu permanentnego służy laser pikosekundowy (np. EL950).",
    },
  ],
};

export const LASER_KTP_PDL_FAQ: HubFaqPageConfig = {
  path: "/wiedza/laser-ktp-pdl-naczyniowy-faq",
  hubPath: "/wiedza/laser-ktp-pdl-naczyniowy",
  hubLabel: "Lasery naczyniowe: KTP 532 / PDL 595 vs Nd:YAG",
  eyebrow: "FAQ • Technologie laserowe i IPL",
  metaTitle: "FAQ: Laser KTP 532 nm, PDL 595 nm i Nd:YAG 1064 nm — który na naczynka? | Bujok Medical",
  metaDescription:
    "Porównanie laserów naczyniowych KTP 532 nm, PDL 585–595 nm i Nd:YAG 1064 nm: trądzik różowaty, rumień, naczyniaki rubinowe, żyły nóg i ryzyko purpury.",
  h1: "Lasery naczyniowe KTP, PDL i Nd:YAG — najczęstsze pytania (FAQ)",
  lead: "Jak wybrać odpowiednią długość fali do zamykania naczynek na twarzy, leczenia rumienia w trądziku różowatym oraz zamykania żył kończyn dolnych.",
  clusterGroup: "lasery",
  faq: [
    {
      question: "Czym różni się laser KTP 532 nm od lasera PDL 595 nm?",
      answer:
        "KTP 532 nm silnie pochłania się w oksyhemoglobinie i działa bardzo powierzchownie, dlatego dobrze zamyka drobne, pojedyncze teleangiektazje na twarzy i naczyniaki rubinowe przy mniejszym ryzyku purpury. Pulsacyjny laser barwnikowy PDL (585–595 nm) penetruje nieco głębiej i uchodzi za referencyjny w rozlanym rumieniu, trądziku różowatym oraz naczyniakach płaskich, ale w wyższych energiach może zostawiać przejściowe zasinienia (purpurę).",
    },
    {
      question: "Kiedy zamiast KTP lub PDL lepszy jest laser Nd:YAG 1064 nm?",
      answer:
        "Nd:YAG 1064 nm jest niezastąpiony w głębszych i grubszych naczyniach — w tym w zamykaniu naczynek na nogach i usuwaniu pajączków na nogach (niebieskawe żyły 1–3 mm), opornych teleangiektazjach skrzydełek nosa oraz u pacjentów z ciemniejszym fototypem skóry (III–VI), gdzie krótsze fale 532/595 nm silniej konkurują z melaniną naskórkową.",
    },
    {
      question: "Który laser naczyniowy najlepiej sprawdza się w trądziku różowatym?",
      answer:
        "W postaci rumieniowo-teleangiektatycznej trądziku różowatego najczęściej łączy się lub dobiera zależnie od głębokości zmian: PDL 595 nm lub IPL na rozlany rumień powierzchowny oraz krótkopulsowy Nd:YAG 1064 nm (1–3 ms) na głębszą sieć naczyniową i oporne naczynka bez efektu purpury.",
    },
    {
      question: "Czy po laserowym zamykaniu naczynek zawsze powstaje purpura (siniaki)?",
      answer:
        "Nie. Purpura jest typowa przede wszystkim dla klasycznych, krótkich impulsów lasera barwnikowego PDL w wysokich parametrach. Nowoczesne protokoły podpurpurowe PDL, laser KTP 532 nm oraz submilisekundowy/krótkopulsowy Nd:YAG 1064 nm (1–3 ms) pozwalają zamykać naczynka twarzy bez rozległych wybroczyn.",
    },
    {
      question: "Ile zabiegów laserem naczyniowym potrzeba i kiedy widać efekt?",
      answer:
        "Pojedyncze drobne naczynka i naczyniaki rubinowe często znikają po 1–2 zabiegach. Rozlany rumień, trądzik różowaty oraz pajączki na nogach zwykle wymagają serii 3–5 sesji co 4–8 tygodni; ostateczne wchłonięcie skoagulowanego naczynia trwa zwykle 2–6 tygodni.",
    },
    {
      question: "Jak długo goi się twarz po zamykaniu naczynek laserem?",
      answer:
        "Po zamykaniu naczynek na twarzy laserem KTP 532 nm lub krótkopulsowym Nd:YAG 1064 nm rumień i lekki obrzęk ustępują zwykle po 1–3 dniach, a ewentualne drobne strupki złuszczają się w ciągu 5–7 dni. Przy klasycznym protokole purpurowym lasera barwnikowego PDL przejściowe zasinienia (purpura) schodzą przez 7–14 dni. Przez 48–72 h należy unikać sauny i wysiłku, a przez 4 tygodnie stosować SPF 50+.",
    },
  ],
};

export const LASER_TULOWY_VS_CO2_FAQ: HubFaqPageConfig = {
  path: "/wiedza/laser-tulowy-1927-vs-co2-faq",
  hubPath: "/wiedza/laser-tulowy-1927-vs-co2",
  hubLabel: "Laser tulowy 1927 nm / 1550 nm vs CO₂",
  eyebrow: "FAQ • Technologie laserowe i IPL",
  metaTitle: "FAQ: Laser tulowy 1927 nm vs laser frakcyjny CO₂ — efekty, gojenie i melasma | Bujok Medical",
  metaDescription:
    "Najczęstsze pytania o laser tulowy 1927 nm (LavClear 1927/1550 nm) vs laser CO₂ 10 600 nm: czas rekonwalescencji, przebarwienia, blizny, melasma i LADD.",
  h1: "Laser tulowy 1927 nm vs CO₂ — najczęstsze pytania (FAQ)",
  lead: "Kiedy wybrać frakcyjny laser tulowy 1927 nm lub erb-szkło 1550 nm, a kiedy ablacyjny CO₂ 10 600 nm — różnice w gojeniu, efektach i bezpieczeństwie.",
  clusterGroup: "lasery",
  faq: [
    {
      question: "Laser tulowy 1927 nm czy CO₂ — który jest lepszy?",
      answer:
        "Żaden nie jest uniwersalnie lepszy — pracują na różnych głębokościach i w innym mechanizmie. Laser tulowy 1927 nm działa powierzchownie (nieablacyjnie lub subablacyjnie), świetnie wyrównuje koloryt, redukuje przebarwienia, melasmę i poszerzone pory przy 2–4 dniach lekkiego złuszczania. Ablacyjny laser CO₂ 10 600 nm działa znacznie głębiej i silniej na utrwalone blizny potrądzikowe i głębokie zmarszczki, ale wymaga 7–14 dni rekonwalescencji.",
    },
    {
      question: "Jakie efekty daje laser tulowy 1927 nm i po ilu dniach schodzi rumień?",
      answer:
        "Po zabiegu skóra jest zaczerwieniona i lekko szorstka (drobne mikrostrupki „piaskowe”), które zwykle złuszczają się w ciągu 2–4 dni. Efektem jest rozjaśnienie plam posłonecznych i pozapalnych, wygładzenie tekstury, zwężenie porów oraz efekt świeżej, rozświetlonej skóry (tzw. baby face).",
    },
    {
      question: "Po co łączy się falę tulową 1927 nm z erbowo-szklaną 1550 nm (jak w LavClear)?",
      answer:
        "Fala 1927 nm ma wyższe powinowactwo do wody i skupia energię w naskórku oraz górnej skórze właściwej (pigment, tekstura, LADD), natomiast fala 1550 nm penetruje głębiej nieablacyjnie w skórę właściwą (przebudowa kolagenu, blizny, wiotkość). Zestawienie obu długości fal pozwala opracować naskórek i głębszy kolagen bez długiego gojenia po ablacji CO₂.",
    },
    {
      question: "Czy laser tulowy 1927 nm można stosować przy melasmie i ciemniejszej skórze?",
      answer:
        "Tak — w trybie nieablacyjnym o kontrolowanej gęstości i niskiej energii laser tulowy 1927 nm jest znacznie bezpieczniejszy w melasmie niż ablacyjny CO₂, który często wywołuje przebarwienia pozapalne (PIH). Kluczowe pozostają fotoprotekcja SPF 50+ i leczenie skojarzone (np. LADD z kwasem traneksamowym lub PRP).",
    },
    {
      question: "Czym jest LADD z użyciem lasera tulowego 1927 nm?",
      answer:
        "LADD (Laser-Assisted Drug Delivery) to wykorzystanie mikrokanalików wytworzonych przez laser frakcyjny 1927 nm do zwiększenia przenikania substancji aktywnych (np. osocza PRP, kwasu traneksamowego, antyoksydantów lub preparatów trychologicznych) bez głębokiego uszkodzenia bariery skórnej.",
    },
  ],
};

export const LASER_PIKOSEKUNDOWY_FAQ: HubFaqPageConfig = {
  path: "/wiedza/laser-pikosekundowy-el950-faq",
  hubPath: "/wiedza/laser-pikosekundowy-el950",
  hubLabel: "Laser pikosekundowy EL950 (532/755/1064 nm)",
  eyebrow: "FAQ • Technologie laserowe i IPL",
  metaTitle: "FAQ: Laser pikosekundowy EL950 — efekty, przebarwienia, blizny i tatuaże | Bujok Medical",
  metaDescription:
    "Odpowiedzi na pytania o laser pikosekundowy EL950 (532/755/1064 nm): efekt fotomechaniczny vs Q-Switch, sondy frakcyjne Honeycomb, liczba sesji i gojenie.",
  h1: "Laser pikosekundowy EL950 — najczęstsze pytania (FAQ)",
  lead: "Jak działa ultrakrótki impuls pikosekundowy, kiedy wybrać 532, 755 lub 1064 nm oraz jak wygląda rekonwalescencja po zabiegach na przebarwienia, blizny i tatuaże.",
  clusterGroup: "lasery",
  faq: [
    {
      question: "Czym laser pikosekundowy (laser pico) różni się od lasera Q-Switch (Q-Switched)?",
      answer:
        "Impuls pikosekundowy jest nawet kilkukrotnie krótszy niż nanosekundowy w laserach Q-Switch (Q-Switched), dzięki czemu dominuje efekt fotoakustyczny (fotomechaniczny), a nie termiczny. Barwnik tatuażu lub skupiska melaniny rozbijane są na drobniejszy pył przy mniejszym przegrzaniu sąsiedniej skóry — co skraca rekonwalescencję i obniża ryzyko blizn oraz PIH.",
    },
    {
      question: "Na jakie problemy działa laser pikosekundowy EL950?",
      answer:
        "System EL950 obsługuje trzy długości fal (1064 nm, 755 nm z sondą Honeycomb oraz 532 nm) i głowice frakcyjne (Red/Golden). Stosuje się go do usuwania tatuaży i makijażu permanentnego, redukcji przebarwień i melasmy, poprawy tekstury, porów oraz przebudowy blizn potrądzikowych i pozapalnych.",
    },
    {
      question: "Do czego służy sonda frakcyjna Honeycomb 755 nm oraz Golden 1064 nm?",
      answer:
        "Mikrosoczewki frakcyjne skupiają energię w siatce mikrowiązek wywołujących zjawisko LIOB (Laser-Induced Optical Breakdown) wewnątrz naskórka lub skóry właściwej bez uszkadzania jej powierzchni. Honeycomb 755 nm celuje w melasmę i fotoodmładzanie pigmentacyjne, a Golden 1064 nm w głębszy pigment i blizny pozapalne.",
    },
    {
      question: "Ile zabiegów laserem pikosekundowym potrzeba do widocznych efektów?",
      answer:
        "Przy płytkich przebarwieniach i odświeżeniu kolorytu efekty widać często po 1–3 sesjach co 3–4 tygodnie. Przebudowa blizn potrądzikowych wymaga zwykle 3–5 zabiegów, a usunięcie tatuażu średnio 4–8 sesji w odstępach 6–8 tygodni (zależnie od koloru, gęstości i głębokości tuszu).",
    },
    {
      question: "Jak długo trwa rekonwalescencja po zabiegu pikosekundowym?",
      answer:
        "Po zabiegach frakcyjnych i toningu pigmentacyjnym rumień ustępuje zazwyczaj w ciągu 12–48 godzin bez złuszczania płatowego. Po intensywnym usuwaniu tatuażu lub punktowych plam 532 nm może wystąpić obrzęk i delikatne strupki gojące się 7–14 dni.",
    },
    {
      question: "Czy laser pikosekundowy nadaje się do usuwania makijażu permanentnego i kolorowych tatuaży?",
      answer:
        "Tak — laser pikosekundowy EL950 dzięki trzem falom (1064 nm na czerń i granat, 532 nm na czerwień i brązy, 755 nm wspierająco na zieleń i błękit) służy do usuwania tatuażu i makijażu permanentnego (np. brwi). Przed pełnym zabiegiem makijażu permanentnego zawsze wykonuje się próbę plamki, ponieważ pigmenty z tlenkami żelaza lub dwutlenkiem tytanu mogą przejściowo zmienić odcień.",
    },
  ],
};