import React, { useState } from 'react';
import {
  Mic,
  BookOpen,
  CalendarCheck2,
  Compass,
  HeartHandshake,
  Library,
  WifiOff,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react';
import { Lang, Translations } from '../data/translations';
import { IslamicDivider } from './IslamicOrnaments';
import { ScrollReveal, TiltGlowCard } from './CreativePrimitives';

interface FeaturesSectionProps {
  lang: Lang;
  t: Translations;
}

const FEATURE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  tasmee: Mic,
  memorization: BookOpen,
  wird: CalendarCheck2,
  khatma: Compass,
  adhkar: HeartHandshake,
  library: Library,
  offline: WifiOff,
  free: ShieldCheck,
};

export const FeaturesSection: React.FC<FeaturesSectionProps> = ({ lang, t }) => {
  const isAr = lang === 'ar';
  const [tasmeeErrorMode, setTasmeeErrorMode] = useState(true);
  const [libraryTab, setLibraryTab] = useState<'warsh' | 'tafsir' | 'mutun'>('warsh');

  const items = t.features.items;

  return (
    <section
      id="features"
      className="relative border-b border-[#0A5C49]/12 bg-[#F3EDE0]/65 py-20 transition-colors duration-500 dark:border-[#D4AF63]/14 dark:bg-[#061614] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <p className="mb-2.5 text-sm font-semibold text-[#B8892D] dark:text-[#D4AF63]">
              {t.features.kicker}
            </p>
            <h2
              className={`mb-4 font-bold text-[#0A3A2F] [text-wrap:balance] dark:text-[#FAF5E8] ${
                isAr
                  ? 'font-display-ar text-3xl leading-snug sm:text-4xl lg:text-5xl'
                  : 'font-display-en text-3xl leading-tight sm:text-4xl lg:text-5xl'
              }`}
            >
              {t.features.heading}
            </h2>
            <IslamicDivider className="my-5" />
            <p className="text-base leading-relaxed text-[#37524B] dark:text-[#C2D1CA] sm:text-lg">
              {t.features.subheading}
            </p>
          </div>
        </ScrollReveal>

        {/* Asymmetric 3D Tilt + Glow Bento Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {items.map((feature, idx) => {
            const Icon = FEATURE_ICONS[feature.id] || BookOpen;

            if (feature.id === 'tasmee') {
              return (
                <ScrollReveal key={feature.id} delayMs={idx * 40} className="lg:col-span-7">
                  <TiltGlowCard className="h-full rounded-2xl p-6 sm:p-8">
                    <div>
                      <div className="mb-4 flex items-center justify-between gap-4">
                        <span className="tabular-nums text-sm font-semibold text-[#B8892D] dark:text-[#D4AF63]">
                          {feature.number} · {feature.subtitle}
                        </span>
                        <Icon
                          className="h-5 w-5 shrink-0 text-[#0A5C49] dark:text-[#D4AF63]"
                          aria-hidden="true"
                        />
                      </div>
                      <h3
                        className={`mb-3 font-bold text-[#0A3A2F] dark:text-[#FAF5E8] ${
                          isAr
                            ? 'font-display-ar text-2xl sm:text-3xl'
                            : 'font-display-en text-2xl sm:text-3xl'
                        }`}
                      >
                        {feature.title}
                      </h3>
                      <p className="mb-6 max-w-2xl text-sm leading-relaxed text-[#37524B] dark:text-[#C4D0C9] sm:text-base">
                        {feature.description}
                      </p>
                    </div>

                    {/* Interactive Mini Preview */}
                    <div className="rounded-xl border border-[#B8892D]/22 bg-[#FCF9F2] p-4 dark:border-[#D4AF63]/16 dark:bg-[#051412]/85 sm:p-5">
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                        <span className="text-xs font-medium text-[#5A726B] dark:text-[#A9B9B1]">
                          {t.features.tasmeeInteractive.prompt}
                        </span>
                        <div className="inline-flex rounded-lg border border-[#0A5C49]/16 bg-white p-1 dark:border-[#D4AF63]/22 dark:bg-[#081F1B]">
                          <button
                            type="button"
                            onClick={() => setTasmeeErrorMode(true)}
                            className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                              tasmeeErrorMode
                                ? 'bg-[#0A5C49] text-[#FAF7F0] dark:bg-[#D4AF63] dark:text-[#04110F]'
                                : 'text-[#4C665F] hover:text-[#0A3A2F] dark:text-[#B7C2BC] dark:hover:text-[#FAF5E8]'
                            }`}
                          >
                            {t.features.tasmeeInteractive.toggleError}
                          </button>
                          <button
                            type="button"
                            onClick={() => setTasmeeErrorMode(false)}
                            className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                              !tasmeeErrorMode
                                ? 'bg-[#0A5C49] text-[#FAF7F0] dark:bg-[#D4AF63] dark:text-[#04110F]'
                                : 'text-[#4C665F] hover:text-[#0A3A2F] dark:text-[#B7C2BC] dark:hover:text-[#FAF5E8]'
                            }`}
                          >
                            {t.features.tasmeeInteractive.toggleCorrect}
                          </button>
                        </div>
                      </div>

                      <p
                        dir="rtl"
                        lang="ar"
                        className="font-quran py-2 text-center text-2xl text-[#0F2923] dark:text-[#FAF5E8] sm:text-[26px]"
                      >
                        أَوْ زِدْ عَلَيْهِ وَرَتِّلِ الْقُرْآنَ{' '}
                        {tasmeeErrorMode ? (
                          <span className="rounded-md border border-[#D1493B]/65 bg-[#D1493B]/15 px-2 py-0.5 text-[#B3281C] underline decoration-[#D1493B] decoration-wavy underline-offset-4 dark:bg-[#D1493B]/25 dark:text-[#FFD6CE]">
                            تَرْتِيلًا
                          </span>
                        ) : (
                          <span className="rounded-md bg-[#0E7A5F]/15 px-2 py-0.5 text-[#084C3B] dark:bg-[#2A6F56]/35 dark:text-[#9CE5C0]">
                            تَرْتِيلًا
                          </span>
                        )}
                      </p>

                      <div className="mt-3 flex items-start gap-2.5 border-t border-[#0A5C49]/10 pt-3 text-xs leading-relaxed dark:border-[#D4AF63]/14">
                        {tasmeeErrorMode ? (
                          <AlertTriangle
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#C5392B] dark:text-[#F29C84]"
                            aria-hidden="true"
                          />
                        ) : (
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#0A5C49] dark:text-[#7CE0B0]"
                            aria-hidden="true"
                          />
                        )}
                        <div>
                          <p
                            className={`font-semibold ${
                              tasmeeErrorMode
                                ? 'text-[#B3281C] dark:text-[#FFD7CC]'
                                : 'text-[#0A5C49] dark:text-[#A8F0CC]'
                            }`}
                          >
                            {tasmeeErrorMode
                              ? t.features.tasmeeInteractive.errorBadge
                              : t.features.tasmeeInteractive.correctBadge}
                          </p>
                          <p className="mt-0.5 text-[#5A726B] dark:text-[#A9B9B1]">
                            {tasmeeErrorMode
                              ? t.features.tasmeeInteractive.noteError
                              : t.features.tasmeeInteractive.noteCorrect}
                          </p>
                        </div>
                      </div>
                    </div>
                  </TiltGlowCard>
                </ScrollReveal>
              );
            }

            if (feature.id === 'memorization') {
              return (
                <ScrollReveal key={feature.id} delayMs={idx * 40} className="lg:col-span-5">
                  <TiltGlowCard className="h-full rounded-2xl p-6 sm:p-8">
                    <div>
                      <div className="mb-4 flex items-center justify-between gap-4">
                        <span className="tabular-nums text-sm font-semibold text-[#B8892D] dark:text-[#D4AF63]">
                          {feature.number} · {feature.subtitle}
                        </span>
                        <Icon
                          className="h-5 w-5 shrink-0 text-[#0A5C49] dark:text-[#D4AF63]"
                          aria-hidden="true"
                        />
                      </div>
                      <h3
                        className={`mb-3 font-bold text-[#0A3A2F] dark:text-[#FAF5E8] ${
                          isAr
                            ? 'font-display-ar text-2xl sm:text-3xl'
                            : 'font-display-en text-2xl sm:text-3xl'
                        }`}
                      >
                        {feature.title}
                      </h3>
                      <p className="mb-6 text-sm leading-relaxed text-[#37524B] dark:text-[#C4D0C9] sm:text-base">
                        {feature.description}
                      </p>
                    </div>

                    <div className="space-y-3 border-t border-[#0A5C49]/12 pt-5 dark:border-[#D4AF63]/14">
                      {[
                        {
                          label: isAr ? 'الحفظ الجديد · سورة لقمان' : 'New Memorization · Surah Luqman',
                          pct: 78,
                          val: isAr ? '٧٨٪' : '78%',
                        },
                        {
                          label: isAr ? 'المراجعة القريبة · آخر ٥ أحزاب' : 'Near Review · Last 5 Hizbs',
                          pct: 92,
                          val: isAr ? '٩٢٪' : '92%',
                        },
                        {
                          label: isAr ? 'المراجعة البعيدة · جزء عمّ وتبارك' : 'Distant Review · Juz ‘Amma & Tabarak',
                          pct: 86,
                          val: isAr ? '٨٦٪' : '86%',
                        },
                      ].map((row) => (
                        <div key={row.label}>
                          <div className="mb-1.5 flex items-center justify-between text-xs">
                            <span className="font-medium text-[#2A473F] dark:text-[#D4DFD9]">
                              {row.label}
                            </span>
                            <span className="tabular-nums font-bold text-[#0A5C49] dark:text-[#EBD08E]">
                              {row.val}
                            </span>
                          </div>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#0A5C49]/12 dark:bg-[#061815]">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#0A5C49] to-[#B8892D] dark:from-[#9E8145] dark:to-[#EBD08E]"
                              style={{ width: `${row.pct}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </TiltGlowCard>
                </ScrollReveal>
              );
            }

            if (feature.id === 'library') {
              return (
                <ScrollReveal
                  key={feature.id}
                  delayMs={idx * 40}
                  className="md:col-span-2 lg:col-span-8"
                >
                  <TiltGlowCard className="h-full rounded-2xl p-6 sm:p-8">
                    <div>
                      <div className="mb-4 flex items-center justify-between gap-4">
                        <span className="tabular-nums text-sm font-semibold text-[#B8892D] dark:text-[#D4AF63]">
                          {feature.number} · {feature.subtitle}
                        </span>
                        <Icon
                          className="h-5 w-5 shrink-0 text-[#0A5C49] dark:text-[#D4AF63]"
                          aria-hidden="true"
                        />
                      </div>

                      <h3
                        className={`mb-3 max-w-2xl font-bold text-[#0A3A2F] dark:text-[#FAF5E8] ${
                          isAr
                            ? 'font-display-ar text-2xl sm:text-3xl'
                            : 'font-display-en text-2xl sm:text-3xl'
                        }`}
                      >
                        {feature.title}
                      </h3>
                      <p className="mb-6 max-w-2xl text-sm leading-relaxed text-[#37524B] dark:text-[#C4D0C9] sm:text-base">
                        {feature.description}
                      </p>

                      {/* Functional Segmented Library Explorer */}
                      <div className="mb-4 inline-flex flex-wrap gap-1 rounded-xl border border-[#0A5C49]/16 bg-[#FAF7F0] p-1 dark:border-[#D4AF63]/22 dark:bg-[#051412]/85">
                        {t.features.libraryPreview.tabs.map((tab) => (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setLibraryTab(tab.id)}
                            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                              libraryTab === tab.id
                                ? 'bg-[#0A5C49] text-[#FAF7F0] dark:bg-[#D4AF63] dark:text-[#04110F]'
                                : 'text-[#37524B] hover:text-[#0A3A2F] dark:text-[#C4D0C9] dark:hover:text-[#FAF5E8]'
                            }`}
                          >
                            {tab.label}
                          </button>
                        ))}
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        {t.features.libraryPreview.items[libraryTab].map((entry) => (
                          <div
                            key={entry.title}
                            className="rounded-xl border border-[#0A5C49]/12 bg-white/90 p-3.5 dark:border-[#D4AF63]/16 dark:bg-[#051513]/85"
                          >
                            <p className="mb-1 text-sm font-bold text-[#0F2923] dark:text-[#FAF5E8]">
                              {entry.title}
                            </p>
                            <p className="text-xs leading-relaxed text-[#5A726B] dark:text-[#9BB0A6]">
                              {entry.meta}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </TiltGlowCard>
                </ScrollReveal>
              );
            }

            if (feature.id === 'free') {
              return (
                <ScrollReveal
                  key={feature.id}
                  delayMs={idx * 40}
                  className="md:col-span-2 lg:col-span-12"
                >
                  <TiltGlowCard className="rounded-2xl p-6 sm:p-8">
                    <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                      <div className="lg:col-span-8">
                        <div className="mb-3 flex items-center gap-3">
                          <Icon
                            className="h-5 w-5 shrink-0 text-[#0A5C49] dark:text-[#D4AF63]"
                            aria-hidden="true"
                          />
                          <span className="tabular-nums text-sm font-semibold text-[#B8892D] dark:text-[#D4AF63]">
                            {feature.number} · {feature.subtitle}
                          </span>
                        </div>
                        <h3
                          className={`mb-2.5 font-bold text-[#0A3A2F] dark:text-[#FAF5E8] ${
                            isAr
                              ? 'font-display-ar text-2xl sm:text-3xl'
                              : 'font-display-en text-2xl sm:text-3xl'
                          }`}
                        >
                          {feature.title}
                        </h3>
                        <p className="max-w-3xl text-sm leading-relaxed text-[#37524B] dark:text-[#C4D0C9] sm:text-base">
                          {feature.description}
                        </p>
                      </div>
                      <div className="flex flex-col gap-2.5 border-t border-[#0A5C49]/12 pt-4 dark:border-[#D4AF63]/16 lg:col-span-4 lg:border-s lg:border-t-0 lg:ps-8 lg:pt-0">
                        {feature.detailPoints.map((pt) => (
                          <div
                            key={pt}
                            className="flex items-center gap-2.5 text-sm font-semibold text-[#0A5C49] dark:text-[#EBD08E]"
                          >
                            <CheckCircle2
                              className="h-4 w-4 shrink-0 text-[#B8892D] dark:text-[#D4AF63]"
                              aria-hidden="true"
                            />
                            <span>{pt}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </TiltGlowCard>
                </ScrollReveal>
              );
            }

            const colSpanClass =
              feature.id === 'wird' ||
              feature.id === 'khatma' ||
              feature.id === 'adhkar' ||
              feature.id === 'offline'
                ? 'lg:col-span-4'
                : 'lg:col-span-4';

            return (
              <ScrollReveal key={feature.id} delayMs={idx * 40} className={colSpanClass}>
                <TiltGlowCard className="h-full rounded-2xl p-6 sm:p-7">
                  <div>
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <span className="tabular-nums text-xs font-semibold text-[#B8892D] dark:text-[#D4AF63]">
                        {feature.number} · {feature.subtitle}
                      </span>
                      <Icon
                        className="h-5 w-5 shrink-0 text-[#0A5C49] dark:text-[#D4AF63]"
                        aria-hidden="true"
                      />
                    </div>

                    <h3
                      className={`mb-2.5 font-bold text-[#0A3A2F] dark:text-[#FAF5E8] ${
                        isAr ? 'font-display-ar text-2xl' : 'font-display-en text-2xl'
                      }`}
                    >
                      {feature.title}
                    </h3>
                    <p className="mb-5 text-sm leading-relaxed text-[#37524B] dark:text-[#C4D0C9]">
                      {feature.description}
                    </p>
                  </div>

                  <ul className="space-y-2 border-t border-[#0A5C49]/12 pt-4 text-xs text-[#4C665F] dark:border-[#D4AF63]/14 dark:text-[#A9B9B1]">
                    {feature.detailPoints.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B8892D] dark:bg-[#D4AF63]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </TiltGlowCard>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
