'use client';

import Link from 'next/link';
import { useLanguage } from '@/context/language-context';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="mt-16 border-t border-white/60 bg-white/80 py-10 text-sm text-slate dark:border-slate-800 dark:bg-slate-950/90 dark:text-cream">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="text-lg font-bold text-primary">SeniorConnect</p>
          <p className="mt-1 max-w-md text-sm text-slate/80 dark:text-cream/80">
            {t('hero.subtitle')}
          </p>
        </div>
        <div className="space-y-1">
          <p className="text-sm font-semibold uppercase tracking-wide text-slate/70 dark:text-cream/70">
            {t('footer.contact')}
          </p>
          <Link href="mailto:support@seniorconnect.com" className="block">
            {t('footer.email')}
          </Link>
          <a href="tel:+919876543210" className="block">
            {t('footer.phone')}
          </a>
          <p>{t('footer.address')}</p>
        </div>
      </div>
      <div className="mt-8 text-center text-xs text-slate/60 dark:text-cream/60">
        © {new Date().getFullYear()} SeniorConnect. All rights reserved.
      </div>
    </footer>
  );
}

