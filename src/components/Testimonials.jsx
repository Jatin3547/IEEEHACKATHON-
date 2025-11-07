'use client';

import { StarIcon } from '@heroicons/react/24/solid';
import { motion } from 'framer-motion';
import { useLanguage } from '@/context/language-context';

const testimonials = [
  {
    name: 'Girish Nair',
    title: 'Retired Operations Head',
    quote:
      'SeniorConnect helped me find meaningful consultancy work within two weeks. The team ensured a smooth onboarding and timely payments.',
    rating: 5
  },
  {
    name: 'BlueOrbit Tech',
    title: 'Talent Partner',
    quote:
      'We hired two senior advisors who transformed our onboarding processes. The commission is worth the curated matches we receive.',
    rating: 4.5
  },
  {
    name: 'Meena Gupta',
    title: 'Learning & Development Coach',
    quote:
      'The platform values our experience. I love the flexibility to choose assignments that match my time and interests.',
    rating: 5
  }
];

export default function Testimonials() {
  const { t } = useLanguage();

  return (
    <section className="section-padding bg-cream/60 dark:bg-slate-900/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-2xl font-bold text-slate sm:text-3xl dark:text-cream"
        >
          {t('testimonials.title')}
        </motion.h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.figure
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
              className="flex h-full flex-col rounded-3xl border border-primary/10 bg-white p-6 shadow-soft dark:border-slate-700 dark:bg-slate-900"
            >
              <div className="flex items-center gap-1 text-primary">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} className={`h-5 w-5 ${i + 1 <= Math.round(item.rating) ? 'text-primary' : 'text-primary/30'}`} />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-sm text-slate/80 dark:text-cream/80">“{item.quote}”</blockquote>
              <figcaption className="mt-6">
                <p className="text-sm font-semibold text-slate dark:text-cream">{item.name}</p>
                <p className="text-xs text-slate/70 dark:text-cream/70">{item.title}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

