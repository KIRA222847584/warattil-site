import React, { useEffect, useState } from 'react';
import { Download, Mic, RotateCcw, Sparkles, BookOpen, CheckCircle2, WifiOff } from 'lucide-react';
import { Lang, Translations } from '../data/translations';
import {
  FloatingParticles,
  IslamicDivider,
  RubElHizbMark,
  SacredGeometricRosette,
  SurahHeaderCartouche,
} from './IslamicOrnaments';
import { MagneticCta } from './CreativePrimitives';

interface HeroSectionProps {
  lang: Lang;
  t: Translations;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ lang, t }) => {
  const isAr = lang === 'ar';
  const [calligraphyKey, setCalligraphyKey] = useState(0);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrollY(Math.min(window.scrollY, 600));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseOffset({ x: nx, y: ny });
  };

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden border-b border-[#0A5C49]/12 bg-[#FAF7F0] transition-colors duration-500 dark:border-[#D4AF63]/14 dark:bg-[#04110F]"
    >
      {/* Shifting Gradient Mesh Orbs + Scroll Parallax */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          style={{
            transform: `translate3d(${mouseOffset.x * -24}px, ${scrollY * 0.14 + mouseOffset.y * -18}px, 0)`,
          }}
          className="animate-mesh-slow absolute -start-28 -top-32 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(10,92,73,0.16),transparent_70%)] blur-3xl dark:bg-[radial-gradient(circle,rgba(23,130,105,0.28),transparent_70%)]"
        />
        <div
          style={{
            transform: `translate3d(${mouseOffset.x * 28}px, ${scrollY * -0.1 + mouseOffset.y * 20}px, 0)`,
          }}
          className="animate-mesh-reverse absolute -end-24 top-1/4 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(184,137,45,0.19),transparent_68%)] blur-3xl dark:bg-[radial-gradient(circle,rgba(212,175,99,0.22),transparent_68%)]"
        />
        <div className="islamic-lattice absolute inset-0 opacity-85" />
      </div>

      {/* Rotating & Stroke-Drawing Sacred Geometric Rosette with Parallax */}
      <div
        aria-hidden="true"
        style={{
          transform: `translate3d(${mouseOffset.x * -32}px, ${scrollY * 0.18 + mouseOffset.y * -24}px, 0)`,
        }}
        className="pointer-events-none absolute -end-36 -top-24 text-[#B8892D]/35 transition-transform duration-300 ease-out dark:text-[#D4AF63]/28 sm:-end-20 lg:end-[6%] lg:top-4"
      >
        <SacredGeometricRosette className="h-[460px] w-[460px] sm:h-[580px] sm:w-[580px]" />
      </div>

      {/* Floating Golden Light Particles & Stars */}
      <FloatingParticles />

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-12 sm:px-6 sm:pb-24 sm:pt-16 lg:px-8 lg:pb-28 lg:pt-20">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Hero Column */}
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-2.5 text-[#0A5C49] dark:text-[#D4AF63]">
              <RubElHizbMark className="h-5 w-5 shrink-0" />
              <span className="text-sm font-semibold tracking-wide">{t.domain}</span>
            </div>

            {/* App Name */}
            <h1
              className={`mb-5 font-bold text-[#0A3A2F] [text-wrap:balance] dark:text-[#FAF5E8] ${
                isAr
                  ? 'font-display-ar text-5xl leading-[1.12] sm:text-6xl lg:text-7xl'
                  : 'font-display-en text-5xl leading-[1.06] tracking-tight sm:text-6xl lg:text-7xl'
              }`}
            >
              {t.brand}
            </h1>

            {/* Animated Calligraphy Reveal Card for «وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا» */}
            <div className="glass-card relative my-6 rounded-2xl px-6 py-5 sm:px-8 sm:py-6">
              <div
                key={calligraphyKey}
                dir="rtl"
                lang="ar"
                className="font-quran flex flex-wrap items-center justify-center gap-x-3 text-center text-3xl font-bold text-[#9A6F1C] dark:text-[#EBD08E] sm:text-4xl"
              >
                {t.hero.verseWords.map((word, idx) => (
                  <span
                    key={`${word}-${idx}`}
                    style={{ animationDelay: `${idx * 320}ms` }}
                    className="animate-calligraphy-word"
                  >
                    {word}
                  </span>
                ))}
              </div>
              <IslamicDivider className="my-3" />
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4C665F] dark:text-[#A8BDB4]">
                <span>{t.hero.verseRef}</span>
                <button
                  type="button"
                  onClick={() => setCalligraphyKey((k) => k + 1)}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#0A5C49] transition-colors hover:text-[#B8892D] dark:text-[#D4AF63] dark:hover:text-[#F6E2AF] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.hero.replayCalligraphy}</span>
                </button>
              </div>
            </div>

            <h2
              className={`mb-4 max-w-2xl text-xl font-bold text-[#0F2923] [text-wrap:balance] dark:text-[#F6F1E7] sm:text-2xl ${
                isAr ? 'leading-relaxed' : 'leading-snug'
              }`}
            >
              {t.hero.headline}
            </h2>

            <p className="mb-8 max-w-2xl text-base leading-relaxed text-[#37524B] dark:text-[#C2D1CA] sm:text-[17px]">
              {t.hero.description}
            </p>

            {/* Magnetic Primary CTA + Interactive Tasmee' Jump */}
            <div className="mb-8 flex flex-wrap items-center gap-4">
              <MagneticCta href="#download">
                <Download className="h-4.5 w-4.5" aria-hidden="true" />
                <span>{t.hero.primaryCta}</span>
              </MagneticCta>

              <a
                href="#tasmee-demo"
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-xl border border-[#0A5C49]/25 bg-white/80 px-6 py-3 text-base font-semibold text-[#0A4A3C] backdrop-blur-md transition-all duration-150 hover:border-[#B8892D]/60 hover:bg-white dark:border-[#D4AF63]/30 dark:bg-[#09211D]/75 dark:text-[#F6F1E7] dark:hover:border-[#D4AF63]/65 dark:hover:bg-[#0E2E28] whitespace-nowrap shrink-0"
              >
                <Mic className="h-4 w-4 text-[#B8892D] dark:text-[#D4AF63]" aria-hidden="true" />
                <span>{t.hero.secondaryCta}</span>
              </a>
            </div>

            {/* Quiet Unboxed Trust Line */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm font-medium text-[#4D665E] dark:text-[#9BB2A8]">
              {t.hero.trustItems.map((item, idx) => (
                <React.Fragment key={item}>
                  <span>{item}</span>
                  {idx < t.hero.trustItems.length - 1 && (
                    <span className="text-[#B8892D]/70 dark:text-[#D4AF63]/65" aria-hidden="true">
                      ·
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Right/End Column: Illuminated Pure-HTML Hero Phone Showcase with Parallax & Floating Cards */}
          <div className="relative flex justify-center lg:col-span-5">
            <div
              style={{
                transform: `translate3d(${mouseOffset.x * 16}px, ${mouseOffset.y * 12}px, 0)`,
              }}
              className="relative w-full max-w-[335px] transition-transform duration-300 ease-out"
            >
              {/* Floating Mini Card Top-Start */}
              <div className="animate-float-card glass-card absolute -start-8 top-10 z-20 hidden rounded-2xl px-4 py-3 sm:block lg:-start-14">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0A5C49]/12 text-[#0A5C49] dark:bg-[#D4AF63]/16 dark:text-[#EBD08E]">
                    <CheckCircle2 className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-medium text-[#5A726B] dark:text-[#9AB0A6]">
                      {t.screens.floatingCards.accuracyTitle}
                    </p>
                    <p className="tabular-nums text-xs font-bold text-[#0F2923] dark:text-[#FAF5E8]">
                      {t.screens.floatingCards.accuracyValue}
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Mini Card Bottom-End */}
              <div className="animate-float-card-delayed glass-card absolute -end-6 bottom-16 z-20 hidden rounded-2xl px-4 py-3 sm:block lg:-end-12">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#B8892D]/16 text-[#9A6F1C] dark:bg-[#D4AF63]/18 dark:text-[#EBD08E]">
                    <WifiOff className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-medium text-[#5A726B] dark:text-[#9AB0A6]">
                      {t.screens.floatingCards.warshTitle}
                    </p>
                    <p className="text-xs font-bold text-[#0F2923] dark:text-[#FAF5E8]">
                      {t.screens.floatingCards.warshValue}
                    </p>
                  </div>
                </div>
              </div>

              {/* Realistic Phone Frame (Adapts beautifully to both Light & Dark!) */}
              <div className="relative rounded-[40px] border-2 border-[#B8892D]/40 bg-[#122621] p-3 shadow-[0_28px_72px_rgba(10,45,37,0.22)] dark:border-[#D4AF63]/45 dark:bg-[#061815] dark:shadow-[0_32px_80px_rgba(0,0,0,0.7)]">
                <div className="overflow-hidden rounded-[30px] border border-[#B8892D]/20 bg-[#FCF9F2] text-[#0F2923] dark:border-[#D4AF63]/18 dark:bg-gradient-to-b dark:from-[#0A2520] dark:to-[#051412] dark:text-[#F6F1E7]">
                  {/* Dynamic Island Notch */}
                  <div className="flex flex-col items-center border-b border-[#0A5C49]/10 px-4 pb-2.5 pt-3 dark:border-[#D4AF63]/14">
                    <div className="mb-2.5 h-1.5 w-16 rounded-full bg-[#0A5C49]/20 dark:bg-[#19453C]" />
                    <div className="flex w-full items-center justify-between text-[11px] font-semibold text-[#516A62] dark:text-[#9CB2A8]">
                      <span>{t.screens.mockups.mushaf.juzLabel}</span>
                      <span className="text-[#9A6F1C] dark:text-[#EBD08E]">
                        {t.screens.mockups.mushaf.hizbLabel}
                      </span>
                      <span>{t.screens.mockups.mushaf.pageLabel}</span>
                    </div>
                  </div>

                  {/* Ornamental Mushaf Content */}
                  <div className="space-y-3.5 px-4 py-4">
                    <SurahHeaderCartouche
                      surahName={t.screens.mockups.mushaf.surahName}
                      surahMeta={t.screens.mockups.mushaf.surahMeta}
                    />

                    <p
                      dir="rtl"
                      lang="ar"
                      className="font-quran text-center text-base font-bold text-[#0A5C49] dark:text-[#EBD08E]"
                    >
                      {t.screens.mockups.mushaf.bismillah}
                    </p>

                    <div
                      dir="rtl"
                      lang="ar"
                      className="rounded-2xl border border-[#B8892D]/22 bg-white/85 px-3.5 py-4 text-center shadow-inner dark:border-[#D4AF63]/16 dark:bg-[#051311]/75"
                    >
                      <p className="font-quran text-lg leading-[2.25] text-[#102923] dark:text-[#F5EFE4]">
                        تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ{' '}
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-[#B8892D]/55 text-[11px] text-[#9A6F1C] dark:border-[#D4AF63]/60 dark:text-[#EBD08E]">
                          ١
                        </span>{' '}
                        الَّذِي خَلَقَ الْمَوْتَ وَالْحَيَاةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا وَهُوَ الْعَزِيزُ الْغَفُورُ{' '}
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-[#B8892D]/55 text-[11px] text-[#9A6F1C] dark:border-[#D4AF63]/60 dark:text-[#EBD08E]">
                          ٢
                        </span>
                      </p>
                    </div>

                    {/* Mini Daily Wird Progress Bar inside Hero Phone */}
                    <div className="rounded-xl border border-[#0A5C49]/14 bg-[#0A5C49]/6 p-3 dark:border-[#D4AF63]/16 dark:bg-[#081F1B]">
                      <div className="mb-1.5 flex items-center justify-between text-[11px]">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-[#0A5C49] dark:text-[#EBD08E]">
                          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.screens.mockups.wird.wirdCardTitle}</span>
                        </span>
                        <span className="tabular-nums font-bold text-[#0F2923] dark:text-[#FAF5E8]">
                          {isAr ? '٧٠٪' : '70%'}
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#0A5C49]/15 dark:bg-[#133830]">
                        <div className="h-full w-[70%] rounded-full bg-gradient-to-r from-[#0A5C49] to-[#B8892D] dark:from-[#B8892D] dark:to-[#EBD08E]" />
                      </div>
                    </div>
                  </div>

                  {/* Mini Footer Indicator inside Hero Phone */}
                  <div className="flex items-center justify-between border-t border-[#0A5C49]/10 bg-[#F4EFE3] px-4 py-2.5 text-[10px] font-semibold text-[#4B665E] dark:border-[#D4AF63]/14 dark:bg-[#051210] dark:text-[#95ACA2]">
                    <span className="inline-flex items-center gap-1 text-[#0A5C49] dark:text-[#EBD08E]">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      <span>{t.screens.bottomNav.mushaf}</span>
                    </span>
                    <span>{t.screens.bottomNav.wird}</span>
                    <span>{t.screens.bottomNav.tasmee}</span>
                    <span>{t.screens.bottomNav.library}</span>
                    <span>{t.screens.bottomNav.adhkar}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
