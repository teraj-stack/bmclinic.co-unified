'use client';

import { usePathname } from 'next/navigation';

export default function SiteFooterSlot({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith('/skaner') || pathname?.startsWith('/lp/medycyna-estetyczna') || pathname?.startsWith('/lp/proktologia') || pathname?.startsWith('/lp/flebologia') || pathname?.startsWith('/lp/chirurgia-ogolna') || pathname?.startsWith('/proktologia/pilne-objawy') || pathname?.startsWith('/cml') || pathname?.startsWith('/design-studio') || pathname?.startsWith('/desingstudio') || pathname?.startsWith('/chronos-sandbox')) {
    return null;
  }
  return <>{children}</>;
}
