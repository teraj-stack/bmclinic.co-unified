# Voice coaching — integracja z Web Speech API

Zamyka lukę 7 z `PHOTO-STANDARDIZATION-REPORT.md`. Kiedy pacjentka trzyma telefon przed twarzą, chipsy coachingowe u dołu ekranu są trudne do odczytania (kąt, ostrość, skupienie na kadrowaniu). Krótki głosowy komunikat w języku polskim — „obróć twarz lekko w lewo", „odsuń telefon o około 6 cm", „kadr gotowy, utrzymaj pozycję" — dociera do niej bez zmuszania do spuszczenia wzroku.

## Wartość produktowa

Voice coaching używa `speechSynthesis` — natywnego API dostępnego we wszystkich nowoczesnych przeglądarkach, bez żadnych uprawnień (inaczej niż mikrofon). Żadnych dodatkowych zależności, żadnego ruchu sieciowego poza pierwszym pobraniem głosu przez OS. Instrukcje mówi syntezator systemowy, który zazwyczaj ma natywny polski głos (Zosia / Agata / Krzysztof na Windows/macOS/iOS/Android). Opcja jest off-by-default — użytkownik musi ją jawnie włączyć (tak jak audio beep i wibrację do auto-capture w istniejącym settings drawerze).

## Co dostarcza patch

Trzy nowe pliki:

- `client/src/lib/voiceCoaching.ts` — CZYSTA logika plus browser-glue. Eksporty:
  - `resolveAnnouncementText(guidance, previousKey)` — dobiera zdanie do wypowiedzenia na podstawie obecnego LiveCameraGuidance i poprzedniego klucza. Decyzje:
    - brak twarzy → „Ustaw twarz w owalnej prowadnicy…"
    - transition blocked/warning → ready → raz wypowiedz „Kadr gotowy. Utrzymaj pozycję."
    - warning/blocked → wypowiedz message z najważniejszego indicatora (priority order: framing > lighting > pose > distance > position > light_color)
    - już ready albo idle → null (cisza)
  - `shouldAnnounce(next, previous, now, minIntervalMs)` — debouncing: min 2500ms między wypowiedziami, 2× cooldown na tę samą sentencję, natychmiastowa zmiana przy różnym key po minIntervalMs.
  - `findPolishVoice(voices, preferredName)` — preferuje pl-PL nad pl_PL nad pl; fallback null.
  - `buildUtterance(text, prefs, voice)` — utterance z rate 0.95 (trochę wolniej od domyślnego), lang pl-PL, pitch 1.0.
  - `speakAnnouncement(text, prefs, { synth, utteranceCtor })` — cancel previous + speak new. Idempotentne dla disabled prefs.
  - `cancelSpeech(synth)` — bezpieczne anulowanie (Safari czasem rzuca).

- `client/src/hooks/useVoiceCoaching.ts` — React hook zarządzający lifecycle'em:
  - Przyjmuje `VoiceCoachingPreferences { enabled, rate, voiceName?, minIntervalMs? }`
  - Zwraca `{ speak(guidance), cancel(), supported }` — `speak` jest stabilny (pusta deps tablica), `supported` mówi czy `speechSynthesis` istnieje (dla warunkowego wyświetlania toggla w UI)
  - Nasłuchuje `voiceschanged` żeby pierwszy komunikat miał prawidłowy polski głos (Chrome populuje voice list asynchronicznie)
  - Cancel na unmount

- `client/src/lib/voiceCoaching.test.ts` — 20+ testów Vitest: resolveAnnouncementText dla każdego scenariusza (brak twarzy, ready transition, priority ordering, severity tie-breaker, capping długości), shouldAnnounce (dedup, cooldown dla identycznego vs różnego key), findPolishVoice (pl-PL > pl_PL > pl), buildUtterance, speakAnnouncement z mockowanym `synth`.

## Integracja w Home.tsx — 3 edycje

### Edycja 1 — import hooka (obok innych @/hooks importów)

```ts
import { useVoiceCoaching } from "@/hooks/useVoiceCoaching";
```

### Edycja 2 — state dla preferencji + wywołanie hooka (obok existing audio/vibration state, np. linia ~600)

```ts
const [voiceCoachingEnabled, setVoiceCoachingEnabled] = useState<boolean>(() => {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem("myskincode.voiceCoaching") === "1";
  } catch {
    return false;
  }
});

useEffect(() => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      "myskincode.voiceCoaching",
      voiceCoachingEnabled ? "1" : "0"
    );
  } catch {
    /* storage blocked — ignore */
  }
}, [voiceCoachingEnabled]);

const voiceCoach = useVoiceCoaching({
  enabled: voiceCoachingEnabled,
  rate: 0.95,
});
```

### Edycja 3 — wywołanie `speak` po każdej ewaluacji guidance'u

W `analyzeCurrentFrame`, tuż po `setLiveGuidance(guidance);` (linia ~1423):

```ts
voiceCoach.speak(guidance);
```

I w cleanupie useEffectu kamery (linia ~1485 lub gdzie jest existing cleanup), dodaj:

```ts
voiceCoach.cancel();
```

### Opcjonalna Edycja 4 — toggle w settings drawerze

Obok toggli dla audio i wibracji auto-capture (szukaj `CameraFeedbackSettings` albo podobnego komponentu, linia ~3400-3500), dodaj trzeci switch:

```tsx
<div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3 py-2.5">
  <div>
    <p className="text-sm font-semibold text-white">Głosowe podpowiedzi</p>
    <p className="text-[11px] leading-5 text-white/60">
      Syntezator odczyta krótkie wskazówki („obróć twarz lekko w lewo"), żebyś nie musiała spuszczać wzroku z ekranu.
    </p>
  </div>
  <Switch
    checked={voiceCoachingEnabled}
    onCheckedChange={setVoiceCoachingEnabled}
    disabled={!voiceCoach.supported}
  />
</div>
```

`voiceCoach.supported` będzie `false` w Safari na iOS < 16 i w starych WebView, więc toggle automatycznie się wyłącza — zero błędów dla user'a.

## Zachowanie w praktyce

Załóżmy że pacjentka otwiera kamerę i włącza głosowe podpowiedzi.

1. Twarz jest poza kadrem → głos mówi „Ustaw twarz w owalnej prowadnicy, żebyśmy mogli zacząć ocenę."
2. Pacjentka pokazuje twarz, ale pod kątem 25° w prawo → głos mówi (po ~2.5s cooldownie): „Obróć twarz lekko w lewo, żeby patrzyła prosto w obiektyw."
3. Pacjentka koryguje, ale zaświeca ją lampa zza pleców → głos mówi: „Obróć się bokiem do okna, żeby światło padało na twarz z tej samej strony."
4. Pacjentka się przesuwa, światło staje się dobre, wszystkie wskaźniki zielone → głos mówi JEDNORAZOWO: „Kadr gotowy. Utrzymaj pozycję, za chwilę zrobimy zdjęcie."
5. Auto-capture odpala 2s później — dźwięk + wibracja jak wcześniej.

Żadnego spamu: minimum 2500ms między wypowiedziami, identyczna sentencja wymaga 5000ms. Jeśli pacjentka jest w kadrze w porządku od początku, głos milczy.

## CSP i compatibility

`speechSynthesis` nie wymaga żadnych dodatkowych CSP dyrektyw (nie pobiera skryptów, nie robi requestów). Support table:
- Chrome/Edge/Safari/Firefox na desktop: pełne wsparcie
- Safari na iOS 16+: pełne wsparcie z polskim głosem
- Starsze iOS (< 16): `supported === false`, toggle wyłączony
- Android WebView: zależne od wersji systemowej, zwykle OK

## Co warto dograć (niskopriorytetowe)

1. **Wybór głosu** — obecnie używamy pierwszego polskiego głosu znalezionego. Można dodać w settings dropdown z listą dostępnych głosów systemowych (np. preferencja „Zosia" vs „Krzysztof").
2. **Kontrola rate** — suwak 0.7x do 1.3x dla tempa mowy.
3. **Szkoły akcesybilności** — jeśli aplikacja celuje w WCAG AA, warto wypisywać te same komunikaty jako `aria-live="polite"` w hidden div'ie, żeby czytniki ekranowe również je dostawały bez speechSynthesis.

Te rzeczy są wartością dodaną do następnych iteracji — podstawowy case „powiedz mi co poprawić bez patrzenia na chipsy" jest obsłużony tym patchem.
