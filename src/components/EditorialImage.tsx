import { useState } from 'react';
import { Scissors } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  objectPosition?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'sync' | 'async';
  fetchPriority?: 'high' | 'low' | 'auto';
  fallbackTitle?: string;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  objectPosition = 'center center',
  loading = 'lazy',
  decoding = 'async',
  fetchPriority = 'auto',
  fallbackTitle,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-[#F1E9DD] text-[#63564B] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-10 h-10 border border-[#B89B6A]/60 flex items-center justify-center mb-3">
          <Scissors className="w-4 h-4 text-[#B89B6A]" strokeWidth={1.35} />
        </div>
        <span className="font-serif text-lg text-[#181716] leading-snug max-w-[16rem]">
          {fallbackTitle || 'IDEALISTE ATELIER'}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EAE1D4] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding={decoding}
        fetchPriority={fetchPriority}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        style={{ objectPosition }}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
