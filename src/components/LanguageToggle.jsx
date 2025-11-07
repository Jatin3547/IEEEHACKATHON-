'use client';

import { useLanguage } from '@/context/language-context';

export default function LanguageToggle() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <button
      onClick={toggleLanguage}
      className="flex items-center gap-2 rounded-full border border-white/40 bg-white/70 px-4 py-2 text-sm font-semibold uppercase tracking-wide text-slate shadow-sm transition hover:bg-white dark:border-slate-600 dark:bg-slate-800 dark:text-cream"
    >
      {language === 'en' ? 'EN / HI' : 'HI / EN'}
    </button>
  );
}

