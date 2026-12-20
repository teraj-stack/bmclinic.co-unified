import dns from 'node:dns/promises';
import net from 'node:net';

export interface ExtractedDep {
  name: string;
  ecosystem: 'npm' | 'PyPI';
  version: string;
}

export interface OSVFindingItem {
  packageName: string;
  ecosystem: string;
  version: string;
  advisoryId: string;
  summary: string;
  isMalwareAdvisory: boolean;
}

export function isPrivateOrReservedIp(rawIp: string): boolean {
  const ip = rawIp.trim().toLowerCase().replace(/^\[|\]$/g, '');
  if (!ip) return true;
  if (ip === '::' || ip === '::1') return true;

  if (ip.startsWith('::ffff:')) {
    const v4Part = ip.slice(7);
    if (net.isIPv4(v4Part)) return isPrivateOrReservedIp(v4Part);
    return true;
  }

  if (net.isIPv6(ip)) {
    return (
      /^fe[89ab][0-9a-f]:/i.test(ip) ||
      /^f[cd][0-9a-f]{2}:/i.test(ip) ||
      /^ff[0-9a-f]{2}:/i.test(ip) ||
      /^0*:0*:0*:0*:0*:0*:0*:[01]$/i.test(ip) ||
      ip.startsWith('2001:db8:')
    );
  }

  if (net.isIPv4(ip)) {
    const parts = ip.split('.').map(Number);
    if (parts.length !== 4 || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) {
      return true;
    }
    const [a, b] = parts;
    if (a === 0 || a === 10 || a === 127) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true;
    if (a >= 224) return true;
    return false;
  }

  return true;
}

export function isSafeExternalUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return false;
    if (parsed.username || parsed.password) return false;
    const host = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, '');
    if (
      !host ||
      host === 'localhost' ||
      host.endsWith('.localhost') ||
      host.endsWith('.local') ||
      host.endsWith('.internal') ||
      host.endsWith('.home.arpa')
    ) {
      return false;
    }
    if (net.isIP(host) !== 0) {
      return !isPrivateOrReservedIp(host);
    }
    return true;
  } catch {
    return false;
  }
}

export async function isSafeExternalUrlWithDns(rawUrl: string): Promise<boolean> {
  if (!isSafeExternalUrl(rawUrl)) return false;
  try {
    const parsed = new URL(rawUrl);
    const host = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, '');
    if (net.isIP(host) !== 0) {
      return !isPrivateOrReservedIp(host);
    }
    const records = await dns.lookup(host, { all: true, verbatim: true });
    if (!records || records.length === 0) return false;
    return records.every((r) => !isPrivateOrReservedIp(r.address));
  } catch {
    return false;
  }
}

export async function safeExternalFetch(
  rawUrl: string,
  init: RequestInit & { maxRedirects?: number } = {}
): Promise<Response> {
  const maxRedirects = init.maxRedirects ?? 3;
  let currentUrl = rawUrl;
  for (let hop = 0; hop <= maxRedirects; hop++) {
    if (!(await isSafeExternalUrlWithDns(currentUrl))) {
      throw new Error('Zablokowano żądanie do prywatnego lub niedozwolonego adresu.');
    }
    const { maxRedirects: _omit, ...restInit } = init;
    void _omit;
    const resp = await fetch(currentUrl, {
      ...restInit,
      redirect: 'manual',
    });
    if (resp.status >= 300 && resp.status < 400) {
      const loc = resp.headers.get('location');
      if (!loc || hop === maxRedirects) {
        throw new Error('Zablokowano niedozwolone przekierowanie HTTP.');
      }
      currentUrl = new URL(loc, currentUrl).toString();
      continue;
    }
    return resp;
  }
  throw new Error('Przekroczono limit przekierowań.');
}

export function extractDependenciesForOSV(fileName: string, sourceCode: string): ExtractedDep[] {
  const deps: ExtractedDep[] = [];
  const seen = new Set<string>();
  const add = (name: string, ecosystem: 'npm' | 'PyPI', version: string) => {
    const cleanName = name.trim();
    const cleanVer = version.replace(/^[~^=<>!\s]+/, '').trim();
    if (!cleanName || !cleanVer) return;
    const key = `${ecosystem}:${cleanName}:${cleanVer}`;
    if (seen.has(key)) return;
    seen.add(key);
    deps.push({ name: cleanName, ecosystem, version: cleanVer });
  };

  if (fileName.toLowerCase().endsWith('package.json') || sourceCode.trim().startsWith('{')) {
    try {
      const parsed = JSON.parse(sourceCode) as {
        dependencies?: Record<string, string>;
        devDependencies?: Record<string, string>;
      };
      for (const block of [parsed.dependencies, parsed.devDependencies]) {
        if (!block || typeof block !== 'object') continue;
        for (const [k, v] of Object.entries(block)) {
          if (typeof v === 'string') add(k, 'npm', v);
        }
      }
    } catch {
      // Not valid package.json
    }
  }

  // requirements.txt style: pkg==1.2.3
  for (const m of sourceCode.matchAll(/^\s*([a-zA-Z0-9_.-]+)\s*==\s*([0-9][0-9a-zA-Z._-]*)/gm)) {
    add(m[1], 'PyPI', m[2]);
  }

  return deps.slice(0, 40);
}

export async function queryOSVMalwareAndVulns(deps: ExtractedDep[]): Promise<OSVFindingItem[]> {
  if (deps.length === 0) return [];
  try {
    const resp = await fetch('https://api.osv.dev/v1/querybatch', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        queries: deps.map((d) => ({
          package: { name: d.name, ecosystem: d.ecosystem },
          version: d.version,
        })),
      }),
      signal: AbortSignal.timeout(6000),
      cache: 'no-store',
    });
    if (!resp.ok) return [];
    const body = (await resp.json()) as {
      results?: Array<{ vulns?: Array<{ id?: string; summary?: string }> }>;
    };
    const findings: OSVFindingItem[] = [];
    (body.results || []).forEach((res, idx) => {
      const dep = deps[idx];
      if (!dep || !Array.isArray(res.vulns)) return;
      for (const v of res.vulns.slice(0, 5)) {
        const id = String(v.id || 'OSV-UNKNOWN');
        findings.push({
          packageName: dep.name,
          ecosystem: dep.ecosystem,
          version: dep.version,
          advisoryId: id,
          summary: String(v.summary || 'Wykryto podatność lub ostrzeżenie w bazie OSV.dev.'),
          isMalwareAdvisory: id.startsWith('MAL-'),
        });
      }
    });
    return findings;
  } catch {
    return [];
  }
}

export async function callGeminiJson(prompt: string, systemInstruction: string): Promise<string | null> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  const model = process.env.GEMINI_MODEL?.trim() || 'gemini-2.5-flash';
  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
    const resp = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemInstruction }] },
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.15,
          responseMimeType: 'application/json',
        },
      }),
      signal: AbortSignal.timeout(25000),
      cache: 'no-store',
    });
    if (!resp.ok) return null;
    const data = (await resp.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    return typeof text === 'string' && text.trim() ? text.trim() : null;
  } catch {
    return null;
  }
}
