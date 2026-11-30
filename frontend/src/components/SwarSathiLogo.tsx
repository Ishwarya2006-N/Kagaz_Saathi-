interface SwarSathiLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  tagline?: string;
  asHeading?: boolean;
}

export function SwarSathiLogo({
  variant = 'light',
  size = 'md',
  showTagline = false,
  tagline = 'Your Voice. Your Rights. Your Services.',
  asHeading = false,
}: SwarSathiLogoProps) {
  const isLight = variant === 'light';
  const wordmarkColor = isLight ? 'text-[#FFFFFF]' : 'text-[#172B4D]';
  const taglineColor = isLight ? 'text-[#F8FAFC]' : 'text-[#303846]';
  const primaryBarColor = isLight ? '#FFFFFF' : '#172B4D';
  const accentBarColor = '#E9A23B';

  const dimensions = {
    sm: { icon: 30, wordmark: 'text-[20px]' },
    md: { icon: 36, wordmark: 'text-[26px]' },
    lg: { icon: 42, wordmark: 'text-[30px]' },
  }[size];

  return (
    <div className="inline-flex items-center gap-3">
      <svg
        width={dimensions.icon}
        height={dimensions.icon}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1.5"
          y="1.5"
          width="37"
          height="37"
          rx="9"
          stroke={isLight ? '#E9A23B' : '#087E8B'}
          strokeWidth="2.2"
        />
        <rect x="9" y="16" width="3" height="8" rx="1.5" fill={primaryBarColor} />
        <rect x="14" y="11" width="3" height="18" rx="1.5" fill={primaryBarColor} />
        <rect x="19" y="8" width="3" height="24" rx="1.5" fill={accentBarColor} />
        <rect x="24" y="12" width="3" height="16" rx="1.5" fill={primaryBarColor} />
        <rect x="29" y="16" width="3" height="8" rx="1.5" fill={primaryBarColor} />
      </svg>

      <div className="min-w-0">
        {asHeading ? (
          <h1
            className={`m-0 block font-bold tracking-tight leading-none ${dimensions.wordmark} ${wordmarkColor}`}
          >
            SwarSathi
          </h1>
        ) : (
          <span
            className={`block font-bold tracking-tight leading-none ${dimensions.wordmark} ${wordmarkColor}`}
          >
            SwarSathi
          </span>
        )}
        {showTagline && (
          <p
            className={`mt-1 block text-[18px] font-normal leading-snug ${taglineColor}`}
          >
            {tagline}
          </p>
        )}
      </div>
    </div>
  );
}
