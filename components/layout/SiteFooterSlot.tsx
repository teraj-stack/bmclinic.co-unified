'use client';

import { usePathname } from 'next/navigation';

export default function SiteFooterSlot({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith('/lp/medycyna-estetyczna') || pathname?.startsWith('/lp/proktologia') || pathname?.startsWith('/cml')) {
    return null;
  }
  return <>{children}</>;
}
