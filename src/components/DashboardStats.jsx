'use client';

import { BriefcaseIcon, CurrencyRupeeIcon, SparklesIcon, UserIcon } from '@heroicons/react/24/outline';

const icons = {
  jobs: BriefcaseIcon,
  talent: UserIcon,
  commission: CurrencyRupeeIcon,
  success: SparklesIcon
};

export default function DashboardStats({ cards }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = icons[card.icon] ?? BriefcaseIcon;
        return (
          <div key={card.title} className="glass-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-wide text-slate/60 dark:text-cream/60">{card.label}</p>
                <h3 className="mt-2 text-2xl font-bold text-slate dark:text-cream">{card.value}</h3>
              </div>
              <span className="rounded-full bg-primary/10 p-3 text-primary">
                <Icon className="h-6 w-6" />
              </span>
            </div>
            {card.trend && (
              <p className="mt-4 text-xs font-semibold text-primary">{card.trend}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}

