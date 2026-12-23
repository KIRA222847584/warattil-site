import React from 'react';
import { Lang, Translations } from '../data/translations';
import { IslamicDivider } from './IslamicOrnaments';
import { ScrollReveal, TiltGlowCard } from './CreativePrimitives';

interface HowItWorksSectionProps {
  lang: Lang;
  t: Translations;
}

export const HowItWorksSection: React.FC<HowItWorksSectionProps> = ({ lang, t }) => {
  const isAr = lang === 'ar';

  return (
    <section
      id="how-it-works"
      className="relative border-b border-[#0A5C49]/12 bg-[#FAF7F0] py-20 transition-colors duration-500 dark:border-[#D4AF63]/14 dark:bg-[#04110F] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <p className="mb-2.5 text-sm font-semibold text-[#B8892D] dark:text-[#D4AF63]">
              {t.howItWorks.kicker}
            </p>
            <h2
              className={`mb-4 font-bold text-[#0A3A2F] [text-wrap:balance] dark:text-[#FAF5E8] ${
                isAr
                  ? 'font-display-ar text-3xl leading-snug sm:text-4xl lg:text-5xl'
                  : 'font-display-en text-3xl leading-tight sm:text-4xl lg:text-5xl'
              }`}
            >
              {t.howItWorks.heading}
            </h2>
            <IslamicDivider className="my-5" />
            <p className="text-base leading-relaxed text-[#37524B] dark:text-[#C2D1CA] sm:text-lg">
              {t.howItWorks.subheading}
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.howItWorks.steps.map((step, idx) => (
            <ScrollReveal key={step.number} delayMs={idx * 70}>
              <TiltGlowCard className="h-full rounded-2xl p-6 sm:p-7">
                <div>
                  <div className="mb-5 flex items-center justify-between border-b border-[#0A5C49]/12 pb-4 dark:border-[#D4AF63]/16">
                    <span
                      className={`tabular-nums text-3xl font-bold text-[#0A5C49] dark:text-[#EBD08E] ${
                        isAr ? 'font-display-ar' : 'font-display-en'
                      }`}
                    >
                      {step.number}
                    </span>
                    <span
                      className="h-px w-10 bg-[#B8892D]/55 dark:bg-[#D4AF63]/45"
                      aria-hidden="true"
                    />
                  </div>

                  <h3
                    className={`mb-3 text-xl font-bold text-[#0A3A2F] dark:text-[#FAF5E8] ${
                      isAr ? 'font-display-ar text-2xl' : 'font-display-en text-2xl'
                    }`}
                  >
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#37524B] dark:text-[#B7C2BC]">
                    {step.description}
                  </p>
                </div>
              </TiltGlowCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
