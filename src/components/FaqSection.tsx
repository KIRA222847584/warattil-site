import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Lang, Translations } from '../data/translations';
import { IslamicDivider } from './IslamicOrnaments';
import { ScrollReveal } from './CreativePrimitives';

interface FaqSectionProps {
  lang: Lang;
  t: Translations;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ lang, t }) => {
  const isAr = lang === 'ar';
  const [openId, setOpenId] = useState<string | null>(t.faq.items[0]?.id ?? null);

  return (
    <section
      id="faq"
      className="relative border-b border-[#0A5C49]/12 bg-[#FAF7F0] py-20 transition-colors duration-500 dark:border-[#D4AF63]/14 dark:bg-[#04110F] sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-2.5 text-sm font-semibold text-[#B8892D] dark:text-[#D4AF63]">
              {t.faq.kicker}
            </p>
            <h2
              className={`mb-4 font-bold text-[#0A3A2F] [text-wrap:balance] dark:text-[#FAF5E8] ${
                isAr
                  ? 'font-display-ar text-3xl leading-snug sm:text-4xl lg:text-5xl'
                  : 'font-display-en text-3xl leading-tight sm:text-4xl lg:text-5xl'
              }`}
            >
              {t.faq.heading}
            </h2>
            <IslamicDivider className="my-5" />
            <p className="text-base leading-relaxed text-[#37524B] dark:text-[#C2D1CA]">
              {t.faq.subheading}
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delayMs={70}>
          <div className="glass-card divide-y divide-[#0A5C49]/12 overflow-hidden rounded-2xl dark:divide-[#D4AF63]/16">
            {t.faq.items.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex min-h-[60px] w-full items-center justify-between gap-4 px-5 py-5 text-start transition-colors hover:bg-[#0A5C49]/5 dark:hover:bg-[#0B2621]/55 sm:px-7 cursor-pointer"
                  >
                    <span className="text-base font-bold text-[#0F2923] dark:text-[#FAF5E8] sm:text-lg">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#B8892D] transition-transform duration-200 dark:text-[#D4AF63] ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-6 pt-1 sm:px-7">
                      <p className="max-w-3xl text-sm leading-relaxed text-[#37524B] dark:text-[#C4D0C9] sm:text-base">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
