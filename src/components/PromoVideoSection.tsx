import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Film } from 'lucide-react';
import { Lang, Translations } from '../data/translations';
import { CornerOrnament, IslamicDivider } from './IslamicOrnaments';
import { ScrollReveal } from './CreativePrimitives';

interface PromoVideoSectionProps {
  lang: Lang;
  t: Translations;
}

const VIDEO_POSTER = '/src/assets/images/promo_video_poster_1798050429135.jpg';

/**
 * Deploy-time video drop-in path:
 * Place your final MP4 promo file at /public/video/warattil-promo-v2.mp4.
 */
const DEPLOY_VIDEO_SRC = '/video/warattil-promo-v2.mp4';

export const PromoVideoSection: React.FC<PromoVideoSectionProps> = ({ lang, t }) => {
  const isAr = lang === 'ar';
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [posterFailed, setPosterFailed] = useState(false);
  const [hasRealVideo, setHasRealVideo] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [progress, setProgress] = useState(0);

  const chapters = t.video.chapters;

  useEffect(() => {
    if (!isPlaying || hasRealVideo) return;

    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setIsPlaying(false);
          return 100;
        }
        const next = prev + 1.25;
        const idx = Math.min(chapters.length - 1, Math.floor((next / 100) * chapters.length));
        setActiveChapterIdx(idx);
        return next;
      });
    }, 180);

    return () => window.clearInterval(timer);
  }, [isPlaying, hasRealVideo, chapters.length]);

  const handleTogglePlay = () => {
    if (hasRealVideo && videoRef.current) {
      if (videoRef.current.paused) {
        void videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
      return;
    }

    if (progress >= 100) {
      setProgress(0);
      setActiveChapterIdx(0);
      setIsPlaying(true);
    } else {
      setIsPlaying((prev) => !prev);
    }
  };

  const handleSelectChapter = (idx: number) => {
    setActiveChapterIdx(idx);
    setProgress((idx / chapters.length) * 100);
    if (hasRealVideo && videoRef.current && videoRef.current.duration) {
      videoRef.current.currentTime = (idx / chapters.length) * videoRef.current.duration;
    } else {
      setIsPlaying(true);
    }
  };

  const handleReplay = () => {
    setProgress(0);
    setActiveChapterIdx(0);
    setIsPlaying(true);
    if (hasRealVideo && videoRef.current) {
      videoRef.current.currentTime = 0;
      void videoRef.current.play();
    }
  };

  const activeChapter = chapters[activeChapterIdx] || chapters[0];

  return (
    <section
      id="video"
      className="relative border-b border-[#0A5C49]/12 bg-[#FAF7F0] py-20 transition-colors duration-500 dark:border-[#D4AF63]/14 dark:bg-[#04110F] sm:py-28"
    >
      <div className="islamic-lattice pointer-events-none absolute inset-0 opacity-45" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-2.5 text-sm font-semibold text-[#B8892D] dark:text-[#D4AF63]">
              {t.video.kicker}
            </p>
            <h2
              className={`mb-4 font-bold text-[#0A3A2F] [text-wrap:balance] dark:text-[#FAF5E8] ${
                isAr
                  ? 'font-display-ar text-3xl leading-snug sm:text-4xl lg:text-5xl'
                  : 'font-display-en text-3xl leading-tight sm:text-4xl lg:text-5xl'
              }`}
            >
              {t.video.heading}
            </h2>
            <IslamicDivider className="my-5" />
            <p className="text-base leading-relaxed text-[#37524B] dark:text-[#C2D1CA] sm:text-lg">
              {t.video.subheading}
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delayMs={80}>
          <div className="glass-card relative rounded-3xl p-2.5 sm:p-4">
            <CornerOrnament className="pointer-events-none absolute start-3 top-3 z-20 hidden h-8 w-8 text-[#B8892D] dark:text-[#D4AF63] sm:block" />
            <CornerOrnament className="pointer-events-none absolute end-3 bottom-3 z-20 hidden h-8 w-8 rotate-180 text-[#B8892D] dark:text-[#D4AF63] sm:block" />

            {/* Cinema 16:9 Screen (Always deep cinema stage for crisp video contrast) */}
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#04100E]">
              <video
                ref={videoRef}
                src={DEPLOY_VIDEO_SRC}
                poster={VIDEO_POSTER}
                playsInline
                controls={hasRealVideo}
                onCanPlay={() => setHasRealVideo(true)}
                onError={() => setHasRealVideo(false)}
                onEnded={() => setIsPlaying(false)}
                className={`h-full w-full object-cover ${hasRealVideo ? 'block' : 'hidden'}`}
              />

              {!hasRealVideo && (
                <>
                  {!posterFailed ? (
                    <img
                      src={VIDEO_POSTER}
                      alt={t.video.heading}
                      referrerPolicy="no-referrer"
                      onError={() => setPosterFailed(true)}
                      className={`h-full w-full object-cover transition-transform duration-700 ${
                        isPlaying ? 'scale-105 opacity-40' : 'scale-100 opacity-68'
                      }`}
                    />
                  ) : (
                    <div className="h-full w-full bg-gradient-to-br from-[#0D2E27] via-[#061815] to-[#040E0C]" />
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-[#04100E]/95 via-[#051311]/50 to-[#04100E]/45" />

                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center sm:p-10">
                    {!isPlaying && progress === 0 ? (
                      <div className="flex flex-col items-center">
                        <button
                          type="button"
                          onClick={handleTogglePlay}
                          aria-label={t.video.playLabel}
                          className="btn-shine group mb-5 flex h-20 w-20 items-center justify-center rounded-full border border-[#EBD08E]/70 bg-[#D4AF63]/95 text-[#04110F] shadow-[0_0_48px_rgba(212,175,99,0.42)] transition-transform duration-200 hover:scale-105 hover:bg-[#EBD08E] cursor-pointer sm:h-24 sm:w-24"
                        >
                          <Play className="ms-1 h-8 w-8 fill-current sm:h-9 sm:w-9" aria-hidden="true" />
                        </button>

                        <p
                          className={`mb-2 text-xl font-bold text-[#FAF5E8] sm:text-2xl ${
                            isAr ? 'font-display-ar text-2xl sm:text-3xl' : 'font-display-en text-2xl sm:text-3xl'
                          }`}
                        >
                          {t.video.playLabel}
                        </p>
                        <div className="flex items-center gap-2.5 text-xs text-[#D4DFD9] sm:text-sm">
                          <Film className="h-4 w-4 text-[#D4AF63]" aria-hidden="true" />
                          <span className="tabular-nums">{t.video.durationLabel}</span>
                          <span aria-hidden="true" className="text-[#D4AF63]/60">
                            ·
                          </span>
                          <span>{t.video.previewModeNote}</span>
                        </div>
                      </div>
                    ) : (
                      <div className="w-full max-w-xl rounded-2xl border border-[#D4AF63]/30 bg-[#071C18]/90 p-5 backdrop-blur-md sm:p-7">
                        <div className="mb-3 flex items-center justify-between text-xs text-[#EBD08E]">
                          <span className="tabular-nums font-semibold">
                            {activeChapter.time} · {activeChapter.metricLabel}: {activeChapter.metricValue}
                          </span>
                          <span className="tabular-nums text-[#9BB0A6]">
                            {activeChapterIdx + 1} / {chapters.length}
                          </span>
                        </div>
                        <h3
                          className={`mb-2 text-xl font-bold text-[#FAF5E8] sm:text-2xl ${
                            isAr ? 'font-display-ar text-2xl sm:text-3xl' : 'font-display-en text-2xl sm:text-3xl'
                          }`}
                        >
                          {activeChapter.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-[#C4D0C9] sm:text-base">
                          {activeChapter.caption}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Bottom Player Bar */}
                  <div className="absolute inset-x-0 bottom-0 z-10 flex items-center gap-3 bg-gradient-to-t from-[#040F0D] via-[#040F0D]/85 to-transparent px-4 pb-4 pt-8 sm:px-6">
                    <button
                      type="button"
                      onClick={handleTogglePlay}
                      aria-label={isPlaying ? t.video.pauseLabel : t.video.playLabel}
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D4AF63]/35 bg-[#0A241F]/90 text-[#EBD08E] transition-colors hover:border-[#D4AF63]/65 cursor-pointer"
                    >
                      {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    </button>

                    <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-[#153931]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#B8944D] to-[#EBD08E] transition-all duration-150"
                        style={{ width: `${Math.min(100, progress)}%` }}
                      />
                    </div>

                    <button
                      type="button"
                      onClick={handleReplay}
                      aria-label={t.video.replayLabel}
                      title={t.video.replayLabel}
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D4AF63]/22 bg-[#0A241F]/80 text-[#C4D0C9] transition-colors hover:border-[#D4AF63]/55 hover:text-[#FAF5E8] cursor-pointer"
                    >
                      <RotateCcw className="h-4 w-4" />
                    </button>
                  </div>
                </>
              )}
            </div>

            {/* Chapter Selector Strip (Adapts cleanly to Light & Dark) */}
            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {chapters.map((chapter, idx) => {
                const selected = activeChapterIdx === idx && (isPlaying || progress > 0);
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => handleSelectChapter(idx)}
                    className={`flex flex-col rounded-xl border p-3.5 text-start transition-colors duration-150 cursor-pointer ${
                      selected
                        ? 'border-[#0A5C49]/45 bg-[#0A5C49]/10 dark:border-[#D4AF63]/55 dark:bg-[#0E2F28]'
                        : 'border-[#0A5C49]/12 bg-white/80 hover:border-[#B8892D]/45 dark:border-[#D4AF63]/14 dark:bg-[#061815]/80 dark:hover:border-[#D4AF63]/35'
                    }`}
                  >
                    <span className="mb-1 tabular-nums text-xs font-bold text-[#B8892D] dark:text-[#D4AF63]">
                      {chapter.time}
                    </span>
                    <span className="text-sm font-semibold text-[#0F2923] dark:text-[#FAF5E8]">
                      {chapter.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
