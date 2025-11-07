'use client';

import { motion } from 'framer-motion';
import { useLanguage } from '@/context/language-context';

const stepColors = ['from-primary/30', 'from-primary/40', 'from-primary/50'];

export default function HowItWorks() {
  const { t } = useLanguage();
  const steps = t('howItWorks.steps', []);

  return (
    <section className="section-padding bg-white dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-2xl font-bold text-slate sm:text-3xl dark:text-cream"
        >
          {t('howItWorks.title')}
        </motion.h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-white via-white to-primary/5 p-6 shadow-soft dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-slate-900"
            >
              <span className={`absolute right-4 top-4 text-6xl font-black text-primary/10`}>{index + 1}</span>
              <h3 className="text-lg font-semibold text-slate dark:text-cream">{step.title}</h3>
              <p className="mt-3 text-sm text-slate/70 dark:text-cream/70">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

