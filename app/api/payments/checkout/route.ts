import { NextRequest, NextResponse } from 'next/server';
import { randomUUID } from 'crypto';
import { registerTransaction } from '@/lib/payments';
import { createPendingOrder } from '@/lib/orders';
import { assertSuperagentSafePayload } from '@/lib/superagentEngine';

export async function POST(req: NextRequest) {
  const { items, email } = await req.json();

  const safety = assertSuperagentSafePayload({ items, email });
  if (!safety.allowed) {
    return NextResponse.json(
      { error: safety.verdict.reasoning, cwe_codes: safety.verdict.cwe_codes },
      { status: 403 }
    );
  }

  if (!Array.isArray(items) || items.length === 0 || !email) {
    return NextResponse.json({ error: 'Nieprawidłowe dane zamówienia' }, { status: 400 });
  }

  const sessionId = randomUUID();
  const hasDepositOnly = items.some((i: { serviceId?: string }) =>
    String(i?.serviceId || '').startsWith('deposit-')
  );

  if (
    process.env.DATABASE_URL &&
    process.env.P24_MERCHANT_ID &&
    process.env.P24_API_KEY &&
    !hasDepositOnly
  ) {
    try {
      const order = await createPendingOrder({ sessionId, items, email });

      const { paymentUrl } = await registerTransaction({
        sessionId,
        amountGrosze: order.amountGrosze,
        description: `Zamówienie ${order.items.length} usług — BM Clinics`,
        email,
      });

      return NextResponse.json({ paymentUrl });
    } catch {
      return NextResponse.json({ error: 'Nie udało się utworzyć płatności' }, { status: 502 });
    }
  }

  if (process.env.P24_MERCHANT_ID && process.env.P24_API_KEY && hasDepositOnly) {
    try {
      const amountGrosze = items.reduce(
        (sum: number, item: { priceGrosze?: number; quantity?: number }) =>
          sum + Math.max(0, Number(item?.priceGrosze || 5000)) * Math.max(1, Number(item?.quantity || 1)),
        0
      );
      const { paymentUrl } = await registerTransaction({
        sessionId,
        amountGrosze,
        description: `Przedpłata za rezerwację wizyty — BM Clinics`,
        email,
      });
      return NextResponse.json({ paymentUrl });
    } catch {
      // Fallback to summary demo flow if P24 sandbox isn't reachable locally
    }
  }

  // Local / preview fallback when Przelewy24 credentials are not configured
  return NextResponse.json({
    paymentUrl: `/sklep/podsumowanie?sessionId=${sessionId}&demo=1`,
    demo: true,
  });
}
