import Link from 'next/link';
import { Calendar } from 'lucide-react';
import type { ReactNode } from 'react';
import { resolveSpecialtyFromServiceId } from '@/lib/specialtyBookingConfig';

export interface ConsultationButtonProps {
  /** Target reservation URL — always points to /rezerwacja (optionally with query params like serviceId) */
  href?: string;
  /** Optional serviceId shortcut appended to /rezerwacja?serviceId=... */
  serviceId?: string;
  /** Button label text or custom inline nodes */
  children?: ReactNode;
  /** Show leading calendar icon (default: true) */
  showIcon?: boolean;
  /** Optional trailing icon/element */
  trailingIcon?: ReactNode;
  /** Layout utility classes only (e.g. w-full, mt-6); visual look is locked globally */
  className?: string;
  /** Click handler (e.g. closing mobile drawer) */
  onClick?: () => void;
  /** Accessible label */
  ariaLabel?: string;
}

/**
 * Globalny, jednolity przycisk zapisu na konsultację (BM Clinic).
 * Model wizualny (różowo-złota kapsułka ze złotą metaliczną obwódką)
 * jest zdefiniowany globalnie w app/globals.css (.bm-consultation-btn).
 */
export default function ConsultationButton({
  href,
  serviceId,
  children = 'Umów wizytę',
  showIcon = false,
  trailingIcon,
  className = '',
  onClick,
  ariaLabel,
}: ConsultationButtonProps) {
  const resolvedHref =
    href ??
    (serviceId
      ? `/rezerwacja/${resolveSpecialtyFromServiceId(serviceId)}?serviceId=${encodeURIComponent(serviceId)}`
      : '/rezerwacja');
  const resolvedTrailing = trailingIcon === undefined ? <span aria-hidden="true">↗</span> : trailingIcon;

  return (
    <Link
      href={resolvedHref}
      onClick={onClick}
      aria-label={ariaLabel}
      data-consultation-cta="true"
      data-bm-haptic="consultation-cta"
      className={`bm-consultation-btn ${className}`.trim()}
    >
      {showIcon && <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />}
      <span>{children}</span>
      {resolvedTrailing}
    </Link>
  );
}
