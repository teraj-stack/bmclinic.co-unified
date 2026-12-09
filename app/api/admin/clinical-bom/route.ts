import { NextRequest, NextResponse } from 'next/server';
import { denyUnauthorized } from '@/lib/authGuard';
import {
  adjustConsumableStock,
  deductProcedureBom,
  getClinicalBomState,
} from '@/lib/clinicalBomStore';

export const dynamic = 'force-dynamic';

export async function GET() {
  const denied = await denyUnauthorized('ADMIN');
  if (denied) return denied;

  const state = getClinicalBomState();
  return NextResponse.json({ ok: true, state });
}

export async function POST(req: NextRequest) {
  const denied = await denyUnauthorized('ADMIN');
  if (denied) return denied;

  try {
    const body = (await req.json()) as {
      action?: 'deduct_bom' | 'adjust_consumable';
      kitId?: string;
      performedBy?: string;
      patientRef?: string;
      consumableId?: string;
      delta?: number;
    };

    if (body.action === 'deduct_bom' && body.kitId) {
      const res = deductProcedureBom(body.kitId, body.performedBy, body.patientRef);
      if (!res.ok) return NextResponse.json({ error: res.error }, { status: 400 });
      return NextResponse.json({ ok: true, entry: res.entry, state: res.state });
    }

    if (body.action === 'adjust_consumable' && body.consumableId && typeof body.delta === 'number') {
      const res = adjustConsumableStock(body.consumableId, body.delta);
      if (!res.ok) return NextResponse.json({ error: res.error }, { status: 400 });
      return NextResponse.json({ ok: true, state: res.state });
    }

    return NextResponse.json({ error: 'Nieobsługiwana akcja BOM.' }, { status: 400 });
  } catch {
    return NextResponse.json({ error: 'Błąd przetwarzania żądania BOM.' }, { status: 400 });
  }
}
