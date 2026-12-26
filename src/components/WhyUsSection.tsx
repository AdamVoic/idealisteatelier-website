import { WHY_US_ITEMS } from '../data/content';

export function WhyUsSection() {
  return (
    <section className="bg-[#FFFFFF] border-y border-[#181716]/8 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-[640px] mb-12 sm:mb-14">
          <p className="text-[11.5px] font-medium uppercase tracking-[0.24em] text-[#8C7041] mb-3.5">
            Požiūris į darbą
          </p>
          <h2
            className="font-serif font-normal text-[#181716] leading-[1.08]"
            style={{ fontSize: 'clamp(2.05rem, 3.4vw, 3.1rem)' }}
          >
            Kodėl verta rinktis IDEALISTE ATELIER?
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#181716]/12">
          {WHY_US_ITEMS.map((item, idx) => (
            <div
              key={item.index}
              className={`py-8 sm:py-10 border-b border-[#181716]/12 lg:border-b-0 ${
                idx > 0 ? 'lg:border-l lg:border-l-[#181716]/12 lg:pl-8' : ''
              } ${idx < WHY_US_ITEMS.length - 1 ? 'lg:pr-8' : ''} ${
                idx % 2 === 1 ? 'sm:pl-8 sm:border-l sm:border-l-[#181716]/12 lg:border-l-[#181716]/12' : 'sm:pr-8'
              }`}
            >
              <span className="block font-serif text-[32px] leading-none text-[#B89B6A] tabular-nums mb-5">
                {item.index}
              </span>
              <h3 className="font-serif text-[25px] leading-[1.2] text-[#181716] mb-3">
                {item.title}
              </h3>
              <p className="text-[14px] leading-[1.7] text-[#63564B]">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
