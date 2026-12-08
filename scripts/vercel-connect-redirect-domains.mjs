#!/usr/bin/env node
/**
 * Automatyczne podpinanie 26 domen BM Clinic w Vercelu z tematycznymi przekierowaniami 308 -> https://www.bmclinic.co/<landing>.
 *
 * Domeny kierujące na '/' otrzymują natywne przekierowanie 308 na poziomie domeny Vercel,
 * natomiast domeny tematyczne (/lp/proktologia, /lp/flebologia, /lp/medycyna-estetyczna) są
 * podpinane bezpośrednio do projektu, aby nasz Vercel Edge Middleware przekierował je 308 na
 * dedykowany landing page z zachowaniem parametrów kampanii (UTM / gclid).
 *
 * Użycie:
 *   1) Podgląd + audyt DNS/MX:
 *        node scripts/vercel-connect-redirect-domains.mjs --dry-run
 *   2) Zastosowanie na Vercelu (52 wpisy: apex + www):
 *        VERCEL_TOKEN="twój_token" node scripts/vercel-connect-redirect-domains.mjs --apply
 */

import fs from 'node:fs';
import path from 'node:path';
import dns from 'node:dns/promises';

const args = new Set(process.argv.slice(2));
const APPLY = args.has('--apply');
const PROJECT = process.env.VERCEL_PROJECT || 'bmclinic-co-unified';
const TEAM_ID = process.env.VERCEL_TEAM_ID || '';
const TEAM_SLUG = process.env.VERCEL_TEAM_SLUG || 'bmc-b021';
const TARGET = process.env.TARGET_DOMAIN || 'www.bmclinic.co';
const TOKEN = process.env.VERCEL_TOKEN || '';
const DOMAINS_FILE = process.env.DOMAINS_FILE || path.join('scripts', 'bmclinic-redirect-domains.txt');

function loadDomainEntries(filePath) {
  const raw = fs.readFileSync(filePath, 'utf8');
  return raw
    .split(/\r?\n/)
    .map((line) => line.replace(/#.*$/, '').trim())
    .filter(Boolean)
    .map((line) => {
      const [domain, targetPath = '/'] = line.split(/\s+/);
      return { domain: domain.toLowerCase(), targetPath };
    });
}

async function checkDomainDns(domain) {
  const safe = async (fn) => {
    try { return await fn(); } catch { return []; }
  };
  const [a, mx, ns] = await Promise.all([
    safe(() => dns.resolve4(domain)),
    safe(() => dns.resolveMx(domain)),
    safe(() => dns.resolveNs(domain)),
  ]);
  return { a, mx, ns };
}

async function vercelApi(method, endpoint, body) {
  const teamParam = TEAM_ID ? `teamId=${encodeURIComponent(TEAM_ID)}` : (TEAM_SLUG ? `slug=${encodeURIComponent(TEAM_SLUG)}` : '');
  const qs = teamParam ? (endpoint.includes('?') ? `&${teamParam}` : `?${teamParam}`) : '';
  const res = await fetch(`https://api.vercel.com${endpoint}${qs}`, {
    method,
    headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, data };
}

async function main() {
  const entries = loadDomainEntries(DOMAINS_FILE);
  console.log(`\n=== BM Clinic · Przekierowania tematyczne 308 -> https://${TARGET} ===`);
  console.log(`Tryb: ${APPLY ? 'APPLY (zapis w Vercel API)' : 'DRY-RUN (podgląd + audyt DNS/MX)'} | Domeny: ${entries.length}\n`);

  for (const { domain, targetPath } of entries) {
    const info = await checkDomainDns(domain);
    const hasMail = info.mx.length > 0;
    const held = info.ns.some((n) => n.includes('emailverification.info'));
    const dest = `https://${TARGET}${targetPath}`;

    console.log(
      `• ${domain.padEnd(19)} -> ${dest.padEnd(48)} | MX:${hasMail ? 'UWAGA' : 'brak✅'} | ${held ? '⏳ WERYFIKACJA EMAIL' : 'NS OK ✅'}`
    );

    if (APPLY) {
      if (!TOKEN) {
        console.error('\nBŁĄD: Ustaw VERCEL_TOKEN przed użyciem --apply (https://vercel.com/account/tokens).');
        process.exit(1);
      }
      for (const variant of [domain, `www.${domain}`]) {
        const payload =
          targetPath === '/'
            ? { name: variant, redirect: TARGET, redirectStatusCode: 308 }
            : { name: variant }; // Edge middleware in middleware.ts handles 308 -> targetPath + preserves UTM/gclid
        const res = await vercelApi('POST', `/v10/projects/${encodeURIComponent(PROJECT)}/domains`, payload);
        const statusLabel = res.ok
          ? `DODANO (308 -> ${dest})`
          : res.data?.error?.code === 'domain_already_in_use' || res.status === 409
            ? 'JUŻ PODPIĘTA'
            : `BŁĄD ${res.status}: ${res.data?.error?.message || JSON.stringify(res.data)}`;
        console.log(`    -> ${variant}: ${statusLabel}`);
      }
    }
  }

  console.log('\n=== KOMENDA WDROŻENIA W TERMINALU ===');
  console.log('VERCEL_TOKEN="twój_token" node scripts/vercel-connect-redirect-domains.mjs --apply');
  console.log('W SEOHOST ustaw delegację DNS dla domen bez poczty na: ns1.vercel-dns.com, ns2.vercel-dns.com');
}

main().catch((err) => { console.error(err); process.exit(1); });
