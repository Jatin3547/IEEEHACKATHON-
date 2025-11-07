'use client';

import { useMemo, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useForm } from 'react-hook-form';
import { useAppStore } from '@/context/store-provider';
import DashboardStats from '@/components/DashboardStats';
import JobCard from '@/components/JobCard';
import FeedbackPanel from '@/components/FeedbackPanel';
import { createRazorpayOrder, calculateCommission } from '@/lib/payments';

export default function CompanyDashboardPage() {
  const { data: session } = useSession();
  const companyId = session?.user?.id ?? 'company-1';

  const company = useAppStore((state) => state.companies.find((item) => item.id === companyId) ?? state.companies[0]);
  const jobs = useAppStore((state) => state.jobs.filter((job) => job.company === company?.name));
  const applications = useAppStore((state) => state.applications);
  const seniors = useAppStore((state) => state.seniors);
  const addJob = useAppStore((state) => state.addJob);
  const updateApplicationStatus = useAppStore((state) => state.updateApplicationStatus);
  const addPayment = useAppStore((state) => state.addPayment);

  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting }
  } = useForm({
    defaultValues: {
      workType: 'consultancy'
    }
  });

  const [message, setMessage] = useState(null);

  const applicants = useMemo(() => {
    return applications
      .filter((application) => jobs.some((job) => job.id === application.jobId))
      .map((application) => ({
        ...application,
        job: jobs.find((job) => job.id === application.jobId),
        senior: seniors.find((senior) => senior.id === application.seniorId)
      }));
  }, [applications, jobs, seniors]);

  const hireSenior = async (application) => {
    const amount = 50000; // sample amount for demonstration (₹50,000)
    const payment = await createRazorpayOrder({ amount, receipt: application.jobId });
    const { commission } = calculateCommission(amount);
    addPayment({
      jobId: application.jobId,
      seniorId: application.seniorId,
      amount,
      commission,
      status: 'Pending',
      processedOn: new Date().toISOString().slice(0, 10)
    });
    updateApplicationStatus(application.id, 'Hired');
    setMessage({
      type: 'success',
      text: `Hired ${application.senior?.name ?? 'candidate'} successfully. Commission due: ₹${commission.toLocaleString('en-IN')}.`
    });
  };

  const onSubmit = (data) => {
    addJob({
      ...data,
      company: company?.name ?? 'Your Company',
      id: `job-${Date.now()}`,
      applicants: 0,
      postedAt: 'Just now',
      skills: data.skills.split(',').map((item) => item.trim()),
      description: data.description
    });
    setMessage({ type: 'info', text: 'Job posted! It will go live after quick review by SeniorConnect specialists.' });
    reset();
  };

  const totalApplicants = applicants.length;
  const hiredCount = applicants.filter((application) => application.status === 'Hired').length;

  return (
    <div className="section-padding bg-gradient-to-br from-cream via-white to-primary/10">
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6">
        <header className="glass-card flex flex-col gap-4 p-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate dark:text-cream">
              Welcome back, {company?.name ?? 'Hiring Partner'}
            </h1>
            <p className="text-sm text-slate/70 dark:text-cream/70">
              Manage your senior talent pipeline, track applicants, and complete hires with secure commission workflows.
            </p>
          </div>
          <div className="rounded-2xl border border-primary/20 bg-primary/10 px-4 py-3 text-xs font-semibold uppercase tracking-wide text-primary">
            Commission: 10% on successful hires (Razorpay enabled)
          </div>
        </header>

        <DashboardStats
          cards={[
            { title: 'jobs', label: 'Active Job Posts', value: jobs.length, icon: 'jobs' },
            { title: 'applicants', label: 'Total Applicants', value: totalApplicants, icon: 'talent' },
            { title: 'hired', label: 'Hired', value: hiredCount, icon: 'success' },
            { title: 'commission', label: 'Commission Rate', value: '10%', icon: 'commission' }
          ]}
        />

        {message && (
          <div
            className={`rounded-3xl border p-4 text-sm ${
              message.type === 'success'
                ? 'border-green-200 bg-green-50 text-green-700 dark:border-green-900/50 dark:bg-green-900/20 dark:text-green-200'
                : 'border-primary/30 bg-primary/10 text-primary'
            }`}
          >
            {message.text}
          </div>
        )}

        <section className="grid gap-8 lg:grid-cols-[2fr,1fr]">
          <div className="glass-card p-6">
            <h2 className="text-xl font-semibold text-slate dark:text-cream">Create a new job post</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <label className="text-sm font-semibold text-slate/70 dark:text-cream/70">
                  Role title
                  <input
                    className="mt-2 w-full rounded-2xl border border-transparent bg-white/80 px-4 py-3 text-sm text-slate shadow-inner outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 dark:bg-slate-900/70 dark:text-cream"
                    placeholder="Senior Strategy Advisor"
                    {...register('title', { required: true })}
                  />
                </label>
                <label className="text-sm font-semibold text-slate/70 dark:text-cream/70">
                  Work type
                  <select
                    className="mt-2 w-full rounded-2xl border border-transparent bg-white/80 px-4 py-3 text-sm text-slate shadow-inner outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 dark:bg-slate-900/70 dark:text-cream"
                    {...register('workType', { required: true })}
                  >
                    <option value="consultancy">Consultancy</option>
                    <option value="part-time">Part-time</option>
                    <option value="freelance">Freelance</option>
                  </select>
                </label>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="text-sm font-semibold text-slate/70 dark:text-cream/70">
                  Location
                  <input
                    className="mt-2 w-full rounded-2xl border border-transparent bg-white/80 px-4 py-3 text-sm text-slate shadow-inner outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 dark:bg-slate-900/70 dark:text-cream"
                    placeholder="Mumbai / Remote"
                    {...register('location', { required: true })}
                  />
                </label>
                <label className="text-sm font-semibold text-slate/70 dark:text-cream/70">
                  Compensation / Rate
                  <input
                    className="mt-2 w-full rounded-2xl border border-transparent bg-white/80 px-4 py-3 text-sm text-slate shadow-inner outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 dark:bg-slate-900/70 dark:text-cream"
                    placeholder="₹1,500/hr"
                    {...register('rate', { required: true })}
                  />
                </label>
              </div>
              <label className="text-sm font-semibold text-slate/70 dark:text-cream/70">
                Required skills
                <input
                  className="mt-2 w-full rounded-2xl border border-transparent bg-white/80 px-4 py-3 text-sm text-slate shadow-inner outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 dark:bg-slate-900/70 dark:text-cream"
                  placeholder="Leadership, Business Strategy, P&L"
                  {...register('skills', { required: true })}
                />
                <span className="mt-1 block text-xs text-slate/60 dark:text-cream/60">Separate with commas</span>
              </label>
              <label className="text-sm font-semibold text-slate/70 dark:text-cream/70">
                Role description
                <textarea
                  rows={4}
                  className="mt-2 w-full rounded-2xl border border-transparent bg-white/80 px-4 py-3 text-sm text-slate shadow-inner outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 dark:bg-slate-900/70 dark:text-cream"
                  placeholder="Describe responsibilities, deliverables, and collaboration expectations."
                  {...register('description', { required: true })}
                />
              </label>
              <button
                type="submit"
                className="btn-primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Publishing...' : 'Publish job post'}
              </button>
            </form>
          </div>
          <div className="space-y-4">
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold text-slate dark:text-cream">Active job posts</h3>
              <p className="mt-1 text-xs text-slate/60 dark:text-cream/60">
                Manage and review all roles currently live on SeniorConnect.
              </p>
              <div className="mt-4 space-y-4">
                {jobs.map((job) => (
                  <JobCard key={job.id} job={job} ctaLabel="View applicants" />
                ))}
                {jobs.length === 0 && (
                  <p className="rounded-2xl border border-dashed border-primary/40 p-4 text-center text-sm text-slate/60 dark:border-slate-700 dark:text-cream/60">
                    You have not posted any roles yet. Use the form to create one.
                  </p>
                )}
              </div>
            </div>
            <FeedbackPanel companyId={companyId} companyName={company?.name} />
          </div>
        </section>

        <section className="glass-card overflow-hidden p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-slate dark:text-cream">Recent applicants</h2>
              <p className="text-xs text-slate/60 dark:text-cream/60">
                Shortlist, interview, and hire senior experts. Click “Hire” to trigger commission capture.
              </p>
            </div>
          </div>
          <div className="mt-6 overflow-x-auto">
            <table className="min-w-full divide-y divide-white/50 text-sm dark:divide-slate-800">
              <thead className="bg-primary/10 text-left text-xs uppercase tracking-wide text-primary">
                <tr>
                  <th className="px-4 py-3">Senior</th>
                  <th className="px-4 py-3">Role</th>
                  <th className="px-4 py-3">Applied On</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/40 bg-white/80 dark:divide-slate-800 dark:bg-slate-900/60">
                {applicants.map((application) => (
                  <tr key={application.id} className="text-slate dark:text-cream">
                    <td className="px-4 py-3">
                      <p className="font-semibold">{application.senior?.name ?? 'Candidate'}</p>
                      <p className="text-xs text-slate/60 dark:text-cream/60">{application.senior?.skills?.slice(0, 2).join(', ')}</p>
                    </td>
                    <td className="px-4 py-3">{application.job?.title}</td>
                    <td className="px-4 py-3">{new Date(application.appliedOn).toLocaleDateString()}</td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                        {application.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => hireSenior(application)}
                        className="rounded-full bg-primary px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white transition hover:bg-primary-dark"
                      >
                        Hire
                      </button>
                    </td>
                  </tr>
                ))}
                {applicants.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-6 text-center text-sm text-slate/60 dark:text-cream/60">
                      No applicants yet. Promote your job posts to reach more senior professionals.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}

