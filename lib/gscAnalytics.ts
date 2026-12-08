import crypto from 'node:crypto';

export type SpecialtyKey = 'proktologia' | 'flebologia' | 'chirurgia' | 'estetyka';

export interface DeviceMetricRow {
  device: string;
  clicks: number;
  impressions: number;
  ctrPct: number;
  position: number;
}

export interface SpecialtyDevicesGroup {
  key: SpecialtyKey;
  label: string;
  totalClicks: number;
  totalImpressions: number;
  devices: DeviceMetricRow[];
}

export interface WarsawDistrictRow {
  district: string;
  clicks: number;
  impressions: number;
  ctrPct: number;
}

const WARSAW_DISTRICTS: Array<{ label: string; regex: RegExp }> = [
  { label: 'Praga-Północ (Targowa 44)', regex: /praga|targow/i },
  { label: 'Śródmieście', regex: /srodmiesci|śródmieści|centrum/i },
  { label: 'Mokotów', regex: /mokotow|mokotów/i },
  { label: 'Wola', regex: /\bwol[iaąe]\b|wola/i },
  { label: 'Ursynów', regex: /ursynow|ursynów/i },
  { label: 'Wilanów', regex: /wilanow|wilanów/i },
  { label: 'Bemowo', regex: /bemow/i },
  { label: 'Żoliborz / Bielany', regex: /zoliborz|żoliborz|bielan/i },
];

export function buildEmptyWarsawDistricts(): WarsawDistrictRow[] {
  return WARSAW_DISTRICTS.map((d) => ({
    district: d.label,
    clicks: 0,
    impressions: 0,
    ctrPct: 0,
  }));
}

export const SPECIALTY_META: Array<{ key: SpecialtyKey; label: string }> = [
  { key: 'proktologia', label: 'Proktologia' },
  { key: 'flebologia', label: 'Flebologia' },
  { key: 'chirurgia', label: 'Chirurgia ogólna' },
  { key: 'estetyka', label: 'Medycyna estetyczna' },
];

export function classifyUrlToSpecialty(rawUrl: string): SpecialtyKey | null {
  const u = rawUrl.toLowerCase();
  if (/proktologi|hemoroid|przetok|szczelin|filac|lhp|zaparc|mikrobiom/.test(u)) return 'proktologia';
  if (/flebologi|zylak|naczyn|evla|skleroterap|doppler|obrzek|brzydkie-nogi/.test(u)) return 'flebologia';
  if (/chirurgi|przepuklin|tarczyc|blizn|wrastajac|znamion|kaszak|tluszczak/.test(u)) return 'chirurgia';
  if (/estetycz|renasculpt|technologi|wskazani|diagnostyka-skory|bmclinics-ai|hifu|zmarszcz|brzuch|skora/.test(u)) {
    return 'estetyka';
  }
  return null;
}

export function buildEmptyDevicesBySpecialty(): SpecialtyDevicesGroup[] {
  return SPECIALTY_META.map(({ key, label }) => ({
    key,
    label,
    totalClicks: 0,
    totalImpressions: 0,
    devices: [
      { device: 'MOBILE', clicks: 0, impressions: 0, ctrPct: 0, position: 0 },
      { device: 'DESKTOP', clicks: 0, impressions: 0, ctrPct: 0, position: 0 },
      { device: 'TABLET', clicks: 0, impressions: 0, ctrPct: 0, position: 0 },
    ],
  }));
}

async function getGscAccessTokenFromServiceAccount(
  rawJson: string
): Promise<{ token?: string; isAuthorizedUser?: boolean; error?: string }> {
  try {
    const parsed = JSON.parse(rawJson) as {
      type?: string;
      client_id?: string;
      client_secret?: string;
      refresh_token?: string;
      client_email?: string;
      private_key?: string;
      token_uri?: string;
    };

    if (parsed.type === 'authorized_user' || (parsed.client_id && parsed.client_secret && parsed.refresh_token)) {
      const res = await fetch(parsed.token_uri || 'https://oauth2.googleapis.com/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          grant_type: 'refresh_token',
          client_id: parsed.client_id || '',
          client_secret: parsed.client_secret || '',
          refresh_token: parsed.refresh_token || '',
        }),
        signal: AbortSignal.timeout(8000),
        cache: 'no-store',
      });
      const data = (await res.json()) as { access_token?: string; error_description?: string; error?: string };
      if (!res.ok || !data.access_token) {
        return { error: data.error_description || data.error || `Google OAuth Refresh HTTP ${res.status}` };
      }
      return { token: data.access_token, isAuthorizedUser: true };
    }

    if (!parsed.client_email || !parsed.private_key) {
      return { error: 'Nieprawidłowy JSON poświadczeń Google (brak refresh_token lub client_email/private_key).' };
    }

    const b64url = (input: Buffer | string) =>
      Buffer.from(input).toString('base64').replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');

    const now = Math.floor(Date.now() / 1000);
    const header = b64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
    const payload = b64url(
      JSON.stringify({
        iss: parsed.client_email,
        scope: 'https://www.googleapis.com/auth/webmasters.readonly',
        aud: parsed.token_uri || 'https://oauth2.googleapis.com/token',
        iat: now,
        exp: now + 3600,
      })
    );
    const signingInput = `${header}.${payload}`;
    const signature = crypto.sign('RSA-SHA256', Buffer.from(signingInput), parsed.private_key);
    const assertion = `${signingInput}.${b64url(signature)}`;

    const res = await fetch(parsed.token_uri || 'https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
        assertion,
      }),
      signal: AbortSignal.timeout(8000),
      cache: 'no-store',
    });
    const data = (await res.json()) as { access_token?: string; error_description?: string; error?: string };
    if (!res.ok || !data.access_token) {
      return { error: data.error_description || data.error || `Google OAuth HTTP ${res.status}` };
    }
    return { token: data.access_token };
  } catch (err) {
    return { error: err instanceof Error ? err.message : 'Błąd autoryzacji konta serwisowego Google.' };
  }
}

export async function fetchGoogleSearchConsole() {
  const saJson = process.env.GSC_SERVICE_ACCOUNT_JSON?.trim();
  const staticToken = process.env.GSC_ACCESS_TOKEN?.trim();
  if (!saJson && !staticToken) {
    return {
      connected: false,
      reason: 'Dodaj zmienną GSC_SERVICE_ACCOUNT_JSON w Vercel i przypisz client_email w Google Search Console dla bmclinic.co.',
      devicesBySpecialty: buildEmptyDevicesBySpecialty(),
      warsawDistricts: buildEmptyWarsawDistricts(),
    };
  }

  let accessToken = staticToken;
  let useQuotaHeader = false;
  if (!accessToken && saJson) {
    const auth = await getGscAccessTokenFromServiceAccount(saJson);
    if (!auth.token) {
      return {
        connected: false,
        reason: auth.error || 'Nie udało się uzyskać tokenu OAuth2 Google.',
        devicesBySpecialty: buildEmptyDevicesBySpecialty(),
        warsawDistricts: buildEmptyWarsawDistricts(),
      };
    }
    accessToken = auth.token;
    useQuotaHeader = Boolean(auth.isAuthorizedUser);
  }

  const endDate = new Date();
  const startDate = new Date(endDate.getTime() - 86400000 * 28);
  const fmt = (d: Date) => d.toISOString().slice(0, 10);

  const configuredSite = process.env.GSC_SITE_URL?.trim();
  const candidateSites = configuredSite
    ? [configuredSite]
    : ['sc-domain:bmclinic.co', 'https://www.bmclinic.co/', 'https://bmclinic.co/'];

  type GscRow = { keys?: string[]; clicks?: number; impressions?: number; ctr?: number; position?: number };
  const quotaProject = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || process.env.FIREBASE_PROJECT_ID || '';
  const authHeaders: Record<string, string> = {
    Authorization: `Bearer ${accessToken}`,
    'Content-Type': 'application/json',
    ...(useQuotaHeader && quotaProject ? { 'X-Goog-User-Project': quotaProject } : {}),
  };

  async function queryDims(endpoint: string, dims: string[], rowLimit: number): Promise<GscRow[]> {
    const r = await fetch(endpoint, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({
        startDate: fmt(startDate),
        endDate: fmt(endDate),
        dimensions: dims,
        rowLimit,
        dataState: 'all',
      }),
      signal: AbortSignal.timeout(10000),
      cache: 'no-store',
    });
    if (!r.ok) return [];
    const j = (await r.json()) as { rows?: GscRow[] };
    return j.rows || [];
  }

  let lastErr = 'Brak dostępu do usługi bmclinic.co w Google Search Console.';
  for (const siteUrl of candidateSites) {
    try {
      const endpoint = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(siteUrl)}/searchAnalytics/query`;
      const probe = await fetch(endpoint, {
        method: 'POST',
        headers: authHeaders,
        body: JSON.stringify({
          startDate: fmt(startDate),
          endDate: fmt(endDate),
          dimensions: ['query'],
          rowLimit: 15,
          dataState: 'all',
        }),
        signal: AbortSignal.timeout(10000),
        cache: 'no-store',
      });

      if (!probe.ok) {
        const errText = await probe.text().catch(() => '');
        lastErr = `GSC (${siteUrl}) HTTP ${probe.status}: ${errText.slice(0, 140)}`;
        continue;
      }

      const qJson = (await probe.json()) as { rows?: GscRow[] };
      const queryRows = qJson.rows || [];

      const [dateRows, pageRows, deviceRows, countryRows, pageDeviceRows, districtQueryRows] = await Promise.all([
        queryDims(endpoint, ['date'], 31),
        queryDims(endpoint, ['page'], 12),
        queryDims(endpoint, ['device'], 5),
        queryDims(endpoint, ['country'], 8),
        queryDims(endpoint, ['page', 'device'], 400),
        queryDims(endpoint, ['query'], 250),
      ]);

      const districtMap = new Map<string, { clicks: number; impressions: number }>();
      for (const d of WARSAW_DISTRICTS) districtMap.set(d.label, { clicks: 0, impressions: 0 });
      for (const row of [...districtQueryRows, ...pageRows]) {
        const text = row.keys?.[0] || '';
        for (const d of WARSAW_DISTRICTS) {
          if (d.regex.test(text)) {
            const cur = districtMap.get(d.label)!;
            cur.clicks += Math.round(row.clicks || 0);
            cur.impressions += Math.round(row.impressions || 0);
          }
        }
      }
      const warsawDistricts: WarsawDistrictRow[] = WARSAW_DISTRICTS.map((d) => {
        const cur = districtMap.get(d.label)!;
        return {
          district: d.label,
          clicks: cur.clicks,
          impressions: cur.impressions,
          ctrPct: cur.impressions > 0 ? Number(((cur.clicks / cur.impressions) * 100).toFixed(1)) : 0,
        };
      });

      const aggSource = dateRows.length > 0 ? dateRows : queryRows;
      const totalClicks = Math.round(aggSource.reduce((sum, r) => sum + (r.clicks || 0), 0));
      const totalImpressions = Math.round(aggSource.reduce((sum, r) => sum + (r.impressions || 0), 0));
      const avgCtrPct = totalImpressions > 0 ? Number(((totalClicks / totalImpressions) * 100).toFixed(2)) : 0;
      const avgPosition =
        aggSource.length > 0
          ? Number((aggSource.reduce((sum, r) => sum + (r.position || 0), 0) / aggSource.length).toFixed(1))
          : null;

      // Aggregate devices per sub-specialty
      const specMap = new Map<SpecialtyKey, Record<string, { clicks: number; impressions: number; posSum: number; count: number }>>();
      for (const { key } of SPECIALTY_META) {
        specMap.set(key, {
          MOBILE: { clicks: 0, impressions: 0, posSum: 0, count: 0 },
          DESKTOP: { clicks: 0, impressions: 0, posSum: 0, count: 0 },
          TABLET: { clicks: 0, impressions: 0, posSum: 0, count: 0 },
        });
      }

      for (const row of pageDeviceRows) {
        const pageUrl = row.keys?.[0] || '';
        const devRaw = (row.keys?.[1] || 'MOBILE').toUpperCase();
        const dev = devRaw === 'DESKTOP' || devRaw === 'TABLET' ? devRaw : 'MOBILE';
        const spec = classifyUrlToSpecialty(pageUrl);
        if (!spec) continue;
        const bucket = specMap.get(spec)![dev];
        bucket.clicks += Math.round(row.clicks || 0);
        bucket.impressions += Math.round(row.impressions || 0);
        if (typeof row.position === 'number') {
          bucket.posSum += row.position;
          bucket.count += 1;
        }
      }

      const devicesBySpecialty: SpecialtyDevicesGroup[] = SPECIALTY_META.map(({ key, label }) => {
        const devObj = specMap.get(key)!;
        const devices: DeviceMetricRow[] = ['MOBILE', 'DESKTOP', 'TABLET'].map((dev) => {
          const b = devObj[dev];
          return {
            device: dev,
            clicks: b.clicks,
            impressions: b.impressions,
            ctrPct: b.impressions > 0 ? Number(((b.clicks / b.impressions) * 100).toFixed(1)) : 0,
            position: b.count > 0 ? Number((b.posSum / b.count).toFixed(1)) : 0,
          };
        });
        return {
          key,
          label,
          totalClicks: devices.reduce((s, d) => s + d.clicks, 0),
          totalImpressions: devices.reduce((s, d) => s + d.impressions, 0),
          devices,
        };
      });

      return {
        connected: true,
        source: `Google Search Console API (live · 28 dni · ${siteUrl})`,
        siteUrl,
        dateRange: `${fmt(startDate)} – ${fmt(endDate)}`,
        totalClicks,
        totalImpressions,
        avgCtrPct,
        avgPosition,
        dailyTrend: dateRows.map((r) => ({
          date: r.keys?.[0] || '',
          clicks: Math.round(r.clicks || 0),
          impressions: Math.round(r.impressions || 0),
          ctrPct: Number(((r.ctr || 0) * 100).toFixed(2)),
          position: Number((r.position || 0).toFixed(1)),
        })),
        topQueries: queryRows.slice(0, 15).map((r) => ({
          query: r.keys?.[0] || '',
          clicks: Math.round(r.clicks || 0),
          impressions: Math.round(r.impressions || 0),
          ctrPct: Number(((r.ctr || 0) * 100).toFixed(1)),
          position: Number((r.position || 0).toFixed(1)),
        })),
        topPages: pageRows.slice(0, 10).map((r) => ({
          page: (r.keys?.[0] || '').replace(/^https?:\/\/(www\.)?bmclinic\.co/, '') || '/',
          clicks: Math.round(r.clicks || 0),
          impressions: Math.round(r.impressions || 0),
          ctrPct: Number(((r.ctr || 0) * 100).toFixed(1)),
          position: Number((r.position || 0).toFixed(1)),
        })),
        devices: deviceRows.map((r) => ({
          device: r.keys?.[0] || 'OTHER',
          clicks: Math.round(r.clicks || 0),
          impressions: Math.round(r.impressions || 0),
          ctrPct: Number(((r.ctr || 0) * 100).toFixed(1)),
          position: Number((r.position || 0).toFixed(1)),
        })),
        devicesBySpecialty,
        warsawDistricts,
        countries: countryRows.slice(0, 6).map((r) => ({
          country: (r.keys?.[0] || '').toUpperCase(),
          clicks: Math.round(r.clicks || 0),
          impressions: Math.round(r.impressions || 0),
          ctrPct: Number(((r.ctr || 0) * 100).toFixed(1)),
        })),
      };
    } catch (err) {
      lastErr = err instanceof Error ? err.message : 'Błąd zapytania GSC';
    }
  }

  return { connected: false, reason: lastErr, devicesBySpecialty: buildEmptyDevicesBySpecialty(), warsawDistricts: buildEmptyWarsawDistricts() };
}
