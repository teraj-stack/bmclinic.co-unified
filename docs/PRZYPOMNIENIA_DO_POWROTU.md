# Przypomnienia i zasady redakcyjne BM Clinic (dr Jan Bujok)

Zaktualizowano: 2026-12-08 16:53 CET

## Bezwzględna zasada terminologiczna:
- Zawsze używamy określenia **„przetoka okołoodbytnicza” / „przetoki okołoodbytnicze”** oraz **„okolica odbytu”** — NIGDY przymiotnika *„analny/analne”*.
- Do koordynatorki zwracamy się po imieniu: **Milenka** (bez „Pani”).
- Jednolity adres kliniki w całym serwisie: **BM Clinic · ul. Targowa 44, Warszawa** (0 wzmianek Wilanów / Branickiego).

## Status zadań:
- [x] **Integracja ZnanyLekarz (kod + bezpieczeństwo + panel GSC + raport 07:00):** zabezpieczono API `/api/integrations/znanylekarz/config` i `/api/cron/gsc-daily-report` (`401`), podpięto licznik wizyt ZnanyLekarz (7d/28d, 4 specjalizacje) do `/admin/seo-analityka` i porannego raportu 07:00, naprawiono `sitemap.xml` i `robots.txt` na `www.bmclinic.co`.
- [ ] **[DO KLIKNIĘCIA W PANELACH ZEWNĘTRZNYCH] Uzupełnienie identyfikatorów i kluczy:** wpisać `ZNANYLEKARZ_FACILITY_ID`, `ZNANYLEKARZ_DOCTOR_ID`, `ZNANYLEKARZ_WEBHOOK_SECRET` w `/admin/znanylekarz` i Vercel, sprawdzić `NEXT_PUBLIC_BASE_URL=https://www.bmclinic.co`, `CRON_SECRET`, `NEXT_PUBLIC_GOOGLE_ADS_ID` + etykiety konwersji oraz przesłać `https://www.bmclinic.co/sitemap.xml` w Google Search Console.
- [x] **Proktologia — Przetoka okołoodbytnicza**: opublikowany artykuł pacjencki + globalna zamiana terminologii w całym serwisie.
- [x] **Proktologia — Mikrobiota i zaparcia (3 artykuły)**: opublikowane na `/blog` i podpięte w `/strefa-pacjenta`.
- [x] **Aktualizacja cen w całej aplikacji (26 pozycji oficjalnego cennika)**: zsynchronizowane dla Proktologii (11), Flebologii i laseroterapii (8) oraz Chirurgii ogólnej (7) w katalogu, `/cennik`, landing page'ach i koszyku.
- [x] **Usunięcie wzmianek Wilanów / Branickiego i zatwierdzenie ciemniejszej grafiki Medycyny Estetycznej** (banery robocze usunięte).
- [x] **Proktologia — Prostszy artykuł o zabiegu na hemoroidy i proktologii laserowej**: opublikowany (`content/blog/proktologia-hemoroidy-i-proktologia-laserowa-prosty-przewodnik.mdx`).
- [ ] **Grok CLI (`superagent-ai/grok-cli`) — Dodać klucz `XAI_API_KEY` z konta `x.ai`** do `.env.local` (i opcjonalnie Vercel), aby aktywować automatyzację pulpitu macOS, Telegram i harmonogramy (Bun + `grok-dev` już zainstalowane lokalnie).
- [ ] **SEOHOST — przepięcie DNS 26 domen na Vercel** (w Vercelu wszystkie 26 domen + www = 52 wpisy są już dodane w `bmclinic-co-unified` z przekierowaniami tematycznymi `308`; w SEOHOST zostało przestawienie DNS + weryfikacja e-mail dla 8 domen zagranicznych; lista w `scripts/bmclinic-redirect-domains.txt`).
