import { headers } from 'next/headers';
import { redirect } from 'next/navigation';

export const dynamic = 'force-dynamic';

export default async function VaultIkonyRedirectPage() {
  const hdrs = await headers();
  const host = hdrs.get('host') || 'localhost:3022';
  const hostname = host.split(':')[0] || 'localhost';
  redirect(`http://${hostname}:3000/ikony`);
}
