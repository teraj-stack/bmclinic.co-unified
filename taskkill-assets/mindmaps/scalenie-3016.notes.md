# Stan Strony BM Clinic (:3000), Studio & Chronos Vault (:3022) oraz MySkinCode (:3030)
_Ostatnia aktualizacja: 2026-12-04 11:05 (praca na 2 komputery: Krzysztof ↔ Milenka)_

## Co już zrobione (Done)
- **Strona główna (`:3000/`)**: Sky Lobby (`hd_091.webp`) z włączoną wielowarstwową paralaksą scrolla, Galeria 91 grafik, Sekcja 04 Architektura Doświadczenia z 4 odgałęzieniami, globalne zabezpieczenie przycisków przed wystawaniem napisów.
- **Medycyna Estetyczna (`/medycyna-estetyczna`, `/bmclinics-ai`, `/lp/medycyna-estetyczna`)**: Spójna alabastrowo-szampańska oprawa, ostre kąty (`rounded-none`), dopasowane proporcje ikon w podkładach, fotografia `/brand/hero-clinic-lobby.webp`.
- **Landing Page Proktologia (`/lp/proktologia`)**: Spokojny, bezparalaksowy landing page oparty na układzie 6 objawów, metod przyczynowych, kroków wizyty i formularza poufnego z przyciskami Proktologii BM Clinic.
- **MySkinCode Device Buddy (`:3030/myskincode-tool`) & Aparat QR (`:3443`)**: 5-strefowe metryki pikselowe ROI (`forehead`, `leftCheek`, `rightCheek`, `center`, `chin` + `peakZone`) dla rumienia CIELAB `a*` i mikrotekstury Laplacjana, serwerowa bramka ostrości i rozdzielczości (74/74 testy celowane, `tsc` 0 błędów), otwarty tryb deweloperski bez logowania oraz kod QR + proxy HTTPS do aparatu na telefonie.
- **Offline AI Suite & DMG (`:3022/bioelektryczna/index.html`)**: Wydzielony symulator bioelektryczny 3D offline oraz pakiet budowania aplikacji desktopowej macOS DMG.
- **Haptyka & Rezerwacja (`/rezerwacja`)**: Globalnie Satin Tick 4ms (`112→64 Hz`), w procesie rezerwacji profil Zamsz.

## Aktualnie w trakcie (In Progress — Krzysztof & Milenka)
- **Praca zespołowa na 2 komputery (`:3000`, `:3022`, `:3030`)**: Dynamiczne przepisywanie linków podglądu między komputerami w LAN (`10.241.18.12`), rozszerzone nagłówki CSP `frame-ancestors`, odświeżanie Drzewa Myśli / Chronos Vault co 5 sekund. *(Wymaga zezwolenia na połączenia przychodzące w Zaporze macOS lub tunelu Cloudflare).*
- **Silnik Marketingowy & SEO Blog**: Integracja Chronos Vault + Google Cloud Workflows + Gemini oraz redakcja ostatnich 2 podstron i sklepu.
- **Rewizja Cennika (`/cennik`)** i **Audyt napisów/RWD (`/`)**.

## Do zrobienia (Backlog)
- **Końcowy audyt treści i zdjęć zespołu (`/o-nas`)**: finalny odbiór zdjęć lekarzy.
- **Produkcja i Chmura (`/vault/`, `/sklep/koszyk`)**: klucz Gemini, Firestore, Przelewy24/Stripe oraz Gmail OAuth.
