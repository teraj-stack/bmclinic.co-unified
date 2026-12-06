# Prompt — odtworzenie strony Bujok Medical (kopia 1:1)

Ten plik zawiera kompletny prompt do wklejenia do dowolnego modelu LLM
(Lovable, GPT, Claude, Gemini), który ma za zadanie wygenerować **wizualnie
i strukturalnie identyczną kopię** strony Bujok Medical — bez modułu
MySkinCode (MSC) i bez funkcji aparatu / kamery / OCR / analizy zdjęć.

Zakres: strona główna, nagłówek, stopka, logo „my skin code" oraz
„Bujok Medical", podstrony urządzeń:
- laser pikosekundowy (EL950 Pico),
- laser Nd:YAG 0,1 ms – 100 ms, plamka 24 mm,
- laser aleksandrytowy,
- laser tulowy (Tulium),
- laser Er:glass (Er:YAG-glass / 1565 nm),
- platforma laserowa (wspólna podstrona zbiorcza),
- radiofrekwencja mikroigłowa (Secret 2.0 RF).

---

## Prompt do wklejenia

```
Jesteś starszym front-end developerem i projektantem UI. Twoim zadaniem
jest wygenerować kompletną aplikację webową, która jest wizualnie
i strukturalnie identyczną kopią strony Bujok Medical w wersji „bez MSC".

────────────────────────────────────────────────────────────────────────
STACK I KONWENCJE
────────────────────────────────────────────────────────────────────────
- React 19 + TypeScript, TanStack Start v1 (file-based routing w src/routes),
  Vite 7, Tailwind CSS v4 (src/styles.css, @theme inline, OKLCH tokens).
- shadcn/ui dla komponentów (Button, Card, Tabs, Sheet, Dialog, Sonner).
- Routing TanStack: src/routes/index.tsx (strona główna), src/routes/__root.tsx
  (layout: <html><head><body>{Outlet}</body></html>), pliki .tsx dla każdej
  podstrony urządzenia.
- Brak Next.js, brak React Router DOM, brak src/pages/.
- Wszystkie kolory wyłącznie jako semantyczne tokeny w :root w src/styles.css —
  zakaz hardkodowanych klas typu text-white, bg-black, bg-[#hex] w komponentach.

────────────────────────────────────────────────────────────────────────
ZAKRES — CZEGO NIE ROBIĆ (krytyczne)
────────────────────────────────────────────────────────────────────────
- NIE generuj modułu MySkinCode (MSC), kalkulatora kodu MSC, fenotypów
  SEB/XER/VAS/AGE/OIL/MIX/NOR/CIC/REM, stopni G0–G3, banera „ważne MSC",
  /msc, /msc-matrix, /myskincode, /myskincode-tool.
- NIE używaj słów „MSC", „MySkinCode", „kod MSC", „MSC code" nigdzie:
  ani w UI, ani w nazwach plików, ani w komentarzach, ani w meta tagach,
  ani w sitemap.
- NIE generuj funkcji aparatu / kamery / getUserMedia / MediaStream /
  CameraSession / CameraStudio / PhotoChecklist / OCR / Tesseract /
  uploadu zdjęć pacjenta / przetwarzania obrazu / analizy skóry / AI vision.
  Strona jest wyłącznie statyczną, kliniczną prezentacją urządzeń.
- NIE dodawaj Supabase / Lovable Cloud / logowania / kont użytkowników /
  bazy danych. Strona jest w 100% statyczna (SSG/SSR bez backendu).
- NIE dodawaj cen, opinii pacjentów, „przed/po" zdjęć marketingowych,
  emoji, wykrzykników, sformułowań typu „rewolucyjny", „przełomowy".

────────────────────────────────────────────────────────────────────────
DESIGN SYSTEM — KOLOR, TYPOGRAFIA, TŁO
────────────────────────────────────────────────────────────────────────

Paleta (OKLCH, src/styles.css, :root):
- background:           oklch(0.12 0.04 262)   — głęboki granat-szafir
- foreground:           oklch(0.93 0.005 240)  — chłodna biel
- card:                 oklch(0.24 0.028 262)
- primary:              oklch(0.80 0.10 245)   — jasny szafir
- primary-foreground:   oklch(0.12 0.03 260)
- muted-foreground:     oklch(0.80 0.015 245)
- border:               oklch(0.82 0.015 245 / 32%)
- gold (repurposed jako matowe srebro):     oklch(0.88 0.01 245)
- gold-soft (jaśniejsze srebro):            oklch(0.94 0.008 245)

Typografia:
- font-display: "Cormorant Garamond", serif — nagłówki H1–H4 z letter-spacing -0.01em.
- font-sans: "Inter", system-ui — body, listy, tabele.
- Fonty ładowane przez <link rel="stylesheet" href="https://fonts.googleapis.com/...">
  w src/routes/__root.tsx → head() (Lightning CSS nie potrafi rozwiązać
  zdalnych @import w styles.css).

LOGO „my skin code":
- Renderowane jako tekst (nie SVG raster), font-display Cormorant Garamond,
  małe litery, letter-spacing -0.01em.
- Kolor: matowe, jasne srebro — gradient liniowy:
    background: linear-gradient(
      135deg,
      oklch(0.98 0.005 245) 0%,
      oklch(0.82 0.010 245) 45%,
      oklch(0.55 0.012 250) 60%,
      oklch(0.94 0.008 245) 100%
    );
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
- Klasa pomocnicza: .silver-text (zdefiniowana w @layer utilities).
- Pod logo „my skin code" w nagłówku — drobny podpis „Bujok Medical"
  w font-sans, uppercase, tracking-wider, kolor muted-foreground.
- Logo „Bujok Medical" w stopce: ten sam silver-text gradient,
  większy rozmiar, font-display.

TŁO — ŻYWY OCEAN (krytyczne, to jest sygnaturowy element strony):

Bazowe tło (body) jest ciemnym, gładkim, jednorodnym oceanem głębokiego
granatu z przebijającym się chłodnym szafirowym podtonem. Tekstura ma
być gładka — żadnych widocznych grain/noise overlay'ów, żadnych
fraktalnych szumów, żadnych kropek.

Tło ma DELIKATNIE FALOWAĆ — pulsowanie wychodzi z głębi i rozchodzi się
na zewnątrz jak fala akustyczna w gęstym ośrodku płynowym, w rytmie
spokojnego bicia serca (≈ 60 BPM = 1 cykl / sekundę, lub jeszcze wolniej,
0.8–1.0 Hz dla efektu medytacyjnego).

Implementacja CSS (body::before lub dedykowany <div aria-hidden> fixed
behind content):

```
@keyframes ocean-pulse {
  0%   { transform: scale(1.00); opacity: 0.55; }
  20%  { transform: scale(1.06); opacity: 0.85; }  /* skurcz — S1 */
  35%  { transform: scale(1.02); opacity: 0.70; }
  55%  { transform: scale(1.09); opacity: 0.95; }  /* rozkurcz — S2 */
  70%  { transform: scale(1.03); opacity: 0.65; }
  100% { transform: scale(1.00); opacity: 0.55; }
}

body::before {
  content: "";
  position: fixed;
  inset: -20%;
  z-index: 0;
  pointer-events: none;
  background:
    radial-gradient(
      60% 50% at 50% 55%,
      oklch(0.22 0.10 248 / 0.55) 0%,
      oklch(0.18 0.08 255 / 0.40) 35%,
      oklch(0.12 0.05 262 / 0.10) 65%,
      transparent 80%
    );
  filter: blur(40px);
  transform-origin: 50% 55%;
  animation: ocean-pulse 1.05s cubic-bezier(0.45, 0.0, 0.55, 1.0) infinite;
  will-change: transform, opacity;
}

@media (prefers-reduced-motion: reduce) {
  body::before { animation: none; opacity: 0.7; }
}
```

Dodatkowa, wolniejsza druga warstwa (echo fali, propagacja zewnętrzna,
opóźniona o ~120 ms — jak fala akustyczna oddalająca się od źródła):

```
body::after {
  content: "";
  position: fixed;
  inset: -30%;
  z-index: 0;
  pointer-events: none;
  background:
    radial-gradient(
      70% 60% at 50% 55%,
      transparent 0%,
      oklch(0.20 0.09 250 / 0.0) 25%,
      oklch(0.24 0.10 248 / 0.18) 55%,
      oklch(0.16 0.07 260 / 0.10) 75%,
      transparent 90%
    );
  filter: blur(60px);
  transform-origin: 50% 55%;
  animation: ocean-pulse 1.05s cubic-bezier(0.45, 0.0, 0.55, 1.0) infinite;
  animation-delay: 120ms;
  mix-blend-mode: screen;
}
```

Warstwa bazowa (sam ocean) — `body` background-image:

```
body {
  background-color: oklch(0.10 0.035 263);
  background-image:
    radial-gradient(1200px 700px at 50% -10%, oklch(0.18 0.07 255 / 0.35), transparent 65%),
    radial-gradient(900px 600px at 50% 110%, oklch(0.14 0.06 262 / 0.40), transparent 70%),
    linear-gradient(180deg, oklch(0.11 0.04 262) 0%, oklch(0.07 0.035 264) 100%);
  background-attachment: fixed;
  min-height: 100vh;
}
```

Wszystkie sekcje treści leżą w `position: relative; z-index: 1` — pulsujący
ocean ma być TYLKO pod treścią, nigdy nad nią.

────────────────────────────────────────────────────────────────────────
NAGŁÓWEK (Header)
────────────────────────────────────────────────────────────────────────
- Sticky top, blur tła (backdrop-blur), półprzezroczyste tło
  oklch(0.10 0.035 263 / 0.75), dolny border 1px hairline w kolorze
  border (srebrny 32% alpha).
- Lewa strona: logo „my skin code" (silver-text gradient, Cormorant
  Garamond, ~28px desktop / 22px mobile), pod nim drobny podpis
  „Bujok Medical" (Inter, uppercase, 11px, tracking 0.18em, muted-foreground).
  Całość jest <Link to="/">.
- Środek / prawa: nawigacja desktopowa z linkami do podstron urządzeń
  (Pico, Nd:YAG, Aleksandryt, Tulowy, Er:glass, Platforma, RF mikroigłowa).
  Aktywny link podświetlony color: primary i podkreśleniem 1px primary.
- Mobile (<768px): hamburger → shadcn Sheet z prawej, te same linki
  w kolumnie, font-display, większe touch targety (min 44px).
- Brak ikon koszyka, konta, wyszukiwarki, języka. Strona jest jednojęzyczna (PL).

────────────────────────────────────────────────────────────────────────
STOPKA (Footer)
────────────────────────────────────────────────────────────────────────
- Tło: oklch(0.09 0.035 264), górny border hairline border.
- Trzy kolumny (desktop), jedna kolumna (mobile):
  1. Logo „Bujok Medical" w silver-text gradient (większy, font-display
     ~32px) + jedno zdanie pozycjonujące klinicznie (nie marketingowo).
  2. „Urządzenia" — lista linków: Pico, Nd:YAG, Aleksandryt, Tulowy,
     Er:glass, Platforma laserowa, RF mikroigłowa.
  3. „Informacje" — Twórca, Wiedza, Kontakt (mailto / tel).
- Dolny pasek: copyright „© {rok} Bujok Medical", drobny napis
  „Treści wyłącznie dla wykwalifikowanego personelu medycyny estetycznej".
- ŻADNYCH wzmianek o MSC, MySkinCode, kodzie MSC.

────────────────────────────────────────────────────────────────────────
STRONA GŁÓWNA (/)
────────────────────────────────────────────────────────────────────────

Sekcje, w kolejności od góry:

1. HERO
   - H1 (Cormorant Garamond, ~64px desktop, silver-text gradient):
     „Bujok Medical".
   - Pod H1, mniejszy nagłówek (Inter, uppercase, tracking 0.3em,
     muted-foreground, 12px): „Urządzenia laserowe i energo-zabiegowe".
   - Akapit wprowadzający (max-w-2xl, leading-relaxed): jedno-dwa zdania
     o tym, że strona jest narzędziem dla operatorów do szybkiego doboru
     parametrów zabiegowych dla siedmiu platform technologicznych.
   - CTA: pierwotny „Zobacz urządzenia" (scroll do siatki), wtórny
     „Platforma laserowa" → /platforma-laserowa.
   - Tło hero: warstwa pulsującego oceanu jest wyraźniejsza (większy
     promień, większa amplituda), reszta strony — subtelniejsza.

2. SIATKA URZĄDZEŃ (7 kart)
   Layout: grid, 3 kolumny desktop, 2 kolumny tablet, 1 kolumna mobile.
   Każda karta to <Link to="/{slug}"> z:
   - klasa silver-tile (zdefiniowana w @layer utilities) — polerowany
     srebrny rant + delikatny inner gloss + diagonal sheen ::after;
   - rounded-2xl, padding p-6, hover: subtelny lift translate-y-[-2px]
     i wzmocniony silver hairline;
   - na górze karty: jedno-słowo etykieta technologii (Inter, uppercase,
     tracking-wider, 11px, primary), np. „Pikosekundowy", „Nd:YAG",
     „Aleksandryt", „Tulium", „Er:glass", „Platforma", „RF mikroigłowa";
   - środek karty: nazwa urządzenia w font-display ~24px;
   - pod nazwą: jedno zdanie ze wskazaniem klinicznym (np. „Tatuaże
     wielokolorowe, melanozy, fotoodmłodzenie");
   - dół karty: linia z długościami fal / kluczowymi parametrami
     (np. „532 / 755 / 1064 nm · 450 ps", „1064 nm · 0.1–100 ms · plamka 24 mm",
     „755 nm · 3–100 ms", „1940 nm · frakcyjny", „1565 nm · non-ablacyjny",
     „6 długości fal · jedna konsola", „RF + mikroigły 0.5–3.5 mm");
   - strzałka „→" w prawym dolnym rogu, kolor primary.

   Karty (w tej kolejności):
   1. EL950 Pico            → /pico
   2. Nd:YAG 24 mm          → /ndyag-24
   3. Aleksandryt           → /aleksandryt
   4. Tulowy (Tulium)       → /tulowy
   5. Er:glass 1565 nm      → /erbglass
   6. Platforma laserowa    → /platforma-laserowa
   7. RF mikroigłowa (Secret 2.0) → /secret-2

3. SEKCJA „DLA KOGO"
   - Krótka sekcja z trzema mini-kafelkami (silver-edge utility):
     „Lekarze medycyny estetycznej", „Kosmetolodzy z uprawnieniami",
     „Operatorzy platform laserowych".
   - Pod kafelkami zdanie: „Treści przeznaczone wyłącznie dla
     wykwalifikowanego personelu. Nie stanowią materiału edukacyjnego
     dla pacjentów.".

4. STOPKA (jak wyżej).

────────────────────────────────────────────────────────────────────────
PODSTRONY URZĄDZEŃ (siedem osobnych route'ów)
────────────────────────────────────────────────────────────────────────

Każda podstrona ma OSOBNY plik src/routes/{slug}.tsx z osobnym head()
(unikalny title, description, og:title, og:description, canonical).
ŻADNYCH hash-anchorów jako głównej nawigacji między urządzeniami.

Wspólny szablon każdej podstrony (kolejność sekcji obowiązkowa):

1. HERO URZĄDZENIA
   - Breadcrumb: „Urządzenia / {Nazwa}" (font-sans, 12px, muted).
   - H1 (font-display, ~52px, silver-text): nazwa urządzenia.
   - Pod H1: jedno zdanie pozycjonujące klinicznie (np. dla Nd:YAG 24 mm:
     „Laser Nd:YAG 1064 nm z plamką 24 mm i zakresem impulsu 0.1–100 ms
     do epilacji wszystkich fototypów i zmian naczyniowych głębokich").
   - 2–3 zdania wprowadzające: dominująca długość fali, chromofor,
     dla jakich fototypów (Fitzpatrick I–VI).

2. ZASADA DZIAŁANIA
   - Mechanizm fizyczny: selektywna fototermoliza, fotoakustyka,
     ablacja frakcyjna, generacja plazmy mikroigłowej RF itd.
   - Chromofor docelowy: melanina, oksy/deoksyhemoglobina, woda, tusz.
   - Głębokość penetracji w mm dla każdej długości fali.

3. WSKAZANIA — lista 6–12 punktów, każdy to konkretna jednostka
   kliniczna (np. „teleangiektazje twarzy ≤ 0.3 mm", „melanozy
   posłoneczne grzbietów dłoni", „blizny zanikowe potrądzikowe",
   „onychomikoza paznokci stóp", „PFB — zapalenie mieszków włosowych
   z wrastania").

4. PARAMETRY ZABIEGOWE — tabela markdown w komponencie:
   | Parametr | Zakres | Default (fototyp III) |
   z wierszami: długość fali [nm], plamka [mm], fluencja [J/cm²],
   czas impulsu [ms] / [ps], częstotliwość [Hz], liczba przejść,
   chłodzenie.
   Pod tabelą: zasada korekcji dla fototypów I–II (więcej energii)
   i IV–VI (mniej energii, dłuższe fale, dłuższy impuls).

5. SEKWENCJA ZABIEGU — krok po kroku: przygotowanie skóry → testowa
   ekspozycja → strefy anatomiczne w kolejności → liczba przejść →
   end-point kliniczny (np. „lekki rumień okołomieszkowy bez sinic").

6. PRZECIWWSKAZANIA — dwie listy:
   - Bezwzględne (ciąża, aktywna infekcja w polu zabiegu, opalenizna
     < 4 tyg., światłouczulacze ogólnoustrojowe, czerniak w wywiadzie).
   - Względne (keloidy, zaburzenia krzepnięcia, leki światłouczulające
     miejscowe).

7. POSTĘPOWANIE POZABIEGOWE — chłodzenie, fotoprotekcja SPF 50+,
   brak peelingów 7–14 dni, emolient barierowy, interwał do kolejnego
   zabiegu (tygodnie).

8. POŁĄCZENIA Z INNYMI URZĄDZENIAMI Z KATALOGU — krótka lista
   sensownych sekwencji (np. „Pico → LED PBM tego samego dnia",
   „Er:glass + RF mikroigłowa w odstępie 4 tyg.").

9. CTA TECHNICZNE (nie marketingowe) — pojedynczy przycisk
   „Wróć do listy urządzeń" → „/".

────────────────────────────────────────────────────────────────────────
SPECYFIKA POSZCZEGÓLNYCH PODSTRON
────────────────────────────────────────────────────────────────────────

/pico — EL950 Pico
- Długości fali: 532, 755, 1064 nm.
- Czas impulsu: 450 ps.
- Tryby: zoom, Hollywood Peel (cała twarz, plamka 8–10 mm,
  fluencja niska), fractional (DLA — diffractive lens array),
  ablacja tatuażu (małe plamki, wysoka gęstość energii).
- Tatuaże wielokolorowe: zielony/niebieski → 755 nm, czerwony → 532 nm,
  czarny/granatowy → 1064 nm.

/ndyag-24 — Nd:YAG 1064 nm, plamka 24 mm, 0.1–100 ms
- Długość fali: 1064 nm.
- Plamka: do 24 mm (kluczowa cecha — głęboka penetracja, krótkie sesje
  na dużych powierzchniach).
- Czas impulsu: 0.1 ms – 100 ms (od krótkich do bardzo długich).
- Wskazania: epilacja wszystkich fototypów (zwłaszcza IV–VI),
  zmiany naczyniowe głębokie (kończyny dolne, teleangiektazje siateczkowate),
  onychomikoza, hirsutyzm hormonalny.

/aleksandryt — Aleksandryt 755 nm
- Długość fali: 755 nm.
- Czas impulsu: 3–100 ms (długi impuls), plamki 6–18 mm.
- Najwyższa selektywność dla melaniny w fototypach I–III.
- Wskazania: epilacja fototypów I–III, melanozy posłoneczne,
  plamy soczewicowate, hipertrichoza.

/tulowy — Tulium (Tulowy) 1940 nm
- Długość fali: 1940 nm.
- Frakcyjny non-ablacyjny lub mikroablacyjny — pochłaniany przez wodę
  w naskórku, bardzo bezpieczny dla fototypów IV–VI.
- Wskazania: melasma, hiperpigmentacje pozapalne, blizny potrądzikowe
  powierzchowne, fotoodmłodzenie naskórka, AK — keratozy słoneczne.

/erbglass — Er:YAG-glass 1565 nm
- Długość fali: 1565 nm.
- Non-ablacyjny frakcyjny, pochłaniany przez wodę głębiej niż 1940 nm —
  przebudowa kolagenu w skórze właściwej.
- Wskazania: blizny zanikowe, rozstępy białe i czerwone, fotoodmłodzenie
  skóry właściwej, drobne zmarszczki okołooczne i okołoustne.

/platforma-laserowa — Platforma laserowa (zbiorcza)
- Strona zbiorcza opisująca koncepcję jednej konsoli z wieloma
  głowicami / długościami fal.
- Tabela porównawcza: 6 długości fal (532, 755, 810, 940, 1064, 1565 nm),
  dla każdej: chromofor, głębokość, główne wskazanie.
- Linki do podstron poszczególnych głowic.

/secret-2 — Secret 2.0 RF (radiofrekwencja mikroigłowa)
- Technologia: RF + mikroigły izolowane.
- Głębokość: 0.5–3.5 mm regulowana co 0.1 mm.
- Energia: 1–50 (skala wewnętrzna), czas ekspozycji 100–1000 ms.
- Wskazania: blizny potrądzikowe atroficzne, rozstępy, lifting dolnej
  twarzy i szyi, rozszerzone pory, melasma (ostrożnie, niskie energie),
  nadpotliwość pach (głębokość 3.5 mm).

────────────────────────────────────────────────────────────────────────
REGUŁY STYLU REDAKCYJNEGO
────────────────────────────────────────────────────────────────────────
- Język: polski, formy bezosobowe lub do drugiej osoby liczby mnogiej
  („dobieramy", „ustawiamy", „weryfikujemy fototyp").
- Brak emoji, brak wykrzykników, brak słów „rewolucyjny / przełomowy /
  cudowny / magiczny".
- Jednostki zawsze przy liczbie: nm, J/cm², ms, ps, Hz, mm, W.
- Nazwy handlowe dokładnie: EL950 Pico, Nd:YAG, Aleksandryt, Tulowy,
  Er:glass / Er:YAG-glass, Platforma laserowa, Secret 2.0 RF.
- Brak treści skierowanych do pacjenta, brak cen, brak gwarancji efektu.

────────────────────────────────────────────────────────────────────────
DOSTĘPNOŚĆ I PERFORMANCE
────────────────────────────────────────────────────────────────────────
- Semantyczny HTML: jeden <h1> na stronę, kolejność H2 → H3 bez
  przeskoków, <nav>, <main>, <footer>, alt na każdym <img>.
- prefers-reduced-motion: reduce → wyłącza animację pulsującego oceanu
  (statyczny gradient zostaje).
- Kontrast minimum WCAG AA na wszystkich tekstach (silver-text na
  ciemnym oceanie spełnia AA dla rozmiarów > 18px / 14px bold;
  dla mniejszych — użyj solid foreground).
- Lazy loading dla obrazów poza viewportem, viewport meta, canonical,
  JSON-LD typu MedicalBusiness w __root.tsx head().

────────────────────────────────────────────────────────────────────────
WYNIK
────────────────────────────────────────────────────────────────────────
Wygeneruj kompletny projekt z:
- src/routes/__root.tsx (layout, head, fonty, JSON-LD),
- src/routes/index.tsx (strona główna z 4 sekcjami opisanymi wyżej),
- po jednym pliku src/routes/{slug}.tsx dla siedmiu urządzeń,
- src/components/Header.tsx, src/components/Footer.tsx,
- src/components/DeviceCard.tsx (karta urządzenia z silver-tile),
- src/components/OceanPulse.tsx (opcjonalny komponent osadzający
  animację pulsującego oceanu, jeśli nie jest realizowana wyłącznie
  w body::before / body::after),
- src/styles.css z pełną paletą OKLCH, @theme inline, utility
  silver-text / silver-tile / silver-edge, keyframes ocean-pulse.

Nie generuj: src/routes/msc.tsx, src/routes/myskincode.tsx,
src/components/myskincode/*, src/components/MscGenerator.tsx,
nic związanego z aparatem / kamerą / OCR / Supabase / autoryzacją.
```

---

## Jak używać

1. Skopiuj cały blok między ``` powyżej.
2. Wklej do LLM jako wiadomość `system` (lub do Lovable jako pierwszy prompt
   nowego projektu).
3. Jako wiadomość `user` dopisz np. „Wygeneruj cały projekt zgodnie ze
   specyfikacją." lub „Wygeneruj tylko src/styles.css i src/routes/__root.tsx."
4. Temperatura: 0.2–0.3 dla maksymalnej powtarzalności.

## Wskazówka

Animacja oceanu jest najbardziej kosztowna wizualnie do odtworzenia —
jeśli pierwsza iteracja nie wygląda jak „fala akustyczna w gęstym
ośrodku płynowym", popraw oddzielnym promptem: „Spowolnij animację
ocean-pulse do 1.2 s na cykl, zwiększ blur warstwy ::after do 80 px,
dodaj trzecią warstwę echa z animation-delay: 260ms i opacity 0.4."
