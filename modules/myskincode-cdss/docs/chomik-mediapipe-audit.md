# Audyt techniczny: Chomik × MediaPipe 3D vs. wymagania wolumetrii i retencji płynów (MySkinCode)

## 1. Co w `public/chomik` jest rzeczywistym mechanizmem, a co animowaną grafiką

Na podstawie inspekcji zbudowanego pakietu `public/chomik/assets/index-DeyyWdSE.js`:

### Rzeczywiste mechanizmy (przydatne w MySkinCode):
1. **`CameraControlManager` (`MediaStreamTrack.getCapabilities` + `applyConstraints`)** — blokada lampy błyskowej (`torch: false`), ostrości, ekspozycji oraz balansu bieli (~5500 K) w obsługujących to przeglądarkach mobilnych. Zapobiega „pływaniu” światła i AF podczas skanowania.
2. **Żyroskop / kompas przeglądarkowy (`window.addEventListener("deviceorientation")`)** — realny odczyt kątów `alpha / beta / gamma`, który pozwala śledzić płynny obieg telefonem dookoła kończyny/tułowia (`0° → 360°`) oraz pilnować pionu urządzenia.
3. **Strumień `getUserMedia` + notatki głosowe (`SpeechSynthesis` / `MediaRecorder`)** oraz zapis JSON na serwerze (`/api/unified-scans`).

### Elementy symulowane / animowane grafiki założeń (NIE nadają się do pomiaru klinicznego):
1. **Brak prawdziwego MediaPipe SDK / WASM** — w całym kodzie `public/chomik` występuje `0` wywołań `FilesetResolver`, `FaceLandmarker`, `PoseLandmarker`, `ImageSegmenter` czy `@mediapipe/tasks-vision`.
2. **Brak rzeczywistego dostępu do sprzętowego LiDAR-a iPhone’a** — przeglądarkowy JavaScript nie ma dostępu do natywnego Apple ARKit LiDAR. Tablice `belly_lidar_1..8` są zakodowanymi na sztywno współrzędnymi, a sam kod aplikacji zawiera komunikat: *"LiDAR fusion depth maps and camera matrices are fully simulated for parameter adjustments."*
3. **Brak realnego algorytmu obwodu/objętości i porównania poranek vs. wieczór**.

## 2. Co zostało zaadaptowane i wdrożone w MySkinCode

- **Silnik kliniczny**: `modules/myskincode-cdss/src/lib/orbitalFluidVolumetry.ts`
- **Interfejs mobilny/desktop**: `components/depth/FluidRetentionOrbitalScanner.tsx` w `/diagnostyka-3d?mode=retencja` (bezpośredni przycisk z `/myskincode` i `/myskincode-tool`)

### Zaimplementowany pipeline pomiaru retencji płynów:
1. **`lockClinicalCameraTrack()`** (adaptacja `CameraControlManager` z Chomika) — blokuje lampę, AF, ekspozycję i WB 5500K, raportując jawnie stan każdego zamka.
2. **Śledzenie obiegu żyroskopem (`DeviceOrientation`)** — prowadzi użytkownika wokół łydki, uda lub talii przez 4 sektory (`0° Przód`, `90° Bok P`, `180° Tył`, `270° Bok L`) z kontrolą pionu (`pitch/roll`) i opcjonalnym auto-zapisem co 90°.
3. **Prawdziwa kalibracja skali (`px → cm`) i fotogrametria sylwetkowa `<canvas>`** — kalibracja kartą 8,56 cm + pomiar szerokości sylwetki na 10 poziomych plastrach (auto-detekcja krawędzi lub precyzyjna suwmiarka).
4. **Całkowanie przekrojów eliptycznych (wzór Ramanujana)** → rzeczywisty obwód średni/maks. (cm) oraz objętość odcinka ($V = \sum \pi a_i b_i \Delta h$ w ml).
5. **Bilans Dobowy Retencji Płynów (Rano vs. Wieczór)**:
   - `< +2%`: fizjologiczna zmienność dobowa (norma),
   - `+2% – +5%`: łagodna retencja / zastój grawitacyjny,
   - `≥ +5%`: istotny przyrost objętości — wskazanie do oceny flebologicznej / limfatycznej (USG Doppler w BM Clinic).

## 3. Ograniczenia fizyczne (uczciwa informacja kliniczna)
- **Przeglądarkowa fotogrametria z 1 obiektywu + żyroskop** daje użyteczny **trend dobowy (rano vs. wieczór ±3–5%)** pod warunkiem stałej odległości i karty skali 8,56 cm.
- **Bezwzględna dokładność milimetrowa (±1–2 mm)** wymaga prawdziwego sensora głębi — w BM Clinic służy do tego zakładka **TrueDepth / LiDAR (DepthSender iPhone → Mac)** dostępna na tej samej stronie `/diagnostyka-3d`.
