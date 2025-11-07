'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import FormInput from '@/components/FormInput';
import { PaperAirplaneIcon } from '@heroicons/react/24/solid';

export default function CompanyRegisterPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm();
  const [submitted, setSubmitted] = useState(false);
  const router = useRouter();

  const onSubmit = async (data) => {
    console.log('Company registration submission', data);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      reset();
      router.push('/company/dashboard');
    }, 1200);
  };

  return (
    <div className="section-padding bg-gradient-to-br from-white via-cream to-primary/10">
      <div className="mx-auto max-w-4xl rounded-3xl border border-primary/10 bg-white/90 p-8 shadow-soft backdrop-blur dark:border-slate-800 dark:bg-slate-900/90">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-primary">Company Registration</h1>
          <p className="mt-2 text-sm text-slate/70 dark:text-cream/70">
            Share your hiring goals so we can connect you with verified senior professionals.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <FormInput
              label="Company Name"
              {...register('companyName', { required: 'Company name is required' })}
              error={errors.companyName?.message}
              placeholder="Heritage Finance Pvt Ltd"
            />
            <FormInput
              label="Industry"
              {...register('industry', { required: 'Industry is required' })}
              error={errors.industry?.message}
              placeholder="Financial Services"
            />
          </div>

          <FormInput
            type="textarea"
            label="Company Description"
            {...register('description', { required: 'Description required' })}
            error={errors.description?.message}
            placeholder="Share details about your organisation, culture, and roles you wish to fill."
          />

          <div className="grid gap-6 md:grid-cols-2">
            <FormInput
              label="Primary Contact Name"
              {...register('contactName', { required: 'Contact name is required' })}
              error={errors.contactName?.message}
              placeholder="Riya Verma"
            />
            <FormInput
              type="email"
              label="Contact Email"
              {...register('contactEmail', { required: 'Contact email is required' })}
              error={errors.contactEmail?.message}
              placeholder="riya@heritage.com"
            />
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <FormInput
              type="tel"
              label="Contact Number"
              {...register('contactNumber', { required: 'Phone number is required' })}
              error={errors.contactNumber?.message}
              placeholder="+91 97xxxxxxx"
            />
            <FormInput
              label="Upload Company Logo"
              type="file"
              accept="image/*"
              {...register('logo')}
              helperText="Upload PNG or JPG up to 5 MB"
            />
          </div>

          <button
            type="submit"
            className="btn-primary flex items-center gap-2"
            disabled={isSubmitting}
          >
            <PaperAirplaneIcon className="h-5 w-5" />
            {isSubmitting ? 'Submitting...' : 'Submit company profile'}
          </button>
        </form>

        {submitted && (
          <div className="mt-6 rounded-3xl border border-green-200 bg-green-50 p-4 text-sm text-green-700 dark:border-green-900/60 dark:bg-green-900/30 dark:text-green-200">
            Thank you! Our team will reach out within 24 hours to help you post your first opportunity.
          </div>
        )}
      </div>
    </div>
  );
}

