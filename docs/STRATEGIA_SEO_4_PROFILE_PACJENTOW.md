# Brief Strategiczny SEO / AEO i Analityki BM Clinic — Notatki i Checklista Wdrożeniowa

> **Status:** Podstawowy, stały mechanizm działania dla fraz SEO, AEO, analityki Google Search Control, kampanii oraz TaskKill Studio (ustalenia: dr Jan Bujok & Milenka, 2026-12-08).
> **Kod produkcyjny:** `lib/seoPatientProfilesStrategy.ts` (re-eksport w `lib/patientKeywordsDataset.ts`).
> **Zadania na tablicy TaskKill Studio:** `#850`–`#855` (w `scalenie-3016` oraz `bmclinic`).

---

## 1. Architektura 4 profili pacjentów w 2 dominujących mechanizmach

### A. Profil proktologiczno-chirurgiczny (model bólowo-triggerowy i kwalifikacji zabiegowej)
Dotyczy: **Proktologia**, **Chirurgia ogólna** *(oraz objawowa część Flebologii)*.

- **Definicja sukcesu kampanii:** wyłącznie **pacjenci zakwalifikowani do zabiegu** (spełniający kryteria diagnostyczne, świadomi potrzeby zabiegu i szukający najlepszego specjalisty).
- **Docelowa skuteczność pozycjonowania / kwalifikacji:** do **50%**.
- **Psychologia decyzji:** nikt nie przychodzi do proktologa ani chirurga z przyjemności — zabieg kojarzy się ze skaleczeniem, bólem i cierpieniem. Decyzję uruchamia konkretny **trigger decyzyjny** (*„to jest ten moment, muszę to jak najszybciej zaopatrzyć”*).
- **Kluczowe trigery SEO / AEO:**
  - **Proktologia:** ból, krwawienie (= strach), ostry ból przy wypróżnieniu (szczelina, zakrzep brzeżny, hemoroidy wymagające zabiegu, przetoka).
  - **Chirurgia ogólna:** ból spowodowany **ropniem**, ból spowodowany **zapaleniem kaszaka** (konieczność pilnego nacięcia), **ból wrastającego paznokcia uniemożliwiający chodzenie**.

### B. Profil estetyczno-flebologiczny (model aspiracyjno-okolicznościowy)
Dotyczy: **Medycyna estetyczna**, **Flebologia** *(segment estetyczny i planowy)*.

- **Psychologia decyzji:** chęć poprawy samopoczucia lub wyglądu, impuls / chwilowa chęć spróbowania (*kaprys*, poprawa nastroju), potrzeba prywatna lub zawodowa albo **ważne wydarzenie okolicznościowe** (np. *ślub syna*, uroczystość rodzinna, wyjazd, sezon letni).
- **Skala:** ponad połowa decyzji o uporządkowaniu problemu estetycznego lub flebologicznego wynika z czynników wizerunkowych i okolicznościowych.

---

## 2. Sezonowość, priorytety metryk i urządzenia per podspecjalizacja

- **Realna sezonowość kliniczna:**
  - Szczyty wyszukiwań w Google: **kwiecień–maj** oraz **październik–listopad**.
  - Najwięcej realnych **kwalifikacji do zabiegów**: **czerwiec–lipiec** (mimo najmniejszej liczby wyszukiwań).
  - Strategia marki lokalnej zakłada powolny, regularny, organiczny wzrost bez podatności na chwilowe skoki/spadki.
- **Hierarchia ważności wykresów w Google Search Control:**
  - **WYSOKI PRIORYTET:**
    - **Urządzenia według podspecjalizacji (Mobile vs Desktop):** decyduje o projektowaniu układów i grafiki (np. Proktologia — spodziewana dominacja telefonów; Medycyna estetyczna — jeśli przeważają komputery, rozwijamy bogate grafiki desktopowe).
    - **Lokalny popyt — Dzielnice Warszawy vs miejscowości pod Warszawą** (zamiast ruchu światowego).
    - **Top zapytania SEO** (słowa kluczowe pilnowane przez Milenkę) oraz **Trend dzienny 28 dni** (realne dane od zera).
  - **NIŻSZY PRIORYTET:**
    - *Macierz szans SEO* (nie sprzedajemy FMCG, liczy się stabilny wzrost marki lokalnej).
    - *Top podstrony* (nie przekłada się 1:1 na zabiegi — na estetykę/flebologię pacjentki wchodzą z ciekawości, na proktologię wyłącznie z potrzeby).

---

## 3. Segmentacja lokalna (Dzielnice Warszawy vs Pod Warszawą) i planowanie godzin

- Rezygnacja ze śledzenia ruchu z zagranicy (np. Niemcy/Francja) na rzecz **wyraźnego podziału na dzielnice Warszawy oraz miejscowości pod Warszawą / spoza Warszawy**.
- **Cel operacyjny:** planowanie z wyprzedzeniem **tygodniowym i miesięcznym** liczby godzin przyjęć w kilku początkowych lokalizacjach oraz kierowanie / zbieranie pacjentów do docelowej placówki.

---

## 4. Targetowanie grup zawodowych o podwyższonym ryzyku (Start: Kierowcy)

- Wstępne grupowanie pacjentów i kierowanie treści oraz reklam do zawodów o wysokim ryzyku konkretnych schorzeń:
  - **Proktologia — Kierowcy zawodowi (PRIORYTET #1):** mało czasu, wielogodzinne siedzenie i jazda, bardzo wysokie ryzyko choroby hemoroidalnej uniemożliwiającej wykonywanie zawodu. Kierowca zarabiający ok. 20 000 zł/mies. jest gotów wydać ok. 6 000 zł za szybki, profesjonalny zabieg pozwalający błyskawicznie wrócić do pracy (*„kierowca jak nie pracuje, to nie zarabia”*).
  - Kolejne grupy do dopracowania: zawody stojące (flebologia), zawody wizerunkowe/biznesowe (medycyna estetyczna).

---

## 5. AEO (pytania 30–40 słów), CTR ścieżek, telemetria uwagi i Raport Gemini 07:00

- **Zasada AEO (30–40 słów):** treści, nagłówki i FAQ muszą odpowiadać naturalnym, długim pytaniom (30–40 słów) zadawanym modelom AI (ChatGPT, Gemini, Perplexity, Claude, Grok, Copilot, Meta AI, DeepSeek), aby zwiększać cytowalność na bieżąco.
- **Końcowe Drzewo Myśli przepływów (do rozrysowania po scaleniu):**
  - **CTR ścieżek** (klikalność szlaków nawigacyjnych — wyłapywanie dróg wadliwych i nieczytelnych),
  - **Czas przebywania na stronie (*dwell time*) i czas aktywnego czytania/skupienia na artykule**,
  - **Liczba kliknięć i elementy pomijane**,
  - **Czas i moment rezygnacji / zamknięcia strony (*exit / bounce time*)**.
- **Codzienny automatyczny raport Gemini o 07:00 rano (`/api/cron/gsc-daily-report`):**
  - Monitorowanie wzrostu od zera w fazie startowej: liczba wejść, klikalność, CTR ścieżek, co wzbudziło zainteresowanie, co było pomijane, czas uwagi i rezygnacje + rekomendacje optymalizacji aplikacji.

---

## 6. Checklista wdrożeniowa (zsynchronizowana z TaskKill Studio `#850`–`#855`)

- [ ] **#850** (`Milenka`) — Zbudować i przypilnować listę fraz kluczowych w podziale na 2 główne profile (trigery bólowe/zabiegowe 50% w proktologii i chirurgii vs potrzeby estetyczno-okolicznościowe w estetyce i flebologii).
- [ ] **#851** (`Wspólne`) — Przygotować dedykowaną ścieżkę SEO/AEO i kampanię dla grupy zawodowej **kierowców** w proktologii (szybki zabieg = szybki powrót do pracy).
- [ ] **#852** (`Milenka`) — Rozbudować w Google Search Control podział lokalny na **Dzielnice Warszawy** oraz **miejscowości pod Warszawą** i podpiąć pod tygodniowe/miesięczne planowanie godzin przyjęć.
- [ ] **#853** (`Janek`) — Monitorować raport **Urządzenia według podspecjalizacji** (mobile vs desktop) i dostosowywać układ/grafiki (np. desktopowe grafiki dla medycyny estetycznej, mobile-first dla proktologii).
- [ ] **#854** (`Wspólne`) — Rozrysować końcowe **Drzewo Myśli przepływów** z parametrami: CTR ścieżek, czas przebywania i skupienia na artykule, klikalność, elementy pomijane i moment rezygnacji.
- [ ] **#855** (`Wspólne`) — Rozszerzyć codzienny automatyczny **raport Gemini o 07:00 rano** (`/api/cron/gsc-daily-report`) o pełne metryki wzrostu od zera, CTR ścieżek, czas uwagi, elementy pomijane oraz cytowalność AEO (pytania 30–40 słów).
