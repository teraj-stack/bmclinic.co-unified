'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  DEFAULT_SOCIAL_VARIANT_ID,
  ICON_VARIANTS,
  SOCIAL_APPS,
  SOCIAL_VARIANT_EVENT,
  SOCIAL_VARIANT_STORAGE_KEY,
  SocialIconVariant,
  getSocialIconPath,
} from '@/lib/socialIconsCatalog';

interface SocialAppIconsBarProps {
  compact?: boolean;
  showStudioLink?: boolean;
  forcedVariantId?: SocialIconVariant['id'];
}

export default function SocialAppIconsBar({
  compact = false,
  showStudioLink = true,
  forcedVariantId,
}: SocialAppIconsBarProps) {
  const [variantId, setVariantId] = useState<SocialIconVariant['id']>(
    forcedVariantId ?? DEFAULT_SOCIAL_VARIANT_ID
  );

  useEffect(() => {
    if (forcedVariantId) {
      setVariantId(forcedVariantId);
      return;
    }
    const readSaved = () => {
      try {
        const saved = localStorage.getItem(SOCIAL_VARIANT_STORAGE_KEY) as
          | SocialIconVariant['id']
          | null;
        if (saved && ICON_VARIANTS.some((v) => v.id === saved)) {
          setVariantId(saved);
        }
      } catch {
        // Ignore storage restriction
      }
    };
    readSaved();
    const handler = (ev: Event) => {
      const detail = (ev as CustomEvent<{ variantId?: SocialIconVariant['id'] }>).detail;
      if (detail?.variantId) {
        setVariantId(detail.variantId);
      } else {
        readSaved();
      }
    };
    window.addEventListener(SOCIAL_VARIANT_EVENT, handler);
    window.addEventListener('storage', handler);
    return () => {
      window.removeEventListener(SOCIAL_VARIANT_EVENT, handler);
      window.removeEventListener('storage', handler);
    };
  }, [forcedVariantId]);

  const iconBoxClass = compact ? 'h-10 w-10' : 'h-12 w-12';

  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex flex-wrap items-center gap-2.5">
        {SOCIAL_APPS.map((app) => {
          const imgSrc = `${getSocialIconPath(variantId, app.id, 'webp')}?v=10`;
          const content = (
            <img
              src={imgSrc}
              alt={app.name}
              width={48}
              height={48}
              className={`${iconBoxClass} rounded-xl object-contain transition-transform duration-150 group-hover:scale-105`}
            />
          );

          if (app.external) {
            return (
              <a
                key={app.id}
                href={app.href}
                target="_blank"
                rel="noopener noreferrer"
                title={`${app.name} — ${app.handle}`}
                aria-label={`${app.name} (${app.handle})`}
                className="group inline-flex items-center justify-center rounded-xl p-0.5 focus-visible:outline-2 focus-visible:outline-[var(--metal-gold)]"
              >
                {content}
              </a>
            );
          }

          if (app.href.startsWith('tel:') || app.href.startsWith('mailto:')) {
            return (
              <a
                key={app.id}
                href={app.href}
                title={`${app.name} — ${app.handle}`}
                aria-label={`${app.name} (${app.handle})`}
                className="group inline-flex items-center justify-center rounded-xl p-0.5 focus-visible:outline-2 focus-visible:outline-[var(--metal-gold)]"
              >
                {content}
              </a>
            );
          }

          return (
            <Link
              key={app.id}
              href={app.href}
              title={`${app.name} — ${app.handle}`}
              aria-label={`${app.name} (${app.handle})`}
              className="group inline-flex items-center justify-center rounded-xl p-0.5 focus-visible:outline-2 focus-visible:outline-[var(--metal-gold)]"
            >
              {content}
            </Link>
          );
        })}
      </div>

      {showStudioLink && (
        <Link
          href="/ikony"
          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[var(--metal-gold)]/40 bg-black/30 px-3.5 py-2 text-xs font-medium text-[var(--metal-champagne)] transition hover:border-[var(--metal-gold)] hover:text-white"
        >
          <span>10 wariantów ikon (120 ikon)</span>
        </Link>
      )}
    </div>
  );
}
