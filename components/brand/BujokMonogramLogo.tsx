interface Props {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  className?: string;
}

export default function BujokMonogramLogo({
  variant = 'dark',
  size = 'md',
  showWordmark = true,
  className = '',
}: Props) {
  const boxSize = size === 'sm' ? 'h-9 w-9' : size === 'lg' ? 'h-12 w-12' : 'h-10 w-10';
  const wordSize = size === 'sm' ? 'text-xs' : size === 'lg' ? 'text-base' : 'text-sm';

  if (variant === 'dark') {
    return (
      <span className={`inline-flex items-center gap-2.5 ${className}`}>
        <span
          className={`${boxSize} shrink-0 overflow-hidden rounded-xl border border-[#e3c08a]/40 bg-[#050505] shadow-[0_6px_16px_rgba(0,0,0,0.45)] flex items-center justify-center p-1`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/logo-bm-monogram-clean.webp"
            alt="BM Clinic"
            className="h-full w-full object-contain"
            draggable={false}
          />
        </span>
        {showWordmark && (
          <span className="bm-wordmark flex items-center leading-none">
            <span
              className={`font-semibold tracking-[0.22em] text-[#e7c592] uppercase whitespace-nowrap ${wordSize}`}
            >
              BM CLINIC
            </span>
          </span>
        )}
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span
        className={`${boxSize} shrink-0 overflow-hidden rounded-xl border border-[#c7a163]/45 bg-[#050505] shadow-sm flex items-center justify-center p-1`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/brand/logo-bm-monogram-clean.webp"
          alt="BM Clinic"
          className="h-full w-full object-contain"
          draggable={false}
        />
      </span>
      {showWordmark && (
        <span className="bm-wordmark flex items-center leading-none">
          <span className={`font-semibold tracking-[0.2em] text-[#1c1b3a] uppercase whitespace-nowrap ${wordSize}`}>
            BM CLINIC
          </span>
        </span>
      )}
    </span>
  );
}
