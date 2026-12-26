import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ATELIER_SERVICES, type AtelierService } from '../data/services';
import { EditorialImage } from './EditorialImage';
import { ServiceModal } from './ServiceModal';
import { TailoringMotif } from './TailoringMotif';

interface ServicesSectionProps {
  onRequestServiceInquiry: (serviceTitle: string) => void;
}

export function ServicesSection({ onRequestServiceInquiry }: ServicesSectionProps) {
  const [activeService, setActiveService] = useState<AtelierService | null>(null);

  const featuredServices = ATELIER_SERVICES.filter((service) => service.featured);
  const ledgerServices = ATELIER_SERVICES.filter((service) => !service.featured);

  const handleInquirySelect = (service: AtelierService) => {
    setActiveService(null);
    onRequestServiceInquiry(service.title);
  };

  return (
    <section id="paslaugos" className="bg-[#FAF7F1] py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 sm:pb-14 border-b border-[#181716]/12">
          <div className="max-w-[640px]">
            <p className="text-[11.5px] font-medium uppercase tracking-[0.24em] text-[#8C7041] mb-3.5">
              Paslaugų spektras
            </p>
            <h2
              className="font-serif font-normal text-[#181716] leading-[1.08]"
              style={{ fontSize: 'clamp(2.15rem, 3.6vw, 3.25rem)' }}
            >
              Mūsų paslaugos
            </h2>
          </div>
          <p className="text-[15px] leading-[1.68] text-[#63564B] max-w-[42ch]">
            Nuo kasdienių drabužių pataisymų iki individualių siuvimo sprendimų. Kiekvieno darbo galimybes įvertiname individualiai.
          </p>
        </div>

        {/* Tier 1: Marquee editorial photo service cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 lg:gap-x-10 gap-y-12 lg:gap-y-16 pt-12 sm:pt-14">
          {featuredServices.map((service) => (
            <article key={service.id} className="group flex flex-col">
              <button
                type="button"
                onClick={() => setActiveService(service)}
                aria-label={`Plačiau apie paslaugą: ${service.title}`}
                className="text-left block w-full overflow-hidden focus-visible:outline-offset-4"
              >
                <EditorialImage
                  src={service.image || ''}
                  alt={service.imageAlt || service.title}
                  objectPosition={service.imageObjectPosition}
                  className="aspect-[4/3] w-full"
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  fallbackTitle={service.title}
                />
              </button>

              <div className="pt-5 sm:pt-6 flex-1 flex flex-col justify-between gap-4 border-b border-[#B89B6A]/35 pb-6">
                <div className="space-y-2.5">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-[27px] sm:text-[30px] leading-[1.15] text-[#181716] group-hover:text-[#8C7041] transition-colors">
                      {service.title}
                    </h3>
                    <span className="text-[12px] tracking-[0.2em] text-[#63564B] tabular-nums shrink-0">
                      {service.index}
                    </span>
                  </div>
                  <p className="text-[14.5px] leading-[1.68] text-[#63564B] max-w-[54ch]">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => setActiveService(service)}
                    className="inline-flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.18em] text-[#181716] hover:text-[#8C7041] transition-colors min-h-[40px]"
                  >
                    <span className="editorial-link">Plačiau</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#B89B6A]" strokeWidth={1.6} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Tier 2: Refined editorial atelier ledger for additional services */}
        <div className="mt-16 sm:mt-20">
          <p className="text-[11.5px] font-medium uppercase tracking-[0.22em] text-[#63564B] mb-6">
            Kitos drabužių priežiūros ir taisymo paslaugos
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-[#181716]/12">
            {ledgerServices.map((service, index) => (
              <article
                key={service.id}
                className={`group flex items-start justify-between gap-5 py-8 sm:py-9 border-b border-[#181716]/12 ${
                  index % 2 === 0 ? 'md:pr-10' : 'md:pl-10 md:border-l md:border-l-[#181716]/12'
                }`}
              >
                <div className="flex items-start gap-5 flex-1 min-w-0">
                  <div className="shrink-0 mt-0.5 hidden sm:block">
                    <TailoringMotif motif={service.motif} className="w-11 h-11" />
                  </div>
                  <div className="space-y-2 min-w-0">
                    <span className="block text-[11px] tracking-[0.2em] text-[#8C7041] tabular-nums">
                      {service.index}
                    </span>
                    <h3 className="font-serif text-[25px] sm:text-[27px] leading-[1.18] text-[#181716] group-hover:text-[#8C7041] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-[14px] leading-[1.65] text-[#63564B] max-w-[44ch]">
                      {service.shortDescription}
                    </p>
                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => setActiveService(service)}
                        className="inline-flex items-center gap-1.5 text-[11.5px] font-medium uppercase tracking-[0.18em] text-[#181716] hover:text-[#8C7041] transition-colors min-h-[40px]"
                      >
                        <span className="editorial-link">Plačiau</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#B89B6A]" strokeWidth={1.6} />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <ServiceModal
        service={activeService}
        onClose={() => setActiveService(null)}
        onSelectForInquiry={handleInquirySelect}
      />
    </section>
  );
}
