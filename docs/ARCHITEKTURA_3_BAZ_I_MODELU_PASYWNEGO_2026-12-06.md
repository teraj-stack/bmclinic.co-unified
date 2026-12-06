# Architektura 3 Odseparowanych Baz Danych, Krzywej Uczenia Się oraz Pasywnego Modelu AI
**Ekosystem BM Clinic · MySkinCode CDSS · Prowadzenie Gojenia · Analityka SEO/AEO**  
_Data opracowania: 2026-12-06 (przygotowanie pod poranne wdrożenie z dr. Janem Bujokiem)_

---

## 1. Założenie nadrzędne: zamknięta pętla kliniczno-analityczna (3 niezależne bazy)

Aby aplikacja stała się unikalnym w skali międzynarodowej systemem wspomagania decyzji klinicznych (CDSS) i opieki okołooperacyjnej, dane nie mogą mieszać ruchu marketingowego z dokumentacją medyczną i obrazowaniem wysokiej rozdzielczości. Od pierwszego dnia pracy system dzielimy na **3 fizycznie i logicznie odseparowane bazy danych** połączone wyłącznie pseudonimizowanymi identyfikatorami zdarzeń (`case_bridge_hash`):

1. **BAZA 1 — `bm_seo_marketing_db` (SEO / AEO, Samokrytyczne Frazy Pacjentek i Konwersja)**
2. **BAZA 2 — `bm_healing_care_db` (Procesy Gojenia i Koordynacja Opieki Pozabiegowej — wszystkie specjalizacje)**
3. **BAZA 3 — `bm_myskincode_cdss_db` (Diagnostyka Skóry MySkinCode, Zdjęcia Kontrolne i Krzywa Uczenia Aplikacji)**

---

## 2. Szczegółowe planowanie wolumenów 3 baz danych (1 rok / 3 lata / 5 lat)

Prognoza zakłada ruch rozwijającej się kliniki wielospecjalistycznej (medycyna estetyczna i laseroterapia, proktologia laserowa LHP/FiLaC/SiLaC, flebologia EVLT/CLaCS, chirurgia ogólna):
- **Ruch organiczny / AEO**: `15 000 → 80 000` sesji/mies., `100–500` fraz i artykułów edukacyjnych,
- **Zabiegi objęte aplikacją gojenia (Baza 2)**: `600` zabiegów w 1. roku → `2 500`/rok w latach 3–5 (średnio `5–8` punktów kontrolnych i zdjęć gojenia na zabieg),
- **Diagnostyka i kontrole MySkinCode (Baza 3)**: `500` pełnych sesji w 1. roku → `2 000`/rok w latach 3–5 (kalibracja białą kartką + kadr główny + zbliżenie makro 4× + 2 wizyty kontrolne `30` i `90 dni`, łącznie `6–9` obrazów wysokiej rozdzielczości / przypadek).

| Parametr / Zasób | BAZA 1: `bm_seo_marketing_db` (Frazy, Blog AI, CTR, Konwersja) | BAZA 2: `bm_healing_care_db` (Aplikacja Gojenia — wszystkie zabiegi) | BAZA 3: `bm_myskincode_cdss_db` (MySkinCode + Makro + Krzywa Uczenia) |
| :--- | :--- | :--- | :--- |
| **Silnik relacyjny + wektorowy** | PostgreSQL 16 + `pgvector` (bez danych medycznych PII) | PostgreSQL 16 (izolowany schemat medyczny E2EE / RODO) + Object Storage S3/R2 | PostgreSQL 16 + `pgvector` (wektory 1152-dim obrazu i 3 parametrów) + Object Storage RAW/PNG/WebP |
| **Główne tabele** | `patient_phrases`, `ai_articles`, `search_impressions`, `cta_clicks`, `booking_attributions` | `procedures_all_types`, `healing_timelines`, `patient_checkins`, `control_wound_photos`, `adherence_impact_scores` | `msc_sessions`, `whitecard_calibrations`, `macro_keratin_scans`, `msc_code_migrations`, `device_energy_logs`, `learning_curve_ledger` |
| **Wolumen rekordów (1 rok)** | ~180 tys. zdarzeń telemetrycznych + ~300 artykułów / klastrów | ~600 cykli zabiegowych · ~4 200 ankiet i punktów gojenia | ~500 pacjentów · ~1 500 wizyt przed/po · ~9 000 wektorów ROI |
| **Baza SQL + wektory (1 rok)** | **80 – 150 MB** | **400 – 900 MB** | **1,2 – 2,5 GB** (z indeksami HNSW `pgvector`) |
| **Magazyn obrazów / mediów (1 rok)** | **0,5 – 1,5 GB** (grafiki blogowe WebP/AVIF) | **25 – 45 GB** (zdjęcia kontrolne gojenia po zabiegach) | **55 – 110 GB** (nieskompresowane wycinki ROI makro + kadry z białą kartką 12–24 MP) |
| **Łączny wolumen po 3 latach** | **~0,6 GB SQL + ~4 GB mediów** | **~3 GB SQL + ~140 GB mediów** | **~8 GB SQL/pgvector + ~320 GB skanów klinicznych** |
| **Łączny wolumen po 5 latach** | **~1,2 GB SQL + ~7 GB mediów** | **~6 GB SQL + ~280 GB mediów** | **~16 GB SQL/pgvector + ~600 GB skanów klinicznych** |
| **Zalecana rezerwa dyskowa na start** | **10 GB SSD NVMe** (wystarczy na >5 lat) | **150 GB SSD + 500 GB Object Storage (S3/R2 z wersjonowaniem)** | **250 GB SSD NVMe (baza + cache treningowy) + 1 TB Object Storage (S3/R2 prywatny)** |

---

## 3. Krzywa uczenia się aplikacji (`msc_learning_curve_ledger`)

Każdy przypadek w Bazie 3 i Bazie 2 tworzy **zamknięty wektor walidacji klinicznej**:

1. **Punkt $T_0$ (Przed zabiegiem — MySkinCode)**:
   - Odczyt z matrycy po kalibracji białą kartką + lupa makro 4×: $\mathbf{x}_0 = [	ext{KER}, 	ext{VAS}(a^*), 	ext{STR}(b^*, 	ext{SER}), 	ext{CCT}, \Delta E]$,
   - Wstępny kod zaproponowany przez algorytm/AI ($\hat{y}_{	ext{AI}}$) vs **kod ostatecznie zatwierdzony przez lekarza** ($y_{	ext{Doc}}$) + użyte parametry energii urządzenia ($\mathbf{u}_{	ext{device}}$).
2. **Punkty $T_1 \dots T_k$ (Proces gojenia — Baza 2 `bm_healing_care_db`)**:
   - Czas utrzymywania się rumienia/obrzęku/złuszczania, przestrzeganie zaleceń pozabiegowych w aplikacji (`adherence_score` $0	ext{–}100\%$), ewentualne niepożądane odczyny.
3. **Punkt $T_{	ext{kontrola}}$ (Zdjęcie kontrolne 30 / 90 dni — MySkinCode)**:
   - Ponowny skan w identycznej kalibracji białą kartką: $\mathbf{x}_1$ oraz migracja kodu (np. `MSC-SEB-G3 → MSC-SEB-G1 → MSC-REM-G0` lub `MSC-VAS-G2 → MSC-VAS-G0`).
   - **Mierniki krzywej uczenia się aplikacji liczone po każdych kolejnych 10 przypadkach**:
     - *Trafność diagnostyczna Top-1 (`Diagnostic Concordance`)*: zgodność $\hat{y}_{	ext{AI}} == y_{	ext{Doc}}$,
     - *Błąd kalibracji prawdopodobieństwa (`Brier Score` & `ECE`)*: czy pewność modelu pokrywa się z rzeczywistą diagnozą lekarską,
     - *Trafność prognostyczna protokołu (`Therapeutic Efficacy Hit-Rate`)*: odsetek zabiegów osiągających zakładaną redukcję stopnia $\Delta G \ge 1$ w oknie kontrolnym z uwzględnieniem wpływu aplikacji gojenia.

---

## 4. Jaki model AI wgrać na stałe jako model pasywny i przy jakich progach danych uruchamiać kolejne etapy?

### Rekomendowany stos modeli wbudowanych na stałe (100% prywatności klinicznej, brak wycieku zdjęć pacjentów poza infrastrukturę kliniki):

1. **Warstwa wizyjno-kliniczna (rdzeń pasywny na stałe od 1. dnia)**:
   - **`Qwen2.5-VL-7B-Instruct`** *(już zainstalowany lokalnie w naszym środowisku Ollama jako `qwen2.5vl:7b`!)* — analizuje parę obrazów (kadr główny + zbliżenie makro 4×) razem z metrykami CIELAB i ankietą,
   - **`Google MedSigLIP-448` (lub `BioMedCLIP`)** — lekki (~400 MB–1,5 GB VRAM) medyczny enkoder wizyjny zamieniający każdy skalibrowany wycinek skóry i rany pozabiegowej na wektor `1152 float32` w `pgvector`.
2. **Warstwa kalibracji tabelaryczno-probabilistycznej (ultraszybka, milisekundowa)**:
   - **`CatBoost` / `LightGBM` + `Isotonic Calibration`** — pracuje bezpośrednio na 3 podstawowych parametrach liczbowych MySkinCode, danych z białej kartki, wieku, fototypie, obecności wypełniaczy HA i parametrach lasera/RF.
3. **Warstwa językowa i edukacyjna (Baza 1 + komunikacja z pacjentem w Bazie 2)**:
   - **`Llama-3.1-8B` (`bm-voice-builder`)** lokalnie + hybrydowo **`Gemini 2.5 Flash / Pro`** dla treści publicznych SEO/AEO (bez danych osobowych pacjentów).

### Cztery progi wolumenu danych — jak model pasywny kalibruje się w czasie:

| Etap | Pułap danych (zamknięte przypadki) | Co robi pasywny model AI w tle? | Wpływ na gabinet i bezpieczeństwo |
| :--- | :--- | :--- | :--- |
| **ETAP 0 — Cold-Start & Shadow Mode** | **`N = 1 – 49`** skanów z potwierdzeniem lekarskim *(od 1. dnia pracy!)* | Model działa **w 100% pasywnie w tle**: zapisuje embeddingi `MedSigLIP` + `Qwen2.5-VL-7B` do `pgvector`, porównuje swoją cichą predykcję z decyzją dr. Bujoka i buduje **Pamięć Kliniczną Few-Shot RAG** (pokazuje lekarzowi 3 najbardziej bliźniacze wcześniejsze skóry z gabinetu). | Zero ryzyka halucynacji; reguły `MSC-MATRIX` są nadrzędne, a baza uczy się od pierwszego pacjenta. |
| **ETAP I — Kalibracja Progów Optycznych** | **`N = 50 – 149`** pełnych cykli (`Diagnoza → Zabieg → Zdjęcie kontrolne`) | Uruchamia się automatyczny pasywny kalibrator **Platt / Isotonic + Bayesian Updating**: koryguje progi odcięcia `CIELAB a*`, `b*`, zagęszczenia mikropłatków makro (`XER` vs `SEB`) pod realne oświetlenie gabinetu BM Clinic. | Wyraźny skok krzywej uczenia na subtelnych przypadkach granicznych (`G1/G2`, `XER/SEB`, `VAS/MIX`). |
| **ETAP II — Predykcja Skuteczności Zabiegu i Gojenia** | **`N = 150 – 299`** zamkniętych cykli połączonych z Bazą 2 (Gojenie) | Model gradientowy **`CatBoost` Multi-Task** uczy się przewidywać: *(a)* o ile stopni spadnie kod MSC przy danej gęstości energii (`mJ / W`), *(b)* ile dni potrwa złuszczanie/rumień przy wsparciu aplikacji gojenia vs bez pełnej adherencji. | Lekarz widzi przed zabiegiem prognozowany czas gojenia i oczekiwaną skuteczność na bazie własnych wyników kliniki. |
| **ETAP III — Dostrajanie Wizyjne LoRA (Champion–Challenger)** | **`N ≥ 300 – 1 000+`** zweryfikowanych par Przed/Po | Nocny proces offline trenuje lekki adapter **`LoRA / DoRA`** na modelu wizyjnym `Qwen2.5-VL-7B` / `Gemma-3-12B-Vision`. Nowy adapter („Challenger”) nigdy nie nadpisuje modelu głównego automatycznie — przechodzi test na stałym zbiorze referencyjnym zatwierdzonym przez dr. Bujoka i awansuje tylko wtedy, gdy poprawia zgodność kliniczną. | Maksimum możliwości diagnostycznych bez przeuczenia i z pełną audytowalnością medyczną (AI Safety). |

---

## 5. Plan zadań na jutro rano (Sesja Wdrożeniowa — 06.12.2026)

1. **Przegląd diagnostyki MySkinCode na żywo (`:3030/myskincode-tool`)**:
   - Weryfikacja ścieżki: Biała kartka → Zdjęcie główne (poziomica 3D) → Zbliżenie makro 4× → Kod MSC + przypisany protokół zabiegowy.
2. **Wdrożenie 3 odseparowanych schematów bazodanowych i telemetrii krzywej uczenia**:
   - Utworzenie migracji dla `bm_seo_marketing_db`, `bm_healing_care_db` i `bm_myskincode_cdss_db` wraz z pasywnym rejestratorem `ShadowCalibrator`.
3. **Aktualizacja bogatszego cennika usług wyższej wartości (`/cennik`, `/sklep`, `/admin/uslugi`)**:
   - Rozbudowa katalogu procedur eksperckich, pakietów łączonych i protokołów autorskich o wyższej wartości.
4. **Aplikacja wspomagająca gojenie (`/prowadzenie-gojenia`) + Kalendarz i audyt błędów w `/admin`**:
   - Spięcie harmonogramu wizyt i zdjęć kontrolnych pozabiegowych z Panelem Admina oraz przegląd wszystkich połączeń lokalnych i chmurowych.
