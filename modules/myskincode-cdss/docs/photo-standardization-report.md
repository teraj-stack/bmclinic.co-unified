# Standaryzacja zdjęć — raport stanu aplikacji MySkinCode

## Krótka odpowiedź

**Tak, dotarłem do wytycznych** — i masz w tej sferze bardzo przyzwoicie zbudowaną warstwę. Manus zaimplementował w aplikacji profesjonalny pipeline standaryzacji fotografii: karta kalibracyjna, live-coaching kamery, ocena jakości zdjęcia po obu stronach (front + back), checklist przed-migawkowy i auto-capture. To bardzo dobra baza — ale są też konkretne luki wobec standardu medycznego.

## Co już jest w kodzie

**Karta kalibracyjna (MySkinCode Color Card).** Pełna implementacja: `client/src/lib/colorCardCalibration.ts` detektuje kartę na zdjęciu przez dopasowanie 6-polowej palety referencyjnej (RGB z linii 47–54), a `liveCameraGuidance.ts` (linie 329–483) ocenia orientację i kontrast karty w skanowanym regionie 5×5 pod brodą. `Home.tsx` (ok. linia 3000) renderuje dedykowany ekran instruktażowy „Jak trzymać MySkinCode Color Card" z do's/don'ts, a komponent `CameraColorCardPlacementOverlay` (ok. linia 3294) pokazuje na żywo ramkę pozycjonującą kartę. Jest też 2-sekundowe odliczanie potwierdzające stabilne utrzymanie karty w kadrze.

**Ocena jakości oświetlenia.** `client/src/lib/photoQuality.ts` (linie 51–132) mierzy jasność (średnia luma w zakresie 70–225), kontrast (edge detection delta), ostrość (gradient magnitude). `liveCameraGuidance.ts` dodaje ocenę barwy światła (ciepłe / zimne / mieszane / neutralne) na podstawie próbkowania R-B delta w 4 regionach (czoło, dwa policzki, centrum). `CameraLightStatusBadge` w Home.tsx renderuje wynik w UI. Checklist wymaga jasności w oknie `averageLuma >= 92 && <= 210`.

**Framing i kadr.** `photoQuality.ts` waliduje aspekt (0.55–1.35, warning < 0.68 lub > 1.12). `liveCameraGuidance.ts` (798–912) w `buildFaceSignal` przeskanuje piksele, szukając „skin pixels" przez YCbCr gate (linie 196–203) i zwraca bounding box twarzy, coverage, offsetX/Y. `Home.tsx` (454–517) w `drawCameraOverlay` rysuje eliptyczną prowadnicę (64% szerokości × 78% wysokości) plus kolorową (zielono-pomarańczowo-czerwoną) ramkę wokół wykrytej twarzy. Framing indicator wymaga `faceCoverage` 0.09–0.32.

**Live-coaching.** `evaluateLiveCameraGuidance()` łączy faceSignal, photoQuality, lightColor i colorCard w jeden obiekt `LiveCameraGuidance` z 4 wskaźnikami (lighting, light_color, framing, position) i tekstowym summary. Home.tsx wyświetla dynamiczne chipsy typu „Kadr gotowy", a `audio/haptic feedback` (dźwięki 880 Hz start / 1280 Hz complete, wibracje 24ms / 40-30-40ms pattern) sygnalizuje start i koniec odliczania auto-capture.

**Pre-capture checklist.** `buildLiveCaptureChecklist` zwraca 5 punktów (light, cheeks, framing, position, stability) z statusem passed/hint. Shutter jest zablokowany do czasu, aż wszystkie 5 = true. Auto-capture włącza się po 2 sekundach stabilnej gotowości.

**Druga warstwa walidacji po stronie serwera.** `server/photoQuality.ts` ma `extractPhotoQualityMetricsFromBuffer` używający `sharp` do skalowania, greyscale i pixel-level oceny — backend niezależnie od frontendu blokuje zdjęcia o statusie `blocked` (funkcja `buildBlockedPhotoQualityMessage`).

**Wytyczne tekstowe.** Po patchu z poprzedniej iteracji `photoGuidelines` w `server/skinAnalysisConfig.ts` ma Twoje trzy warunki (rano, 30 min po umyciu, bez kosmetyków) plus pełną listę o świetle, makijażu, trybach beauty, karcie referencyjnej.

## Czego brakuje (i co zrobić)

**Luka 1: Kalibracja koloru z karty nie dociera do AI.** Frontend wykrywa kartę i może zwrócić `ColorCardCalibrationMetadata`, ale `server/skinAnalysis.ts` nie wstrzykuje tej metadanej do system promptu LLM. Model widzi obrazek z kartą pod brodą i traktuje ją jako artefakt, zamiast wykorzystać jako referencję. Naprawa: gdy frontend prześle `colorCardCalibration: { detected: true, alignment, paletteVariety, contrastPattern, sampledPatches }`, serwer powinien dołączyć do wiadomości systemowej krótki akapit w stylu „Pod brodą pacjenta widoczna jest karta referencyjna MySkinCode Color Card. Zaobserwowane na niej odcienie są następujące: [lista RGB]. Możesz użyć tej referencji do kalibracji oceny rumienia i pigmentacji, ale nadal nie przypisuj pewności klinicznej."

**Luka 2: Detekcja twarzy jest naiwna (skin-pixel color gate).** Obecny `buildFaceSignal` szuka pikseli o kolorze skóry w YCbCr — to heurystyka, która zawodzi przy nietypowych kolorach skóry, mocnym pogórowaniu, makijażu, brody u mężczyzny. Nie ma pose estimation (pitch/yaw/roll głowy). Konsekwencja: jeśli pacjentka ustawi twarz pod kątem 30°, checklist może pokazać zielony status, ale AI dostanie profil, nie face-on. Naprawa: wprowadzenie MediaPipe Face Landmarker (działa w przeglądarce, ~2MB model) daje 468 punktów twarzy i macierz pozy, z której wyliczy się Euler angles. Wymaga nowej zależności i zmiany warstwy detekcji, więc to osobny feature (projekt na 2-3 dni pracy).

**Luka 3: Brak pomiaru optymalnej odległości kamery.** Aplikacja sprawdza coverage twarzy (9–32% powierzchni kadru), co pośrednio mówi o odległości, ale nie wymaga konkretnego zakresu (np. 25–40 cm od kamery), ani nie komunikuje tego pacjentce. Proste dodatkowe: na bazie `faceCoverage` oszacuj odległość w cm i pokazuj jako dodatkowy wskaźnik w coaching UI („Za daleko — podejdź bliżej" / „Za blisko — oddal telefon").

**Luka 4: Brak detekcji makijażu i świeżo nałożonych kosmetyków.** Checklist nie sprawdza czy pacjentka naprawdę jest bez kosmetyków — opiera się na jej deklaracji. AI teraz (po patchu) wie, że powinien obniżać confidence przy widocznym makijażu, ale to działa tylko po analizie. Naprawa: wizualna heurystyka na zbyt jednolity koloryt, zbyt silne kontury oczu/ust, widoczny połysk olejku/kremu — można zrealizować w `photoQuality.ts` jako dodatkową metrykę `makeupOrCosmeticsDetected` blokującą migawkę.

**Luka 5: Brak porównania z poprzednimi zdjęciami pacjentki.** Aplikacja robi ocenę per-zdjęcie w izolacji. Dla medycznego monitorowania (zmiany skóry w czasie — 3 miesiące, 6 miesięcy) trzeba by porównywać bieżący skan z referencyjnym (np. tym wykonanym w gabinecie z kartą referencyjną). To wymaga: 1) persystencji zdjęć jako referencje per pacjentka (już jest w `consultationPhotos`), 2) dodatkowego kroku w pipeline analizy który porównuje bieżące zdjęcie z referencyjnym i raportuje różnice, 3) UI trendów. Duży feature, ale `StaffSkinProgressPage.tsx` sugeruje, że Manus już o tym myślał.

**Luka 6: Brak oceny temperatury barwowej światła (Kelvin).** Obecny `lightColorAssessment` klasyfikuje tylko „ciepłe / zimne / mieszane". Dla standardu medycznego lepiej dawać wartość w Kelvinach (oczekiwane: światło dzienne rozproszone = 5500K ±500K, lampa żarowa = 2700K). Można wyliczyć heurystycznie z R/B delta przy znajomości odpowiedzi kamery. To poprawiłoby czułość diagnozy rumienia i przebarwień.

**Luka 7: Brak głosowego coachingu.** Dźwięki (880 Hz/1280 Hz) sygnalizują start/stop odliczania, ale aplikacja nie mówi „podejdź bliżej do okna" głosem. Dla pacjentek trzymających telefon przed twarzą wzrokowy feedback w dolnej części ekranu jest trudny do odczytania. Naprawa: Web Speech API (syntheses), mały budżet (< 50 linii kodu) i komunikaty typu „przesuń telefon wyżej", „zwiększ jasność pokoju", „odsłoń czoło".

**Luka 8: Brak audit logu zdjęć.** Serwer nie zapisuje informacji kiedy zdjęcie zostało zaakceptowane/odrzucone, z jakim photoQuality score, z jakim tierem providera. To utrudnia tuning — nie wiesz ile % zdjęć jest blokowanych na jakim etapie. Naprawa: rozszerzenie `createSecurityAuditEntry` o typ `photo_quality_decision` z metadanymi (latencja analizy, score jakości, provider, tier, czy zaakceptowano).

## Ocena całościowa

Aplikacja **pokrywa 70–80% profesjonalnego standardu medycznego** warstwy standaryzacji zdjęcia. Wystarczy to spokojnie do MVP i do wersji konsumenckiej, gdzie pacjentka robi sama sobie zdjęcia w domu. Do wersji półkliniki / integracji z gabinetami Beauty & Mind warto dodać, w kolejności priorytetu:

1. **Integracja kalibracji Color Card z promptem AI** (luka 1) — szybka (1 dzień) i daje konkretny wzrost wiarygodności diagnoz rumienia/przebarwień.
2. **Odległość od kamery jako eksplicytny wskaźnik** (luka 3) — mała zmiana w `liveCameraGuidance`, ~2 godziny.
3. **Detekcja makijażu/kosmetyków** (luka 4) — heurystyka w `photoQuality`, 1–2 dni.
4. **Audit log zdjęć** (luka 8) — 1 dzień, ale zwrot długoterminowy na tuningu.
5. **Voice coaching** (luka 7) — 0.5 dnia, mocny efekt UX.
6. **MediaPipe Face Landmarker** (luka 2) — 2–3 dni, daje skokową poprawę jakości detekcji kadru.
7. **Porównanie zdjęć w czasie** (luka 5) — to jest już pełnoprawny feature na 5–10 dni, plus zmiany w UI.
8. **Temperatura barwowa w Kelvinach** (luka 6) — dodatek kosmetyczny, niski priorytet.

Jeśli dasz znać, który punkt z tej listy chcesz wciągnąć jako następną iterację, mogę przygotować patch z implementacją. Sensownym domyślem jest luka 1 — to najmniej kodu i największy zysk diagnostyczny, bo skóra pacjentki w danym kadrze zyskuje obiektywną referencję barwną dla modelu wizyjnego.
