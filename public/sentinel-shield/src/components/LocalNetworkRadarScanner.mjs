import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"]; const useEffect = __vite__cjsImport1_react["useEffect"]; const useRef = __vite__cjsImport1_react["useRef"]; const useMemo = __vite__cjsImport1_react["useMemo"]; const useCallback = __vite__cjsImport1_react["useCallback"];
import { motion } from "/sentinel-shield/vendor/framer-motion.js";
import {
  Radio,
  ShieldCheck,
  Zap,
  Server,
  Laptop,
  Smartphone,
  Router,
  Camera,
  Cpu,
  AlertTriangle,
  Play,
  Pause,
  RefreshCw,
  Search,
  Copy,
  Check,
  Globe,
  Lock,
  AlertOctagon
} from "/sentinel-shield/vendor/lucide-react.js";
const INITIAL_LOCAL_HOSTS = [
  {
    id: "host-01",
    ip: "192.168.1.1",
    hostname: "gateway.tactical.internal",
    mac: "00:1A:2B:3C:4D:5E",
    deviceType: "ROUTER_GATEWAY",
    deviceRole: "Główna Brama Domyślna (Firewall WFP & Kernel NAT)",
    status: "aktywny",
    pingMs: 1.2,
    packetLossPercent: 0,
    ttl: 64,
    openPorts: [53, 80, 443, 8443],
    radarBearingDeg: 0,
    radarDistanceRatio: 0.28,
    lastSeenTimestamp: "09:42:15",
    isIsolated: false
  },
  {
    id: "host-02",
    ip: "192.168.1.100",
    hostname: "sentinel-command-station.local",
    mac: "08:00:27:DC:89:12",
    deviceType: "WORKSTATION",
    deviceRole: "Stacja Dowodzenia Sentinel Shield (Localhost)",
    status: "aktywny",
    pingMs: 0.3,
    packetLossPercent: 0,
    ttl: 64,
    openPorts: [3e3, 8080, 50051],
    radarBearingDeg: 45,
    radarDistanceRatio: 0.18,
    lastSeenTimestamp: "09:43:02",
    isIsolated: false
  },
  {
    id: "host-03",
    ip: "192.168.1.15",
    hostname: "nas-vault-nvme.local",
    mac: "B8:27:EB:14:8A:22",
    deviceType: "SERVER",
    deviceRole: "Magazyn Kopii Bezpieczeństwa NVMe (RAID-Z2)",
    status: "odpowiedział na ping",
    pingMs: 3.4,
    packetLossPercent: 0,
    ttl: 64,
    openPorts: [22, 139, 445, 2049],
    radarBearingDeg: 120,
    radarDistanceRatio: 0.45,
    lastSeenTimestamp: "09:42:58",
    isIsolated: false
  },
  {
    id: "host-04",
    ip: "192.168.1.2",
    hostname: "dns-pihole-guard.internal",
    mac: "DC:A6:32:9B:41:88",
    deviceType: "SECURITY_PROBE",
    deviceRole: "Sonda Filtrująca Zapytania DNS & Anty-Telemetry",
    status: "aktywny",
    pingMs: 1.9,
    packetLossPercent: 0,
    ttl: 128,
    openPorts: [53, 80, 853],
    radarBearingDeg: 280,
    radarDistanceRatio: 0.35,
    lastSeenTimestamp: "09:43:10",
    isIsolated: false
  },
  {
    id: "host-05",
    ip: "192.168.1.142",
    hostname: "rogue-flutter-daemon.unknown",
    mac: "FA:89:33:41:00:99",
    deviceType: "ROGUE_OVERLAY",
    deviceRole: "Wrogi Węzeł Pasożytniczy (Potencjalna Gnida Ekranowa)",
    status: "aktywny",
    pingMs: 14.8,
    packetLossPercent: 5,
    ttl: 48,
    openPorts: [5555, 8008, 9222],
    radarBearingDeg: 165,
    radarDistanceRatio: 0.72,
    lastSeenTimestamp: "09:43:18",
    threatFlag: true,
    threatDetails: "Wykryto otwarty port ADB 5555 oraz próby zdalnego wstrzykiwania warstwy okna TOPMOST.",
    isIsolated: false
  },
  {
    id: "host-06",
    ip: "192.168.1.77",
    hostname: "drone-patrol-relay.mesh",
    mac: "44:65:0D:33:A1:FE",
    deviceType: "SECURITY_PROBE",
    deviceRole: "Radiolatarnia Eskadry Dronów Patrolujących (20 Dronów)",
    status: "odpowiedział na ping",
    pingMs: 2.1,
    packetLossPercent: 0,
    ttl: 64,
    openPorts: [9e3, 9001],
    radarBearingDeg: 210,
    radarDistanceRatio: 0.52,
    lastSeenTimestamp: "09:43:05",
    isIsolated: false
  },
  {
    id: "host-07",
    ip: "192.168.1.52",
    hostname: "devops-workstation-alpha.lan",
    mac: "3C:7C:3F:89:A2:10",
    deviceType: "WORKSTATION",
    deviceRole: "Terminal Inżynieryjny Inżyniera Cyberobrony",
    status: "odpowiedział na ping",
    pingMs: 4.6,
    packetLossPercent: 0,
    ttl: 64,
    openPorts: [22, 3389],
    radarBearingDeg: 75,
    radarDistanceRatio: 0.6,
    lastSeenTimestamp: "09:42:45",
    isIsolated: false
  },
  {
    id: "host-08",
    ip: "192.168.1.88",
    hostname: "iot-sensor-esp32.mesh",
    mac: "24:0A:C4:01:23:45",
    deviceType: "IOT_DEVICE",
    deviceRole: "Sonda Mikroprocesorowa Pomiaru Temperatury i Zasilania VRAM",
    status: "odpowiedział na ping",
    pingMs: 18.4,
    packetLossPercent: 0,
    ttl: 255,
    openPorts: [1883],
    radarBearingDeg: 330,
    radarDistanceRatio: 0.68,
    lastSeenTimestamp: "09:43:12",
    isIsolated: false
  },
  {
    id: "host-09",
    ip: "192.168.1.33",
    hostname: "cam-perimeter-rtsp.cctv",
    mac: "10:DA:43:67:88:90",
    deviceType: "CAMERA_IP",
    deviceRole: "Kamera Ochrony Perymetru Fizycznego RTSP 4K",
    status: "odpowiedział na ping",
    pingMs: 8.2,
    packetLossPercent: 0,
    ttl: 64,
    openPorts: [554, 80],
    radarBearingDeg: 245,
    radarDistanceRatio: 0.78,
    lastSeenTimestamp: "09:42:30",
    isIsolated: false
  },
  {
    id: "host-10",
    ip: "192.168.1.199",
    hostname: "quarantine-sandbox-vm.isolated",
    mac: "52:54:00:12:34:56",
    deviceType: "SERVER",
    deviceRole: "Wirtualna Piaskownica Kwarantanny (Odcięta od Sieci)",
    status: "timeout",
    packetLossPercent: 100,
    openPorts: [],
    radarBearingDeg: 145,
    radarDistanceRatio: 0.85,
    lastSeenTimestamp: "Brak odpowiedzi",
    isIsolated: true,
    threatDetails: "Host celowo odizolowany regułą wirtualnego przełącznika (100% utraty pakietów)."
  },
  {
    id: "host-11",
    ip: "192.168.1.200",
    hostname: "cold-backup-node.offline",
    mac: "70:85:C2:55:66:77",
    deviceType: "SERVER",
    deviceRole: "Zimny Węzeł Archiwalny (Wake-on-LAN wyłączony)",
    status: "timeout",
    packetLossPercent: 100,
    openPorts: [],
    radarBearingDeg: 195,
    radarDistanceRatio: 0.82,
    lastSeenTimestamp: "Brak odpowiedzi",
    isIsolated: false
  },
  {
    id: "host-12",
    ip: "192.168.1.240",
    hostname: "ghost-dormant-nic.unassigned",
    mac: "EE:FF:11:22:33:44",
    deviceType: "SECURITY_PROBE",
    deviceRole: "Porzucony Port NIC / Adres Nieprzypisany",
    status: "timeout",
    packetLossPercent: 100,
    openPorts: [],
    radarBearingDeg: 95,
    radarDistanceRatio: 0.9,
    lastSeenTimestamp: "Brak odpowiedzi",
    isIsolated: false
  }
];
export const LocalNetworkRadarScanner = ({
  onLogMessage,
  isAudioEnabled = false
}) => {
  const [hosts, setHosts] = useState(INITIAL_LOCAL_HOSTS);
  const [selectedHostId, setSelectedHostId] = useState("host-05");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentSubnet, setCurrentSubnet] = useState("192.168.1.0/24");
  const [isRadarScanning, setIsRadarScanning] = useState(true);
  const [radarSweepAngle, setRadarSweepAngle] = useState(0);
  const [radarSpeedRpm, setRadarSpeedRpm] = useState(26);
  const [isSubnetScanRunning, setIsSubnetScanRunning] = useState(false);
  const [subnetScanProgress, setSubnetScanProgress] = useState(100);
  const [currentlyProbedIp, setCurrentlyProbedIp] = useState("192.168.1.142");
  const [copiedIp, setCopiedIp] = useState(null);
  const canvasRef = useRef(null);
  const audioCtxRef = useRef(null);
  const playTacticalBeep = useCallback((freq, durationMs = 120, type = "sine") => {
    if (!isAudioEnabled) return;
    try {
      if (!audioCtxRef.current) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (AudioContextClass) audioCtxRef.current = new AudioContextClass();
      }
      if (audioCtxRef.current && audioCtxRef.current.state === "suspended") {
        audioCtxRef.current.resume();
      }
      if (audioCtxRef.current) {
        const osc = audioCtxRef.current.createOscillator();
        const gain = audioCtxRef.current.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, audioCtxRef.current.currentTime);
        gain.gain.setValueAtTime(0.04, audioCtxRef.current.currentTime);
        gain.gain.exponentialRampToValueAtTime(1e-4, audioCtxRef.current.currentTime + durationMs / 1e3);
        osc.connect(gain);
        gain.connect(audioCtxRef.current.destination);
        osc.start();
        osc.stop(audioCtxRef.current.currentTime + durationMs / 1e3);
      }
    } catch {
    }
  }, [isAudioEnabled]);
  useEffect(() => {
    let animFrame;
    let lastTime = performance.now();
    const loop = (time) => {
      const deltaSec = (time - lastTime) / 1e3;
      lastTime = time;
      if (isRadarScanning) {
        const degPerSec = radarSpeedRpm * 360 / 60;
        setRadarSweepAngle((prev) => (prev + degPerSec * deltaSec) % 360);
      }
      animFrame = requestAnimationFrame(loop);
    };
    animFrame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animFrame);
  }, [isRadarScanning, radarSpeedRpm]);
  const handlePingHost = useCallback((hostId) => {
    const host = hosts.find((h) => h.id === hostId);
    if (!host) return;
    onLogMessage?.(`[RADAR LAN - ICMP PING] Wysłano zapytanie ICMP Echo do ${host.ip} (${host.hostname})...`);
    playTacticalBeep(880, 80, "sine");
    setTimeout(() => {
      setHosts((prev) => prev.map((h) => {
        if (h.id !== hostId) return h;
        if (h.status === "timeout") {
          const willRecover = Math.random() > 0.6;
          if (willRecover) {
            playTacticalBeep(1200, 150, "triangle");
            onLogMessage?.(`[RADAR LAN - SUKCES] Host ${h.ip} odpowiedział na ping po resecie (RTT: 4.8 ms).`);
            return {
              ...h,
              status: "odpowiedział na ping",
              pingMs: 4.8,
              packetLossPercent: 0,
              ttl: 64,
              lastSeenTimestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString()
            };
          } else {
            playTacticalBeep(240, 200, "sawtooth");
            onLogMessage?.(`[RADAR LAN - TIMEOUT] Host ${h.ip} nadal nie odpowiada (100% utraty pakietów).`);
            return h;
          }
        } else {
          const newPing = Math.max(0.2, Number((h.pingMs ? h.pingMs * (0.85 + Math.random() * 0.3) : 2.5).toFixed(1)));
          playTacticalBeep(1050, 100, "sine");
          onLogMessage?.(`[RADAR LAN - ODPOWIEDŹ] ${h.ip} odpowiedział w ${newPing} ms (TTL: ${h.ttl || 64}).`);
          return {
            ...h,
            status: "odpowiedział na ping",
            pingMs: newPing,
            lastSeenTimestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString()
          };
        }
      }));
    }, 450);
  }, [hosts, onLogMessage, playTacticalBeep]);
  const handleToggleIsolation = useCallback((hostId) => {
    setHosts((prev) => prev.map((h) => {
      if (h.id !== hostId) return h;
      const willIsolate = !h.isIsolated;
      if (willIsolate) {
        onLogMessage?.(`[TARCZA SIECIOWA] Odizolowano host ${h.ip} (${h.hostname})! Wstrzyknięto regułę odrzucania pakietów WFP (Drop Inbound/Outbound).`);
        playTacticalBeep(450, 250, "sawtooth");
      } else {
        onLogMessage?.(`[TARCZA SIECIOWA] Odblokowano komunikację dla ${h.ip}.`);
        playTacticalBeep(900, 150, "sine");
      }
      return {
        ...h,
        isIsolated: willIsolate,
        status: willIsolate ? "timeout" : "odpowiedział na ping",
        packetLossPercent: willIsolate ? 100 : 0
      };
    }));
  }, [onLogMessage, playTacticalBeep]);
  const handleStartFullSubnetScan = () => {
    if (isSubnetScanRunning) return;
    setIsSubnetScanRunning(true);
    setSubnetScanProgress(0);
    onLogMessage?.(`[RADAR LAN] Rozpoczęto pełne skanowanie radarowe podsieci ${currentSubnet} (254 adresy)...`);
    playTacticalBeep(980, 200, "triangle");
    let currentStep = 1;
    const totalSteps = 254;
    const interval = setInterval(() => {
      currentStep += 14;
      if (currentStep >= totalSteps) {
        currentStep = totalSteps;
        clearInterval(interval);
        setIsSubnetScanRunning(false);
        setSubnetScanProgress(100);
        onLogMessage?.(`[RADAR LAN] Skanowanie radarowe podsieci ${currentSubnet} zakończone sukcesem! Zmapowano 12 hostów.`);
        playTacticalBeep(1400, 300, "triangle");
      } else {
        setSubnetScanProgress(Math.round(currentStep / totalSteps * 100));
        setCurrentlyProbedIp(`192.168.1.${currentStep}`);
        if (currentStep % 28 === 0) {
          playTacticalBeep(700 + currentStep * 2, 50, "sine");
        }
      }
    }, 120);
  };
  const filteredHosts = useMemo(() => {
    return hosts.filter((host) => {
      if (statusFilter !== "ALL" && host.status !== statusFilter) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return host.ip.toLowerCase().includes(q) || host.hostname.toLowerCase().includes(q) || host.mac.toLowerCase().includes(q) || host.deviceRole.toLowerCase().includes(q);
      }
      return true;
    });
  }, [hosts, statusFilter, searchQuery]);
  const selectedHost = useMemo(() => {
    return hosts.find((h) => h.id === selectedHostId) || hosts[0] || null;
  }, [hosts, selectedHostId]);
  const stats = useMemo(() => {
    const total = hosts.length;
    const active = hosts.filter((h) => h.status === "aktywny").length;
    const responded = hosts.filter((h) => h.status === "odpowiedział na ping").length;
    const timeout = hosts.filter((h) => h.status === "timeout").length;
    const threats = hosts.filter((h) => h.threatFlag).length;
    const pingHosts = hosts.filter((h) => typeof h.pingMs === "number");
    const avgPing = pingHosts.length > 0 ? (pingHosts.reduce((acc, h) => acc + (h.pingMs || 0), 0) / pingHosts.length).toFixed(1) : "0.0";
    return { total, active, responded, timeout, threats, avgPing };
  }, [hosts]);
  const handleCopyIp = (ip) => {
    navigator.clipboard.writeText(ip);
    setCopiedIp(ip);
    setTimeout(() => setCopiedIp(null), 1800);
  };
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(centerX, centerY) - 26;
    ctx.fillStyle = "#020705";
    ctx.fillRect(0, 0, width, height);
    const radialGrad = ctx.createRadialGradient(centerX, centerY, 5, centerX, centerY, radius);
    radialGrad.addColorStop(0, "rgba(0, 50, 30, 0.85)");
    radialGrad.addColorStop(0.6, "rgba(0, 25, 15, 0.92)");
    radialGrad.addColorStop(1, "rgba(1, 12, 8, 0.99)");
    ctx.fillStyle = radialGrad;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.fill();
    const subnetRings = [
      { ratio: 0.3, label: ".1 - .64 (Brama & Rdzeń)" },
      { ratio: 0.55, label: ".65 - .128 (Serwery & Drony)" },
      { ratio: 0.75, label: ".129 - .192 (Stacje & Peryferia)" },
      { ratio: 0.95, label: ".193 - .254 (Perymetr Zewnętrzny)" }
    ];
    subnetRings.forEach((ring) => {
      const r = radius * ring.ratio;
      ctx.beginPath();
      ctx.arc(centerX, centerY, r, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(0, 255, 136, 0.18)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.font = '8px "JetBrains Mono", monospace';
      ctx.fillStyle = "rgba(0, 255, 136, 0.45)";
      ctx.fillText(ring.label, centerX + 6, centerY - r + 11);
    });
    for (let deg = 0; deg < 360; deg += 30) {
      const rad = (deg - 90) * (Math.PI / 180);
      const isCardinal = deg % 90 === 0;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(centerX + radius * Math.cos(rad), centerY + radius * Math.sin(rad));
      ctx.strokeStyle = isCardinal ? "rgba(0, 255, 150, 0.35)" : "rgba(0, 255, 100, 0.1)";
      ctx.lineWidth = isCardinal ? 1.4 : 0.6;
      ctx.stroke();
      if (isCardinal) {
        const xLbl = centerX + (radius + 14) * Math.cos(rad);
        const yLbl = centerY + (radius + 14) * Math.sin(rad);
        ctx.font = "bold 9px monospace";
        ctx.fillStyle = "#10b981";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(`${deg}°`, xLbl, yLbl);
      }
    }
    ctx.beginPath();
    ctx.arc(centerX, centerY, 8, 0, Math.PI * 2);
    ctx.fillStyle = "#10b981";
    ctx.shadowColor = "#10b981";
    ctx.shadowBlur = 12;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.font = "bold 8px monospace";
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.fillText("SENTINEL .100", centerX, centerY + 18);
    const sweepRad = (radarSweepAngle - 90) * (Math.PI / 180);
    const trailSegments = 24;
    const trailAngle = 0.52;
    for (let i = 0; i < trailSegments; i++) {
      const startA = sweepRad - trailAngle * (i + 1) / trailSegments;
      const endA = sweepRad - trailAngle * i / trailSegments;
      const alpha = (1 - i / trailSegments) * 0.25;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.arc(centerX, centerY, radius, startA, endA);
      ctx.closePath();
      ctx.fillStyle = `rgba(16, 185, 129, ${alpha})`;
      ctx.fill();
    }
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(centerX + radius * Math.cos(sweepRad), centerY + radius * Math.sin(sweepRad));
    ctx.strokeStyle = "rgba(255, 255, 255, 0.95)";
    ctx.lineWidth = 2;
    ctx.shadowColor = "#10b981";
    ctx.shadowBlur = 8;
    ctx.stroke();
    ctx.shadowBlur = 0;
    hosts.forEach((host) => {
      const rad = (host.radarBearingDeg - 90) * (Math.PI / 180);
      const dist = radius * host.radarDistanceRatio;
      const x = centerX + dist * Math.cos(rad);
      const y = centerY + dist * Math.sin(rad);
      const isSelected = host.id === selectedHostId;
      const isAngleHit = Math.abs((radarSweepAngle - host.radarBearingDeg + 360) % 360) < 18;
      let nodeColor = "#10b981";
      let glowColor = "rgba(16, 185, 129, 0.9)";
      if (host.status === "odpowiedział na ping") {
        nodeColor = "#06b6d4";
        glowColor = "rgba(6, 182, 212, 0.85)";
      } else if (host.status === "timeout") {
        nodeColor = "#f43f5e";
        glowColor = "rgba(244, 63, 94, 0.85)";
      }
      if (host.threatFlag) {
        nodeColor = "#ff003c";
        glowColor = "rgba(255, 0, 60, 0.95)";
      }
      if (isAngleHit) {
        ctx.beginPath();
        ctx.arc(x, y, 16, 0, Math.PI * 2);
        ctx.strokeStyle = glowColor;
        ctx.lineWidth = 1.8;
        ctx.stroke();
      }
      ctx.beginPath();
      if (host.status === "timeout") {
        ctx.arc(x, y, isSelected ? 7 : 5, 0, Math.PI * 2);
        ctx.strokeStyle = nodeColor;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x - 3, y - 3);
        ctx.lineTo(x + 3, y + 3);
        ctx.moveTo(x + 3, y - 3);
        ctx.lineTo(x - 3, y + 3);
        ctx.strokeStyle = "#f43f5e";
        ctx.lineWidth = 1.2;
        ctx.stroke();
      } else {
        ctx.arc(x, y, isSelected ? 8 : 6, 0, Math.PI * 2);
        ctx.fillStyle = nodeColor;
        ctx.shadowColor = nodeColor;
        ctx.shadowBlur = isSelected ? 16 : 8;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      if (isSelected) {
        ctx.beginPath();
        ctx.arc(x, y, 15, 0, Math.PI * 2);
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.8;
        ctx.setLineDash([3, 3]);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.font = 'bold 8.5px "JetBrains Mono", monospace';
      ctx.fillStyle = isSelected ? "#ffffff" : nodeColor;
      ctx.textAlign = "center";
      ctx.fillText(host.ip.split(".").slice(-2).join("."), x, y - 10);
    });
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius + 2, 0, Math.PI * 2);
    ctx.strokeStyle = "#10b981";
    ctx.lineWidth = 2.5;
    ctx.shadowColor = "#10b981";
    ctx.shadowBlur = 6;
    ctx.stroke();
    ctx.shadowBlur = 0;
  }, [radarSweepAngle, hosts, selectedHostId]);
  const handleCanvasClick = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;
    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(centerX, centerY) - 26;
    for (const host of hosts) {
      const rad = (host.radarBearingDeg - 90) * (Math.PI / 180);
      const dist = radius * host.radarDistanceRatio;
      const hx = centerX + dist * Math.cos(rad);
      const hy = centerY + dist * Math.sin(rad);
      if (Math.hypot(clickX - hx, clickY - hy) < 22) {
        setSelectedHostId(host.id);
        playTacticalBeep(1100, 80, "sine");
        onLogMessage?.(`[RADAR LAN] Wybrano host ${host.ip} (${host.hostname}).`);
        return;
      }
    }
  };
  const getDeviceIcon = (type) => {
    switch (type) {
      case "ROUTER_GATEWAY":
        return /* @__PURE__ */ jsxDEV(Router, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
          fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
          lineNumber: 682,
          columnNumber: 16
        }, this);
      case "WORKSTATION":
        return /* @__PURE__ */ jsxDEV(Laptop, { className: "w-4 h-4 text-blue-400" }, void 0, false, {
          fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
          lineNumber: 684,
          columnNumber: 16
        }, this);
      case "SERVER":
        return /* @__PURE__ */ jsxDEV(Server, { className: "w-4 h-4 text-purple-400" }, void 0, false, {
          fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
          lineNumber: 686,
          columnNumber: 16
        }, this);
      case "IOT_DEVICE":
        return /* @__PURE__ */ jsxDEV(Cpu, { className: "w-4 h-4 text-amber-400" }, void 0, false, {
          fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
          lineNumber: 688,
          columnNumber: 16
        }, this);
      case "CAMERA_IP":
        return /* @__PURE__ */ jsxDEV(Camera, { className: "w-4 h-4 text-cyan-400" }, void 0, false, {
          fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
          lineNumber: 690,
          columnNumber: 16
        }, this);
      case "MOBILE_DEVICE":
        return /* @__PURE__ */ jsxDEV(Smartphone, { className: "w-4 h-4 text-teal-400" }, void 0, false, {
          fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
          lineNumber: 692,
          columnNumber: 16
        }, this);
      case "SECURITY_PROBE":
        return /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-4 h-4 text-emerald-300" }, void 0, false, {
          fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
          lineNumber: 694,
          columnNumber: 16
        }, this);
      case "ROGUE_OVERLAY":
        return /* @__PURE__ */ jsxDEV(AlertOctagon, { className: "w-4 h-4 text-rose-500 animate-pulse" }, void 0, false, {
          fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
          lineNumber: 696,
          columnNumber: 16
        }, this);
      default:
        return /* @__PURE__ */ jsxDEV(Globe, { className: "w-4 h-4 text-slate-400" }, void 0, false, {
          fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
          lineNumber: 698,
          columnNumber: 16
        }, this);
    }
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "space-y-6 font-mono text-xs", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "p-5 rounded-2xl bg-gradient-to-r from-slate-950 via-emerald-950/70 to-slate-950 border border-emerald-500/40 shadow-xl relative overflow-hidden", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-3", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "p-3 rounded-xl bg-emerald-950/90 border border-emerald-400 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.25)]", children: /* @__PURE__ */ jsxDEV(Radio, { className: "w-6 h-6 text-emerald-400 animate-pulse" }, void 0, false, {
            fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
            lineNumber: 709,
            columnNumber: 15
          }, this) }, void 0, false, {
            fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
            lineNumber: 708,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
              /* @__PURE__ */ jsxDEV("h3", { className: "text-base sm:text-lg font-black text-white tracking-wide", children: "SKANER RADAROWY SIECI LOKALNEJ IP (LAN RADAR SWEEP)" }, void 0, false, {
                fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                lineNumber: 713,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-500 text-[10px] font-bold", children: currentSubnet }, void 0, false, {
                fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                lineNumber: 716,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-500 text-[10px] font-bold", children: [
                "ŚR. PING: ",
                stats.avgPing,
                " ms"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                lineNumber: 719,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
              lineNumber: 712,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-300 mt-1 max-w-2xl font-sans", children: [
              "Aktywne monitorowanie urządzeń w sieci lokalnej w czasie rzeczywistym. Wiązka radaru periodycznie sonduje pasmo IP (ICMP Echo + ARP Ping) i kategoryzuje statusy: ",
              /* @__PURE__ */ jsxDEV("strong", { className: "text-emerald-400", children: "aktywny" }, void 0, false, {
                fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                lineNumber: 724,
                columnNumber: 179
              }, this),
              ", ",
              /* @__PURE__ */ jsxDEV("strong", { className: "text-cyan-400", children: "odpowiedział na ping" }, void 0, false, {
                fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                lineNumber: 724,
                columnNumber: 234
              }, this),
              " oraz ",
              /* @__PURE__ */ jsxDEV("strong", { className: "text-rose-400", children: "timeout" }, void 0, false, {
                fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                lineNumber: 724,
                columnNumber: 303
              }, this),
              "."
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
              lineNumber: 723,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
            lineNumber: 711,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
          lineNumber: 707,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap self-end lg:self-auto", children: [
          /* @__PURE__ */ jsxDEV(
            "select",
            {
              value: currentSubnet,
              onChange: (e) => {
                setCurrentSubnet(e.target.value);
                onLogMessage?.(`[RADAR LAN] Przełączono podsieć na ${e.target.value}.`);
              },
              className: "px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 text-xs font-bold cursor-pointer",
              children: [
                /* @__PURE__ */ jsxDEV("option", { value: "192.168.1.0/24", children: "192.168.1.0/24 (LAN Dom/Biuro)" }, void 0, false, {
                  fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                  lineNumber: 740,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("option", { value: "10.0.0.0/24", children: "10.0.0.0/24 (VLAN Operacyjny)" }, void 0, false, {
                  fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                  lineNumber: 741,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("option", { value: "172.16.4.0/24", children: "172.16.4.0/24 (Laboratorium Testowe)" }, void 0, false, {
                  fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                  lineNumber: 742,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
              lineNumber: 732,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleStartFullSubnetScan,
              disabled: isSubnetScanRunning,
              className: `px-3.5 py-1.5 rounded-xl font-bold flex items-center gap-1.5 shadow-lg transition-all cursor-pointer ${isSubnetScanRunning ? "bg-emerald-900 text-emerald-300 border border-emerald-600 animate-pulse" : "bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white border border-emerald-300"}`,
              children: [
                /* @__PURE__ */ jsxDEV(RefreshCw, { className: `w-3.5 h-3.5 ${isSubnetScanRunning ? "" : ""}` }, void 0, false, {
                  fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                  lineNumber: 755,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: isSubnetScanRunning ? `Skan (${subnetScanProgress}%)` : "Uruchom Skan Radarowy" }, void 0, false, {
                  fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                  lineNumber: 756,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
              lineNumber: 746,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setIsRadarScanning(!isRadarScanning),
              className: "px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs font-bold flex items-center gap-1.5 cursor-pointer",
              children: [
                isRadarScanning ? /* @__PURE__ */ jsxDEV(Pause, { className: "w-3.5 h-3.5 text-amber-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                  lineNumber: 764,
                  columnNumber: 34
                }, this) : /* @__PURE__ */ jsxDEV(Play, { className: "w-3.5 h-3.5 text-emerald-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                  lineNumber: 764,
                  columnNumber: 85
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: isRadarScanning ? "Pauza" : "Wznów" }, void 0, false, {
                  fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                  lineNumber: 765,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
              lineNumber: 760,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
          lineNumber: 730,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
        lineNumber: 706,
        columnNumber: 9
      }, this),
      isSubnetScanRunning && /* @__PURE__ */ jsxDEV("div", { className: "mt-4 pt-3 border-t border-emerald-900/60 space-y-1.5", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-[11px]", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-300 flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "w-2 h-2 rounded-full bg-emerald-400 animate-ping" }, void 0, false, {
              fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
              lineNumber: 775,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: [
              "Sonduję adres IP: ",
              /* @__PURE__ */ jsxDEV("strong", { className: "text-white", children: currentlyProbedIp }, void 0, false, {
                fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                lineNumber: 776,
                columnNumber: 41
              }, this),
              " (ICMP Echo Request + ARP Who-has)"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
              lineNumber: 776,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
            lineNumber: 774,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 font-bold", children: [
            subnetScanProgress,
            "% ukończono"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
            lineNumber: 778,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
          lineNumber: 773,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-emerald-900", children: /* @__PURE__ */ jsxDEV(
          "div",
          {
            className: "bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400 h-full transition-all duration-150",
            style: { width: `${subnetScanProgress}%` }
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
            lineNumber: 781,
            columnNumber: 15
          },
          this
        ) }, void 0, false, {
          fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
          lineNumber: 780,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
        lineNumber: 772,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "mt-4 grid grid-cols-2 sm:grid-cols-5 gap-2 pt-3 border-t border-slate-800/80", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-xl bg-slate-950/80 border border-slate-800", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400 block uppercase", children: "Wykryte IP w LAN" }, void 0, false, {
            fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
            lineNumber: 792,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-sm font-black text-white", children: [
            stats.total,
            " adresów"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
            lineNumber: 793,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
          lineNumber: 791,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-xl bg-slate-950/80 border border-emerald-900/60", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-emerald-400 block uppercase flex items-center gap-1", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" }, void 0, false, {
              fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
              lineNumber: 798,
              columnNumber: 15
            }, this),
            "Aktywny"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
            lineNumber: 797,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-sm font-black text-emerald-300", children: [
            stats.active,
            " hostów"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
            lineNumber: 801,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
          lineNumber: 796,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-xl bg-slate-950/80 border border-cyan-900/60", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-cyan-400 block uppercase flex items-center gap-1", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "w-1.5 h-1.5 rounded-full bg-cyan-400" }, void 0, false, {
              fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
              lineNumber: 806,
              columnNumber: 15
            }, this),
            "Odpowiedział na ping"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
            lineNumber: 805,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-sm font-black text-cyan-300", children: [
            stats.responded,
            " hostów"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
            lineNumber: 809,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
          lineNumber: 804,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-xl bg-slate-950/80 border border-rose-900/60", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-rose-400 block uppercase flex items-center gap-1", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "w-1.5 h-1.5 rounded-full bg-rose-500" }, void 0, false, {
              fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
              lineNumber: 814,
              columnNumber: 15
            }, this),
            "Timeout (Brak odp.)"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
            lineNumber: 813,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-sm font-black text-rose-400", children: [
            stats.timeout,
            " hostów"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
            lineNumber: 817,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
          lineNumber: 812,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-xl bg-slate-950/80 border border-amber-900/60 col-span-2 sm:col-span-1", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-amber-400 block uppercase flex items-center gap-1", children: [
            /* @__PURE__ */ jsxDEV(AlertTriangle, { className: "w-3 h-3 text-amber-400" }, void 0, false, {
              fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
              lineNumber: 822,
              columnNumber: 15
            }, this),
            "Zagrożenia / Pasożyty"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
            lineNumber: 821,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-sm font-black text-amber-300", children: [
            stats.threats,
            " podejrzane"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
            lineNumber: 825,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
          lineNumber: 820,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
        lineNumber: 790,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
      lineNumber: 705,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-6", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-5 space-y-4", children: /* @__PURE__ */ jsxDEV("div", { className: "p-5 rounded-2xl bg-gradient-to-b from-slate-950 via-[#030d07] to-slate-950 border-2 border-emerald-500/50 shadow-[0_0_40px_rgba(16,185,129,0.18)] flex flex-col items-center justify-center relative overflow-hidden", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "w-full flex items-center justify-between pb-3 mb-2 border-b border-emerald-900/60 text-[11px] text-emerald-400", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "w-2 h-2 rounded-full bg-emerald-400 animate-ping" }, void 0, false, {
              fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
              lineNumber: 840,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "font-bold tracking-wider text-white", children: "RADAR SIECIOWY IP" }, void 0, false, {
              fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
              lineNumber: 841,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
            lineNumber: 839,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400", children: [
            "Azymut: ",
            Math.round(radarSweepAngle),
            "° | ",
            radarSpeedRpm,
            " RPM"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
            lineNumber: 843,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
          lineNumber: 838,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "relative w-full max-w-[420px] aspect-square flex items-center justify-center", children: [
          /* @__PURE__ */ jsxDEV(
            "canvas",
            {
              ref: canvasRef,
              width: 420,
              height: 420,
              onClick: handleCanvasClick,
              className: "rounded-full cursor-crosshair border-2 border-emerald-400/60 shadow-[0_0_40px_rgba(16,185,129,0.22)] w-full h-full"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
              lineNumber: 850,
              columnNumber: 15
            },
            this
          ),
          isRadarScanning && /* @__PURE__ */ jsxDEV(
            motion.div,
            {
              className: "absolute rounded-full border border-emerald-400/40 pointer-events-none",
              style: { left: "50%", top: "50%" },
              animate: {
                width: ["0%", "94%"],
                height: ["0%", "94%"],
                x: "-50%",
                y: "-50%",
                opacity: [0.75, 0]
              },
              transition: { duration: 2.8, repeat: Infinity, ease: "easeOut" }
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
              lineNumber: 860,
              columnNumber: 17
            },
            this
          ),
          /* @__PURE__ */ jsxDEV("div", { className: "absolute bottom-2 left-2 px-2 py-1 rounded bg-black/85 border border-emerald-800 text-[10px] text-emerald-400", children: [
            "Perymetr: ",
            hosts.length,
            " węzłów"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
            lineNumber: 875,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "absolute top-2 right-2 px-2 py-1 rounded bg-black/85 border border-cyan-800 text-[10px] text-cyan-300", children: "ARP / ICMP Polling" }, void 0, false, {
            fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
            lineNumber: 879,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
          lineNumber: 849,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "mt-4 w-full flex items-center justify-between gap-3 text-xs px-2 pt-2 border-t border-slate-900", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 text-[11px]", children: "Prędkość Wiązki:" }, void 0, false, {
            fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
            lineNumber: 886,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV(
              "input",
              {
                type: "range",
                min: "12",
                max: "50",
                value: radarSpeedRpm,
                onChange: (e) => setRadarSpeedRpm(Number(e.target.value)),
                className: "w-24 accent-emerald-500 cursor-pointer"
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                lineNumber: 888,
                columnNumber: 17
              },
              this
            ),
            /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 font-bold", children: [
              radarSpeedRpm,
              " RPM"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
              lineNumber: 896,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
            lineNumber: 887,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
          lineNumber: 885,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "mt-3 w-full grid grid-cols-3 gap-1.5 text-[9px] text-center pt-2 border-t border-slate-900", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "p-1 rounded bg-emerald-950/50 border border-emerald-500/40 text-emerald-300 flex items-center justify-center gap-1", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "w-2 h-2 rounded-full bg-emerald-400" }, void 0, false, {
              fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
              lineNumber: 903,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "aktywny" }, void 0, false, {
              fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
              lineNumber: 904,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
            lineNumber: 902,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "p-1 rounded bg-cyan-950/50 border border-cyan-500/40 text-cyan-300 flex items-center justify-center gap-1", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "w-2 h-2 rounded-full bg-cyan-400" }, void 0, false, {
              fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
              lineNumber: 907,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "odpowiedział" }, void 0, false, {
              fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
              lineNumber: 908,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
            lineNumber: 906,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "p-1 rounded bg-rose-950/50 border border-rose-500/40 text-rose-300 flex items-center justify-center gap-1", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "w-2 h-2 rounded-full bg-rose-500" }, void 0, false, {
              fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
              lineNumber: 911,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "timeout" }, void 0, false, {
              fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
              lineNumber: 912,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
            lineNumber: 910,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
          lineNumber: 901,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
        lineNumber: 835,
        columnNumber: 11
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
        lineNumber: 834,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-7 space-y-4", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3", children: /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center rounded-xl bg-slate-950 border border-slate-800 p-1 flex-wrap gap-1", children: [
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: () => setStatusFilter("ALL"),
                className: `px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${statusFilter === "ALL" ? "bg-slate-700 text-white shadow" : "text-slate-400 hover:text-white"}`,
                children: [
                  "Wszystkie (",
                  hosts.length,
                  ")"
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                lineNumber: 927,
                columnNumber: 17
              },
              this
            ),
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: () => setStatusFilter("aktywny"),
                className: `px-2.5 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1 transition-all cursor-pointer ${statusFilter === "aktywny" ? "bg-emerald-600 text-white shadow-sm" : "text-emerald-400/80 hover:text-emerald-300"}`,
                children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "w-1.5 h-1.5 rounded-full bg-emerald-400" }, void 0, false, {
                    fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                    lineNumber: 946,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: [
                    "Aktywny (",
                    stats.active,
                    ")"
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                    lineNumber: 947,
                    columnNumber: 19
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                lineNumber: 938,
                columnNumber: 17
              },
              this
            ),
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: () => setStatusFilter("odpowiedział na ping"),
                className: `px-2.5 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1 transition-all cursor-pointer ${statusFilter === "odpowiedział na ping" ? "bg-cyan-600 text-white shadow-sm" : "text-cyan-400/80 hover:text-cyan-300"}`,
                children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "w-1.5 h-1.5 rounded-full bg-cyan-400" }, void 0, false, {
                    fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                    lineNumber: 958,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: [
                    "Odpowiedział na ping (",
                    stats.responded,
                    ")"
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                    lineNumber: 959,
                    columnNumber: 19
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                lineNumber: 950,
                columnNumber: 17
              },
              this
            ),
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: () => setStatusFilter("timeout"),
                className: `px-2.5 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1 transition-all cursor-pointer ${statusFilter === "timeout" ? "bg-rose-600 text-white shadow-sm" : "text-rose-400/80 hover:text-rose-300"}`,
                children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "w-1.5 h-1.5 rounded-full bg-rose-400" }, void 0, false, {
                    fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                    lineNumber: 970,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: [
                    "Timeout (",
                    stats.timeout,
                    ")"
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                    lineNumber: 971,
                    columnNumber: 19
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                lineNumber: 962,
                columnNumber: 17
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
            lineNumber: 926,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "relative min-w-[180px]", children: [
            /* @__PURE__ */ jsxDEV(Search, { className: "w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500" }, void 0, false, {
              fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
              lineNumber: 977,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV(
              "input",
              {
                type: "text",
                placeholder: "Szukaj IP, hosta, MAC...",
                value: searchQuery,
                onChange: (e) => setSearchQuery(e.target.value),
                className: "w-full pl-8 pr-3 py-1.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-emerald-500 transition-colors"
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                lineNumber: 978,
                columnNumber: 17
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
            lineNumber: 976,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
          lineNumber: 923,
          columnNumber: 13
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
          lineNumber: 922,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "space-y-2 max-h-[460px] overflow-y-auto pr-1", children: filteredHosts.length === 0 ? /* @__PURE__ */ jsxDEV("div", { className: "p-8 text-center bg-slate-900/60 rounded-2xl border border-slate-800 text-slate-500", children: "Brak hostów spełniających wybrane kryteria filtra." }, void 0, false, {
          fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
          lineNumber: 992,
          columnNumber: 15
        }, this) : filteredHosts.map((host) => {
          const isSelected = host.id === selectedHostId;
          const isThreat = host.threatFlag;
          const statusBadge = host.status === "aktywny" ? /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded-full bg-emerald-950 border border-emerald-500/80 text-emerald-300 font-bold text-[10px] flex items-center gap-1", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" }, void 0, false, {
              fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
              lineNumber: 1003,
              columnNumber: 21
            }, this),
            "aktywny"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
            lineNumber: 1002,
            columnNumber: 19
          }, this) : host.status === "odpowiedział na ping" ? /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded-full bg-cyan-950 border border-cyan-500/80 text-cyan-300 font-bold text-[10px] flex items-center gap-1", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "w-1.5 h-1.5 rounded-full bg-cyan-400" }, void 0, false, {
              fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
              lineNumber: 1008,
              columnNumber: 21
            }, this),
            "odpowiedział na ping (",
            host.pingMs,
            " ms)"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
            lineNumber: 1007,
            columnNumber: 19
          }, this) : /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded-full bg-rose-950 border border-rose-500/80 text-rose-300 font-bold text-[10px] flex items-center gap-1", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "w-1.5 h-1.5 rounded-full bg-rose-500" }, void 0, false, {
              fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
              lineNumber: 1013,
              columnNumber: 21
            }, this),
            "timeout (brak odpowiedzi)"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
            lineNumber: 1012,
            columnNumber: 19
          }, this);
          return /* @__PURE__ */ jsxDEV(
            "div",
            {
              onClick: () => {
                setSelectedHostId(host.id);
                playTacticalBeep(920, 60, "sine");
              },
              className: `p-3.5 rounded-xl border transition-all cursor-pointer relative overflow-hidden ${isSelected ? isThreat ? "bg-red-950/30 border-red-500 shadow-[0_0_15px_rgba(255,0,60,0.2)]" : "bg-emerald-950/30 border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.2)]" : isThreat ? "bg-slate-900/80 border-red-900/50 hover:border-red-600/70" : "bg-slate-900/80 border-slate-800 hover:border-slate-700"}`,
              children: [
                isThreat && /* @__PURE__ */ jsxDEV("div", { className: "absolute top-0 right-0 px-2 py-0.5 bg-red-600 text-white font-bold text-[8px] rounded-bl-lg tracking-wider", children: "PASOŻYT / GNIDA" }, void 0, false, {
                  fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                  lineNumber: 1036,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2", children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2.5", children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "p-2 rounded-lg bg-slate-950 border border-slate-800", children: getDeviceIcon(host.deviceType) }, void 0, false, {
                      fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                      lineNumber: 1043,
                      columnNumber: 25
                    }, this),
                    /* @__PURE__ */ jsxDEV("div", { children: [
                      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
                        /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-white text-xs tracking-wider", children: host.ip }, void 0, false, {
                          fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                          lineNumber: 1048,
                          columnNumber: 29
                        }, this),
                        /* @__PURE__ */ jsxDEV(
                          "button",
                          {
                            onClick: (e) => {
                              e.stopPropagation();
                              handleCopyIp(host.ip);
                            },
                            className: "text-slate-500 hover:text-white transition-colors cursor-pointer",
                            title: "Kopiuj adres IP",
                            children: copiedIp === host.ip ? /* @__PURE__ */ jsxDEV(Check, { className: "w-3 h-3 text-emerald-400" }, void 0, false, {
                              fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                              lineNumber: 1059,
                              columnNumber: 55
                            }, this) : /* @__PURE__ */ jsxDEV(Copy, { className: "w-3 h-3" }, void 0, false, {
                              fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                              lineNumber: 1059,
                              columnNumber: 104
                            }, this)
                          },
                          void 0,
                          false,
                          {
                            fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                            lineNumber: 1051,
                            columnNumber: 29
                          },
                          this
                        ),
                        statusBadge
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                        lineNumber: 1047,
                        columnNumber: 27
                      }, this),
                      /* @__PURE__ */ jsxDEV("span", { className: "text-[11px] text-slate-300 block font-sans", children: host.hostname }, void 0, false, {
                        fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                        lineNumber: 1063,
                        columnNumber: 27
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                      lineNumber: 1046,
                      columnNumber: 25
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                    lineNumber: 1042,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 self-end sm:self-auto", children: [
                    host.pingMs !== void 0 && host.status !== "timeout" && /* @__PURE__ */ jsxDEV("div", { className: "text-right", children: [
                      /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400 block", children: "Opóźnienie RTT" }, void 0, false, {
                        fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                        lineNumber: 1073,
                        columnNumber: 29
                      }, this),
                      /* @__PURE__ */ jsxDEV("span", { className: `text-xs font-bold ${host.pingMs < 3 ? "text-emerald-400" : host.pingMs < 15 ? "text-cyan-400" : "text-amber-400"}`, children: [
                        host.pingMs,
                        " ms"
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                        lineNumber: 1074,
                        columnNumber: 29
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                      lineNumber: 1072,
                      columnNumber: 27
                    }, this),
                    /* @__PURE__ */ jsxDEV(
                      "button",
                      {
                        onClick: (e) => {
                          e.stopPropagation();
                          handlePingHost(host.id);
                        },
                        className: "px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-200 text-[10px] font-bold flex items-center gap-1 transition-all cursor-pointer",
                        title: "Wyślij natychmiastowe zapytanie ICMP ping",
                        children: [
                          /* @__PURE__ */ jsxDEV(Zap, { className: "w-3 h-3 text-yellow-300" }, void 0, false, {
                            fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                            lineNumber: 1090,
                            columnNumber: 27
                          }, this),
                          /* @__PURE__ */ jsxDEV("span", { children: "Pinguj" }, void 0, false, {
                            fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                            lineNumber: 1091,
                            columnNumber: 27
                          }, this)
                        ]
                      },
                      void 0,
                      true,
                      {
                        fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                        lineNumber: 1082,
                        columnNumber: 25
                      },
                      this
                    )
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                    lineNumber: 1070,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                  lineNumber: 1041,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "mt-2.5 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px] text-slate-400 flex-wrap gap-2", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "truncate max-w-xs", children: host.deviceRole }, void 0, false, {
                    fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                    lineNumber: 1098,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-3", children: [
                    /* @__PURE__ */ jsxDEV("span", { children: [
                      "MAC: ",
                      /* @__PURE__ */ jsxDEV("strong", { className: "text-slate-300", children: host.mac }, void 0, false, {
                        fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                        lineNumber: 1100,
                        columnNumber: 36
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                      lineNumber: 1100,
                      columnNumber: 25
                    }, this),
                    host.openPorts.length > 0 && /* @__PURE__ */ jsxDEV("span", { children: [
                      "Porty: ",
                      /* @__PURE__ */ jsxDEV("strong", { className: "text-cyan-400", children: host.openPorts.join(", ") }, void 0, false, {
                        fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                        lineNumber: 1102,
                        columnNumber: 40
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                      lineNumber: 1102,
                      columnNumber: 27
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: [
                      "Azymut: ",
                      /* @__PURE__ */ jsxDEV("strong", { className: "text-emerald-400", children: [
                        host.radarBearingDeg,
                        "°"
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                        lineNumber: 1104,
                        columnNumber: 39
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                      lineNumber: 1104,
                      columnNumber: 25
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                    lineNumber: 1099,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                  lineNumber: 1097,
                  columnNumber: 21
                }, this)
              ]
            },
            host.id,
            true,
            {
              fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
              lineNumber: 1019,
              columnNumber: 19
            },
            this
          );
        }) }, void 0, false, {
          fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
          lineNumber: 990,
          columnNumber: 11
        }, this),
        selectedHost && /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-2xl bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border border-slate-800 space-y-3", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pb-2 border-b border-slate-800", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "p-1.5 rounded-lg bg-emerald-950 border border-emerald-500/50", children: getDeviceIcon(selectedHost.deviceType) }, void 0, false, {
                fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                lineNumber: 1118,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("div", { children: [
                /* @__PURE__ */ jsxDEV("h4", { className: "font-bold text-white text-xs", children: [
                  "SZCZEGÓŁOWA TELEMETRIA HOSTA: ",
                  selectedHost.ip
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                  lineNumber: 1122,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400 font-sans", children: selectedHost.deviceRole }, void 0, false, {
                  fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                  lineNumber: 1125,
                  columnNumber: 21
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                lineNumber: 1121,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
              lineNumber: 1117,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
              selectedHost.threatFlag && /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded bg-red-950 text-red-300 border border-red-500 text-[9px] font-bold animate-pulse", children: "WYKRYTO AGRESJĘ" }, void 0, false, {
                fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                lineNumber: 1133,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: () => handleToggleIsolation(selectedHost.id),
                  className: `px-2.5 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1 transition-all cursor-pointer ${selectedHost.isIsolated ? "bg-amber-600 text-white" : "bg-slate-900 border border-rose-700 text-rose-300 hover:bg-rose-950"}`,
                  children: [
                    /* @__PURE__ */ jsxDEV(Lock, { className: "w-3 h-3" }, void 0, false, {
                      fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                      lineNumber: 1145,
                      columnNumber: 21
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: selectedHost.isIsolated ? "Odblokuj Host" : "Izoluj w Zaporze (WFP)" }, void 0, false, {
                      fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                      lineNumber: 1146,
                      columnNumber: 21
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                  lineNumber: 1137,
                  columnNumber: 19
                },
                this
              )
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
              lineNumber: 1131,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
            lineNumber: 1116,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-2 text-[10px]", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-lg bg-slate-950 border border-slate-800", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 block", children: "Status Połączenia:" }, void 0, false, {
                fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                lineNumber: 1154,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: `font-bold ${selectedHost.status === "aktywny" ? "text-emerald-400" : selectedHost.status === "odpowiedział na ping" ? "text-cyan-400" : "text-rose-400"}`, children: selectedHost.status.toUpperCase() }, void 0, false, {
                fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                lineNumber: 1155,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
              lineNumber: 1153,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-lg bg-slate-950 border border-slate-800", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 block", children: "Czas RTT:" }, void 0, false, {
                fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                lineNumber: 1164,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-white font-bold", children: selectedHost.pingMs !== void 0 ? `${selectedHost.pingMs} ms` : "N/A (Timeout)" }, void 0, false, {
                fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                lineNumber: 1165,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
              lineNumber: 1163,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-lg bg-slate-950 border border-slate-800", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 block", children: "TTL Pakietu:" }, void 0, false, {
                fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                lineNumber: 1169,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-300 font-bold", children: selectedHost.ttl || "Utracony" }, void 0, false, {
                fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                lineNumber: 1170,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
              lineNumber: 1168,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-lg bg-slate-950 border border-slate-800", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 block", children: "Utrata Pakietów:" }, void 0, false, {
                fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                lineNumber: 1174,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: `font-bold ${selectedHost.packetLossPercent > 0 ? "text-rose-400" : "text-emerald-400"}`, children: [
                selectedHost.packetLossPercent,
                "%"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                lineNumber: 1175,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
              lineNumber: 1173,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
            lineNumber: 1152,
            columnNumber: 15
          }, this),
          selectedHost.threatDetails && /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-xl bg-red-950/30 border border-red-900/60 text-red-200 text-[10px] flex items-start gap-2", children: [
            /* @__PURE__ */ jsxDEV(AlertTriangle, { className: "w-4 h-4 text-red-400 shrink-0 mt-0.5" }, void 0, false, {
              fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
              lineNumber: 1184,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("div", { children: [
              /* @__PURE__ */ jsxDEV("strong", { className: "block text-red-400", children: "Analiza Heurystyczna Sentinel:" }, void 0, false, {
                fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                lineNumber: 1186,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: selectedHost.threatDetails }, void 0, false, {
                fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
                lineNumber: 1187,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
              lineNumber: 1185,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
            lineNumber: 1183,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
          lineNumber: 1115,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
        lineNumber: 919,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
      lineNumber: 831,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/LocalNetworkRadarScanner.tsx",
    lineNumber: 703,
    columnNumber: 5
  }, this);
};

