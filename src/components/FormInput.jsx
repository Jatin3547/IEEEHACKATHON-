'use client';

import { forwardRef } from 'react';
import clsx from 'clsx';

const FormInput = forwardRef(function FormInput(
  { label, type = 'text', name, className, helperText, error, children, ...props },
  ref
) {
  const baseClass = clsx(
    'mt-1 w-full rounded-2xl border bg-white/80 px-4 py-3 text-sm text-slate shadow-inner outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30 dark:bg-slate-900/80 dark:text-cream dark:focus:border-primary',
    error && 'border-red-400 focus:border-red-400 focus:ring-red-200',
    className
  );

  return (
    <label className="block text-sm font-medium text-slate/80 dark:text-cream/80">
      {label}
      {type === 'textarea' ? (
        <textarea ref={ref} name={name} className={baseClass} rows={4} {...props} />
      ) : type === 'select' ? (
        <select ref={ref} name={name} className={baseClass} {...props}>
          {children}
        </select>
      ) : (
        <input ref={ref} type={type} name={name} className={baseClass} {...props} />
      )}
      {helperText && <p className="mt-1 text-xs text-slate/60 dark:text-cream/60">{helperText}</p>}
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </label>
  );
});

export default FormInput;

