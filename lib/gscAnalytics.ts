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
  zone: 'warszawa' | 'pod-warszawa';
  clicks: number;
  impressions: number;
  ctrPct: number;
}

export interface DeviceUxRecommendation {
  specialty: SpecialtyKey;
  label: string;
  mobileSharePct: number;
  desktopSharePct: number;
  dominantDevice: 'MOBILE' | 'DESKTOP' | 'BRAK_DANYCH';
  uxAction: string;
}

export interface ClinicHoursPlan {
  warsawTotalClicks: number;
  suburbsTotalClicks: number;
  warsawTotalImpressions: number;
  suburbsTotalImpressions: number;
  topWarsawDistricts: string[];
  topSuburbs: string[];
  weeklyRecommendation: string;
  monthlyRecommendation: string;
  seasonalityNote: string;
}

const WARSAW_DISTRICTS: Array<{ label: string; regex: RegExp }> = [
  { label: 'Praga-Północ (Targowa 44)', regex: /praga[\s-]*p[oó][lł]noc|targow/i },
  { label: 'Praga-Południe (Saska Kępa / Grochów / Gocław)', regex: /praga[\s-]*po[lł]udni|saska|groch[oó]w|goc[lł]aw/i },
  { label: 'Bródno / Targówek', regex: /br[oó]dn|targ[oó]wek/i },
  { label: 'Białołęka', regex: /bia[lł]o[lł][eę]k/i },
  { label: 'Śródmieście', regex: /srodmiesci|śródmieści|centrum/i },
  { label: 'Mokotów', regex: /mokot[oó]w/i },
  { label: 'Wola', regex: /\bwol[iaąe]\b|wola/i },
  { label: 'Ursynów', regex: /ursyn[oó]w/i },
  { label: 'Wilanów', regex: /wilan[oó]w/i },
  { label: 'Bemowo', regex: /bemow/i },
  { label: 'Żoliborz / Bielany', regex: /[zż]oliborz|bielan/i },
  { label: 'Ochota / Włochy / Ursus', regex: /ochot|w[lł]och|ursus/i },
  { label: 'Wawer / Rembertów / Wesoła', regex: /wawer|rembert|weso[lł]/i },
];

// Pas podwarszawski do ok. 20 km z każdej strony (mniejsze miejscowości zgrupowane sąsiedzko)
const WARSAW_SUBURBS: Array<{ label: string; regex: RegExp }> = [
  { label: 'Marki / Ząbki / Zielonka', regex: /\bmark[ai]\b|z[aą]bk|zielonk/i },
  { label: 'Legionowo / Jabłonna / Nieporęt', regex: /legionow|jab[lł]onn|niepor[eę]t/i },
  { label: 'Łomianki / Izabelin / Stare Babice', regex: /[lł]omiank|izabelin|babice/i },
  { label: 'Pruszków / Piastów / Ożarów Maz.', regex: /pruszk|piast[oó]w|o[zż]ar[oó]w/i },
  { label: 'Raszyn / Michałowice / Janki', regex: /raszyn|micha[lł]owic|\bjank[ai]\b/i },
  { label: 'Piaseczno / Konstancin / Józefosław', regex: /piaseczn|konstancin|j[oó]zefos[lł]aw/i },
  { label: 'Otwock / Józefów / Sulejówek', regex: /otwock|j[oó]zef[oó]w|sulej[oó]w/i },
];

export function buildEmptyWarsawDistricts(): WarsawDistrictRow[] {
  return WARSAW_DISTRICTS.map((d) => ({
    district: d.label,
    zone: 'warszawa',
    clicks: 0,
    impressions: 0,
    ctrPct: 0,
  }));
}

export function buildEmptyWarsawSuburbs(): WarsawDistrictRow[] {
  return WARSAW_SUBURBS.map((d) => ({
    district: d.label,
    zone: 'pod-warszawa',
    clicks: 0,
    impressions: 0,
    ctrPct: 0,
  }));
}

export function buildDeviceUxRecommendations(
  groups: SpecialtyDevicesGroup[]
): DeviceUxRecommendation[] {
  return groups.map((g) => {
    const mobile = g.devices.find((d) => d.device === 'MOBILE');
    const desktop = g.devices.find((d) => d.device === 'DESKTOP');
    const mVol = (mobile?.clicks || 0) + (mobile?.impressions || 0);
    const dVol = (desktop?.clicks || 0) + (desktop?.impressions || 0);
    const total = mVol + dVol;
    const mobileSharePct = total > 0 ? Math.round((mVol / total) * 100) : 0;
    const desktopSharePct = total > 0 ? Math.round((dVol / total) * 100) : 0;
    const dominantDevice: DeviceUxRecommendation['dominantDevice'] =
      total === 0 ? 'BRAK_DANYCH' : mobileSharePct >= desktopSharePct ? 'MOBILE' : 'DESKTOP';

    let uxAction = 'Zbieramy dane startowe (0) — zachować spójny standard Mobile + Desktop.';
    if (g.key === 'proktologia') {
      uxAction =
        dominantDevice === 'DESKTOP'
          ? 'Zaskakująco wysoki ruch Desktop — utrzymać czytelny opis metod LHP/FiLaC i szybki przycisk rezerwacji.'
          : 'Priorytet Mobile-First: natychmiastowy przycisk telefonu/rezerwacji, krótkie bloki bólowe i ścieżka dla kierowców.';
    } else if (g.key === 'estetyka') {
      uxAction =
        dominantDevice === 'DESKTOP'
          ? 'Przewaga Desktop — rozwijać pełnoekranowe grafiki HD i rozbudowany profil estetyczny.'
          : 'Wysoki udział Mobile — utrzymać ostrą grafikę HD (1536×2752) i szybkie kafelki wskazań.';
    } else if (g.key === 'chirurgia') {
      uxAction =
        'Priorytet szybkiego zaopatrzenia bólowego (ropień, kaszak, wrastający paznokieć) z czytelnym terminem zabiegu.';
    } else if (g.key === 'flebologia') {
      uxAction =
        'Łączyć szybką rezerwację USG Doppler (Mobile) z porównaniem efektów estetycznych przed ważnymi okazjami (Desktop).';
    }

    return {
      specialty: g.key,
      label: g.label,
      mobileSharePct,
      desktopSharePct,
      dominantDevice,
      uxAction,
    };
  });
}

export function buildClinicHoursPlan(
  warsawDistricts: WarsawDistrictRow[],
  warsawSuburbs: WarsawDistrictRow[]
): ClinicHoursPlan {
  const warsawTotalClicks = warsawDistricts.reduce((s, d) => s + d.clicks, 0);
  const suburbsTotalClicks = warsawSuburbs.reduce((s, d) => s + d.clicks, 0);
  const warsawTotalImpressions = warsawDistricts.reduce((s, d) => s + d.impressions, 0);
  const suburbsTotalImpressions = warsawSuburbs.reduce((s, d) => s + d.impressions, 0);

  const topWarsawDistricts = [...warsawDistricts]
    .filter((d) => d.clicks > 0 || d.impressions > 0)
    .sort((a, b) => b.clicks - a.clicks || b.impressions - a.impressions)
    .slice(0, 3)
    .map((d) => d.district);

  const topSuburbs = [...warsawSuburbs]
    .filter((d) => d.clicks > 0 || d.impressions > 0)
    .sort((a, b) => b.clicks - a.clicks || b.impressions - a.impressions)
    .slice(0, 3)
    .map((d) => d.district);

  const hasSignal = warsawTotalImpressions + suburbsTotalImpressions > 0;
  return {
    warsawTotalClicks,
    suburbsTotalClicks,
    warsawTotalImpressions,
    suburbsTotalImpressions,
    topWarsawDistricts,
    topSuburbs,
    weeklyRecommendation: hasSignal
      ? `Plan tygodniowy: skoncentruj bloki konsultacyjne wokół ${[...topWarsawDistricts, ...topSuburbs].slice(0, 3).join(', ') || 'Praga-Północ (Targowa 44)'} i kieruj kwalifikacje zabiegowe do głównej placówki.`
      : 'Faza startowa (0 sygnałów lokalnych): utrzymaj bazowe bloki przyjęć i zbieraj pierwsze 7–14 dni danych dzielnicowych.',
    monthlyRecommendation:
      'Plan miesięczny: równoważ godziny przyjęć między dzielnicami Warszawy a pasmem podwarszawskim, aby stopniowo konsolidować pacjentów w docelowej lokalizacji BM Clinic.',
    seasonalityNote:
      'Sezonowość kliniczna: szczyt wyszukiwań w IV–V i X–XI, natomiast szczyt realnych kwalifikacji do zabiegów przypada na VI–VII.',
  };
}

export const SPECIALTY_META: Array<{ key: SpecialtyKey; label: string }> = [
  { key: 'proktologia', label: 'Proktologia' },
  { key: 'flebologia', label: 'Flebologia' },
  { key: 'chirurgia', label: 'Chirurgia ogólna' },
  { key: 'estetyka', label: 'Medycyna estetyczna' },
];

export function classifyUrlToSpecialty(rawUrl: string): SpecialtyKey | null {
  const u = rawUrl.toLowerCase();
  if (/proktologi|hemoroid|przetok|szczelin|filac|silac|lhp|zaparc|mikrobiom|powrot-do-komfortu/.test(u)) return 'proktologia';
  if (/flebologi|zylak|naczyn|evlt|evla|clacs|skleroterap|doppler|obrzek|brzydkie-nogi|ponczoch/.test(u)) return 'flebologia';
  if (/chirurgi|przepuklin|tarczyc|blizn|wrastajac|znamion|kaszak|tluszczak|ropien|leczenie-ran/.test(u)) return 'chirurgia';
  if (/estetycz|renasculpt|technologi|wskazani|diagnostyka-skory|bmclinics-ai|rozwiazania|bezpieczenstwo-zabiegow|hifu|zmarszcz|brzuch|skora/.test(u)) {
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
    const normalizedKey = parsed.private_key.replace(/\\n/g, '\n');
    const signature = crypto.sign('RSA-SHA256', Buffer.from(signingInput), normalizedKey);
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

export interface GscLast7dSummary {
  clicks: number;
  impressions: number;
  ctrPct: number;
  avgPosition: number | null;
  dateRange: string;
}

export async function fetchGoogleSearchConsole(options?: { days?: number }) {
  const days = Math.max(1, Math.min(90, Math.round(options?.days ?? 28)));
  const saJson = process.env.GSC_SERVICE_ACCOUNT_JSON?.trim();
  const staticToken = process.env.GSC_ACCESS_TOKEN?.trim();
  const makeDisconnected = (reason: string) => {
    const emptyDevices = buildEmptyDevicesBySpecialty();
    const emptyDistricts = buildEmptyWarsawDistricts();
    const emptySuburbs = buildEmptyWarsawSuburbs();
    return {
      connected: false as const,
      days,
      reason,
      devicesBySpecialty: emptyDevices,
      deviceUxRecommendations: buildDeviceUxRecommendations(emptyDevices),
      warsawDistricts: emptyDistricts,
      warsawSuburbs: emptySuburbs,
      clinicHoursPlan: buildClinicHoursPlan(emptyDistricts, emptySuburbs),
    };
  };

  if (!saJson && !staticToken) {
    return makeDisconnected(
      'Dodaj zmienną GSC_SERVICE_ACCOUNT_JSON w Vercel i przypisz client_email w Google Search Console dla bmclinic.co.'
    );
  }

  let accessToken = staticToken;
  let useQuotaHeader = false;
  if (!accessToken && saJson) {
    const auth = await getGscAccessTokenFromServiceAccount(saJson);
    if (!auth.token) {
      return makeDisconnected(auth.error || 'Nie udało się uzyskać tokenu OAuth2 Google.');
    }
    accessToken = auth.token;
    useQuotaHeader = Boolean(auth.isAuthorizedUser);
  }

  const endDate = new Date();
  const startDate = new Date(endDate.getTime() - 86400000 * days);
  const fmt = (d: Date) => d.toISOString().slice(0, 10);

  const configuredSite = process.env.GSC_SITE_URL?.trim();
  const candidateSites = Array.from(
    new Set(
      [
        ...(configuredSite ? [configuredSite] : []),
        'https://www.bmclinic.co/',
        'sc-domain:bmclinic.co',
        'https://bmclinic.co/',
      ].filter(Boolean)
    )
  );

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
  let zeroTrafficConnectedResult: {
    connected: true;
    days: number;
    source: string;
    siteUrl: string;
    dateRange: string;
    totalClicks: number;
    totalImpressions: number;
    avgCtrPct: number;
    avgPosition: number | null;
    last7d: GscLast7dSummary;
    dailyTrend: Array<{ date: string; clicks: number; impressions: number; ctrPct: number; position: number }>;
    topQueries: Array<{ query: string; clicks: number; impressions: number; ctrPct: number; position: number }>;
    topPages: Array<{ page: string; clicks: number; impressions: number; ctrPct: number; position: number }>;
    devices: Array<{ device: string; clicks: number; impressions: number; ctrPct: number; position: number }>;
    devicesBySpecialty: SpecialtyDevicesGroup[];
    deviceUxRecommendations: DeviceUxRecommendation[];
    warsawDistricts: WarsawDistrictRow[];
    warsawSuburbs: WarsawDistrictRow[];
    clinicHoursPlan: ClinicHoursPlan;
    countries: Array<{ country: string; clicks: number; impressions: number; ctrPct: number }>;
  } | null = null;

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
        queryDims(endpoint, ['date'], Math.max(31, days + 3)),
        queryDims(endpoint, ['page'], 12),
        queryDims(endpoint, ['device'], 5),
        queryDims(endpoint, ['country'], 8),
        queryDims(endpoint, ['page', 'device'], 400),
        queryDims(endpoint, ['query'], 250),
      ]);

      const districtMap = new Map<string, { clicks: number; impressions: number }>();
      for (const d of WARSAW_DISTRICTS) districtMap.set(d.label, { clicks: 0, impressions: 0 });
      const suburbMap = new Map<string, { clicks: number; impressions: number }>();
      for (const s of WARSAW_SUBURBS) suburbMap.set(s.label, { clicks: 0, impressions: 0 });

      for (const row of [...districtQueryRows, ...pageRows]) {
        const text = row.keys?.[0] || '';
        for (const d of WARSAW_DISTRICTS) {
          if (d.regex.test(text)) {
            const cur = districtMap.get(d.label)!;
            cur.clicks += Math.round(row.clicks || 0);
            cur.impressions += Math.round(row.impressions || 0);
          }
        }
        for (const s of WARSAW_SUBURBS) {
          if (s.regex.test(text)) {
            const cur = suburbMap.get(s.label)!;
            cur.clicks += Math.round(row.clicks || 0);
            cur.impressions += Math.round(row.impressions || 0);
          }
        }
      }
      const warsawDistricts: WarsawDistrictRow[] = WARSAW_DISTRICTS.map((d) => {
        const cur = districtMap.get(d.label)!;
        return {
          district: d.label,
          zone: 'warszawa',
          clicks: cur.clicks,
          impressions: cur.impressions,
          ctrPct: cur.impressions > 0 ? Number(((cur.clicks / cur.impressions) * 100).toFixed(1)) : 0,
        };
      });
      const warsawSuburbs: WarsawDistrictRow[] = WARSAW_SUBURBS.map((s) => {
        const cur = suburbMap.get(s.label)!;
        return {
          district: s.label,
          zone: 'pod-warszawa',
          clicks: cur.clicks,
          impressions: cur.impressions,
          ctrPct: cur.impressions > 0 ? Number(((cur.clicks / cur.impressions) * 100).toFixed(1)) : 0,
        };
      });
      const clinicHoursPlan = buildClinicHoursPlan(warsawDistricts, warsawSuburbs);

      const aggSource = dateRows.length > 0 ? dateRows : queryRows;
      const totalClicks = Math.round(aggSource.reduce((sum, r) => sum + (r.clicks || 0), 0));
      const totalImpressions = Math.round(aggSource.reduce((sum, r) => sum + (r.impressions || 0), 0));
      const avgCtrPct = totalImpressions > 0 ? Number(((totalClicks / totalImpressions) * 100).toFixed(2)) : 0;
      const weightedPosSum = aggSource.reduce(
        (sum, r) => sum + (r.position || 0) * Math.max(1, r.impressions || 0),
        0
      );
      const weightDenom = aggSource.reduce((sum, r) => sum + Math.max(1, r.impressions || 0), 0);
      const avgPosition =
        aggSource.length > 0 && weightDenom > 0
          ? Number((weightedPosSum / weightDenom).toFixed(1))
          : null;

      // Compute last 7-day rolling summary from daily rows
      const sortedDateRows = [...dateRows].sort((a, b) => (a.keys?.[0] || '').localeCompare(b.keys?.[0] || ''));
      const cutoff7d = fmt(new Date(endDate.getTime() - 86400000 * 7));
      const rows7d = sortedDateRows.filter((r) => (r.keys?.[0] || '') >= cutoff7d);
      const clicks7d = Math.round(rows7d.reduce((sum, r) => sum + (r.clicks || 0), 0));
      const imps7d = Math.round(rows7d.reduce((sum, r) => sum + (r.impressions || 0), 0));
      const posWeight7d = rows7d.reduce((sum, r) => sum + Math.max(1, r.impressions || 0), 0);
      const posSum7d = rows7d.reduce((sum, r) => sum + (r.position || 0) * Math.max(1, r.impressions || 0), 0);
      const last7d: GscLast7dSummary = {
        clicks: clicks7d,
        impressions: imps7d,
        ctrPct: imps7d > 0 ? Number(((clicks7d / imps7d) * 100).toFixed(2)) : 0,
        avgPosition: rows7d.length > 0 && posWeight7d > 0 ? Number((posSum7d / posWeight7d).toFixed(1)) : null,
        dateRange:
          rows7d.length > 0
            ? `${rows7d[0].keys?.[0] || cutoff7d} – ${rows7d[rows7d.length - 1].keys?.[0] || fmt(endDate)}`
            : `${cutoff7d} – ${fmt(endDate)}`,
      };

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

      const result = {
        connected: true as const,
        days,
        source: `Google Search Console API (live · ${days} dni · ${siteUrl})`,
        siteUrl,
        dateRange: `${fmt(startDate)} – ${fmt(endDate)}`,
        totalClicks,
        totalImpressions,
        avgCtrPct,
        avgPosition,
        last7d,
        dailyTrend: sortedDateRows.map((r) => ({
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
        deviceUxRecommendations: buildDeviceUxRecommendations(devicesBySpecialty),
        warsawDistricts,
        warsawSuburbs,
        clinicHoursPlan,
        countries: countryRows.slice(0, 6).map((r) => ({
          country: (r.keys?.[0] || '').toUpperCase(),
          clicks: Math.round(r.clicks || 0),
          impressions: Math.round(r.impressions || 0),
          ctrPct: Number(((r.ctr || 0) * 100).toFixed(1)),
        })),
      };

      // If this property has real traffic, return it immediately; otherwise keep as fallback and check sc-domain/other variants
      if (totalClicks > 0 || totalImpressions > 0) {
        return result;
      }
      if (!zeroTrafficConnectedResult) {
        zeroTrafficConnectedResult = result;
      }
    } catch (err) {
      lastErr = err instanceof Error ? err.message : 'Błąd zapytania GSC';
    }
  }

  if (zeroTrafficConnectedResult) {
    return zeroTrafficConnectedResult;
  }

  return makeDisconnected(lastErr);
}
