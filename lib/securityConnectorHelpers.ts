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

export function isSafeExternalUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host === '0.0.0.0' ||
      host.endsWith('.local') ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host) ||
      host.startsWith('169.254.')
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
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
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const resp = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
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
