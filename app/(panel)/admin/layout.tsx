import { requireRole } from '@/lib/authGuard';
import AdminShellClient from '@/components/admin/AdminShellClient';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireRole('ADMIN');
  return <AdminShellClient>{children}</AdminShellClient>;
}
