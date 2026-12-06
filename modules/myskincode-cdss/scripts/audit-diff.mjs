#!/usr/bin/env node
/**
 * Security audit gate dla CI.
 *
 * Uruchamia `bun audit --json --prod` i porównuje high/critical advisories
 * z baseline'em w `security-audit-baseline.json`. Blokuje merge tylko, jeśli
 * pojawiły się NOWE findings względem baseline'u — pre-existing dług nie
 * blokuje PR-ów.
 *
 * Tryby:
 *   node scripts/audit-diff.mjs                 → diff vs baseline (CI)
 *   node scripts/audit-diff.mjs --write-baseline → zapisuje aktualny stan jako baseline
 *
 * Format baseline'u:
 *   { "advisories": ["GHSA-xxxx-xxxx-xxxx", ...], "updated_at": "ISO" }
 */
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const BASELINE_PATH = resolve("security-audit-baseline.json");
const BLOCKING_SEVERITIES = new Set(["high", "critical"]);

function runBunAudit() {
  const res = spawnSync("bun", ["audit", "--json", "--prod"], {
    encoding: "utf8",
    maxBuffer: 50 * 1024 * 1024,
  });
  // bun audit exit code: 0 = no vulns, 1 = vulns found, >1 = real error
  if (res.status === null || res.status > 1) {
    console.error("bun audit nie zwrócił poprawnego wyniku:");
    console.error(res.stderr || res.stdout);
    process.exit(2);
  }
  if (!res.stdout || res.stdout.trim() === "") {
    return { advisories: {} };
  }
  try {
    return JSON.parse(res.stdout);
  } catch (e) {
    console.error("Nie udało się sparsować JSON z bun audit:", e.message);
    console.error(res.stdout.slice(0, 500));
    process.exit(2);
  }
}

/**
 * bun audit zwraca npm-audit-compatible format:
 *   { advisories: { "<id>": { id, severity, module_name, url, ... } } }
 * lub nowszy { vulnerabilities: { ... } }. Obsługujemy oba.
 */
function extractFindings(report) {
  const findings = [];
  if (report.advisories && typeof report.advisories === "object") {
    for (const adv of Object.values(report.advisories)) {
      const sev = String(adv.severity || "").toLowerCase();
      if (!BLOCKING_SEVERITIES.has(sev)) continue;
      const id = adv.github_advisory_id || adv.cves?.[0] || `npm-${adv.id}`;
      findings.push({
        id,
        severity: sev,
        module: adv.module_name || adv.name || "unknown",
        title: adv.title || "",
        url: adv.url || "",
      });
    }
  }
  if (report.vulnerabilities && typeof report.vulnerabilities === "object") {
    for (const [name, v] of Object.entries(report.vulnerabilities)) {
      const sev = String(v.severity || "").toLowerCase();
      if (!BLOCKING_SEVERITIES.has(sev)) continue;
      const via = Array.isArray(v.via) ? v.via : [];
      for (const item of via) {
        if (typeof item !== "object" || !item) continue;
        const id = item.source ? `npm-${item.source}` : item.url || item.name;
        findings.push({
          id: String(id),
          severity: sev,
          module: name,
          title: item.title || "",
          url: item.url || "",
        });
      }
    }
  }
  // dedup po id
  const map = new Map();
  for (const f of findings) map.set(f.id, f);
  return [...map.values()];
}

function loadBaseline() {
  if (!existsSync(BASELINE_PATH)) return { advisories: [] };
  try {
    const raw = JSON.parse(readFileSync(BASELINE_PATH, "utf8"));
    return { advisories: Array.isArray(raw.advisories) ? raw.advisories : [] };
  } catch (e) {
    console.error(`Uszkodzony ${BASELINE_PATH}:`, e.message);
    process.exit(2);
  }
}

function main() {
  const writeMode = process.argv.includes("--write-baseline");
  const report = runBunAudit();
  const findings = extractFindings(report);

  if (writeMode) {
    const payload = {
      advisories: findings.map((f) => f.id).sort(),
      updated_at: new Date().toISOString(),
    };
    writeFileSync(BASELINE_PATH, JSON.stringify(payload, null, 2) + "\n");
    console.log(`Zapisano baseline (${payload.advisories.length} advisories) → ${BASELINE_PATH}`);
    return;
  }

  const baseline = new Set(loadBaseline().advisories);
  const fresh = findings.filter((f) => !baseline.has(f.id));

  console.log(
    `bun audit: ${findings.length} high/critical advisories, ${baseline.size} w baseline, ${fresh.length} nowych.`,
  );

  if (fresh.length === 0) {
    console.log("✅ Brak nowych podatności względem baseline.");
    return;
  }

  console.error("\n❌ Nowe podatności (blokują merge):");
  for (const f of fresh) {
    console.error(`  - [${f.severity}] ${f.module} — ${f.title}`);
    console.error(`    id: ${f.id}${f.url ? ` (${f.url})` : ""}`);
  }
  console.error(
    "\nOpcje naprawy:\n" +
      "  1) Zaktualizuj pakiet (bun update <pkg>) i ponów PR.\n" +
      "  2) Jeśli świadomie akceptujesz dług, zaktualizuj baseline lokalnie:\n" +
      "     bun run security:audit:baseline\n" +
      "     i wrzuć security-audit-baseline.json do PR z uzasadnieniem.",
  );
  process.exit(1);
}

main();
