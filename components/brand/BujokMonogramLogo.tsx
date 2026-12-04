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
  const wordSize = size === 'sm' ? 'text-[11px]' : size === 'lg' ? 'text-sm' : 'text-xs';

  if (variant === 'dark') {
    return (
      <span className={`inline-flex items-center gap-2.5 ${className}`}>
        <span
          className={`${boxSize} shrink-0 overflow-hidden rounded-xl border border-[#e3c08a]/40 bg-[#050505] shadow-[0_6px_16px_rgba(0,0,0,0.45)]`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/logo-bujok-medical-monogram.jpg"
            alt="Bujok Medical Logo"
            className="h-full w-full object-cover object-top scale-110"
            draggable={false}
          />
        </span>
        {showWordmark && (
          <span className="bm-wordmark flex flex-col leading-none">
            <span
              className={`font-semibold tracking-[0.22em] text-[#e7c592] uppercase ${wordSize}`}
            >
              BUJOK MEDICAL
            </span>
            <span className="mt-1 text-[9px] tracking-[0.24em] text-[#9aa8b4] uppercase">
              BM CLINIC · WARSZAWA
            </span>
          </span>
        )}
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span
        className={`${boxSize} shrink-0 overflow-hidden rounded-xl border border-[#c7a163]/45 bg-[#0a0a0a] shadow-sm flex items-center justify-center`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/brand/logo-bujok-medical-monogram.jpg"
          alt="Bujok Medical Logo"
          className="h-full w-full object-cover object-top scale-110"
          draggable={false}
        />
      </span>
      {showWordmark && (
        <span className="bm-wordmark flex flex-col leading-none">
          <span className={`font-semibold tracking-[0.2em] text-[#1c1b3a] uppercase ${wordSize}`}>
            BUJOK MEDICAL
          </span>
          <span className="mt-1 text-[9px] tracking-[0.22em] text-[#52577a] uppercase">
            BM CLINIC
          </span>
        </span>
      )}
    </span>
  );
}
