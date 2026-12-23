import React, { useState } from 'react';
import { Globe, Menu, X, Download, Sun, Moon } from 'lucide-react';
import { Lang, Theme, Translations } from '../data/translations';

interface NavbarProps {
  lang: Lang;
  theme: Theme;
  t: Translations;
  onToggleLang: () => void;
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  theme,
  t,
  onToggleLang,
  onToggleTheme,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isAr = lang === 'ar';
  const isDark = theme === 'dark';

  const navLinks = [
    { href: '#tasmee-demo', label: isAr ? 'التسميع الصوتي' : 'Voice Tasmee‘' },
    { href: '#features', label: t.nav.features },
    { href: '#screenshots', label: t.nav.screens },
    { href: '#video', label: t.nav.video },
    { href: '#faq', label: t.nav.faq },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[#0A5C49]/12 bg-[#FAF7F0]/88 backdrop-blur-xl transition-colors duration-400 dark:border-[#D4AF63]/16 dark:bg-[#04110F]/85">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className={`font-bold text-[#0A4A3C] transition-colors hover:text-[#B8892D] dark:text-[#F6F1E7] dark:hover:text-[#EBD08E] whitespace-nowrap shrink-0 ${
            isAr ? 'font-display-ar text-3xl leading-none' : 'font-display-en text-2xl tracking-wide'
          }`}
        >
          {t.brand}
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label={isAr ? 'التنقل الرئيسي' : 'Primary navigation'}
          className="hidden items-center gap-6 lg:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-sm font-medium text-[#37524B] transition-colors duration-150 hover:text-[#0A4A3C] dark:text-[#C2D1CA] dark:hover:text-[#F6F1E7] whitespace-nowrap shrink-0 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-center after:scale-x-0 after:bg-[#B8892D] dark:after:bg-[#D4AF63] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Theme Toggle (Sun/Moon), Language Switcher, and Primary CTA */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Animated Sun / Moon Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? t.nav.switchToLight : t.nav.switchToDark}
            title={isDark ? t.nav.switchToLight : t.nav.switchToDark}
            className="relative inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg border border-[#0A5C49]/20 bg-white/80 text-[#0A5C49] transition-all duration-200 hover:border-[#B8892D]/60 hover:text-[#B8892D] dark:border-[#D4AF63]/28 dark:bg-[#09211D]/85 dark:text-[#EBD08E] dark:hover:border-[#D4AF63]/65 cursor-pointer"
          >
            <Sun
              className={`h-4.5 w-4.5 transition-all duration-300 ${
                isDark
                  ? 'rotate-0 scale-100 opacity-100'
                  : 'pointer-events-none absolute rotate-90 scale-0 opacity-0'
              }`}
              aria-hidden="true"
            />
            <Moon
              className={`h-4.5 w-4.5 transition-all duration-300 ${
                !isDark
                  ? 'rotate-0 scale-100 opacity-100'
                  : 'pointer-events-none absolute -rotate-90 scale-0 opacity-0'
              }`}
              aria-hidden="true"
            />
          </button>

          {/* Bilingual Toggle */}
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={t.nav.switchLangLabel}
            title={t.nav.switchLangLabel}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#0A5C49]/20 bg-white/80 px-3 text-xs font-semibold text-[#0A4A3C] transition-colors duration-150 hover:border-[#B8892D]/60 hover:text-[#B8892D] dark:border-[#D4AF63]/28 dark:bg-[#09211D]/85 dark:text-[#EBD08E] dark:hover:border-[#D4AF63]/65 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.nav.switchLangShort}</span>
          </button>

          {/* Primary CTA */}
          <a
            href="#download"
            className="btn-shine hidden h-10 items-center gap-2 rounded-lg bg-[#0A5C49] px-4 text-xs font-bold text-[#FAF7F0] shadow-sm transition-all duration-150 hover:bg-[#0E6E58] dark:bg-[#D4AF63] dark:text-[#04110F] dark:hover:bg-[#EBD08E] sm:inline-flex whitespace-nowrap shrink-0"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.nav.download}</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#0A5C49]/20 bg-white/80 text-[#0F2923] transition-colors hover:border-[#B8892D]/55 dark:border-[#D4AF63]/22 dark:bg-[#09211D]/85 dark:text-[#F6F1E7] lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#0A5C49]/12 bg-[#FAF7F0]/96 px-4 pb-5 pt-3 backdrop-blur-xl dark:border-[#D4AF63]/15 dark:bg-[#051613]/96 lg:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#1A3A33] transition-colors hover:bg-[#0A5C49]/10 hover:text-[#0A5C49] dark:text-[#D6DFDA] dark:hover:bg-[#0B2621] dark:hover:text-[#EBD08E]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#download"
              onClick={() => setMobileOpen(false)}
              className="btn-shine mt-3 flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0A5C49] px-4 text-sm font-bold text-[#FAF7F0] transition-colors hover:bg-[#0E6E58] dark:bg-[#D4AF63] dark:text-[#04110F] dark:hover:bg-[#EBD08E]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{t.nav.download}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
