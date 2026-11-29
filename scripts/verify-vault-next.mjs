#!/usr/bin/env node
// Run against `npm run start -- --port 3100` after `npm run build`.
import assert from 'node:assert/strict';

const base = process.argv[2] || 'http://127.0.0.1:3100';
for (const path of ['/vault', '/vault/', '/vault/calendar']) {
  const response = await fetch(new URL(path, base));
  assert.equal(response.status, 200, `${path} must serve the Vault entry`);
  assert.match(response.headers.get('content-type'), /text\/html/);
  const html = await response.text();
  assert.match(html, /Chronos Vault/);
  assert.match(html, /id="root"/);
  const assets = [...html.matchAll(/(?:src|href)="(\/vault\/assets\/[^"?]+\.(?:js|css))"/g)];
  assert.ok(assets.length >= 2, 'Vault must reference its JS and CSS bundles');
  for (const [, asset] of assets) {
    const result = await fetch(new URL(asset, base));
    assert.equal(result.status, 200, `${asset} must remain accessible`);
    assert.doesNotMatch(result.headers.get('content-type') || '', /text\/html/);
  }
}
for (const path of ['/vault/assets/not-found.js', '/vault/not-found.css']) {
  const response = await fetch(new URL(path, base));
  assert.equal(response.status, 404, `${path} must not return the SPA entry`);
}
console.log('Vault entry, trailing slash, deep link, JS/CSS assets and missing assets: PASS');
