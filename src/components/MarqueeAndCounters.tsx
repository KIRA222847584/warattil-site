import React, { useEffect, useRef, useState } from 'react';
import { CounterStat, Lang, Translations } from '../data/translations';
import { RubElHizbMark } from './IslamicOrnaments';

interface MarqueeAndCountersProps {
  lang: Lang;
  t: Translations;
}

const AnimatedNumber: React.FC<{
  target: number;
  suffix: string;
  lang: Lang;
  start: boolean;
}> = ({ target, suffix, lang, start }) => {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!start) return;
    const duration = 1200;
    const startTime = performance.now();
    let frameId = 0;

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [start, target]);

  const formatted = lang === 'ar' ? val.toLocaleString('ar-EG') : val.toLocaleString('en-US');

  return (
    <span className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  );
};

export const MarqueeAndCounters: React.FC<MarqueeAndCountersProps> = ({ lang, t }) => {
  const isAr = lang === 'ar';
  const statsRef = useRef<HTMLDivElement | null>(null);
  const [countersStarted, setCountersStarted] = useState(false);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setCountersStarted(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setCountersStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const repeatedItems = [...t.marqueeItems, ...t.marqueeItems];

  return (
    <div className="border-b border-[#0A5C49]/12 bg-[#F3EDE0]/80 transition-colors duration-400 dark:border-[#D4AF63]/14 dark:bg-[#051513]">
      {/* Infinite Feature Marquee Strip */}
      <div
        dir="ltr"
        className="marquee-wrapper relative overflow-hidden border-b border-[#0A5C49]/10 py-4 dark:border-[#D4AF63]/12"
      >
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#F3EDE0] to-transparent dark:from-[#051513]" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#F3EDE0] to-transparent dark:from-[#051513]" />

        <div className="marquee-track items-center gap-8">
          {repeatedItems.map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              dir={isAr ? 'rtl' : 'ltr'}
              className="flex items-center gap-8 whitespace-nowrap"
            >
              <span className="text-sm font-semibold tracking-wide text-[#0F3D33] dark:text-[#E6D4AA]">
                {item}
              </span>
              <RubElHizbMark className="h-3.5 w-3.5 shrink-0 text-[#B8892D] dark:text-[#D4AF63]" />
            </div>
          ))}
        </div>
      </div>

      {/* Animated Counters Band */}
      <div ref={statsRef} className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
          {t.counters.map((stat: CounterStat) => (
            <div
              key={stat.id}
              className="glass-card rounded-2xl px-5 py-6 text-center"
            >
              <p
                className={`mb-1.5 text-3xl font-bold text-[#0A5C49] dark:text-[#EBD08E] sm:text-4xl ${
                  isAr ? 'font-display-ar' : 'font-display-en'
                }`}
              >
                <AnimatedNumber
                  target={stat.value}
                  suffix={stat.suffix}
                  lang={lang}
                  start={countersStarted}
                />
              </p>
              <p className="text-sm font-bold text-[#0F2923] dark:text-[#F6F1E7]">{stat.label}</p>
              <p className="mt-1 text-xs text-[#5A726B] dark:text-[#93ABA0]">{stat.sublabel}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
