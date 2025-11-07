'use client';

import { useMemo, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useAppStore } from '@/context/store-provider';
import ProfileCard from '@/components/ProfileCard';
import JobCard from '@/components/JobCard';
import ApplicationStatus from '@/components/ApplicationStatus';
import DashboardStats from '@/components/DashboardStats';
import { filterJobs } from '@/lib/store';

export default function SeniorDashboardPage() {
  const { data: session } = useSession();
  const seniorId = session?.user?.id ?? 'senior-1';

  const profile = useAppStore((state) => state.seniors.find((item) => item.id === seniorId) ?? state.seniors[0]);
  const jobs = useAppStore((state) => state.jobs);
  const applications = useAppStore((state) => state.applications.filter((item) => item.seniorId === seniorId));
  const addApplication = useAppStore((state) => state.addApplication);
  const filters = useAppStore((state) => state.filters);

  const [feedback, setFeedback] = useState(null);

  const recommendedJobs = useMemo(() => {
    if (!profile) return jobs;
    const skillFilters = profile.skills?.slice(0, 2) ?? [];
    return filterJobs(jobs, { ...filters, skills: skillFilters });
  }, [jobs, profile, filters]);

  const hasApplied = (jobId) => applications.some((application) => application.jobId === jobId);

  const handleApply = (job) => {
    if (hasApplied(job.id)) {
      setFeedback({ type: 'info', message: 'You have already applied to this opportunity.' });
      return;
    }
    addApplication({ jobId: job.id, seniorId, status: 'Applied', appliedOn: new Date().toISOString() });
    setFeedback({ type: 'success', message: `Application submitted for ${job.title}. Our team will review it shortly.` });
  };

  const totalApplications = applications.length;
  const shortlistedCount = applications.filter((item) => item.status === 'Shortlisted').length;
  const hiredCount = applications.filter((item) => item.status === 'Hired').length;

  return (
    <div className="section-padding bg-gradient-to-br from-cream via-white to-primary/10">
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row">
          <div className="w-full lg:w-1/3">
            {profile && <ProfileCard profile={profile} />}
          </div>
          <div className="flex-1 space-y-6">
            <DashboardStats
              cards={[
                { title: 'applications', label: 'Applications', value: totalApplications, icon: 'jobs' },
                { title: 'shortlisted', label: 'Shortlisted', value: shortlistedCount, icon: 'talent' },
                { title: 'hired', label: 'Hired', value: hiredCount, icon: 'success' },
                { title: 'matches', label: 'Matching Skills', value: profile?.skills?.length ?? 0, icon: 'commission' }
              ]}
            />
            <ApplicationStatus seniorId={seniorId} />
          </div>
        </div>

        {feedback && (
          <div
            className={`rounded-3xl border p-4 text-sm ${
              feedback.type === 'success'
                ? 'border-green-200 bg-green-50 text-green-700 dark:border-green-900/50 dark:bg-green-900/20 dark:text-green-200'
                : 'border-primary/30 bg-primary/10 text-primary'
            }`}
          >
            {feedback.message}
          </div>
        )}

        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-slate dark:text-cream">Recommended Opportunities</h2>
              <p className="text-sm text-slate/70 dark:text-cream/70">Based on your skills and preferred work styles.</p>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {recommendedJobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                ctaLabel={hasApplied(job.id) ? 'Applied' : 'Apply Now'}
                onAction={handleApply}
              />
            ))}
          </div>
          {recommendedJobs.length === 0 && (
            <p className="rounded-3xl border border-primary/20 bg-white/80 p-6 text-center text-sm text-slate/60 dark:border-slate-700 dark:bg-slate-900/60 dark:text-cream/60">
              No matching roles right now. Update your filters or check again tomorrow.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}

