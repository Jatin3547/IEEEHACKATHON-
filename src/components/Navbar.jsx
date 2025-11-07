'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import ThemeToggle from './ThemeToggle';
import LanguageToggle from './LanguageToggle';
import AuthButtons from './AuthButtons';
import { useLanguage } from '@/context/language-context';

const navItems = [
  { href: '/', key: 'home' },
  { href: '/senior/register', key: 'seniorRegister' },
  { href: '/company/register', key: 'companyRegister' },
  { href: '/admin', key: 'admin' }
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();

  const isActive = (href) => (href === '/' ? pathname === href : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-40 backdrop-blur border-b border-white/50 bg-white/70 dark:border-slate-800 dark:bg-slate-950/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-primary">
            <span className="rounded-full bg-primary px-3 py-1 text-sm text-white shadow-soft">SC</span>
            <span>SeniorConnect</span>
          </Link>
        </div>

        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-semibold transition ${
                isActive(item.href)
                  ? 'text-primary underline decoration-2 underline-offset-8'
                  : 'text-slate hover:text-primary'
              }`}
            >
              {t(`nav.${item.key}`)}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <LanguageToggle />
          <ThemeToggle />
          <AuthButtons />
        </div>

        <button
          className="md:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {open ? <XMarkIcon className="h-7 w-7" /> : <Bars3Icon className="h-7 w-7" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden">
          <div className="space-y-4 border-t border-white/60 bg-white/80 px-6 py-4 dark:border-slate-800 dark:bg-slate-900/90">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`block text-base font-semibold ${
                  isActive(item.href) ? 'text-primary' : 'text-slate'
                }`}
              >
                {t(`nav.${item.key}`)}
              </Link>
            ))}
            <div className="flex flex-wrap items-center gap-4">
              <LanguageToggle />
              <ThemeToggle />
              <AuthButtons />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

