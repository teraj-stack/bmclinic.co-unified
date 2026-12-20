import { NextRequest, NextResponse } from 'next/server';
import { isSafeExternalUrlWithDns } from '@/lib/securityConnectorHelpers';
import { denyUnauthorized } from '@/lib/authGuard';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  const denied = await denyUnauthorized(['ADMIN', 'DOCTOR']);
  if (denied) return denied;

  try {
    const body = (await req.json().catch(() => ({}))) as {
      scannerEndpointUrl?: string;
      scannerAuthToken?: string;
    };

    const startOsv = Date.now();
    let osvReachable = false;
    let osvStatus = 0;
    try {
      const osvResp = await fetch('https://api.osv.dev/v1/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ package: { name: 'express', ecosystem: 'npm' }, version: '4.21.2' }),
        signal: AbortSignal.timeout(5000),
        cache: 'no-store',
      });
      osvReachable = osvResp.ok;
      osvStatus = osvResp.status;
    } catch {
      osvReachable = false;
      osvStatus = 0;
    }
    const osvLatencyMs = Date.now() - startOsv;

    let customWebhook: {
      configured: boolean;
      reachable: boolean;
      statusCode?: number;
      latencyMs?: number;
      detail: string;
    } = {
      configured: false,
      reachable: false,
      detail:
        'Brak skonfigurowanego zewnętrznego adresu URL webhooka SAST (używany aktywny konektor OSV.dev + silnik neutralizacji Gemini Security).',
    };

    if (body.scannerEndpointUrl && body.scannerEndpointUrl.trim()) {
      const trimmedUrl = body.scannerEndpointUrl.trim();
      if (!(await isSafeExternalUrlWithDns(trimmedUrl))) {
        return NextResponse.json(
          { error: 'Podany adres URL konektora jest nieprawidłowy lub wskazuje na zablokowaną sieć lokalną.' },
          { status: 400 }
        );
      }

      const startCustom = Date.now();
      try {
        const headers: Record<string, string> = {
          'Content-Type': 'application/json',
          'User-Agent': 'ChronosVault-MalwareConnector/1.0',
        };
        if (body.scannerAuthToken && body.scannerAuthToken.trim()) {
          headers.Authorization = `Bearer ${body.scannerAuthToken.trim()}`;
        }
        const customResp = await fetch(trimmedUrl, {
          method: 'POST',
          headers,
          redirect: 'error',
          body: JSON.stringify({ event: 'connector_ping', timestamp: new Date().toISOString() }),
          signal: AbortSignal.timeout(5000),
          cache: 'no-store',
        });
        customWebhook = {
          configured: true,
          reachable: customResp.ok || customResp.status < 500,
          statusCode: customResp.status,
          latencyMs: Date.now() - startCustom,
          detail: `Połączono z zewnętrznym punktem końcowym skanera (HTTP ${customResp.status}).`,
        };
      } catch (err) {
        customWebhook = {
          configured: true,
          reachable: false,
          latencyMs: Date.now() - startCustom,
          detail:
            err instanceof Error
              ? `Nie udało się połączyć z zewnętrznym adresem skanera: ${err.message}`
              : 'Błąd połączenia z zewnętrznym adresem skanera.',
        };
      }
    }

    return NextResponse.json({
      osvRegistry: {
        reachable: osvReachable,
        statusCode: osvStatus,
        latencyMs: osvLatencyMs,
        endpoint: 'https://api.osv.dev/v1/querybatch',
      },
      customWebhook,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Błąd testowania konektora bezpieczeństwa.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
