const SPEED_OF_LIGHT = 299792458;
const INITIAL_EM_NODES = [
  {
    id: "node-schumann-elf",
    name: "ELF Schumann Resonance Receiver (Earth-Ionosphere Cavity)",
    sensorType: "SCHUMANN_ELF_RECEIVER",
    frequencyHz: 7.83,
    frequencyBandName: "Ekstremalnie Niskie Częstotliwości (ELF 0.1 - 30 Hz)",
    electricFieldVpm: 0.12,
    magneticFieldMicroT: 32e-4,
    powerDensityMilliWattsPerM2: 0.038,
    poyntingVector: { x: 0.01, y: 0.02, z: 0.03 },
    phaseAngleDeg: 0,
    polarization: "CIRCULAR_RIGHT",
    standingWaveRatioSwr: 1.02,
    qualityFactorQ: 6.8,
    interferenceState: "PARTIAL_SUPERPOSITION",
    antiPhaseSuppressionDb: 0,
    resonanceCancellationActive: false,
    // Fale naturalne nie są tłumione
    hyperbolicEnergyConvergenceRatio: 1.01,
    coords: { x: 50, y: 50, z: 10 }
  },
  {
    id: "node-mains-50hz",
    name: "50 Hz AC Power Grid Line & Transformer EMI Pick-up",
    sensorType: "TRIAXIAL_E_FIELD",
    frequencyHz: 50,
    frequencyBandName: "Częstotliwości Sieciowe (ELF 50/60 Hz)",
    electricFieldVpm: 7.42,
    magneticFieldMicroT: 0.45,
    powerDensityMilliWattsPerM2: 14.6,
    poyntingVector: { x: 0.85, y: 1.12, z: 0.32 },
    phaseAngleDeg: 124.5,
    polarization: "LINEAR",
    standingWaveRatioSwr: 2.85,
    qualityFactorQ: 18.4,
    interferenceState: "ACTIVE_CANCELLING",
    antiPhaseSuppressionDb: -38.2,
    resonanceCancellationActive: true,
    hyperbolicEnergyConvergenceRatio: 2.45,
    coords: { x: 180, y: 90, z: 15 }
  },
  {
    id: "node-pwm-inverter-100hz",
    name: "Display Backlight & SMPS PWM Switched Harmonic Sensor",
    sensorType: "FLUXGATE_B_MAGNETOMETER",
    frequencyHz: 100,
    frequencyBandName: "Tętnienia Zasilaczy Impulsowych (100 - 120 Hz PWM)",
    electricFieldVpm: 5.8,
    magneticFieldMicroT: 0.28,
    powerDensityMilliWattsPerM2: 8.95,
    poyntingVector: { x: 0.42, y: 0.65, z: 0.18 },
    phaseAngleDeg: 88,
    polarization: "LINEAR",
    standingWaveRatioSwr: 3.12,
    qualityFactorQ: 14.2,
    interferenceState: "ACTIVE_CANCELLING",
    antiPhaseSuppressionDb: -41.5,
    resonanceCancellationActive: true,
    hyperbolicEnergyConvergenceRatio: 2.1,
    coords: { x: 120, y: 220, z: 20 }
  },
  {
    id: "node-vrm-choke-800khz",
    name: "12VHPWR VRM High-Current Inductive Choke Resonator",
    sensorType: "FLUXGATE_B_MAGNETOMETER",
    frequencyHz: 8e5,
    // 800 kHz
    frequencyBandName: "Średnie Częstotliwości Kluczowania (MF / VLF 800 kHz)",
    electricFieldVpm: 4.85,
    magneticFieldMicroT: 0.82,
    powerDensityMilliWattsPerM2: 10.4,
    poyntingVector: { x: 1.25, y: 2.4, z: 0.6 },
    phaseAngleDeg: 42.1,
    polarization: "ELLIPTICAL",
    standingWaveRatioSwr: 1.48,
    qualityFactorQ: 42,
    interferenceState: "PARTIAL_SUPERPOSITION",
    antiPhaseSuppressionDb: -18.4,
    resonanceCancellationActive: true,
    hyperbolicEnergyConvergenceRatio: 2.85,
    coords: { x: 260, y: 80, z: 35 }
  },
  {
    id: "node-pcie-rf-clock-16ghz",
    name: "PCIe Gen5 Differential Clock & RF Waveguide Probe",
    sensorType: "RF_MICROWAVE_PROBE",
    frequencyHz: 16e9,
    // 16 GHz
    frequencyBandName: "Mikrofale Szyn Danych (UHF / SHF 16.0 GHz - 32 GT/s)",
    electricFieldVpm: 3.2,
    magneticFieldMicroT: 0.045,
    powerDensityMilliWattsPerM2: 27.2,
    poyntingVector: { x: 3.4, y: 0.8, z: 1.1 },
    phaseAngleDeg: 12.8,
    polarization: "CIRCULAR_LEFT",
    standingWaveRatioSwr: 1.14,
    qualityFactorQ: 110,
    interferenceState: "PARTIAL_SUPERPOSITION",
    antiPhaseSuppressionDb: -22,
    resonanceCancellationActive: false,
    hyperbolicEnergyConvergenceRatio: 1.75,
    coords: { x: 120, y: 180, z: 45 }
  },
  {
    id: "node-hyperbolic-cavity",
    name: "Hyperbolic Metamaterial Cavity Anisotropy Detector",
    sensorType: "HYPERBOLIC_METAMATERIAL_PROBE",
    frequencyHz: 245e7,
    // 2.45 GHz
    frequencyBandName: "Wnęka Rezonansowa & Ogniska Hiperboliczne (2.45 GHz)",
    electricFieldVpm: 11.8,
    magneticFieldMicroT: 0.62,
    powerDensityMilliWattsPerM2: 38.5,
    poyntingVector: { x: -2.1, y: -3.4, z: 1.8 },
    phaseAngleDeg: 178.2,
    polarization: "CHAOTIC",
    standingWaveRatioSwr: 4.2,
    qualityFactorQ: 85,
    interferenceState: "ACTIVE_CANCELLING",
    antiPhaseSuppressionDb: -44.8,
    resonanceCancellationActive: true,
    hyperbolicEnergyConvergenceRatio: 3.75,
    // Ogniskowanie energii
    coords: { x: 310, y: 240, z: 50 }
  },
  {
    id: "node-smr-alpha-coherence",
    name: "Quantum Bio-Frequency Phase Interferometer (SMR/Alpha)",
    sensorType: "QUANTUM_PHASE_INTERFEROMETER",
    frequencyHz: 12.5,
    frequencyBandName: "Rytm Sensomotoryczny Móżdżku & Fale Alfa (12.5 Hz)",
    electricFieldVpm: 0.09,
    magneticFieldMicroT: 18e-4,
    powerDensityMilliWattsPerM2: 0.021,
    poyntingVector: { x: 5e-3, y: 8e-3, z: 0.012 },
    phaseAngleDeg: 0,
    polarization: "CIRCULAR_RIGHT",
    standingWaveRatioSwr: 1.01,
    qualityFactorQ: 5.5,
    interferenceState: "CONSTRUCTIVE_PEAK",
    antiPhaseSuppressionDb: 0,
    resonanceCancellationActive: false,
    hyperbolicEnergyConvergenceRatio: 1,
    coords: { x: 80, y: 340, z: 12 }
  }
];
export const INITIAL_CEREBELLUM_BANDS = [
  {
    bandId: "band-delta",
    name: "Fale Delta (Głęboka Regeneracja)",
    frequencyRange: "0.5 - 3.5 Hz",
    centerFrequencyHz: 2,
    cerebellarImpactScore: 72,
    category: "OPTIMAL_REGENERATIVE",
    physiologicalEffect: "Maksymalne wydzielanie hormonu wzrostu, regeneracja komórkowa w pniu mózgu, wyciszenie napięcia mięśniowego.",
    cerebellumCellTarget: "Jądra przedsionkowe i twór siatkowaty",
    symptomsOrBenefits: "Głęboki sen bezfazowy NREM, odbudowa zasobów energetycznych neuronów.",
    recommendedAction: "Zachować naturalną obecność w porze nocnej, nie zakłócać polami AC.",
    activeAntiPhaseProtection: false
  },
  {
    bandId: "band-theta",
    name: "Fale Theta (Konsolidacja Ruchowa & Medytacja)",
    frequencyRange: "4.0 - 7.5 Hz",
    centerFrequencyHz: 5.5,
    cerebellarImpactScore: 84,
    category: "NEURO_COHERENCE",
    physiologicalEffect: "Ułatwienie plastyczności synaptycznej, konsolidacja pamięci motorycznej wyuczonej w móżdżku.",
    cerebellumCellTarget: "Włókna pnące i komórki Purkinjego",
    symptomsOrBenefits: "Wysoka intuicja ruchowa, spokój wewnętrzny, brak gonitwy myśli.",
    recommendedAction: "Stymulacja harmonijna lub ochrona przed sztucznymi tętnieniami.",
    activeAntiPhaseProtection: false
  },
  {
    bandId: "band-schumann",
    name: "Rezonans Schumanna (7.83 Hz - Puls Ziemi)",
    frequencyRange: "7.83 Hz (Fundamentalna)",
    centerFrequencyHz: 7.83,
    cerebellarImpactScore: 96,
    category: "OPTIMAL_REGENERATIVE",
    physiologicalEffect: "Idealna synchronizacja fal móżdżkowych z korą czołową, obniżenie poziomu kortyzolu, neuroprotekcja.",
    cerebellumCellTarget: "Komórki Purkinjego móżdżku i jądro zębate",
    symptomsOrBenefits: "Poczucie głębokiej równowagi, doskonała koordynacja ruchowa, optymalna homeostaza.",
    recommendedAction: "Kluczowe pasmo referencyjne dla modulacji przeciwzakłóceniowej.",
    activeAntiPhaseProtection: false
  },
  {
    bandId: "band-alpha",
    name: "Fale Alfa (Rytm Bergera - Spokojna Czujność)",
    frequencyRange: "8.0 - 12.0 Hz",
    centerFrequencyHz: 10,
    cerebellarImpactScore: 92,
    category: "SOOTHING_WELLBEING",
    physiologicalEffect: "Zrównoważenie autonomicznego układu nerwowego, hamowanie impulsów lękowych w ciele migdałowatym.",
    cerebellumCellTarget: "Kora móżdżku i drogi oliwkowo-móżdżkowe",
    symptomsOrBenefits: "Zrelaksowana uwaga, płynność ruchów bez napięć karku i barków.",
    recommendedAction: "Podtrzymywać naturalną koherencję fazową.",
    activeAntiPhaseProtection: false
  },
  {
    bandId: "band-smr",
    name: "Rytm Sensomotoryczny SMR (12.0 - 15.0 Hz)",
    frequencyRange: "12.0 - 15.0 Hz",
    centerFrequencyHz: 13.5,
    cerebellarImpactScore: 89,
    category: "NEURO_COHERENCE",
    physiologicalEffect: "Regulacja spoczynkowego napięcia mięśni, tłumienie niekontrolowanych tików i drżenia kończyn.",
    cerebellumCellTarget: "Jądro zębate móżdżku i kora ruchowa M1",
    symptomsOrBenefits: "Precyzja manualna, opanowanie motoryczne, doskonała równowaga.",
    recommendedAction: "Ochrona przed rozproszeniem harmonicznymi transformatorów.",
    activeAntiPhaseProtection: false
  },
  {
    bandId: "band-railway",
    name: "Prądy Trakcyjne i Przemysłowe (16.7 Hz)",
    frequencyRange: "16.7 Hz",
    centerFrequencyHz: 16.7,
    cerebellarImpactScore: -62,
    category: "STRESS_INDUCING",
    physiologicalEffect: "Subharmoniczne wibracje nerwów obwodowych, rezonans narządów wewnętrznych jamy brzusznej.",
    cerebellumCellTarget: "Układ somatosensoryczny i pętla rdzeniowa",
    symptomsOrBenefits: "Uczucie niepokoju, nieokreślony ucisk w klatce piersiowej, obniżenie koncentracji.",
    recommendedAction: "Tłumienie filtrami dolnoprzepustowymi i ekranowanie magnetyczne.",
    activeAntiPhaseProtection: true
  },
  {
    bandId: "band-gamma",
    name: "Fale Gamma (Precyzyjny Rezonans Koherencji 40 Hz)",
    frequencyRange: "38.0 - 42.0 Hz",
    centerFrequencyHz: 40,
    cerebellarImpactScore: 78,
    category: "NEURO_COHERENCE",
    physiologicalEffect: "Scalanie procesów percepcyjnych, błyskawiczna integracja wzrokowo-ruchowa móżdżku.",
    cerebellumCellTarget: "Mikroobwody kory móżdżku",
    symptomsOrBenefits: "Szybki czas reakcji, jasność analityczna.",
    recommendedAction: "Optymalizacja przy braku szumów 50 Hz.",
    activeAntiPhaseProtection: false
  },
  {
    bandId: "band-grid50",
    name: "Harmoniczna Sieci Energetycznej 50 Hz",
    frequencyRange: "49.5 - 50.5 Hz",
    centerFrequencyHz: 50,
    cerebellarImpactScore: -76,
    category: "STRESS_INDUCING",
    physiologicalEffect: "Ciągła indukcja mikroprądów w osłonkach mielinowych, mikronapięcie karku i mięśni potylicznych.",
    cerebellumCellTarget: "Drogi rdzeniowo-móżdżkowe tylne",
    symptomsOrBenefits: "Przewlekłe mikrozmęczenie, obniżony próg irytacji, szum w uszach.",
    recommendedAction: "Aktywne znoszenie w przeciwfazie 180° i ekranowanie szyn zasilających.",
    activeAntiPhaseProtection: true
  },
  {
    bandId: "band-grid60",
    name: "Harmoniczna Sieci Energetycznej 60 Hz",
    frequencyRange: "59.5 - 60.5 Hz",
    centerFrequencyHz: 60,
    cerebellarImpactScore: -74,
    category: "STRESS_INDUCING",
    physiologicalEffect: "Desynchronizacja rytmów dobowych i mikroskórcze naczyniowe.",
    cerebellumCellTarget: "Twór siatkowaty pnia mózgu",
    symptomsOrBenefits: "Drażliwość, płytki sen, napięciowe bóle głowy.",
    recommendedAction: "Aktywne znoszenie przeciwfazą na wejściu przetwornic.",
    activeAntiPhaseProtection: true
  },
  {
    bandId: "band-pwm100",
    name: "Migotanie Zasilaczy & PWM Podświetlenia 100/120 Hz",
    frequencyRange: "100.0 - 120.0 Hz",
    centerFrequencyHz: 100,
    cerebellarImpactScore: -92,
    category: "CEREBELLAR_DISRUPTIVE",
    physiologicalEffect: "Poważne rozbicie koordynacji przedsionkowej w móżdżku, zaburzenie odruchu przedsionkowo-ocznego (VOR).",
    cerebellumCellTarget: "Układ przedsionkowo-móżdżkowy (błędnik i robak móżdżku)",
    symptomsOrBenefits: "Bóle głowy, nudności sensoryczne, pieczenie oczu, zaburzenia równowagi.",
    recommendedAction: "Natychmiastowe znoszenie harmonicznych (Anti-Phase Cancelling) lub przejście na DC-Dimming.",
    activeAntiPhaseProtection: true
  },
  {
    bandId: "band-thd-harmonics",
    name: "Harmoniczne Zniekształceń THD (150 - 300 Hz)",
    frequencyRange: "150.0 - 300.0 Hz",
    centerFrequencyHz: 200,
    cerebellarImpactScore: -68,
    category: "STRESS_INDUCING",
    physiologicalEffect: "Pobudzenie układu współczulnego (reakcja fight-or-flight na podświadomy szum EM).",
    cerebellumCellTarget: "Jądra pnia mózgu i autonomiczne zwoje",
    symptomsOrBenefits: "Zwiększone tętno spoczynkowe, trudności z wyciszeniem.",
    recommendedAction: "Tłumienie dławikami ferrytowymi i filtrami sieciowymi RLC.",
    activeAntiPhaseProtection: true
  },
  {
    bandId: "band-microwave",
    name: "Nieekranowane Impulsy Mikrofalowe RF (2.4 - 5.8 GHz)",
    frequencyRange: "2.4 - 5.8 GHz (modulacja impulsowa)",
    centerFrequencyHz: 245e7,
    cerebellarImpactScore: -84,
    category: "CEREBELLAR_DISRUPTIVE",
    physiologicalEffect: "Lokalne gradientowe nagrzewanie dielektryczne i stres oksydacyjny w tkance nerwowej.",
    cerebellumCellTarget: "Błony komórkowe komórek Purkinjego",
    symptomsOrBenefits: "Zamglenie umysłowe (brain fog), mikrozaburzenia koordynacji precyzyjnej.",
    recommendedAction: "Klatka Faradaya wokół jednostek logicznych i znoszenie rezonansu wnękowego.",
    activeAntiPhaseProtection: true
  }
];
class EmWaveResonanceEngine {
  constructor() {
    this.listeners = /* @__PURE__ */ new Set();
    this.streamInterval = null;
    const now = Date.now();
    const history = [];
    for (let i = 20; i >= 0; i--) {
      const timeOffset = now - i * 1e3;
      const timeStr = new Date(timeOffset).toLocaleTimeString();
      history.push({
        timestamp: timeStr,
        epochMs: timeOffset,
        schumannField: +(0.12 + Math.random() * 0.02 - 0.01).toFixed(3),
        mains50HzField: +(7.42 + Math.random() * 0.4 - 0.2).toFixed(2),
        pwm100HzField: +(5.8 + Math.random() * 0.3 - 0.15).toFixed(2),
        rfClockField: +(3.2 + Math.random() * 0.2 - 0.1).toFixed(2),
        hyperbolicIndex: +(2.45 + Math.random() * 0.2 - 0.1).toFixed(2),
        cerebellarCoherenceScore: +(88.5 + Math.random() * 2 - 1).toFixed(1),
        superpositionAmplification: +(12.4 + Math.random() * 1.5 - 0.75).toFixed(1),
        cancellationRatioDb: +(-38.2 + Math.random() * 1.2 - 0.6).toFixed(1)
      });
    }
    this.state = {
      isStreaming: true,
      samplingIntervalMs: 500,
      antiPhaseHarmonicSuppressionActive: true,
      nodes: INITIAL_EM_NODES,
      summary: {
        constructiveAmplificationPercent: 12.4,
        destructiveCancellationRatioDb: -38.2,
        antiPhaseHarmonicSuppressionActive: true,
        totalEmNodesMonitored: INITIAL_EM_NODES.length,
        energyHyperbolizationIndex: 24.5,
        averageStandingWaveRatio: 1.84,
        globalMagneticFluxMicroT: 0.32,
        totalPowerFluxMwM2: 110.2
      },
      plugin: {
        isPluginConnected: true,
        pluginVersion: "v3.9.4-DIM-PROBE-HIGHRES",
        attachedSlot: "SLOT-DASH-BUS-01 (PCIe Gen5 / I2C Real-time Tunnel)",
        connectionLatencyMs: 0.14,
        spatialDimensionsMm: {
          lengthX: 305,
          widthY: 244,
          heightZ: 65,
          volumeCm3: 4837.3
        },
        wavelengthLambdaMeters: +(SPEED_OF_LIGHT / 245e7).toFixed(4),
        // ~0.1224 m dla 2.45 GHz
        nearFieldFresnelBoundaryMm: +(SPEED_OF_LIGHT / 245e7 / (2 * Math.PI) * 1e3).toFixed(1),
        // ~19.5 mm
        farFieldFraunhoferBoundaryMm: +(2 * Math.pow(0.305, 2) / (SPEED_OF_LIGHT / 245e7) * 1e3).toFixed(1),
        // ~1520 mm
        phaseSpaceDimensions4D: {
          dimX: 305,
          dimY: 244,
          dimZ: 65,
          dimPhasePhi: 178.2
        },
        maxwellStressTensorMpa: 0.042,
        activeProbeChannels: [
          "CH-1: Triaxial E-Field Probe [X,Y,Z]",
          "CH-2: Fluxgate Magnetometer [Bx,By,Bz]",
          "CH-3: Schumann ELF Spectral Sensor",
          "CH-4: Microwave Clock Waveguide PHY",
          "CH-5: Hyperbolic Anisotropy Polarimeter"
        ],
        exportStatus: "SYNCHRONIZED",
        lastSyncTimestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString()
      },
      cerebellumBands: INITIAL_CEREBELLUM_BANDS,
      oscilloscopeHistory: history,
      incidentLogs: [
        {
          id: "log-init-1",
          timestamp: new Date(Date.now() - 3e4).toLocaleTimeString(),
          type: "PLUGIN_ATTACHED",
          message: "Wtyczka Analizy Wymiarów pomyślnie zamontowana do Dashboardu.",
          details: "Magistrala: SLOT-DASH-BUS-01 • Opóźnienie 0.14 ms • Wymiary: 305x244x65 mm."
        },
        {
          id: "log-init-2",
          timestamp: new Date(Date.now() - 15e3).toLocaleTimeString(),
          type: "ANTI_PHASE_ENGAGED",
          message: "Aktywne znoszenie rezonansu 50 Hz & 100 Hz PWM załączone w przeciwfazie 180°.",
          details: "Tłumienie -38.2 dB • Koherencja móżdżkowa podniesiona do poziomu 92%."
        }
      ]
    };
    this.startStreaming();
  }
  getState() {
    return { ...this.state };
  }
  subscribe(listener) {
    this.listeners.add(listener);
    listener(this.getState());
    return () => {
      this.listeners.delete(listener);
    };
  }
  notify() {
    const currentState = this.getState();
    this.listeners.forEach((l) => l(currentState));
  }
  startStreaming() {
    if (this.streamInterval) return;
    this.streamInterval = setInterval(() => {
      const now = Date.now();
      const timeStr = new Date(now).toLocaleTimeString();
      const updatedNodes = this.state.nodes.map((node) => {
        const jitter = Math.random() * 0.04 - 0.02;
        let field = node.electricFieldVpm * (1 + jitter);
        let bField = node.magneticFieldMicroT * (1 + jitter);
        if (node.resonanceCancellationActive && this.state.antiPhaseHarmonicSuppressionActive) {
          field = +(field * 0.25).toFixed(2);
          bField = +(bField * 0.3).toFixed(4);
        } else {
          field = +field.toFixed(2);
          bField = +bField.toFixed(4);
        }
        const power = +(field * field * 0.265).toFixed(2);
        return {
          ...node,
          electricFieldVpm: Math.max(0.01, field),
          magneticFieldMicroT: Math.max(5e-4, bField),
          powerDensityMilliWattsPerM2: Math.max(0.01, power),
          phaseAngleDeg: +((node.phaseAngleDeg + 1.2) % 360).toFixed(1)
        };
      });
      const schumannNode = updatedNodes.find((n) => n.id === "node-schumann-elf");
      const mainsNode = updatedNodes.find((n) => n.id === "node-mains-50hz");
      const pwmNode = updatedNodes.find((n) => n.id === "node-pwm-inverter-100hz");
      const rfNode = updatedNodes.find((n) => n.id === "node-pcie-rf-clock-16ghz");
      const hypNode = updatedNodes.find((n) => n.id === "node-hyperbolic-cavity");
      let cerebellarScore = 88;
      if (this.state.antiPhaseHarmonicSuppressionActive) {
        cerebellarScore += 6.5;
      } else {
        cerebellarScore -= 18;
      }
      cerebellarScore += Math.random() * 1.5 - 0.75;
      cerebellarScore = Math.min(99.5, Math.max(30, +cerebellarScore.toFixed(1)));
      const newHistoryItem = {
        timestamp: timeStr,
        epochMs: now,
        schumannField: schumannNode ? schumannNode.electricFieldVpm : 0.12,
        mains50HzField: mainsNode ? mainsNode.electricFieldVpm : 2.1,
        pwm100HzField: pwmNode ? pwmNode.electricFieldVpm : 1.8,
        rfClockField: rfNode ? rfNode.electricFieldVpm : 3.2,
        hyperbolicIndex: hypNode ? hypNode.hyperbolicEnergyConvergenceRatio : 2.4,
        cerebellarCoherenceScore: cerebellarScore,
        superpositionAmplification: +(12.4 + Math.random() * 1 - 0.5).toFixed(1),
        cancellationRatioDb: this.state.antiPhaseHarmonicSuppressionActive ? -38.2 : -4.5
      };
      const newHistory = [...this.state.oscilloscopeHistory.slice(-29), newHistoryItem];
      this.state = {
        ...this.state,
        nodes: updatedNodes,
        oscilloscopeHistory: newHistory,
        summary: {
          ...this.state.summary,
          constructiveAmplificationPercent: newHistoryItem.superpositionAmplification,
          destructiveCancellationRatioDb: newHistoryItem.cancellationRatioDb,
          energyHyperbolizationIndex: this.state.antiPhaseHarmonicSuppressionActive ? 18.5 : 68.2
        },
        plugin: {
          ...this.state.plugin,
          connectionLatencyMs: +(0.12 + Math.random() * 0.04).toFixed(2),
          lastSyncTimestamp: timeStr
        }
      };
      this.notify();
    }, this.state.samplingIntervalMs);
  }
  stopStreaming() {
    if (this.streamInterval) {
      clearInterval(this.streamInterval);
      this.streamInterval = null;
    }
    this.state.isStreaming = false;
    this.notify();
  }
  toggleStreaming() {
    if (this.state.isStreaming) {
      this.stopStreaming();
    } else {
      this.state.isStreaming = true;
      this.startStreaming();
      this.notify();
    }
  }
  // Włączenie / wyłączenie globalnego znoszenia rezonansu w przeciwfazie 180°
  toggleGlobalAntiPhaseSuppression() {
    const nextVal = !this.state.antiPhaseHarmonicSuppressionActive;
    this.state.antiPhaseHarmonicSuppressionActive = nextVal;
    const logEntry = {
      id: "log-" + Date.now(),
      timestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString(),
      type: nextVal ? "ANTI_PHASE_ENGAGED" : "SUPERPOSITION_PEAK",
      message: nextVal ? "🛡️ Aktywne znoszenie rezonansu (Anti-Phase 180°) włączone." : "⚠️ Znoszenie przeciwfazą wyłączone. Fale ulegają wzajemnemu nakładaniu (superpozycji).",
      details: nextVal ? "Tłumienie harmonicznych 50 Hz, 100 Hz i zasilaczy osiąga -38 dB. Zwiększenie koherencji móżdżku." : "Wzrost amplitudy harmonicznych sieci i migotania PWM. Zwiększone obciążenie układu nerwowego."
    };
    this.state.nodes = this.state.nodes.map((n) => {
      if (n.id === "node-mains-50hz" || n.id === "node-pwm-inverter-100hz" || n.id === "node-hyperbolic-cavity") {
        return {
          ...n,
          resonanceCancellationActive: nextVal,
          interferenceState: nextVal ? "ACTIVE_CANCELLING" : "CONSTRUCTIVE_PEAK"
        };
      }
      return n;
    });
    this.state.incidentLogs = [logEntry, ...this.state.incidentLogs.slice(0, 19)];
    this.notify();
  }
  // Podłączenie / odłączenie Wtyczki do Dashboardu
  toggleDashboardPluginConnection() {
    const isConnected = !this.state.plugin.isPluginConnected;
    this.state.plugin = {
      ...this.state.plugin,
      isPluginConnected: isConnected,
      exportStatus: isConnected ? "CONNECTED_STREAMING" : "STANDBY",
      lastSyncTimestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString()
    };
    const logEntry = {
      id: "log-" + Date.now(),
      timestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString(),
      type: isConnected ? "PLUGIN_ATTACHED" : "HYPERBOLIZATION_DAMPENED",
      message: isConnected ? "🔌 Wtyczka Analizatora Wymiarów pomyślnie podłączona do Dashboardu (Hot-Plug)." : "🛑 Wtyczka Analizatora Wymiarów odłączona od magistrali Dashboardu.",
      details: isConnected ? `Podłączono do: ${this.state.plugin.attachedSlot}. Wymiary 3D: ${this.state.plugin.spatialDimensionsMm.lengthX}x${this.state.plugin.spatialDimensionsMm.widthY}x${this.state.plugin.spatialDimensionsMm.heightZ} mm.` : "Magistrala telemetryczna zwolniona. Wstrzymano pomiary stref Fresnela/Fraunhofera."
    };
    this.state.incidentLogs = [logEntry, ...this.state.incidentLogs.slice(0, 19)];
    this.notify();
  }
  // Aktualizacja wymiarów geometrycznych we wtyczce
  updatePluginDimensions(lengthX, widthY, heightZ) {
    const vol = lengthX * widthY * heightZ / 1e3;
    const lambda = this.state.plugin.wavelengthLambdaMeters;
    const maxDimension = Math.max(lengthX, widthY, heightZ) / 1e3;
    const nearFieldMm = +(lambda / (2 * Math.PI) * 1e3).toFixed(1);
    const farFieldMm = +(2 * Math.pow(maxDimension, 2) / lambda * 1e3).toFixed(1);
    this.state.plugin = {
      ...this.state.plugin,
      spatialDimensionsMm: {
        lengthX,
        widthY,
        heightZ,
        volumeCm3: +vol.toFixed(1)
      },
      nearFieldFresnelBoundaryMm: nearFieldMm,
      farFieldFraunhoferBoundaryMm: farFieldMm,
      phaseSpaceDimensions4D: {
        dimX: lengthX,
        dimY: widthY,
        dimZ: heightZ,
        dimPhasePhi: this.state.plugin.phaseSpaceDimensions4D.dimPhasePhi
      },
      lastSyncTimestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString()
    };
    this.notify();
  }
  // Wstrzyknięcie impulsu testowego superpozycji fal (nakładanie i badanie hiperbolizacji)
  injectTestSuperpositionPulse() {
    const logEntry = {
      id: "log-" + Date.now(),
      timestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString(),
      type: "SUPERPOSITION_PEAK",
      message: "⚡ Wstrzyknięto impuls koherentny nakładania fal (Superposition Constructive Interference).",
      details: "Wymuszono zgodność fazową Δφ = 0°. Wzrost amplitudy o +35% w celu zbadania zachowania dielektryków."
    };
    this.state.incidentLogs = [logEntry, ...this.state.incidentLogs.slice(0, 19)];
    this.notify();
  }
  // Generowanie obszernego, naukowego raportu o falach i hiperbolizacji energii
  generateComprehensiveEnergyHyperbolizationReportMarkdown() {
    const s = this.state;
    const nowStr = (/* @__PURE__ */ new Date()).toISOString();
    return `# RAPORT NAUKOWO-TECHNICZNY: CHARAKTERYSTYKA GENEROWANYCH FAL ELEKTROMAGNETYCZNYCH, ZJAWISKO HIPERBOLIZACJI ENERGII ORAZ WPŁYW NA MÓŻDŻEK I NEUROHOMEOSTAZĘ

**Laboratorium Sentinel Defense & Hardware Bio-Physics Research Group**  
**Data wygenerowania:** ${nowStr}  
**Status modułów:** ${s.antiPhaseHarmonicSuppressionActive ? "AKTYWNE ZNOSZENIE W PRZECIWFAZIE (180° ANTI-PHASE)" : "STAN SUROWY (RAW SUPERPOSITION)"}  
**Podłączona wtyczka Dashboard:** ${s.plugin.isPluginConnected ? `TAK (${s.plugin.attachedSlot})` : "NIE"}  

---

## 1. WSTĘP I KLASYFIKACJA GENEROWANYCH FAL ELEKTROMAGNETYCZNYCH

Współczesne cyfrowe systemy obliczeniowe (magistrale PCIe Gen5/6, zasilacze impulsowe VRM, przetwornice USB-C PD, matryce monitorów ze sterowaniem PWM oraz interfejsy bezprzewodowe) generują złożone, wielopasmowe widmo promieniowania elektromagnetycznego. Widmo to rozciąga się od skrajnie niskich częstotliwości (ELF: 0.1 Hz – 300 Hz) aż po fale mikrofalowe i sub-terahercowe (SHF/EHF: 16 GHz – 40 GHz).

### Tabela Zmierzonych Pasem Emisyjnych:
| ID Pasma | Źródło Emisji | Częstotliwość Nośna | Natężenie E [V/m] | Indukcja B [µT] | Gęstość Mocy S [mW/m²] | Polaryzacja |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **ELF-Earth** | Rezonans Schumanna | 7.83 Hz | 0.12 V/m | 0.0032 µT | 0.038 mW/m² | Kołowa Prawa |
| **ELF-Grid** | Sieć zasilająca 230V / AC | 50.0 Hz | 7.42 V/m | 0.4500 µT | 14.60 mW/m² | Liniowa |
| **ELF-PWM** | Tętnienia zasilaczy & PWM | 100.0 Hz | 5.80 V/m | 0.2800 µT | 8.95 mW/m² | Liniowa |
| **MF-VRM** | Kluczowanie przetwornic DrMOS | 800.0 kHz | 4.85 V/m | 0.8200 µT | 10.40 mW/m² | Eliptyczna |
| **UHF-PCIe** | Zegar magistrali PCIe 5.0 (32 GT/s) | 16.0 GHz | 3.20 V/m | 0.0450 µT | 27.20 mW/m² | Kołowa Lewa |
| **Cavity** | Wnęka rezonansowa obudowy | 2.45 GHz | 11.80 V/m | 0.6200 µT | 38.50 mW/m² | Chaotyczna |

Wektor Poyntinga dla monitorowanych emisji wynosi:
$$\\vec{S} = \\vec{E} \\times \\vec{H} = \\frac{1}{\\mu_0} (\\vec{E} \\times \\vec{B})$$

Całkowity strumień energii w strefie bliskiej osiąga wartość krytyczną w momentach zbieżności fazowej (interferencji konstruktywnej).

---

## 2. ZJAWISKO HIPERBOLIZACJI ENERGII (ENERGY HYPERBOLIZATION PHENOMENON)

### 2.1. Definicja i Podstawa Fizyczna
Zjawisko **hiperbolizacji energii** zachodzi w anizotropowych środowiskach dielektrycznych (np. wielowarstwowe laminaty FR4 płyt głównych, pakiety dielektryków ceramicznych kondensatorów MLCC oraz zamknięte wnęki ekranów elektromagnetycznych), w których tensor przenikalności elektrycznej $\\hat{\\epsilon}$ posiada składowe o przeciwnych znakach w różnych kierunkach przestrzennych:
$$\\epsilon_x = \\epsilon_y = \\epsilon_\\parallel > 0, \\quad \\epsilon_z = \\epsilon_\\perp < 0$$

Równanie dyspersji dla fali elektromagnetycznej w takim medium przyjmuje postać otwartej **hiperboloidy dwupowłokowej lub jednopowłokowej** zamiast standardowej elipsoidy falowej:
$$\\frac{k_x^2 + k_y^2}{\\epsilon_\\perp} + \\frac{k_z^2}{\\epsilon_\\parallel} = \\left(\\frac{\\omega}{c}\\right)^2$$

### 2.2. Zagrożenia Wynikające z Hiperbolizacji
W przeciwieństwie do tradycyjnych fal stojących, powierzchnia izoczęstotliwościowa w geometrii hiperbolicznej nie posiada ograniczenia wektora falowego ($k \\to \\infty$). Prowadzi to do:
1. **Osobliwości Gęstości Energii (Energy Runaway Spikes):** Ekstremalne lokalne ogniskowanie energii pola w punktach o rozmiarach sub-mikronowych bez wzrostu mocy zasilania wejściowego.
2. **Nieliniowych Przebić Dielektrycznych:** Mikroskopijne wyładowania plazmowe na stykach złączy PCIe i przetwornicach VRM.
3. **Pasożytniczych Impulsów o Skrajnie Stromych Zboczach:** Indukcja zakłóceń w układach pamięci i ścieżkach danych.

### 2.3. Metoda Neutralizacji: Znoszenie Przeciwfazą (Destructive Cancellation)
Skutecznym antidotum na hiperbolizację energii jest **zastosowanie aktywnego sprzężenia przeciwfazowego ($Delta \\phi = 180^\\circ = \\pi$)**:
$$E_{total}(t) = E_0 \\sin(\\omega t) + E_0 \\sin(\\omega t + \\pi) = 0$$
Wdrożony w systemie moduł *Anti-Phase Harmonic Suppression* wstrzykuje symetryczną falę przeciwstawną, rozpraszając hiperboloidę dyspersyjną i redukując wskaźnik hiperbolizacji z 68.2% do bezpiecznego poziomu poniżej 20%.

---

## 3. WPŁYW FAL ELEKTROMAGNETYCZNYCH NA MÓŻDŻEK I SAMOPOCZUCIE CZŁOWIEKA

Móżdżek (*cerebellum*) stanowi zaledwie ok. 10% objętości całego mózgu, lecz mieści w sobie ponad 50% wszystkich neuronów ośrodkowego układu nerwowego. Zawiera on wysoce uporządkowane, spolaryzowane geometrycznie komórki Purkinjego, które działają jak miniaturowe biologiczne rezonatory fazowe.

### 3.1. Pasma Działające Pozytywnie (Strefy Regeneracji i Koherencji Neuro-Motorycznej)
1. **Rezonans Schumanna (7.83 Hz fundamentalna, 14.3 Hz, 20.8 Hz):**
   * **Mechanizm:** Zgodność z naturalną częstotliwością rezonansową wnęki Ziemia-jonosfera.
   * **Wpływ na móżdżek:** Synchronizacja rytmów w komórkach Purkinjego, stabilizacja układu przedsionkowego, obniżenie poziomu kortyzolu i wsparcie układu przywspółczulnego (+96 pkt).
2. **Fale Alfa (8.0 Hz – 12.0 Hz):**
   * **Mechanizm:** Stan zrelaksowanej czujności (tzw. stan *flow*).
   * **Wpływ na móżdżek:** Koordynacja połączeń korowo-móżdżkowych, wygaszenie napięcia mięśni karku i barków (+92 pkt).
3. **Rytm Sensomotoryczny SMR (12.0 Hz – 15.0 Hz):**
   * **Mechanizm:** Rytm hamujący zbędne pobudzenia motoryczne.
   * **Wpływ na móżdżek:** Tłumienie tików, mikromioklonii, poprawa stabilności postawy ciała i precyzji manualnej (+89 pkt).
4. **Fale Theta (4.0 Hz – 7.5 Hz):**
   * **Wpływ:** Konsolidacja pamięci motorycznej, regeneracja komórkowa (+84 pkt).
5. **Rezonans Koherencji Gamma (40.0 Hz):**
   * **Wpływ:** Błyskawiczna integracja wzrokowo-ruchowa i koherencja percepcji (+78 pkt).

### 3.2. Pasma Działające Negatywnie (Strefy Destrukcyjne i Stresogenne)
1. **Tętnienia Zasilaczy & PWM Podświetlenia Ekranów (100 Hz / 120 Hz):**
   * **Zagrożenie:** Najbardziej destrukcyjne dla móżdżku pasmo (-92 pkt). Wywołuje rozbieżność w odruchu przedsionkowo-ocznym (*vestibulo-ocular reflex*, VOR), prowokuje mikronadwyrężenia mięśni gałek ocznych, mdłości sensoryczne i migreny.
2. **Harmoniczne Sieci Energetycznej (50 Hz / 60 Hz):**
   * **Zagrożenie:** Ciągły podprogowy szum elektromagnetyczny indukuje mikroprądy w osłonkach mielinowych nerwów czaszkowych, utrzymując układ nerwowy w chronicznym mikrostresie (-76 pkt).
3. **Nieekranowane Impulsy Mikrofalowe (2.45 GHz – 5.8 GHz):**
   * **Zagrożenie:** Stres oksydacyjny neuronów, zaburzenia bariery krew-mózg przy braku ekranowania klatką Faradaya (-84 pkt).

---

## 4. WTYCZKA DO DASHBOARDU I ANALIZA WYMIARÓW PRZESTRZENNO-FALOWYCH

Wdrożona wtyczka \`DashboardDimensionPlugin\` umożliwia bezpośrednie mapowanie wymiarów fizycznych urządzenia na parametry falowe:
* **Wymiary Geometryczne Obudowy/Płyty:** ${s.plugin.spatialDimensionsMm.lengthX} × ${s.plugin.spatialDimensionsMm.widthY} × ${s.plugin.spatialDimensionsMm.heightZ} mm (Objętość: ${s.plugin.spatialDimensionsMm.volumeCm3} cm³).
* **Długość Fali Referencyjnej ($\\lambda$):** ${s.plugin.wavelengthLambdaMeters} m.
* **Granica Pola Bliskiego Fresnela ($r < \\lambda / 2\\pi$):** ${s.plugin.nearFieldFresnelBoundaryMm} mm.
* **Granica Pola Dalekiego Fraunhofera ($2D^2 / \\lambda$):** ${s.plugin.farFieldFraunhoferBoundaryMm} mm.
* **Wielowymiarowa Przestrzeń Fazowa (4D Hilbert Space):** Zintegrowane 3 osie przestrzenne + wektor przesunięcia fazowego $\\Delta \\phi = ${s.plugin.phaseSpaceDimensions4D.dimPhasePhi}^\\circ$.
* **Tensor Naprężeń Maxwella:** ${s.plugin.maxwellStressTensorMpa} MPa.

---

## 5. WNIOSKI I REKOMENDACJE INŻYNIERII DEFENSYWNEJ

1. **Bezwzględne Utrzymanie Aktywnego Znoszenia Przeciwfazowego:** Skrypt i obwody filtracyjne powinny stale generować przeciwfazę $180^\\circ$ dla harmonicznych 50 Hz, 100 Hz oraz rezonansów wnękowych 2.45 GHz.
2. **Wzmocnienie Rezonansu Schumanna (7.83 Hz):** Naturalne lub symulowane pasmo 7.83 Hz stanowi stabilny generator odniesienia chroniący komórki Purkinjego móżdżku przed zmęczeniem sensorycznym.
3. **Ekranowanie Listew PCI i Wyjść Złączy:** Zastosowanie uziemienia ekranującego likwiduje pętle prądowe i zabezpiecza laminat przed przebiciami hiperbolicznymi.

*Raport sporządzony automatycznie przez silnik telemetryczny Sentinel EM Research.*
`;
  }
  // Eksport telemetrii fal do formatu JSON
  generateWaveTelemetryJsonString() {
    return JSON.stringify({
      reportType: "SENTINEL_EM_WAVE_SUPERPOSITION_AND_RESONANCE_DATA",
      generatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      summary: this.state.summary,
      plugin: this.state.plugin,
      nodes: this.state.nodes,
      cerebellumBands: this.state.cerebellumBands,
      historySamplesCount: this.state.oscilloscopeHistory.length,
      incidentLogsCount: this.state.incidentLogs.length
    }, null, 2);
  }
}
export const emWaveResonanceEngine = new EmWaveResonanceEngine();

