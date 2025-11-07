import { createStore } from 'zustand/vanilla';

const defaultJobs = [
  {
    id: 'job-1',
    title: 'Part-time Financial Consultant',
    company: 'Heritage Finance Pvt Ltd',
    location: 'Mumbai, India',
    workType: 'part-time',
    experience: '15+ years',
    rate: '₹1,500/hr',
    skills: ['Financial Planning', 'Auditing', 'Compliance'],
    description: 'Support our finance team with quarterly audits and compliance advisory for MSME clients.',
    postedAt: '2 days ago',
    applicants: 12
  },
  {
    id: 'job-2',
    title: 'Freelance HR Mentor',
    company: 'PeopleFirst Solutions',
    location: 'Remote',
    workType: 'freelance',
    experience: '20+ years',
    rate: '₹1,200/hr',
    skills: ['HR Strategy', 'Talent Development', 'Policy'],
    description: 'Mentor our HR business partners to streamline talent development programs for rapidly scaling teams.',
    postedAt: '5 days ago',
    applicants: 8
  },
  {
    id: 'job-3',
    title: 'Manufacturing Process Advisor',
    company: 'Pragati Industries',
    location: 'Pune, India',
    workType: 'consultancy',
    experience: '25+ years',
    rate: '₹90,000/project',
    skills: ['Lean Manufacturing', 'Six Sigma', 'Operations'],
    description: 'Guide our plant modernization project with lean methodologies and best practices.',
    postedAt: '1 week ago',
    applicants: 5
  }
];

const defaultApplications = [
  {
    id: 'app-1',
    jobId: 'job-1',
    seniorId: 'senior-1',
    status: 'Shortlisted',
    appliedOn: '2025-11-01'
  },
  {
    id: 'app-2',
    jobId: 'job-2',
    seniorId: 'senior-1',
    status: 'Applied',
    appliedOn: '2025-11-03'
  }
];

const defaultSeniors = [
  {
    id: 'senior-1',
    name: 'Anita Sharma',
    age: 64,
    gender: 'Female',
    location: 'Delhi NCR',
    experience: '30 years in Corporate Finance',
    skills: ['Financial Planning', 'Budgeting', 'Corporate Governance'],
    workPreferences: 'Part-time, Consultancy',
    rating: 4.9
  }
];

const defaultCompanies = [
  {
    id: 'company-1',
    name: 'Heritage Finance Pvt Ltd',
    industry: 'Financial Services',
    contact: 'finance@heritage.com',
    description: 'Mid-sized financial advisory firm helping MSMEs with compliance and growth.',
    logo: '/images/company-heritage.svg'
  }
];

const defaultPayments = [
  {
    id: 'payment-1',
    jobId: 'job-3',
    seniorId: 'senior-1',
    amount: 9000,
    commission: 900,
    status: 'Settled',
    processedOn: '2025-10-21'
  }
];

const defaultFeedback = [
  {
    id: 'feedback-1',
    jobId: 'job-3',
    seniorId: 'senior-1',
    companyId: 'company-1',
    rating: 4.8,
    comment: 'Delivered actionable insights within the first week and helped the team optimise workflows.',
    createdAt: '2025-10-28'
  }
];

export function createAppStore(initialState = {}) {
  return createStore((set, get) => ({
    jobs: initialState.jobs ?? defaultJobs,
    seniors: initialState.seniors ?? defaultSeniors,
    companies: initialState.companies ?? defaultCompanies,
    applications: initialState.applications ?? defaultApplications,
    payments: initialState.payments ?? defaultPayments,
    feedback: initialState.feedback ?? defaultFeedback,
    filters: initialState.filters ?? {
      search: '',
      location: '',
      workType: 'all',
      skills: []
    },
    setFilters: (payload) =>
      set((state) => ({
        filters: {
          ...state.filters,
          ...payload
        }
      })),
    clearFilters: () =>
      set({
        filters: {
          search: '',
          location: '',
          workType: 'all',
          skills: []
        }
      }),
    addJob: (job) =>
      set((state) => ({
        jobs: [
          {
            ...job,
            id: job.id ?? `job-${Date.now()}`
          },
          ...state.jobs
        ]
      })),
    updateJob: (jobId, data) =>
      set((state) => ({
        jobs: state.jobs.map((job) => (job.id === jobId ? { ...job, ...data } : job))
      })),
    addApplication: (application) =>
      set((state) => ({
        applications: [
          {
            ...application,
            id: application.id ?? `app-${Date.now()}`
          },
          ...state.applications
        ]
      })),
    updateApplicationStatus: (applicationId, status) =>
      set((state) => ({
        applications: state.applications.map((application) =>
          application.id === applicationId
            ? {
                ...application,
                status
              }
            : application
        )
      })),
    addPayment: (payment) =>
      set((state) => ({
        payments: [
          {
            ...payment,
            id: payment.id ?? `payment-${Date.now()}`
          },
          ...state.payments
        ]
      })),
    addFeedback: (feedback) =>
      set((state) => ({
        feedback: [
          {
            ...feedback,
            id: feedback.id ?? `feedback-${Date.now()}`
          },
          ...state.feedback
        ]
      }))
  }));
}

export const filterJobs = (jobs, filters) => {
  const { search, location, workType, skills } = filters;
  return jobs.filter((job) => {
    const matchesSearch = search
      ? job.title.toLowerCase().includes(search.toLowerCase()) ||
        job.company.toLowerCase().includes(search.toLowerCase()) ||
        job.description.toLowerCase().includes(search.toLowerCase())
      : true;
    const matchesLocation = location
      ? job.location.toLowerCase().includes(location.toLowerCase())
      : true;
    const matchesWorkType = workType === 'all' ? true : job.workType === workType;
    const matchesSkills = skills.length > 0 ? skills.every((skill) => job.skills.includes(skill)) : true;
    return matchesSearch && matchesLocation && matchesWorkType && matchesSkills;
  });
};

