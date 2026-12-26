import type { ServiceMotif } from '../data/services';

interface TailoringMotifProps {
  motif: ServiceMotif;
  className?: string;
}

/**
 * Refined minimal hairline SVG illustrations for secondary service ledger cards.
 * Drawn in champagne gold and deep charcoal to match European tailoring plates.
 */
export function TailoringMotif({ motif, className = 'w-11 h-11' }: TailoringMotifProps) {
  switch (motif) {
    case 'tapering':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M12 8 H36 L33 24 L37 40 H11 L15 24 Z" stroke="#181716" strokeWidth="1" strokeOpacity="0.45" />
          <path d="M15.5 24 H32.5" stroke="#B89B6A" strokeWidth="1" strokeDasharray="2.5 2.5" />
          <path d="M8 24 H13 M35 24 H40" stroke="#B89B6A" strokeWidth="1.2" />
          <path d="M10.5 21.5 L13 24 L10.5 26.5 M37.5 21.5 L35 24 L37.5 26.5" stroke="#B89B6A" strokeWidth="1.1" />
        </svg>
      );
    case 'hemming':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M13 8 V38 H22 V18 H26 V38 H35 V8" stroke="#181716" strokeWidth="1" strokeOpacity="0.45" />
          <line x1="9" y1="32" x2="39" y2="32" stroke="#B89B6A" strokeWidth="1" strokeDasharray="2.5 2.5" />
          <line x1="13" y1="38" x2="22" y2="38" stroke="#B89B6A" strokeWidth="1.4" />
          <line x1="26" y1="38" x2="35" y2="38" stroke="#B89B6A" strokeWidth="1.4" />
        </svg>
      );
    case 'outerwear':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M17 9 L24 16 L31 9 L37 14 L40 28 L34 30 L32 20 V40 H16 V20 L14 30 L8 28 L11 14 Z"
            stroke="#181716"
            strokeWidth="1"
            strokeOpacity="0.45"
          />
          <line x1="24" y1="16" x2="24" y2="40" stroke="#B89B6A" strokeWidth="1" />
          <circle cx="21.5" cy="25" r="1.2" fill="#B89B6A" />
          <circle cx="21.5" cy="31" r="1.2" fill="#B89B6A" />
        </svg>
      );
    case 'zipper':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <line x1="24" y1="8" x2="24" y2="40" stroke="#181716" strokeWidth="1" strokeOpacity="0.35" />
          <path d="M20 12 H24 M24 15 H28 M20 18 H24 M24 21 H28 M20 24 H24 M24 27 H28 M20 30 H24 M24 33 H28 M20 36 H24" stroke="#B89B6A" strokeWidth="1.15" />
          <rect x="21" y="13" width="6" height="8" stroke="#181716" strokeWidth="1.1" fill="#FAF7F1" />
          <line x1="24" y1="21" x2="24" y2="27" stroke="#B89B6A" strokeWidth="1.2" />
          <circle cx="24" cy="28" r="1.6" stroke="#B89B6A" strokeWidth="1.1" fill="#FAF7F1" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <line x1="12" y1="36" x2="36" y2="12" stroke="#B89B6A" strokeWidth="1.2" />
          <ellipse cx="33.5" cy="14.5" rx="2.4" ry="1.1" transform="rotate(-45 33.5 14.5)" stroke="#181716" strokeWidth="1" fill="#FAF7F1" />
          <path d="M10 38 C16 42 22 31 28 34 C33 36 37 32 39 28" stroke="#181716" strokeWidth="0.9" strokeOpacity="0.45" strokeDasharray="2 2.5" />
        </svg>
      );
  }
}
