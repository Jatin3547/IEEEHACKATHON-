'use client';

import { useAppStore } from '@/context/store-provider';
import { useMemo } from 'react';

const statusColors = {
  Applied: 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-cream',
  Shortlisted: 'bg-primary/10 text-primary',
  Hired: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-200'
};

export default function ApplicationStatus({ seniorId }) {
  const applications = useAppStore((state) => state.applications);
  const jobs = useAppStore((state) => state.jobs);

  const data = useMemo(() => {
    return applications
      .filter((application) => application.seniorId === seniorId)
      .map((application) => ({
        ...application,
        job: jobs.find((job) => job.id === application.jobId)
      }));
  }, [applications, jobs, seniorId]);

  return (
    <div className="glass-card overflow-hidden">
      <table className="min-w-full divide-y divide-white/50 text-sm dark:divide-slate-800">
        <thead className="bg-primary/10 text-left text-xs uppercase tracking-wide text-primary">
          <tr>
            <th className="px-6 py-4">Role</th>
            <th className="px-6 py-4">Company</th>
            <th className="px-6 py-4">Applied On</th>
            <th className="px-6 py-4">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/40 bg-white/80 dark:divide-slate-800 dark:bg-slate-900/60">
          {data.map((application) => (
            <tr key={application.id} className="text-slate dark:text-cream">
              <td className="px-6 py-4 font-semibold">{application.job?.title ?? '—'}</td>
              <td className="px-6 py-4">{application.job?.company ?? '—'}</td>
              <td className="px-6 py-4">{new Date(application.appliedOn).toLocaleDateString()}</td>
              <td className="px-6 py-4">
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusColors[application.status] ?? ''}`}>
                  {application.status}
                </span>
              </td>
            </tr>
          ))}
          {data.length === 0 && (
            <tr>
              <td colSpan={4} className="px-6 py-6 text-center text-sm text-slate/60 dark:text-cream/60">
                No applications found yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

