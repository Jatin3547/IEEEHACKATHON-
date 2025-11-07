'use client';

import { UserCircleIcon } from '@heroicons/react/24/solid';

export default function ProfileCard({ profile }) {
  return (
    <div className="glass-card flex flex-col gap-4 p-6">
      <div className="flex items-center gap-4">
        {profile.photoUrl ? (
          <img src={profile.photoUrl} alt={profile.name} className="h-16 w-16 rounded-full object-cover" />
        ) : (
          <UserCircleIcon className="h-16 w-16 text-primary" />
        )}
        <div>
          <h3 className="text-lg font-semibold text-slate dark:text-cream">{profile.name}</h3>
          <p className="text-sm text-slate/70 dark:text-cream/70">
            {profile.experience}
          </p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 text-sm text-slate/80 dark:text-cream/80">
        <div>
          <p className="font-semibold">Age</p>
          <p>{profile.age}</p>
        </div>
        <div>
          <p className="font-semibold">Location</p>
          <p>{profile.location}</p>
        </div>
        <div>
          <p className="font-semibold">Work Preference</p>
          <p>{profile.workPreferences}</p>
        </div>
        <div>
          <p className="font-semibold">Rating</p>
          <p>{profile.rating ?? '—'}</p>
        </div>
      </div>
      <div>
        <p className="font-semibold text-sm text-slate dark:text-cream">Skills</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {profile.skills?.map((skill) => (
            <span key={skill} className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

