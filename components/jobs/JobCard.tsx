'use client'

import Link from 'next/link'
import { Database } from '@/lib/supabase/types'

type Job = Database['public']['Tables']['jobs']['Row']

interface JobCardProps {
  job: Job
}

export function JobCard({ job }: JobCardProps) {
  const isFeatured = job.featured

  const currency = job.salary_currency || 'USD'
  const salaryRange =
    job.salary_min != null && job.salary_max != null
      ? `${currency} ${Math.round(job.salary_min / 1000)}k - ${Math.round(
          job.salary_max / 1000
        )}k`
      : null

  const locationLabel = job.remote
    ? 'Remote'
    : [job.city, job.country].filter(Boolean).join(', ') || 'Location flexible'

  const postedDate = job.posted_date
    ? new Date(job.posted_date)
    : null

  const postedLabel = postedDate
    ? postedDate.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : ''

  const descriptionSnippet =
    job.description.length > 180
      ? job.description.slice(0, 177) + '...'
      : job.description

  return (
    <Link
      href={`/jobs/${job.slug}`}
      className={`
        group relative block p-5 md:p-6 rounded-3xl border transition-all duration-200 overflow-hidden
        ${isFeatured 
          ? 'border-2 border-[#10B981] shadow-[0_2px_4px_rgba(0,0,0,0.1)] hover:shadow-[0_4px_6px_rgba(0,0,0,0.12)] bg-white' 
          : 'border-[#E5E7EB] shadow-[0_1px_3px_rgba(0,0,0,0.08)] hover:shadow-[0_4px_6px_rgba(0,0,0,0.12)] hover:-translate-y-1 bg-white'
        }
      `}
      data-testid={`job-card-${job.id}`}
    >
      {/* Featured Badge */}
      {isFeatured && (
        <div className="absolute top-3 right-3 bg-[#FCD34D] text-[#78350F] text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1 z-10">
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
            />
          </svg>
          Featured
        </div>
      )}

      <div className="flex flex-col gap-3 md:gap-4">
        {/* Top row: title + meta */}
        <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
          <div className="space-y-1.5">
            <h3 className="text-base md:text-lg font-semibold text-gray-900 group-hover:text-gray-900">
              {job.title}
            </h3>

            <div className="flex flex-wrap items-center gap-2 text-xs md:text-sm text-gray-500">
              <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {locationLabel}
              </span>

              <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                {job.employment_type.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}
              </span>

              <span className="inline-flex items-center gap-1 text-gray-400">
                <span className="h-1 w-1 rounded-full bg-gray-300" />
                {postedLabel && `Posted ${postedLabel}`}
              </span>
            </div>
          </div>

          {/* Salary / tag */}
          {salaryRange && (
            <div className="mt-1 md:mt-0 flex flex-col items-start md:items-end">
              <span className="text-xs uppercase tracking-wide text-gray-400">
                Salary range
              </span>
              <span className="text-sm font-semibold text-gray-900">
                {salaryRange}
              </span>
            </div>
          )}
        </div>

        {/* Description */}
        <p className="text-sm md:text-[15px] leading-relaxed text-gray-600">
          {descriptionSnippet}
        </p>

        {/* Bottom row: category + CTA */}
        <div className="mt-1 flex items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500">
            {job.category && (
              <span className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-1">
                {job.category}
              </span>
            )}
            {job.status && job.status !== 'open' && (
              <span className="inline-flex items-center rounded-full bg-red-50 px-2.5 py-1 text-[11px] font-medium text-red-700">
                {job.status.toUpperCase()}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 text-xs md:text-sm font-medium text-[#2563EB]">
            <span className="hidden md:inline">View details</span>
            <span className="md:hidden">View</span>
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}
