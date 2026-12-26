import { CRAFTSMANSHIP_CONTENT } from '../data/content';
import { EditorialImage } from './EditorialImage';

export function CraftsmanshipSection() {
  return (
    <section className="bg-[#FAF7F1] py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-[700px] mb-12 sm:mb-16">
          <p className="text-[11.5px] font-medium uppercase tracking-[0.24em] text-[#8C7041] mb-3.5">
            {CRAFTSMANSHIP_CONTENT.eyebrow}
          </p>
          <h2
            className="font-serif font-normal text-[#181716] leading-[1.08] mb-5"
            style={{ fontSize: 'clamp(2.15rem, 3.6vw, 3.25rem)' }}
          >
            {CRAFTSMANSHIP_CONTENT.heading}
          </h2>
          <p className="text-[15.5px] leading-[1.72] text-[#63564B] max-w-[58ch]">
            {CRAFTSMANSHIP_CONTENT.lead}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {CRAFTSMANSHIP_CONTENT.items.map((item) => (
            <figure key={item.id} className="flex flex-col">
              <EditorialImage
                src={item.src}
                alt={item.alt}
                objectPosition="center center"
                className="aspect-[4/3] md:aspect-[4/5] w-full"
                fallbackTitle={item.title}
              />
              <figcaption className="pt-5 border-t border-[#B89B6A]/55 mt-5 space-y-2">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-[26px] leading-tight text-[#181716]">
                    {item.title}
                  </h3>
                  <span className="text-[11.5px] tracking-[0.2em] text-[#8C7041] tabular-nums">
                    {item.index}
                  </span>
                </div>
                <p className="text-[14px] leading-[1.68] text-[#63564B]">{item.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
