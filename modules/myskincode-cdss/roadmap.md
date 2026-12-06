# Roadmap — SEO review i nowe huby laserowe

- [x] Przeprowadzić SEO review istniejących hubów wiedzy (Nd:YAG, CL300, przebarwienia) i 10 stron FAQ na bazie wyników Firecrawl (`https://api.firecrawl.dev/v2/search`) oraz Semrush
- [x] Uzupełnić brakujące frazy, nagłówki i odpowiedzi FAQ w istniejących hubach oraz plikach `hub-faq-ndyag.ts` i `hub-faq-cl300.ts`
- [x] Zbudować nowe huby wiedzy z H2/H3, tabelami parametrów i FAQ (w tym osobne strony FAQ):
  - [x] Hub IPL (`/wiedza/laser-ipl-fototerapia` + `-faq`)
  - [x] Hub KTP 532 nm / PDL 585–595 nm vs Nd:YAG (`/wiedza/laser-ktp-pdl-naczyniowy` + `-faq`)
  - [x] Hub Laser tulowy 1927 nm / Er:YAG-glass 1550 nm vs CO2 (`/wiedza/laser-tulowy-1927-vs-co2` + `-faq`)
  - [x] Hub Laser pikosekundowy EL950 532/755/1064 nm (`/wiedza/laser-pikosekundowy-el950` + `-faq`)
- [x] Podłączyć nowe huby i strony FAQ do `NdYagHubLayout.tsx`, `HubFaqPageLayout.tsx`, `/wiedza` i `sitemap.xml`
- [x] Zaktualizować testy, zweryfikować build, statusy HTTP 200 i kanoniczne URL, a następnie zacommitować zmiany