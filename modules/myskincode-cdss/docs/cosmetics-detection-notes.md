# Detekcja kosmetyków na zdjęciu — notatki techniczne

Zamyka lukę 4 z `PHOTO-STANDARDIZATION-REPORT.md`. Aplikacja rozpoznaje na żywo w kadrze trzy klasy śladów kosmetyków: podkład / BB cream, makijaż oczu (eyeliner / mascara / cień) i świeżo nałożone kremy / serum. Przy wystarczającym signalu wyświetla pacjentce pomarańczowy chip coachingowy z konkretną wskazówką („Zdejmij makijaż i odczekaj 30 min po myciu...").

## Co to dokładnie jest

**Jasno: nie klasyfikator, tylko trójsygnałowa heurystyka CV.** Wymienia precyzję na tani runtime, zero zależności i interpretowalność. Trzy sygnały:

1. **Foundation score** — odchylenie standardowe jasności (luma stddev) w obszarach policzków. Naturalna spoczynkowa skóra ma stddev ≈ 15–25 przez subtelne zmiany koloru, mikronaczynka, przebarwienia. Podkład wygładza to do 6–12. Score 0 przy stddev ≥ 20, 1.0 przy stddev ≤ 6.

2. **Eye makeup score** — frakcja pikseli luma < 40 w obszarze oczu, podzielona przez tę samą frakcję w obszarze policzków (normalizator tonu skóry). Naturalne rzęsy + brwi dają stosunek ~1.5–2×. Mocny eyeliner / mascara / cień podwajają lub potrajają. Score 0 przy ratio ≤ 2, 1.0 przy ≥ 5.

3. **Fresh cream score** — frakcja pikseli luma > 240 (pasmo specular highlight) łącznie na policzkach i czole. Naturalny sebum daje ~0.5–2%, skoncentrowany na tipie nosa. Świeżo nałożony krem/serum rozlewa wilgotny połysk na ~3–10% powierzchni. Score 0 przy ≤ 1%, 1.0 przy ≥ 6%.

**Łączne confidence:** 0.40 × foundation + 0.35 × eye makeup + 0.25 × fresh cream. Powyżej 0.30 → pomarańczowy chip z message dopasowanym do dominującego sygnału. Powyżej 0.55 → sformułowanie „wyraźne" zamiast „możliwe".

**Ważne: nigdy nie blokuje migawki.** Wszystkie statusy to maks `warning`. Fałszywy pozytyw to drobna niewygoda ("zdejmij makijaż"); fałszywy negatyw oznacza że AI dostaje wejście z kosmetykami, co i tak obniża jej confidence w wynikach. Blokowanie shuttera dałoby gorszy UX niż obecny advisory model.

## Ograniczenia (czytaj przed tuningiem progów)

Heurystyka **łapie** oczywiste przypadki: gruby podkład, wyraźny eyeliner, świeżo nałożony krem.

Heurystyka **pomija** subtelne przypadki: tinted moisturizer w tonie skóry, przezroczysty SPF, krople oczne, CAP sprzed kilku godzin.

Heurystyka daje **fałszywe pozytywy** na: naturalnie bardzo jednolitą młodą skórę (wysoki foundation score bez makijażu), naturalne cienie pod oczami (wysoki eye score bez eyelinera), tłustą strefę T w godzinach złotej godziny (wysoki shine score bez kremu), naturalne pigmentacje z białkami strefy wokół oka.

Wnioski projektowe: to advisory, nie blokowanie. Prompt LLM powinien być informowany przez frontend, że użytkowniczka dostała ostrzeżenie (do zapisania w audit logu, patrz luka 8), ale nie zmieniać globalnie ścieżki analizy.

## Jak działa w kadrze

Moduł `cosmeticsDetection.ts` jest wywoływany w `evaluateLiveCameraGuidance` po wykryciu twarzy. Sample'uje pięć prostokątnych regionów wyrażonych względem faceBounds (0–1): lewy/prawy policzek, czoło, lewe/prawe oko. Przy dobrej detekcji twarzy (MediaPipe) regiony mapują się 1:1 na odpowiednią anatomię. Przy fallbacku na skin-pixel heuristic regiony są nieco nieprecyzyjne, ale nadal obejmują właściwe obszary.

Samplowanie używa dynamicznego stride'u — nigdy więcej niż ~400 pikseli na region niezależnie od rozdzielczości obrazu. Koszt: kilka setek mikrosekund per klatka, całkowicie znikający w kontekście istniejącego analyzeCurrentFrame.

Gdy `cosmetics.status === "warning"`, do tablicy `indicators` dochodzi chip `cosmetics` z polskim label'em „Kosmetyki na skórze". UI pokazuje go automatycznie w istniejącej pętli `liveGuidance.indicators.map(...)` w Home.tsx — żadna zmiana w UI nie jest potrzebna, chip dołącza do pozostałych pomarańczowych ostrzeżeń.

Gdy `cosmetics.status === "ready"` (detekcja uruchomiona, żaden sygnał nie przekroczył progu), chip nie jest dodawany — UI nie pokazuje „skóra wygląda czysto" jako stały element, żeby nie generować szumu informacyjnego.

## Eksport pełnej diagnostyki

`CosmeticsDetection` zawiera oprócz `status` i `value` pełny breakdown:

```ts
{
  status: "warning",
  confidence: 0.62,
  signals: {
    foundationScore: 0.78,
    eyeMakeupScore: 0.45,
    freshCreamScore: 0.1
  },
  detectedKinds: ["foundation"],
  ...
}
```

To pole jest dostępne na `LiveCameraGuidance.cosmetics`, więc jeśli później dodajesz audit log (luka 8), możesz zapisywać te wartości per analiza do późniejszego tuningu progów na prawdziwych danych.

## Tuning progów

Wszystkie progi i wagi siedzą w `__internal` w `cosmeticsDetection.ts`, eksportowane na potrzeby testów:

- `SIGNAL_WEIGHTS`: { foundation: 0.4, eyeMakeup: 0.35, freshCream: 0.25 }
- `PER_SIGNAL_LIKELY_THRESHOLD`: 0.5 — próg od którego sygnał trafia do `detectedKinds`
- `OVERALL_WARNING_THRESHOLD`: 0.3 — próg od którego pojawia się chip

Po zebraniu danych operacyjnych (luka 8) te wartości można dostroić empirycznie — np. jeśli okaże się że 30% osób bez makijażu dostaje fałszywy alarm o foundation, podnosisz threshold na 0.35 albo zmniejszasz wagę foundation.

## Czego NIE zrobiłem w tej iteracji

- **Detekcja szminki** — lipstick requiresowałby samplowanie regionu ust. Bez MediaPipe landmarków (używamy tylko bounds) lokalizacja ust na podstawie proporcji bbox jest nieprecyzyjna. Najprościej dopisać w następnej iteracji, gdy MediaPipe przekazuje landmarki ust.
- **Serwerowa walidacja** — backend `server/photoQuality.ts` nie uruchamia tej samej heurystyki. Można dopisać, ale sama detekcja frontendowa wystarcza do coachingu. Jeśli zależy ci żeby backend miał zdanie własne (na wypadek manipulacji klienta), można wyeksportować ten sam moduł do pracy na buforze obrazu (serwer używa `sharp`; trzeba by zamienić sampling na sharp'owe rawBuffer/extract).
- **Integracja z promptem AI** — obecnie detekcja jest wyłącznie dla pacjentki w UI. Logicznym następnym krokiem (luka 1 style) byłoby przesłanie `cosmetics.detectedKinds` w payloadzie `analyzeSkinImage` i wstrzyknięcie do promptu system'owego, np. „Frontend wykrył ślady kosmetyków (foundation, eye_makeup) — ocenę jednolitości bariery hydrolipidowej i pigmentacji zaznacz jako niepewną w analysisLimitations".

Te rzeczy są wartościowymi rozszerzeniami dla następnych iteracji — MVP detekcji kosmetyków w kadrze jest w pełni funkcjonalny.

## Testy

`cosmeticsDetection.test.ts` ma 20 asercji pokrywających:

- `sampleRegionStats`: zero-area regiony, jednolita grey patch (stddev ~0), hotspot fraction na bright pixels, dark fraction na low-luma pixels
- `scoreFoundationFromCheekStats`: 0 przy małych próbkach, ~0 na natural stddev 20, >0.7 na foundation-flat 8, =1 przy ≤6, monotoniczność
- `scoreEyeMakeupFromStats`: <0.15 przy baseline ratio, >0.5 przy 4× ratio, saturacja na 1 przy 0.45, fallback 0 przy małej próbce
- `scoreFreshCreamFromStats`: natural <0.1, ≥0.5 przy 4% hotspot, saturacja na 1 powyżej 6%
- `composeCosmeticsDetection`: ready przy niskich signalach, warning przy przekroczeniu threshold, detectedKinds z wieloma klasami, dominującą klasa wygrywa value wording, escalation wording przy >0.55
- `detectCosmeticsOnImage`: null bounds → empty detection, uniform skin → foundation warning, textured skin → ready, spread specular highlights → fresh cream signal, combined aggregate → warning

Testy używają syntetycznych ImageData stub'ów (jsdom nie implementuje natywnego ImageData) i deterministycznego PRNG dla reprodukowalnych testur.

**Type check.** Standalone `tsc` z ustawieniami projektu zero błędów. Rozluźniłem parametr typu z `Pick<ImageData, ...>` do `LikeImageData` (structural subset z `data: ArrayLike<number>`) żeby testy mogły używać zwykłego `Uint8ClampedArray` bez walenia się w wariance TS 6.x na SharedArrayBuffer.
