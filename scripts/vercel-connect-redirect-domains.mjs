#!/usr/bin/env node
/**
 * Automatyczne podpinanie i przekierowanie wielu domen BM Clinic -> https://www.bmclinic.co na Vercelu.
 *
 * Użycie:
 *   1) Podgląd + kontrola bezpieczeństwa DNS/MX (niczego nie zmienia):
 *        node scripts/vercel-connect-redirect-domains.mjs --dry-run
 *
 *   2) Faktyczne dodanie domen i przekierowań 308 na Vercelu:
 *        VERCEL_TOKEN="twoj_token_vercel" node scripts/vercel-connect-redirect-domains.mjs --apply
 *
 * Opcjonalne zmienne środowiskowe:
 *   VERCEL_PROJECT  (domyślnie: bmclinic-co-unified)
 *   VERCEL_TEAM_ID  (opcjonalnie, jeśli projekt jest w zespole Vercel)
 *   TARGET_DOMAIN   (domyślnie: www.bmclinic.co)
 *   DOMAINS_FILE    (domyślnie: scripts/bmclinic-redirect-domains.txt)
 */

import fs from 'node:fs';
import path from 'node:path';
import dns from 'node:dns/promises';

const args = new Set(process.argv.slice(2));
const APPLY = args.has('--apply');
const PROJECT = process.env.VERCEL_PROJECT || 'bmclinic-co-unified';
const TEAM_ID = process.env.VERCEL_TEAM_ID || '';
const TARGET = process.env.TARGET_DOMAIN || 'www.bmclinic.co';
const TOKEN = process.env.VERCEL_TOKEN || '';
const DOMAINS_FILE = process.env.DOMAINS_FILE || path.join('scripts', 'bmclinic-redirect-domains.txt');

function loadDomains(filePath) {
  const raw = fs.readFileSync(filePath, 'utf8');
  return raw
    .split(/\r?\n/)
    .map((line) => line.replace(/#.*$/, '').trim().toLowerCase())
    .filter(Boolean);
}

async function checkDomainDns(domain) {
  const safe = async (fn) => {
    try {
      return await fn();
    } catch {
      return [];
    }
  };
  const [a, mx, ns] = await Promise.all([
    safe(() => dns.resolve4(domain)),
    safe(() => dns.resolveMx(domain)),
    safe(() => dns.resolveNs(domain)),
  ]);
  return { a, mx, ns };
}

async function vercelApi(method, endpoint, body) {
  const qs = TEAM_ID ? (endpoint.includes('?') ? `&teamId=${encodeURIComponent(TEAM_ID)}` : `?teamId=${encodeURIComponent(TEAM_ID)}`) : '';
  const url = `https://api.vercel.com${endpoint}${qs}`;
  const res = await fetch(url, {
    method,
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, data };
}

async function main() {
  const domains = loadDomains(DOMAINS_FILE);
  if (!domains.length) {
    console.error('Brak domen w pliku:', DOMAINS_FILE);
    process.exit(1);
  }

  console.log(`\n=== BM Clinic · Multi-Domain Redirect -> https://${TARGET} ===`);
  console.log(`Tryb: ${APPLY ? 'APPLY (zapis w Vercel API)' : 'DRY-RUN (tylko podgląd + audyt DNS/MX)'}`);
  console.log(`Projekt Vercel: ${PROJECT} | Liczba domen: ${domains.length}\n`);

  const report = [];

  for (const domain of domains) {
    const info = await checkDomainDns(domain);
    const hasMail = info.mx.length > 0;
    console.log(
      `• ${domain.padEnd(20)} A=[${info.a.join(',') || '-'}] MX=[${info.mx.map((m) => m.exchange).join(',') || 'brak ✅'}] NS=[${info.ns.join(',') || '-'}]`
    );

    if (hasMail) {
      console.log(`  ⚠ UWAGA: ${domain} ma aktywne rekordy MX — w SEOHOST NIE zmieniaj NS, edytuj tylko rekordy A i CNAME!`);
    }

    const row = { domain, hasMail, apexStatus: 'planned', wwwStatus: 'planned', dnsHint: '' };

    if (APPLY) {
      if (!TOKEN) {
        console.error('\nBŁĄD: Ustaw zmienną VERCEL_TOKEN przed uruchomieniem z flagą --apply.');
        console.error('Token wygenerujesz na: https://vercel.com/account/tokens');
        process.exit(1);
      }

      for (const variant of [domain, `www.${domain}`]) {
        const res = await vercelApi('POST', `/v10/projects/${encodeURIComponent(PROJECT)}/domains`, {
          name: variant,
          redirect: TARGET,
          redirectStatusCode: 308,
        });
        const label = res.ok
          ? 'DODANO (308 -> ' + TARGET + ')'
          : res.data?.error?.code === 'domain_already_in_use' || res.status === 409
            ? 'JUŻ ISTNIEJE'
            : `BŁĄD ${res.status}: ${res.data?.error?.message || JSON.stringify(res.data)}`;
        if (variant === domain) row.apexStatus = label;
        else row.wwwStatus = label;
        console.log(`    -> ${variant}: ${label}`);
      }

      // Pobierz dokładne zalecane rekordy DNS dla tej domeny z Vercel API
      const cfg = await vercelApi('GET', `/v6/domains/${encodeURIComponent(domain)}/config`);
      if (cfg.ok) {
        const recIp = cfg.data?.recommendedIPv4?.[0]?.value?.[0] || '(sprawdź w panelu Vercel -> Domains)';
        const recCname = cfg.data?.recommendedCNAME?.[0]?.value || '(sprawdź w panelu Vercel -> Domains)';
        row.dnsHint = hasMail
          ? `A @ -> ${recIp} | CNAME www -> ${recCname}`
          : `NS -> ns1.vercel-dns.com, ns2.vercel-dns.com  LUB  A @ -> ${recIp}, CNAME www -> ${recCname}`;
        console.log(`    DNS w SEOHOST: ${row.dnsHint}`);
      }
    }

    report.push(row);
  }

  console.log('\n=== PODSUMOWANIE ===');
  if (!APPLY) {
    console.log('Wszystkie powyższe domeny zostały sprawdzone pod kątem DNS/MX.');
    console.log('Aby automatycznie dodać je wszystkie w Vercelu jako przekierowania 308 -> https://' + TARGET + ', uruchom:');
    console.log('  VERCEL_TOKEN="twój_token" node scripts/vercel-connect-redirect-domains.mjs --apply');
    console.log('\nPo dodaniu w Vercelu dla domen bez poczty (MX=brak ✅) wystarczy w SEOHOST zmienić delegację DNS na:');
    console.log('  ns1.vercel-dns.com');
    console.log('  ns2.vercel-dns.com');
  } else {
    console.log(`Zakończono dla ${report.length} domen. Sprawdź status i SSL w Vercel -> Ustawienia -> Domeny.`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
