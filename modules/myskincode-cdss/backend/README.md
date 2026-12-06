# MySkinCode — Backend (FastAPI, referencyjny)

Ten katalog zawiera **referencyjną** implementację rdzenia analitycznego
MySkinCode w Pythonie / FastAPI. Nie jest wdrażany razem z aplikacją
TanStack Start (która działa na Cloudflare Workers) — służy jako gotowy
"mózg" do przekazania zespołowi backendowemu / software house'owi.

## Uruchomienie lokalne

```bash
python -m venv .venv && source .venv/bin/activate
pip install -r backend/requirements.txt
uvicorn backend.main:app --reload --port 8000
```

## Główny endpoint

`POST /api/v1/analyze`

Wejście: ustandaryzowane wyniki Modułu 1 (Computer Vision) — wektory
CIELAB, GLCM, metadane akwizycji i flaga `color_card_verified`.

Wyjście: kod **MSC MATRIX V2.1** + masterplan zabiegowy (Timeline 6 mies.,
przypisane maszyny z parametrami, Machine Matrix z alternatywami,
żelazne reguły Post-Care).

## Filary

1. `cv_input.py` — schematy Pydantic dla wyników Modułu 1 (CV).
2. `triage_engine.py` — Moduł 2: rule-based mapowanie CIELAB/GLCM → kod MSC.
3. `masterplan.py` — Moduł 3: baza protokołów + Machine Matrix + Post-Care.
4. `main.py` — FastAPI: endpoint `/api/v1/analyze`.
