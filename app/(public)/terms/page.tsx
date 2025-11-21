import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service - AI Jobs',
  description: 'Terms of Service and user agreements for AI Jobs platform.',
}

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Terms of Service</h1>
          <p className="text-gray-600">Last updated: November 21, 2025</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8 prose prose-sm max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Acceptance of Terms</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              By accessing and using AI Jobs (&quot;the Service&quot;), you accept and agree to be
              bound by the terms and provision of this agreement. If you do not agree to abide by
              the above, please do not use this service.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Use License</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Permission is granted to temporarily access the materials (information or software)
              on AI Jobs for personal, non-commercial transitory viewing only. This is the grant of
              a license, not a transfer of title, and under this license you may not:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
              <li>Modify or copy the materials</li>
              <li>
                Use the materials for any commercial purpose, or for any public display (commercial
                or non-commercial)
              </li>
              <li>
                Attempt to decompile or reverse engineer any software contained on AI Jobs website
              </li>
              <li>Remove any copyright or other proprietary notations from the materials</li>
              <li>
                Transfer the materials to another person or &quot;mirror&quot; the materials on any
                other server
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. User Accounts</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              To access certain features of the Service, you may be required to create an account.
              You agree to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
              <li>Provide accurate, current, and complete information during registration</li>
              <li>Maintain the security of your password and account</li>
              <li>
                Promptly update your account information to keep it accurate, current, and complete
              </li>
              <li>
                Accept responsibility for all activities that occur under your account or password
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Job Postings</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Employers posting jobs on AI Jobs agree to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
              <li>Provide accurate and truthful information about job opportunities</li>
              <li>
                Not post discriminatory, fraudulent, or misleading job listings
              </li>
              <li>Comply with all applicable employment laws and regulations</li>
              <li>Not use the platform to collect personal information for purposes other than legitimate hiring</li>
              <li>Accept that all job postings are subject to review and approval</li>
            </ul>
            <p className="text-gray-700 leading-relaxed">
              AI Jobs reserves the right to remove any job posting that violates these terms or is
              deemed inappropriate.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Job Applications</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Job seekers using AI Jobs agree to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
              <li>Provide truthful and accurate information in applications and resumes</li>
              <li>Not use the platform for spam or fraudulent purposes</li>
              <li>Understand that AI Jobs acts as a platform and is not responsible for hiring decisions</li>
              <li>Accept that applications are sent directly to employers and AI Jobs is not party to employment agreements</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Payments and Refunds</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              For featured job postings or premium services:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
              <li>Payment is required before job approval and publication</li>
              <li>Refunds may be provided if a job is rejected during review</li>
              <li>No refunds will be issued for approved and published job postings</li>
              <li>All payments are processed securely through our payment provider</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Intellectual Property</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              The Service and its original content, features, and functionality are owned by AI
              Jobs and are protected by international copyright, trademark, patent, trade secret,
              and other intellectual property or proprietary rights laws.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Privacy</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Your use of the Service is also governed by our Privacy Policy. Please review our
              Privacy Policy, which also governs the Site and informs users of our data collection
              practices.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Disclaimer</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              The materials on AI Jobs are provided on an &apos;as is&apos; basis. AI Jobs makes no
              warranties, expressed or implied, and hereby disclaims and negates all other
              warranties including, without limitation, implied warranties or conditions of
              merchantability, fitness for a particular purpose, or non-infringement of
              intellectual property or other violation of rights.
            </p>
            <p className="text-gray-700 leading-relaxed">
              AI Jobs does not warrant or make any representations concerning the accuracy, likely
              results, or reliability of the use of the materials on its website or otherwise
              relating to such materials or on any sites linked to this site.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Limitations</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              In no event shall AI Jobs or its suppliers be liable for any damages (including,
              without limitation, damages for loss of data or profit, or due to business
              interruption) arising out of the use or inability to use the materials on AI Jobs,
              even if AI Jobs or an authorized representative has been notified orally or in writing
              of the possibility of such damage.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Termination</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              We may terminate or suspend your account and bar access to the Service immediately,
              without prior notice or liability, under our sole discretion, for any reason
              whatsoever and without limitation, including but not limited to a breach of the
              Terms.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">12. Governing Law</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              These Terms shall be governed and construed in accordance with the laws of the United
              States, without regard to its conflict of law provisions.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">13. Changes to Terms</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              AI Jobs reserves the right, at our sole discretion, to modify or replace these Terms
              at any time. If a revision is material, we will provide at least 30 days notice prior
              to any new terms taking effect. What constitutes a material change will be determined
              at our sole discretion.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">14. Contact Us</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              If you have any questions about these Terms, please contact us at:
            </p>
            <p className="text-gray-700">
              <a
                href="mailto:hello@remotejobai.com"
                className="text-green-600 hover:text-green-700"
              >
                hello@remotejobai.com
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
