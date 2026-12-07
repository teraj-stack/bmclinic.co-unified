#!/usr/bin/env node
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const lines = fs.readFileSync('scripts/bmclinic-redirect-domains.txt', 'utf8')
  .split(/\r?\n/)
  .map((l) => l.replace(/#.*$/, '').trim())
  .filter(Boolean)
  .map((l) => l.split(/\s+/));

let ok = 0;
for (const [domain, targetPath] of lines) {
  const expected = `https://www.bmclinic.co${targetPath}`;
  try {
    const out = execFileSync('curl', ['-sSI', '--noproxy', '*', '--max-time', '6', `https://${domain}/`], { encoding: 'utf8' });
    const code = out.split('\n')[0]?.split(' ')[1] || '?';
    const loc = (out.match(/^location:\s*(.+)$/im)?.[1] || '').trim();
    const pass = (code === '308' || code === '301') && loc === expected;
    if (pass) ok++;
    console.log(`${pass ? '✅' : '⏳'} ${domain.padEnd(19)} ${code} -> ${loc || '(brak)'}`);
  } catch (e) {
    console.log(`⏳ ${domain.padEnd(19)} jeszcze propaguje / czeka na DNS`);
  }
}
console.log(`\nAktywne przekierowania: ${ok} / ${lines.length}`);
