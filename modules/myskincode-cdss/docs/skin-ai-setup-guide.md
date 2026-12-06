# Skin AI Diagnosis — pełny guide wdrożenia

Pakiet z Manus (`skin-ai-diagnosis (1).zip`) to dojrzała aplikacja webowa `myskincode` — pełny monorepo TypeScript z frontendem React 19, backendem Express + tRPC, bazą MySQL, warstwą AI vision i pakietem testów Vitest. W repozytorium jest zrealizowany pełen przepływ: zgoda prawna → live-coaching kadrowania → auto-capture → analiza AI → ustrukturyzowany raport + rekomendacje urządzeń hi-tech.

## 1. Stos technologiczny

Frontend opiera się na React 19 z Vite, Tailwind v4, całej bibliotece komponentów Radix UI, Recharts, Framer Motion, TanStack Query i klientem tRPC. Backend to Express + tRPC v11, Drizzle ORM na MySQL, AWS SDK v3 (S3 presigned URLs), Sharp do obróbki obrazów, Jose do tokenów, Zod do walidacji. Warstwa AI domyślnie wołała Gemini 2.5 Flash przez Manus Forge proxy — po patchu obsługujemy sześć providerów.

## 2. Najważniejsze pliki

Serce diagnostyki: `server/skinAnalysis.ts` (pipeline walidacji i wywołania LLM), `server/skinAnalysisConfig.ts` (9 klas skóry, katalog cech, rekomendacji i system prompt), `server/hiTechDeviceRecommendations.ts` (scoring urządzeń Hi-Tech), `client/src/pages/Home.tsx` (całe UX w jednym pliku 5700 linii — consent, kamera, wyniki), `drizzle/migrations/` (19 migracji bazy).

## 3. Wymagane zmienne środowiskowe

Minimum do startu lokalnego to `DATABASE_URL`, `JWT_SECRET`, wybór providera LLM i odpowiadające mu klucze. Pełny szablon w `.env.example` w patchu — wystarczy `cp .env.example .env` i uzupełnić.

## 4. Wybór providera LLM (multi-provider router)

Warstwa LLM to router z sześcioma adapterami. Wyboru dokonujesz zmienną `LLM_PROVIDER`:

| `LLM_PROVIDER` | Co robi | Jakie klucze |
| --- | --- | --- |
| `forge` (domyślnie) | Manus Forge proxy, dialekt OpenAI-kompatybilny | `BUILT_IN_FORGE_API_URL`, `BUILT_IN_FORGE_API_KEY` |
| `openai` | Bezpośrednie OpenAI (lub dowolny kompatybilny endpoint) | `OPENAI_API_URL` (opc.), `OPENAI_API_KEY` |
| `gemini` | Natywny Google Gemini (`generativelanguage.googleapis.com`) | `GEMINI_API_KEY` |
| `anthropic` | Natywny Claude (`api.anthropic.com`) | `ANTHROPIC_API_KEY` |
| `vertex` | **Gemini przez Google Vertex AI (GCP, region EU)** — GDPR-friendly | `GOOGLE_CLOUD_PROJECT`, `GOOGLE_CLOUD_LOCATION`, `GOOGLE_APPLICATION_CREDENTIALS_JSON` |
| `bedrock` | **Claude przez AWS Bedrock (AWS, region EU)** — GDPR-friendly | `AWS_REGION`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `BEDROCK_MODEL_ID` |

Publiczne API (`invokeLLM`) nie zmieniło się — cały dotychczasowy kod (`skinAnalysis.ts`) działa bez modyfikacji.

### Szczegóły adapterów

- `server/_core/llmShared.ts` — wspólne helpery: podział `system` vs reszta wiadomości, parsowanie `data:image/...` URL-i, normalizacja `tool_choice`, ekstrakcja `json_schema`, sanityzacja schemy dla Gemini.
- `server/_core/llmGemini.ts` — natywny klient Gemini: `contents` + `systemInstruction`, obrazy jako `inlineData`, `responseMimeType: application/json` + `responseSchema`, `toolConfig.functionCallingConfig`. Eksportuje też `__internal` dla Vertex.
- `server/_core/llmAnthropic.ts` — natywny klient Claude: `system` top-level, bloki `text`/`image`, emulacja `response_format: json_schema` przez syntetyczne narzędzie `return_structured_result` z wymuszonym `tool_choice`. `__internal` reużywany przez Bedrock.
- `server/_core/llmVertex.ts` — Gemini przez Vertex AI. Ładuje service-account JSON (inline lub plik), podpisuje JWT RS256 przez `jose`, wymienia na access token, cache'uje do wygaśnięcia.
- `server/_core/llmBedrock.ts` — Claude przez Bedrock. Reuse'uje Anthropic buildRequest, zdejmuje `model` z ciała, dodaje `anthropic_version`, podpisuje SigV4 i POST-uje na `bedrock-runtime.{region}.amazonaws.com`.
- `server/_core/awsSigV4.ts` — minimalny signer V4 na czystym Node `crypto` (zero nowych deps).

## 5. Tiering: Vertex (default) + Bedrock (premium) w jednym deployu

Router obsługuje per-request routing na dwa sloty: `default` i `premium`. `InvokeParams` ma opcjonalne `tier?: "default" | "premium"` i `model?: string`. Gdy `LLM_PREMIUM_PROVIDER` jest ustawiony i caller przekazuje `tier: "premium"`, request idzie do tego providera zamiast defaultowego.

```env
# Default tier: Gemini 2.5 Flash via Vertex, region EU
LLM_PROVIDER=vertex
LLM_MODEL=gemini-2.5-flash
GOOGLE_CLOUD_PROJECT=your-gcp-project
GOOGLE_CLOUD_LOCATION=europe-west4            # lub europe-central2 (Warszawa)
GOOGLE_APPLICATION_CREDENTIALS_JSON={"type":"service_account", ...}

# Premium tier: Claude Sonnet via Bedrock, Frankfurt
LLM_PREMIUM_PROVIDER=bedrock
LLM_PREMIUM_MODEL=anthropic.claude-sonnet-4-20250514-v1:0
AWS_REGION=eu-central-1
AWS_ACCESS_KEY_ID=AKIA...
AWS_SECRET_ACCESS_KEY=...
```

W kodzie wywołującym analizę (np. `server/skinAnalysis.ts`) decydujesz o tierze na podstawie claim z JWT, feature flag, rekordu subskrypcji:

```ts
const isPremium = ctx.session?.user?.plan === "premium";
const result = await invokeLLM({
  tier: isPremium ? "premium" : "default",
  messages,
  responseFormat: { type: "json_schema", json_schema: { name: "SkinReport", schema } },
});
```

Uprawnienia: Vertex — service account z rolą `roles/aiplatform.user` w projekcie. Bedrock — IAM z `bedrock:InvokeModel` + włączony „model access" dla Claude Sonnet w wybranym regionie.

## 6. Health probe: /api/llm-health

Express route `GET /api/llm-health?tier=default|premium` wysyła lekki prompt „Reply OK" do aktualnie skonfigurowanego providera i zwraca:

```json
{
  "ok": true,
  "tier": "premium",
  "provider": "bedrock",
  "model": "anthropic.claude-sonnet-4-20250514-v1:0",
  "latencyMs": 742,
  "sample": "OK"
}
```

Przy błędzie providera — 503 z polem `error`. Koszt jednej próbki jest w praktyce zerowy (`max_tokens=16`, bez schem i tools). W produkcji ustaw `LLM_HEALTH_TOKEN` i dzwoń z nagłówkiem `x-llm-health-token`.

## 7. Uruchomienie lokalne

```bash
corepack enable
corepack prepare pnpm@latest --activate
pnpm install --frozen-lockfile

docker run -d --name myskincode-mysql \
  -e MYSQL_ROOT_PASSWORD=devpass \
  -e MYSQL_DATABASE=myskincode \
  -p 3306:3306 mysql:8

cp .env.example .env
# następnie otwórz .env i ustaw przynajmniej:
#   DATABASE_URL, JWT_SECRET, LLM_PROVIDER + klucz wybranego providera

pnpm db:push
pnpm dev                    # dev
# lub
pnpm build && pnpm start    # produkcja
```

Testy: `pnpm test`. Type-check: `pnpm check`.

## 8. Rozszerzony katalog typów skóry (9 klas klinicznych)

Domyślny katalog z Manusa miał 4 typy (`dry`, `oily`, `combination`, `normal`) — to klasyczna klasyfikacja kosmetyczna, która nie pokrywała klinicznych kategorii, dla których tworzona jest aplikacja. Patch dodaje 5 klas klinicznych, zostawiając 4 oryginalne:

| Klucz | Label pacjenta | Do czego |
| --- | --- | --- |
| `dry` | Skóra sucha | Chroniczny niedobór lipidów |
| `oily` | Skóra tłusta | Nadmiar sebum, rozszerzone pory |
| `combination` | Skóra mieszana | T-zone vs policzki |
| `normal` | Skóra normalna | Bariera w równowadze |
| `seborrhoeic` | Skóra łojotokowa | Sebum + złuszczanie + zapalenie okołomieszkowe — różna od `oily`! |
| `vascular_reactive` | Skóra naczynkowo-reaktywna | Rumień, flushing, telangiektazje jako cechy wiodące |
| `mature_sagging` | Skóra dojrzała / opadająca | Starzenie chronologiczne + fotostarzenie |
| `scarred` | Skóra z bliznami | Blizny potrądzikowe/atroficzne/rolling |
| `remodeled` | Skóra przebudowana | Faza utrzymania po serii zabiegów |

System prompt AI dostał eksplicytne kryteria różnicujące close-sounding pary (`oily` vs `seborrhoeic`, `mature_sagging` vs `remodeled`). Dla każdego z 5 nowych typów dodany jest dedykowany bundle pielęgnacyjny w `skincareRecommendationCatalog` (seborrhoeic_balance, vascular_calming, mature_firming, scar_texture_support, post_procedure_maintenance). Scoring Hi-Tech dostał mapę `technologyFamilyAffinity` — każdy nowy typ ma preferowaną rodzinę urządzeń: seborrhoeic → zimna plazma + LED niebieski; vascular_reactive → Nd:YAG + kojące LED; mature_sagging → HIFU + RF mikroigłowa; scarred → pikosekundowy Nd:YAG + RF mikroigłowa; remodeled → LED PBM + karboksyterapia (plus penalty za wysoką inwazyjność, gdy admin nie opt-inuje jawnie).

Protokół pobierania zdjęcia został uzupełniony w `photoGuidelines` o Twoje kryteria: **rano po przebudzeniu**, **30 minut po umyciu twarzy**, **bez nakładania jakichkolwiek kosmetyków**. Prompt AI wymusza obniżenie `confidence` i dodanie wpisu w `analysisLimitations`, jeśli na zdjęciu widać odstępstwa (mokra skóra, widoczny krem, makijaż).

**Migracja danych:** enum to typ TypeScript, nie typ bazy (kolumna w MySQL to varchar). W DB **nie są potrzebne migracje schemy** — same rekordy urządzeń Hi-Tech (`suitableSkinTypes`) nadal zawierają tylko stare 4 typy. Dlatego dodałem fallback przez `technologyFamilyAffinity`, żeby ranking działał dla nowych typów nawet zanim admin ręcznie nie zaktualizuje rekordów przez AdminHiTechCatalog (po rozszerzeniu enumu pojawią się tam nowe checkboxy dla pięciu nowych klas).

**Gdzie szukać zmian:** `server/skinAnalysisConfig.ts`, `server/hiTechDeviceRecommendations.ts`, `client/src/lib/skinAnalysisPresentation.ts`, `client/src/lib/adminHiTechCatalogFilters.ts`, `client/src/pages/AdminHiTechCatalog.tsx`, `client/src/pages/Home.tsx`.

## 9. Co jeszcze warto zrobić dalej

Na bazie wymagań produktowych (3 role: pacjentka / profesjonalista / admin + 6 stanów klinicznych + Hi-Tech protokoły):

1. **Audyt RBAC** — zweryfikować tRPC procedures (publicProcedure / staffProcedure / adminProcedure) i middleware auth, szczególnie dla AdminHiTechCatalog i analiz pacjentek.
2. **Mapping protokołów Hi-Tech na 9 typów skóry** — wziąć dokumenty (bliznowaciejaca-skora-hi-tech-wnioski.md, hi_tech_combination_protocols.md, research_notes_hi_tech_protocols.md) i wpiąć ich treść jako `recommendationCopy` i `caution` w rekordach katalogu urządzeń dla każdego nowego typu. Adminowi UI już to umożliwia.
3. **Rozbić `Home.tsx`** — 5700 linii w jednym pliku utrudnia utrzymanie. Sensowny podział: ConsentGate, CameraCoach, ReadinessChecklist, ResultPanel, HiTechRecommendations.
4. **Seed migration dla hi-tech catalog** — dopisać rekordy w migracji `drizzle/migrations/` które rozszerzają `suitableSkinTypes` istniejących urządzeń o odpowiednie nowe typy (na bazie dokumentów protokolarnych).
5. **Observed characteristics dla nowych typów** — `sagging_laxity`, `scar_tissue`, `post_procedure_state` jako nowe klucze obserwacji, żeby AI mogło je eksplicytnie raportować w `observedCharacteristics[]`.
