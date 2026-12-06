# Testy E2E flow MSC

Cztery smoki + scenariusze regresyjne pokrywające najcięższe zmiany z ostatnich tygodni.

## Uruchamianie

```bash
bun run test:e2e                       # wszystkie
bun run test:e2e -- import-json        # jeden plik
bun run test:e2e -- --headed --debug   # debug
```

## Pliki

| Plik | Co testuje | Wymaga loginu |
|---|---|---|
| `import-json.spec.ts` | Walidacja / dry-run / modal raportu błędów | nie |
| `camera-session.spec.ts` | Overlay 25–45 cm, histogram, skróty klawiaturowe | nie (kamera mockowana) |
| `sync-realtime.spec.ts` | Pull/push Supabase + live badge | **tak** |
| `conflict-resolution.spec.ts` | Detekcja konfliktów + 3 strategie | **tak** |

## Login do testów wymagających uwierzytelnienia

Ustaw zmienne środowiskowe przed uruchomieniem:

```bash
export E2E_USER_EMAIL="test@bujok.local"
export E2E_USER_PASSWORD="..."
export E2E_VISIT_ID="..."   # id istniejącej wizyty z msc_sessions
bun run test:e2e
```

Bez nich te dwa testy zostaną pominięte (`test.skip`) bez błędu.
