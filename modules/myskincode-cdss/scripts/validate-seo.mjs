#!/usr/bin/env node
/**
 * SEO validation: scans public route files for canonical link, OG tags,
 * and (when present) valid JSON-LD. Exits non-zero on failure.
 *
 * Wired as a prebuild step — runs before `vite build`.
 *
 * Outputs a per-route report to:
 *   - reports/seo-validation.json
 *   - reports/seo-validation.html
 */
import fs from "node:fs";
import path from "node:path";

const ROUTES_DIR = "src/routes";
const REPORT_DIR = "reports";

const PUBLIC_ROUTES = [
  "index.tsx",
  "cl300.tsx",
  "compares.tsx",
  "pico.tsx",
  "plasma.tsx",
  "renaissance.tsx",
  "symulator.tsx",
  "tulowy.tsx",
  "tulowy.konsultacja.tsx",
  "tworca.tsx",
  "wiedza.index.tsx",
  "wiedza.ladd-prp.tsx",
  "wiedza.malassezia-chromofory.tsx",
  "wiedza.malassezia-lojotok-wlosy.tsx",
];

const NOINDEX_ROUTES = ["login.tsx"];

/** @type {Record<string, {file:string, kind:string, checks:{name:string,ok:boolean,detail?:string}[]}>} */
const routeResults = {};
const warnings = [];

function routeToPath(f) {
  const base =
    "/" +
    f
      .replace(/\.tsx$/, "")
      .replace(/\.index$/, "")
      .replace(/\./g, "/")
      .replace(/^index$/, "");
  return base || "/";
}

function ensureRoute(file, kind) {
  const key = routeToPath(file);
  if (!routeResults[key]) routeResults[key] = { file, kind, checks: [] };
  return routeResults[key];
}

function add(file, kind, name, ok, detail, critical = false) {
  ensureRoute(file, kind).checks.push({ name, ok, critical, ...(detail ? { detail } : {}) });
}

// Tags that MUST be present on every public route. Missing any of these
// is a critical error that fails the build.
const REQUIRED_OG_TAGS = ["og:title", "og:description", "og:url", "og:type"];

function checkRoute(file, { requireCanonical = true } = {}) {
  const full = path.join(ROUTES_DIR, file);
  if (!fs.existsSync(full)) {
    add(file, "public", "file exists", false, "file not found");
    return;
  }
  const src = fs.readFileSync(full, "utf8");

  add(file, "public", "title", /\btitle\s*:\s*["'`]/.test(src));
  add(file, "public", "meta description", /name:\s*["']description["']/.test(src));

  const usesHelper = /\bseoMeta\s*\(/.test(src);

  for (const prop of REQUIRED_OG_TAGS) {
    const re = new RegExp(`property:\\s*["']${prop}["']`);
    const providedByHelper = usesHelper && (prop === "og:url" || prop === "og:type");
    const ok = re.test(src) || providedByHelper;
    add(file, "public", prop, ok,
      providedByHelper && !re.test(src) ? "provided by seoMeta() helper" : undefined,
      true); // critical: required OG tag
  }

  // og:image — optional and informational. Always passes (ok=true) so it never
  // fails the build; the detail field carries the path or a "missing" note.
  const ogImageMatch = src.match(/property:\s*["']og:image["'][\s\S]{0,200}?content:\s*(["'`])([^"'`]+)\1/);
  const ogImagePath = ogImageMatch ? ogImageMatch[2] : null;
  add(file, "public", "og:image", true,
    ogImagePath ? `image: ${ogImagePath}` : "placeholder — no og:image set");

  if (requireCanonical) {
    add(file, "public", "canonical",
      /rel:\s*["']canonical["']/.test(src) || usesHelper,
      usesHelper && !/rel:\s*["']canonical["']/.test(src) ? "provided by seoMeta() helper" : undefined);
  }

  const ldRe = /type:\s*["']application\/ld\+json["'][\s\S]*?children:\s*JSON\.stringify\(([\s\S]*?)\)\s*[,}]/g;
  let m;
  let ldCount = 0;
  while ((m = ldRe.exec(src)) !== null) {
    ldCount++;
    let blob = m[1];
    // If the argument is just an identifier (e.g. JSON.stringify(personJsonLd)),
    // resolve it by looking up `const <id> = { ... }` in the same source.
    const idMatch = blob.trim().match(/^([A-Za-z_$][\w$]*)$/);
    if (idMatch) {
      const constRe = new RegExp(`const\\s+${idMatch[1]}\\s*=\\s*(\\{[\\s\\S]*?\\n\\});`, "m");
      const cm = src.match(constRe);
      if (cm) blob = cm[1];
    }
    const opens = (blob.match(/\{/g) || []).length;
    const closes = (blob.match(/\}/g) || []).length;
    add(file, "public", `JSON-LD #${ldCount} braces balanced`, opens === closes);
    add(file, "public", `JSON-LD #${ldCount} @context`, /@context/.test(blob));
    add(file, "public", `JSON-LD #${ldCount} @type`, /@type/.test(blob));
  }
}


function checkNoindex(file) {
  const full = path.join(ROUTES_DIR, file);
  if (!fs.existsSync(full)) {
    add(file, "noindex", "file exists", false, "file not found");
    return;
  }
  const src = fs.readFileSync(full, "utf8");
  add(file, "noindex", "robots noindex",
    /name:\s*["']robots["'][\s\S]{0,80}noindex/.test(src));
}

for (const r of PUBLIC_ROUTES) checkRoute(r);
for (const r of NOINDEX_ROUTES) checkNoindex(r);

// Sitemap coverage
const sitemapPath = path.join(ROUTES_DIR, "sitemap[.]xml.ts");
const sitemapSrc = fs.existsSync(sitemapPath) ? fs.readFileSync(sitemapPath, "utf8") : "";
for (const r of PUBLIC_ROUTES) {
  const p = routeToPath(r);
  const re = new RegExp(`path:\\s*["']${p.replace(/\//g, "\\/")}["']`);
  const inSitemap = re.test(sitemapSrc);
  add(r, "public", "in sitemap.xml", inSitemap);
  if (!inSitemap) warnings.push(`sitemap missing ${p}`);
}

// Build report data
const routes = Object.entries(routeResults)
  .map(([url, r]) => {
    const failed = r.checks.filter((c) => !c.ok);
    const missingOgTags = r.kind === "public"
      ? REQUIRED_OG_TAGS.filter((tag) => {
          const c = r.checks.find((x) => x.name === tag);
          return c && !c.ok;
        })
      : [];
    const ogImgCheck = r.checks.find((c) => c.name === "og:image");
    const ogImage = ogImgCheck && /^image:\s*/.test(ogImgCheck.detail || "")
      ? ogImgCheck.detail.replace(/^image:\s*/, "")
      : null;
    return {
      url, file: r.file, kind: r.kind,
      passed: r.checks.length - failed.length,
      total: r.checks.length,
      missingOgTags,
      ogImage,
      ogImageStatus: ogImage ? "present" : (r.kind === "public" ? "placeholder" : "n/a"),
      failed, checks: r.checks,
    };
  })
  .sort((a, b) => a.url.localeCompare(b.url));

const allFailures = routes.flatMap((r) => r.failed.map((f) => ({ url: r.url, ...f })));
const missingOgByRoute = routes
  .filter((r) => r.missingOgTags.length > 0)
  .map((r) => ({ url: r.url, file: r.file, missing: r.missingOgTags }));
const ogImagesByRoute = routes
  .filter((r) => r.kind === "public")
  .map((r) => ({ url: r.url, file: r.file, ogImage: r.ogImage, status: r.ogImageStatus }));
const routesMissingOgImage = ogImagesByRoute.filter((r) => r.status === "placeholder").length;

const summary = {
  generatedAt: new Date().toISOString(),
  totalRoutes: routes.length,
  publicRoutes: PUBLIC_ROUTES.length,
  noindexRoutes: NOINDEX_ROUTES.length,
  totalChecks: routes.reduce((s, r) => s + r.total, 0),
  failedChecks: allFailures.length,
  requiredOgTags: REQUIRED_OG_TAGS,
  routesMissingOg: missingOgByRoute.length,
  missingOgByRoute,
  routesMissingOgImage,
  ogImagesByRoute,
  warnings,
};


// Write reports
fs.mkdirSync(REPORT_DIR, { recursive: true });
const jsonPath = path.join(REPORT_DIR, "seo-validation.json");
fs.writeFileSync(jsonPath, JSON.stringify({ summary, routes }, null, 2));

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const status = summary.failedChecks === 0 ? "PASS" : "FAIL";
const statusColor = summary.failedChecks === 0 ? "#16a34a" : "#dc2626";

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>SEO Validation Report</title>
<style>
  :root{color-scheme:light dark}
  body{font:14px/1.5 system-ui,sans-serif;max-width:1100px;margin:2rem auto;padding:0 1rem;color:#0f172a;background:#f8fafc}
  @media(prefers-color-scheme:dark){body{color:#e2e8f0;background:#0f172a}.card{background:#1e293b;border-color:#334155}th{background:#334155}}
  h1{margin:0 0 .25rem}.meta{color:#64748b;font-size:13px;margin-bottom:1.5rem}
  .status{display:inline-block;padding:.25rem .75rem;border-radius:999px;color:#fff;font-weight:600;background:${statusColor}}
  .card{background:#fff;border:1px solid #e2e8f0;border-radius:8px;padding:1rem 1.25rem;margin-bottom:1rem}
  .stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:.75rem;margin-bottom:1.5rem}
  .stat{padding:.75rem 1rem;border-radius:8px;background:#fff;border:1px solid #e2e8f0}
  .stat b{display:block;font-size:1.5rem;line-height:1.2}
  .stat span{color:#64748b;font-size:12px;text-transform:uppercase;letter-spacing:.05em}
  table{width:100%;border-collapse:collapse;margin-top:.5rem}
  th,td{text-align:left;padding:.4rem .6rem;border-bottom:1px solid #e2e8f0;vertical-align:top}
  th{background:#f1f5f9;font-size:12px;text-transform:uppercase;letter-spacing:.05em}
  .ok{color:#16a34a}.fail{color:#dc2626;font-weight:600}
  code{font:12px/1 ui-monospace,monospace;background:rgba(100,116,139,.15);padding:.1rem .35rem;border-radius:4px}
  details{margin-top:.5rem}summary{cursor:pointer;font-weight:600}
  .warn{color:#b45309}
</style></head><body>
<h1>SEO Validation Report <span class="status">${status}</span></h1>
<p class="meta">Generated ${esc(summary.generatedAt)}</p>

<div class="stats">
  <div class="stat"><b>${summary.totalRoutes}</b><span>Routes</span></div>
  <div class="stat"><b>${summary.totalChecks}</b><span>Checks</span></div>
  <div class="stat"><b class="${summary.failedChecks ? "fail" : "ok"}">${summary.failedChecks}</b><span>Failures</span></div>
  <div class="stat"><b class="${missingOgByRoute.length ? "fail" : "ok"}">${missingOgByRoute.length}</b><span>Routes missing OG</span></div>
  <div class="stat"><b class="${routesMissingOgImage ? "warn" : "ok"}">${ogImagesByRoute.length - routesMissingOgImage}/${ogImagesByRoute.length}</b><span>Routes with og:image</span></div>
  <div class="stat"><b class="${warnings.length ? "warn" : "ok"}">${warnings.length}</b><span>Warnings</span></div>
</div>

<div class="card"><h2 style="margin-top:0">Open Graph images per route</h2>
<p class="meta"><code>og:image</code> is optional but improves social previews. Routes marked <span class="warn">placeholder</span> still need an image.</p>
<table><thead><tr><th>Route</th><th>File</th><th>Status</th><th>Image path</th></tr></thead><tbody>
${ogImagesByRoute.map((r) => `<tr><td><code>${esc(r.url)}</code></td><td>${esc(r.file)}</td><td class="${r.status === "present" ? "ok" : "warn"}">${r.status === "present" ? "✓ present" : "⚠ placeholder"}</td><td>${r.ogImage ? `<code>${esc(r.ogImage)}</code>` : `<span class="warn">— no og:image set</span>`}</td></tr>`).join("")}
</tbody></table>
</div>

<div class="card"><h2 style="margin-top:0">Required Open Graph tags</h2>
<p class="meta">Every public route must include: ${REQUIRED_OG_TAGS.map((t) => `<code>${esc(t)}</code>`).join(" ")}</p>
${missingOgByRoute.length ? `<table><thead><tr><th>Route</th><th>File</th><th>Missing tags</th></tr></thead><tbody>
${missingOgByRoute.map((r) => `<tr><td><code>${esc(r.url)}</code></td><td>${esc(r.file)}</td><td>${r.missing.map((t) => `<code class="fail">${esc(t)}</code>`).join(" ")}</td></tr>`).join("")}
</tbody></table>` : `<p class="ok">✓ All public routes include every required OG tag.</p>`}
</div>

${allFailures.length ? `<div class="card"><h2 style="margin-top:0">Failures</h2>
<table><thead><tr><th>Route</th><th>Check</th><th>Detail</th></tr></thead><tbody>
${allFailures.map((f) => `<tr><td><code>${esc(f.url)}</code></td><td class="fail">${esc(f.name)}</td><td>${esc(f.detail || "")}</td></tr>`).join("")}
</tbody></table></div>` : `<div class="card"><h2 style="margin-top:0" class="ok">No failures 🎉</h2></div>`}

${warnings.length ? `<div class="card"><h2 style="margin-top:0">Warnings</h2><ul>${warnings.map((w) => `<li class="warn">${esc(w)}</li>`).join("")}</ul></div>` : ""}

<div class="card"><h2 style="margin-top:0">Per-route results</h2>
${routes.map((r) => `
  <details ${r.failed.length ? "open" : ""}>
    <summary><code>${esc(r.url)}</code> — ${r.passed}/${r.total} passed <span class="${r.failed.length ? "fail" : "ok"}">(${r.failed.length} failed)</span> <span style="color:#64748b;font-weight:400">${esc(r.file)} · ${esc(r.kind)}</span></summary>
    <table><thead><tr><th style="width:60px">Status</th><th>Check</th><th>Detail</th></tr></thead><tbody>
      ${r.checks.map((c) => `<tr><td class="${c.ok ? "ok" : "fail"}">${c.ok ? "✓" : "✗"}</td><td>${esc(c.name)}</td><td>${esc(c.detail || "")}</td></tr>`).join("")}
    </tbody></table>
  </details>`).join("")}
</div>
</body></html>`;

const htmlPath = path.join(REPORT_DIR, "seo-validation.html");
fs.writeFileSync(htmlPath, html);

console.log("SEO validation");
console.log("==============");
console.log(`Checked ${summary.totalRoutes} routes, ${summary.totalChecks} checks.`);
console.log(`Report: ${jsonPath}`);
console.log(`Report: ${htmlPath}`);

// Warnings are informational only — they NEVER fail the build.
if (warnings.length) {
  console.log(`\nWarnings (${warnings.length}) — reported only, build continues:`);
  for (const w of warnings) console.log(`  ! ${w}`);
}

// Required OG tags: dedicated critical report.
const missingOg = routes.flatMap((r) =>
  r.failed.filter((f) => REQUIRED_OG_TAGS.includes(f.name)).map((f) => ({ url: r.url, tag: f.name }))
);
if (missingOg.length) {
  console.error(`\n✗ Missing required Open Graph tags (${missingOg.length}) — CRITICAL:`);
  for (const m of missingOg) console.error(`  ✗ ${m.url} — ${m.tag}`);
}

// Critical errors (failed checks) ALWAYS fail the build with non-zero exit.
if (allFailures.length) {
  console.error("\nCritical SEO errors — failing build:");
  for (const f of allFailures) console.error(`  ✗ ${f.url} — ${f.name}${f.detail ? ` (${f.detail})` : ""}`);
  console.error(`\n${allFailures.length} critical SEO check(s) failed. Build aborted.`);
  process.exit(1);
}

console.log("\n✓ All critical SEO checks passed.");
process.exit(0);
