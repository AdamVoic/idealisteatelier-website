interface BrandLogoProps {
  variant?: 'dark' | 'light';
  compact?: boolean;
  className?: string;
}

export function BrandLogo({ variant = 'dark', compact = false, className = '' }: BrandLogoProps) {
  const isLight = variant === 'light';
  const monogramBg = isLight ? '#FAF7F1' : '#181716';
  const monogramStroke = '#B89B6A';
  const letterI = isLight ? '#181716' : '#FAF7F1';
  const textColor = isLight ? 'text-[#FAF7F1]' : 'text-[#181716]';
  const subColor = isLight ? 'text-[#B89B6A]' : 'text-[#63564B]';

  return (
    <span className={`inline-flex items-center gap-3 select-none whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width={compact ? 32 : 36}
        height={compact ? 32 : 36}
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="64" height="64" fill={monogramBg} />
        <rect
          x="4.5"
          y="4.5"
          width="55"
          height="55"
          stroke={monogramStroke}
          strokeWidth="1"
          strokeOpacity="0.72"
        />
        <line
          x1="15"
          y1="49"
          x2="49"
          y2="15"
          stroke={monogramStroke}
          strokeWidth="0.9"
          strokeOpacity="0.48"
        />
        <ellipse
          cx="46.5"
          cy="17.5"
          rx="2.3"
          ry="1"
          transform="rotate(-45 46.5 17.5)"
          fill={monogramBg}
          stroke={monogramStroke}
          strokeWidth="0.9"
          strokeOpacity="0.85"
        />
        <path
          d="M18 19 H26 M22 19 V45 M18 45 H26"
          stroke={letterI}
          strokeWidth="2.1"
          strokeLinecap="square"
        />
        <path
          d="M29.5 45 L38.5 19 L47.5 45 M33 36 H44 M27 45 H32.5 M44.5 45 H50"
          stroke={monogramStroke}
          strokeWidth="2"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-serif font-medium uppercase tracking-[0.22em] ${
            compact ? 'text-[15px]' : 'text-[17px]'
          } ${textColor}`}
        >
          IDEALISTE
        </span>
        <span
          className={`font-serif font-normal uppercase tracking-[0.34em] mt-[3px] ${
            compact ? 'text-[9.5px]' : 'text-[10.5px]'
          } ${subColor}`}
        >
          ATELIER
        </span>
      </span>
    </span>
  );
}
