'use client';

import { useMemo } from 'react';
import JobFilters from './JobFilters';
import JobCard from './JobCard';
import { useAppStore } from '@/context/store-provider';
import { filterJobs } from '@/lib/store';

export default function HomeJobs() {
  const jobs = useAppStore((state) => state.jobs);
  const filters = useAppStore((state) => state.filters);

  const filteredJobs = useMemo(() => filterJobs(jobs, filters), [jobs, filters]);

  return (
    <section className="section-padding bg-transparent">
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6">
        <div className="space-y-4 text-center">
          <h2 className="text-2xl font-bold text-slate dark:text-cream sm:text-3xl">Featured Opportunities</h2>
          <p className="text-sm text-slate/70 dark:text-cream/70">
            Discover roles curated for experienced professionals across India. Filter by skills, work style, and geography.
          </p>
        </div>
        <JobFilters />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredJobs.map((job) => (
            <JobCard key={job.id} job={job} ctaLabel="Apply" />
          ))}
        </div>
        {filteredJobs.length === 0 && (
          <p className="text-center text-sm text-slate/60 dark:text-cream/60">
            No roles match your filters yet. Try adjusting the filters or check back soon.
          </p>
        )}
      </div>
    </section>
  );
}

