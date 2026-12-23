import React, { useState } from 'react';
import { Mail, Copy, Check, Globe, Sun, Moon } from 'lucide-react';
import { Lang, Theme, Translations } from '../data/translations';
import { RubElHizbMark } from './IslamicOrnaments';

interface FooterProps {
  lang: Lang;
  theme: Theme;
  t: Translations;
  onToggleLang: () => void;
  onToggleTheme: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  theme,
  t,
  onToggleLang,
  onToggleTheme,
}) => {
  const isAr = lang === 'ar';
  const isDark = theme === 'dark';
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(t.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer className="bg-[#EFE8D9] pb-12 pt-16 text-[#37524B] transition-colors duration-500 dark:bg-[#030D0B] dark:text-[#B7C2BC]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-[#0A5C49]/14 pb-12 dark:border-[#D4AF63]/14 md:grid-cols-12">
          {/* Brand & Mission */}
          <div className="md:col-span-5">
            <div className="mb-4 flex items-center gap-3">
              <RubElHizbMark className="h-6 w-6 text-[#B8892D] dark:text-[#D4AF63]" />
              <span
                className={`font-bold text-[#0A3A2F] dark:text-[#FAF5E8] ${
                  isAr ? 'font-display-ar text-3xl' : 'font-display-en text-2xl tracking-wide'
                }`}
              >
                {t.brand}
              </span>
            </div>

            <p
              dir="rtl"
              lang="ar"
              className="font-quran mb-3 text-lg font-bold text-[#9A6F1C] dark:text-[#EBD08E]"
            >
              {t.footer.closingVerse}
            </p>
            <p className="max-w-md text-sm leading-relaxed text-[#4C665F] dark:text-[#9BB0A6]">
              {t.footer.description}
            </p>
          </div>

          {/* Navigation Mirror */}
          <div className="md:col-span-3">
            <h3 className="mb-4 text-sm font-bold text-[#0A3A2F] dark:text-[#FAF5E8]">
              {t.footer.linksTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="#tasmee-demo"
                  className="transition-colors hover:text-[#0A5C49] dark:hover:text-[#EBD08E]"
                >
                  {isAr ? 'التسميع الصوتي' : 'Voice Tasmee‘'}
                </a>
              </li>
              <li>
                <a
                  href="#features"
                  className="transition-colors hover:text-[#0A5C49] dark:hover:text-[#EBD08E]"
                >
                  {t.nav.features}
                </a>
              </li>
              <li>
                <a
                  href="#screenshots"
                  className="transition-colors hover:text-[#0A5C49] dark:hover:text-[#EBD08E]"
                >
                  {t.nav.screens}
                </a>
              </li>
              <li>
                <a
                  href="#video"
                  className="transition-colors hover:text-[#0A5C49] dark:hover:text-[#EBD08E]"
                >
                  {t.nav.video}
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="transition-colors hover:text-[#0A5C49] dark:hover:text-[#EBD08E]"
                >
                  {t.nav.faq}
                </a>
              </li>
              <li>
                <a
                  href="#download"
                  className="transition-colors hover:text-[#0A5C49] dark:hover:text-[#EBD08E]"
                >
                  {t.nav.download}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Switches */}
          <div className="md:col-span-4">
            <h3 className="mb-4 text-sm font-bold text-[#0A3A2F] dark:text-[#FAF5E8]">
              {t.footer.contactTitle}
            </h3>
            <p className="mb-3 text-sm text-[#4C665F] dark:text-[#9BB0A6]">
              {t.footer.contactHint}
            </p>

            <div className="mb-4 flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${t.email}`}
                dir="ltr"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#0A5C49]/22 bg-white/85 px-3.5 py-2 text-sm font-semibold text-[#0A4A3C] transition-colors hover:border-[#B8892D]/55 dark:border-[#D4AF63]/28 dark:bg-[#081E1A] dark:text-[#EBD08E] dark:hover:border-[#D4AF63]/60"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#0A5C49]/18 bg-white/70 px-3 py-2 text-xs font-semibold text-[#2E4B43] transition-colors hover:border-[#B8892D]/50 dark:border-[#D4AF63]/20 dark:bg-[#071A17] dark:text-[#C4D0C9] dark:hover:text-[#FAF5E8] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#0A5C49] dark:text-[#7CE0B0]" aria-hidden="true" />
                    <span>{t.footer.copiedEmail}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.footer.copyEmail}</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onToggleLang}
                className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[#0A4A3C] transition-colors hover:text-[#B8892D] dark:text-[#C4D0C9] dark:hover:text-[#EBD08E] cursor-pointer"
              >
                <Globe className="h-4 w-4 text-[#B8892D] dark:text-[#D4AF63]" aria-hidden="true" />
                <span>{t.nav.switchLangLabel}</span>
              </button>

              <button
                type="button"
                onClick={onToggleTheme}
                className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[#0A4A3C] transition-colors hover:text-[#B8892D] dark:text-[#C4D0C9] dark:hover:text-[#EBD08E] cursor-pointer"
              >
                {isDark ? (
                  <Sun className="h-4 w-4 text-[#D4AF63]" aria-hidden="true" />
                ) : (
                  <Moon className="h-4 w-4 text-[#B8892D]" aria-hidden="true" />
                )}
                <span>{isDark ? t.nav.switchToLight : t.nav.switchToDark}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 text-xs text-[#5A726B] dark:text-[#84998F] sm:flex-row">
          <p>{t.footer.copyright}</p>
          <p>{t.footer.waqfNote}</p>
        </div>
      </div>
    </footer>
  );
};
