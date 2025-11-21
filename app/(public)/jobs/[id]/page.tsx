import { getJobById, getApprovedJobs } from '@/lib/actions/job-actions'
import { JobDetailView } from '@/components/jobs/JobDetailView'
import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import { generateJobPostingStructuredData } from '@/lib/utils/seo'

export const revalidate = 60 // ISR with 60 second revalidation

interface JobPageProps {
  params: Promise<{
    id: string
  }>
}

// Generate static params for all approved jobs
export async function generateStaticParams() {
  const jobs = await getApprovedJobs({ limit: 100 })

  return jobs.map((job) => ({
    id: job.id,
  }))
}

// Generate metadata for SEO
export async function generateMetadata({ params }: JobPageProps): Promise<Metadata> {
  const { id } = await params
  const job = await getJobById(id)

  if (!job) {
    return {
      title: 'Job Not Found',
      description: 'The job you are looking for could not be found.',
    }
  }

  // Clean HTML from description for meta description
  const cleanDescription = job.description.replace(/<[^>]*>/g, '').trim().substring(0, 160)

  const jobTitle = `${job.title} - ${job.category} | AI Jobs`
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://remotejobai.com'
  const jobUrl = `${baseUrl}/jobs/${job.id}`

  return {
    title: jobTitle,
    description: cleanDescription,
    alternates: {
      canonical: jobUrl,
    },
    openGraph: {
      title: jobTitle,
      description: cleanDescription,
      url: jobUrl,
      siteName: 'AI Jobs',
      type: 'website',
      images: job.company_logo_url
        ? [
            {
              url: job.company_logo_url,
              width: 1200,
              height: 630,
              alt: 'Company logo',
            },
          ]
        : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: jobTitle,
      description: cleanDescription,
      images: job.company_logo_url ? [job.company_logo_url] : [],
    },
  }
}

export default async function JobPage({ params }: JobPageProps) {
  const { id } = await params
  const job = await getJobById(id)

  if (!job) {
    notFound()
  }

  // Generate JSON-LD structured data for Google Jobs
  const structuredData = generateJobPostingStructuredData({
    id: job.id,
    title: job.title,
    company_name: job.category,
    company_website: undefined,
    description: job.description,
    city: job.city || undefined,
    country: job.country || 'United States',
    remote: job.remote,
    employment_type: job.employment_type || 'Full-time',
    salary_min: job.salary_min || undefined,
    salary_max: job.salary_max || undefined,
    currency: job.salary_currency || 'USD',
    posted_date: job.created_at,
    valid_through: job.valid_through || undefined,
  })

  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className="min-h-screen bg-gray-100">
        {/* Breadcrumbs */}
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <nav className="flex items-center gap-2 text-sm text-gray-600">
              <a href="/" className="hover:text-gray-900">
                Home
              </a>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
              <a href="/jobs" className="hover:text-gray-900">
                Jobs
              </a>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
              <span className="text-gray-900 font-medium truncate">{job.title}</span>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <JobDetailView job={job} />

          {/* Back to Jobs Link */}
          <div className="mt-8">
            <a
              href="/jobs"
              className="inline-flex items-center gap-2 text-green-600 hover:text-green-700 font-medium"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Back to all jobs
            </a>
          </div>
        </div>

        {/* Related Jobs Section */}
        <div className="bg-white border-t border-gray-200 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Similar Jobs</h2>
            <div className="text-gray-600">
              <p>Check out other opportunities in {job.category || 'AI and Machine Learning'}</p>
              <a href="/jobs" className="inline-block mt-4 text-green-600 hover:text-green-700 font-medium">
                Browse all jobs →
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
