import { ArrowDownRight, MapPin } from 'lucide-react';
import { HERO_CONTENT } from '../data/content';
import { EditorialImage } from './EditorialImage';

export function HeroSection() {
  return (
    <section
      id="pradzia"
      className="relative w-full min-h-[calc(100svh-68px)] md:min-h-[680px] lg:min-h-[760px] flex items-end bg-[#181716] overflow-hidden"
    >
      {/* Full-bleed editorial campaign photograph */}
      <div className="absolute inset-0">
        <EditorialImage
          src={HERO_CONTENT.imageSrc}
          alt={HERO_CONTENT.imageAlt}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          objectPosition="center 45%"
          className="w-full h-full"
        />
        {/* Measured scrim ensuring crisp WCAG AA legibility across viewport sizes */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#181716]/90 via-[#181716]/52 to-[#181716]/20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#181716]/82 via-[#181716]/36 to-transparent"
        />
      </div>

      {/* Editorial Foreground */}
      <div className="relative z-10 w-full mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 pt-28 pb-12 sm:pb-16 lg:pb-20">
        <div className="max-w-[780px]">
          <p className="text-[11.5px] sm:text-[12px] font-medium uppercase tracking-[0.26em] text-[#E6D5B8] mb-5 sm:mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-[#B89B6A]" aria-hidden="true" />
            <span>{HERO_CONTENT.eyebrow}</span>
          </p>

          <h1
            className="font-serif font-normal text-[#FAF7F1] leading-[1.06] tracking-[-0.01em] mb-6"
            style={{ fontSize: 'clamp(2.35rem, 4.9vw, 4.35rem)' }}
          >
            {HERO_CONTENT.headline}
          </h1>

          <p className="text-[15px] sm:text-[16.5px] leading-[1.7] text-[#FAF7F1]/88 max-w-[60ch] font-light mb-9 sm:mb-10">
            {HERO_CONTENT.supportingText}
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
            <a
              href="#uzklausa"
              className="inline-flex items-center justify-center px-7 py-4 bg-[#B89B6A] text-[#181716] text-[12px] font-semibold uppercase tracking-[0.16em] hover:bg-[#C9AE7E] transition-colors duration-200 whitespace-nowrap min-h-[48px]"
            >
              {HERO_CONTENT.primaryCta}
            </a>
            <a
              href="#paslaugos"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 border border-[#FAF7F1]/45 text-[#FAF7F1] text-[12px] font-medium uppercase tracking-[0.16em] hover:border-[#B89B6A] hover:text-[#E6D5B8] transition-colors duration-200 whitespace-nowrap min-h-[48px]"
            >
              <span>{HERO_CONTENT.secondaryCta}</span>
              <ArrowDownRight className="w-4 h-4" strokeWidth={1.5} />
            </a>
          </div>

          <div className="mt-10 sm:mt-12 pt-5 border-t border-[#FAF7F1]/18 flex flex-wrap items-center gap-x-6 gap-y-2 text-[12.5px] tracking-[0.06em] text-[#FAF7F1]/80">
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#B89B6A]" strokeWidth={1.5} />
              {HERO_CONTENT.locationLine}
            </span>
            <span aria-hidden="true" className="hidden sm:inline text-[#B89B6A]/60">
              ·
            </span>
            <span>I–IV 09:00–13:00, 14:00–18:00</span>
            <span aria-hidden="true" className="hidden sm:inline text-[#B89B6A]/60">
              ·
            </span>
            <span>V 09:00–13:00, 14:00–16:00</span>
          </div>
        </div>
      </div>
    </section>
  );
}
