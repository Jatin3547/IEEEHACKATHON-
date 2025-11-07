'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useLanguage } from '@/context/language-context';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-cream to-white section-padding">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-4 text-center sm:px-6">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-full border border-primary/30 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary"
        >
          SeniorConnect Platform
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-3xl font-extrabold text-slate sm:text-5xl dark:text-cream"
        >
          {t('hero.title')}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="max-w-2xl text-base text-slate/80 sm:text-lg dark:text-cream/80"
        >
          {t('hero.subtitle')}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <Link href="/senior/register" className="btn-primary">
            {t('hero.seniorCta')}
          </Link>
          <Link href="/company/register" className="btn-secondary">
            {t('hero.companyCta')}
          </Link>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 }}
          className="glass-card mt-6 w-full max-w-4xl p-6 text-left"
        >
          <h3 className="text-lg font-semibold text-primary">Trusted by leading organisations</h3>
          <p className="mt-2 text-sm text-slate/70 dark:text-cream/70">
            We support secure contracts, transparent payments, and a 10% commission that powers personalised guidance for every successful match.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

