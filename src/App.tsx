import { useEffect, useState } from 'react';
import { Lang, Theme, TRANSLATIONS } from './data/translations';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeAndCounters } from './components/MarqueeAndCounters';
import { InteractiveTasmeeDemo } from './components/InteractiveTasmeeDemo';
import { FeaturesSection } from './components/FeaturesSection';
import { ScreenshotsSection } from './components/ScreenshotsSection';
import { PromoVideoSection } from './components/PromoVideoSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { DownloadSection } from './components/DownloadSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';

const LANG_STORAGE_KEY = 'warattil_lang';
const THEME_STORAGE_KEY = 'warattil_theme';

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'ar' || saved === 'en') {
        return saved;
      }
    } catch {
      // Ignore storage access errors
    }
    return 'ar';
  });

  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') {
        return saved;
      }
    } catch {
      // Ignore storage access errors
    }
    return 'dark';
  });

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t.metaTitle;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang, t.metaTitle]);

  useEffect(() => {
    const html = document.documentElement;
    if (theme === 'dark') {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#04110F' : '#FAF7F0');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const handleToggleLang = () => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  const handleToggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <div
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-[#FAF7F0] text-[#0F2923] transition-colors duration-500 dark:bg-[#04110F] dark:text-[#F6F1E7]"
    >
      <Navbar
        lang={lang}
        theme={theme}
        t={t}
        onToggleLang={handleToggleLang}
        onToggleTheme={handleToggleTheme}
      />
      <main>
        <HeroSection lang={lang} t={t} />
        <MarqueeAndCounters lang={lang} t={t} />
        <InteractiveTasmeeDemo lang={lang} t={t} />
        <FeaturesSection lang={lang} t={t} />
        <ScreenshotsSection lang={lang} t={t} />
        <PromoVideoSection lang={lang} t={t} />
        <HowItWorksSection lang={lang} t={t} />
        <DownloadSection lang={lang} t={t} />
        <FaqSection lang={lang} t={t} />
      </main>
      <Footer
        lang={lang}
        theme={theme}
        t={t}
        onToggleLang={handleToggleLang}
        onToggleTheme={handleToggleTheme}
      />
    </div>
  );
}
