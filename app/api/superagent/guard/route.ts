import { denyUnauthorized } from '@/lib/authGuard';
import { NextRequest, NextResponse } from 'next/server';
import { runSuperagentGuard } from '@/lib/superagentEngine';

export async function POST(req: NextRequest) {
  const denied = await denyUnauthorized('ADMIN');
  if (denied) return denied;

  try {
    const body = await req.json();
    const input = typeof body?.input === 'string' ? body.input : '';
    if (!input.trim()) {
      return NextResponse.json({ error: 'Podaj treść do analizy Guard.' }, { status: 400 });
    }
    const result = await runSuperagentGuard(input);
    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Błąd Superagent Guard' },
      { status: 500 }
    );
  }
}
