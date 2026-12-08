# Przypomnienia i zasady redakcyjne BM Clinic (dr Jan Bujok)

Zaktualizowano: 2026-12-08 11:47 CET

## Bezwzględna zasada terminologiczna:
- Zawsze używamy określenia **„przetoka okołoodbytnicza” / „przetoki okołoodbytnicze”** oraz **„okolica odbytu”** — NIGDY przymiotnika *„analny/analne”*.
- Do koordynatorki zwracamy się po imieniu: **Milenka** (bez „Pani”).
- Jednolity adres kliniki w całym serwisie: **BM Clinic · ul. Targowa 44, Warszawa** (0 wzmianek Wilanów / Branickiego).

## Status zadań:
- [ ] **[PILNE #1 PO PRZERWIE — PIERWSZE ZADANIE PO PRZEBUDZENIU] Integracja ZnanyLekarz (`ZNANYLEKARZ_FACILITY_ID`, `ZNANYLEKARZ_DOCTOR_ID`, webhooki + podpięcie licznika wizyt do Google Search Control i porannego maila 07:00)** — uzupełnić identyfikatory w `/admin/znanylekarz` i Vercel oraz spiąć dane wizyt ze Znanego Lekarza z wykresem/raportem.
- [x] **Proktologia — Przetoka okołoodbytnicza**: opublikowany artykuł pacjencki + globalna zamiana terminologii w całym serwisie.
- [x] **Proktologia — Mikrobiota i zaparcia (3 artykuły)**: opublikowane na `/blog` i podpięte w `/strefa-pacjenta`.
- [x] **Aktualizacja cen w całej aplikacji (26 pozycji oficjalnego cennika)**: zsynchronizowane dla Proktologii (11), Flebologii i laseroterapii (8) oraz Chirurgii ogólnej (7) w katalogu, `/cennik`, landing page'ach i koszyku.
- [x] **Usunięcie wzmianek Wilanów / Branickiego i zatwierdzenie ciemniejszej grafiki Medycyny Estetycznej** (banery robocze usunięte).
- [ ] **Proktologia — Prostszy artykuł o zabiegu na hemoroidy i proktologii laserowej** (do dopisania prostym językiem pacjenta).
- [ ] **Grok CLI (`superagent-ai/grok-cli`) — Dodać klucz `XAI_API_KEY` z konta `x.ai`** do `.env.local` (i opcjonalnie Vercel), aby aktywować automatyzację pulpitu macOS, Telegram i harmonogramy (Bun + `grok-dev` już zainstalowane lokalnie).
- [ ] **SEOHOST — przepięcie DNS 26 domen na Vercel** (w Vercelu wszystkie 26 domen + www = 52 wpisy są już dodane w `bmclinic-co-unified` z przekierowaniami tematycznymi `308`; w SEOHOST zostało przestawienie DNS + weryfikacja e-mail dla 8 domen zagranicznych; lista w `scripts/bmclinic-redirect-domains.txt`).
