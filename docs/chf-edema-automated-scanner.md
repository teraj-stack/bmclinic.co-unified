# MySkinCode × BM Clinic — Automatyczny Skaner Obrzęków i Ocena Ryzyka Zaostrzenia CHF

> Dokumentacja kliniczno-inżynierska dołączona do projektu głównego `bmclinic.co-unified`.
> Implementacja silnika oceny ryzyka: `lib/chfFluidRiskEngine.ts`
> Integracja w UI: `/skaner` (`components/scanner/ClinicalQuickScanner.tsx`) oraz `/diagnostyka-3d` (`components/depth/FluidRetentionOrbitalScanner.tsx`).

---

## 1. Cel kliniczny

Umożliwienie pacjentom z **przewlekłą niewydolnością serca (CHF)** lub **przewlekłą niewydolnością krążenia** całkowicie bezwysiłkowego (bez schylania się i bez pomocy drugiej osoby) wykonywania powtarzalnych pomiarów objętości tkanek:
- **zaraz po przebudzeniu ($T_{\text{AM}}$)** — punkt odniesienia po nocnej redystrybucji płynów,
- **przed spoczynkiem wieczornym ($T_{\text{PM}}$)** — szczyt obciążenia grawitacyjnego (opcjonalnie dodatkowy pomiar co 8 godzin).

## 2. Kluczowe strefy anatomiczne i pułapki pomiarowe

| Strefa | Punkty referencyjne | Metryki | Pułapka i eliminacja |
|---|---|---|---|
| **Podudzia i okolica kostek** | Kostka boczna/przyśrodkowa (*malleolus*) + poziom pod kolanem (guzowatość piszczeli) | Profil obwodu $C(z)$ co 5–10 mm, objętość odcinkowa $V_L, V_R$ [ml], asymetria L/P, wygładzenie bruzdy za kostkami | Zasłanianie wewnętrznej strony kostek → stałe prowadnice stóp o rozstawie 22–25 cm i identyczne obciążenie obu kończyn |
| **Talia (nad górną krawędzią pierścienia kości biodrowych)** | Pas o stałej wysokości (`0 do +12 cm`) nad grzebieniem biodrowym (*iliac crest*) | Objętość wycinka tułowia $V_{\text{talia}}$ [ml], stosunek szerokości bocznej do przednio-tylnej (odróżnia obrzęk boczny od wzdęcia brzucha) | Faza oddechu (wdech zmienia obwód o 2–4 cm) i ręce w kadrze → wyzwolenie na końcu spokojnego wydechu + uchwyty boczne na dłonie |

## 3. Sprzętowe warianty automatyzacji skanu

1. **Stacja siedząca „podnóżek” (rekomendowana dla pacjentów z CHF w domu/oddziale):**
   - Pacjent siada na krześle (kolana ~90°), stawia stopy na niskiej podstawie z prowadnicami.
   - Półotwarta ramka z 3–4 stałymi kamerami aktywnego stereo RGB-D/ToF (lub cichy 1-osiowy wózek na niskim łuku) wykonuje skan 360° w 1–3 s.
   - Zalety: brak schylania, brak ryzyka zawrotów głowy/hipotonii ortostatycznej, brak 6-osiowego ramienia robotycznego przy ciele pacjenta.
2. **Inteligentna waga ze skanerem (kolumna pionowa Z — podudzia + talia + masa ciała):**
   - Pacjent staje na platformie wagi (masa ciała w kg + opcjonalnie BIA) z poręczą stabilizującą.
   - Kolumna liniowa skanuje podudzia/kostki oraz pas nad grzebieniem biodrowym.
   - Łączy lokalną objętość 3D [ml] z całkowitą retencją płynów (+1 kg w 24–48 h ≈ +1 L).

> **Uwaga sensorowa:** Gładka skóra ma słabą teksturę dla pasywnego stereo RGB — docelowa stacja sprzętowa powinna wykorzystywać **aktywne stereo IR + RGB (światło strukturalne / kamery głębi)** ze sztywnym wzorcem kalibracji metrycznej (np. AprilTag na bazie).

## 4. Algorytm oceny ryzyka zaostrzenia CHF (`lib/chfFluidRiskEngine.ts`)

Po wstępnej kalibracji indywidualnej bazy porannej $V_{\text{base}}$ (mediana z pierwszych 1–3 stabilnych poranków):

1. **Kumulacja poranna ($\Delta V_{\text{AM}}$):** $V_{\text{AM}}(d) - V_{\text{base}}$ — obrzęk, który nie zszedł po nocy.
2. **Nocna rezolucja obrzęku ($R_{\text{noc}}$):**
   $$R_{\text{noc}}(d) = \frac{V_{\text{PM}}(d-1) - V_{\text{AM}}(d)}{\max(V_{\text{PM}}(d-1) - V_{\text{base}},\; 50\text{ ml})} \times 100\%$$
3. **Dobowy przyrost grawitacyjny ($\Delta V_{\text{dzień}}$)** oraz **retencja centralna talii ($\Delta V_{\text{talia}}$)**.
4. **Przyrost masy ciała ($\Delta W_{24\text{h}}, \Delta W_{72\text{h}}$)** — kryterium ESC: $\ge 2{,}0\text{ kg}$ w 72 h.
5. **Bezpiecznik różnicowy asymetrii L/P ($A$):**
   $$A = \frac{|V_L - V_R|}{\min(V_L, V_R)} \times 100\%$$
   Asymetria $\ge 8\%$ uruchamia osobny alert różnicowy (wykluczenie zakrzepicy żył głębokich — DVT).

### Poziomy alertowania (progi MVP do walidacji klinicznej)
- **ZIELONY (Stabilny):** $\Delta V_{\text{AM}} < +3\%$, $R_{\text{noc}} \ge 50\%$, $\Delta W_{72\text{h}} < 1{,}0\text{ kg}$.
- **ŻÓŁTY (Wczesny trend retencji):** $\Delta V_{\text{AM}} \ge +3\%$ ($\ge 100\text{ ml}$ obustronnie), $R_{\text{noc}} < 50\%$, $\Delta W_{72\text{h}} \ge 1{,}0\text{ kg}$, dobowy wzrost $\ge 6\%$ lub wzrost talii $\ge 4\%$.
- **CZERWONY (Wysokie ryzyko zaostrzenia CHF):** $\Delta V_{\text{AM}} \ge +6\%$ ($\ge 250\text{ ml}$ obustronnie), $R_{\text{noc}} < 30\%$ lub $\Delta W_{72\text{h}} \ge 2{,}0\text{ kg}$.

## 5. Zastrzeżenie regulacyjne (UE MDR / ISO)

- Moduł stanowi oprogramowanie MVP do kalibracji i walidacji w badaniu pilotażowym z udziałem kardiologów; docelowo podlega klasyfikacji jako **SaMD (UE MDR)**.
- System **nie zmienia automatycznie dawkowania leków moczopędnych** bez zatwierdzonego planu lekarskiego.
- W przypadku użycia elementów ruchomych (oś Z / cobot) w pobliżu pacjenta obowiązują normy bezpieczeństwa maszyn/cobotów (m.in. ISO/TS 15066, bezkontaktowe strefy bezpieczeństwa).
