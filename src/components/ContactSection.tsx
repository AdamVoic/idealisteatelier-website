import { Clock, ExternalLink, MapPin, Navigation, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

export function ContactSection() {
  return (
    <section id="kontaktai" className="bg-[#181716] text-[#FAF7F1] py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Contact Details */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div className="space-y-6">
              <p className="text-[11.5px] font-medium uppercase tracking-[0.26em] text-[#B89B6A] flex items-center gap-3">
                <span className="inline-block w-8 h-px bg-[#B89B6A]" aria-hidden="true" />
                <span>Kontaktai</span>
              </p>

              <h2
                className="font-serif font-normal text-[#FAF7F1] leading-[1.08]"
                style={{ fontSize: 'clamp(2.2rem, 3.6vw, 3.3rem)' }}
              >
                {BUSINESS_INFO.brandName}
              </h2>

              <div className="space-y-6 pt-3">
                <div className="flex items-start gap-4">
                  <MapPin className="w-4 h-4 text-[#B89B6A] shrink-0 mt-1.5" strokeWidth={1.5} />
                  <div>
                    <p className="text-[11.5px] uppercase tracking-[0.18em] text-[#B89B6A] mb-1">
                      Adresas
                    </p>
                    <p className="text-[17px] text-[#FAF7F1]">{BUSINESS_INFO.shortAddress}</p>
                    <p className="text-[13.5px] text-[#FAF7F1]/68 mt-0.5">
                      {BUSINESS_INFO.postalCode}, {BUSINESS_INFO.country}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="w-4 h-4 text-[#B89B6A] shrink-0 mt-1.5" strokeWidth={1.5} />
                  <div>
                    <p className="text-[11.5px] uppercase tracking-[0.18em] text-[#B89B6A] mb-1">
                      Telefonas
                    </p>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="font-serif text-[28px] leading-tight text-[#FAF7F1] hover:text-[#E6D5B8] transition-colors tabular-nums"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="w-4 h-4 text-[#B89B6A] shrink-0 mt-1.5" strokeWidth={1.5} />
                  <div className="w-full max-w-[360px]">
                    <p className="text-[11.5px] uppercase tracking-[0.18em] text-[#B89B6A] mb-2">
                      Darbo laikas
                    </p>
                    <dl className="space-y-2 text-[14.5px]">
                      {BUSINESS_INFO.openingHours.map((row) => (
                        <div
                          key={row.daysShort}
                          className="flex items-baseline justify-between gap-4 pb-2 border-b border-[#FAF7F1]/10 last:border-b-0"
                        >
                          <dt className="font-medium text-[#FAF7F1] shrink-0">{row.daysShort}</dt>
                          <dd className={`text-right tabular-nums ${row.isClosed ? 'text-[#FAF7F1]/60' : 'text-[#FAF7F1]/88'}`}>
                            {row.hours}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
              <a
                href={BUSINESS_INFO.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#B89B6A] text-[#181716] text-[12px] font-semibold uppercase tracking-[0.16em] hover:bg-[#C9AE7E] transition-colors min-h-[48px]"
              >
                <Navigation className="w-4 h-4" strokeWidth={1.6} />
                <span>Gauti maršrutą</span>
              </a>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 border border-[#FAF7F1]/35 text-[#FAF7F1] text-[12px] font-medium uppercase tracking-[0.16em] hover:border-[#B89B6A] hover:text-[#E6D5B8] transition-colors min-h-[48px]"
              >
                <Phone className="w-4 h-4" strokeWidth={1.5} />
                <span>Skambinti</span>
              </a>
            </div>
          </div>

          {/* Lightweight Map Preview */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative flex-1 min-h-[340px] sm:min-h-[420px] border border-[#B89B6A]/30 bg-[#23211F] overflow-hidden">
              <iframe
                title="IDEALISTE ATELIER vieta žemėlapyje — I. Kanto g. 18, Kaunas"
                src={BUSINESS_INFO.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[340px] sm:min-h-[420px] grayscale-[45%] contrast-[1.02] brightness-[0.94] border-0"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 text-[13px] text-[#FAF7F1]/72">
              <span>{BUSINESS_INFO.fullAddress}</span>
              <a
                href={BUSINESS_INFO.googleMapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#E6D5B8] hover:text-[#FAF7F1] transition-colors"
              >
                <span>Atidaryti Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
