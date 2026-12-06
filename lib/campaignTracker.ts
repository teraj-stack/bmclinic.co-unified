import fs from 'fs';
import path from 'path';
import { randomUUID } from 'crypto';

export type CampaignSpecialty = 'proktologia' | 'flebologia' | 'chirurgia' | 'estetyka';

export type CampaignStep =
  | 'lp_view'
  | 'trigger_click'
  | 'buy_consultation'
  | 'book_consultation'
  | 'phone_click'
  | 'callback_lead';

export interface CampaignEventRecord {
  id: string;
  specialty: CampaignSpecialty;
  step: CampaignStep;
  utmSource: string;
  utmCampaign: string;
  utmContent?: string;
  triggerId?: string;
  gclid?: string;
  valuePln?: number;
  createdAt: string;
}

const SPECIALTIES: CampaignSpecialty[] = ['proktologia', 'flebologia', 'chirurgia', 'estetyka'];

function resolveDbPath(specialty: CampaignSpecialty): { primary: string; fallback: string } {
  return {
    primary: path.join(process.cwd(), 'data', `campaign-${specialty}.jsonl`),
    fallback: `/tmp/bmclinic-campaign-${specialty}.jsonl`,
  };
}

export function readCampaignRecords(specialty: CampaignSpecialty): CampaignEventRecord[] {
  const { primary, fallback } = resolveDbPath(specialty);
  for (const filePath of [primary, fallback]) {
    try {
      if (!fs.existsSync(filePath)) continue;
      const lines = fs.readFileSync(filePath, 'utf8').split('\n').filter(Boolean);
      return lines
        .map((line) => {
          try {
            return JSON.parse(line) as CampaignEventRecord;
          } catch {
            return null;
          }
        })
        .filter((x): x is CampaignEventRecord => Boolean(x));
    } catch {
      // try fallback
    }
  }
  return [];
}

export function appendCampaignEvent(input: {
  specialty: CampaignSpecialty;
  step: CampaignStep;
  utmSource?: string;
  utmCampaign?: string;
  utmContent?: string;
  triggerId?: string;
  gclid?: string;
  valuePln?: number;
}): CampaignEventRecord {
  const record: CampaignEventRecord = {
    id: `cmp-${randomUUID().slice(0, 8)}`,
    specialty: input.specialty,
    step: input.step,
    utmSource: (input.utmSource || 'direct').slice(0, 48),
    utmCampaign: (input.utmCampaign || 'organic').slice(0, 64),
    utmContent: input.utmContent ? String(input.utmContent).slice(0, 64) : undefined,
    triggerId: input.triggerId ? String(input.triggerId).slice(0, 64) : undefined,
    gclid: input.gclid ? String(input.gclid).slice(0, 128) : undefined,
    valuePln: typeof input.valuePln === 'number' ? input.valuePln : undefined,
    createdAt: new Date().toISOString(),
  };

  const { primary, fallback } = resolveDbPath(input.specialty);
  const line = JSON.stringify(record) + '\n';
  try {
    fs.mkdirSync(path.dirname(primary), { recursive: true });
    fs.appendFileSync(primary, line, 'utf8');
  } catch {
    fs.appendFileSync(fallback, line, 'utf8');
  }

  return record;
}

export function getCampaignSummary() {
  const bases = SPECIALTIES.map((specialty) => {
    const records = readCampaignRecords(specialty);
    let views = 0;
    let triggerClicks = 0;
    let cartAdds = 0;
    let bookings = 0;
    let phoneClicks = 0;
    let gclidEvents = 0;
    const triggerCounts: Record<string, number> = {};

    for (const r of records) {
      if (r.step === 'lp_view') views += 1;
      if (r.step === 'trigger_click') {
        triggerClicks += 1;
        if (r.triggerId) triggerCounts[r.triggerId] = (triggerCounts[r.triggerId] || 0) + 1;
      }
      if (r.step === 'buy_consultation') cartAdds += 1;
      if (r.step === 'book_consultation' || r.step === 'callback_lead') bookings += 1;
      if (r.step === 'phone_click') phoneClicks += 1;
      if (r.gclid) gclidEvents += 1;
    }

    const actions = cartAdds + bookings + phoneClicks;
    const topTrigger =
      Object.entries(triggerCounts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? 'Brak kliknięć';

    return {
      specialty,
      dbFile: `data/campaign-${specialty}.jsonl`,
      views,
      triggerClicks,
      cartAdds,
      bookings,
      phoneClicks,
      gclidEvents,
      conversionRatePct: views > 0 ? Math.min(100, Math.round((actions / views) * 100)) : 0,
      topTrigger,
      totalEvents: records.length,
    };
  });

  return {
    updatedAt: new Date().toISOString(),
    bases,
  };
}
