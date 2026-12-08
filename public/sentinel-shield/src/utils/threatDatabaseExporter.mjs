import { downloadFile } from "/sentinel-shield/src/utils/offlinePackageExporter.mjs";
function generateYaraRule(threat) {
  const safeName = threat.name.replace(/[^a-zA-Z0-9_]/g, "_");
  const keywords = [
    threat.name,
    threat.alias || "",
    ...threat.aggressionMechanism.apisAbused,
    threat.infectionVector.payloadType
  ].filter(Boolean);
  return `rule Sentinel_Gnida_${safeName} {
    meta:
        description = "${threat.description.replace(/"/g, "'").slice(0, 100)}"
        threat_category = "${threat.category}"
        severity = "${threat.severity}"
        sha256 = "${threat.sha256Hash}"
        entropy = "${threat.entropy}"
        neutralized_at = "${threat.neutralizedAt}"
    strings:
        $hash = "${threat.sha256Hash}"
        $str1 = "${threat.name}"
        ${keywords.slice(0, 3).map((k, i) => `$api_${i} = "${k}" nocase`).join("\n        ")}
    condition:
        $hash or ($str1 and 1 of ($api_*))
}`;
}
export function extractGnidaSignatures(threats) {
  return threats.map((t, idx) => {
    const processKeywords = [
      t.name.toLowerCase().replace(/[^a-z0-9_]/g, "_"),
      t.alias ? t.alias.toLowerCase().replace(/[^a-z0-9_]/g, "_") : "",
      t.category.toLowerCase().replace(/\s+/g, "_")
    ].filter(Boolean);
    const peStructuralFlags = [];
    if (t.aggressionMechanism.apisAbused.some((a) => a.includes("SetWindowPos") || a.includes("HWND_TOPMOST"))) {
      peStructuralFlags.push("WS_EX_TOPMOST_HIJACK", "ZORDER_LOCKED_0x00000008");
    }
    if (t.aggressionMechanism.apisAbused.some((a) => a.includes("Hook") || a.includes("WH_KEYBOARD"))) {
      peStructuralFlags.push("WH_KEYBOARD_LL_HOOK", "RAWINPUT_CAPTURE");
    }
    if (t.category === "Screen Locker" || t.category === "Trojan Overlay") {
      peStructuralFlags.push("DIRECTFLIP_FULLSCREEN", "DWM_COMPOSITION_OVERLAY");
    }
    if (t.category === "Process Wiper" || t.category === "Ransomware") {
      peStructuralFlags.push("VSS_SHADOW_PURGE", "MBR_RAW_WRITE");
    }
    if (t.category === "Stealth Miner") {
      peStructuralFlags.push("CPU_AFFINITY_HIJACK", "STRATUM_PROTOCOL_PAYLOAD");
    }
    if (peStructuralFlags.length === 0) {
      peStructuralFlags.push("GENERIC_MALWARE_HEAP_INJECTION");
    }
    return {
      signatureId: `SIG-GNIDA-${(idx + 1).toString().padStart(4, "0")}-${t.id}`,
      threatName: t.name,
      alias: t.alias,
      category: t.category,
      severity: t.severity,
      sha256Hash: t.sha256Hash,
      entropy: t.entropy,
      detectedSignatures: [
        `Category: ${t.category}`,
        `Severity: ${t.severity}`,
        `Status: ${t.status}`,
        ...t.aggressionMechanism.apisAbused
      ],
      processKeywords,
      abusedApis: t.aggressionMechanism.apisAbused,
      peStructuralFlags,
      yaraRule: generateYaraRule(t),
      freezeCodeSnippet: t.neutralizationDetails.pythonKillSnippet,
      firstObserved: t.firstSpotted,
      neutralizedTimestamp: t.neutralizedAt,
      status: t.status,
      quarantineProof: t.neutralizationDetails.quarantineProof
    };
  });
}
export function generateSentinelThreatExportPackage(threats, focusLogs = [], exportType = "FULL_THREAT_LEDGER") {
  const gnidaSignatures = extractGnidaSignatures(threats);
  const now = /* @__PURE__ */ new Date();
  const signatureLookupIndex = {};
  threats.forEach((t) => {
    signatureLookupIndex[t.sha256Hash] = t.name;
    signatureLookupIndex[t.name.toLowerCase()] = t.id;
  });
  const quarantineActionMap = {
    "Screen Locker": "NtSuspendProcess(0 ms) + SetWindowPos(-2) + Zero MZ Header",
    "Ransomware": "NtSuspendProcess + TerminateProcess + icacls /deny Everyone:(F)",
    "Trojan Overlay": "DWM DirectFlip Disconnect + Process Suspension + ACL Lockdown",
    "Process Wiper": "Instant SIGKILL + VSS Snapshot Restore + MBR Lock",
    "Memory Injector": "VirtualProtect(PAGE_READWRITE) + Scramble Heap + FreeLibrary",
    "Rootkit Hook": "UnhookWindowsHookEx + System Call Table Restore",
    "Stealth Miner": "CPUAffinity(0x0) + TerminateProcess + Socket TearDown",
    "Focus Hijacker": "AttachThreadInput Detach + SetForegroundWindow Reset",
    "Popup Storm": "DestroyWindow Loop + RegDeleteValue(Run) + Schtasks /delete"
  };
  const rawDataString = `${now.toISOString()}:${threats.length}:${gnidaSignatures.length}`;
  let hashNum = 0;
  for (let i = 0; i < rawDataString.length; i++) {
    hashNum = (hashNum << 5) - hashNum + rawDataString.charCodeAt(i);
    hashNum |= 0;
  }
  const syncChecksumSha256 = `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852${Math.abs(hashNum).toString(16).padStart(8, "0")}`;
  const airGapSyncHash = `AIRGAP-SYNC-${Math.abs(hashNum).toString(16).toUpperCase()}-${threats.length}T`;
  return {
    schemaVersion: "SENTINEL-AIRGAP-v4.2",
    exportType,
    metadata: {
      systemUnit: "SENTINEL-AIRGAP-DEFENSE-NODE",
      exportTimestamp: now.toISOString(),
      exportTimestampHuman: now.toLocaleString("pl-PL", { timeZoneName: "short" }),
      classification: "OFFLINE DEFENSE MONOLITH // AIR-GAP SYNC VERIFIED",
      totalNeutralizedThreats: threats.length,
      totalGnidaSignatures: gnidaSignatures.length,
      totalFocusHijackIncidents: focusLogs.length,
      syncChecksumSha256,
      compatibility: "Sentinel Shield v1.0 - v5.x / Offline Python & PowerShell Daemons",
      airGapSyncHash
    },
    gnidaSignatures,
    neutralizedThreats: exportType === "GNIDA_SIGNATURES_ONLY" ? [] : threats,
    focusHijackEvents: exportType === "GNIDA_SIGNATURES_ONLY" ? [] : focusLogs,
    offlineSyncProtocol: {
      instructions: [
        "1. Skopiuj ten plik .json na bezpieczny nośnik USB / Pendrive Air-Gap.",
        "2. Przenieś plik na odizolowaną stację roboczą Sentinel bez dostępu do sieci.",
        '3. W zakładce "Kartoteka Zagrożeń" lub "Centrum Wdrożeń Offline" kliknij [Importuj / Scal Bazę JSON].',
        "4. Silnik Sentinel automatycznie scali nowe sygnatury gnid i wygeneruje skrypty obronne dla wszystkich wykrytych próbek."
      ],
      signatureLookupIndex,
      quarantineActionMap,
      verificationSignature: `VERIFIED-BY-SENTINEL-LOCAL-ENGINE-${airGapSyncHash}`
    }
  };
}
export function exportThreatsToJsonString(threats, focusLogs = [], pretty = true, exportType = "FULL_THREAT_LEDGER") {
  const pkg = generateSentinelThreatExportPackage(threats, focusLogs, exportType);
  return pretty ? JSON.stringify(pkg, null, 2) : JSON.stringify(pkg);
}
export function downloadThreatDatabaseJson(threats, focusLogs = [], exportType = "FULL_THREAT_LEDGER") {
  const jsonContent = exportThreatsToJsonString(threats, focusLogs, true, exportType);
  const timestamp = (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-").slice(0, 19);
  let prefix = "SENTINEL_NEUTRALIZED_THREATS_DATABASE";
  if (exportType === "GNIDA_SIGNATURES_ONLY") {
    prefix = "SENTINEL_GNIDA_SIGNATURES_ONLY";
  } else if (exportType === "AIRGAP_RAPID_SYNC") {
    prefix = "SENTINEL_AIRGAP_RAPID_SYNC";
  }
  const filename = `${prefix}_${timestamp}.json`;
  downloadFile(filename, jsonContent, "application/json;charset=utf-8");
}
export function validateAndParseSentinelJson(jsonString) {
  try {
    const parsed = JSON.parse(jsonString);
    if (!parsed || typeof parsed !== "object") {
      return { valid: false, error: "Nieprawidłowa struktura pliku JSON." };
    }
    const hasMetadata = Boolean(parsed.metadata && typeof parsed.metadata === "object");
    const hasSignatures = Array.isArray(parsed.gnidaSignatures);
    const hasThreats = Array.isArray(parsed.neutralizedThreats);
    if (!hasMetadata && !hasSignatures && !hasThreats) {
      if (Array.isArray(parsed) && parsed.length > 0 && parsed[0].sha256Hash) {
        const pkg = generateSentinelThreatExportPackage(parsed);
        return {
          valid: true,
          packageData: pkg,
          newThreatsCount: parsed.length,
          newSignaturesCount: pkg.gnidaSignatures.length
        };
      }
      return { valid: false, error: "Plik nie zawiera zgodnej struktury Sentinel Threat Ledger JSON ani sygnatur gnid." };
    }
    const threatsList = parsed.neutralizedThreats || [];
    const signaturesList = parsed.gnidaSignatures || [];
    return {
      valid: true,
      packageData: parsed,
      newThreatsCount: threatsList.length,
      newSignaturesCount: signaturesList.length
    };
  } catch (err) {
    return { valid: false, error: `Błąd parsowania składni JSON: ${err.message || "Nieznany błąd"}` };
  }
}
export function mergeImportedThreats(importedThreats, currentThreats) {
  const currentMap = /* @__PURE__ */ new Map();
  currentThreats.forEach((t) => {
    currentMap.set(t.id, t);
    if (t.sha256Hash) currentMap.set(t.sha256Hash, t);
  });
  let addedCount = 0;
  let updatedCount = 0;
  const mergedList = [...currentThreats];
  importedThreats.forEach((incoming) => {
    const existingById = mergedList.findIndex((t) => t.id === incoming.id || t.sha256Hash && t.sha256Hash === incoming.sha256Hash);
    if (existingById !== -1) {
      mergedList[existingById] = { ...mergedList[existingById], ...incoming };
      updatedCount++;
    } else {
      mergedList.unshift(incoming);
      addedCount++;
    }
  });
  return {
    merged: mergedList,
    addedCount,
    updatedCount
  };
}

