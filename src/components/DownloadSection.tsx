import React, { useState } from 'react';
import { Download, Mail, Smartphone, CheckCircle2 } from 'lucide-react';
import { Lang, Translations } from '../data/translations';
import {
  CornerOrnament,
  FloatingParticles,
  RubElHizbMark,
  SacredGeometricRosette,
} from './IslamicOrnaments';
import { MagneticCta, ScrollReveal } from './CreativePrimitives';

interface DownloadSectionProps {
  lang: Lang;
  t: Translations;
}

export const DownloadSection: React.FC<DownloadSectionProps> = ({ lang, t }) => {
  const isAr = lang === 'ar';
  const [downloadNotice, setDownloadNotice] = useState<string | null>(null);

  return (
    <section
      id="download"
      className="relative border-b border-[#0A5C49]/12 bg-[#F3EDE0]/75 py-20 transition-colors duration-500 dark:border-[#D4AF63]/14 dark:bg-[#061614] sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="glass-card relative overflow-hidden rounded-3xl px-6 py-12 text-center sm:px-12 sm:py-16">
            {/* Shifting subtle glow & rotating rosette */}
            <div className="islamic-lattice pointer-events-none absolute inset-0 opacity-60" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-36 -end-32 text-[#B8892D]/22 dark:text-[#D4AF63]/20"
            >
              <SacredGeometricRosette className="h-[360px] w-[360px]" />
            </div>
            <FloatingParticles />

            <CornerOrnament className="pointer-events-none absolute start-4 top-4 hidden h-9 w-9 text-[#B8892D] dark:text-[#D4AF63] sm:block" />
            <CornerOrnament className="pointer-events-none absolute end-4 bottom-4 hidden h-9 w-9 rotate-180 text-[#B8892D] dark:text-[#D4AF63] sm:block" />

            <div className="relative z-10 mx-auto max-w-2xl">
              <div className="mb-4 flex items-center justify-center gap-2 text-[#B8892D] dark:text-[#D4AF63]">
                <RubElHizbMark className="h-5 w-5" />
                <span className="text-sm font-semibold">{t.download.kicker}</span>
              </div>

              <h2
                className={`mb-4 font-bold text-[#0A3A2F] [text-wrap:balance] dark:text-[#FAF5E8] ${
                  isAr
                    ? 'font-display-ar text-3xl leading-snug sm:text-4xl lg:text-5xl'
                    : 'font-display-en text-3xl leading-tight sm:text-4xl lg:text-5xl'
                }`}
              >
                {t.download.heading}
              </h2>

              <p className="mb-8 text-base leading-relaxed text-[#37524B] dark:text-[#C4D0C9] sm:text-lg">
                {t.download.description}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <MagneticCta onClick={() => { window.location.href = 'https://github.com/KIRA222847584/warattil-site/releases/download/v1.0.0/Wartil_v20.8.0.apk'; }}>
                  <Download className="h-4.5 w-4.5" aria-hidden="true" />
                  <span>{t.download.primaryBtn}</span>
                </MagneticCta>

                <button
                  type="button"
                  onClick={() => setDownloadNotice(t.download.iosLabel)}
                  className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-xl border border-[#0A5C49]/25 bg-white/85 px-6 py-3 text-sm font-semibold text-[#0A4A3C] transition-colors hover:border-[#B8892D]/60 hover:bg-white dark:border-[#D4AF63]/35 dark:bg-[#08201C]/85 dark:text-[#FAF5E8] dark:hover:border-[#D4AF63]/65 dark:hover:bg-[#0D2E27] whitespace-nowrap cursor-pointer"
                >
                  <Smartphone className="h-4 w-4 text-[#B8892D] dark:text-[#D4AF63]" aria-hidden="true" />
                  <span>{t.download.iosLabel}</span>
                </button>
              </div>

              {downloadNotice && (
                <div
                  role="status"
                  className="mt-6 rounded-2xl border border-[#B8892D]/35 bg-[#FCF9F2] p-5 text-start dark:border-[#D4AF63]/32 dark:bg-[#051412]/92"
                >
                  <div className="mb-1.5 flex items-center gap-2 text-sm font-bold text-[#0A5C49] dark:text-[#EBD08E]">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#B8892D] dark:text-[#D4AF63]"
                      aria-hidden="true"
                    />
                    <span>
                      {downloadNotice} — {t.download.feedbackTitle}
                    </span>
                  </div>
                  <p className="mb-4 text-xs leading-relaxed text-[#4C665F] dark:text-[#B7C2BC] sm:text-sm">
                    {t.download.feedbackBody}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={`mailto:${t.email}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A5C49] underline underline-offset-4 hover:text-[#B8892D] dark:text-[#EBD08E] dark:hover:text-[#FAF5E8]"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setDownloadNotice(null)}
                      className="rounded-lg border border-[#0A5C49]/22 px-3 py-1.5 text-xs font-semibold text-[#0F2923] hover:border-[#B8892D]/55 dark:border-[#D4AF63]/28 dark:text-[#D4DFD9] dark:hover:text-[#FAF5E8] cursor-pointer"
                    >
                      {t.download.dismissBtn}
                    </button>
                  </div>
                </div>
              )}

              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs font-medium text-[#4D665E] dark:text-[#9BB0A6] sm:text-sm">
                {t.download.notes.map((note, idx) => (
                  <React.Fragment key={note}>
                    <span>{note}</span>
                    {idx < t.download.notes.length - 1 && (
                      <span className="text-[#B8892D]/60 dark:text-[#D4AF63]/55" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
