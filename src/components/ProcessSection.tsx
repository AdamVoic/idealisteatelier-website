import { CheckCircle2, ClipboardList, MessageCircle, Scissors } from 'lucide-react';
import { PROCESS_STEPS } from '../data/content';

const STEP_ICONS = [MessageCircle, Scissors, ClipboardList, CheckCircle2] as const;

export function ProcessSection() {
  return (
    <section className="bg-[#FAF7F1] py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 sm:mb-16">
          <div className="max-w-[640px]">
            <p className="text-[11.5px] font-medium uppercase tracking-[0.24em] text-[#8C7041] mb-3.5">
              Paprasta eiga
            </p>
            <h2
              className="font-serif font-normal text-[#181716] leading-[1.08]"
              style={{ fontSize: 'clamp(2.15rem, 3.6vw, 3.25rem)' }}
            >
              Kaip vyksta drabužio taisymas?
            </h2>
          </div>
          <p className="text-[14.5px] leading-[1.68] text-[#63564B] max-w-[40ch]">
            Nuo pirmo pokalbio iki atsiimamo drabužio — kiekvienas žingsnis aiškus ir suderintas iš anksto.
          </p>
        </div>

        <ol className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Connecting champagne-gold line on desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[26px] left-[2.5%] right-[2.5%] h-px bg-[#B89B6A]/45"
          />

          {PROCESS_STEPS.map((step, index) => {
            const Icon = STEP_ICONS[index] || Scissors;
            return (
              <li key={step.number} className="relative flex flex-col">
                <div className="flex items-center gap-4 mb-6 relative z-10">
                  <span className="inline-flex items-center justify-center w-[52px] h-[52px] bg-[#FAF7F1] border border-[#B89B6A] text-[#181716] shrink-0">
                    <Icon className="w-[18px] h-[18px] text-[#8C7041]" strokeWidth={1.35} />
                  </span>
                  <span className="font-serif text-[34px] leading-none text-[#181716] tabular-nums bg-[#FAF7F1] pr-3">
                    {step.number}
                  </span>
                </div>

                <h3 className="font-serif text-[26px] leading-[1.18] text-[#181716] mb-3">
                  {step.title}
                </h3>
                <p className="text-[14.5px] leading-[1.68] text-[#63564B] max-w-[34ch]">
                  {step.description}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
