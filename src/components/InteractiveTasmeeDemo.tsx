import React, { useEffect, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Mic,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';
import { Lang, Translations } from '../data/translations';
import { IslamicDivider } from './IslamicOrnaments';
import { ScrollReveal } from './CreativePrimitives';

interface InteractiveTasmeeDemoProps {
  lang: Lang;
  t: Translations;
}

const WAVE_BARS = [
  { h: 14, dur: '0.72s', delay: '0s' },
  { h: 24, dur: '0.58s', delay: '0.1s' },
  { h: 32, dur: '0.84s', delay: '0.2s' },
  { h: 20, dur: '0.64s', delay: '0.05s' },
  { h: 28, dur: '0.76s', delay: '0.15s' },
  { h: 18, dur: '0.68s', delay: '0.25s' },
  { h: 30, dur: '0.8s', delay: '0.08s' },
  { h: 22, dur: '0.62s', delay: '0.18s' },
  { h: 16, dur: '0.74s', delay: '0.12s' },
];

export const InteractiveTasmeeDemo: React.FC<InteractiveTasmeeDemoProps> = ({ lang, t }) => {
  const isAr = lang === 'ar';
  const words = t.tasmeeSection.words;
  const errorIndex = words.findIndex((w) => w.isError);

  // currentIdx = index of last highlighted word (-1 means not started yet)
  const [currentIdx, setCurrentIdx] = useState<number>(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [errorPaused, setErrorPaused] = useState(false);
  const [errorAcknowledged, setErrorAcknowledged] = useState(false);

  const isComplete = currentIdx >= words.length - 1 && !errorPaused;
  const recitedCount = Math.max(0, currentIdx + 1);
  const progressPct = Math.round((recitedCount / words.length) * 100);

  // Realistic animated accuracy: 100% until error word, drops when error is detected, then recovers gracefully as remaining words complete
  const computeAccuracy = () => {
    if (recitedCount === 0) return 100;
    if (currentIdx < errorIndex) return 100;
    const errors = 1;
    return Math.round(((recitedCount - errors) / recitedCount) * 100);
  };
  const accuracyPct = computeAccuracy();

  useEffect(() => {
    if (!isPlaying || errorPaused) return;

    const timer = window.setInterval(() => {
      setCurrentIdx((prev) => {
        const next = prev + 1;
        if (next >= words.length) {
          setIsPlaying(false);
          return words.length - 1;
        }
        if (next === errorIndex && !errorAcknowledged) {
          setErrorPaused(true);
          setIsPlaying(false);
          return next;
        }
        return next;
      });
    }, 460);

    return () => window.clearInterval(timer);
  }, [isPlaying, errorPaused, errorIndex, errorAcknowledged, words.length]);

  const handlePlayPause = () => {
    if (errorPaused) {
      handleContinueAfterError();
      return;
    }
    if (isComplete) {
      setCurrentIdx(-1);
      setErrorAcknowledged(false);
      setErrorPaused(false);
      setIsPlaying(true);
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  const handleContinueAfterError = () => {
    setErrorAcknowledged(true);
    setErrorPaused(false);
    setIsPlaying(true);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentIdx(-1);
    setErrorPaused(false);
    setErrorAcknowledged(false);
  };

  const formatNum = (n: number) =>
    isAr ? n.toLocaleString('ar-EG') : n.toLocaleString('en-US');

  const statusText = errorPaused
    ? t.tasmeeSection.statusError
    : isComplete
    ? t.tasmeeSection.statusComplete
    : isPlaying
    ? t.tasmeeSection.statusReciting
    : t.tasmeeSection.statusIdle;

  return (
    <section
      id="tasmee-demo"
      className="relative overflow-hidden border-b border-[#0A5C49]/12 bg-[#FAF7F0] py-20 transition-colors duration-500 dark:border-[#D4AF63]/14 dark:bg-[#04110F] sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(184,137,45,0.08),transparent_68%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(212,175,99,0.09),transparent_65%)]" />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-2.5 text-sm font-semibold text-[#B8892D] dark:text-[#D4AF63]">
              {t.tasmeeSection.kicker}
            </p>
            <h2
              className={`mb-4 font-bold text-[#0A3A2F] [text-wrap:balance] dark:text-[#FAF5E8] ${
                isAr
                  ? 'font-display-ar text-3xl leading-snug sm:text-4xl lg:text-5xl'
                  : 'font-display-en text-3xl leading-tight sm:text-4xl lg:text-5xl'
              }`}
            >
              {t.tasmeeSection.heading}
            </h2>
            <IslamicDivider className="my-5" />
            <p className="text-base leading-relaxed text-[#37524B] dark:text-[#C2D1CA] sm:text-lg">
              {t.tasmeeSection.subheading}
            </p>
          </div>
        </ScrollReveal>

        {/* Main Interactive Voice Tasmee' Console */}
        <ScrollReveal delayMs={80}>
          <div className="glass-card rounded-3xl p-5 sm:p-8 lg:p-10">
            {/* Top Bar: Surah Metadata + Live Waveform + Accuracy */}
            <div className="mb-7 flex flex-wrap items-center justify-between gap-4 border-b border-[#0A5C49]/12 pb-5 dark:border-[#D4AF63]/16">
              <div>
                <p className="font-display-ar text-xl font-bold text-[#0A4A3C] dark:text-[#FAF5E8] sm:text-2xl">
                  {t.tasmeeSection.surahLabel}
                </p>
                <p className="text-xs font-medium text-[#5A726B] dark:text-[#96ACA2] sm:text-sm">
                  {t.tasmeeSection.riwayahLabel}
                </p>
              </div>

              {/* Acoustic Waveform Indicator */}
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-10 items-center gap-1 rounded-xl border px-3.5 ${
                    errorPaused
                      ? 'border-[#D1493B]/45 bg-[#D1493B]/10'
                      : isPlaying
                      ? 'border-[#0A5C49]/35 bg-[#0A5C49]/10 dark:border-[#2FA87C]/40 dark:bg-[#134235]/50'
                      : 'border-[#0A5C49]/15 bg-white/60 dark:border-[#D4AF63]/20 dark:bg-[#071D19]'
                  }`}
                  aria-hidden="true"
                >
                  {WAVE_BARS.map((bar, idx) => (
                    <span
                      key={idx}
                      style={
                        {
                          height: `${bar.h}px`,
                          '--wave-dur': bar.dur,
                          '--wave-delay': bar.delay,
                        } as React.CSSProperties
                      }
                      className={`w-1 rounded-full transition-colors ${
                        errorPaused
                          ? 'bg-[#D1493B] scale-y-40'
                          : isPlaying
                          ? 'animate-wave-bar bg-[#0A5C49] dark:bg-[#4AD29E]'
                          : 'bg-[#0A5C49]/30 dark:bg-[#D4AF63]/35 scale-y-35'
                      }`}
                    />
                  ))}
                </div>

                {/* Live Accuracy Readout */}
                <div className="text-end">
                  <p className="text-[11px] font-medium text-[#5A726B] dark:text-[#96ACA2]">
                    {t.tasmeeSection.accuracyLabel}
                  </p>
                  <p
                    className={`tabular-nums text-2xl font-bold transition-colors ${
                      errorPaused
                        ? 'text-[#C5392B] dark:text-[#FF9D8E]'
                        : 'text-[#0A5C49] dark:text-[#5BE0AA]'
                    }`}
                  >
                    {formatNum(accuracyPct)}
                    {isAr ? '٪' : '%'}
                  </p>
                </div>
              </div>
            </div>

            {/* Word-by-Word Recitation Canvas */}
            <div className="relative rounded-2xl border border-[#B8892D]/24 bg-[#FCF9F2]/95 px-4 py-8 shadow-inner dark:border-[#D4AF63]/20 dark:bg-[#051412]/90 sm:px-8 sm:py-10">
              <div
                dir="rtl"
                lang="ar"
                className="font-quran flex flex-wrap items-center justify-center gap-x-2.5 gap-y-4 text-center text-2xl leading-loose sm:text-3xl lg:text-[34px]"
              >
                {words.map((word, idx) => {
                  const isReached = idx <= currentIdx;
                  const isActive = idx === currentIdx;
                  const isFlaggedError = isReached && word.isError;

                  let wordClass =
                    'text-[#7E928B] dark:text-[#667D75] border-transparent bg-transparent';

                  if (isFlaggedError) {
                    wordClass =
                      'border-[#D1493B]/65 bg-[#D1493B]/15 text-[#B3281C] dark:border-[#F27D6A]/70 dark:bg-[#D1493B]/25 dark:text-[#FFD6CE] underline decoration-[#D1493B] decoration-wavy underline-offset-8 shadow-[0_0_24px_rgba(209,73,59,0.28)]';
                  } else if (isReached) {
                    wordClass =
                      'border-[#0E7A5F]/35 bg-[#0E7A5F]/12 text-[#084C3B] dark:border-[#34C78F]/35 dark:bg-[#195E49]/35 dark:text-[#8DF2C4]';
                  }

                  return (
                    <span key={`${word.text}-${idx}`} className="relative inline-flex items-center gap-1.5">
                      <span
                        className={`inline-block rounded-xl border px-2.5 py-0.5 transition-all duration-200 ${wordClass} ${
                          isActive ? 'scale-105' : 'scale-100'
                        }`}
                      >
                        {word.text}
                      </span>

                      {/* Floating Correction Tooltip anchored right to the detected error word */}
                      {isFlaggedError && (
                        <div
                          dir={isAr ? 'rtl' : 'ltr'}
                          role="status"
                          className={`absolute start-1/2 top-full z-30 mt-3 w-72 -translate-x-1/2 rounded-2xl border border-[#D1493B]/45 bg-white p-4 text-start shadow-[0_18px_48px_rgba(15,35,30,0.22)] dark:border-[#F27D6A]/55 dark:bg-[#1D1110] dark:shadow-[0_20px_54px_rgba(0,0,0,0.72)] sm:w-80 ${
                            errorPaused ? 'opacity-100' : 'opacity-95'
                          }`}
                        >
                          <div className="mb-1.5 flex items-center gap-2 text-xs font-bold text-[#B3281C] dark:text-[#FFA293]">
                            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>{t.tasmeeSection.tooltipTitle}</span>
                          </div>
                          <p className="mb-1 text-sm font-bold text-[#0F2923] dark:text-[#FAF5E8]">
                            {t.tasmeeSection.tooltipExpected}
                          </p>
                          <p className="text-xs leading-relaxed text-[#4C625B] dark:text-[#DCC8C3]">
                            {t.tasmeeSection.tooltipNote}
                          </p>

                          {errorPaused && (
                            <button
                              type="button"
                              onClick={handleContinueAfterError}
                              className="mt-3 inline-flex min-h-[38px] w-full items-center justify-center gap-2 rounded-xl bg-[#0A5C49] px-3.5 py-2 text-xs font-bold text-[#FAF7F0] transition-colors hover:bg-[#0E6E58] dark:bg-[#D4AF63] dark:text-[#04110F] dark:hover:bg-[#EBD08E] cursor-pointer"
                            >
                              <span>{t.tasmeeSection.continueAfterError}</span>
                              {isAr ? (
                                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                              ) : (
                                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                              )}
                            </button>
                          )}
                        </div>
                      )}

                      {word.verseEnd && (
                        <span
                          aria-hidden="true"
                          className="mx-1 inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#B8892D]/50 text-xs font-bold text-[#9A6F1C] dark:border-[#D4AF63]/50 dark:text-[#EBD08E]"
                        >
                          {word.verseEnd}
                        </span>
                      )}
                    </span>
                  );
                })}
              </div>

              {/* Extra breathing room when tooltip is visible */}
              {currentIdx >= errorIndex && (
                <div className={errorPaused ? 'h-40 sm:h-36' : 'h-28 sm:h-24'} aria-hidden="true" />
              )}
            </div>

            {/* Progress Bar & Live Status Strip */}
            <div className="mt-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                <div className="flex items-center gap-2 font-semibold">
                  {errorPaused ? (
                    <AlertCircle className="h-4 w-4 text-[#C5392B] dark:text-[#FF9D8E]" aria-hidden="true" />
                  ) : isComplete ? (
                    <CheckCircle2 className="h-4 w-4 text-[#0A5C49] dark:text-[#5BE0AA]" aria-hidden="true" />
                  ) : (
                    <Mic className="h-4 w-4 text-[#B8892D] dark:text-[#D4AF63]" aria-hidden="true" />
                  )}
                  <span
                    className={
                      errorPaused
                        ? 'text-[#B3281C] dark:text-[#FFABA0]'
                        : isComplete
                        ? 'text-[#0A5C49] dark:text-[#8DF2C4]'
                        : 'text-[#0F2923] dark:text-[#F6F1E7]'
                    }
                  >
                    {statusText}
                  </span>
                </div>

                <div className="flex items-center gap-4 tabular-nums text-xs text-[#5A726B] dark:text-[#96ACA2]">
                  <span>
                    {t.tasmeeSection.wordsRecitedLabel}:{' '}
                    <strong className="text-[#0F2923] dark:text-[#FAF5E8]">
                      {formatNum(recitedCount)} / {formatNum(words.length)}
                    </strong>
                  </span>
                  <span>
                    {t.tasmeeSection.progressLabel}:{' '}
                    <strong className="text-[#0A5C49] dark:text-[#EBD08E]">
                      {formatNum(progressPct)}
                      {isAr ? '٪' : '%'}
                    </strong>
                  </span>
                </div>
              </div>

              {/* Animated Progress Bar */}
              <div className="h-2 w-full overflow-hidden rounded-full bg-[#0A5C49]/12 dark:bg-[#0D2E27]">
                <div
                  style={{ width: `${progressPct}%` }}
                  className={`h-full rounded-full transition-all duration-300 ${
                    errorPaused
                      ? 'bg-gradient-to-r from-[#0A5C49] via-[#B8892D] to-[#D1493B]'
                      : 'bg-gradient-to-r from-[#0A5C49] via-[#1B9974] to-[#D4AF63]'
                  }`}
                />
              </div>

              {/* Action Controls + Accessible Color/Text Legend */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handlePlayPause}
                    className="btn-shine inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#0A5C49] px-6 py-2.5 text-sm font-bold text-[#FAF7F0] shadow-md transition-colors hover:bg-[#0E6E58] dark:bg-[#D4AF63] dark:text-[#04110F] dark:hover:bg-[#EBD08E] whitespace-nowrap cursor-pointer"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="h-4 w-4" aria-hidden="true" />
                        <span>{t.tasmeeSection.pauseBtn}</span>
                      </>
                    ) : errorPaused ? (
                      <>
                        <Play className="h-4 w-4" aria-hidden="true" />
                        <span>{t.tasmeeSection.continueAfterError}</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4" aria-hidden="true" />
                        <span>{isComplete ? t.tasmeeSection.replayBtn : t.tasmeeSection.playBtn}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#0A5C49]/22 bg-white/75 px-4 py-2.5 text-sm font-semibold text-[#0F2923] transition-colors hover:border-[#B8892D]/55 dark:border-[#D4AF63]/28 dark:bg-[#08201C] dark:text-[#E6D8B8] dark:hover:border-[#D4AF63]/60 whitespace-nowrap cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>{t.tasmeeSection.replayBtn}</span>
                  </button>
                </div>

                {/* Clean Legend (Color + Text) */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#4C665F] dark:text-[#9CB2A8]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-sm bg-[#0E7A5F] dark:bg-[#4AD29E]" aria-hidden="true" />
                    <span>{t.tasmeeSection.legendCorrect}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-sm bg-[#D1493B] dark:bg-[#F27D6A]" aria-hidden="true" />
                    <span>{t.tasmeeSection.legendError}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-sm bg-[#9AAFA7] dark:bg-[#49635B]" aria-hidden="true" />
                    <span>{t.tasmeeSection.legendUpcoming}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
