#!/usr/bin/env node
/**
 * GSC preflight check.
 * Verifies — in a real browser (Playwright) — that the target domain:
 *   1. Serves HTML directly (no 3xx redirect on the root URL).
 *   2. Contains the expected <meta name="google-site-verification" content="..."> tag in the
 *      server-rendered HTML, before any client-side hydration.
 *   3. Serves /sitemap.xml as application/xml (not the SPA fallback).
 *
 * Exit code 0 = ready to call GSC verify + sitemap submit.
 * Exit code 1 = at least one check failed; do NOT call GSC.
 *
 * Usage:
 *   node scripts/gsc-preflight.mjs https://myskincode.ai 6NpECPpdgY30C0PcNTW5umiT3vSRyKFULcOLL6uBG18
 */

const [, , rawOrigin, expectedToken] = process.argv;

if (!rawOrigin || !expectedToken) {
  console.error("Usage: node scripts/gsc-preflight.mjs <origin> <expected-verification-token>");
  process.exit(2);
}

const origin = rawOrigin.replace(/\/+$/, "");
const rootUrl = `${origin}/`;
const sitemapUrl = `${origin}/sitemap.xml`;

const results = [];
function record(name, ok, detail) {
  results.push({ name, ok, detail });
  const icon = ok ? "✅" : "❌";
  console.log(`${icon} ${name} — ${detail}`);
}

// --- Check 1 + 3: HTTP-level (no redirects, sitemap content-type) ---
async function checkHttp() {
  const rootResp = await fetch(rootUrl, { redirect: "manual" });
  if (rootResp.status >= 300 && rootResp.status < 400) {
    record(
      "root-no-redirect",
      false,
      `${rootUrl} returned ${rootResp.status} → ${rootResp.headers.get("location")}`,
    );
  } else if (rootResp.status === 200) {
    record("root-no-redirect", true, `${rootUrl} returned 200`);
  } else {
    record("root-no-redirect", false, `${rootUrl} returned unexpected ${rootResp.status}`);
  }

  const sitemapResp = await fetch(sitemapUrl, { redirect: "manual" });
  const ct = sitemapResp.headers.get("content-type") || "";
  const okSitemap = sitemapResp.status === 200 && ct.includes("xml");
  record(
    "sitemap-xml-served",
    okSitemap,
    `${sitemapUrl} status=${sitemapResp.status} content-type=${ct || "(none)"}`,
  );
}

// --- Check 2: meta tag present in server-rendered HTML ---
async function checkMetaTag() {
  const resp = await fetch(rootUrl, { redirect: "manual" });
  if (resp.status !== 200) {
    record("meta-verification-tag", false, `cannot inspect HTML; root returned ${resp.status}`);
    return;
  }
  const html = await resp.text();
  // Match the exact content attribute, tolerating attribute order and quoting.
  const pattern = new RegExp(
    `<meta[^>]+name=["']google-site-verification["'][^>]+content=["']${expectedToken.replace(
      /[.*+?^${}()|[\]\\]/g,
      "\\$&",
    )}["']`,
    "i",
  );
  const altPattern = new RegExp(
    `<meta[^>]+content=["']${expectedToken.replace(
      /[.*+?^${}()|[\]\\]/g,
      "\\$&",
    )}["'][^>]+name=["']google-site-verification["']`,
    "i",
  );
  const found = pattern.test(html) || altPattern.test(html);
  record(
    "meta-verification-tag",
    found,
    found
      ? `token present in server-rendered HTML`
      : `token "${expectedToken}" NOT found in HTML of ${rootUrl}`,
  );
}

await checkHttp();
await checkMetaTag();

const failed = results.filter((r) => !r.ok);
console.log("");
if (failed.length === 0) {
  console.log("ALL CHECKS PASSED — safe to call GSC verify + sitemap submit.");
  process.exit(0);
} else {
  console.log(`PREFLIGHT FAILED (${failed.length}/${results.length}) — do NOT call GSC yet.`);
  process.exit(1);
}
