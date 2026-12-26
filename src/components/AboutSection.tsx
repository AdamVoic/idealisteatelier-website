import { ABOUT_CONTENT } from '../data/content';
import { EditorialImage } from './EditorialImage';

export function AboutSection() {
  return (
    <section id="apie" className="bg-[#F1E9DD] linen-texture py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Editorial Photograph */}
          <div className="lg:col-span-5">
            <EditorialImage
              src={ABOUT_CONTENT.imageSrc}
              alt={ABOUT_CONTENT.imageAlt}
              objectPosition="center 20%"
              className="aspect-[3/4] lg:aspect-auto lg:h-full w-full min-h-[380px]"
              fallbackTitle="Apie IDEALISTE ATELIER"
            />
          </div>

          {/* Copy & Values */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-10 lg:py-4">
            <div className="space-y-6">
              <p className="text-[11.5px] font-medium uppercase tracking-[0.24em] text-[#8C7041] flex items-center gap-3">
                <span className="inline-block w-8 h-px bg-[#B89B6A]" aria-hidden="true" />
                <span>{ABOUT_CONTENT.eyebrow}</span>
              </p>

              <h2
                className="font-serif font-normal text-[#181716] leading-[1.08]"
                style={{ fontSize: 'clamp(2.15rem, 3.6vw, 3.3rem)' }}
              >
                {ABOUT_CONTENT.heading}
              </h2>

              <p className="text-[16px] sm:text-[17px] leading-[1.74] text-[#2B2724] max-w-[58ch]">
                {ABOUT_CONTENT.paragraph}
              </p>

              <p className="text-[15px] leading-[1.72] text-[#63564B] max-w-[58ch]">
                {ABOUT_CONTENT.secondaryParagraph}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-7 pt-8 border-t border-[#181716]/14">
              {ABOUT_CONTENT.values.map((value, idx) => (
                <div key={value.title} className="space-y-1.5">
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-[11px] tracking-[0.18em] text-[#8C7041] tabular-nums">
                      0{idx + 1}
                    </span>
                    <h3 className="font-serif text-[23px] leading-tight text-[#181716]">
                      {value.title}
                    </h3>
                  </div>
                  <p className="text-[14px] leading-[1.65] text-[#63564B] pl-7">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
