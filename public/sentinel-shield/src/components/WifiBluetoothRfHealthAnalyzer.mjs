import ReactModule from "/sentinel-shield/vendor/react.js";
const React = ReactModule.__esModule ? ReactModule.default : ReactModule;
const { useState, useMemo } = React;
import { Radio, Wifi, Bluetooth, Activity, ShieldCheck, AlertTriangle, Zap, Sliders, HeartPulse, CheckCircle2 } from "/sentinel-shield/vendor/lucide-react.js";

const h = React.createElement;

const RF_BANDS = [
  {
    id: "wifi24",
    name: "Wi-Fi 2.4 GHz (802.11b/g/n/ax)",
    freqRange: "2401 – 2483 MHz",
    freqGHz: 2.44,
    wavelengthCm: 12.3,
    defaultEirpDbm: 20,
    maxEuDbm: 20,
    icnirpE: 61,
    icnirpS: 10,
    penetration: "Wysoka (przenika przez ściany działowe)",
    notes: "Najczęściej zatłoczone pasmo w lokalnych sieciach (13 kanałów). Wysoka gęstość impulsów beacon 10 Hz przy wielu SSID."
  },
  {
    id: "wifi5",
    name: "Wi-Fi 5 GHz (802.11ac/ax)",
    freqRange: "5150 – 5725 MHz",
    freqGHz: 5.25,
    wavelengthCm: 5.7,
    defaultEirpDbm: 23,
    maxEuDbm: 23,
    icnirpE: 61,
    icnirpS: 10,
    penetration: "Średnia (silniejsze tłumienie ścian ~10–15 dB)",
    notes: "Szybsze transmisje = krótszy czas nadawania (niższy duty cycle). Mniej interferencji sąsiednich niż 2.4 GHz."
  },
  {
    id: "wifi6e",
    name: "Wi-Fi 6E / 7 (6 GHz)",
    freqRange: "5945 – 6425 MHz",
    freqGHz: 6.15,
    wavelengthCm: 4.9,
    defaultEirpDbm: 23,
    maxEuDbm: 23,
    icnirpE: 61,
    icnirpS: 10,
    penetration: "Niska (szybki spadek natężenia za ścianą)",
    notes: "Bardzo krótkie ramki pakietów, brak starszych wolnych urządzeń — najmniejsza kumulacja impulsów przy krótkim dystansie."
  },
  {
    id: "bt_ble",
    name: "Bluetooth 5.x LE / Class 2 (słuchawki, sensory)",
    freqRange: "2402 – 2480 MHz (FHSS 1600 skoków/s)",
    freqGHz: 2.44,
    wavelengthCm: 12.3,
    defaultEirpDbm: 4,
    maxEuDbm: 10,
    icnirpE: 61,
    icnirpS: 10,
    penetration: "Niska moc (2.5 mW), zasięg 5–15 m",
    notes: "Bardzo niska moc szczytowa (2.5 mW vs 100 mW Wi-Fi). Uwaga na noszenie słuchawek bezpośrednio przy głowie przez wiele godzin (małe r)."
  },
  {
    id: "bt_c1",
    name: "Bluetooth Class 1 (mosty audio / stacje bazowe)",
    freqRange: "2402 – 2480 MHz",
    freqGHz: 2.44,
    wavelengthCm: 12.3,
    defaultEirpDbm: 18,
    maxEuDbm: 20,
    icnirpE: 61,
    icnirpS: 10,
    penetration: "Wysoka (zasięg do 100 m w terenie otwartym)",
    notes: "Moc zbliżona do routera Wi-Fi 2.4 GHz — warto utrzymywać dystans > 1.5 m od stanowiska pracy i łóżka."
  }
];

export const WifiBluetoothRfHealthAnalyzer = () => {
  const [selectedBandId, setSelectedBandId] = useState("wifi24");
  const [distanceM, setDistanceM] = useState(1.8);
  const [eirpDbm, setEirpDbm] = useState(20);
  const [activeNodes, setActiveNodes] = useState(6);
  const [dutyCyclePct, setDutyCyclePct] = useState(22);
  const [wallAttenDb, setWallAttenDb] = useState(0);

  const band = RF_BANDS.find((b) => b.id === selectedBandId) || RF_BANDS[0];

  const handleSelectBand = (b) => {
    setSelectedBandId(b.id);
    setEirpDbm(b.defaultEirpDbm);
  };

  const metrics = useMemo(() => {
    const effectiveDbm = eirpDbm - wallAttenDb;
    const pWattsSingle = Math.pow(10, (effectiveDbm - 30) / 10);
    const pMwSingle = pWattsSingle * 1000;
    const r = Math.max(0.05, distanceM);
    // Peak power flux density S = P / (4 * pi * r^2) [W/m^2]
    const sPeakSingle = pWattsSingle / (4 * Math.PI * r * r);
    // Multi-node non-coherent sum (1 primary AP + secondary clients at ~15% avg duty & ~2.5x avg distance)
    const secondaryFactor = Math.max(0, activeNodes - 1) * 0.14;
    const sPeakTotal = sPeakSingle * (1 + secondaryFactor);
    const sAvgTotal = sPeakTotal * (dutyCyclePct / 100);
    // E-field in free space: E = sqrt(S * 377) [V/m]
    const ePeakVm = Math.sqrt(sPeakTotal * 377);
    const eAvgVm = Math.sqrt(sAvgTotal * 377);
    const icnirpPctE = (ePeakVm / band.icnirpE) * 100;
    const icnirpPctS = (sAvgTotal / band.icnirpS) * 100;

    // SBM-2015 Baubiologie precautionary reference (sleep/work comfort)
    const sMwM2 = sAvgTotal * 1000; // mW/m^2 -> 1 mW/m^2 = 1000 uW/m^2
    const sUwM2 = sAvgTotal * 1e6;
    let comfortLevel = "NISKIE OBCIĄŻENIE (OPTYMALNE)";
    let comfortColor = "text-emerald-400 border-emerald-500/40 bg-emerald-950/40";
    if (ePeakVm > 6.0 || sUwM2 > 10000) {
      comfortLevel = "PODWYŻSZONE — ZWIĘKSZ DYSTANS LUB OBNIŻ MOC TX";
      comfortColor = "text-amber-300 border-amber-500/50 bg-amber-950/40";
    }
    if (ePeakVm > band.icnirpE * 0.5) {
      comfortLevel = "WYSOKIE NATĘŻENIE (BLISKO PROGU ICNIRP)";
      comfortColor = "text-rose-300 border-rose-500/60 bg-rose-950/50";
    }

    // Generate calm 48-point SVG wave points (zero strobing)
    const wavePts = [];
    const amp = Math.min(34, Math.max(5, Math.log10(sUwM2 + 10) * 8));
    const freqCycles = band.freqGHz > 4 ? 7 : 4;
    for (let i = 0; i <= 60; i++) {
      const x = (i / 60) * 560;
      const envelope = 0.65 + 0.35 * Math.sin((i / 60) * Math.PI);
      const y = 48 - Math.sin((i / 60) * Math.PI * 2 * freqCycles) * amp * envelope;
      wavePts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }

    return {
      pMwSingle,
      sPeakTotal,
      sAvgTotal,
      sMwM2,
      sUwM2,
      ePeakVm,
      eAvgVm,
      icnirpPctE,
      icnirpPctS,
      comfortLevel,
      comfortColor,
      wavePath: wavePts.join(" ")
    };
  }, [eirpDbm, wallAttenDb, distanceM, activeNodes, dutyCyclePct, band]);

  return h(
    "div",
    { className: "space-y-6 font-mono" },
    // Tactical Header Banner
    h(
      "div",
      {
        className:
          "rounded-2xl border border-emerald-500/35 bg-gradient-to-br from-[#0a120e] via-[#0b1017] to-[#070a0f] p-5 sm:p-6 shadow-2xl"
      },
      h(
        "div",
        { className: "flex flex-col lg:flex-row lg:items-center justify-between gap-4" },
        h(
          "div",
          null,
          h(
            "div",
            { className: "flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-1" },
            h(Radio, { className: "w-4 h-4" }),
            h("span", null, "SEKTOR SIGINT / BIO-RF • ANALIZA FAL RADIOWYCH WI-FI & BLUETOOTH")
          ),
          h(
            "h2",
            { className: "text-xl sm:text-2xl font-black text-white tracking-tight" },
            "Kalkulator Natężenia Fal, Częstotliwości i Wpływu Sieci Lokalnych (LAN / Wi-Fi / BT) na Zdrowie"
          ),
          h(
            "p",
            { className: "text-xs text-slate-400 font-sans mt-1 max-w-3xl" },
            "Obliczenia fizyczne gęstości strumienia mocy S = P/(4πr²), natężenia pola elektrycznego E = √(S·377 Ω) [V/m] oraz porównanie z polską normą MZ / ICNIRP 2020 (61 V/m; 10 W/m²) i wytycznymi higieny pracy w pomieszczeniach biurowych/klinicznych."
          )
        ),
        h(
          "div",
          { className: `px-4 py-2.5 rounded-xl border text-xs font-bold ${metrics.comfortColor}` },
          h("div", { className: "text-[10px] uppercase opacity-75" }, "OCENA ŚRODOWISKA RF"),
          h("div", { className: "mt-0.5" }, metrics.comfortLevel)
        )
      )
    ),

    // Band Selector Grid
    h(
      "div",
      { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5" },
      RF_BANDS.map((b) => {
        const active = b.id === selectedBandId;
        const isBt = b.id.startsWith("bt");
        return h(
          "button",
          {
            key: b.id,
            onClick: () => handleSelectBand(b),
            className: `text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
              active
                ? "bg-emerald-950/60 border-emerald-400/70 text-white shadow-lg shadow-emerald-950/50"
                : "bg-zinc-950/80 border-zinc-800 text-slate-400 hover:border-zinc-600 hover:text-slate-200"
            }`
          },
          h(
            "div",
            { className: "flex items-center justify-between mb-1.5" },
            h(isBt ? Bluetooth : Wifi, { className: `w-4 h-4 ${active ? "text-emerald-400" : "text-slate-500"}` }),
            h("span", { className: "text-[10px] px-1.5 py-0.5 rounded bg-black/50 border border-white/10 text-amber-300" }, `${b.freqGHz} GHz`)
          ),
          h("div", { className: "text-xs font-bold leading-snug" }, b.name),
          h("div", { className: "text-[10px] text-slate-400 mt-1" }, b.freqRange)
        );
      })
    ),

    // Main 2-column Interactive Controls + Live Readouts
    h(
      "div",
      { className: "grid grid-cols-1 lg:grid-cols-12 gap-5" },
      // Controls
      h(
        "div",
        { className: "lg:col-span-5 rounded-2xl border border-zinc-800 bg-zinc-950/90 p-5 space-y-4" },
        h(
          "div",
          { className: "flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider border-b border-zinc-800 pb-2.5" },
          h(Sliders, { className: "w-4 h-4" }),
          h("span", null, "Parametry Budowanej Sieci Lokalnej")
        ),
        // Distance slider
        h(
          "div",
          { className: "space-y-1.5" },
          h(
            "div",
            { className: "flex justify-between text-xs" },
            h("span", { className: "text-slate-300" }, "Dystans od nadajnika / routera (r)"),
            h("span", { className: "text-emerald-400 font-bold" }, `${distanceM.toFixed(2)} m`)
          ),
          h("input", {
            type: "range",
            min: "0.1",
            max: "10",
            step: "0.1",
            value: distanceM,
            onChange: (e) => setDistanceM(parseFloat(e.target.value)),
            className: "w-full accent-emerald-400 cursor-pointer"
          }),
          h("div", { className: "flex justify-between text-[10px] text-slate-500" }, h("span", null, "0.1 m (przy ciele)"), h("span", null, "2 m (biurko)"), h("span", null, "10 m (pokój obok)"))
        ),
        // EIRP power slider
        h(
          "div",
          { className: "space-y-1.5" },
          h(
            "div",
            { className: "flex justify-between text-xs" },
            h("span", { className: "text-slate-300" }, "Moc wypromieniowana EIRP (P)"),
            h("span", { className: "text-amber-300 font-bold" }, `${eirpDbm} dBm (${metrics.pMwSingle.toFixed(1)} mW)`)
          ),
          h("input", {
            type: "range",
            min: "0",
            max: "26",
            step: "1",
            value: eirpDbm,
            onChange: (e) => setEirpDbm(parseInt(e.target.value, 10)),
            className: "w-full accent-amber-400 cursor-pointer"
          }),
          h("div", { className: "flex justify-between text-[10px] text-slate-500" }, h("span", null, "0 dBm (1 mW BLE)"), h("span", null, "20 dBm (100 mW EU)"), h("span", null, "26 dBm (400 mW)"))
        ),
        // Active devices
        h(
          "div",
          { className: "space-y-1.5" },
          h(
            "div",
            { className: "flex justify-between text-xs" },
            h("span", { className: "text-slate-300" }, "Liczba aktywnych węzłów Wi-Fi/BT w lokalu"),
            h("span", { className: "text-cyan-300 font-bold" }, `${activeNodes} urz.`)
          ),
          h("input", {
            type: "range",
            min: "1",
            max: "32",
            step: "1",
            value: activeNodes,
            onChange: (e) => setActiveNodes(parseInt(e.target.value, 10)),
            className: "w-full accent-cyan-400 cursor-pointer"
          })
        ),
        // Duty cycle
        h(
          "div",
          { className: "space-y-1.5" },
          h(
            "div",
            { className: "flex justify-between text-xs" },
            h("span", { className: "text-slate-300" }, "Wypełnienie transmisji (Duty Cycle)"),
            h("span", { className: "text-indigo-300 font-bold" }, `${dutyCyclePct}%`)
          ),
          h("input", {
            type: "range",
            min: "2",
            max: "100",
            step: "2",
            value: dutyCyclePct,
            onChange: (e) => setDutyCyclePct(parseInt(e.target.value, 10)),
            className: "w-full accent-indigo-400 cursor-pointer"
          })
        ),
        // Wall attenuation
        h(
          "div",
          { className: "space-y-1.5" },
          h(
            "div",
            { className: "flex justify-between text-xs" },
            h("span", { className: "text-slate-300" }, "Przegrody / tłumienie ścian"),
            h("span", { className: "text-slate-200 font-bold" }, `-${wallAttenDb} dB`)
          ),
          h("input", {
            type: "range",
            min: "0",
            max: "24",
            step: "3",
            value: wallAttenDb,
            onChange: (e) => setWallAttenDb(parseInt(e.target.value, 10)),
            className: "w-full accent-slate-400 cursor-pointer"
          }),
          h("div", { className: "flex justify-between text-[10px] text-slate-500" }, h("span", null, "0 dB (ten sam pokój)"), h("span", null, "9 dB (cegła)"), h("span", null, "24 dB (żelbet)"))
        )
      ),

      // Metrics + Calm Spectrum Readout
      h(
        "div",
        { className: "lg:col-span-7 space-y-4" },
        // 4 KPI Readout Boxes
        h(
          "div",
          { className: "grid grid-cols-2 sm:grid-cols-4 gap-3" },
          h(
            "div",
            { className: "rounded-xl border border-emerald-500/30 bg-zinc-950 p-3.5" },
            h("div", { className: "text-[10px] text-slate-400 uppercase" }, "Pole E (szczyt)"),
            h("div", { className: "text-lg font-black text-emerald-400 mt-1" }, `${metrics.ePeakVm.toFixed(3)} V/m`),
            h("div", { className: "text-[10px] text-slate-500 mt-0.5" }, `Norma PL/ICNIRP: ${band.icnirpE} V/m`)
          ),
          h(
            "div",
            { className: "rounded-xl border border-cyan-500/30 bg-zinc-950 p-3.5" },
            h("div", { className: "text-[10px] text-slate-400 uppercase" }, "Pole E (średnie)"),
            h("div", { className: "text-lg font-black text-cyan-300 mt-1" }, `${metrics.eAvgVm.toFixed(3)} V/m`),
            h("div", { className: "text-[10px] text-slate-500 mt-0.5" }, `Przy ${dutyCyclePct}% duty cycle`)
          ),
          h(
            "div",
            { className: "rounded-xl border border-amber-500/30 bg-zinc-950 p-3.5" },
            h("div", { className: "text-[10px] text-slate-400 uppercase" }, "Gęstość mocy S"),
            h("div", { className: "text-lg font-black text-amber-300 mt-1" }, metrics.sUwM2 >= 1000 ? `${metrics.sMwM2.toFixed(2)} mW/m²` : `${metrics.sUwM2.toFixed(1)} µW/m²`),
            h("div", { className: "text-[10px] text-slate-500 mt-0.5" }, `Limit: 10 000 mW/m²`)
          ),
          h(
            "div",
            { className: "rounded-xl border border-indigo-500/30 bg-zinc-950 p-3.5" },
            h("div", { className: "text-[10px] text-slate-400 uppercase" }, "% Normy ICNIRP"),
            h("div", { className: "text-lg font-black text-indigo-300 mt-1" }, `${metrics.icnirpPctE.toFixed(2)}%`),
            h("div", { className: "text-[10px] text-slate-500 mt-0.5" }, `λ = ${band.wavelengthCm} cm`)
          )
        ),

        // Calm Non-Strobing Tactical Waveform Oscilloscope
        h(
          "div",
          { className: "rounded-2xl border border-zinc-800 bg-[#050907] p-4" },
          h(
            "div",
            { className: "flex items-center justify-between text-[11px] text-emerald-400 mb-2" },
            h("span", { className: "font-bold uppercase tracking-wider" }, `OSCYLOSKOP WIDMA RF • ${band.name}`),
            h("span", { className: "text-slate-400" }, `Spadek natężenia ∝ 1/r² (prawo odwrotności kwadratu odległości)`)
          ),
          h(
            "svg",
            { viewBox: "0 0 560 96", className: "w-full h-24 rounded-lg bg-[#030605] border border-emerald-500/20" },
            h("line", { x1: "0", y1: "48", x2: "560", y2: "48", stroke: "rgba(16,185,129,0.22)", strokeDasharray: "4 4" }),
            h("line", { x1: "0", y1: "24", x2: "560", y2: "24", stroke: "rgba(16,185,129,0.10)" }),
            h("line", { x1: "0", y1: "72", x2: "560", y2: "72", stroke: "rgba(16,185,129,0.10)" }),
            h("polyline", {
              fill: "none",
              stroke: "#34d399",
              strokeWidth: "2.2",
              points: metrics.wavePath
            })
          ),
          h("p", { className: "text-xs text-slate-300 font-sans mt-2.5 leading-relaxed" }, `${band.penetration}. ${band.notes}`)
        ),

        // Health & Safe LAN Engineering Checklist
        h(
          "div",
          { className: "rounded-2xl border border-emerald-500/25 bg-zinc-950/90 p-5 space-y-3" },
          h(
            "div",
            { className: "flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider" },
            h(HeartPulse, { className: "w-4 h-4" }),
            h("span", null, "Wpływ na Zdrowie & Zasady Budowania Bezpiecznych Sieci Lokalnych (Wi-Fi / Bluetooth)")
          ),
          h(
            "div",
            { className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-sans text-slate-300" },
            [
              {
                title: "1. Dystans r daje największy zysk (1/r²)",
                body: "Odsunięcie routera z 0.5 m na 2.0 m zmniejsza gęstość mocy fali aż 16-krotnie bez utraty jakości pracy sieci."
              },
              {
                title: "2. Kabel Ethernet dla stanowisk stałych",
                body: "Komputery stacjonarne, rejestratory i telewizory podłącz przewodem RJ-45 — radykalnie spada ciągły duty cycle Wi-Fi."
              },
              {
                title: "3. Regulacja mocy TX zamiast „100%”",
                body: "W małych pomieszczeniach obniż moc nadajnika AP z 20 dBm (100 mW) do 12–14 dBm (15–25 mW) — mniejsze zakłócenia i pole E."
              },
              {
                title: "4. Bluetooth LE & słuchawki",
                body: "BT 5.x LE nadaje z mocą ~2.5 mW (40x mniej niż Wi-Fi), ale przy długich rozmowach używaj trybu głośnomówiącego lub słuchawek przewodowych."
              },
              {
                title: "5. Skutek termiczny vs higiena snu",
                body: "Fale Wi-Fi/BT są niejonizujące (nie uszkadzają DNA). Głównym efektem potwierdzonym naukowo w wysokich dawkach jest efekt termiczny; przy niskich dawkach zaleca się nie stawiać AP przy wezgłowiu łóżka i wyłączać nieużywane sieci w nocy."
              },
              {
                title: "6. Mniej zbędnych sieci SSID i Mesh przewodowy",
                body: "Każdy aktywny SSID wysyła ramki beacon 10 razy/s. W sieciach Mesh łącz punkty dostępowe kablem zamiast bezprzewodowego backhaulu."
              }
            ].map((item) =>
              h(
                "div",
                { key: item.title, className: "p-3 rounded-xl bg-black/50 border border-zinc-800/90" },
                h("div", { className: "font-bold text-emerald-300 mb-1 flex items-center gap-1.5" }, h(CheckCircle2, { className: "w-3.5 h-3.5 shrink-0" }), item.title),
                h("p", { className: "text-[11px] text-slate-400 leading-relaxed" }, item.body)
              )
            )
          )
        )
      )
    )
  );
};
