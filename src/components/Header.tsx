import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BUSINESS_INFO, NAV_ITEMS } from '../data/business';
import { useLockBodyScroll } from '../hooks/useLockBodyScroll';
import { BrandLogo } from './BrandLogo';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useLockBodyScroll(isMenuOpen);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMenuOpen]);

  const handleNavClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
          isScrolled
            ? 'bg-[#FAF7F1]/96 backdrop-blur-md border-b border-[#181716]/10'
            : 'bg-[#FAF7F1] border-b border-[#B89B6A]/25'
        }`}
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 h-[68px] md:h-[78px] flex items-center justify-between gap-6">
          <a
            href="#pradzia"
            aria-label="IDEALISTE ATELIER — Pradžia"
            className="shrink-0 focus-visible:outline-offset-4"
          >
            <span className="hidden sm:inline-flex">
              <BrandLogo />
            </span>
            <span className="inline-flex sm:hidden">
              <BrandLogo compact />
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-8 xl:gap-10">
            <nav aria-label="Pagrindinė navigacija" className="flex items-center gap-6 xl:gap-7">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="editorial-link text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#181716]/85 hover:text-[#181716] transition-colors whitespace-nowrap shrink-0 py-1"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <a
              href="#uzklausa"
              className="inline-flex items-center justify-center px-5 py-2.5 bg-[#181716] text-[#FAF7F1] text-[12px] font-medium uppercase tracking-[0.16em] hover:bg-[#2F2B27] transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[40px]"
            >
              Susisiekti
            </a>
          </div>

          <div className="flex lg:hidden items-center gap-3 shrink-0">
            <a
              href="#uzklausa"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 bg-[#181716] text-[#FAF7F1] text-[11.5px] font-medium uppercase tracking-[0.15em] hover:bg-[#2F2B27] transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
            >
              Susisiekti
            </a>
            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Atidaryti meniu"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation-drawer"
              className="inline-flex items-center justify-center w-11 h-11 border border-[#181716]/20 text-[#181716] hover:border-[#B89B6A] transition-colors"
            >
              <Menu className="w-5 h-5" strokeWidth={1.4} />
            </button>
          </div>
        </div>
      </header>

      {/* Accessible Mobile Navigation Drawer */}
      {isMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobilioji navigacija"
          className="fixed inset-0 z-50 lg:hidden flex flex-col bg-[#FAF7F1]"
        >
          <div className="px-5 h-[68px] flex items-center justify-between border-b border-[#B89B6A]/30">
            <a href="#pradzia" onClick={handleNavClick} aria-label="IDEALISTE ATELIER">
              <BrandLogo compact />
            </a>
            <button
              type="button"
              onClick={() => setIsMenuOpen(false)}
              aria-label="Uždaryti meniu"
              className="inline-flex items-center justify-center w-11 h-11 border border-[#181716]/20 text-[#181716] hover:border-[#B89B6A] transition-colors"
            >
              <X className="w-5 h-5" strokeWidth={1.4} />
            </button>
          </div>

          <nav
            aria-label="Mobiliosios navigacijos nuorodos"
            className="flex-1 overflow-y-auto px-6 py-8 flex flex-col justify-between gap-10"
          >
            <ul className="flex flex-col divide-y divide-[#181716]/10 border-b border-[#181716]/10">
              {NAV_ITEMS.map((item, idx) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={handleNavClick}
                    className="flex items-baseline justify-between py-4 text-[#181716] hover:text-[#8C7041] transition-colors"
                  >
                    <span className="font-serif text-[28px] leading-tight">{item.label}</span>
                    <span className="text-[11px] tracking-[0.2em] text-[#63564B] tabular-nums">
                      0{idx + 1}
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="space-y-5">
              <div className="space-y-1.5 text-[14px] text-[#63564B]">
                <p className="text-[#181716] font-medium">{BUSINESS_INFO.shortAddress}</p>
                {BUSINESS_INFO.openingHours.map((row) => (
                  <p key={row.daysShort}>
                    <span className="font-medium text-[#181716]">{row.daysShort}</span> · {row.hours}
                  </p>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 border border-[#181716] text-[#181716] text-[12px] font-medium uppercase tracking-[0.15em] hover:bg-[#181716] hover:text-[#FAF7F1] transition-colors min-h-[48px]"
                >
                  <Phone className="w-4 h-4" strokeWidth={1.5} />
                  {BUSINESS_INFO.phoneDisplay}
                </a>
                <a
                  href="#uzklausa"
                  onClick={handleNavClick}
                  className="inline-flex items-center justify-center px-5 py-3.5 bg-[#181716] text-[#FAF7F1] text-[12px] font-medium uppercase tracking-[0.15em] hover:bg-[#2F2B27] transition-colors min-h-[48px]"
                >
                  Susisiekti
                </a>
              </div>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
