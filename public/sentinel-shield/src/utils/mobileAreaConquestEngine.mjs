export const INITIAL_CONNECTORS_REPORT = [
  {
    id: "conn-binder-ipc",
    name: "Binder IPC Master Bus (/dev/binder)",
    connectorType: "BINDER_IPC",
    gnidasDetectedCount: 14,
    gnidasPurgedCount: 0,
    threatDescription: "Przechwytywanie transakcji międzyprocesowych, próby wstrzykiwania Intentów z flagami FLAG_ACTIVITY_NEW_TASK.",
    securityStatus: "INFECTED",
    throughputBandwidth: "124.8 MB/s",
    firewallAction: "FILTERED",
    lastLog: "Wykryto 14 złośliwych wywołań transact() z nieautoryzowanego UID."
  },
  {
    id: "conn-content-provider",
    name: "Content Provider: Kontakty, SMS & Magazyn Danych",
    connectorType: "CONTENT_PROVIDER",
    gnidasDetectedCount: 9,
    gnidasPurgedCount: 0,
    threatDescription: "Próby wycieku kursorów bazodanowych SQLite oraz nieuprawniony odczyt kodów autoryzacyjnych 2FA SMS.",
    securityStatus: "INFECTED",
    throughputBandwidth: "45.2 MB/s",
    firewallAction: "SEALED",
    lastLog: "Zablokowano zapytanie query() do uri://sms/inbox bez zgody użytkownika."
  },
  {
    id: "conn-broadcast-receivers",
    name: "Broadcast Receivers (BOOT_COMPLETED, SMS_RECEIVED)",
    connectorType: "BROADCAST_RECEIVER",
    gnidasDetectedCount: 12,
    gnidasPurgedCount: 0,
    threatDescription: "Ukryte rejestracje odbiorników autostartu w tle, wybudzanie demonów po zmianie stanu sieci lub ładowarki.",
    securityStatus: "INFECTED",
    throughputBandwidth: "18.4 msg/s",
    firewallAction: "DISINFECTED",
    lastLog: "Zneutralizowano 12 odbiorników Intent-Filter podszywających się pod usługi systemowe."
  },
  {
    id: "conn-tcp-udp-sockets",
    name: "Gniazda Sieciowe TCP/UDP (Porty C2 443 & 8080)",
    connectorType: "TCP_UDP_SOCKET",
    gnidasDetectedCount: 8,
    gnidasPurgedCount: 0,
    threatDescription: "Otwarte gniazda Reverse Shell i próby transferu telemetrii na serwery botnetu.",
    securityStatus: "INFECTED",
    throughputBandwidth: "3.2 MB/s",
    firewallAction: "SEALED",
    lastLog: "Zerwano 8 nieautoryzowanych połączeń TCP SYN na porty zewnętrzne."
  },
  {
    id: "conn-unix-domain-sockets",
    name: "Unix Domain Sockets (/dev/socket/zygote, logd)",
    connectorType: "UNIX_DOMAIN_SOCKET",
    gnidasDetectedCount: 6,
    gnidasPurgedCount: 0,
    threatDescription: "Nieautoryzowane polecenia fork() i próby podglądu bufora logów systemowych logcat.",
    securityStatus: "INFECTED",
    throughputBandwidth: "88.1 MB/s",
    firewallAction: "FILTERED",
    lastLog: "Zablokowano komendę forkAndSpecialize() kierowaną do demona Zygote."
  },
  {
    id: "conn-shared-memory",
    name: "Pamięć Współdzielona (ashmem / /dev/ion)",
    connectorType: "SHARED_MEMORY",
    gnidasDetectedCount: 11,
    gnidasPurgedCount: 0,
    threatDescription: "Ukryte zrzucanie złośliwych bibliotek .so w anonimowych blokach pamięci podręcznej RAM.",
    securityStatus: "INFECTED",
    throughputBandwidth: "512 MB Pool",
    firewallAction: "DISINFECTED",
    lastLog: "Wyczyszczono 11 zanieczyszczonych deskryptorów fd w buforze ashmem."
  },
  {
    id: "conn-accessibility-api",
    name: "Usługi Dostępności & Hooki Nakładek TopMost",
    connectorType: "ACCESSIBILITY_API",
    gnidasDetectedCount: 16,
    gnidasPurgedCount: 0,
    threatDescription: "Agresywny keylogger Dostępności odczytujący dotknięcia ekranu i rysujący niewidoczne ramki dotyku.",
    securityStatus: "INFECTED",
    throughputBandwidth: "60 Hz Polling",
    firewallAction: "SEALED",
    lastLog: "Odcięto uprawnienia AccessibilityService dla podejrzanego procesu overlay."
  },
  {
    id: "conn-clipboard-bridge",
    name: "Mostek Schowka Systemowego (Clipboard Sniffer)",
    connectorType: "CLIPBOARD_BRIDGE",
    gnidasDetectedCount: 7,
    gnidasPurgedCount: 0,
    threatDescription: "Podmienianie adresów portfeli kryptowalut i haseł w buforze kopiowania.",
    securityStatus: "INFECTED",
    throughputBandwidth: "Real-Time Sync",
    firewallAction: "DISINFECTED",
    lastLog: "Wykryto i wyczyszczono 7 reguł podmiany tekstu w ClipboardManager."
  }
];
export const INITIAL_PHONE_APPS = [
  // EKRAN 1: Ekran Główny (Pulpit Smartfona)
  {
    id: "app-base",
    screenIndex: 1,
    packageName: "com.sentinel.shield.base",
    appName: "Baza Sentinel Shield",
    category: "Główna Baza Dowodzenia",
    iconName: "ShieldCheck",
    isBaseApp: true,
    conquestState: "CONQUERED_AND_CLEANSED",
    gnidaCount: 0,
    laserGarrisonPower: 100,
    desantUnitType: "BASE_COMMAND_CORE",
    securedAt: "2026-08-17 04:50:00",
    liveThroughput: "480.2 MB/s (Laser Guarded)",
    aggressionScore: 0,
    connections: [
      { id: "sub-b1", name: "Binder Command Bus", type: "BINDER_IPC", gnidasDetected: 0, gnidasPurged: 4, bandwidth: "240 MB/s", aggressionPercent: 0, status: "CLEANSED" },
      { id: "sub-b2", name: "Laser Core Gateway", type: "TCP_SOCKET", gnidasDetected: 0, gnidasPurged: 2, bandwidth: "180 MB/s", aggressionPercent: 0, status: "CLEANSED" },
      { id: "sub-b3", name: "Encrypted Vault Storage", type: "SHARED_MEM", gnidasDetected: 0, gnidasPurged: 3, bandwidth: "60 MB/s", aggressionPercent: 0, status: "CLEANSED" }
    ]
  },
  {
    id: "app-browser",
    screenIndex: 1,
    packageName: "com.android.chrome.secure",
    appName: "Przeglądarka Web",
    category: "Internet & Pobieranie",
    iconName: "Globe",
    isBaseApp: false,
    conquestState: "UNTOUCHED",
    gnidaCount: 8,
    laserGarrisonPower: 0,
    desantUnitType: "LASER_TOWER_BEAM",
    liveThroughput: "42.8 MB/s",
    aggressionScore: 65,
    connections: [
      { id: "sub-br1", name: "Chromium Sandbox Socket", type: "UNIX_SOCKET", gnidasDetected: 4, gnidasPurged: 0, bandwidth: "24 MB/s", aggressionPercent: 65, status: "INFECTED" },
      { id: "sub-br2", name: "Download Cache Provider", type: "CONTENT_PROVIDER", gnidasDetected: 2, gnidasPurged: 0, bandwidth: "12 MB/s", aggressionPercent: 50, status: "INFECTED" },
      { id: "sub-br3", name: "WebRTC Peer Channel", type: "TCP_SOCKET", gnidasDetected: 2, gnidasPurged: 0, bandwidth: "6.8 MB/s", aggressionPercent: 70, status: "INFECTED" }
    ]
  },
  {
    id: "app-messenger",
    screenIndex: 1,
    packageName: "org.thoughtcrime.securesms",
    appName: "Komunikator Szyfrowany",
    category: "Wiadomości & Połączenia",
    iconName: "MessageSquare",
    isBaseApp: false,
    conquestState: "UNTOUCHED",
    gnidaCount: 6,
    laserGarrisonPower: 0,
    desantUnitType: "KITTEN_DRONE_GARRISON",
    liveThroughput: "18.9 MB/s",
    aggressionScore: 40,
    connections: [
      { id: "sub-ms1", name: "E2EE Signal Protocol Socket", type: "TCP_SOCKET", gnidasDetected: 2, gnidasPurged: 0, bandwidth: "10 MB/s", aggressionPercent: 40, status: "INFECTED" },
      { id: "sub-ms2", name: "Media Cache Ashmem", type: "SHARED_MEM", gnidasDetected: 2, gnidasPurged: 0, bandwidth: "5.5 MB/s", aggressionPercent: 35, status: "INFECTED" },
      { id: "sub-ms3", name: "Contacts Sync Cursor", type: "CONTENT_PROVIDER", gnidasDetected: 2, gnidasPurged: 0, bandwidth: "3.4 MB/s", aggressionPercent: 45, status: "INFECTED" }
    ]
  },
  {
    id: "app-banking",
    screenIndex: 1,
    packageName: "pl.bank.securemobile",
    appName: "Bankowość & Portfel",
    category: "Finanse & Płatności",
    iconName: "CreditCard",
    isBaseApp: false,
    conquestState: "UNTOUCHED",
    gnidaCount: 12,
    laserGarrisonPower: 0,
    desantUnitType: "EMP_RESONATOR",
    liveThroughput: "12.5 MB/s",
    aggressionScore: 78,
    connections: [
      { id: "sub-bk1", name: "Keystore HSM Crypto Bridge", type: "BINDER_IPC", gnidasDetected: 5, gnidasPurged: 0, bandwidth: "4.2 MB/s", aggressionPercent: 85, status: "INFECTED" },
      { id: "sub-bk2", name: "NFC Host Card Emulation", type: "UNIX_SOCKET", gnidasDetected: 3, gnidasPurged: 0, bandwidth: "1.8 MB/s", aggressionPercent: 70, status: "INFECTED" },
      { id: "sub-bk3", name: "2FA SMS Interceptor Target", type: "CONTENT_PROVIDER", gnidasDetected: 4, gnidasPurged: 0, bandwidth: "6.5 MB/s", aggressionPercent: 80, status: "INFECTED" }
    ]
  },
  {
    id: "app-gallery",
    screenIndex: 1,
    packageName: "com.google.android.apps.photos",
    appName: "Galeria Mediów",
    category: "Zdjęcia & Pliki",
    iconName: "Image",
    isBaseApp: false,
    conquestState: "UNTOUCHED",
    gnidaCount: 5,
    laserGarrisonPower: 0,
    desantUnitType: "KITTEN_DRONE_GARRISON",
    liveThroughput: "55.0 MB/s",
    aggressionScore: 35,
    connections: [
      { id: "sub-gl1", name: "MediaStore Image Content Provider", type: "CONTENT_PROVIDER", gnidasDetected: 3, gnidasPurged: 0, bandwidth: "38 MB/s", aggressionPercent: 40, status: "INFECTED" },
      { id: "sub-gl2", name: "Exif Metadata Parser Pipe", type: "SHARED_MEM", gnidasDetected: 2, gnidasPurged: 0, bandwidth: "17 MB/s", aggressionPercent: 30, status: "INFECTED" }
    ]
  },
  {
    id: "app-store",
    screenIndex: 1,
    packageName: "com.android.vending",
    appName: "Sklep Aplikacji",
    category: "Instalatory Paczek APK",
    iconName: "ShoppingBag",
    isBaseApp: false,
    conquestState: "UNTOUCHED",
    gnidaCount: 9,
    laserGarrisonPower: 0,
    desantUnitType: "LASER_TOWER_BEAM",
    liveThroughput: "68.4 MB/s",
    aggressionScore: 72,
    connections: [
      { id: "sub-st1", name: "PackageInstaller Service IPC", type: "BINDER_IPC", gnidasDetected: 5, gnidasPurged: 0, bandwidth: "45 MB/s", aggressionPercent: 75, status: "INFECTED" },
      { id: "sub-st2", name: "In-App Billing Daemon", type: "TCP_SOCKET", gnidasDetected: 4, gnidasPurged: 0, bandwidth: "23.4 MB/s", aggressionPercent: 68, status: "INFECTED" }
    ]
  },
  // EKRAN 2: Narzędzia & System
  {
    id: "app-settings",
    screenIndex: 2,
    packageName: "com.android.settings",
    appName: "Ustawienia Systemu & Uprawnienia",
    category: "Konfiguracja Jądra",
    iconName: "Settings",
    isBaseApp: false,
    conquestState: "UNTOUCHED",
    gnidaCount: 14,
    laserGarrisonPower: 0,
    desantUnitType: "BASE_COMMAND_CORE",
    liveThroughput: "14.2 MB/s",
    aggressionScore: 84,
    connections: [
      { id: "sub-stg1", name: "DevicePolicyManager Admin IPC", type: "BINDER_IPC", gnidasDetected: 6, gnidasPurged: 0, bandwidth: "5.2 MB/s", aggressionPercent: 88, status: "INFECTED" },
      { id: "sub-stg2", name: "AppOps Permission Registry", type: "CONTENT_PROVIDER", gnidasDetected: 5, gnidasPurged: 0, bandwidth: "4.8 MB/s", aggressionPercent: 82, status: "INFECTED" },
      { id: "sub-stg3", name: "Accessibility Service Bridge", type: "ACCESSIBILITY_API", gnidasDetected: 3, gnidasPurged: 0, bandwidth: "4.2 MB/s", aggressionPercent: 80, status: "INFECTED" }
    ]
  },
  {
    id: "app-filemanager",
    screenIndex: 2,
    packageName: "com.android.documentsui",
    appName: "Menedżer Plików /sdcard",
    category: "Pamięć Flash & Root",
    iconName: "Folder",
    isBaseApp: false,
    conquestState: "UNTOUCHED",
    gnidaCount: 7,
    laserGarrisonPower: 0,
    desantUnitType: "LASER_TOWER_BEAM",
    liveThroughput: "85.0 MB/s",
    aggressionScore: 55,
    connections: [
      { id: "sub-fm1", name: "Scoped Storage Virtual FS", type: "SHARED_MEM", gnidasDetected: 4, gnidasPurged: 0, bandwidth: "60 MB/s", aggressionPercent: 60, status: "INFECTED" },
      { id: "sub-fm2", name: "Root Explorer Pipe Channel", type: "UNIX_SOCKET", gnidasDetected: 3, gnidasPurged: 0, bandwidth: "25 MB/s", aggressionPercent: 50, status: "INFECTED" }
    ]
  },
  {
    id: "app-terminal",
    screenIndex: 2,
    packageName: "com.termux.sentinel",
    appName: "Mobilny Terminal Termux",
    category: "Powłoka Shell /bin/sh",
    iconName: "Terminal",
    isBaseApp: false,
    conquestState: "UNTOUCHED",
    gnidaCount: 4,
    laserGarrisonPower: 0,
    desantUnitType: "EMP_RESONATOR",
    liveThroughput: "8.4 MB/s",
    aggressionScore: 45,
    connections: [
      { id: "sub-tm1", name: "PTY Master/Slave Terminal", type: "UNIX_SOCKET", gnidasDetected: 2, gnidasPurged: 0, bandwidth: "5.1 MB/s", aggressionPercent: 45, status: "INFECTED" },
      { id: "sub-tm2", name: "Subprocess Fork Pipeline", type: "BINDER_IPC", gnidasDetected: 2, gnidasPurged: 0, bandwidth: "3.3 MB/s", aggressionPercent: 45, status: "INFECTED" }
    ]
  },
  {
    id: "app-camera",
    screenIndex: 2,
    packageName: "com.android.camera2",
    appName: "Aparat & Sensory",
    category: "Biometria & Mikrofony",
    iconName: "Camera",
    isBaseApp: false,
    conquestState: "UNTOUCHED",
    gnidaCount: 6,
    laserGarrisonPower: 0,
    desantUnitType: "KITTEN_DRONE_GARRISON",
    liveThroughput: "120.0 MB/s",
    aggressionScore: 50,
    connections: [
      { id: "sub-cm1", name: "Camera HAL Native Buffer", type: "SHARED_MEM", gnidasDetected: 3, gnidasPurged: 0, bandwidth: "95 MB/s", aggressionPercent: 55, status: "INFECTED" },
      { id: "sub-cm2", name: "AudioRecord Stream Socket", type: "UNIX_SOCKET", gnidasDetected: 3, gnidasPurged: 0, bandwidth: "25 MB/s", aggressionPercent: 45, status: "INFECTED" }
    ]
  },
  {
    id: "app-vpn",
    screenIndex: 2,
    packageName: "com.wireguard.android",
    appName: "Tunel WireGuard VPN",
    category: "Szyfrowanie Sieci",
    iconName: "Lock",
    isBaseApp: false,
    conquestState: "UNTOUCHED",
    gnidaCount: 3,
    laserGarrisonPower: 0,
    desantUnitType: "LASER_TOWER_BEAM",
    liveThroughput: "94.0 MB/s",
    aggressionScore: 30,
    connections: [
      { id: "sub-vpn1", name: "TUN Virtual Adapter Socket", type: "TCP_SOCKET", gnidasDetected: 2, gnidasPurged: 0, bandwidth: "80 MB/s", aggressionPercent: 30, status: "INFECTED" },
      { id: "sub-vpn2", name: "VpnService Builder IPC", type: "BINDER_IPC", gnidasDetected: 1, gnidasPurged: 0, bandwidth: "14 MB/s", aggressionPercent: 30, status: "INFECTED" }
    ]
  },
  {
    id: "app-notes",
    screenIndex: 2,
    packageName: "org.keepassdroid",
    appName: "Baza Haseł & Notatnik",
    category: "Kryptografia Bazy",
    iconName: "Key",
    isBaseApp: false,
    conquestState: "UNTOUCHED",
    gnidaCount: 5,
    laserGarrisonPower: 0,
    desantUnitType: "BASE_COMMAND_CORE",
    liveThroughput: "2.1 MB/s",
    aggressionScore: 60,
    connections: [
      { id: "sub-kp1", name: "AES-256 Vault Memory Block", type: "SHARED_MEM", gnidasDetected: 3, gnidasPurged: 0, bandwidth: "1.2 MB/s", aggressionPercent: 65, status: "INFECTED" },
      { id: "sub-kp2", name: "Clipboard Auto-Clear Hook", type: "CLIPBOARD_BRIDGE", gnidasDetected: 2, gnidasPurged: 0, bandwidth: "0.9 MB/s", aggressionPercent: 55, status: "INFECTED" }
    ]
  },
  // EKRAN 3: Aplikacje w Tle & Gry
  {
    id: "app-game1",
    screenIndex: 3,
    packageName: "com.adware.arcade.fakegame",
    appName: "Zainfekowana Gra Adware",
    category: "Gry & Reklamy TopMost",
    iconName: "Gamepad2",
    isBaseApp: false,
    conquestState: "UNTOUCHED",
    gnidaCount: 19,
    laserGarrisonPower: 0,
    desantUnitType: "EMP_RESONATOR",
    liveThroughput: "75.2 MB/s",
    aggressionScore: 98,
    connections: [
      { id: "sub-gm1", name: "TopMost Window Overlay Hook", type: "ACCESSIBILITY_API", gnidasDetected: 8, gnidasPurged: 0, bandwidth: "30 MB/s", aggressionPercent: 99, status: "INFECTED" },
      { id: "sub-gm2", name: "Adware C2 Reverse Tunnel", type: "TCP_SOCKET", gnidasDetected: 7, gnidasPurged: 0, bandwidth: "28 MB/s", aggressionPercent: 98, status: "INFECTED" },
      { id: "sub-gm3", name: "WakeLock Battery Drainer", type: "BINDER_IPC", gnidasDetected: 4, gnidasPurged: 0, bandwidth: "17.2 MB/s", aggressionPercent: 95, status: "INFECTED" }
    ]
  },
  {
    id: "app-social",
    screenIndex: 3,
    packageName: "com.social.tracker.client",
    appName: "Klient Social Media",
    category: "Telemetria w Tle",
    iconName: "Share2",
    isBaseApp: false,
    conquestState: "UNTOUCHED",
    gnidaCount: 11,
    laserGarrisonPower: 0,
    desantUnitType: "KITTEN_DRONE_GARRISON",
    liveThroughput: "38.0 MB/s",
    aggressionScore: 80,
    connections: [
      { id: "sub-sc1", name: "Background Tracking Daemon", type: "TCP_SOCKET", gnidasDetected: 5, gnidasPurged: 0, bandwidth: "20 MB/s", aggressionPercent: 85, status: "INFECTED" },
      { id: "sub-sc2", name: "Location Probe Polling Service", type: "BINDER_IPC", gnidasDetected: 4, gnidasPurged: 0, bandwidth: "12 MB/s", aggressionPercent: 78, status: "INFECTED" },
      { id: "sub-sc3", name: "Microphone Buffer Sniffer", type: "SHARED_MEM", gnidasDetected: 2, gnidasPurged: 0, bandwidth: "6 MB/s", aggressionPercent: 75, status: "INFECTED" }
    ]
  },
  {
    id: "app-streaming",
    screenIndex: 3,
    packageName: "com.media.player.stream",
    appName: "Odtwarzacz Strumieniowy",
    category: "Kodeki Audio/Video",
    iconName: "PlaySquare",
    isBaseApp: false,
    conquestState: "UNTOUCHED",
    gnidaCount: 8,
    laserGarrisonPower: 0,
    desantUnitType: "LASER_TOWER_BEAM",
    liveThroughput: "150.0 MB/s",
    aggressionScore: 45,
    connections: [
      { id: "sub-strm1", name: "HLS Media Stream Socket", type: "TCP_SOCKET", gnidasDetected: 4, gnidasPurged: 0, bandwidth: "120 MB/s", aggressionPercent: 45, status: "INFECTED" },
      { id: "sub-strm2", name: "Decoder Ring Buffer", type: "SHARED_MEM", gnidasDetected: 4, gnidasPurged: 0, bandwidth: "30 MB/s", aggressionPercent: 45, status: "INFECTED" }
    ]
  },
  {
    id: "app-cloud",
    screenIndex: 3,
    packageName: "com.cloud.sync.drive",
    appName: "Synchronizacja Chmury",
    category: "Zdalny Backup",
    iconName: "Cloud",
    isBaseApp: false,
    conquestState: "UNTOUCHED",
    gnidaCount: 7,
    laserGarrisonPower: 0,
    desantUnitType: "BASE_COMMAND_CORE",
    liveThroughput: "44.0 MB/s",
    aggressionScore: 50,
    connections: [
      { id: "sub-cld1", name: "SyncAdapter Sync Provider", type: "CONTENT_PROVIDER", gnidasDetected: 4, gnidasPurged: 0, bandwidth: "28 MB/s", aggressionPercent: 55, status: "INFECTED" },
      { id: "sub-cld2", name: "Remote REST Upload Socket", type: "TCP_SOCKET", gnidasDetected: 3, gnidasPurged: 0, bandwidth: "16 MB/s", aggressionPercent: 45, status: "INFECTED" }
    ]
  },
  {
    id: "app-maps",
    screenIndex: 3,
    packageName: "com.google.android.apps.maps",
    appName: "Mapy & Geolokalizacja",
    category: "Nawigacja Satelitarna",
    iconName: "MapPin",
    isBaseApp: false,
    conquestState: "UNTOUCHED",
    gnidaCount: 5,
    laserGarrisonPower: 0,
    desantUnitType: "KITTEN_DRONE_GARRISON",
    liveThroughput: "22.0 MB/s",
    aggressionScore: 35,
    connections: [
      { id: "sub-map1", name: "GPS FusedLocationProvider IPC", type: "BINDER_IPC", gnidasDetected: 3, gnidasPurged: 0, bandwidth: "14 MB/s", aggressionPercent: 40, status: "INFECTED" },
      { id: "sub-map2", name: "Vector Tile Cache Ashmem", type: "SHARED_MEM", gnidasDetected: 2, gnidasPurged: 0, bandwidth: "8 MB/s", aggressionPercent: 30, status: "INFECTED" }
    ]
  },
  {
    id: "app-crypto",
    screenIndex: 3,
    packageName: "io.metamask.wallet",
    appName: "Portfel Web3 & Node",
    category: "Blockchain & Smart Contracts",
    iconName: "Coins",
    isBaseApp: false,
    conquestState: "UNTOUCHED",
    gnidaCount: 10,
    laserGarrisonPower: 0,
    desantUnitType: "EMP_RESONATOR",
    liveThroughput: "16.0 MB/s",
    aggressionScore: 82,
    connections: [
      { id: "sub-w3-1", name: "JSON-RPC Eth Node Socket", type: "TCP_SOCKET", gnidasDetected: 5, gnidasPurged: 0, bandwidth: "10 MB/s", aggressionPercent: 85, status: "INFECTED" },
      { id: "sub-w3-2", name: "Seed Phrase Secure Element", type: "SHARED_MEM", gnidasDetected: 3, gnidasPurged: 0, bandwidth: "3.5 MB/s", aggressionPercent: 80, status: "INFECTED" },
      { id: "sub-w3-3", name: "DeepLink Intent Filter", type: "BINDER_IPC", gnidasDetected: 2, gnidasPurged: 0, bandwidth: "2.5 MB/s", aggressionPercent: 80, status: "INFECTED" }
    ]
  },
  // EKRAN 4: Pasek Powiadomień & Belka Statusu (Notification Drawer / System UI)
  {
    id: "app-notif-bar",
    screenIndex: 4,
    packageName: "com.android.systemui.statusbar",
    appName: "Pasek Powiadomień & Szybkie Ustawienia",
    category: "Panel SystemUI & Quick Settings",
    iconName: "Sliders",
    isBaseApp: false,
    conquestState: "UNTOUCHED",
    gnidaCount: 15,
    laserGarrisonPower: 0,
    desantUnitType: "LASER_TOWER_BEAM",
    liveThroughput: "48.0 MB/s",
    aggressionScore: 90,
    connections: [
      { id: "sub-nt1", name: "NotificationManager Service IPC", type: "BINDER_IPC", gnidasDetected: 7, gnidasPurged: 0, bandwidth: "22 MB/s", aggressionPercent: 92, status: "INFECTED" },
      { id: "sub-nt2", name: "StatusBar View Hierarchy Ashmem", type: "SHARED_MEM", gnidasDetected: 5, gnidasPurged: 0, bandwidth: "16 MB/s", aggressionPercent: 88, status: "INFECTED" },
      { id: "sub-nt3", name: "Heads-Up Popup Dispatcher", type: "ACCESSIBILITY_API", gnidasDetected: 3, gnidasPurged: 0, bandwidth: "10 MB/s", aggressionPercent: 90, status: "INFECTED" }
    ]
  },
  {
    id: "app-lockscreen",
    screenIndex: 4,
    packageName: "com.android.keyguard.biometrics",
    appName: "Ekran Blokady & Biometria",
    category: "Keyguard & Odcisk Palca",
    iconName: "Fingerprint",
    isBaseApp: false,
    conquestState: "UNTOUCHED",
    gnidaCount: 8,
    laserGarrisonPower: 0,
    desantUnitType: "BASE_COMMAND_CORE",
    liveThroughput: "18.0 MB/s",
    aggressionScore: 75,
    connections: [
      { id: "sub-lk1", name: "Fingerprint HAL Daemon Socket", type: "UNIX_SOCKET", gnidasDetected: 4, gnidasPurged: 0, bandwidth: "10 MB/s", aggressionPercent: 80, status: "INFECTED" },
      { id: "sub-lk2", name: "TrustAgent PIN Verification IPC", type: "BINDER_IPC", gnidasDetected: 4, gnidasPurged: 0, bandwidth: "8 MB/s", aggressionPercent: 70, status: "INFECTED" }
    ]
  },
  {
    id: "app-splitwindow",
    screenIndex: 4,
    packageName: "com.android.wm.split",
    appName: "Multi-Window & Podział Ekranu",
    category: "Menedżer Okien DWM/SurfaceFlinger",
    iconName: "LayoutGrid",
    isBaseApp: false,
    conquestState: "UNTOUCHED",
    gnidaCount: 13,
    laserGarrisonPower: 0,
    desantUnitType: "EMP_RESONATOR",
    liveThroughput: "135.0 MB/s",
    aggressionScore: 88,
    connections: [
      { id: "sub-sp1", name: "SurfaceFlinger Layer Mixer", type: "SHARED_MEM", gnidasDetected: 7, gnidasPurged: 0, bandwidth: "85 MB/s", aggressionPercent: 90, status: "INFECTED" },
      { id: "sub-sp2", name: "WindowManager Service IPC", type: "BINDER_IPC", gnidasDetected: 6, gnidasPurged: 0, bandwidth: "50 MB/s", aggressionPercent: 85, status: "INFECTED" }
    ]
  },
  {
    id: "app-background-services",
    screenIndex: 4,
    packageName: "android.os.ServiceManager",
    appName: "Demony & Usługi w Tle",
    category: "Kernel Init & Zygote Services",
    iconName: "Cpu",
    isBaseApp: false,
    conquestState: "UNTOUCHED",
    gnidaCount: 17,
    laserGarrisonPower: 0,
    desantUnitType: "KITTEN_DRONE_GARRISON",
    liveThroughput: "210.0 MB/s",
    aggressionScore: 95,
    connections: [
      { id: "sub-bg1", name: "ServiceManager Daemon /dev/binder", type: "BINDER_IPC", gnidasDetected: 9, gnidasPurged: 0, bandwidth: "120 MB/s", aggressionPercent: 95, status: "INFECTED" },
      { id: "sub-bg2", name: "Zygote Socket Listener", type: "UNIX_SOCKET", gnidasDetected: 5, gnidasPurged: 0, bandwidth: "60 MB/s", aggressionPercent: 95, status: "INFECTED" },
      { id: "sub-bg3", name: "BatteryStats Telemetry Pool", type: "CONTENT_PROVIDER", gnidasDetected: 3, gnidasPurged: 0, bandwidth: "30 MB/s", aggressionPercent: 90, status: "INFECTED" }
    ]
  }
];
class MobileAreaConquestEngine {
  constructor() {
    this.listeners = [];
    this.autoTimer = null;
    this.microPulseTimer = null;
    this.connectors = JSON.parse(JSON.stringify(INITIAL_CONNECTORS_REPORT));
    this.apps = JSON.parse(JSON.stringify(INITIAL_PHONE_APPS));
    const totalGnidas = this.connectors.reduce((acc, c) => acc + c.gnidasDetectedCount, 0);
    this.state = {
      currentStage: "IDLE",
      stageProgress: 0,
      overallProgress: 5,
      isAutoExecuting: false,
      isCompleted: false,
      totalGnidasOnConnectors: totalGnidas,
      totalGnidasPurgedOnConnectors: 0,
      totalAppsConquered: 1,
      // Baza Sentinel jest macierzysta
      totalScreensSecured: 0,
      activeScreenView: 1,
      draggedUnitType: null,
      currentActionLog: "System w gotowości. Aplikacja włączona na telefonie. Oczekiwanie na rozkaz zajęcia obszaru.",
      lastAssaultLog: [
        "📱 Wykryto uruchomienie bazy Sentinel Shield na smartfonie.",
        "🛡️ Inicjalizacja rdzenia obronnego aplikacji macierzystej.",
        "📡 Złącza komunikacyjne IPC/Binder w stanie gotowości do skanowania."
      ]
    };
    this.startLiveTelemetrySimulation();
  }
  startLiveTelemetrySimulation() {
    if (this.microPulseTimer) return;
    this.microPulseTimer = window.setInterval(() => {
      this.apps.forEach((app) => {
        if (app.conquestState === "CONQUERED_AND_CLEANSED") {
          app.laserGarrisonPower = 100;
          app.aggressionScore = 0;
        }
      });
      this.notify();
    }, 2500);
  }
  getState() {
    return { ...this.state };
  }
  getConnectors() {
    return [...this.connectors];
  }
  getApps() {
    return [...this.apps];
  }
  subscribe(listener) {
    this.listeners.push(listener);
    listener(this.getState(), this.getConnectors(), this.getApps());
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }
  notify() {
    this.listeners.forEach((l) => l(this.getState(), this.getConnectors(), this.getApps()));
  }
  setActiveScreenView(screenIndex) {
    this.state.activeScreenView = screenIndex;
    this.notify();
  }
  setDraggedUnitType(unitType) {
    this.state.draggedUnitType = unitType;
    this.notify();
  }
  // ============================================================================
  // DEPLOY DESANT VECTOR DIRECTLY (DRAG-AND-DROP OR CLICK)
  // ============================================================================
  deployDesantVectorToApp(appId, unitType) {
    const app = this.apps.find((a) => a.id === appId);
    if (!app) return;
    app.conquestState = "CONQUERED_AND_CLEANSED";
    app.laserGarrisonPower = 100;
    app.desantUnitType = unitType;
    app.securedAt = (/* @__PURE__ */ new Date()).toLocaleTimeString();
    app.aggressionScore = 0;
    if (app.connections) {
      app.connections.forEach((sub) => {
        sub.gnidasPurged += sub.gnidasDetected;
        sub.gnidasDetected = 0;
        sub.status = "CLEANSED";
        sub.aggressionPercent = 0;
      });
    }
    const previousGnidas = app.gnidaCount;
    app.gnidaCount = 0;
    const conquered = this.apps.filter((a) => a.conquestState === "CONQUERED_AND_CLEANSED").length;
    this.state.totalAppsConquered = conquered;
    const screenApps = this.apps.filter((a) => a.screenIndex === app.screenIndex);
    const screenSecured = screenApps.every((a) => a.conquestState === "CONQUERED_AND_CLEANSED");
    const securedScreensCount = [1, 2, 3, 4].filter((idx) => {
      return this.apps.filter((a) => a.screenIndex === idx).every((a) => a.conquestState === "CONQUERED_AND_CLEANSED");
    }).length;
    this.state.totalScreensSecured = securedScreensCount;
    this.state.currentActionLog = `🎯 DESANT TAKTYCZNY: Zrzucono ${unitType} na "${app.appName}"! Zniszczono ${previousGnidas} gnid. Złącza zdezynfekowane.`;
    this.state.lastAssaultLog.unshift(
      `💥 [DESANT RĘCZNY] Jednostka ${unitType} zneutralizowała zagrożenie w ${app.packageName} (Ekran ${app.screenIndex}).`
    );
    if (conquered === this.apps.length) {
      this.state.isCompleted = true;
      this.state.overallProgress = 100;
      this.state.currentStage = "STAGE_4_MULTI_SCREEN";
    }
    this.notify();
  }
  // Cleanse specific sub-connection in an app
  cleanseSubConnection(appId, connId) {
    const app = this.apps.find((a) => a.id === appId);
    if (!app || !app.connections) return;
    const conn = app.connections.find((c) => c.id === connId);
    if (!conn) return;
    conn.gnidasPurged += conn.gnidasDetected;
    conn.gnidasDetected = 0;
    conn.status = "CLEANSED";
    conn.aggressionPercent = 0;
    const totalRemaining = app.connections.reduce((acc, c) => acc + c.gnidasDetected, 0);
    app.gnidaCount = totalRemaining;
    if (totalRemaining === 0) {
      app.conquestState = "CONQUERED_AND_CLEANSED";
      app.laserGarrisonPower = 100;
      app.aggressionScore = 0;
    } else {
      app.aggressionScore = Math.max(...app.connections.map((c) => c.aggressionPercent));
    }
    this.notify();
  }
  // ============================================================================
  // ETAP 1: Zajęcie aplikacji macierzystej (Host Base)
  // ============================================================================
  executeStage1HostBase() {
    this.state.currentStage = "STAGE_1_HOST_APP";
    this.state.stageProgress = 100;
    this.state.overallProgress = 25;
    this.state.activeScreenView = 1;
    const baseApp = this.apps.find((a) => a.isBaseApp);
    if (baseApp) {
      baseApp.conquestState = "CONQUERED_AND_CLEANSED";
      baseApp.laserGarrisonPower = 100;
      baseApp.gnidaCount = 0;
      baseApp.securedAt = (/* @__PURE__ */ new Date()).toLocaleTimeString();
    }
    this.state.currentActionLog = "ETAP 1: Przejęto 100% kontroli nad aplikacją macierzystą. Pamięć ART i bufor graficzny zablokowane tarczą laserową.";
    this.state.lastAssaultLog.unshift(
      "🏰 ETAP 1 ZAKOŃCZONY: Baza Sentinel Shield zabezpieczona. Utworzono niezniszczalny garnizon w aplikacji macierzystej."
    );
    this.notify();
  }
  // ============================================================================
  // ETAP 2: Oczyszczenie wejść i wyjść (Złącza i Raport Gnid)
  // ============================================================================
  executeStage2CleanseConnectors() {
    this.state.currentStage = "STAGE_2_CONNECTORS";
    this.state.stageProgress = 100;
    this.state.overallProgress = 50;
    let purgedInThisStage = 0;
    this.connectors.forEach((conn) => {
      purgedInThisStage += conn.gnidasDetectedCount;
      conn.gnidasPurgedCount = conn.gnidasDetectedCount;
      conn.securityStatus = "100% SECURE & PURGED";
      conn.firewallAction = "DISINFECTED";
      conn.lastLog = `Oczyszczono ${conn.gnidasDetectedCount} gnid. Złącze uszczelnione tarczą laserową.`;
    });
    this.state.totalGnidasPurgedOnConnectors = purgedInThisStage;
    this.state.currentActionLog = `ETAP 2: Przeczyszczono wszystkie wejścia/wyjścia (8 złączy). Zniszczono ${purgedInThisStage} gnid na magistralach komunikacyjnych!`;
    this.state.lastAssaultLog.unshift(
      `⚡ ETAP 2 ZAKOŃCZONY: Raport złączy wygenerowany. Zniszczono ${purgedInThisStage} gnid na złączach Binder, Sockets, Content Providers i pamięci.`
    );
    this.notify();
  }
  // ============================================================================
  // ETAP 3: Desant z aplikacji na sąsiednie aplikacje (Ekran 1)
  // ============================================================================
  executeStage3Screen1Desant() {
    this.state.currentStage = "STAGE_3_SCREEN_DESANT";
    this.state.stageProgress = 100;
    this.state.overallProgress = 75;
    this.state.activeScreenView = 1;
    let conqueredInScreen1 = 0;
    this.apps.filter((a) => a.screenIndex === 1).forEach((app) => {
      app.conquestState = "CONQUERED_AND_CLEANSED";
      app.laserGarrisonPower = 100;
      app.gnidaCount = 0;
      app.aggressionScore = 0;
      app.securedAt = (/* @__PURE__ */ new Date()).toLocaleTimeString();
      if (app.connections) {
        app.connections.forEach((c) => {
          c.gnidasPurged += c.gnidasDetected;
          c.gnidasDetected = 0;
          c.status = "CLEANSED";
          c.aggressionPercent = 0;
        });
      }
      conqueredInScreen1++;
    });
    const totalConquered = this.apps.filter((a) => a.conquestState === "CONQUERED_AND_CLEANSED").length;
    this.state.totalAppsConquered = totalConquered;
    this.state.totalScreensSecured = 1;
    this.state.currentActionLog = `ETAP 3: Desant na sąsiednie aplikacje powiódł się! Zdobyto i oczyszczono cały Ekran 1 (${conqueredInScreen1} aplikacji).`;
    this.state.lastAssaultLog.unshift(
      `🛩️ ETAP 3 ZAKOŃCZONY: Desant z bazy opanował Przeglądarkę, Komunikator, Bankowość, Galerię i Sklep. Cały Ekran 1 w 100% pod kontrolą!`
    );
    this.notify();
  }
  // ============================================================================
  // ETAP 4: Desant na kolejne ekrany (Ekran 2, Ekran 3, Pasek Powiadomień)
  // ============================================================================
  executeStage4MultiScreenDesant() {
    this.state.currentStage = "STAGE_4_MULTI_SCREEN";
    this.state.stageProgress = 100;
    this.state.overallProgress = 100;
    this.state.isCompleted = true;
    this.state.isAutoExecuting = false;
    this.apps.forEach((app) => {
      app.conquestState = "CONQUERED_AND_CLEANSED";
      app.laserGarrisonPower = 100;
      app.gnidaCount = 0;
      app.aggressionScore = 0;
      if (app.connections) {
        app.connections.forEach((c) => {
          c.gnidasPurged += c.gnidasDetected;
          c.gnidasDetected = 0;
          c.status = "CLEANSED";
          c.aggressionPercent = 0;
        });
      }
      if (!app.securedAt) {
        app.securedAt = (/* @__PURE__ */ new Date()).toLocaleTimeString();
      }
    });
    this.connectors.forEach((c) => {
      c.gnidasPurgedCount = c.gnidasDetectedCount;
      c.securityStatus = "100% SECURE & PURGED";
    });
    this.state.totalGnidasPurgedOnConnectors = this.state.totalGnidasOnConnectors;
    this.state.totalAppsConquered = this.apps.length;
    this.state.totalScreensSecured = 4;
    this.state.currentActionLog = "ETAP 4: PEŁNA DOMINACJA! Desant opanował Ekran Narzędzi (2), Ekran Gier/Tła (3) oraz Pasek Powiadomień i SystemUI (4). Cały telefon oczyszczony!";
    this.state.lastAssaultLog.unshift(
      "🏆 ETAP 4 ZAKOŃCZONY: Wszystkie 4 ekrany smartfona zdobyte i oczyszczone. Zero gnid w systemie mobilnym!"
    );
    if (this.autoTimer) {
      clearInterval(this.autoTimer);
      this.autoTimer = null;
    }
    this.notify();
  }
  // ============================================================================
  // AUTOMATYCZNE PRZEPROWADZENIE CAŁEGO CYKLU (AUTO OCCUPATION & DESANT)
  // ============================================================================
  startAutomatedConquest() {
    if (this.state.isAutoExecuting) return;
    this.state.isAutoExecuting = true;
    this.state.isCompleted = false;
    this.state.currentActionLog = "Rozpoczynanie w pełni automatycznego zajmowania obszaru na telefonie...";
    this.state.lastAssaultLog.unshift("🚀 Uruchomiono automatyczny protokół 4-etapowego desantu.");
    this.notify();
    setTimeout(() => {
      this.executeStage1HostBase();
      setTimeout(() => {
        this.executeStage2CleanseConnectors();
        setTimeout(() => {
          this.executeStage3Screen1Desant();
          setTimeout(() => {
            this.executeStage4MultiScreenDesant();
          }, 1200);
        }, 1200);
      }, 1200);
    }, 800);
  }
  // ============================================================================
  // POJEDYNCZY KROK DESANTU (MANUAL STEP-BY-STEP)
  // ============================================================================
  advanceNextStep() {
    switch (this.state.currentStage) {
      case "IDLE":
        this.executeStage1HostBase();
        break;
      case "STAGE_1_HOST_APP":
        this.executeStage2CleanseConnectors();
        break;
      case "STAGE_2_CONNECTORS":
        this.executeStage3Screen1Desant();
        break;
      case "STAGE_3_SCREEN_DESANT":
        this.executeStage4MultiScreenDesant();
        break;
      case "STAGE_4_MULTI_SCREEN":
        this.resetToInitialState();
        break;
    }
  }
  // ============================================================================
  // OCZYSZCZENIE KONKRETNEGO ZŁĄCZA (INTERACTION)
  // ============================================================================
  cleanseSpecificConnector(id) {
    const conn = this.connectors.find((c) => c.id === id);
    if (!conn) return;
    conn.gnidasPurgedCount = conn.gnidasDetectedCount;
    conn.securityStatus = "100% SECURE & PURGED";
    conn.firewallAction = "DISINFECTED";
    conn.lastLog = `Ręcznie oczyszczono ${conn.gnidasDetectedCount} gnid z magistrali. Nałożono filtr laserowy.`;
    const totalPurged = this.connectors.reduce((acc, c) => acc + c.gnidasPurgedCount, 0);
    this.state.totalGnidasPurgedOnConnectors = totalPurged;
    this.state.lastAssaultLog.unshift(`🛡️ Ręczne oczyszczenie złącza: ${conn.name} -> 100% zabezpieczone.`);
    this.notify();
  }
  desantOnSpecificApp(appId) {
    this.deployDesantVectorToApp(appId, "LASER_TOWER_BEAM");
  }
  // ============================================================================
  // GENERATOR SKRYPTU PYTHON/ADB DLA SYSTEMU MOBILNEGO
  // ============================================================================
  generateMobileConquestScript() {
    return `#!/usr/bin/env python3
# ==============================================================================
#  SENTINEL MOBILE TACTICAL DESANT & AREA CONQUEST PROTOCOL (ANDROID / LINUX)
#  Plik: sentinel_mobile_area_conquest.py
#  Opis: 4-etapowe automatyczne zajęcie obszaru telefonu, oczyszczenie złączy,
#        raport ilości gnid oraz desant na ekran bieżący i kolejne ekrany.
# ==============================================================================
import os
import sys
import time

CONNECTORS = [
    {"name": "Binder IPC Master Bus (/dev/binder)", "type": "BINDER_IPC", "gnidas": 14},
    {"name": "Content Provider: Kontakty, SMS & Telephony", "type": "CONTENT_PROVIDER", "gnidas": 9},
    {"name": "Broadcast Receivers (BOOT_COMPLETED, SMS)", "type": "BROADCAST_RECEIVER", "gnidas": 12},
    {"name": "Gniazda Sieciowe TCP/UDP (Porty C2 443/8080)", "type": "TCP_UDP_SOCKET", "gnidas": 8},
    {"name": "Unix Domain Sockets (/dev/socket/zygote)", "type": "UNIX_DOMAIN_SOCKET", "gnidas": 6},
    {"name": "Pamięć Współdzielona (ashmem / /dev/ion)", "type": "SHARED_MEMORY", "gnidas": 11},
    {"name": "Usługi Dostępności & Hooki Nakładek TopMost", "type": "ACCESSIBILITY_API", "gnidas": 16},
    {"name": "Mostek Schowka Systemowego (Clipboard Sniffer)", "type": "CLIPBOARD_BRIDGE", "gnidas": 7}
]

TARGET_SCREENS = {
    "EKRAN 1 (GŁÓWNY)": [
        "com.android.chrome.secure (Przeglądarka Web)",
        "org.thoughtcrime.securesms (Komunikator Szyfrowany)",
        "pl.bank.securemobile (Bankowość & Portfel)",
        "com.google.android.apps.photos (Galeria Mediów)",
        "com.android.vending (Sklep Aplikacji)"
    ],
    "EKRAN 2 (NARZĘDZIA)": [
        "com.android.settings (Ustawienia Systemu)",
        "com.android.documentsui (Menedżer Plików)",
        "com.termux.sentinel (Mobilny Terminal Termux)",
        "com.android.camera2 (Aparat & Sensory)",
        "com.wireguard.android (Tunel WireGuard VPN)",
        "org.keepassdroid (Baza Haseł)"
    ],
    "EKRAN 3 (TŁO / GRY)": [
        "com.adware.arcade.fakegame (Zainfekowana Gra)",
        "com.social.tracker.client (Klient Social Media)",
        "com.media.player.stream (Odtwarzacz Wideo)",
        "com.cloud.sync.drive (Chmura Backup)",
        "io.metamask.wallet (Portfel Web3)"
    ],
    "EKRAN 4 (SYSTEM UI / POWIADOMIENIA)": [
        "com.android.systemui.statusbar (Pasek Powiadomień)",
        "com.android.keyguard.biometrics (Ekran Blokady)",
        "com.android.wm.split (Multi-Window Podział)",
        "android.os.ServiceManager (Demony w Tle)"
    ]
}

def banner():
    print("=" * 80)
    print("  SENTINEL MOBILE SHIELD: AUTOMATYCZNE ZAJMOWANIE OBSZARU SMARTFONA")
    print("  Wersja: 2.4-MOBILE | Protokół: Kill Gnida Desant Engine")
    print("=" * 80)

def stage_1_host_base():
    print("\\n[ETAP 1/4] ZAJĘCIE APLIKACJI MACIERZYSTEJ (SENTINEL BASE LOCKDOWN)...")
    time.sleep(0.4)
    print("  [+] Przejęto bufor renderowania SurfaceFlinger i pamięć ART.")
    print("  [+] Wątki bazy objęte 100% tarczą laserową.")
    print("  [V] ETAP 1 UKOŃCZONY: Aplikacja macierzysta zabezpieczona!")

def stage_2_cleanse_connectors():
    print("\\n[ETAP 2/4] OCZYSZCZANIE WEJŚĆ I WYJŚĆ (ZŁĄCZY) & RAPORT ILOŚCI GNID...")
    time.sleep(0.4)
    print("-" * 80)
    print(f"  {'ZŁĄCZE / MAGISTRALA':<45} | {'TYP':<18} | {'GNIDY':<6} | {'STATUS'}")
    print("-" * 80)
    total_gnidas = 0
    for conn in CONNECTORS:
        total_gnidas += conn['gnidas']
        print(f"  {conn['name']:<45} | {conn['type']:<18} | {conn['gnidas']:<6} | [100% OCZYSZCZONE]")
        time.sleep(0.04)
    print("-" * 80)
    print(f"  [>>>] RAPORT KOŃCOWY ZŁĄCZY: Wykryto i spopielono {total_gnidas} GNID na wejściach/wyjściach!")
    print("  [V] ETAP 2 UKOŃCZONY: Wszystkie złącza IPC/Binder/Sockets zdezynfekowane.")

def stage_3_screen_1_desant():
    print("\\n[ETAP 3/4] DESANT Z APLIKACJI NA SĄSIEDNIE KAFELKI (EKRAN 1)...")
    time.sleep(0.4)
    for pkg in TARGET_SCREENS["EKRAN 1 (GŁÓWNY)"]:
        print(f"  [🛩️ DESANT] Opanowanie: {pkg} -> Ustanowiono garnizon laserowy.")
        time.sleep(0.08)
    print("  [V] ETAP 3 UKOŃCZONY: Zdobyto 100% powierzchni Ekranu Głównego!")

def stage_4_multi_screen_desant():
    print("\\n[ETAP 4/4] DESANT NA KOLEJNE EKRANY (EKRANY 2, 3 ORAZ SYSTEM_UI)...")
    time.sleep(0.4)
    for screen_name, pkgs in TARGET_SCREENS.items():
        if screen_name == "EKRAN 1 (GŁÓWNY)": continue
        print(f"\\n  --- Zdobywanie: {screen_name} ---")
        for pkg in pkgs:
            print(f"    [💥 ZDOBYTO] {pkg} -> Zlikwidowano gnidy, ustanowiono garnizon Sentinel.")
            time.sleep(0.06)
    print("\\n" + "=" * 80)
    print("  [🏆 SUKCES KOŃCOWY] 100% SMARTFONA ZDOBYTE I OCZYSZCZONE! ZERO GNID!")
    print("=" * 80)

def main():
    banner()
    stage_1_host_base()
    stage_2_cleanse_connectors()
    stage_3_screen_1_desant()
    stage_4_multi_screen_desant()

if __name__ == '__main__':
    main()
`;
  }
  // ============================================================================
  // RESET DO STANU POCZĄTKOWEGO
  // ============================================================================
  resetToInitialState() {
    this.connectors = JSON.parse(JSON.stringify(INITIAL_CONNECTORS_REPORT));
    this.apps = JSON.parse(JSON.stringify(INITIAL_PHONE_APPS));
    const totalGnidas = this.connectors.reduce((acc, c) => acc + c.gnidasDetectedCount, 0);
    this.state = {
      currentStage: "IDLE",
      stageProgress: 0,
      overallProgress: 5,
      isAutoExecuting: false,
      isCompleted: false,
      totalGnidasOnConnectors: totalGnidas,
      totalGnidasPurgedOnConnectors: 0,
      totalAppsConquered: 1,
      totalScreensSecured: 0,
      activeScreenView: 1,
      draggedUnitType: null,
      currentActionLog: "Zresetowano stan modułu mobilnego. Baza Sentinel gotowa do ponownego desantu.",
      lastAssaultLog: ["🔄 Zresetowano matrycę desantu smartfona."]
    };
    this.notify();
  }
}
export const mobileAreaConquestEngine = new MobileAreaConquestEngine();

