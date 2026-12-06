# Przykładowe payloady — POST /api/v1/analyze

## Request

Plik: [`analyze.request.json`](./analyze.request.json)

Scenariusz: pacjentka 42 l., ROI = lewy policzek, wykryty rumień
ogniskowy + teleangiektazje. Akwizycja prawidłowa (Color Card OK,
Laplacian 184, ΔE 1.6, twarz ±3°). Gabinet posiada Pico EL950,
CL300 LED i Renaissance — brak Plasma Fusion.

```bash
curl -X POST http://localhost:8000/api/v1/analyze \
  -H "Content-Type: application/json" \
  --data @backend/examples/analyze.request.json
```

## Response

Plik: [`analyze.response.json`](./analyze.response.json)

Silnik klasyfikuje przypadek jako **`VAS-III`** (rodzina Vascular,
stage 3, confidence 0.82). Masterplan obejmuje 3 fazy (miesiąc 1, 3, 6).
Plasma Fusion zostaje automatycznie zastąpiona przez CL300 LED
(`machine_matrix.plasma-fusion = "substitute"`) — patrz pole
`substitutions`. Post-care zawiera reguły dedykowane rodzinie Vascular
(zakaz sauny 72 h, kompres chłodzący).
