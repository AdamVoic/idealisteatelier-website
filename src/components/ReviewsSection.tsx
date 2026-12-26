import { ArrowUpRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

export function ReviewsSection() {
  return (
    <section className="bg-[#FAF7F1] border-b border-[#181716]/10 py-20 sm:py-24">
      <div className="mx-auto max-w-[1000px] px-5 sm:px-8 lg:px-12 text-center">
        <p className="text-[11.5px] font-medium uppercase tracking-[0.24em] text-[#8C7041] mb-4">
          Klientų patirtis
        </p>
        <h2
          className="font-serif font-normal text-[#181716] leading-[1.08] mb-5"
          style={{ fontSize: 'clamp(2.1rem, 3.4vw, 3.1rem)' }}
        >
          Klientų atsiliepimai
        </h2>
        <div className="w-12 h-px bg-[#B89B6A] mx-auto mb-6" aria-hidden="true" />
        <p className="text-[15.5px] leading-[1.72] text-[#63564B] max-w-[56ch] mx-auto mb-9">
          Tikrus klientų įspūdžius ir patirtį apie {BUSINESS_INFO.brandName} darbą galite peržiūrėti viešame Google žemėlapių profilyje.
        </p>

        <a
          href={BUSINESS_INFO.googleReviewsSearchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-7 py-4 border border-[#181716] text-[#181716] text-[12px] font-medium uppercase tracking-[0.16em] hover:bg-[#181716] hover:text-[#FAF7F1] transition-colors duration-200 min-h-[48px]"
        >
          <span>Peržiūrėti Google atsiliepimus</span>
          <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
        </a>
      </div>
    </section>
  );
}
