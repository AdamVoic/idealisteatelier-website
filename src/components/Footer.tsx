import { BUSINESS_INFO, NAV_ITEMS } from '../data/business';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#181716] text-[#FAF7F1] pb-20 lg:pb-0">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Fine champagne-gold divider */}
        <div className="h-px bg-[#B89B6A]/45" aria-hidden="true" />

        <div className="py-14 sm:py-16 grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          <div className="md:col-span-5 space-y-5">
            <a href="#pradzia" aria-label="IDEALISTE ATELIER — Į pradžią">
              <BrandLogo variant="light" />
            </a>
            <p className="text-[14px] leading-[1.7] text-[#FAF7F1]/72 max-w-[38ch]">
              Drabužių taisymo ir individualaus siuvimo ateljė Kauno centre. Kruopštus pritaikymas ir dėmesys kiekvienai detalei.
            </p>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h3 className="text-[11.5px] font-sans font-medium uppercase tracking-[0.22em] text-[#B89B6A]">
              Navigacija
            </h3>
            <ul className="space-y-2.5 text-[14px]">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[#FAF7F1]/78 hover:text-[#E6D5B8] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h3 className="text-[11.5px] font-sans font-medium uppercase tracking-[0.22em] text-[#B89B6A]">
              Kontaktai ir darbo laikas
            </h3>
            <div className="space-y-2 text-[14px] text-[#FAF7F1]/82">
              <p>{BUSINESS_INFO.fullAddress}</p>
              <p>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="hover:text-[#E6D5B8] transition-colors tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </p>
            </div>
            <div className="pt-2 space-y-1 text-[13.5px] text-[#FAF7F1]/68">
              {BUSINESS_INFO.openingHours.map((row) => (
                <p key={row.daysShort}>
                  <span className="text-[#FAF7F1]/88">{row.daysShort}</span> · {row.hours}
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="py-6 border-t border-[#FAF7F1]/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12.5px] text-[#FAF7F1]/60">
          <p>
            © {currentYear} {BUSINESS_INFO.brandName}. Visos teisės saugomos.
          </p>
          <p>{BUSINESS_INFO.shortAddress}</p>
        </div>
      </div>
    </footer>
  );
}
