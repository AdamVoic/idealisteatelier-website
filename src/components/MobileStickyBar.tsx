import { MessageSquare, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

export function MobileStickyBar() {
  return (
    <div
      className="fixed bottom-0 inset-x-0 z-30 lg:hidden bg-[#181716]/96 backdrop-blur-md border-t border-[#B89B6A]/40 px-4 py-2.5"
      role="region"
      aria-label="Greiti kontaktai"
    >
      <div className="grid grid-cols-2 gap-3 max-w-[520px] mx-auto">
        <a
          href={BUSINESS_INFO.phoneHref}
          className="inline-flex items-center justify-center gap-2 py-2.5 px-3 border border-[#FAF7F1]/35 text-[#FAF7F1] text-[11.5px] font-medium uppercase tracking-[0.14em] hover:border-[#B89B6A] transition-colors min-h-[42px] whitespace-nowrap"
        >
          <Phone className="w-3.5 h-3.5 text-[#B89B6A]" strokeWidth={1.6} />
          <span>Skambinti</span>
        </a>
        <a
          href="#uzklausa"
          className="inline-flex items-center justify-center gap-2 py-2.5 px-3 bg-[#B89B6A] text-[#181716] text-[11.5px] font-semibold uppercase tracking-[0.14em] hover:bg-[#C9AE7E] transition-colors min-h-[42px] whitespace-nowrap"
        >
          <MessageSquare className="w-3.5 h-3.5" strokeWidth={1.6} />
          <span>Susisiekti</span>
        </a>
      </div>
    </div>
  );
}
