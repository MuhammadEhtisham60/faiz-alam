import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { faqItems } from '../data/servicesData';

export default function FAQSection({ theme = 'light' }) {
  const [openIndex, setOpenIndex] = useState(0);
  const isLight = theme === 'light';

  return (
    <section
      className={
        isLight
          ? 'bg-[#eae0d5] text-[#22333b] py-16 sm:py-24 lg:py-28 border-t border-[#22333b]/15'
          : 'bg-[#22333b] text-[#eae0d5] py-16 sm:py-24 lg:py-28 border-t border-[#c6ac8f]/20'
      }
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Frequently Asked Questions"
              title="Clarity Before Every Engagement."
              description="Answers to common questions regarding consultations, service scope, regulatory eligibility, and client confidentiality."
              theme={theme}
            />
          </div>

          <div
            data-reveal-stagger
            className={`lg:col-span-7 border-t ${
              isLight ? 'border-[#22333b]/20' : 'border-[#c6ac8f]/20'
            }`}
          >
            {faqItems.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.question}
                  data-reveal-item
                  className={`border-b ${
                    isLight ? 'border-[#22333b]/20' : 'border-[#c6ac8f]/20'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-6 flex items-start justify-between gap-6 text-left cursor-pointer group"
                  >
                    <span
                      className={`font-serif text-lg sm:text-xl leading-snug transition-colors ${
                        isLight
                          ? 'text-[#22333b] group-hover:text-[#5e503f]'
                          : 'text-[#eae0d5] group-hover:text-[#c6ac8f]'
                      }`}
                    >
                      {item.question}
                    </span>
                    <span
                      className={`mt-1 shrink-0 w-7 h-7 border flex items-center justify-center transition-colors ${
                        isLight
                          ? 'border-[#22333b]/30 text-[#22333b]'
                          : 'border-[#c6ac8f]/35 text-[#c6ac8f]'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5" strokeWidth={1.75} />
                      ) : (
                        <Plus className="w-3.5 h-3.5" strokeWidth={1.75} />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pb-6 pr-10">
                      <p
                        className={`text-sm sm:text-base leading-relaxed ${
                          isLight ? 'text-[#22333b]/80' : 'text-[#eae0d5]/75'
                        }`}
                      >
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
