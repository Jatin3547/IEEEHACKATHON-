'use client';

import { useMemo, useState } from 'react';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { useAppStore } from '@/context/store-provider';

const skillOptions = ['Financial Planning', 'Auditing', 'HR Strategy', 'Operations', 'Lean Manufacturing'];

export default function JobFilters() {
  const filters = useAppStore((state) => state.filters);
  const setFilters = useAppStore((state) => state.setFilters);
  const clearFilters = useAppStore((state) => state.clearFilters);
  const [skillSearch, setSkillSearch] = useState('');

  const filteredSkills = useMemo(() => {
    if (!skillSearch) return skillOptions;
    return skillOptions.filter((skill) => skill.toLowerCase().includes(skillSearch.toLowerCase()));
  }, [skillSearch]);

  const toggleSkill = (skill) => {
    const hasSkill = filters.skills.includes(skill);
    const updated = hasSkill
      ? filters.skills.filter((item) => item !== skill)
      : [...filters.skills, skill];
    setFilters({ skills: updated });
  };

  return (
    <div className="glass-card space-y-6 p-6">
      <div className="flex flex-wrap gap-4">
        <div className="relative flex-1 min-w-[220px]">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-primary" />
          <input
            type="text"
            placeholder="Search by role or company"
            value={filters.search}
            onChange={(event) => setFilters({ search: event.target.value })}
            className="w-full rounded-full border border-transparent bg-white/80 py-3 pl-10 pr-4 text-sm text-slate shadow-inner outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30 dark:bg-slate-900/70 dark:text-cream"
          />
        </div>
        <input
          type="text"
          placeholder="Location"
          value={filters.location}
          onChange={(event) => setFilters({ location: event.target.value })}
          className="min-w-[180px] rounded-full border border-transparent bg-white/80 px-4 py-3 text-sm text-slate shadow-inner outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30 dark:bg-slate-900/70 dark:text-cream"
        />
        <select
          value={filters.workType}
          onChange={(event) => setFilters({ workType: event.target.value })}
          className="min-w-[160px] rounded-full border border-transparent bg-white/80 px-4 py-3 text-sm text-slate shadow-inner outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30 dark:bg-slate-900/70 dark:text-cream"
        >
          <option value="all">All work types</option>
          <option value="part-time">Part-time</option>
          <option value="freelance">Freelance</option>
          <option value="consultancy">Consultancy</option>
        </select>
        <button
          onClick={clearFilters}
          className="rounded-full border border-primary bg-white/80 px-4 py-3 text-sm font-semibold text-primary transition hover:bg-primary hover:text-white"
        >
          Reset
        </button>
      </div>

      <div>
        <div className="flex flex-wrap items-center gap-4">
          <input
            type="text"
            placeholder="Search skills"
            value={skillSearch}
            onChange={(event) => setSkillSearch(event.target.value)}
            className="w-full rounded-2xl border border-transparent bg-white/80 px-4 py-3 text-sm text-slate shadow-inner outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30 dark:bg-slate-900/70 dark:text-cream sm:w-64"
          />
          <div className="flex flex-wrap gap-2">
            {filteredSkills.map((skill) => {
              const selected = filters.skills.includes(skill);
              return (
                <button
                  key={skill}
                  onClick={() => toggleSkill(skill)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wide transition ${
                    selected ? 'bg-primary text-white shadow-soft' : 'bg-primary/10 text-primary'
                  }`}
                >
                  {skill}
                </button>
              );
            })}
          </div>
        </div>
        {filters.skills.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-primary">
            <span className="font-semibold uppercase tracking-wide">Selected:</span>
            {filters.skills.map((skill) => (
              <span key={skill} className="rounded-full bg-primary/10 px-3 py-1 text-primary">
                {skill}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

