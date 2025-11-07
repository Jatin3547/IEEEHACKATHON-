'use client';

import Link from 'next/link';
import { useSession, signIn, signOut } from 'next-auth/react';
import { useState } from 'react';

const roleDashboardMap = {
  senior: '/senior/dashboard',
  company: '/company/dashboard',
  admin: '/admin'
};

export default function AuthButtons() {
  const { data: session, status } = useSession();
  const [loading, setLoading] = useState(false);

  const handleSignIn = async () => {
    setLoading(true);
    await signIn();
    setLoading(false);
  };

  if (status === 'loading') {
    return (
      <button className="rounded-full bg-white/60 px-5 py-2 text-sm font-semibold text-slate shadow-sm" disabled>
        Loading...
      </button>
    );
  }

  if (session?.user) {
    const dashboardHref = roleDashboardMap[session.user.role] ?? '/';
    return (
      <div className="flex items-center gap-3">
        <Link
          href={dashboardHref}
          className="rounded-full border border-transparent bg-primary px-5 py-2 text-sm font-semibold text-white shadow-soft transition hover:bg-primary-dark"
        >
          {session.user.name?.split(' ')[0] ?? 'Dashboard'}
        </Link>
        <button
          onClick={() => signOut()}
          className="rounded-full border border-primary px-5 py-2 text-sm font-semibold text-primary transition hover:bg-primary hover:text-white"
        >
          Sign out
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={handleSignIn}
      disabled={loading}
      className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white shadow-soft transition hover:bg-primary-dark disabled:opacity-70"
    >
      {loading ? 'Signing in...' : 'Sign in'}
    </button>
  );
}

