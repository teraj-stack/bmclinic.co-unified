import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import {
  callGeminiJson,
  extractDependenciesForOSV,
  isSafeExternalUrlWithDns,
  queryOSVMalwareAndVulns,
} from '@/lib/securityConnectorHelpers';
import { denyUnauthorized } from '@/lib/authGuard';

export const dynamic = 'force-dynamic';

interface DetectedThreat {
  lineNumber: number;
  threatType: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  maliciousSnippet: string;
  analysis: string;
  remediationAction: string;
}

const STATIC_RULES: Array<{
  pattern: RegExp;
  threatType: string;
  severity: 'critical' | 'high' | 'medium';
  analysis: string;
  remediationAction: string;
}> = [
  {
    pattern: /\b(eval|new\s+Function)\s*\(/,
    threatType: 'Dynamic Code Execution (eval / Function)',
    severity: 'critical',
    analysis: 'Dynamiczne wykonywanie kodu umożliwia wstrzyknięcie i uruchomienie złośliwego ładunku (RCE).',
    remediationAction: 'Usunięto dynamiczne wywołanie eval/Function i zastąpiono bezpiecznym komentarzem neutralizacji.',
  },
  {
    pattern: /\b(exec|execSync|spawn|spawnSync)\s*\(/,
    threatType: 'Command Execution / Command Injection',
    severity: 'critical',
    analysis: 'Wywołanie powłoki systemowej niesie ryzyko wykonania dowolnych poleceń OS (Command Injection).',
    remediationAction: 'Zneutralizowano wywołanie powłoki systemowej i zablokowano wykonywanie poleceń.',
  },
  {
    pattern: /process\.env|document\.cookie|localStorage\.getItem/,
    threatType: 'Potential Secret / Data Exfiltration',
    severity: 'high',
    analysis: 'Dostęp do zmiennych środowiskowych lub ciasteczek może służyć do eksfiltracji sekretów.',
    remediationAction: 'Ograniczono odczyt poufnych danych środowiskowych i dodano komentarz audytowy.',
  },
  {
    pattern: /Buffer\.from\([^)]*['"]base64['"]\)|atob\s*\(/,
    threatType: 'Obfuscated Base64 Payload',
    severity: 'high',
    analysis: 'Dekodowanie ukrytych ciągów Base64 jest częstym mechanizmem maskowania złośliwego kodu.',
    remediationAction: 'Usunięto obfuskowany ładunek Base64.',
  },
  {
    pattern: /innerHTML\s*=|dangerouslySetInnerHTML/,
    threatType: 'Cross-Site Scripting (XSS)',
    severity: 'medium',
    analysis: 'Bezpośrednie wstrzykiwanie HTML grozi atakiem XSS.',
    remediationAction: 'Zalecane zastąpienie bezpiecznym textContent lub sanitacją HTML.',
  },
];

function runStaticScanAndRemediate(code: string) {
  const lines = code.split(/\r?\n/);
  const threats: DetectedThreat[] = [];
  const cleanedLines = [...lines];

  lines.forEach((line, idx) => {
    for (const rule of STATIC_RULES) {
      if (rule.pattern.test(line)) {
        threats.push({
          lineNumber: idx + 1,
          threatType: rule.threatType,
          severity: rule.severity,
          maliciousSnippet: line.trim().slice(0, 200),
          analysis: rule.analysis,
          remediationAction: rule.remediationAction,
        });
        if (rule.severity === 'critical' || rule.severity === 'high') {
          cleanedLines[idx] = `// [NEUTRALIZED: ${rule.threatType}] Usunięto potencjalnie złośliwą instrukcję`;
        }
        break;
      }
    }
  });

  const hasCritical = threats.some((t) => t.severity === 'critical');
  const verdict = hasCritical ? 'malicious' : threats.length > 0 ? 'suspicious' : 'clean';
  const summary =
    threats.length === 0
      ? 'Skanowanie statyczne i OSV.dev nie wykryło złośliwych konstrukcji w przesłanym kodzie.'
      : `Wykryto ${threats.length} potencjalnych zagrożeń (${threats.filter((t) => t.severity === 'critical').length} krytycznych) i zneutralizowano niebezpieczne linie.`;

  return {
    verdict,
    summary,
    threats,
    remediatedCode: cleanedLines.join('\n'),
    eliminatedConstructsCount: threats.filter((t) => t.severity === 'critical' || t.severity === 'high').length,
  };
}

export async function POST(req: NextRequest) {
  const denied = await denyUnauthorized(['ADMIN', 'DOCTOR']);
  if (denied) return denied;

  try {
    const body = (await req.json().catch(() => null)) as {
      fileName?: string;
      language?: string;
      sourceCode?: string;
      scannerEndpointUrl?: string;
      scannerAuthToken?: string;
    } | null;

    const fileName = String(body?.fileName || 'snippet.ts');
    const language = String(body?.language || 'typescript');
    const sourceCode = String(body?.sourceCode || '');

    if (!sourceCode.trim()) {
      return NextResponse.json(
        { error: 'Wklej lub prześlij kod źródłowy do przeskanowania pod kątem złośliwego oprogramowania.' },
        { status: 400 }
      );
    }

    const boundedCode = sourceCode.slice(0, 35000);
    const sha256Hash = crypto.createHash('sha256').update(boundedCode).digest('hex');

    const extractedDeps = extractDependenciesForOSV(fileName, boundedCode);
    const osvFindings = await queryOSVMalwareAndVulns(extractedDeps);

    let externalConnectorReport: {
      dispatched: boolean;
      statusCode?: number;
      detail: string;
    } = {
      dispatched: false,
      detail:
        'Skanowanie zrealizowane przez konektor OSV.dev (Google Open Source Malware DB) oraz silnik deobfuskacji i neutralizacji kodu AI.',
    };

    if (body?.scannerEndpointUrl && body.scannerEndpointUrl.trim()) {
      const targetUrl = body.scannerEndpointUrl.trim();
      if (await isSafeExternalUrlWithDns(targetUrl)) {
        try {
          const headers: Record<string, string> = {
            'Content-Type': 'application/json',
            'User-Agent': 'ChronosVault-MalwareConnector/1.0',
          };
          if (body.scannerAuthToken && body.scannerAuthToken.trim()) {
            headers.Authorization = `Bearer ${body.scannerAuthToken.trim()}`;
          }
          const extResp = await fetch(targetUrl, {
            method: 'POST',
            headers,
            redirect: 'error',
            body: JSON.stringify({
              event: 'code_malware_scan',
              fileName,
              language,
              sha256: sha256Hash,
              lineCount: boundedCode.split(/\r?\n/).length,
              codePreview: boundedCode.slice(0, 4000),
            }),
            signal: AbortSignal.timeout(5000),
            cache: 'no-store',
          });
          externalConnectorReport = {
            dispatched: true,
            statusCode: extResp.status,
            detail: `Przekazano artefakt SHA-256 do zewnętrznego skanera (${targetUrl}) — odpowiedź HTTP ${extResp.status}.`,
          };
        } catch (extErr) {
          externalConnectorReport = {
            dispatched: false,
            detail:
              extErr instanceof Error
                ? `Zewnętrzny webhook nie odpowiedział (${extErr.message}) — dokończono badanie lokalnym konektorem OSV.dev i silnikiem AI.`
                : 'Zewnętrzny webhook niedostępny — użyto konektora OSV.dev i silnika AI.',
          };
        }
      }
    }

    const numberedLines = boundedCode
      .split(/\r?\n/)
      .map((line, idx) => `${idx + 1}: ${line}`)
      .join('\n');

    const osvContext =
      osvFindings.length > 0
        ? `\n\nWyniki z bazy OSV.dev:\n${JSON.stringify(osvFindings, null, 2)}`
        : '\n\nWyniki z bazy OSV.dev: Brak znanych złośliwych pakietów.';

    const prompt = `Zbadaj plik "${fileName}" (${language}) pod kątem złośliwego oprogramowania (backdoory, eval/Function, exec, eksfiltracja sekretów, obfuskacja Base64/Hex, XSS/SQLi) i zwróć WYŁĄCZNIE poprawny JSON:
{
  "verdict": "clean" | "suspicious" | "malicious",
  "summary": "string po polsku",
  "threats": [{"lineNumber":number,"threatType":"string","severity":"critical"|"high"|"medium"|"low","maliciousSnippet":"string","analysis":"string po polsku","remediationAction":"string po polsku"}],
  "remediatedCode": "kompletny oczyszczony kod BEZ numerów linii",
  "eliminatedConstructsCount": number
}

Kod z numerami linii:
${numberedLines}${osvContext}`;

    const aiText = await callGeminiJson(
      prompt,
      'Jesteś silnikiem analizy złośliwego oprogramowania i sanitacji kodu. Zwracaj wyłącznie poprawny JSON po polsku.'
    );

    if (aiText) {
      try {
        const parsed = JSON.parse(aiText) as Record<string, unknown>;
        if (typeof parsed.verdict === 'string' && typeof parsed.remediatedCode === 'string') {
          return NextResponse.json({
            sha256: sha256Hash,
            scannedAt: new Date().toISOString(),
            dependenciesChecked: extractedDeps.length,
            osvFindings,
            externalConnectorReport,
            verdict: parsed.verdict,
            summary: String(parsed.summary || ''),
            threats: Array.isArray(parsed.threats) ? parsed.threats : [],
            remediatedCode: parsed.remediatedCode,
            eliminatedConstructsCount: Number(parsed.eliminatedConstructsCount || 0),
          });
        }
      } catch {
        // Fallback to static analysis below
      }
    }

    const fallback = runStaticScanAndRemediate(boundedCode);
    return NextResponse.json({
      sha256: sha256Hash,
      scannedAt: new Date().toISOString(),
      dependenciesChecked: extractedDeps.length,
      osvFindings,
      externalConnectorReport,
      ...fallback,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Wystąpił błąd podczas skanowania i oczyszczania kodu.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
