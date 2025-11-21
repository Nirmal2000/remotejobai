import { Database } from '@/lib/supabase/types'
import { format } from 'date-fns'

type Job = Database['public']['Tables']['jobs']['Row']

interface JobDetailViewProps {
  job: Job
}

export function JobDetailView({ job }: JobDetailViewProps) {
  const validThrough = job.valid_through ? new Date(job.valid_through) : null
  const postedDate = new Date(job.created_at)
  const location = [job.city, job.country].filter(Boolean).join(', ')

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
      {/* Header Section */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              {job.company_logo_url && (
                <img
                  src={job.company_logo_url}
                  alt="Company logo"
                  className="w-16 h-16 rounded-lg object-cover"
                />
              )}
              <div>
                <h1 className="text-2xl font-semibold text-gray-900">{job.title}</h1>
                <p className="text-base text-gray-600 mt-1">{job.category}</p>
              </div>
            </div>

            {/* Job Meta Info */}
            <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600">
              {location && (
                <div className="flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <span>{location}</span>
                </div>
              )}

              {job.employment_type && (
                <div className="flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <span>{job.employment_type}</span>
                </div>
              )}

              <div className="flex items-center gap-1.5">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                <span>Posted {format(postedDate, 'MMM d, yyyy')}</span>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-4">
              {job.remote && (
                <span className="px-3 py-1.5 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                  Remote
                </span>
              )}
              {job.featured && (
                <span className="px-3 py-1.5 text-xs font-semibold bg-yellow-300 text-yellow-900 rounded-full flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  Featured
                </span>
              )}
            </div>
          </div>

          {/* Salary Badge */}
          {(job.salary_min || job.salary_max) && (
            <div className="px-4 py-2 bg-gray-100 text-gray-700 font-medium text-sm rounded-lg whitespace-nowrap">
              {job.salary_currency || 'USD'}{' '}
              {job.salary_min && job.salary_max
                ? `${(job.salary_min / 1000).toFixed(0)}k - ${(job.salary_max / 1000).toFixed(0)}k`
                : job.salary_min
                  ? `${(job.salary_min / 1000).toFixed(0)}k+`
                  : job.salary_max
                    ? `Up to ${(job.salary_max / 1000).toFixed(0)}k`
                    : ''}
            </div>
          )}
        </div>

        {/* Apply Button */}
        <div className="mt-6">
          {job.external_url ? (
            <a
              href={job.external_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 bg-black text-white text-base font-semibold rounded-lg hover:bg-gray-800 transition-colors"
            >
              Apply Now
              <svg
                className="w-5 h-5 ml-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>
          ) : (
            <button
              disabled
              className="inline-flex items-center justify-center px-6 py-3 bg-gray-300 text-gray-500 text-base font-semibold rounded-lg cursor-not-allowed"
            >
              No Application Method Available
            </button>
          )}
        </div>
      </div>

      {/* Job Description */}
      <div className="p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Job Description</h2>
        <div
          className="prose prose-sm max-w-none text-gray-700 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: job.description }}
        />
      </div>

      {/* Requirements */}
      {job.requirements && (
        <div className="px-6 pb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Requirements</h2>
          <div
            className="prose prose-sm max-w-none text-gray-700 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: job.requirements }}
          />
        </div>
      )}

      {/* Benefits */}
      {job.benefits && (
        <div className="px-6 pb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Benefits</h2>
          <div
            className="prose prose-sm max-w-none text-gray-700 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: job.benefits }}
          />
        </div>
      )}

      {/* Valid Through */}
      {validThrough && validThrough > new Date() && (
        <div className="px-6 pb-6">
          <p className="text-sm text-gray-500">
            This job posting is valid until {format(validThrough, 'MMMM d, yyyy')}
          </p>
        </div>
      )}
    </div>
  )
}
