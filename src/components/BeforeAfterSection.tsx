import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { BEFORE_AFTER_ITEMS } from '../data/content';

/**
 * Optional Before & After comparison slider section.
 * Remains hidden by default until authentic paired atelier photographs
 * are populated in `BEFORE_AFTER_ITEMS` inside `src/data/content.ts`.
 */
export function BeforeAfterSection() {
  const [positions, setPositions] = useState<Record<string, number>>({});

  if (BEFORE_AFTER_ITEMS.length === 0) {
    return null;
  }

  return (
    <section id="pries-ir-po" className="bg-[#FAF7F1] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-[640px] mb-12">
          <p className="text-[11.5px] font-medium uppercase tracking-[0.24em] text-[#8C7041] mb-3.5">
            Palyginimas
          </p>
          <h2
            className="font-serif font-normal text-[#181716] leading-[1.08]"
            style={{ fontSize: 'clamp(2.15rem, 3.6vw, 3.25rem)' }}
          >
            Prieš ir po korekcijos
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {BEFORE_AFTER_ITEMS.map((item) => {
            const position = positions[item.id] ?? 50;
            return (
              <figure key={item.id} className="space-y-4">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#EAE1D4] select-none">
                  <img
                    src={item.afterSrc}
                    alt={item.afterAlt}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div
                    className="absolute inset-0 overflow-hidden"
                    style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
                  >
                    <img
                      src={item.beforeSrc}
                      alt={item.beforeAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Divider handle */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-y-0 w-px bg-[#FAF7F1] shadow-[0_0_8px_rgba(24,23,22,0.45)] pointer-events-none"
                    style={{ left: `${position}%` }}
                  >
                    <span className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-[#181716] border border-[#B89B6A] text-[#FAF7F1] flex items-center justify-center">
                      <MoveHorizontal className="w-4 h-4" strokeWidth={1.5} />
                    </span>
                  </div>

                  <span className="pointer-events-none absolute top-3 left-3 text-[11px] uppercase tracking-[0.16em] text-[#FAF7F1] bg-[#181716]/72 px-2.5 py-1">
                    Prieš
                  </span>
                  <span className="pointer-events-none absolute top-3 right-3 text-[11px] uppercase tracking-[0.16em] text-[#FAF7F1] bg-[#181716]/72 px-2.5 py-1">
                    Po
                  </span>

                  <label htmlFor={`slider-${item.id}`} className="sr-only">
                    Palyginti {item.title} prieš ir po
                  </label>
                  <input
                    id={`slider-${item.id}`}
                    type="range"
                    min={0}
                    max={100}
                    value={position}
                    onChange={(event) =>
                      setPositions((prev) => ({
                        ...prev,
                        [item.id]: Number(event.target.value),
                      }))
                    }
                    className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
                  />
                </div>

                <figcaption className="space-y-1">
                  <h3 className="font-serif text-[25px] text-[#181716]">{item.title}</h3>
                  <p className="text-[14px] text-[#63564B] leading-relaxed">{item.description}</p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
