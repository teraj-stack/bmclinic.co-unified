# MSC-MATRIX V2 — kodowanie + 3-modułowy model MySkinCode

## Dlaczego kod, a nie nazwa

System kodowania MSC (`MSC-[FENOTYP]-[STOPIEŃ]`) nie jest ozdobą estetyczną. Pełni trzy konkretne role:

1. **Autentyczność kliniczna.** Pacjentka w gabinecie estetycznym albo w e-konsultacji, która słyszy „masz cerę mieszaną z lekką reaktywnością" dostaje ogólnik. Ta sama pacjentka, która słyszy „w bazie figurujesz jako MSC-SEB-G2/VAS-G1, dlatego w protokole idziemy etapem CAP przed laserem" dostaje sygnał: to jest kontrolowany język medyczny, nie intuicja sprzedażowa. Takim samym kodem posługują się ICD-10 w medycynie i ATC w farmacji — pacjent przyzwyczajony do „mam F32.1" albo „wzięłam N02BE01" rozpoznaje, że stoi przed systemem, nie opinią.

2. **Lingua franca zespołu.** Recepcjonistka wpisuje kod pacjentki do kalendarza zabiegowego, kosmetolog widzi ten sam kod na tablecie w gabinecie, admin (Ty) widzi agregaty tych samych kodów w dashboardzie. Nikt nie musi parafrazować — kod jest taki sam na każdym poziomie.

3. **Stabilna taksonomia w czasie.** Jak skóra pacjentki przechodzi z MSC-SEB-G2 przez MSC-SEB-G1 do MSC-SEB-G0+ / NOR-G0 w ciągu 6 miesięcy, jest to wymierny KPI gabinetu. Bez kodów „była lepsza niż ostatnio" — z kodami „migracja G2→G1 w oknie 90 dni po 4 zabiegach CAP".

## Katalog MSC-MATRIX V2 — 9 fenotypów × 4 stopnie

Wersja V1 (z Twojego dokumentu) miała 4 fenotypy (SEB, XER, VAS, AGE) × 3 stopnie (G1-G3). V2 dokłada:

- **5 nowych fenotypów** dla pełnego pokrycia 9 klas klinicznych `supportedSkinTypes`
- **G0** — stopień dla stanów bez aktywnego defektu (NOR baseline, REM po zabiegach)

### Fenotypy

| Kod | Latin / źródłowa nazwa | PL label | Odpowiednik w enumie | Akceptuje G0 |
| --- | --- | --- | --- | --- |
| **SEB** | Seborrheic | Łojotokowa | `seborrhoeic` | nie |
| **XER** | Xerosis | Sucha | `dry` | nie |
| **VAS** | Vascularis | Naczynkowo-reaktywna | `vascular_reactive` | nie |
| **AGE** | Ageing 40+ | Dojrzała / opadająca | `mature_sagging` | nie |
| **OIL** | Oleosus | Tłusta | `oily` | nie |
| **MIX** | Mixta | Mieszana | `combination` | nie |
| **NOR** | Normalis | Normalna | `normal` | TAK |
| **CIC** | Cicatrix | Z bliznami | `scarred` | nie |
| **REM** | Remodeled | Przebudowana | `remodeled` | TAK |

Wszystkie nowe kody mają łacińskie albo anglojęzyczne nazwy źródłowe, tak samo jak w V1. OIL/MIX/NOR/CIC/REM czytelnie trójliterowe, mnemoniczne dla obu stron (pacjentka słysząc „OIL" rozumie — tłusta; profesjonalistka patrząc na protokół OIL-G2 wie co robi).

### Stopnie zaawansowania

| Kod | Opis | Sens kliniczny |
| --- | --- | --- |
| **G0** | Równowaga / utrzymanie | Bariera zdrowa (NOR) albo stabilna faza po zabiegach (REM). Priorytet: podtrzymać, nie stymulować. |
| **G1** | Defekt powierzchowny / łagodny | Zmiany w naskórku. Pielęgnacja domowa wystarcza; zabiegi to opcja etapowa. |
| **G2** | Defekt strukturalny / umiarkowany | Bariera zaburzona albo warstwa brodawkowata skóry właściwej. Protokół łączony: pielęgnacja + ukierunkowany hi-tech. |
| **G3** | Defekt utrwalony / oporny | Głębokie zmiany wymagające przebudowy macierzy / SMAS. Etapowy plan z fazą przygotowawczą i konsolidacją. |

G0 jest semantycznie nowy. V1 miała tylko G1-G3 bo nie obsługiwała cer bez defektu. V2 potrzebuje G0, bo `normal` skóra nie ma defektu, a `remodeled` (po serii zabiegów) jest w fazie utrzymania rezultatu, nie leczenia.

### Reguła wyprowadzania stopnia z sygnałów AI

Gdy AI zwraca `observedCharacteristics[]` z severity low/medium/high, stopień wylicza się wg prostej reguły (pełna implementacja w `server/mscMatrix.ts → inferMscGradeFromCharacteristics`):

- Dowolna cecha `high` → **G3**
- Dwie lub więcej cech `medium` ALBO pojedyncza cecha bariery (`barrier_impairment`, `dehydration_signs`, `dry_patches`) w severity ≥ medium → **G2**
- Brak istotnych cech i fenotyp z `allowsGradeZero=true` (NOR, REM) → **G0**
- Pozostałe przypadki → **G1**

Profesjonalistka w gabinecie może nadpisać stopień ręcznie — to sygnał pomocniczy, nie ostateczna kwalifikacja. Audit log zapisuje pochodzenie (`inferred_from_ai` vs `manual_override`) — dla Fazy 2.

## Multi-fenotyp notation

Rzeczywiste pacjentki rzadko są „czyste". Ktoś bywa jednocześnie łojotokowa i reaktywny, ktoś inny dojrzała z bliznami potrądzikowymi z młodości. MSC-MATRIX V2 obsługuje to jawnie notacją **PRIMARY/SECONDARY**:

```
MSC-SEB-G2            ← pojedynczy kod
MSC-SEB-G2/VAS-G1     ← primary + secondary (łojotokowa G2 + naczynkowa G1)
MSC-AGE-G2/CIC-G1     ← dojrzała z pojedynczymi bliznami
MSC-XER-G2/REM-G0     ← sucha, ale stabilna po zabiegach
```

Zasady:
- **Zawsze** jest jeden primary fenotyp + grade. To dominujący kierunek protokołu.
- **Opcjonalnie** jeden secondary. Oznacza współistniejący czynnik klinicznie istotny (np. reaktywność naczyniowa, która będzie zmieniać fazę przygotowawczą zabiegu).
- **Nigdy** więcej niż dwa. Jeśli pacjentka ma trzy czynniki, trzeci idzie do notatki klinicznej, nie do kodu — MSC ma zostać czytelny.
- Separator to `/` bez spacji. „MSC-SEB-G2/VAS-G1" jest JEDNYM kodem.

Decyzję o dodaniu secondary podejmuje profesjonalistka ręcznie (albo przyszła Faza 2 dopisze heurystykę wykrywania istotnych secondary na podstawie observedCharacteristics).

## 3-modułowy model produktu

### Moduł 1 — Pacjentka (Patient)

Pacjentka jest głównym odbiorcą autentyczności kodu. W portalu po analizie:

**Karta diagnozy (po każdej analizie):**

```
┌──────────────────────────────────────────────────┐
│ Twój obecny kod MSC:                             │
│   MSC-SEB-G2/VAS-G1                              │
│                                                  │
│ Łojotokowa, defekt strukturalny                  │
│ · współistniejący czynnik: Naczynkowo-reaktywna │
│                                                  │
│ [rozwiń opis fenotypu]  [rozwiń opis stopnia]   │
└──────────────────────────────────────────────────┘
```

Dwa rozwijalne paneli z edukacją — krótki opis co znaczy fenotyp (z `MSC_PHENOTYPE_CATALOG.plSummary`) i co znaczy stopień. Jedno spojrzenie: pacjentka zna swoją „nazwę" w systemie.

**Timeline kodów (Faza 2):**

Sekwencja wszystkich analiz z timeline'u. Każdy wpis pokazuje datę + kod + miniaturkę. Migracja widoczna jako progress:
```
25 sty  MSC-SEB-G3          → pierwsza konsultacja
14 lut  MSC-SEB-G2          → po 2 sesjach CAP
20 kwi  MSC-SEB-G1/XER-G1   → stabilizacja, lekkie przesuszenie post-zabiegowe
05 maj  MSC-REM-G0          → utrzymanie, faza podtrzymująca
```

To dla pacjentki jest jak karta pacjenta — fizycznie widzi postęp, nie opiera się na opiniach.

**Komunikacja w gabinecie:**

Pacjentka przychodzi i mówi: „jestem MSC-SEB-G2". Recepcjonistka wpisuje kod w system, widzi dostępne protokoły SOP dla tego kodu, zapisuje wizytę. Proste, bez parafrazowania.

### Moduł 2 — Profesjonalistka (Professional / Operator)

Profesjonalistka operuje na poziomie kod → SOP (Standardy Operacyjne). Panel ma cztery funkcje:

**1. Wpisz kod → zobacz protokół.**

Pole wpisu „MSC-..." z autocomplete. Po wpisaniu np. `MSC-CIC-G2` system pokazuje:
- Opis kliniczny (PL) z katalogu
- Rekomendowany SOP etapowany (Etap 1/2/3/4 — CAP → laser → LED → ocena)
- Wiązane urządzenia Hi-Tech z rankingiem
- Caveats specyficzne dla CIC-G2 (izotretynoina, fototyp, ryzyko PIH)

**2. Zaktualizuj kod pacjentki.**

Po wizycie profesjonalistka może zaktualizować primary/secondary i grade. To tworzy nowy wpis w serii analiz (historia luki 5) — przez ten sam mechanizm `consultationShares` z kodem w `analysisJson`. System porównuje stary i nowy kod i zapisuje delta (używając `computeSkinAnalysisDelta` z luki 5).

**3. Panel multi-fenotyp.**

Toggle „dodaj secondary". Wybór fenotypu + grade z dropdownów. Pole pokazuje żywy podgląd kodu. Jeśli secondary koliduje klinicznie z primary (np. MSC-NOR-G0/CIC-G3 — „skóra normalna z zaawansowanymi bliznami" — logiczny konflikt), panel pokazuje warning „kliniczna spójność: primary NOR jest niezgodny z obecnością blizn CIC-G3; rozważ zmianę primary na CIC". Admin może skonfigurować reguły kolizji w CMS (Moduł 3).

**4. Raport przed wizytą.**

Kliknij „przygotuj briefing" przed przyjściem pacjentki → generuje side-by-side porównanie ostatnich dwóch wizyt (używa `compareByTokens` z luki 5). Kod wyświetlany na górze jako tytuł wizyty, delta jako podsumowanie tekstowe.

### Moduł 3 — Admin (Ty)

Admin zarządza meta-modelem MSC i obserwuje wzorce populacyjne. Panel dostępu `adminProcedure`:

**1. CMS katalogu MSC-MATRIX.**

Edycja `MSC_PHENOTYPE_CATALOG` i `MSC_GRADE_CATALOG` bez re-deployu. Pola:
- Dla fenotypu: code, latinName, plLabel, plSummary, skinTypeAliases (które `supportedSkinTypes` mapują się na ten kod), allowsGradeZero flag.
- Dla stopnia: grade, plLabel, plSummary.

Kody nie mogą być usuwane jeśli istnieją zapisane consultationShares z nimi (integrity check) — admin widzi „code używany przez 142 pacjentki, zmiana niemożliwa".

**2. Dashboard dystrybucji.**

- Heatmap fenotyp × grade — ile pacjentek w każdej komórce
- Migracje kod→kod w czasie — sankey lub alluvial diagram (np. ilu pacjentek z SEB-G2 stało się SEB-G1 w ciągu 90 dni)
- Skuteczność per protokół — które kombinacje SOP dają najlepsze delty na jakich kodach

**3. Reguły kolizji i walidacja.**

Admin konfiguruje które pary primary/secondary są dozwolone (np. NOR nigdy nie powinno mieć secondary z grade > G1). UI profesjonalistki respektuje te reguły.

**4. Tuning progów inferencji.**

Reguła „dowolne high → G3" albo „2 medium → G2" jest domyślna. Admin po zebraniu audit logu (luka 8) widzi dystrybucję automatycznych kodów vs. ręcznych nadpisań — jeśli profesjonalistki regularnie downgrade'ują G3 na G2, admin zaostrza próg dla tego fenotypu.

## Flow komunikacyjny — scenariusz end-to-end

**Scenariusz: nowa pacjentka, pierwsza wizyta**

1. **Pacjentka w domu** robi zdjęcie → AI zwraca `skinType: "seborrhoeic"` + characteristics. Backend: `buildMscCodeFromAnalysis()` → `MSC-SEB-G2`. UI portalu pacjentki:

   > „Twój kod po analizie: **MSC-SEB-G2** — Łojotokowa, defekt strukturalny. [Dowiedz się więcej]"

2. **Pacjentka dzwoni do gabinetu.** Recepcjonistka: „Jaki ma Pani kod?" → „MSC-SEB-G2". Wpisuje kod w kalendarzu, system proponuje pierwszy dostępny termin dla SOP SEB-G2 (zabieg CAP przygotowawczy).

3. **Wizyta.** Profesjonalistka patrzy w panel: MSC-SEB-G2 → wyświetla się SOP (Etap 1: CAP × 2 sesje). Dodatkowo AI dostarczyło `observedCharacteristics` z silną reaktywnością naczyniową — profesjonalistka ręcznie dodaje secondary: `MSC-SEB-G2/VAS-G1`. System natychmiast pokazuje zmodyfikowany SOP z ostrzeżeniem o chłodzeniu kontaktowym przy VAS-G1.

4. **Po zabiegu.** Nowa analiza zdjęcia po 2 tygodniach → `MSC-SEB-G1/VAS-G1`. Delta (z luki 5): „Grade primary SEB zmniejszył się z G2 na G1. Secondary VAS utrzymany." Pacjentka w portalu widzi progres jako chip „G2 → G1 w 14 dni".

5. **Po 6 miesiącach.** Seria zabiegów, ostatnia analiza → `MSC-REM-G0`. W timeline'u widać całą drogę SEB-G3 → SEB-G2 → SEB-G1 → REM-G0. Pacjentka zna swój kod, zna swoją drogę, zna swój KPI.

**Scenariusz: zabieg poważny (ikra bliznoznaczeniem)**

1. Pacjentka po trądziku, nowa w systemie. Zdjęcie → AI: `skinType: "scarred"`. Heurystyka: blizny nie mają G0, a `texture_irregularity` jest high → `MSC-CIC-G3`.

2. Portal pacjentki: „Twój kod: **MSC-CIC-G3** — Skóra z bliznami, defekt utrwalony". W rozwijanym opisie: „Wymaga przebudowy macierzy. Etapowy plan zabiegowy..."

3. Profesjonalistka: SOP dla CIC-G3 → Etap 1 CAP (3-4 tyg. stabilizacji) → Etap 2 laser hybrydowy 1550/1927 nm × 3 sesje → Etap 3 LED regeneracja → ocena po 6 miesiącach. Pacjentka widzi pełen plan w portalu.

4. Kontrolne zdjęcia co 6 tygodni. Kod stopniowo: CIC-G3 → CIC-G2 → CIC-G2/REM-G0 (po serii laserowej, blizny spłycone ale skóra jest „przebudowana" i wymaga utrzymania) → REM-G0 (stabilizacja).

## Migracja z V1

Projekt ma wewnątrz `supportedSkinTypes` (enum 9 wartości). MSC-MATRIX V2 nie zamienia tego enumu — jest DEKORATOREM. Funkcja `buildMscCodeFromAnalysis` buduje kod z istniejącego `skinType` + `observedCharacteristics`. Nie ma migracji DB — istniejące consultationShares nadal mają swój `analysisJson.analysis.skinType`, po prostu dostają teraz dodatkowe pole wyliczone w warstwie prezentacji.

Ewentualna Faza 2 może opcjonalnie persystować kod do DB (nowa kolumna `mscCode VARCHAR(48)` w consultationShares albo analysisJson z dodatkowym polem) żeby szybciej agregować. Na razie: liczony on-demand.

## Integracja z istniejącymi warstwami

- **System prompt AI** — do Fazy 2 można dopisać instrukcję do promptu żeby model explicite zwracał sugerowany kod MSC wraz z skinType. Zrobi to prompt bardziej spójny z kodowaniem. Dla V2 encoder robi to po stronie serwera deterministycznie.

- **skinAnalysisPresentation.ts (klient)** — dodać `mscCodeLabels` generowane z `MSC_PHENOTYPE_CATALOG`, żeby UI pacjentki miał ten sam tekst co serwer.

- **Audit log (luka 8)** — w `photoQualityAuditEntries` można dołożyć kolumnę `mscCode VARCHAR(48)` dla agregacji admina per kod. Nie koniecznie dziś — obecne pola (skinType + observedCharacteristics) dają wszystko czego potrzeba do wyliczenia kodu post-hoc.

- **Hi-Tech catalog** — w rekomendacjach urządzeń można użyć pary (phenotype, grade) zamiast skinType jako klucza protokołu. To daje 36 wariantów protokołu zamiast 9 — każdy grade ma swój etapowy plan. Duża zmiana, lepiej na Fazę 2.

## Co dostarcza ten patch

- `server/mscMatrix.ts` — pure TypeScript moduł: katalog 9 fenotypów + 4 stopni + encoder/parser + patient-facing opis. 100% backward-compatible z V1 (kody SEB-G2 parsują się tak samo). Zero dodatkowych deps.
- `server/mscMatrix.test.ts` — 24 asercje w 8 blokach describe pokrywające: katalog invariants, mapping skinType↔phenotype (9 par), inferencję stopnia (G0/G1/G2/G3 dla każdej reguły), round-trip encode/parse, multi-fenotyp, defensywne branches.
- `MSC-MATRIX-V2-DESIGN.md` — ten dokument. Pełna specyfikacja katalogu, 3-modułowy model, flow end-to-end, plan migracji.

## Co świadomie NIE jest w tym patchu

- Integracja do system prompt AI (Faza 2)
- UI komponenty pacjentki + profesjonalistki (Faza 2)
- Persystencja mscCode do DB (opcjonalne, Faza 2)
- CMS katalogu dla admina (Faza 2)
- Heatmap / sankey dashboard (Faza 2, wymaga front-end work)
- Reguły kolizji primary/secondary (wartość dodana, Faza 2)

Powód: w jednej iteracji dostarczam kompletny, testowalny fundament (model + encoder + testy + design). Każdy kolejny element Fazy 2 jest niezależną jednostką 1-3 dni pracy, którą można robić w kolejności priorytetów biznesowych.
