// tests/unit/seo.test.ts
import { describe, it, expect, vi } from 'vitest'
import { 
  generateJobPostingStructuredData,
  generateJobMetadata,
  generateBreadcrumbsStructuredData,
  generateOrganizationStructuredData,
  generateWebsiteStructuredData 
} from '@/lib/utils/seo'

// Mock env
vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://remotejobai.com')

describe('SEO Utilities', () => {
  describe('generateJobPostingStructuredData', () => {
    it('generates complete JobPosting schema for remote job with salary', () => {
      const job = {
        id: 'job-123',
        title: 'Senior AI Engineer',
        company_name: 'AI Corp',
        company_website: 'https://aicorp.com',
        description: '<p>Build advanced AI systems.</p><script>alert("xss")</script>',
        city: undefined,
        country: undefined,
        remote: true,
        employment_type: 'full-time',
        salary_min: 150000,
        salary_max: 200000,
        currency: 'USD',
        posted_date: '2025-01-21T00:00:00Z',
        valid_through: '2025-04-21T00:00:00Z'
      }

      const schema = generateJobPostingStructuredData(job)

      expect(schema).toMatchObject({
        '@context': 'https://schema.org',
        '@type': 'JobPosting',
        title: 'Senior AI Engineer',
        employmentType: 'FULL_TIME',
        hiringOrganization: {
          '@type': 'Organization',
          name: 'AI Corp',
          sameAs: 'https://aicorp.com'
        },
        jobLocation: {
          '@type': 'Place',
          address: {
            '@type': 'PostalAddress',
            addressCountry: 'Remote'
          }
        },
        jobLocationType: 'TELECOMMUTE',
        baseSalary: {
          '@type': 'MonetaryAmount',
          currency: 'USD',
          value: {
            '@type': 'QuantitativeValue',
            minValue: 150000,
            maxValue: 200000
          }
        },
        applicantLocationRequirements: {
          '@type': 'Country',
          name: 'Remote'
        }
      })

      expect(schema.description).toBe('Build advanced AI systems.')
      expect(schema.url).toBe('https://remotejobai.com/jobs/job-123-senior-ai-engineer')
      expect(schema.datePosted).toBe('2025-01-21T00:00:00.000Z')
      expect(schema.validThrough).toBe('2025-04-21T00:00:00.000Z')
    })

    it('sanitizes HTML from description correctly', () => {
      const job = {
        id: 'test',
        title: 'Test Job',
        description: '<div><p>Hello <b>world</b>!</p><script>evil()</script></div>',
        remote: false,
        employment_type: 'full-time',
        posted_date: new Date().toISOString()
      }

      const schema = generateJobPostingStructuredData(job)
      expect(schema.description).toBe('Hello world!')
    })

    it('handles non-remote job location correctly', () => {
      const job = {
        id: 'local-job',
        title: 'Local AI Role',
        description: 'Local position',
        city: 'San Francisco',
        country: 'US',
        remote: false,
        employment_type: 'full-time',
        posted_date: new Date().toISOString()
      }

      const schema = generateJobPostingStructuredData(job)
      expect(schema.jobLocation.address.addressLocality).toBe('San Francisco')
      expect(schema.jobLocation.address.addressCountry).toBe('US')
      expect(schema.jobLocationType).toBeUndefined()
    })

    it('omits baseSalary when no salary data', () => {
      const job = {
        id: 'no-salary',
        title: 'No Salary Job',
        description: 'No salary listed',
        remote: true,
        employment_type: 'contract',
        posted_date: new Date().toISOString()
      }

      const schema = generateJobPostingStructuredData(job)
      expect(schema.baseSalary).toBeUndefined()
    })
  })

  describe('generateJobMetadata', () => {
    it('generates correct metadata with company', () => {
      const job = {
        id: 'meta-test',
        title: 'Meta Test Job',
        company_name: 'Test Corp',
        description: 'Test description that is longer than 160 chars but will be truncated...',
        remote: true,
        employment_type: 'full-time',
        posted_date: '2025-01-21T00:00:00Z'
      }

      const metadata = generateJobMetadata(job)

      expect(metadata.title).toBe('Meta Test Job at Test Corp | RemoteJobAI')
      expect(metadata.description).toBe('Test description that is longer than 160 chars but will be truncated...')
      expect(metadata.alternates?.canonical).toBe('https://remotejobai.com/jobs/meta-test-meta-test-job')
      expect(metadata.openGraph?.title).toBe('Meta Test Job at Test Corp | RemoteJobAI')
      expect(metadata.twitter?.images).toBe('summary_large_image')
    })
  })

  describe('generateBreadcrumbsStructuredData', () => {
    it('generates correct breadcrumb list', () => {
      const breadcrumbs = [
        { name: 'Home', url: 'https://remotejobai.com' },
        { name: 'Jobs', url: 'https://remotejobai.com/jobs' },
        { name: 'Senior AI Engineer', url: 'https://remotejobai.com/jobs/job-123' }
      ]

      const schema = generateBreadcrumbsStructuredData(breadcrumbs)

      expect(schema['@type']).toBe('BreadcrumbList')
      expect(schema.itemListElement).toHaveLength(3)
      expect(schema.itemListElement[0].position).toBe(1)
      expect(schema.itemListElement[0].name).toBe('Home')
    })
  })

  describe('generateOrganizationStructuredData', () => {
    it('generates organization schema', () => {
      const schema = generateOrganizationStructuredData()
      expect(schema['@type']).toBe('Organization')
      expect(schema.name).toBe('RemoteJobAI')
      expect(schema.contactPoint.email).toBe('hello@remotejobai.com')
    })
  })

    describe('generateWebsiteStructuredData', () => {
    it('generates website schema with search action', () => {
      const schema = generateWebsiteStructuredData()
      expect(schema['@type']).toBe('WebSite')
      expect(schema.potentialAction.target).toContain('/jobs/search?q={search_term_string}')
    })
  })
})