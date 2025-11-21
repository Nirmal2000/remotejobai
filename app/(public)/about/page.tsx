import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Us - AI Jobs',
  description:
    'Learn about AI Jobs, the leading platform for artificial intelligence, machine learning, and data science career opportunities.',
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">About AI Jobs</h1>
          <p className="text-xl text-gray-600">
            Connecting AI talent with innovative companies building the future
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Mission Section */}
        <section className="bg-white rounded-xl border border-gray-200 shadow-sm p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            AI Jobs is dedicated to connecting talented professionals with exciting opportunities
            in artificial intelligence, machine learning, and data science. We believe that AI is
            transforming every industry, and we&apos;re here to help you find your place in this
            revolution.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Whether you&apos;re a seasoned AI researcher, a machine learning engineer, a data
            scientist, or someone looking to break into the field, we curate the best
            opportunities from leading companies and startups around the world.
          </p>
        </section>

        {/* What We Offer Section */}
        <section className="bg-white rounded-xl border border-gray-200 shadow-sm p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">What We Offer</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                For Job Seekers
              </h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Curated AI and ML job opportunities from top companies</li>
                <li>Remote-friendly positions from around the world</li>
                <li>AI training and data annotation opportunities</li>
                <li>Easy application process with resume management</li>
                <li>Personalized job alerts based on your preferences</li>
                <li>Save jobs for later review</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                For Employers
              </h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Access to a targeted pool of AI/ML talent</li>
                <li>Simple job posting process with instant review</li>
                <li>Featured listing options for maximum visibility</li>
                <li>Direct applications from qualified candidates</li>
                <li>SEO-optimized listings appearing in Google Jobs</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Why AI Jobs Section */}
        <section className="bg-white rounded-xl border border-gray-200 shadow-sm p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Why Choose AI Jobs?</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Specialized Focus</h3>
              </div>
              <p className="text-gray-700">
                We focus exclusively on AI, ML, and data science roles, ensuring quality over
                quantity.
              </p>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Global Reach</h3>
              </div>
              <p className="text-gray-700">
                Find remote opportunities from companies worldwide, or search for local positions.
              </p>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Fast & Simple</h3>
              </div>
              <p className="text-gray-700">
                Quick application process with resume uploads and one-click applications.
              </p>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Trusted & Secure</h3>
              </div>
              <p className="text-gray-700">
                All jobs are reviewed for quality, and your data is protected with industry
                standards.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="bg-white rounded-xl border border-gray-200 shadow-sm p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Get in Touch</h2>
          <p className="text-gray-700 mb-4">
            Have questions, feedback, or want to learn more about AI Jobs? We&apos;d love to hear
            from you.
          </p>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <svg
                className="w-5 h-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              <a
                href="mailto:hello@remotejobai.com"
                className="text-green-600 hover:text-green-700"
              >
                hello@remotejobai.com
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
