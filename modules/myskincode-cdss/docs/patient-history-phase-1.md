# Historia analiz pacjentki — Faza 1 (data layer + algorytm delty)

Ostatnia luka z PHOTO-STANDARDIZATION-REPORT.md (#5 — porównanie zdjęć w czasie) oryginalnie wyceniona na 5-10 dni. Tutaj dostarczam **Fazę 1**: pełny backend + algorytm porównań + tRPC. Faza 2 (UI timeline, PDF raport, alignment MediaPipe) jest świadomie odłożona do osobnej iteracji, żeby nie spłycać implementacji.

## Status po Fazie 1

| Komponent | Stan | Gdzie |
| --- | --- | --- |
| Migracja DB (patientUuid na consultationShares + indeks + backfill) | gotowe | `drizzle/0021_add_patient_uuid_to_shares.sql` |
| Schema TS Drizzle | gotowe | `drizzle/schema.ts` (dodana kolumna) |
| Zapis patientUuid przy tworzeniu share | gotowe | `server/db.ts` (createConsultationShare) |
| Czysty algorytm delty między analizami | gotowe | `server/skinAnalysisComparison.ts` |
| Moduł server-side (list / get / compare) | gotowe | `server/patientAnalysisHistory.ts` |
| tRPC router (4 procedures) | gotowe | `server/patientAnalysisHistoryRouter.ts` |
| Testy Vitest | gotowe | `server/skinAnalysisComparison.test.ts` (15 asercji) |
| UI timeline pacjentki | **Faza 2** | — |
| UI pre-consultation report dla profesjonalistki | **Faza 2** | — |
| PDF report export | **Faza 2** | — |
| Alignment MediaPipe (twarz w tej samej pozie w dwóch zdjęciach) | **Faza 2** | — |

## Co zyskuje aplikacja w tej fazie

Każda pacjentka, która zakończyła konsultację (czyli wywołała `createConsultationShare` z `patientQualification.intake.patientUuid` wypełnionym), ma teraz **serię analiz** w bazie. Możesz wywołać cztery procedury tRPC:

- **`patientAnalysisHistory.listByShareToken({ shareToken, limit, cursor })`** — patient-portal timeline. Pacjentka mając dowolny token swojej konsultacji widzi wszystkie swoje analizy, z deltą każdej vs poprzednia. `publicProcedure` — token jest capability.
- **`patientAnalysisHistory.listForStaff({ patientUuid, limit, cursor })`** — `adminProcedure`. Profesjonalistka przygotowująca się do wizyty wpisuje UUID pacjentki i dostaje chronologicznie uporządkowaną listę z deltami.
- **`patientAnalysisHistory.compareByTokens({ fromToken, toToken })`** — pełne porównanie dwóch konkretnych analiz. Zwraca obie snapshoty + `SkinAnalysisComparison` z gotowym `humanSummary` po polsku. Idealne do pre-consultation briefing.
- **`patientAnalysisHistory.getByShareToken({ shareToken })`** — pojedynczy wpis z deltą vs poprzednia wizyta.

Każdy wpis w serii zawiera: id, shareToken, createdAt, imageUrl, parsed `snapshot` (skinType, confidence, observedCharacteristics, advancedTreatments) oraz `deltaFromPrevious` (null jeśli to pierwsza wizyta).

## Algorytm porównania — co dokładnie liczy

`computeSkinAnalysisDelta({ before, after, beforeCreatedAt, afterCreatedAt })` zwraca `SkinAnalysisComparison` z:

- **`skinTypeChange`** — `{ from, to }` gdy dominujący typ skóry się zmienił, np. `oily → seborrhoeic`. Kluczowe kliniczne dla zmiany protokołów Hi-Tech (inne urządzenia wchodzą w grę).
- **`characteristicChanges`** — trzy listy:
  - `appeared` — nowe cechy, których wcześniej nie było (np. pojawienie się `vascular_reactivity` na policzkach)
  - `disappeared` — cechy które ustąpiły
  - `severityShifted` — ta sama cecha w tej samej strefie zmieniła nasilenie (np. redness high → medium, `severityDelta: -1` = poprawa)
  
  Identyfikatorem cechy jest PARA `(key, zone)`, więc `redness` na policzkach to coś innego niż `redness` na czole — zgodne z klinicznym myśleniem.
- **`advancedTreatmentChanges`** — `added` / `removed` rekomendacji hi-tech. Jeśli wcześniej AI sugerowało `cold_plasma` a teraz `rf_microneedling`, staff natychmiast wie, że zmienił się profil problemów.
- **`confidenceDelta`** — zmiana pewności AI, zaokrąglona do 2 miejsc. `humanSummary` pokazuje to jako „Pewność AI wzrosła o 15 punktów" lub „spadła o 35 punktów — warto zweryfikować jakość zdjęcia" (ostrzeżenie gdy ujemne).
- **`timeBetweenDays`** — liczba pełnych dni między wizytami, absolutna.
- **`humanSummary`** — jednogapitalny tekst po polsku złożony z powyższych. Ready-to-display w UI. Przy braku zmian: „Analizy są do siebie bardzo podobne — brak istotnych zmian klinicznych w tym oknie czasowym."

Algorytm jest **w pełni pure** — zero DB, zero network, zero date library. `extractSnapshotFromPersistedAnalysisJson(raw)` robi defensywne narrowing z persystowanego JSON-a, odrzuca corrupted rekordy (np. missing skinType) zwracając null.

## Migracja — szczegóły

`0021_add_patient_uuid_to_shares.sql`:

1. `ALTER TABLE consultationShares ADD COLUMN patientUuid VARCHAR(36) NULL` — nullable, stare anonimowe konsultacje z czasu przed migracją zostają jako NULL i nie pojawiają się w seriach.
2. Indeks `(patientUuid, createdAt)` — keyset pagination po dwóch kolumnach, super szybki nawet przy dużej liczbie wpisów.
3. Backfill jednym UPDATE-em z `patientQualificationIntakes.consultationShareToken` JOIN. Safe re-run (no-op dla wpisów już z patientUuid).

## Test coverage

`skinAnalysisComparison.test.ts` — 15 asercji w 4 blokach describe:

- **daysBetween**: 0 dla tego samego momentu, kierunek nie ma znaczenia, zaokrąglenie sub-day, NaN dla bzdur.
- **computeSkinAnalysisDelta**: identyczne snapshoty → brak zmian + summary „brak istotnych"; skin-type shift; pojawienie się cechy; zniknięcie cechy; severity shift z sign delta; ta sama cecha w różnych strefach = różne identyfikatory; advanced-treatment added+removed; confidence delta pozytywny i ostrzeżenie przy spadku; timeBetweenDays z ISO stringami.
- **extractSnapshotFromPersistedAnalysisJson**: unwrap envelope `{ analysis: {...} }`, bare snapshot, malformed JSON → null, missing skinType/confidence → null, filtruje invalid characteristic items bez rzucania.

Wszystkie testy są pure — nie wymagają DB, nie wymagają sieci, działają w jsdom. Standalone `tsc` clean na nowych plikach.

## Jak to zmontować

1. **Migracja**: `pnpm db:push` — zastosuje 0021.
2. **Rejestracja routera** w `server/routers.ts` (albo gdzie jest `appRouter`):

```ts
import { patientAnalysisHistoryRouter } from "./patientAnalysisHistoryRouter";

export const appRouter = router({
  // ... istniejące routery
  patientAnalysisHistory: patientAnalysisHistoryRouter,
});
```

3. Nowe konsultacje (wywołania `createConsultationShare`) będą automatycznie populować `patientUuid` z `patientQualificationSnapshot.intake.patientUuid`.

4. Frontend jeszcze nic nie wywołuje — to jest Faza 2.

## Przykładowe użycie z frontendu (do Fazy 2)

### Pacjentka otwiera portal po wejściu z share linkiem

```tsx
const { data: series } = trpc.patientAnalysisHistory.listByShareToken.useQuery({
  shareToken: currentShareToken,
  limit: 12,
});

// Render timeline:
series?.entries.map(entry => (
  <TimelineCard
    key={entry.shareToken}
    date={entry.createdAt}
    imageUrl={entry.imageUrl}
    skinType={entry.snapshot.skinType}
    confidence={entry.snapshot.confidence}
    delta={entry.deltaFromPrevious}
  />
));
```

### Profesjonalistka przed wizytą

```tsx
const { data } = trpc.patientAnalysisHistory.compareByTokens.useQuery({
  fromToken: lastVisit.shareToken,
  toToken: thisVisit.shareToken,
});

// Render pre-consultation brief:
<ProBrief
  from={data.from}
  to={data.to}
  comparison={data.comparison}
/>
// gdzie ProBrief pokazuje side-by-side zdjęcia, skin type change, 
// severity shifts, nowe/zniknięte cechy, i data.comparison.humanSummary
// jako nagłówek "co się zmieniło"
```

## Plan Fazy 2

W kolejności priorytetu:

1. **UI timeline pacjentki** — nowa strona `PatientAnalysisTimelinePage.tsx` podpięta pod `listByShareToken`. Komponenty: TimelineCard, DeltaChip, ConfidenceSpark. ~2 dni.

2. **UI pre-consultation report dla profesjonalistki** — nowa strona `StaffPreConsultationBrief.tsx` pod `listForStaff` + `compareByTokens`. Side-by-side zdjęcia z prostym slide'm before/after, delta chipsy per charakterystyka, summary u góry. ~2 dni.

3. **PDF report export** — istnieje już `jspdf` i `pdf-lib` w deps. Render raportu jako PDF do pobrania przez pacjentkę po wizycie albo wysłać mailem przez Resend. ~1 dzień.

4. **Alignment MediaPipe** — wyrównanie twarzy na podstawie landmarków (przesunięcie + skala + rotacja) żeby before/after obrazy pokazywały dokładnie te same strefy skóry. Wymaga przechowywania landmarków w `consultationShares.analysisJson` przy zapisie (albo osobnej tabeli). ~3 dni.

5. **Trend sparklines** — per-characteristic trend w ostatnich N wizytach (np. sparkline redness na policzkach przez 6 miesięcy). Wymaga rozszerzenia listy entries o szeregi czasowe per observed characteristic. ~2 dni.

Każdy z tych bloków może być osobną iteracją — Faza 1 z tego patcha jest kompletna sama w sobie i może jeździć w produkcji (admin może już zapytać o serię pacjentki przez tRPC, nawet bez UI).

## Co NIE jest zrobione w Fazie 1

- **UI komponenty** — świadomie nie tknąłem Home.tsx ani nie stworzyłem żadnej nowej `*Page.tsx` w tej iteracji. To jest 2-5 dni pracy UI-owej, lepiej rozbite.
- **Landmark alignment** — to jest złożony problem CV (affine transform z MediaPipe FACEMESH), wart osobnej iteracji z testami na realnych parach zdjęć.
- **PDF export** — mechaniczne ale wymaga designu szablonu.
- **Patient-session auth** — obecna implementacja używa shareToken jako capability (jak istniejący `consultationShare.get` z codebase). Jeśli później chcesz proper patient login z `patientUuid` w cookie, dodaj `patientProcedure` middleware i zamień `publicProcedure` na `patientProcedure` w `listByShareToken`.
- **Retention policy** — wpisy w consultationShares rosną bez końca. Warto dołożyć job cleanup po X miesiącach (istnieje już `startLogMaintenanceJob` jako wzór).

## Kompletność osi „standaryzacja zdjęcia"

Po tej iteracji z ośmiu oryginalnych luk zamknięte są **wszystkie**:

1. Color Card do promptu AI ✓
2. MediaPipe pose estimation ✓
3. Wskaźnik odległości w cm ✓
4. Detekcja makijażu/kosmetyków ✓
5. **Porównanie zdjęć w czasie (Faza 1 — backend)** ✓
6. Temperatura barwowa w Kelvinach ✓
7. Voice coaching ✓
8. Audit log decyzji o jakości zdjęć ✓

Aplikacja ma pełne „narzędzie wizyjne" (standaryzacja zdjęcia) plus „pamięć" (historia pacjentki w bazie) plus „obserwowalność" (audit log). Zostaje UI warstwa Fazy 2 dla featuru #5 i dopracowanie produkcyjne.
