import { useEffect, useRef } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import type { AtelierService } from '../data/services';
import { useLockBodyScroll } from '../hooks/useLockBodyScroll';
import { EditorialImage } from './EditorialImage';
import { TailoringMotif } from './TailoringMotif';

interface ServiceModalProps {
  service: AtelierService | null;
  onClose: () => void;
  onSelectForInquiry: (service: AtelierService) => void;
}

export function ServiceModal({ service, onClose, onSelectForInquiry }: ServiceModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useLockBodyScroll(Boolean(service));

  useEffect(() => {
    if (!service) {
      return;
    }

    const previousFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      previousFocused?.focus();
    };
  }, [service, onClose]);

  if (!service) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
    >
      <div
        className="absolute inset-0 bg-[#181716]/72 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[820px] max-h-[90svh] bg-[#FAF7F1] border border-[#B89B6A]/45 overflow-hidden flex flex-col">
        {/* Header bar */}
        <div className="flex items-center justify-between px-6 sm:px-8 py-4 border-b border-[#181716]/10 bg-[#FAF7F1]">
          <span className="text-[11.5px] font-medium uppercase tracking-[0.22em] text-[#63564B] tabular-nums">
            Paslauga {service.index} · IDEALISTE ATELIER
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Uždaryti paslaugos aprašymą"
            className="inline-flex items-center justify-center w-10 h-10 text-[#181716] hover:text-[#8C7041] border border-transparent hover:border-[#B89B6A]/50 transition-colors"
          >
            <X className="w-5 h-5" strokeWidth={1.4} />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto px-6 sm:px-8 py-7 sm:py-9 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start">
            <div className={service.image ? 'md:col-span-7 space-y-4' : 'md:col-span-12 space-y-4'}>
              <h2
                id="service-modal-title"
                className="font-serif text-[32px] sm:text-[38px] leading-[1.1] text-[#181716]"
              >
                {service.title}
              </h2>
              <div className="w-12 h-px bg-[#B89B6A]" aria-hidden="true" />
              <p className="text-[15px] leading-[1.72] text-[#3B3530]">{service.fullDescription}</p>
              {service.availabilityNote && (
                <p className="text-[13.5px] leading-[1.6] text-[#63564B] pt-1">
                  {service.availabilityNote}
                </p>
              )}
            </div>

            {service.image && (
              <div className="md:col-span-5">
                <EditorialImage
                  src={service.image}
                  alt={service.imageAlt || service.title}
                  objectPosition={service.imageObjectPosition}
                  className="aspect-[4/3] md:aspect-[3/4] w-full"
                  fallbackTitle={service.title}
                />
              </div>
            )}

            {!service.image && (
              <div className="md:col-span-12 flex items-center gap-4 py-4 px-5 bg-[#F1E9DD]/65 border border-[#181716]/8">
                <TailoringMotif motif={service.motif} className="w-11 h-11 shrink-0" />
                <p className="text-[13.5px] text-[#63564B] leading-relaxed">
                  Kaina ir galimas atlikimo terminas aptariami individualiai apžiūrėjus drabužį ateljė ({BUSINESS_INFO.shortAddress}).
                </p>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-[#181716]/10">
            <div>
              <h3 className="font-serif text-[22px] text-[#181716] mb-4">
                Tinkamų darbų pavyzdžiai
              </h3>
              <ul className="space-y-3">
                {service.examples.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[14px] leading-[1.6] text-[#3B3530]">
                    <Check className="w-4 h-4 text-[#B89B6A] shrink-0 mt-1" strokeWidth={1.6} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-serif text-[22px] text-[#181716] mb-4">
                Ką atsinešti į ateljė
              </h3>
              <ul className="space-y-3">
                {service.whatToBring.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[14px] leading-[1.6] text-[#3B3530]">
                    <span
                      className="w-1.5 h-1.5 mt-2 bg-[#B89B6A] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t border-[#181716]/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-[13px] leading-relaxed text-[#63564B] max-w-[38ch]">
              Tiksli darbų apimtis, kaina ir terminas suderinami apžiūros metu arba paskambinus telefonu{' '}
              <a
                href={BUSINESS_INFO.phoneHref}
                className="text-[#181716] underline underline-offset-4 decoration-[#B89B6A]"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={() => onSelectForInquiry(service)}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#181716] text-[#FAF7F1] text-[12px] font-medium uppercase tracking-[0.16em] hover:bg-[#2F2B27] transition-colors whitespace-nowrap min-h-[46px]"
            >
              <span>Susisiekti dėl paslaugos</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
