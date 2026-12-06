# Automatyzacja codziennych raportów SEO — Klinika Promedian

**Uruchomiona:** 2026-07-01
**Lokalizacja:** Klinika Promedian, ul. Wójcickiego 4, 01-938 Warszawa Bielany

## Co robi

Codziennie o **06:00 UTC** (07:00 czasu polskiego zimą / 08:00 latem) cron `seo-daily-report-promedian`:

1. Pobiera z **Semrush (baza PL)** metryki dla 10 fraz kluczowych:
   - `usuwanie tatuażu Warszawa`
   - `radiofrekwencja mikroigłowa Warszawa`
   - `laser tulowy Warszawa`
   - `laser CO2 Warszawa`
   - `fotoodmładzanie Warszawa`
   - `laser pikosekundowy Warszawa`
   - `laser aleksandrytowy Warszawa`
   - `depilacja laserowa Bielany`
   - `medycyna estetyczna Bielany`
   - `klinika Promedian`
2. Zapisuje snapshot (wolumen / CPC / konkurencja / KDI) do tabeli `seo_daily_snapshots`.
3. Porównuje wolumen z wczorajszym snapshotem → **delta ▲/▼**.
4. Wysyła e-mail z tabelą wyników na adres z secretu `SEO_REPORT_RECIPIENT`
   (obecnie: **mlasers0110@gmail.com**) z domeny `notify.myskincode.ai`.
5. Rejestruje uruchomienie w tabeli `seo_report_runs` (czas trwania, ile fraz, błędy).

## Komponenty

| Element | Ścieżka |
|---|---|
| Endpoint crona | `src/routes/api/public/hooks/seo-daily-report.ts` |
| Szablon e-maila | `src/lib/email-templates/seo-daily-report.tsx` |
| Tabela snapshotów | `public.seo_daily_snapshots` (RLS: admin SELECT) |
| Historia uruchomień | `public.seo_report_runs` (RLS: admin SELECT) |
| Zadanie cron | `cron.job` → `seo-daily-report-promedian` (`0 6 * * *`) |

## Zmiana odbiorcy / fraz

- **Odbiorca** — zmień secret `SEO_REPORT_RECIPIENT` w Ustawieniach → Secrets.
- **Frazy** — edytuj `DEFAULT_KEYWORDS` w `src/routes/api/public/hooks/seo-daily-report.ts`.

## Ręczne wywołanie (test)

Endpoint można wywołać ręcznie kluczem anon:

```
POST https://project--8ed7924c-27c5-4ae0-9416-bcd4ec39faf9.lovable.app/api/public/hooks/seo-daily-report
Headers: apikey: <SUPABASE_ANON_KEY>, Content-Type: application/json
Body: {}   (opcjonalnie {"keywords":["fraza1","fraza2"]})
```

## Weryfikacja działania

- **Historia crona:** `SELECT * FROM cron.job_run_details WHERE jobid=(SELECT jobid FROM cron.job WHERE jobname='seo-daily-report-promedian') ORDER BY start_time DESC LIMIT 10;`
- **Historia raportów:** `SELECT * FROM seo_report_runs ORDER BY run_date DESC;`
- **Snapshoty:** `SELECT * FROM seo_daily_snapshots WHERE snapshot_date = CURRENT_DATE;`
- **Log e-maili:** `SELECT * FROM email_send_log WHERE template_name='seo-daily-report' ORDER BY created_at DESC;`

## Ograniczenia

- **Semrush quota** — jeden cron zjada 10 wywołań `phrase_this` dziennie (~300/mies).
  Przy braku środków API zwróci `ERROR 134 :: TOTAL LIMIT EXCEEDED` i wiersz `raw.error`.
- **Domena `notify.myskincode.ai`** — nowa, deliverability wzrasta przez pierwsze 2–4 tygodnie.
- Pierwszy raport nie będzie zawierał delty (brak wczorajszego snapshotu). Od drugiego dnia — pełne porównanie.
