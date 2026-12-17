'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function BlogArticleTracker({
  slug,
  targetRoute = '/rezerwacja',
}: {
  slug: string;
  targetRoute?: string;
}) {
  useEffect(() => {
    void fetch('/api/analytics/publication', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ slug, event: 'view' }),
    }).catch(() => {});
  }, [slug]);

  const trackClick = (event: 'cta_click' | 'booking_transition') => {
    void fetch('/api/analytics/publication', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ slug, event }),
      keepalive: true,
    }).catch(() => {});
  };

  return (
    <div className="strefa-pearl-subcard rounded-2xl p-5 flex flex-wrap items-center justify-between gap-3 mt-6">
      <div className="text-xs sm:text-sm text-[#334155]">
        Potrzebujesz spokojnej, indywidualnej konsultacji lekarskiej bez oceniania?
      </div>
      <div className="flex flex-wrap gap-2">
        {targetRoute && targetRoute !== '/rezerwacja' && (
          <Link
            href={targetRoute}
            onClick={() => trackClick('cta_click')}
            className="strefa-pearl-pill rounded-[15px] px-4 py-2 text-xs font-semibold"
          >
            Zobacz ścieżkę medyczną ↗
          </Link>
        )}
        <Link
          href="/strefa-pacjenta"
          onClick={() => trackClick('cta_click')}
          className="strefa-pearl-pill rounded-[15px] px-4 py-2 text-xs font-semibold"
        >
          Interaktywne Przewodniki &amp; Zgody
        </Link>
        <Link
          href="/rezerwacja"
          onClick={() => trackClick('booking_transition')}
          className="strefa-cobalt-cta inline-flex items-center gap-1.5 rounded-[15px] px-4 py-2 text-xs font-bold"
        >
          Umów wizytę
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
