import type { HubFaqPageConfig } from "@/components/HubFaqPageLayout";

export const ND_YAG_TECHNOLOGIA_FAQ: HubFaqPageConfig = {
  path: "/wiedza/nd-yag-technologia-faq",
  hubPath: "/wiedza/nd-yag-technologia",
  hubLabel: "Nd:YAG — technologia",
  eyebrow: "FAQ • Klaster Nd:YAG 1064 nm",
  metaTitle: "FAQ: Technologia lasera Nd:YAG 1064 nm (impuls 0,1 ms, 5000 W) | Bujok Medical",
  metaDescription:
    "Najczęstsze pytania o technologię lasera Nd:YAG 1064 nm: różnice wobec 755 nm, rola impulsu 0,1 ms, moc szczytowa 5000 W i rekonwalescencja.",
  h1: "Laser Nd:YAG 1064 nm (technologia) — najczęstsze pytania (FAQ)",
  lead: "Krótkie, kliniczne odpowiedzi na kluczowe pytania o fizykę fali 1064 nm, czas relaksacji termicznej, impuls submilisekundowy 0,1 ms i plamkę 24 mm.",
  clusterGroup: "nd-yag",
  faq: [
    {
      question: "Czym różni się laser Nd:YAG 1064 nm od lasera aleksandrytowego 755 nm?",
      answer:
        "Aleksandryt 755 nm ma znacznie wyższe powinowactwo do melaniny i działa płycej (fototypy I–III, powierzchowne dyschromie). Nd:YAG 1064 nm omija melaninę naskórkową, dociera do ok. 4 mm w głąb skóry i działa bezpiecznie na fototypach I–VI, naczyniach oraz głębokim kolagenie.",
    },
    {
      question: "Dlaczego impuls 0,1 ms ma znaczenie w laserze Nd:YAG?",
      answer:
        "Czas 0,1 ms odpowiada czasowi relaksacji termicznej melanocytu i drobnych kapilar. Pozwala podgrzać skórę właściwą do 40–42 °C i uruchomić neokolagenezę (HSP70, TGF-β) bez uszkadzania naskórka i bez okresu rekonwalescencji.",
    },
    {
      question: "Czy zabieg laserem Nd:YAG wymaga rekonwalescencji?",
      answer:
        "W trybie submilisekundowym (0,1 ms) jest to zabieg typu lunch-time (zero downtime) z łagodnym rumieniem ustępującym w ciągu kilku godzin. W zabiegach naczyniowych kończyn lub grubszych zmian mogą wystąpić przejściowy obrzęk i zasinienie.",
    },
    {
      question: "Dlaczego w platformie CL300 istotna jest moc szczytowa 5000 W?",
      answer:
        "Wysoka moc szczytowa pozwala utrzymać terapeutyczną fluencję przy dużych plamkach (18–24 mm) i ultrakrótkich impulsach (0,1–3 ms). Większa plamka zmniejsza rozpraszanie fotonów, poprawiając głębokość penetracji i skracając czas sesji.",
    },
  ],
};

export const ND_YAG_MELASMA_FAQ: HubFaqPageConfig = {
  path: "/wiedza/nd-yag-melasma-faq",
  hubPath: "/wiedza/nd-yag-melasma",
  hubLabel: "Nd:YAG — melasma",
  eyebrow: "FAQ • Klaster Nd:YAG 1064 nm",
  metaTitle: "FAQ: Laser Nd:YAG 1064 nm na melasmę — pytania i odpowiedzi | Bujok Medical",
  metaDescription:
    "Odpowiedzi na pytania o leczenie melasmy laserem Nd:YAG 1064 nm: ryzyko nawrotu, liczba zabiegów, terapia skojarzona i zabiegi latem.",
  h1: "Laser Nd:YAG 1064 nm na melasmę — najczęstsze pytania (FAQ)",
  lead: "Praktyczne odpowiedzi dotyczące protokołu Dual Toning 0,1 ms, liczby sesji, łączenia lasera z pielęgnacją miejscową oraz fotoprotekcji.",
  clusterGroup: "nd-yag",
  faq: [
    {
      question: "Czy laser Nd:YAG 1064 nm może pogorszyć melasmę?",
      answer:
        "Może, jeśli zostanie użyty ze zbyt wysoką energią, bez chłodzenia lub bez fotoprotekcji po zabiegu. Przy protokole submilisekundowym 0,1 ms o niskiej–średniej fluencji ryzyko podrażnienia naskórka i efektu odbicia jest znacznie niższe niż w agresywnych zabiegach ablacyjnych.",
    },
    {
      question: "Ile zabiegów Nd:YAG potrzeba przy melasmie?",
      answer:
        "Zazwyczaj planuje się serię 4–6 zabiegów w odstępach 3–4 tygodni, a następnie zabiegi podtrzymujące zgodnie z porą roku i reakcją skóry.",
    },
    {
      question: "Czy melasmę leczy się samym laserem?",
      answer:
        "Najlepsze i najtrwalsze efekty daje terapia skojarzona: delikatna laseroterapia Nd:YAG 1064 nm, miejscowe inhibitory tyrozynazy (np. kwas azelainowy, traneksamowy, niacynamid) oraz codzienna fotoprotekcja SPF 50+.",
    },
    {
      question: "Czy zabieg na melasmę można wykonywać latem?",
      answer:
        "W okresie silnego nasłonecznienia zawsze ocenia się ekspozycję pacjenta na UV. Choć 1064 nm ma niski profil ryzyka dla naskórka, świeża opalenizna stanowi przeciwwskazanie (wymagany odstęp 1–4 tygodnie).",
    },
  ],
};

export const ND_YAG_NACZYNKA_FAQ: HubFaqPageConfig = {
  path: "/wiedza/nd-yag-naczynka-faq",
  hubPath: "/wiedza/nd-yag-naczynka",
  hubLabel: "Nd:YAG — naczynka",
  eyebrow: "FAQ • Klaster Nd:YAG 1064 nm",
  metaTitle: "FAQ: Zamykanie naczynek laserem Nd:YAG 1064 nm | Bujok Medical",
  metaDescription:
    "Najczęstsze pytania o zamykanie naczynek i pajączków laserem Nd:YAG 1064 nm: siniaki po zabiegu, liczba sesji, żylaki kończyn i rola chłodzenia.",
  h1: "Zamykanie naczynek laserem Nd:YAG 1064 nm — najczęstsze pytania (FAQ)",
  lead: "Najważniejsze pytania i odpowiedzi o koagulacji teleangiektazji twarzy, rumienia i naczyń kończyn dolnych 1–3 mm.",
  clusterGroup: "nd-yag",
  faq: [
    {
      question: "Czy po zamykaniu naczynek Nd:YAG na twarzy zostają siniaki?",
      answer:
        "Przy zastosowaniu krótkich impulsów 1–3 ms dopasowanych do TRT drobnych kapilar koagulacja zachodzi bez purpury i wybroczyn, w przeciwieństwie do klasycznych, zbyt długich impulsów lub części zabiegów laserem barwnikowym.",
    },
    {
      question: "Ile zabiegów potrzeba, aby zamknąć pajączki na twarzy lub nogach?",
      answer:
        "Pojedyncze drobne naczynia potrafią zamknąć się po 1–2 sesjach, natomiast rozległy rumień lub naczynia kończyn zwykle wymagają serii 2–4 zabiegów w odstępach 6–12 tygodni.",
    },
    {
      question: "Czy Nd:YAG nadaje się do leczenia żylaków kończyn?",
      answer:
        "Laser przezskórny Nd:YAG 1064 nm służy do zamykania naczyń o średnicy ok. 1–3 mm. Duże żylaki i refluks pni żylnych wymagają najpierw oceny flebologicznej i USG Doppler — dopiero po ich wyleczeniu zamyka się drobne naczynia resztkowe.",
    },
    {
      question: "Dlaczego chłodzenie jest tak ważne przy zabiegach naczyniowych?",
      answer:
        "Aktywne chłodzenie kontaktowe lub kriogeniczne chroni naskórek przed przegrzaniem i poprawia komfort pacjenta, jednocześnie pozwalając zdeponować wymaganą energię w głębiej położonym naczyniu.",
    },
    {
      question: "Czy laserowe zamykanie naczynek Nd:YAG 1064 nm pomaga na trądzik różowaty i naczyniaki rubinowe?",
      answer:
        "Tak — w trądziku różowatym fala 1064 nm (szczególnie w krótkim impulsie 0,1–3 ms) wycisza głębszy rumień i teleangiektazje, a w przypadku naczyniaków rubinowych pozwala na precyzyjną koagulację zmiany w 1–2 sesjach.",
    },
  ],
};

export const ND_YAG_PARAMETRY_FAQ: HubFaqPageConfig = {
  path: "/wiedza/nd-yag-parametry-faq",
  hubPath: "/wiedza/nd-yag-parametry",
  hubLabel: "Nd:YAG — parametry",
  eyebrow: "FAQ • Klaster Nd:YAG 1064 nm",
  metaTitle: "FAQ: Parametry lasera Nd:YAG 1064 nm (impuls, plamka, fluencja) | Bujok Medical",
  metaDescription:
    "Odpowiedzi na najczęstsze pytania o dobór parametrów Nd:YAG 1064 nm: próba plamki, czas impulsu, wybór plamki 3–24 mm i kalkulator CL300.",
  h1: "Parametry lasera Nd:YAG 1064 nm — najczęstsze pytania (FAQ)",
  lead: "Kluczowe zasady bezpiecznego doboru czasu impulsu, fluencji i średnicy plamki w zabiegach Nd:YAG 1064 nm.",
  clusterGroup: "nd-yag",
  faq: [
    {
      question: "Czy tabele parametrów Nd:YAG można stosować bez próby plamki?",
      answer:
        "Nie. Wartości z tabel są wyłącznie pasmami startowymi. Każdy pacjent ma inną reaktywność naskórka, gęstość naczyń i grubość skóry, dlatego zawsze wykonuje się 2–3 plamki testowe i miareczkuje energię od dolnej granicy.",
    },
    {
      question: "Dlaczego przy grubszym włosie wydłuża się czas impulsu?",
      answer:
        "Grubszy mieszek włosowy ma większą objętość i dłuższy czas relaksacji termicznej (30–60 ms w Nd:YAG). Wydłużenie impulsu pozwala równomiernie podgrzać cały mieszek przy jednoczesnej ochronie naskórka.",
    },
    {
      question: "Kiedy wybrać plamkę 24 mm, a kiedy 3–6 mm?",
      answer:
        "Duże plamki (16–24 mm) stosuje się na rozległych obszarach ciała (plecy, nogi, ramiona) oraz przy głębokiej penetracji w epilacji i fotoodmładzaniu. Małe plamki (3–6 mm) zapewniają precyzję w punktowych zmianach naczyniowych, naczyniakach i na płytce paznokciowej.",
    },
    {
      question: "Gdzie mogę szybko dobrać orientacyjne pasmo startowe dla CL300?",
      answer:
        "W aplikacji dostępny jest interaktywny kalkulator parametrów na stronie /cl300, który uwzględnia fototyp Fitzpatricka, obszar ciała i rodzaj zabiegu.",
    },
  ],
};

export const ND_YAG_POROWNANIE_FAQ: HubFaqPageConfig = {
  path: "/wiedza/nd-yag-porownanie-faq",
  hubPath: "/wiedza/nd-yag-porownanie",
  hubLabel: "Nd:YAG — porównanie",
  eyebrow: "FAQ • Klaster Nd:YAG 1064 nm",
  metaTitle: "FAQ: Nd:YAG 1064 nm vs IPL, 755 nm i laser pikosekundowy | Bujok Medical",
  metaDescription:
    "Porównanie lasera Nd:YAG 1064 nm z IPL, aleksandrytem 755 nm i laserem pikosekundowym — najczęstsze pytania kliniczne i technologiczne.",
  h1: "Nd:YAG 1064 nm vs IPL, 755 nm i Pico — najczęstsze pytania (FAQ)",
  lead: "Najważniejsze różnice między długoimpulsowym Nd:YAG 1064 nm, technologią IPL, aleksandrytem 755 nm i laserem pikosekundowym.",
  clusterGroup: "nd-yag",
  faq: [
    {
      question: "Czy Nd:YAG 1064 nm jest lepszy od IPL na naczynka?",
      answer:
        "Dla wyraźnych teleangiektazji, głębszych naczyń skrzydełek nosa i żył kończyn dolnych laser Nd:YAG 1064 nm jest znacznie bardziej precyzyjny i penetruje głębiej niż IPL. IPL sprawdza się głównie przy bardzo płytkim, rozlanym rumieniu na jasnych fototypach.",
    },
    {
      question: "Czym różni się Nd:YAG długoimpulsowy od lasera pikosekundowego (np. EL950)?",
      answer:
        "Laser pikosekundowy działa głównie fotomechanicznie (fala akustyczna krusząca pigment tatuażu i przebarwień w pikosekundach). Nd:YAG 0,1–300 ms działa fototermicznie — zamyka naczynia, usuwa owłosienie i przebudowuje kolagen kontrolowanym ciepłem.",
    },
    {
      question: "Czy do epilacji lepiej wybrać aleksandryt 755 nm czy Nd:YAG 1064 nm?",
      answer:
        "Dla jasnej, nieopalonej skóry (fototypy I–III) wyższą skuteczność w melaninie zapewnia 755 nm. Dla fototypów IV–VI oraz skóry z wyższym ryzykiem PIH bezpieczniejszym wyborem jest 1064 nm. Platforma dwufalowa CL300 daje dostęp do obu.",
    },
    {
      question: "Dlaczego prostokątny kształt impulsu ma znaczenie w porównaniu urządzeń?",
      answer:
        "Prostokątny profil oznacza równą gęstość mocy od początku do końca strzału, bez niebezpiecznych pików na starcie i bez „ogona” energetycznego podgrzewającego naskórek bez efektu klinicznego.",
    },
  ],
};