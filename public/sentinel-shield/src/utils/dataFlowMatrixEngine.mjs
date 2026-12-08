export const INITIAL_DATA_FLOW_NODES = [
  {
    id: "node-sentinel-core",
    name: "Sentinel Base Core (Główna Tarcza)",
    processName: "sentinel_shield_core.elf",
    pid: 1044,
    nodeType: "SECURITY_GARRISON",
    x: 480,
    y: 280,
    category: "Ochrona & Dowodzenie",
    gnidasCount: 0,
    aggressionLevel: 0,
    status: "SECURED",
    bandwidth: "450.0 MB/s",
    cpuLoad: 2.1,
    description: "Niewzruszony rdzeń bazy obronnej Sentinel Shield. Nadzoruje wszystkie węzły i magistrale.",
    iconName: "ShieldCheck"
  },
  {
    id: "node-kernel-zygote",
    name: "Kernel IPC & Zygote Master",
    processName: "zygote64 / /system/bin/app_process64",
    pid: 420,
    nodeType: "KERNEL_CORE",
    x: 280,
    y: 140,
    category: "Rdzeń Systemu & Pamięć",
    gnidasCount: 14,
    aggressionLevel: 75,
    status: "INFECTED",
    bandwidth: "185.4 MB/s",
    cpuLoad: 12.4,
    description: "Główny demon rozruchowy procesów Androida. Przechwytuje żądania fork() i magistralę Binder.",
    iconName: "Cpu"
  },
  {
    id: "node-binder-bus",
    name: "Magistrala Binder IPC (/dev/binder)",
    processName: "binder_driver_core.ko",
    pid: 1,
    nodeType: "COMMUNICATION_BUS",
    x: 480,
    y: 110,
    category: "Magistrala Międzyprocesowa",
    gnidasCount: 22,
    aggressionLevel: 92,
    status: "INFECTED",
    bandwidth: "310.2 MB/s",
    cpuLoad: 8.9,
    description: "Kluczowe złącze wymiany danych i Intentów między aplikacjami. Wykryto złośliwe wywołania transact().",
    iconName: "Radio"
  },
  {
    id: "node-chrome-browser",
    name: "Przeglądarka Web (Chromium Engine)",
    processName: "com.android.chrome:sandboxed_process0",
    pid: 3892,
    nodeType: "USER_APP",
    x: 180,
    y: 290,
    category: "Aplikacja Użytkownika",
    gnidasCount: 8,
    aggressionLevel: 65,
    status: "WARNING",
    bandwidth: "42.8 MB/s",
    cpuLoad: 18.5,
    description: "Proces renderera przeglądarki. Podatny na skrypty cryptominerów i złośliwe ramki iframe.",
    iconName: "Globe"
  },
  {
    id: "node-banking-wallet",
    name: "Mobilna Bankowość & Płatności NFC",
    processName: "pl.bank.securemobile:auth",
    pid: 4102,
    nodeType: "USER_APP",
    x: 740,
    y: 160,
    category: "Finanse & Kryptografia",
    gnidasCount: 6,
    aggressionLevel: 45,
    status: "WARNING",
    bandwidth: "12.5 MB/s",
    cpuLoad: 3.2,
    description: "Obsługa portfela tokenów i autoryzacji biometrycznej. Cel agresywnych prób przechwycenia kursorów DB.",
    iconName: "CreditCard"
  },
  {
    id: "node-encrypted-messenger",
    name: "Szyfrowany Komunikator Signal/SMS",
    processName: "org.thoughtcrime.securesms",
    pid: 5210,
    nodeType: "USER_APP",
    x: 780,
    y: 330,
    category: "Komunikacja P2P",
    gnidasCount: 5,
    aggressionLevel: 30,
    status: "WARNING",
    bandwidth: "18.9 MB/s",
    cpuLoad: 4,
    description: "Szyfrowana wymiana wiadomości. Monitorowany pod kątem wycieków z bufora pamięci schowka.",
    iconName: "MessageSquare"
  },
  {
    id: "node-adware-trojan",
    name: "Zainfekowany Agent Adware TopMost",
    processName: "com.adware.arcade.fakegame:bg_daemon",
    pid: 8819,
    nodeType: "USER_APP",
    x: 230,
    y: 450,
    category: "Złośliwe Oprogramowanie / Gnida",
    gnidasCount: 28,
    aggressionLevel: 98,
    status: "INFECTED",
    bandwidth: "94.2 MB/s",
    cpuLoad: 34,
    description: "Agresywny proces rysujący nakładki TOPMOST, kradnący dotknięcia Accessibility i pompujący reklamy.",
    iconName: "Skull"
  },
  {
    id: "node-c2-socket",
    name: "Zewnętrzny Port C2 (TCP:443 / 8080)",
    processName: "socat / remote_reverse_tunnel",
    pid: 9901,
    nodeType: "EXTERNAL_SOCKET",
    x: 480,
    y: 480,
    category: "Gniazdo Sieciowe C2",
    gnidasCount: 19,
    aggressionLevel: 95,
    status: "INFECTED",
    bandwidth: "58.1 MB/s",
    cpuLoad: 7.8,
    description: "Kanał telemetrii i komend botnetu. Wysyła wykradzione poświadczenia na zewnętrzne adresy IP.",
    iconName: "Wifi"
  },
  {
    id: "node-shared-ashmem",
    name: "Pamięć Współdzielona /dev/ashmem",
    processName: "ashmem_subsystem_pool",
    pid: 2,
    nodeType: "COMMUNICATION_BUS",
    x: 730,
    y: 470,
    category: "Magistrala Pamięci RAM",
    gnidasCount: 11,
    aggressionLevel: 70,
    status: "INFECTED",
    bandwidth: "240.0 MB/s",
    cpuLoad: 5.5,
    description: "Anonimowe bufory pamięci. Zauważono próby wstrzykiwania kodu PE i bibliotek .so.",
    iconName: "HardDrive"
  }
];
export const INITIAL_DATA_FLOW_LINKS = [
  {
    id: "link-sentinel-binder",
    sourceNodeId: "node-sentinel-core",
    targetNodeId: "node-binder-bus",
    connectorName: "Kernel Binder Laser Shielding Bus",
    protocol: "BINDER_IPC",
    gnidasDetected: 2,
    gnidasPurged: 2,
    aggressionScore: 10,
    packetRate: 140,
    bandwidth: "120 MB/s",
    status: "CLEANSED_SECURE",
    threatDescription: "Wiązka kontrolna tarczy Sentinel chroni transakcje IPC.",
    lastPayloadSample: "SENTINEL_IPC_TOKEN_VERIFIED_OK"
  },
  {
    id: "link-zygote-binder",
    sourceNodeId: "node-kernel-zygote",
    targetNodeId: "node-binder-bus",
    connectorName: "Zygote Fork Transact Dispatcher",
    protocol: "BINDER_IPC",
    gnidasDetected: 14,
    gnidasPurged: 0,
    aggressionScore: 78,
    packetRate: 95,
    bandwidth: "84 MB/s",
    status: "ACTIVE_INFECTED",
    threatDescription: "Gnidy wstrzykują intenty z flagą FLAG_RECEIVER_FOREGROUND.",
    lastPayloadSample: "INTENT_ACTION_BOOT_POISON_PAYLOAD"
  },
  {
    id: "link-chrome-zygote",
    sourceNodeId: "node-chrome-browser",
    targetNodeId: "node-kernel-zygote",
    connectorName: "Renderer Sandbox Memory Channel",
    protocol: "UNIX_SOCKET",
    gnidasDetected: 8,
    gnidasPurged: 0,
    aggressionScore: 65,
    packetRate: 60,
    bandwidth: "35 MB/s",
    status: "ACTIVE_INFECTED",
    threatDescription: "Złośliwe skrypty JS próbują uciec z piaskownicy Chromium.",
    lastPayloadSample: "V8_EXPLOIT_MEMORY_CORRUPTION_PROBE"
  },
  {
    id: "link-adware-c2",
    sourceNodeId: "node-adware-trojan",
    targetNodeId: "node-c2-socket",
    connectorName: "C2 Exfiltration Reverse Channel",
    protocol: "TCP_SOCKET",
    gnidasDetected: 19,
    gnidasPurged: 0,
    aggressionScore: 98,
    packetRate: 180,
    bandwidth: "58 MB/s",
    status: "ACTIVE_INFECTED",
    threatDescription: "Nieustanne wysyłanie telemetrycznych pakietów spyware do serwera C2.",
    lastPayloadSample: "POST /c2/beacon?keylog=ACTIVE&screen=ON"
  },
  {
    id: "link-adware-zygote",
    sourceNodeId: "node-adware-trojan",
    targetNodeId: "node-kernel-zygote",
    connectorName: "Accessibility Overlay Injection Hook",
    protocol: "BINDER_IPC",
    gnidasDetected: 9,
    gnidasPurged: 0,
    aggressionScore: 92,
    packetRate: 110,
    bandwidth: "44 MB/s",
    status: "ACTIVE_INFECTED",
    threatDescription: "Przechwytywanie zdarzeń dotyku i wstrzykiwanie niewidzialnych okien.",
    lastPayloadSample: "TYPE_WINDOW_STATE_CHANGED_OVERLAY_HIJACK"
  },
  {
    id: "link-banking-binder",
    sourceNodeId: "node-banking-wallet",
    targetNodeId: "node-binder-bus",
    connectorName: "Secure Keystore & 2FA Content Provider",
    protocol: "CONTENT_PROVIDER",
    gnidasDetected: 6,
    gnidasPurged: 0,
    aggressionScore: 45,
    packetRate: 40,
    bandwidth: "12 MB/s",
    status: "ACTIVE_INFECTED",
    threatDescription: "Próby odczytu kodów SMS 2FA przez podsłuchiwanie kursorów SQLite.",
    lastPayloadSample: "CONTENT_URI://sms/inbox_QUERY_ATTEMPT"
  },
  {
    id: "link-messenger-ashmem",
    sourceNodeId: "node-encrypted-messenger",
    targetNodeId: "node-shared-ashmem",
    connectorName: "Crypto Buffer Ashmem Bridge",
    protocol: "SHARED_MEM",
    gnidasDetected: 5,
    gnidasPurged: 0,
    aggressionScore: 30,
    packetRate: 35,
    bandwidth: "18 MB/s",
    status: "ACTIVE_INFECTED",
    threatDescription: "Podejrzenie zrzutu kluczy AES-256 z pamięci podręcznej.",
    lastPayloadSample: "KEY_EXCHANGE_RAM_DUMP_PROBE"
  },
  {
    id: "link-sentinel-c2",
    sourceNodeId: "node-sentinel-core",
    targetNodeId: "node-c2-socket",
    connectorName: "Laser Interceptor Jammer Link",
    protocol: "TCP_SOCKET",
    gnidasDetected: 0,
    gnidasPurged: 19,
    aggressionScore: 0,
    packetRate: 200,
    bandwidth: "300 MB/s",
    status: "PURGING_LASER",
    threatDescription: "Aktywna wiązka lasera Sentinel blokuje pakiety i smaży gniazdo C2.",
    lastPayloadSample: "SENTINEL_TCP_RST_AND_FIREWALL_BLOCK"
  },
  {
    id: "link-sentinel-ashmem",
    sourceNodeId: "node-sentinel-core",
    targetNodeId: "node-shared-ashmem",
    connectorName: "RAM Sanitizer & Guard Matrix",
    protocol: "SHARED_MEM",
    gnidasDetected: 11,
    gnidasPurged: 0,
    aggressionScore: 70,
    packetRate: 85,
    bandwidth: "90 MB/s",
    status: "ACTIVE_INFECTED",
    threatDescription: "Skanowanie deskryptorów FD w poszukiwaniu złośliwych bibliotek .so.",
    lastPayloadSample: "ASHMEM_MEMSET_ZERO_PROTECTION_SWEEP"
  }
];
class DataFlowMatrixEngine {
  constructor() {
    this.listeners = [];
    this.pulseTimer = null;
    this.nodes = JSON.parse(JSON.stringify(INITIAL_DATA_FLOW_NODES));
    this.links = JSON.parse(JSON.stringify(INITIAL_DATA_FLOW_LINKS));
    this.startLiveSimulation();
  }
  getNodes() {
    return [...this.nodes];
  }
  getLinks() {
    return [...this.links];
  }
  subscribe(listener) {
    this.listeners.push(listener);
    listener(this.getNodes(), this.getLinks());
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }
  notify() {
    this.listeners.forEach((l) => l(this.getNodes(), this.getLinks()));
  }
  startLiveSimulation() {
    if (this.pulseTimer) return;
    this.pulseTimer = window.setInterval(() => {
      this.links.forEach((link) => {
        if (link.status === "ACTIVE_INFECTED") {
          link.packetRate = Math.max(20, link.packetRate + (Math.floor(Math.random() * 9) - 4));
        } else if (link.status === "PURGING_LASER") {
          link.aggressionScore = Math.max(0, link.aggressionScore - 5);
          if (link.aggressionScore <= 0) {
            link.status = "CLEANSED_SECURE";
            link.gnidasPurged += link.gnidasDetected;
            link.gnidasDetected = 0;
          }
        }
      });
      this.notify();
    }, 1500);
  }
  // Purge / Laser Disinfect a single connection link
  purgeLink(linkId) {
    const link = this.links.find((l) => l.id === linkId);
    if (!link) return;
    link.status = "CLEANSED_SECURE";
    link.gnidasPurged += link.gnidasDetected;
    link.gnidasDetected = 0;
    link.aggressionScore = 0;
    link.lastPayloadSample = "SENTINEL_PURGE_SUCCESSFUL_CLEANSED";
    this.recalculateNodeAggression(link.targetNodeId);
    this.recalculateNodeAggression(link.sourceNodeId);
    this.notify();
  }
  // Sever / Cut off connection
  severLink(linkId) {
    const link = this.links.find((l) => l.id === linkId);
    if (!link) return;
    link.status = "SEVERED_BLOCKED";
    link.aggressionScore = 0;
    link.packetRate = 0;
    link.bandwidth = "0.0 KB/s (BLOCKED)";
    link.lastPayloadSample = "CONNECTION_SEVERED_BY_SENTINEL_WALL";
    this.recalculateNodeAggression(link.targetNodeId);
    this.notify();
  }
  // Disinfect whole process node and all its connected links
  disinfectNode(nodeId) {
    const node = this.nodes.find((n) => n.id === nodeId);
    if (!node) return;
    node.gnidasCount = 0;
    node.aggressionLevel = 0;
    node.status = "SECURED";
    this.links.forEach((link) => {
      if (link.sourceNodeId === nodeId || link.targetNodeId === nodeId) {
        link.status = "CLEANSED_SECURE";
        link.gnidasPurged += link.gnidasDetected;
        link.gnidasDetected = 0;
        link.aggressionScore = 0;
      }
    });
    this.notify();
  }
  // Laser Decapitation on entire network (100% Purge)
  purgeEntireDataFlow() {
    this.links.forEach((l) => {
      l.status = "CLEANSED_SECURE";
      l.gnidasPurged += l.gnidasDetected;
      l.gnidasDetected = 0;
      l.aggressionScore = 0;
    });
    this.nodes.forEach((n) => {
      n.gnidasCount = 0;
      n.aggressionLevel = 0;
      n.status = "SECURED";
    });
    this.notify();
  }
  // Reset to initial state
  resetToInitialState() {
    this.nodes = JSON.parse(JSON.stringify(INITIAL_DATA_FLOW_NODES));
    this.links = JSON.parse(JSON.stringify(INITIAL_DATA_FLOW_LINKS));
    this.notify();
  }
  recalculateNodeAggression(nodeId) {
    const node = this.nodes.find((n) => n.id === nodeId);
    if (!node) return;
    const connectedLinks = this.links.filter((l) => l.sourceNodeId === nodeId || l.targetNodeId === nodeId);
    const activeInfectedLinks = connectedLinks.filter((l) => l.status === "ACTIVE_INFECTED");
    if (activeInfectedLinks.length === 0) {
      node.gnidasCount = 0;
      node.aggressionLevel = 0;
      node.status = "SECURED";
    } else {
      const maxAggression = Math.max(...activeInfectedLinks.map((l) => l.aggressionScore));
      node.aggressionLevel = maxAggression;
      node.status = maxAggression > 80 ? "INFECTED" : "WARNING";
    }
  }
}
export const dataFlowMatrixEngine = new DataFlowMatrixEngine();

