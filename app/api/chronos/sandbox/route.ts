import { randomBytes } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { assertSameOrigin, CloudError, hashToken, sandboxEnabled } from '@/lib/chronos/cloudAuth';
import { cloudPool, initializeStore, namespace } from '@/lib/chronos/cloudStore';
export const runtime = 'nodejs';
export async function POST(req: NextRequest) {
  try {
    assertSameOrigin(req);
    if (!sandboxEnabled()) return NextResponse.json({ error: 'Piaskownica dostępna wyłącznie na wyznaczonym preview.' }, { status: 404 });
    await initializeStore();
    const token = randomBytes(32).toString('hex');
    const owner = `sandbox:${randomBytes(16).toString('hex')}`;
    await cloudPool().query('DELETE FROM chronos_cloud_documents_v1 d WHERE namespace=$1 AND owner_id LIKE \'sandbox:%\' AND NOT EXISTS (SELECT 1 FROM chronos_sandbox_sessions_v1 s WHERE s.owner_id=d.owner_id AND s.namespace=d.namespace AND s.expires_at>now())', [namespace()]);
    await cloudPool().query('DELETE FROM chronos_sandbox_sessions_v1 WHERE expires_at<now()');
    await cloudPool().query("INSERT INTO chronos_sandbox_sessions_v1(token_hash,owner_id,namespace,expires_at) VALUES($1,$2,$3,now()+interval '24 hours')", [hashToken(token), owner, namespace()]);
    const response = NextResponse.json({ sandbox: true, expiresInHours: 24 }, { headers: { 'Cache-Control': 'no-store' } });
    response.cookies.set('chronos_sandbox', token, { httpOnly: true, secure: req.nextUrl.protocol === 'https:', sameSite: 'strict', path: '/', maxAge: 86400 });
    return response;
  } catch (e) {
    return NextResponse.json({ error: e instanceof CloudError ? e.message : 'Nie można uruchomić piaskownicy. Sprawdź połączenie bazy preview.' }, { status: e instanceof CloudError ? e.status : 503 });
  }
}
