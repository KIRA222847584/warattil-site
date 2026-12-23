import React, { useState } from 'react';
import {
  BookOpen,
  CalendarCheck2,
  Mic,
  Library,
  Heart,
  Bookmark,
  Check,
  Play,
  Pause,
  Volume2,
  WifiOff,
  AlertCircle,
  RotateCcw,
  Flame,
  Sparkles,
} from 'lucide-react';
import { Lang, PhoneTabId, Translations } from '../data/translations';
import { IslamicDivider, SurahHeaderCartouche } from './IslamicOrnaments';
import { ScrollReveal } from './CreativePrimitives';

interface ScreenshotsSectionProps {
  lang: Lang;
  t: Translations;
}

const PHONE_TABS: { id: PhoneTabId; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'mushaf', icon: BookOpen },
  { id: 'wird', icon: CalendarCheck2 },
  { id: 'tasmee', icon: Mic },
  { id: 'library', icon: Library },
  { id: 'adhkar', icon: Heart },
];

export const ScreenshotsSection: React.FC<ScreenshotsSectionProps> = ({ lang, t }) => {
  const isAr = lang === 'ar';
  const [activeTab, setActiveTab] = useState<PhoneTabId>('mushaf');

  // Live interactive states inside the real app mockup
  const [bookmarked, setBookmarked] = useState(false);
  const [wirdDone, setWirdDone] = useState(false);
  const [tasmeeFixed, setTasmeeFixed] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [adhkarCounts, setAdhkarCounts] = useState<Record<string, number>>({
    'dh-1': 12,
    'dh-2': 4,
    'dh-3': 1,
  });

  const activeMeta = t.screens.tabs.find((item) => item.id === activeTab) || t.screens.tabs[0];

  const handleTapDhikr = (id: string, target: number) => {
    setAdhkarCounts((prev) => {
      const current = prev[id] ?? 0;
      return { ...prev, [id]: current >= target ? target : current + 1 };
    });
  };

  const handleResetAdhkar = () => {
    setAdhkarCounts({ 'dh-1': 0, 'dh-2': 0, 'dh-3': 0 });
  };

  const renderScreenBody = (screenId: PhoneTabId, interactive: boolean) => {
    // 1. REAL MUSHAF SCREEN
    if (screenId === 'mushaf') {
      const m = t.screens.mockups.mushaf;
      return (
        <div className="flex h-full flex-col justify-between px-3.5 py-2.5">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-[10px] font-semibold text-[#536D65] dark:text-[#9AB1A7]">
              <span>{m.juzLabel}</span>
              <span className="text-[#9A6F1C] dark:text-[#EBD08E]">{m.hizbLabel}</span>
              <span>{m.pageLabel}</span>
            </div>

            <SurahHeaderCartouche surahName={m.surahName} surahMeta={m.surahMeta} />

            <p
              dir="rtl"
              lang="ar"
              className="font-quran text-center text-sm font-bold text-[#0A5C49] dark:text-[#EBD08E]"
            >
              {m.bismillah}
            </p>

            <div
              dir="rtl"
              lang="ar"
              className="rounded-xl border border-[#B8892D]/24 bg-white px-3 py-3 text-center shadow-inner dark:border-[#D4AF63]/16 dark:bg-[#051311]/85"
            >
              <p className="font-quran text-[15.5px] leading-[2.15] text-[#102923] dark:text-[#F6F1E7]">
                تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ{' '}
                <span className="inline-flex h-4.5 w-4.5 items-center justify-center rounded-full border border-[#B8892D]/55 text-[10px] text-[#9A6F1C] dark:border-[#D4AF63]/60 dark:text-[#EBD08E]">
                  ١
                </span>{' '}
                الَّذِي خَلَقَ الْمَوْتَ وَالْحَيَاةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا وَهُوَ الْعَزِيزُ الْغَفُورُ{' '}
                <span className="inline-flex h-4.5 w-4.5 items-center justify-center rounded-full border border-[#B8892D]/55 text-[10px] text-[#9A6F1C] dark:border-[#D4AF63]/60 dark:text-[#EBD08E]">
                  ٢
                </span>{' '}
                الَّذِي خَلَقَ سَبْعَ سَمَاوَاتٍ طِبَاقًا
              </p>
            </div>
            <p className="text-center text-[10px] text-[#607A72] dark:text-[#8DA59B]">
              {m.tafsirHint}
            </p>
          </div>

          {interactive ? (
            <button
              type="button"
              onClick={() => setBookmarked((b) => !b)}
              className={`mt-2 flex min-h-[36px] w-full items-center justify-center gap-1.5 rounded-xl border text-[11px] font-bold transition-colors cursor-pointer ${
                bookmarked
                  ? 'border-[#0A5C49]/40 bg-[#0A5C49]/12 text-[#0A5C49] dark:border-[#D4AF63]/50 dark:bg-[#D4AF63]/18 dark:text-[#EBD08E]'
                  : 'border-[#0A5C49]/18 bg-white/80 text-[#2E4B43] hover:border-[#B8892D]/50 dark:border-[#D4AF63]/20 dark:bg-[#0B2621] dark:text-[#D5E1DC]'
              }`}
            >
              <Bookmark
                className={`h-3.5 w-3.5 ${bookmarked ? 'fill-current' : ''}`}
                aria-hidden="true"
              />
              <span>{bookmarked ? m.bookmarkSaved : m.bookmarkAction}</span>
            </button>
          ) : (
            <div className="mt-2 flex min-h-[36px] w-full items-center justify-center gap-1.5 rounded-xl border border-[#0A5C49]/18 bg-white/80 text-[11px] font-bold text-[#2E4B43] dark:border-[#D4AF63]/20 dark:bg-[#0B2621] dark:text-[#D5E1DC]">
              <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{m.bookmarkAction}</span>
            </div>
          )}
        </div>
      );
    }

    // 2. DAILY WIRD & MEMORIZATION PROGRESS RING SCREEN
    if (screenId === 'wird') {
      const m = t.screens.mockups.wird;
      const wirdPct = wirdDone ? 100 : 70;
      const hifzPct = wirdDone ? 86 : 84;
      return (
        <div className="flex h-full flex-col justify-between px-3.5 py-2.5">
          <div className="space-y-3">
            <div>
              <p className="text-[10px] font-semibold text-[#B8892D] dark:text-[#D4AF63]">
                {m.header}
              </p>
              <p className="text-xs font-bold text-[#0F2923] dark:text-[#FAF5E8]">{m.planName}</p>
            </div>

            {/* Daily Wird Progress Card */}
            <div className="rounded-xl border border-[#0A5C49]/14 bg-white p-3 shadow-xs dark:border-[#D4AF63]/18 dark:bg-[#061815]">
              <div className="mb-1.5 flex items-center justify-between text-[11px]">
                <span className="font-bold text-[#0A5C49] dark:text-[#EBD08E]">
                  {m.wirdCardTitle}
                </span>
                <span className="tabular-nums font-bold text-[#0F2923] dark:text-[#FAF5E8]">
                  {wirdDone ? (isAr ? '٢٠ / ٢٠' : '20 / 20') : m.pagesDone}
                </span>
              </div>
              <div className="mb-2 h-2 w-full overflow-hidden rounded-full bg-[#0A5C49]/12 dark:bg-[#10322B]">
                <div
                  style={{ width: `${wirdPct}%` }}
                  className="h-full rounded-full bg-gradient-to-r from-[#0A5C49] to-[#B8892D] transition-all duration-300 dark:from-[#B8892D] dark:to-[#EBD08E]"
                />
              </div>
              <div className="flex items-center justify-between text-[10px] text-[#5B736C] dark:text-[#96ACA2]">
                <span>{m.nextHizb}</span>
                <span className="inline-flex items-center gap-1 font-semibold text-[#B8892D] dark:text-[#EBD08E]">
                  <Flame className="h-3 w-3" aria-hidden="true" />
                  <span>{m.streakValue}</span>
                </span>
              </div>
            </div>

            {/* Memorization Progress Ring Card */}
            <div className="flex items-center gap-3.5 rounded-xl border border-[#B8892D]/22 bg-[#FAF5E8]/85 p-3 dark:border-[#D4AF63]/18 dark:bg-[#071D19]">
              <div className="relative flex h-20 w-20 shrink-0 items-center justify-center">
                <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100" aria-hidden="true">
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    className="text-[#0A5C49]/15 dark:text-[#143B32]"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={`${2 * Math.PI * 40}`}
                    strokeDashoffset={`${2 * Math.PI * 40 * (1 - hifzPct / 100)}`}
                    className="text-[#0A5C49] transition-all duration-300 dark:text-[#D4AF63]"
                  />
                </svg>
                <span className="tabular-nums absolute text-base font-bold text-[#0F2923] dark:text-[#FAF5E8]">
                  {isAr ? (wirdDone ? '٨٦٪' : '٨٤٪') : `${hifzPct}%`}
                </span>
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#0F2923] dark:text-[#FAF5E8]">
                  {m.hifzRingTitle}
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-[#4E6760] dark:text-[#9EB3A9]">
                  {m.hifzRingSub}
                </p>
              </div>
            </div>
          </div>

          {interactive ? (
            <button
              type="button"
              onClick={() => setWirdDone((prev) => !prev)}
              className={`mt-2 flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-xl px-3 text-[11px] font-bold transition-colors cursor-pointer ${
                wirdDone
                  ? 'border border-[#0E7A5F]/40 bg-[#0E7A5F]/15 text-[#084C3B] dark:border-[#4AD29E]/45 dark:bg-[#113D2E] dark:text-[#9AF0C7]'
                  : 'bg-[#0A5C49] text-[#FAF7F0] hover:bg-[#0E6E58] dark:bg-[#D4AF63] dark:text-[#04110F] dark:hover:bg-[#EBD08E]'
              }`}
            >
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{wirdDone ? m.markedDone : m.markDone}</span>
            </button>
          ) : (
            <div className="mt-2 flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-xl bg-[#0A5C49] px-3 text-[11px] font-bold text-[#FAF7F0] dark:bg-[#D4AF63] dark:text-[#04110F]">
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{m.markDone}</span>
            </div>
          )}
        </div>
      );
    }

    // 3. VOICE TASMEE' SCREEN
    if (screenId === 'tasmee') {
      const m = t.screens.mockups.tasmee;
      return (
        <div className="flex h-full flex-col justify-between px-3.5 py-2.5">
          <div>
            <div className="mb-2.5 flex items-center justify-between border-b border-[#0A5C49]/12 pb-2 dark:border-[#D4AF63]/14">
              <div>
                <p className="text-[10px] font-semibold text-[#B8892D] dark:text-[#D4AF63]">
                  {m.header}
                </p>
                <p className="font-display-ar text-base font-bold text-[#0F2923] dark:text-[#FAF5E8]">
                  {m.surah}
                </p>
              </div>
              <span className="tabular-nums text-[11px] font-bold text-[#0A5C49] dark:text-[#EBD08E]">
                {tasmeeFixed ? (isAr ? '١٠٠٪' : '100%') : m.accuracy}
              </span>
            </div>

            <div
              dir="rtl"
              lang="ar"
              className="rounded-xl border border-[#B8892D]/22 bg-white p-3 text-center dark:border-[#D4AF63]/16 dark:bg-[#051412]"
            >
              <p className="font-quran text-base leading-[2.1] text-[#102923] dark:text-[#F6F1E7]">
                <span className="text-[#0A5C49] dark:text-[#8DF2C4]">
                  تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ
                </span>{' '}
                <span className="text-[#0A5C49] dark:text-[#8DF2C4]">
                  الَّذِي خَلَقَ الْمَوْتَ وَالْحَيَاةَ
                </span>{' '}
                {tasmeeFixed ? (
                  <span className="rounded bg-[#0E7A5F]/15 px-1 text-[#084C3B] dark:bg-[#195E49]/40 dark:text-[#8DF2C4]">
                    لِيَبْلُوَكُمْ
                  </span>
                ) : (
                  <span className="rounded border border-[#D1493B]/65 bg-[#D1493B]/15 px-1 text-[#B3281C] underline decoration-[#D1493B] decoration-wavy underline-offset-4 dark:bg-[#D1493B]/25 dark:text-[#FFD6CE]">
                    لِيَبْلُوَكُمْ
                  </span>
                )}{' '}
                أَيُّكُمْ أَحْسَنُ عَمَلًا
              </p>
            </div>

            <div
              className={`mt-2.5 rounded-xl border p-2.5 text-[11px] leading-relaxed ${
                tasmeeFixed
                  ? 'border-[#0E7A5F]/35 bg-[#0E7A5F]/10 text-[#084C3B] dark:border-[#4AD29E]/35 dark:bg-[#0C2E24] dark:text-[#A8F0CC]'
                  : 'border-[#D1493B]/35 bg-[#D1493B]/10 text-[#8F2016] dark:border-[#F27D6A]/40 dark:bg-[#2A1412] dark:text-[#FFD6CE]'
              }`}
            >
              <div className="mb-0.5 flex items-center gap-1.5 font-bold">
                {tasmeeFixed ? (
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{tasmeeFixed ? m.footerFixed : m.alertTitle}</span>
              </div>
              <p className="text-[10.5px] opacity-90">
                {tasmeeFixed ? t.features.tasmeeInteractive.noteCorrect : m.alertBody}
              </p>
            </div>
          </div>

          {interactive ? (
            <button
              type="button"
              onClick={() => setTasmeeFixed((prev) => !prev)}
              className="mt-2 flex min-h-[36px] w-full items-center justify-center gap-1.5 rounded-xl border border-[#0A5C49]/25 bg-[#0A5C49]/10 px-3 text-[11px] font-bold text-[#0A5C49] transition-colors hover:bg-[#0A5C49]/18 dark:border-[#D4AF63]/35 dark:bg-[#0E2F29] dark:text-[#EBD08E] dark:hover:bg-[#153E36] cursor-pointer"
            >
              <Mic className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{tasmeeFixed ? m.footerFixed : m.footerAction}</span>
            </button>
          ) : (
            <div className="mt-2 flex min-h-[36px] w-full items-center justify-center gap-1.5 rounded-xl border border-[#0A5C49]/25 bg-[#0A5C49]/10 px-3 text-[11px] font-bold text-[#0A5C49] dark:border-[#D4AF63]/35 dark:bg-[#0E2F29] dark:text-[#EBD08E]">
              <Mic className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{m.footerAction}</span>
            </div>
          )}
        </div>
      );
    }

    // 4. WARSH LIBRARY, TAFSIR & MUTUN SCREEN
    if (screenId === 'library') {
      const m = t.screens.mockups.library;
      return (
        <div className="flex h-full flex-col justify-between px-3.5 py-2.5">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between border-b border-[#0A5C49]/12 pb-2 dark:border-[#D4AF63]/14">
              <p className="text-xs font-bold text-[#0F2923] dark:text-[#FAF5E8]">{m.header}</p>
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#0A5C49] dark:text-[#EBD08E]">
                <WifiOff className="h-3 w-3" aria-hidden="true" />
                <span>{m.offlineSaved}</span>
              </span>
            </div>

            {/* Warsh Reciter Player */}
            <div className="rounded-xl border border-[#B8892D]/28 bg-white p-3 dark:border-[#D4AF63]/24 dark:bg-[#051412]">
              <p className="mb-1 text-[10px] font-bold text-[#B8892D] dark:text-[#D4AF63]">
                {m.sectionWarsh}
              </p>
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-[#0F2923] dark:text-[#FAF5E8]">
                    {m.reciterName}
                  </p>
                  <p className="truncate text-[10px] text-[#5B736C] dark:text-[#96ACA2]">
                    {m.reciterMeta}
                  </p>
                </div>
                {interactive ? (
                  <button
                    type="button"
                    onClick={() => setAudioPlaying((p) => !p)}
                    aria-label={audioPlaying ? t.video.pauseLabel : t.video.playLabel}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0A5C49] text-[#FAF7F0] dark:bg-[#D4AF63] dark:text-[#04110F] cursor-pointer"
                  >
                    {audioPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  </button>
                ) : (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0A5C49] text-[#FAF7F0] dark:bg-[#D4AF63] dark:text-[#04110F]">
                    <Play className="h-3.5 w-3.5" />
                  </div>
                )}
              </div>
              <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#0A5C49]/12 dark:bg-[#11332C]">
                <div
                  className={`h-full rounded-full bg-[#B8892D] transition-all duration-300 dark:bg-[#D4AF63] ${
                    audioPlaying ? 'w-3/4' : 'w-2/5'
                  }`}
                />
              </div>
            </div>

            {/* Tafsir */}
            <div className="rounded-xl border border-[#0A5C49]/12 bg-[#FAF5E8]/75 p-2.5 dark:border-[#D4AF63]/14 dark:bg-[#08201C]">
              <p className="mb-0.5 text-[10px] font-bold text-[#0A5C49] dark:text-[#D4AF63]">
                {m.sectionTafsir}
              </p>
              <p className="mb-0.5 text-[11px] font-bold text-[#0F2923] dark:text-[#FAF5E8]">
                {m.tafsirTitle}
              </p>
              <p className="text-[10px] leading-relaxed text-[#4C665F] dark:text-[#B7C2BC]">
                {m.tafsirExcerpt}
              </p>
            </div>

            {/* Mutun */}
            <div className="rounded-xl border border-[#0A5C49]/12 bg-white p-2.5 dark:border-[#D4AF63]/14 dark:bg-[#08201C]">
              <div className="mb-0.5 flex items-center gap-1 text-[10px] font-bold text-[#B8892D] dark:text-[#D4AF63]">
                <Volume2 className="h-3 w-3" aria-hidden="true" />
                <span>{m.sectionMutun}</span>
              </div>
              <p className="text-[11px] font-medium text-[#2A473F] dark:text-[#D4DFD9]">
                {m.mutunTitle}
              </p>
            </div>
          </div>
        </div>
      );
    }

    // 5. ADHKAR LIST WITH INDIVIDUAL INTERACTIVE COUNTERS
    const m = t.screens.mockups.adhkar;
    return (
      <div className="flex h-full flex-col justify-between px-3.5 py-2.5">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between border-b border-[#0A5C49]/12 pb-2 dark:border-[#D4AF63]/14">
            <div>
              <p className="text-xs font-bold text-[#0F2923] dark:text-[#FAF5E8]">{m.header}</p>
              <p className="text-[10px] text-[#5B736C] dark:text-[#96ACA2]">{m.subtitle}</p>
            </div>
            {interactive ? (
              <button
                type="button"
                onClick={handleResetAdhkar}
                className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#0A5C49] hover:text-[#B8892D] dark:text-[#D4AF63] cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>{m.resetAll}</span>
              </button>
            ) : (
              <span className="inline-flex items-center gap-1 text-[10px] text-[#5B736C] dark:text-[#96ACA2]">
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>{m.resetAll}</span>
              </span>
            )}
          </div>

          <div className="space-y-2">
            {m.items.map((item) => {
              const count = adhkarCounts[item.id] ?? item.initial;
              const finished = count >= item.target;
              const pct = Math.min(100, Math.round((count / item.target) * 100));

              const inner = (
                <>
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <p
                      dir="rtl"
                      lang="ar"
                      className="font-quran text-right text-sm font-bold leading-snug text-[#102923] dark:text-[#FAF5E8]"
                    >
                      {item.text}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#0A5C49]/12 dark:bg-[#143B32]">
                      <div
                        style={{ width: `${pct}%` }}
                        className="h-full rounded-full bg-gradient-to-r from-[#0A5C49] to-[#B8892D] transition-all duration-200 dark:from-[#B8892D] dark:to-[#EBD08E]"
                      />
                    </div>
                    <span
                      className={`tabular-nums text-[11px] font-bold ${
                        finished
                          ? 'text-[#0A5C49] dark:text-[#7CE0B0]'
                          : 'text-[#9A6F1C] dark:text-[#EBD08E]'
                      }`}
                    >
                      {finished ? m.doneLabel : `${count}/${item.target}`}
                    </span>
                  </div>
                </>
              );

              if (interactive) {
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleTapDhikr(item.id, item.target)}
                    className={`w-full rounded-xl border p-2.5 text-start transition-all active:scale-[0.98] cursor-pointer ${
                      finished
                        ? 'border-[#0E7A5F]/40 bg-[#0E7A5F]/10 dark:border-[#4AD29E]/40 dark:bg-[#0D2E25]'
                        : 'border-[#B8892D]/22 bg-white hover:border-[#B8892D]/55 dark:border-[#D4AF63]/18 dark:bg-[#061815] dark:hover:border-[#D4AF63]/45'
                    }`}
                  >
                    {inner}
                  </button>
                );
              }

              return (
                <div
                  key={item.id}
                  className="w-full rounded-xl border border-[#B8892D]/22 bg-white p-2.5 text-start dark:border-[#D4AF63]/18 dark:bg-[#061815]"
                >
                  {inner}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  /**
   * Renders a full Warattil phone shell with top island + screen body + 5-item bottom nav bar.
   */
  const renderPhoneFrame = (screenId: PhoneTabId, interactive: boolean) => (
    <div className="flex h-full flex-col overflow-hidden rounded-[28px] border border-[#B8892D]/22 bg-[#FCF9F2] text-[#0F2923] dark:border-[#D4AF63]/20 dark:bg-gradient-to-b dark:from-[#0A2520] dark:to-[#051412] dark:text-[#F6F1E7]">
      {/* Notch / Status Bar */}
      <div className="flex items-center justify-between px-4 pb-1 pt-2.5 text-[10px] font-semibold text-[#5A726B] dark:text-[#8DA59B]">
        <span className="tabular-nums">9:41</span>
        <div className="h-1.5 w-14 rounded-full bg-[#0A5C49]/20 dark:bg-[#19453C]" aria-hidden="true" />
        <span className="text-[#0A5C49] dark:text-[#D4AF63]">{t.brand}</span>
      </div>

      {/* Screen Content Area */}
      <div className="flex-1 overflow-y-auto">{renderScreenBody(screenId, interactive)}</div>

      {/* Real Persistent Bottom Navigation Bar (المصحف، الورد، التسميع، المكتبة، الأذكار) */}
      <div className="grid grid-cols-5 border-t border-[#0A5C49]/12 bg-[#F3EDE0] px-1 py-1.5 dark:border-[#D4AF63]/16 dark:bg-[#04110F]">
        {PHONE_TABS.map(({ id, icon: Icon }) => {
          const isCurrent = screenId === id;
          const label = t.screens.bottomNav[id];

          if (interactive) {
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`flex flex-col items-center justify-center gap-0.5 rounded-lg py-1 text-[9.5px] font-bold transition-colors cursor-pointer ${
                  isCurrent
                    ? 'bg-[#0A5C49]/12 text-[#0A5C49] dark:bg-[#D4AF63]/18 dark:text-[#EBD08E]'
                    : 'text-[#5A726B] hover:text-[#0F2923] dark:text-[#869E94] dark:hover:text-[#F6F1E7]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="truncate">{label}</span>
              </button>
            );
          }

          return (
            <div
              key={id}
              className={`flex flex-col items-center justify-center gap-0.5 rounded-lg py-1 text-[9.5px] font-bold ${
                isCurrent
                  ? 'text-[#0A5C49] dark:text-[#EBD08E]'
                  : 'text-[#5A726B] dark:text-[#869E94]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="truncate">{label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );

  const allIds: PhoneTabId[] = ['mushaf', 'wird', 'tasmee', 'library', 'adhkar'];
  const activeIdx = allIds.indexOf(activeTab);
  const prevId = allIds[(activeIdx - 1 + allIds.length) % allIds.length];
  const nextId = allIds[(activeIdx + 1) % allIds.length];

  return (
    <section
      id="screenshots"
      className="relative overflow-hidden border-b border-[#0A5C49]/12 bg-[#F3EDE0]/75 py-20 transition-colors duration-500 dark:border-[#D4AF63]/14 dark:bg-[#061715] sm:py-28"
    >
      <div className="islamic-lattice pointer-events-none absolute inset-0 opacity-55" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="mb-2.5 text-sm font-semibold text-[#B8892D] dark:text-[#D4AF63]">
              {t.screens.kicker}
            </p>
            <h2
              className={`mb-4 font-bold text-[#0A3A2F] [text-wrap:balance] dark:text-[#FAF5E8] ${
                isAr
                  ? 'font-display-ar text-3xl leading-snug sm:text-4xl lg:text-5xl'
                  : 'font-display-en text-3xl leading-tight sm:text-4xl lg:text-5xl'
              }`}
            >
              {t.screens.heading}
            </h2>
            <IslamicDivider className="my-5" />
            <p className="text-base leading-relaxed text-[#37524B] dark:text-[#C2D1CA] sm:text-lg">
              {t.screens.subheading}
            </p>
          </div>
        </ScrollReveal>

        {/* External Screen Selector Tabs */}
        <div className="mb-12 flex justify-center">
          <div
            role="tablist"
            aria-label={t.screens.heading}
            className="inline-flex flex-wrap justify-center gap-1.5 rounded-2xl border border-[#0A5C49]/16 bg-white/80 p-1.5 shadow-sm backdrop-blur-md dark:border-[#D4AF63]/22 dark:bg-[#04110F]/90"
          >
            {t.screens.tabs.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`min-h-[42px] rounded-xl px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    selected
                      ? 'bg-[#0A5C49] text-[#FAF7F0] dark:bg-[#D4AF63] dark:text-[#04110F]'
                      : 'text-[#37524B] hover:bg-[#0A5C49]/10 hover:text-[#0A4A3C] dark:text-[#C2D1CA] dark:hover:bg-[#0C2923] dark:hover:text-[#FAF5E8]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Multi-Phone Stage with Floating Decorative Cards */}
        <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Side Preview Phone 1 (Sibling Overlay Button — zero nested buttons) */}
          <div className="hidden lg:col-span-3 lg:flex lg:justify-end">
            <div className="relative w-[245px] scale-90 rounded-[36px] border-2 border-[#B8892D]/25 bg-[#122621] p-2.5 opacity-65 transition-all duration-200 hover:scale-[0.94] hover:border-[#B8892D]/55 hover:opacity-95 dark:border-[#D4AF63]/22 dark:bg-[#061815] dark:hover:border-[#D4AF63]/50">
              <button
                type="button"
                onClick={() => setActiveTab(prevId)}
                aria-label={t.screens.tabs.find((x) => x.id === prevId)?.title}
                className="absolute inset-0 z-10 rounded-[36px] cursor-pointer"
              />
              <div aria-hidden="true" className="pointer-events-none h-[465px]">
                {renderPhoneFrame(prevId, false)}
              </div>
            </div>
          </div>

          {/* Center Active Interactive Phone + Floating Orbiting Cards */}
          <div className="relative flex flex-col items-center lg:col-span-6">
            {/* Floating Decorative Card — Start Top */}
            <div className="animate-float-card glass-card absolute -start-4 top-8 z-20 hidden max-w-[205px] rounded-2xl p-3.5 xl:block">
              <div className="flex items-start gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0A5C49]/12 text-[#0A5C49] dark:bg-[#D4AF63]/18 dark:text-[#EBD08E]">
                  <Flame className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[10.5px] font-medium text-[#5A726B] dark:text-[#96ACA2]">
                    {t.screens.floatingCards.streakTitle}
                  </p>
                  <p className="text-xs font-bold text-[#0F2923] dark:text-[#FAF5E8]">
                    {t.screens.floatingCards.streakValue}
                  </p>
                  <p className="text-[10px] text-[#5A726B] dark:text-[#8CA399]">
                    {t.screens.floatingCards.streakSub}
                  </p>
                </div>
              </div>
            </div>

            {/* Floating Decorative Card — End Bottom */}
            <div className="animate-float-card-delayed glass-card absolute -end-4 bottom-28 z-20 hidden max-w-[205px] rounded-2xl p-3.5 xl:block">
              <div className="flex items-start gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#B8892D]/16 text-[#9A6F1C] dark:bg-[#D4AF63]/18 dark:text-[#EBD08E]">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[10.5px] font-medium text-[#5A726B] dark:text-[#96ACA2]">
                    {t.screens.floatingCards.warshTitle}
                  </p>
                  <p className="text-xs font-bold text-[#0F2923] dark:text-[#FAF5E8]">
                    {t.screens.floatingCards.warshValue}
                  </p>
                  <p className="text-[10px] text-[#5A726B] dark:text-[#8CA399]">
                    {t.screens.floatingCards.warshSub}
                  </p>
                </div>
              </div>
            </div>

            {/* Active Phone Hardware Frame */}
            <div className="relative w-full max-w-[332px] rounded-[40px] border-2 border-[#B8892D]/50 bg-[#122621] p-3 shadow-[0_28px_72px_rgba(10,45,37,0.24)] dark:border-[#D4AF63]/55 dark:bg-[#061815] dark:shadow-[0_32px_80px_rgba(0,0,0,0.72)]">
              <div className="h-[520px]">{renderPhoneFrame(activeTab, true)}</div>
            </div>

            {/* Active Screen Caption */}
            <div className="mt-7 max-w-md text-center">
              <h3
                className={`mb-2 text-xl font-bold text-[#0A3A2F] dark:text-[#FAF5E8] ${
                  isAr ? 'font-display-ar text-2xl' : 'font-display-en text-2xl'
                }`}
              >
                {activeMeta.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#37524B] dark:text-[#C2D1CA]">
                {activeMeta.caption}
              </p>
            </div>
          </div>

          {/* Side Preview Phone 2 (Sibling Overlay Button — zero nested buttons) */}
          <div className="hidden lg:col-span-3 lg:flex lg:justify-start">
            <div className="relative w-[245px] scale-90 rounded-[36px] border-2 border-[#B8892D]/25 bg-[#122621] p-2.5 opacity-65 transition-all duration-200 hover:scale-[0.94] hover:border-[#B8892D]/55 hover:opacity-95 dark:border-[#D4AF63]/22 dark:bg-[#061815] dark:hover:border-[#D4AF63]/50">
              <button
                type="button"
                onClick={() => setActiveTab(nextId)}
                aria-label={t.screens.tabs.find((x) => x.id === nextId)?.title}
                className="absolute inset-0 z-10 rounded-[36px] cursor-pointer"
              />
              <div aria-hidden="true" className="pointer-events-none h-[465px]">
                {renderPhoneFrame(nextId, false)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
