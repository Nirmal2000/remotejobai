import { getApprovedJobs, getFeaturedJobs } from '@/lib/actions/job-actions'
import { JobCard } from '@/components/jobs/JobCard'
import Link from 'next/link'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'AI Jobs - Find Your Dream AI & Machine Learning Career',
  description:
    'Discover the latest AI, Machine Learning, and Data Science job opportunities. Browse remote-friendly positions from leading companies in artificial intelligence.',
  openGraph: {
    title: 'AI Jobs - Find Your Dream AI & Machine Learning Career',
    description:
      'Discover the latest AI, Machine Learning, and Data Science job opportunities. Browse remote-friendly positions from leading companies.',
    type: 'website',
  },
}

export default async function HomePage() {
  // Fetch featured and regular jobs
  const [featuredJobs, recentJobs] = await Promise.all([
    getFeaturedJobs(5),
    getApprovedJobs({ limit: 12 }),
  ])

  // Note: ai_training_data field doesn't exist in jobs table
  // All jobs are treated as standard AI jobs for now
  const standardAiJobs = recentJobs
  const aiTrainingJobs: typeof recentJobs = []

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Hero Section */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              Find Your Dream Job in{' '}
              <span className="text-green-600">Artificial Intelligence</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 mb-8">
              Discover the latest AI, Machine Learning, and Data Science opportunities from
              leading companies. Start your career in the future of technology today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/jobs"
                className="inline-flex items-center justify-center px-8 py-4 bg-black text-white text-base font-semibold rounded-lg hover:bg-gray-800 transition-colors"
              >
                Browse All Jobs
              </Link>
              <Link
                href="/post-job"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-gray-700 text-base font-semibold rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors"
              >
                Post a Job
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Jobs Section */}
      {featuredJobs.length > 0 && (
        <section className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                  Featured Jobs
                </h2>
                <p className="text-gray-600">
                  Hand-picked opportunities from top AI companies
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {featuredJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* AI Jobs Section */}
      {standardAiJobs.length > 0 && (
        <section className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                  Latest AI Jobs
                </h2>
                <p className="text-gray-600">
                  Recent opportunities in Machine Learning, Data Science, and AI Engineering
                </p>
              </div>
              <Link
                href="/jobs"
                className="text-green-600 hover:text-green-700 font-medium flex items-center gap-1"
              >
                View all
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {standardAiJobs.slice(0, 9).map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* AI Training Jobs Section */}
      {aiTrainingJobs.length > 0 && (
        <section className="py-12 sm:py-16 bg-blue-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                  AI Training & Data Jobs
                </h2>
                <p className="text-gray-600">
                  Help train the next generation of AI models with your expertise
                </p>
              </div>
              <Link
                href="/jobs?ai_training=true"
                className="text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
              >
                View all
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {aiTrainingJobs.slice(0, 6).map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-16 sm:py-20 bg-white border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Ready to Find Your Next Opportunity?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Join thousands of AI professionals finding their dream jobs. Create an account to
            apply, save jobs, and get personalized job alerts.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/register"
              className="inline-flex items-center justify-center px-8 py-4 bg-green-600 text-white text-base font-semibold rounded-lg hover:bg-green-700 transition-colors"
            >
              Create Account
            </Link>
            <Link
              href="/jobs"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-gray-700 text-base font-semibold rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors"
            >
              Browse Jobs
            </Link>
          </div>
        </div>
      </section>

      {/* Stats/Trust Section */}
      <section className="py-12 bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
                {recentJobs.length}+
              </div>
              <div className="text-gray-600">Active Jobs</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">50+</div>
              <div className="text-gray-600">Companies</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">100+</div>
              <div className="text-gray-600">Remote Jobs</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">Daily</div>
              <div className="text-gray-600">New Listings</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
