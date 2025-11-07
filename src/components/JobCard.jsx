'use client';

import { BriefcaseIcon, MapPinIcon, SparklesIcon } from '@heroicons/react/24/outline';
import { motion } from 'framer-motion';

export default function JobCard({ job, ctaLabel = 'View Details', onAction }) {
  return (
    <motion.div
      layout
      className="flex h-full flex-col justify-between rounded-3xl border border-primary/10 bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-700 dark:bg-slate-900"
    >
      <div>
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-slate dark:text-cream">{job.title}</h3>
            <p className="mt-1 text-sm text-slate/70 dark:text-cream/70">{job.company}</p>
          </div>
          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
            {job.workType}
          </span>
        </div>
        <p className="mt-4 text-sm text-slate/80 dark:text-cream/80">{job.description}</p>
        <div className="mt-6 space-y-2 text-sm text-slate/70 dark:text-cream/70">
          <p className="flex items-center gap-2">
            <MapPinIcon className="h-5 w-5 text-primary" /> {job.location}
          </p>
          <p className="flex items-center gap-2">
            <BriefcaseIcon className="h-5 w-5 text-primary" /> {job.experience}
          </p>
          <p className="flex items-center gap-2">
            <SparklesIcon className="h-5 w-5 text-primary" /> {job.rate}
          </p>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {job.skills.map((skill) => (
            <span key={skill} className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              {skill}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-8 flex items-center justify-between text-xs text-slate/60 dark:text-cream/60">
        <span>{job.postedAt}</span>
        <button
          onClick={() => onAction?.(job)}
          className="rounded-full bg-primary px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white transition hover:bg-primary-dark"
        >
          {ctaLabel}
        </button>
      </div>
    </motion.div>
  );
}

