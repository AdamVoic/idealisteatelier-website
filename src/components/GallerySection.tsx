import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/content';
import { useLockBodyScroll } from '../hooks/useLockBodyScroll';
import { EditorialImage } from './EditorialImage';

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const isOpen = selectedIndex !== null;
  const activeItem = selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;
  const hasIllustrative = GALLERY_ITEMS.some((item) => item.isIllustrative);

  useLockBodyScroll(isOpen);

  const handleClose = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    });
  }, []);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % GALLERY_ITEMS.length;
    });
  }, []);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleClose();
      } else if (event.key === 'ArrowLeft') {
        handlePrev();
      } else if (event.key === 'ArrowRight') {
        handleNext();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      previousFocused?.focus();
    };
  }, [isOpen, handleClose, handlePrev, handleNext]);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) {
      return;
    }
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (delta > 50) {
      handlePrev();
    } else if (delta < -50) {
      handleNext();
    }
    touchStartX.current = null;
  };

  // Asymmetric fashion editorial placement classes
  const layoutClasses = [
    'md:col-span-7',
    'md:col-span-5 md:row-span-2',
    'md:col-span-4',
    'md:col-span-3',
    'md:col-span-5',
    'md:col-span-7',
  ];

  const tileHeights = [
    'aspect-[4/3] md:aspect-[16/10]',
    'aspect-[3/4] md:h-full md:min-h-[520px]',
    'aspect-[4/3] md:aspect-[4/3]',
    'aspect-[3/4] md:aspect-[4/5]',
    'aspect-[4/3] md:aspect-[4/3]',
    'aspect-[16/9] md:aspect-[16/9]',
  ];

  return (
    <section id="galerija" className="bg-[#F1E9DD]/65 py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-[620px]">
            <p className="text-[11.5px] font-medium uppercase tracking-[0.24em] text-[#8C7041] mb-3.5">
              Įkvėpimas ir estetika
            </p>
            <h2
              className="font-serif font-normal text-[#181716] leading-[1.08]"
              style={{ fontSize: 'clamp(2.15rem, 3.6vw, 3.25rem)' }}
            >
              Darbų galerija
            </h2>
          </div>

          {hasIllustrative && (
            <p className="text-[13px] leading-[1.6] text-[#63564B] max-w-[44ch] border-t md:border-t-0 pt-4 md:pt-0 border-[#181716]/12">
              Žemiau pateikiamos iliustracinės redakcinės nuotraukos, atspindinčios siuvimo ateljė estetiką. Jos bus pakeistos tikromis ateljė darbų nuotraukomis gavus klientų sutikimą.
            </p>
          )}
        </div>

        {/* Asymmetric editorial grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6">
          {GALLERY_ITEMS.map((item, idx) => (
            <figure
              key={item.id}
              className={`group flex flex-col ${layoutClasses[idx] || 'md:col-span-6'}`}
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={`Atidaryti nuotrauką: ${item.title}`}
                className={`relative block w-full overflow-hidden text-left focus-visible:outline-offset-4 ${
                  idx === 1 ? 'md:flex-1' : ''
                }`}
              >
                <EditorialImage
                  src={item.src}
                  alt={item.alt}
                  objectPosition={item.objectPosition}
                  className={`w-full ${tileHeights[idx] || item.aspectClass}`}
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  fallbackTitle={item.title}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#181716]/0 group-hover:bg-[#181716]/28 transition-colors duration-300 flex items-end justify-end p-4"
                >
                  <span className="inline-flex items-center justify-center w-10 h-10 bg-[#FAF7F1]/92 text-[#181716] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <Maximize2 className="w-4 h-4" strokeWidth={1.4} />
                  </span>
                </div>
              </button>

              <figcaption className="flex flex-wrap items-baseline justify-between gap-2 pt-3 text-[13px]">
                <span className="font-serif text-[20px] leading-snug text-[#181716]">
                  {item.title}
                </span>
                <span className="text-[11.5px] uppercase tracking-[0.14em] text-[#63564B]">
                  {item.category}
                  {item.isIllustrative ? ' · Iliustracinė' : ''}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Accessible Fullscreen Lightbox */}
      {isOpen && activeItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Nuotraukos peržiūra: ${activeItem.title}`}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-50 bg-[#181716]/96 flex flex-col text-[#FAF7F1]"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between px-5 sm:px-8 py-4 border-b border-[#FAF7F1]/12 shrink-0">
            <span className="text-[12px] tracking-[0.2em] uppercase text-[#E6D5B8] tabular-nums">
              {String(selectedIndex + 1).padStart(2, '0')} / {String(GALLERY_ITEMS.length).padStart(2, '0')} · {activeItem.category}
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={handleClose}
              aria-label="Uždaryti galerijos peržiūrą"
              className="inline-flex items-center justify-center w-11 h-11 text-[#FAF7F1] hover:text-[#B89B6A] border border-[#FAF7F1]/20 hover:border-[#B89B6A] transition-colors"
            >
              <X className="w-5 h-5" strokeWidth={1.4} />
            </button>
          </div>

          {/* Image Stage */}
          <div className="relative flex-1 min-h-0 flex items-center justify-center px-4 sm:px-16 py-6">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Ankstesnė nuotrauka"
              className="absolute left-3 sm:left-6 z-10 inline-flex items-center justify-center w-11 h-11 bg-[#181716]/75 border border-[#FAF7F1]/25 text-[#FAF7F1] hover:border-[#B89B6A] hover:text-[#B89B6A] transition-colors"
            >
              <ChevronLeft className="w-5 h-5" strokeWidth={1.4} />
            </button>

            <img
              src={activeItem.src}
              alt={activeItem.alt}
              referrerPolicy="no-referrer"
              className="max-h-full max-w-full object-contain select-none"
            />

            <button
              type="button"
              onClick={handleNext}
              aria-label="Kita nuotrauka"
              className="absolute right-3 sm:right-6 z-10 inline-flex items-center justify-center w-11 h-11 bg-[#181716]/75 border border-[#FAF7F1]/25 text-[#FAF7F1] hover:border-[#B89B6A] hover:text-[#B89B6A] transition-colors"
            >
              <ChevronRight className="w-5 h-5" strokeWidth={1.4} />
            </button>
          </div>

          {/* Caption Bar */}
          <div className="px-5 sm:px-8 py-5 border-t border-[#FAF7F1]/12 shrink-0">
            <div className="mx-auto max-w-[900px] flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 text-center sm:text-left">
              <h3 className="font-serif text-[24px] leading-tight text-[#FAF7F1]">
                {activeItem.title}
              </h3>
              <p className="text-[13px] text-[#FAF7F1]/75">{activeItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
