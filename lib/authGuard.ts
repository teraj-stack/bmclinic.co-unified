import { getServerSession } from 'next-auth';
import { authOptions } from './authOptions';

type Role = 'ADMIN' | 'DOCTOR' | 'PATIENT';

function isLocalAdminDevMode(): boolean {
  return (
    process.env.NODE_ENV === 'development' &&
    !process.env.VERCEL &&
    process.env.LOCAL_ADMIN_DEV_MODE === '1'
  );
}

export async function requireRole(roles: Role | Role[]) {
  const allowed = Array.isArray(roles) ? roles : [roles];
  const session = await getServerSession(authOptions);
  const role = session?.user?.role;
  if (!session?.user || !role || !allowed.includes(role as Role)) {
    if (isLocalAdminDevMode() && allowed.includes('ADMIN')) {
      return {
        user: {
          id: 'local-dev-admin',
          email: 'admin@bmclinic.co',
          name: 'Administrator (Localhost Dev)',
          role: 'ADMIN' as const,
        },
        expires: new Date(Date.now() + 86_400_000).toISOString(),
      };
    }
    throw new Error('Brak uprawnień');
  }
  return session;
}

export async function denyUnauthorized(roles: Role | Role[]) {
  const allowed = Array.isArray(roles) ? roles : [roles];
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    if (isLocalAdminDevMode() && allowed.includes('ADMIN')) {
      return null;
    }
    return Response.json({ error: 'Wymagane zalogowanie.' }, { status: 401 });
  }
  if (!allowed.includes(session.user.role as Role)) {
    return Response.json({ error: 'Brak uprawnień.' }, { status: 403 });
  }
  return null;
}
