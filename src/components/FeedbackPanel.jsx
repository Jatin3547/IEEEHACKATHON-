'use client';

import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { StarIcon } from '@heroicons/react/24/solid';
import { useAppStore } from '@/context/store-provider';

export default function FeedbackPanel({ companyId, companyName }) {
  const feedback = useAppStore((state) => state.feedback);
  const jobs = useAppStore((state) => state.jobs);
  const seniors = useAppStore((state) => state.seniors);
  const addFeedback = useAppStore((state) => state.addFeedback);
  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      rating: 5,
      comment: ''
    }
  });
  const [submitted, setSubmitted] = useState(false);

  const companyFeedback = useMemo(() => {
    return feedback
      .filter((item) => item.companyId === companyId)
      .map((item) => ({
        ...item,
        job: jobs.find((job) => job.id === item.jobId),
        senior: seniors.find((senior) => senior.id === item.seniorId)
      }));
  }, [feedback, jobs, seniors, companyId]);

  const companyJobs = useMemo(
    () => jobs.filter((job) => (companyName ? job.company === companyName : true)),
    [jobs, companyName]
  );

  const onSubmit = (data) => {
    addFeedback({
      ...data,
      companyId,
      jobId: data.jobId,
      seniorId: data.seniorId,
      rating: Number(data.rating),
      createdAt: new Date().toISOString().slice(0, 10)
    });
    setSubmitted(true);
    reset({ rating: 5, comment: '', jobId: '', seniorId: '' });
    setTimeout(() => setSubmitted(false), 1500);
  };

  return (
    <div className="glass-card space-y-6 p-6">
      <div>
        <h3 className="text-lg font-semibold text-slate dark:text-cream">Ratings & feedback</h3>
        <p className="text-xs text-slate/60 dark:text-cream/60">
          Record qualitative feedback for every successful hire. Ratings help seniors showcase impact across the community.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <label className="text-xs font-semibold uppercase tracking-wide text-slate/60 dark:text-cream/60">
            Job
            <select
              className="mt-2 w-full rounded-2xl border border-transparent bg-white/80 px-4 py-3 text-sm text-slate shadow-inner outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 dark:bg-slate-900/70 dark:text-cream"
              {...register('jobId', { required: true })}
            >
              <option value="">Select job</option>
              {companyJobs.map((job) => (
                <option key={job.id} value={job.id}>
                  {job.title}
                </option>
              ))}
            </select>
          </label>
          <label className="text-xs font-semibold uppercase tracking-wide text-slate/60 dark:text-cream/60">
            Senior talent
            <select
              className="mt-2 w-full rounded-2xl border border-transparent bg-white/80 px-4 py-3 text-sm text-slate shadow-inner outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 dark:bg-slate-900/70 dark:text-cream"
              {...register('seniorId', { required: true })}
            >
              <option value="">Select professional</option>
              {seniors.map((senior) => (
                <option key={senior.id} value={senior.id}>
                  {senior.name}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label className="text-xs font-semibold uppercase tracking-wide text-slate/60 dark:text-cream/60">
          Rating
          <div className="mt-2 flex items-center gap-2">
            <input
              type="range"
              min="1"
              max="5"
              step="0.5"
              className="flex-1"
              {...register('rating', { required: true })}
            />
            <StarIcon className="h-6 w-6 text-primary" />
          </div>
        </label>
        <textarea
          rows={4}
          placeholder="Describe outcomes, collaboration, and impact."
          className="w-full rounded-2xl border border-transparent bg-white/80 px-4 py-3 text-sm text-slate shadow-inner outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 dark:bg-slate-900/70 dark:text-cream"
          {...register('comment', { required: true })}
        />
        <button type="submit" className="btn-primary text-sm">
          Submit feedback
        </button>
      </form>

      {submitted && (
        <p className="rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-xs text-green-700 dark:border-green-900/50 dark:bg-green-900/20 dark:text-green-200">
          Feedback saved! Seniors can now view your rating on their dashboards.
        </p>
      )}

      <div className="space-y-4">
        {companyFeedback.map((entry) => (
          <div key={entry.id} className="rounded-2xl border border-primary/10 bg-white/80 p-4 dark:border-slate-700 dark:bg-slate-900/60">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate dark:text-cream">{entry.senior?.name}</p>
                <p className="text-xs text-slate/60 dark:text-cream/60">{entry.job?.title}</p>
              </div>
              <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                {entry.rating.toFixed(1)} ★
              </span>
            </div>
            <p className="mt-3 text-sm text-slate/80 dark:text-cream/80">“{entry.comment}”</p>
            <p className="mt-2 text-xs text-slate/60 dark:text-cream/60">Recorded on {entry.createdAt}</p>
          </div>
        ))}
        {companyFeedback.length === 0 && (
          <p className="text-xs text-slate/60 dark:text-cream/60">
            No feedback captured yet. Hire a senior and document their contributions for future engagements.
          </p>
        )}
      </div>
    </div>
  );
}

