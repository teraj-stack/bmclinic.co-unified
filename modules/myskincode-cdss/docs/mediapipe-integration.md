# MediaPipe Face Landmarker — integracja pozy głowy

Dodanie MediaPipe Face Landmarker zamyka lukę 2 z PHOTO-STANDARDIZATION-REPORT.md: naiwną detekcję twarzy (skin-pixel YCbCr gate) zastępujemy profesjonalnym detektorem 478 punktów twarzy + ekstrakcją macierzy pozy. Aplikacja zyskuje bazę do kontroli kąta głowy i dokładniejszego bounding boxa do estymaty odległości.

## Co dokładnie się zmienia

Warstwa client-side dostaje trzy nowe moduły:

- `client/src/lib/mediapipeFaceLandmarker.ts` — wrapper wokół `@mediapipe/tasks-vision`. Factory `createMediaPipeFaceLandmarker()` ZAWSZE się resolvuje, nawet gdy CSP zablokuje WASM albo użytkownik jest offline. Adapter wystawia `status` ("loading" / "ready" / "failed" / "idle"), `detect(video, timestampMs)` oraz `close()`. Czyste helpery `extractEulerAnglesFromMatrix` (YXZ Tait-Bryan z kolumnowej macierzy 4×4), `computeBoundsFromLandmarks` (tight bbox) i `computeFaceSignalFromLandmarkerResult` są wyeksportowane do testów.
- `client/src/hooks/useMediaPipeFaceLandmarker.ts` — React hook. Inicjalizuje detektor raz na sesję, StrictMode-safe, oddaje stabilną funkcję `detect` poprzez ref. Przy failure MediaPipe — `status === "failed"`, a `detect()` zwraca `null`, czyli `evaluateLiveCameraGuidance` leci dalej po starym skin-pixel heurystyku.
- `client/src/lib/liveCameraGuidance.ts` — rozszerzone o:
  - 4. opcjonalny parametr `options.mediapipeFaceSignal`
  - Nowe pole `pose: LivePoseEstimate` na `LiveCameraGuidance` (yaw/pitch/roll w stopniach + label + kierunkowe message)
  - Nowe pole `detectionSource: "skin-pixel-heuristic" | "mediapipe"` dla audytu i testów
  - Nowy wskaźnik `pose` w `indicators` (tylko gdy MediaPipe dostarczył sygnał — żeby UI nie pokazywał martwego chipu)
  - Nowa pure funkcja `buildPoseEstimate(pose, mediapipeAvailable)` — samodzielnie testowalna

## Progi kliniczne dla pozy (POSE_THRESHOLDS)

Zdefiniowane w `mediapipeFaceLandmarker.ts`:

| Oś | Ready | Warning | Blocked |
| --- | --- | --- | --- |
| Yaw (obrót lewo/prawo) | ≤ 10° | 10–20° | > 20° |
| Pitch (broda góra/dół) | ≤ 12° | 12–22° | > 22° |
| Roll (przechylenie na bok) | ≤ 10° | 10–18° | > 18° |

Progi te są świadomie permisywne w stosunku do dermatologicznego standardu 0°, bo żeby pacjentka w domu trafiła w 0° ±5°, potrzebowałaby statywu. 10° yaw mieści się w naturalnym ułożeniu głowy przed lustrem — dla oceny skóry akceptowalne. Powyżej 20° yaw twarz jest już w profilu i AI dostałoby asymetryczną próbkę.

Agregacja statusu w `buildPoseEstimate` bierze oś o NAJSURSZEJ severity jako dominującą i ma deterministyczny tie-breaker (większy abs kąt wygrywa). Message jest kierunkowy w stronę korekty: przy `yawDegrees: 15` (obrót w prawo) pacjentka widzi „Obróć twarz lekko w lewo".

## Package.json

Dodany jeden dep:

```json
"@mediapipe/tasks-vision": "^0.10.14"
```

Ships ok. 250 KB ESM + ~2 MB WASM fetchowane z CDN przy pierwszym użyciu. Model `.task` ~2 MB.

## Self-hosting WASM i modelu (produkcja)

Domyślnie wrapper ściąga z `cdn.jsdelivr.net` i `storage.googleapis.com`. Dla produkcyjnego wdrożenia ze strict CSP SELF-HOSTUJ oba artefakty:

1. Pobierz pliki WASM:
   ```bash
   mkdir -p public/vendor/mediapipe/wasm
   cd public/vendor/mediapipe/wasm
   curl -O https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm/vision_wasm_internal.js
   curl -O https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm/vision_wasm_internal.wasm
   curl -O https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm/vision_wasm_nosimd_internal.js
   curl -O https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm/vision_wasm_nosimd_internal.wasm
   ```
2. Pobierz model:
   ```bash
   mkdir -p public/vendor/mediapipe
   curl -L -o public/vendor/mediapipe/face_landmarker.task \
     https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task
   ```
3. W Home.tsx (patrz niżej) podaj własne ścieżki:
   ```ts
   const mediapipe = useMediaPipeFaceLandmarker({
     wasmBasePath: "/vendor/mediapipe/wasm",
     modelAssetPath: "/vendor/mediapipe/face_landmarker.task",
   });
   ```

CSP: do `Content-Security-Policy` dodaj `script-src 'wasm-unsafe-eval'` (Chrome 83+ / Firefox 102+ wspierają WASM w CSP bez unsafe-eval). Alternatywnie `'unsafe-eval'` jeśli celujesz w stare przeglądarki.

## Integracja w Home.tsx — 3 edycje

Jedyna ręczna zmiana, którą musisz wprowadzić (reszta patcha siedzi w modułach). Diff na obecnym Home.tsx:

### Edycja 1 — import hooka (obok innych @/hooks importów)

```ts
import { useMediaPipeFaceLandmarker } from "@/hooks/useMediaPipeFaceLandmarker";
```

### Edycja 2 — wywołanie hooka (w body komponentu `Home`, gdzieś obok innych useStates / useEffects, np. po `const videoRef = useRef<HTMLVideoElement | null>(null)`)

```ts
const mediapipe = useMediaPipeFaceLandmarker({
  // Dev: defaults = jsDelivr + Google Storage CDN — bez konfiguracji.
  // Produkcja: wskaż self-hostowane pliki (patrz wyżej).
  wasmBasePath: import.meta.env.VITE_MEDIAPIPE_WASM_BASE_PATH,
  modelAssetPath: import.meta.env.VITE_MEDIAPIPE_MODEL_ASSET_PATH,
});
```

### Edycja 3 — przekazanie signalu do `evaluateLiveCameraGuidance` (w `analyzeCurrentFrame`, linia ~1419)

Zamień:
```ts
const guidance = evaluateLiveCameraGuidance(imageData, video.videoWidth, video.videoHeight);
```

na:
```ts
const mediapipeSignal = mediapipe.status === "ready"
  ? mediapipe.detect(video, performance.now())
  : null;
const guidance = evaluateLiveCameraGuidance(
  imageData,
  video.videoWidth,
  video.videoHeight,
  { mediapipeFaceSignal: mediapipeSignal }
);
```

Tyle. Reszta flow jest zachowana — `setLiveGuidance(guidance)`, auto-capture tracker, color card tracker nie wymagają żadnej zmiany.

## Zmienne środowiskowe (Vite)

W `.env`:

```env
# Opcjonalne — self-hosting MediaPipe. Pomiń w dev (CDN działa out-of-box).
VITE_MEDIAPIPE_WASM_BASE_PATH=/vendor/mediapipe/wasm
VITE_MEDIAPIPE_MODEL_ASSET_PATH=/vendor/mediapipe/face_landmarker.task
```

`.env.example` nie wymaga zmian — to czysto opcjonalne zmienne klienta.

## Bezpieczeństwo: graceful fallback

Jeśli cokolwiek pójdzie źle (CSP blokuje wasm-unsafe-eval, offline, stary browser bez WebGL, gdzieś zjadł import `@mediapipe/tasks-vision`), `status` przejdzie na "failed", `detect()` będzie zwracać null, a `evaluateLiveCameraGuidance` użyje starego skin-pixel heurystyka. Aplikacja NIE PRZESTANIE działać. W logu client-side zostanie `mediapipe.failureReason` — warto to zahandlować jako telemetria (np. przez `logCameraModuleError` który już istnieje w tRPC `systemRouter`).

## Testy

- `client/src/lib/mediapipeFaceLandmarker.test.ts` — golden vectors dla `extractEulerAnglesFromMatrix` (identity, yaw-only 15°, pitch-only 20°, roll-only 12°, kombinacja yaw+pitch+roll), bounding-box computation, failure path (module reject), success path (mocked FaceLandmarker + FilesetResolver), transient frame errors nie flipują statusu.
- `client/src/lib/liveCameraGuidance.pose.test.ts` — `buildPoseEstimate` dla wszystkich stref (ready/warning/blocked), wszystkich osi (yaw/pitch/roll), tie-breakery severity, kierunkowa message ("obróć w lewo" przy yaw=+15°).
- `client/src/lib/liveCameraGuidance.distance.test.ts` — bez zmian (testuje wyższą warstwę i działa z obecnym contractem).

Wszystkie testy mockują MediaPipe — nie wymagają realnego WASM / GPU.

## Co to daje produktowo

1. **Precyzyjne bounding boxes**: koniec z heurystyką kolorów skóry, która zawodzi przy jasnym makijażu, ciemnej karnacji, brodzie. Distance estimate staje się dokładniejszy (wchodzi dokładna szerokość twarzy zamiast pixel-counting).
2. **Gating pozy**: pacjentka nie wykona zdjęcia pod kątem 30° — shutter się zablokuje (auto-capture nie odpali) dopóki twarz nie jest frontalnie w kadrze.
3. **Actionable coaching**: zamiast „popraw ustawienie twarzy" użytkownik dostaje konkretne „obróć twarz lekko w lewo" albo „opuść brodę".
4. **Fundament pod porównania w czasie**: jak będziesz mieć seryjne zdjęcia pacjentki z różnych wizyt, MediaPipe daje stabilne landmarki, które pozwolą wyrównać twarze w czasie i porównać dokładne te same obszary skóry.
