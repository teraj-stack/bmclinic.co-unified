import { getServerSession } from 'next-auth';
import { authOptions } from './authOptions';

type Role = 'ADMIN' | 'DOCTOR' | 'PATIENT';

export async function requireRole(roles: Role | Role[]) {
  const allowed = Array.isArray(roles) ? roles : [roles];
  const session = await getServerSession(authOptions);
  const role = session?.user?.role;
  if (!session?.user || !role || !allowed.includes(role as Role)) {
    throw new Error('Brak uprawnień');
  }
  return session;
}

export async function denyUnauthorized(roles: Role | Role[]) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return Response.json({ error: 'Wymagane zalogowanie.' }, { status: 401 });
  }
  const allowed = Array.isArray(roles) ? roles : [roles];
  if (!allowed.includes(session.user.role as Role)) {
    return Response.json({ error: 'Brak uprawnień.' }, { status: 403 });
  }
  return null;
}
