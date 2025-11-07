'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import FormInput from '@/components/FormInput';
import { useLanguage } from '@/context/language-context';
import { PaperAirplaneIcon } from '@heroicons/react/24/solid';

export default function SeniorRegisterPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm();
  const [submitted, setSubmitted] = useState(false);
  const router = useRouter();
  const { language } = useLanguage();

  const onSubmit = async (data) => {
    // In production, send data to an API route that persists to MongoDB and triggers verification.
    console.log('Senior registration submission', data);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      reset();
      router.push('/senior/dashboard');
    }, 1200);
  };

  return (
    <div className="section-padding bg-gradient-to-br from-primary/10 via-cream to-white">
      <div className="mx-auto max-w-4xl rounded-3xl border border-primary/10 bg-white/90 p-8 shadow-soft backdrop-blur dark:border-slate-800 dark:bg-slate-900/90">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-primary">Senior Profile Registration</h1>
          <p className="mt-2 text-sm text-slate/70 dark:text-cream/70">
            Complete your profile to access curated opportunities tailored for seasoned professionals.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <FormInput
              label="Full Name"
              {...register('name', { required: 'Name is required' })}
              error={errors.name?.message}
              placeholder="Anita Sharma"
            />
            <FormInput
              type="number"
              label="Age"
              {...register('age', {
                required: 'Age is required',
                min: { value: 60, message: 'Minimum age is 60' }
              })}
              error={errors.age?.message}
              placeholder="62"
            />
            <FormInput type="select" label="Gender" {...register('gender', { required: 'Required' })} error={errors.gender?.message}>
              <option value="">Select</option>
              <option value="female">Female</option>
              <option value="male">Male</option>
              <option value="other">Other</option>
            </FormInput>
            <FormInput
              label="Location"
              {...register('location', { required: 'Location is required' })}
              error={errors.location?.message}
              placeholder="Delhi NCR"
            />
          </div>

          <FormInput
            label="Key Skills"
            {...register('skills', { required: 'Please list your skills' })}
            error={errors.skills?.message}
            placeholder="Finance, Leadership, Mentoring"
            helperText="Separate skills with commas"
          />

          <FormInput
            type="textarea"
            label="Professional Experience"
            {...register('experience', { required: 'Experience summary required' })}
            error={errors.experience?.message}
            placeholder="30 years Chartered Accountant with expertise in corporate compliance and strategic finance."
          />

          <FormInput
            type="textarea"
            label="Work Preferences"
            {...register('preferences', { required: 'Share your preferred work style' })}
            error={errors.preferences?.message}
            placeholder="Available for part-time consulting (3 days/week) and remote mentoring assignments."
          />

          <div className="grid gap-6 md:grid-cols-2">
            <FormInput
              label="Contact Email"
              type="email"
              {...register('contactEmail', { required: 'Email is required' })}
              error={errors.contactEmail?.message}
              placeholder="anita@seniorconnect.com"
            />
            <FormInput
              label="Contact Number"
              type="tel"
              {...register('contactNumber', { required: 'Contact number required' })}
              error={errors.contactNumber?.message}
              placeholder="+91 98xxxxxxx"
            />
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <FormInput
              label="Upload Resume"
              type="file"
              accept=".pdf,.doc,.docx"
              {...register('resume')}
              helperText="Upload PDF or DOC up to 10 MB"
            />
            <FormInput
              label="Profile Photo"
              type="file"
              accept="image/*"
              {...register('photo')}
              helperText="Optional but recommended"
            />
          </div>

          <button
            type="submit"
            className="btn-primary flex items-center gap-2"
            disabled={isSubmitting}
          >
            <PaperAirplaneIcon className="h-5 w-5" />
            {isSubmitting ? 'Submitting...' : 'Submit profile'}
          </button>
        </form>

        {submitted && (
          <div className="mt-6 rounded-3xl border border-green-200 bg-green-50 p-4 text-sm text-green-700 dark:border-green-900/60 dark:bg-green-900/30 dark:text-green-200">
            Thank you! Your profile is under review. We will notify you with suitable opportunities.
          </div>
        )}
      </div>
    </div>
  );
}

