'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2 } from 'lucide-react';

const jobSchema = z.object({
  title: z.string().min(1, 'Job title is required').max(100, 'Title must be less than 100 characters'),
  company: z.string().min(1, 'Company name is required').max(60, 'Company name must be less than 60 characters'),
  location: z.string().min(1, 'Location is required').max(60, 'Location must be less than 60 characters'),
  salary: z.string().max(50, 'Salary must be less than 50 characters').optional(),
  type: z.enum(['Full-time', 'Internship', 'Walk-in', 'Referral'], {
    required_error: 'Please select a job type'
  }),
  experience: z.enum(['Fresher', '1-2 years', '3-5 years', '5+ years'], {
    required_error: 'Please select an experience level'
  }),
  description: z.string().min(1, 'Job description is required').max(2000, 'Description must be less than 2000 characters'),
  applyLink: z.string().min(1, 'Apply link is required').url('Please enter a valid URL'),
  skills: z.string().min(1, 'Please enter at least one skill').transform(val => 
    val.split(',').map(s => s.trim()).filter(Boolean)
  ),
  expiresAt: z.string().optional()
});

export default function JobForm({ onSuccess, initialData }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm({
    resolver: zodResolver(jobSchema)
  });

  // Prefill form when editing
  useEffect(() => {
    if (initialData) {
      reset({
        title: initialData.title || '',
        company: initialData.company || '',
        location: initialData.location || '',
        salary: initialData.salary || '',
        type: initialData.type || '',
        experience: initialData.experience || '',
        description: initialData.description || '',
        applyLink: initialData.applyLink || '',
        skills: initialData.skills ? initialData.skills.join(', ') : '',
        expiresAt: initialData.expiresAt ? new Date(initialData.expiresAt).toISOString().split('T')[0] : ''
      });
    }
  }, [initialData, reset]);

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setSubmitError('');

    try {
      // data.skills is already transformed by Zod schema
      const isEditMode = !!initialData;
      const url = isEditMode ? `/api/jobs/${initialData._id}` : '/api/jobs';
      const method = isEditMode ? 'PUT' : 'POST';
      
      // Convert expiresAt to a Date object if provided
      if (data.expiresAt) {
        data.expiresAt = new Date(data.expiresAt);
      }

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        credentials: 'include'
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Failed to save job');

      reset();
      onSuccess?.(result.data || result);
    } catch (error) {
      setSubmitError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 bg-white p-6 rounded-lg shadow-md">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Title */}
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
            Job Title *
          </label>
          <input
            type="text"
            id="title"
            {...register('title')}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            placeholder="e.g. Senior Software Engineer"
          />
          {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>}
        </div>

        {/* Company */}
        <div>
          <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
            Company Name *
          </label>
          <input
            type="text"
            id="company"
            {...register('company')}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            placeholder="e.g. Google"
          />
          {errors.company && <p className="mt-1 text-sm text-red-600">{errors.company.message}</p>}
        </div>

        {/* Location */}
        <div>
          <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
            Location *
          </label>
          <input
            type="text"
            id="location"
            {...register('location')}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            placeholder="e.g. New York, NY or Remote"
          />
          {errors.location && <p className="mt-1 text-sm text-red-600">{errors.location.message}</p>}
        </div>

        {/* Salary */}
        <div>
          <label htmlFor="salary" className="block text-sm font-medium text-gray-700 mb-2">
            Salary
          </label>
          <input
            type="text"
            id="salary"
            {...register('salary')}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            placeholder="e.g. $80,000 - $120,000 or Competitive"
          />
          {errors.salary && <p className="mt-1 text-sm text-red-600">{errors.salary.message}</p>}
        </div>

        {/* Type */}
        <div>
          <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-2">
            Job Type *
          </label>
          <select
            id="type"
            {...register('type')}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Select job type</option>
            <option value="Full-time">Full-time</option>
            <option value="Internship">Internship</option>
            <option value="Walk-in">Walk-in</option>
            <option value="Referral">Referral</option>
          </select>
          {errors.type && <p className="mt-1 text-sm text-red-600">{errors.type.message}</p>}
        </div>

        {/* Experience */}
        <div>
          <label htmlFor="experience" className="block text-sm font-medium text-gray-700 mb-2">
            Experience Level *
          </label>
          <select
            id="experience"
            {...register('experience')}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Select experience level</option>
            <option value="Fresher">Fresher</option>
            <option value="1-2 years">1-2 years</option>
            <option value="3-5 years">3-5 years</option>
            <option value="5+ years">5+ years</option>
          </select>
          {errors.experience && <p className="mt-1 text-sm text-red-600">{errors.experience.message}</p>}
        </div>

        {/* Apply Link */}
        <div>
          <label htmlFor="applyLink" className="block text-sm font-medium text-gray-700 mb-2">
            Application Link *
          </label>
          <input
            type="url"
            id="applyLink"
            {...register('applyLink')}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            placeholder="https://company.com/apply or mailto:hr@company.com"
          />
          {errors.applyLink && <p className="mt-1 text-sm text-red-600">{errors.applyLink.message}</p>}
        </div>
        
        {/* Expiration Date */}
        <div>
          <label htmlFor="expiresAt" className="block text-sm font-medium text-gray-700 mb-2">
            Expiration Date <span className="text-xs text-gray-500">(Optional, defaults to 30 days)</span>
          </label>
          <input
            type="date"
            id="expiresAt"
            {...register('expiresAt')}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
          <p className="mt-1 text-xs text-gray-500">Leave blank to use default 30-day expiration.</p>
        </div>
      </div>

      {/* Skills */}
      <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
        <label htmlFor="skills" className="block text-sm font-medium text-gray-700 mb-2">
          Required Skills *
        </label>
        <input
          type="text"
          id="skills"
          {...register('skills')}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm 
                     focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          placeholder="e.g. React, Node.js, MongoDB"
        />
        {errors.skills && <p className="mt-1 text-sm text-red-600">{errors.skills.message}</p>}
        <p className="mt-1 text-xs text-gray-500">Enter multiple skills separated by commas.</p>
      </div>

      {/* Description */}
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
          Job Description *
        </label>
        <textarea
          id="description"
          rows={6}
          {...register('description')}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          placeholder="Describe the job requirements, responsibilities, qualifications, and benefits..."
        />
        {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>}
      </div>

      {/* Error */}
      {submitError && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-md">
          <p className="text-sm text-red-600">{submitError}</p>
        </div>
      )}

      {/* Submit */}
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
          {isSubmitting ? 'Saving...' : initialData ? 'Update Job' : 'Publish Job'}
        </button>
      </div>
    </form>
  );
}
