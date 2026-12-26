import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/content';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section id="duk" className="bg-[#FAF7F1] py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1040px] px-5 sm:px-8 lg:px-12">
        <div className="text-center max-w-[640px] mx-auto mb-12 sm:mb-16">
          <p className="text-[11.5px] font-medium uppercase tracking-[0.24em] text-[#8C7041] mb-3.5">
            Naudinga informacija
          </p>
          <h2
            className="font-serif font-normal text-[#181716] leading-[1.08]"
            style={{ fontSize: 'clamp(2.1rem, 3.5vw, 3.2rem)' }}
          >
            Dažniausiai užduodami klausimai
          </h2>
        </div>

        <div className="border-t border-[#181716]/14">
          {FAQ_ITEMS.map((item) => {
            const isExpanded = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-trigger-${item.id}`;

            return (
              <div key={item.id} className="border-b border-[#181716]/14">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="w-full py-6 sm:py-7 flex items-center justify-between gap-6 text-left group min-h-[56px]"
                  >
                    <span className="font-serif text-[23px] sm:text-[26px] leading-[1.22] text-[#181716] group-hover:text-[#8C7041] transition-colors">
                      {item.question}
                    </span>
                    <span
                      className="inline-flex items-center justify-center w-9 h-9 border border-[#B89B6A]/55 text-[#8C7041] shrink-0"
                      aria-hidden="true"
                    >
                      {isExpanded ? (
                        <Minus className="w-4 h-4" strokeWidth={1.5} />
                      ) : (
                        <Plus className="w-4 h-4" strokeWidth={1.5} />
                      )}
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isExpanded}
                  className="pb-7 pr-0 sm:pr-14"
                >
                  <p className="text-[15px] leading-[1.72] text-[#63564B] max-w-[66ch]">
                    {item.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
