'use client';

import DashboardStats from '@/components/DashboardStats';
import { useAppStore } from '@/context/store-provider';

export default function AdminPage() {
  const seniors = useAppStore((state) => state.seniors);
  const companies = useAppStore((state) => state.companies);
  const jobs = useAppStore((state) => state.jobs);
  const payments = useAppStore((state) => state.payments);
  const applications = useAppStore((state) => state.applications);

  const successfulHires = applications.filter((application) => application.status === 'Hired').length;
  const commissionTotal = payments.reduce((sum, payment) => sum + (payment.commission ?? 0), 0);

  return (
    <div className="section-padding bg-gradient-to-br from-primary/5 via-cream to-white">
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6">
        <header className="glass-card p-6">
          <h1 className="text-3xl font-bold text-slate dark:text-cream">Admin Control Centre</h1>
          <p className="mt-2 text-sm text-slate/70 dark:text-cream/70">
            Monitor user onboarding, job pipeline, and commission inflow. All data syncs with MongoDB (stubbed here for demo) and Razorpay for settlements.
          </p>
        </header>

        <DashboardStats
          cards={[
            { title: 'seniors', label: 'Verified Seniors', value: seniors.length, icon: 'talent' },
            { title: 'companies', label: 'Partner Companies', value: companies.length, icon: 'jobs' },
            { title: 'jobs', label: 'Active Roles', value: jobs.length, icon: 'jobs' },
            { title: 'commission', label: 'Commission (₹)', value: commissionTotal.toLocaleString('en-IN'), icon: 'commission' }
          ]}
        />

        <section className="grid gap-8 lg:grid-cols-2">
          <div className="glass-card overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/50 bg-white/70 px-6 py-4 text-sm font-semibold uppercase tracking-wide text-primary dark:border-slate-800 dark:bg-slate-900/80">
              <span>Recent seniors</span>
              <span>Total: {seniors.length}</span>
            </div>
            <ul className="divide-y divide-white/50 text-sm dark:divide-slate-800">
              {seniors.map((senior) => (
                <li key={senior.id} className="flex items-start justify-between gap-4 bg-white/80 px-6 py-4 dark:bg-slate-900/60">
                  <div>
                    <p className="font-semibold text-slate dark:text-cream">{senior.name}</p>
                    <p className="text-xs text-slate/60 dark:text-cream/60">{senior.experience}</p>
                    <p className="mt-1 text-xs text-slate/60 dark:text-cream/60">
                      {senior.skills?.slice(0, 3).join(', ')}
                    </p>
                  </div>
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                    {senior.workPreferences}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-card overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/50 bg-white/70 px-6 py-4 text-sm font-semibold uppercase tracking-wide text-primary dark:border-slate-800 dark:bg-slate-900/80">
              <span>Partner companies</span>
              <span>Total: {companies.length}</span>
            </div>
            <ul className="divide-y divide-white/50 text-sm dark:divide-slate-800">
              {companies.map((company) => (
                <li key={company.id} className="flex items-start justify-between gap-4 bg-white/80 px-6 py-4 dark:bg-slate-900/60">
                  <div>
                    <p className="font-semibold text-slate dark:text-cream">{company.name}</p>
                    <p className="text-xs text-slate/60 dark:text-cream/60">{company.industry}</p>
                    <p className="mt-1 text-xs text-slate/60 dark:text-cream/60">{company.description}</p>
                  </div>
                  <a href={`mailto:${company.contact}`} className="text-xs font-semibold text-primary">
                    {company.contact}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="glass-card overflow-hidden">
          <div className="flex items-center justify-between border-b border-white/50 bg-white/70 px-6 py-4 text-sm font-semibold uppercase tracking-wide text-primary dark:border-slate-800 dark:bg-slate-900/80">
            <span>Open job posts</span>
            <span>Total: {jobs.length}</span>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-white/50 text-sm dark:divide-slate-800">
              <thead className="bg-primary/10 text-left text-xs uppercase tracking-wide text-primary">
                <tr>
                  <th className="px-4 py-3">Role</th>
                  <th className="px-4 py-3">Company</th>
                  <th className="px-4 py-3">Location</th>
                  <th className="px-4 py-3">Applicants</th>
                  <th className="px-4 py-3">Posted</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/40 bg-white/80 dark:divide-slate-800 dark:bg-slate-900/60">
                {jobs.map((job) => (
                  <tr key={job.id} className="text-slate dark:text-cream">
                    <td className="px-4 py-3 font-semibold">{job.title}</td>
                    <td className="px-4 py-3">{job.company}</td>
                    <td className="px-4 py-3">{job.location}</td>
                    <td className="px-4 py-3">{job.applicants ?? 0}</td>
                    <td className="px-4 py-3">{job.postedAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="glass-card overflow-hidden">
          <div className="flex items-center justify-between border-b border-white/50 bg-white/70 px-6 py-4 text-sm font-semibold uppercase tracking-wide text-primary dark:border-slate-800 dark:bg-slate-900/80">
            <span>Commission records</span>
            <span>Successful hires: {successfulHires}</span>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-white/50 text-sm dark:divide-slate-800">
              <thead className="bg-primary/10 text-left text-xs uppercase tracking-wide text-primary">
                <tr>
                  <th className="px-4 py-3">Job</th>
                  <th className="px-4 py-3">Senior</th>
                  <th className="px-4 py-3">Amount (₹)</th>
                  <th className="px-4 py-3">Commission (₹)</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Processed On</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/40 bg-white/80 dark:divide-slate-800 dark:bg-slate-900/60">
                {payments.map((payment) => {
                  const job = jobs.find((item) => item.id === payment.jobId);
                  const senior = seniors.find((item) => item.id === payment.seniorId);
                  return (
                    <tr key={payment.id} className="text-slate dark:text-cream">
                      <td className="px-4 py-3">{job?.title ?? payment.jobId}</td>
                      <td className="px-4 py-3">{senior?.name ?? payment.seniorId}</td>
                      <td className="px-4 py-3">{payment.amount.toLocaleString('en-IN')}</td>
                      <td className="px-4 py-3 text-primary">{payment.commission.toLocaleString('en-IN')}</td>
                      <td className="px-4 py-3">
                        <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">{payment.status}</span>
                      </td>
                      <td className="px-4 py-3">{payment.processedOn}</td>
                    </tr>
                  );
                })}
                {payments.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-4 py-6 text-center text-sm text-slate/60 dark:text-cream/60">
                      No commission records yet. Once a company hires a senior, Razorpay commission entries will display here.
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

