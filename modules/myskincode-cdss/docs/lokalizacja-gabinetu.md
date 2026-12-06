# Lokalizacja gabinetu — zmiana adresu

**Data zmiany:** 2026-07-01

## Nowy adres świadczeń lekarskich

Świadczenia lekarskie wykonywane są pod nowym adresem:

**Klinika Promedian**
ul. Wójcickiego 4
Warszawa, Bielany

Wszystkie zabiegi laserowe, konsultacje i wizyty odbywają się w tej lokalizacji.

## Do aktualizacji w kodzie / treści

- [x] Stopka strony (footer) — adres wyświetlany globalnie (src/routes/__root.tsx)
- [x] `/tworca` — `worksFor.address` + `workLocation` w Person JSON-LD
- [x] JSON-LD `Organization` / `MedicalClinic` w `src/routes/__root.tsx` (pola `address`, `location`) — źródło prawdy: `src/lib/nap.ts`
- [ ] Meta description / OG na stronie głównej (region: Warszawa Bielany)
- [ ] Google Search Console — dodać ewentualne nowe warianty URL / property jeśli dotyczy
- [ ] Google Business Profile (poza aplikacją) — nowa lokalizacja

## Źródło prawdy w kodzie

Wszystkie dane NAP pochodzą z `src/lib/nap.ts` (stałe `CLINIC_NAP`,
`CLINIC_ADDRESS_JSONLD`, `CLINIC_MEDICAL_JSONLD`, `CLINIC_ADDRESS_LINE`).
Nie hardkodować adresu w komponentach — importować z tego modułu.

## SEO — lokalny kontekst (Bielany / Wójcickiego 4 / Promedian)

Cel: pozycjonowanie fraz łączących nazwę zabiegu z lokalizacją Warszawa/Bielany.
Raporty dzienne — patrz `docs/reports/seo-daily/`.
