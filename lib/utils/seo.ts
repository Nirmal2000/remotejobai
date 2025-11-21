import { Metadata } from 'next'

// SEO utilities for AI Job Board

/**
 * Generate metadata for job detail pages
 */
export function generateJobMetadata(job: {
  id: string
  title: string
  company_name?: string
  company_website?: string
  description: string
  city?: string
  country?: string
  remote: boolean
  employment_type: string
  salary_min?: number
  salary_max?: number
  currency?: string
  posted_date: string
  valid_through?: string
}): Metadata {
  const jobUrl = `${process.env.NEXT_PUBLIC_SITE_URL || 'https://remotejobai.com'}/jobs/${job.id}-${job.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`

  const jobTitle = `${job.title}${job.company_name ? ` at ${job.company_name}` : ''} | RemoteJobAI`
  const description = job.description.substring(0, 160)

  return {
    title: jobTitle,
    description,
    alternates: {
      canonical: jobUrl,
    },
    openGraph: {
      title: jobTitle,
      description,
      url: jobUrl,
      siteName: 'RemoteJobAI',
      type: 'website',
      images: [
        {
          url: '/images/og-job-default.jpg',
          width: 1200,
          height: 630,
          alt: `${job.title}${job.company_name ? ` at ${job.company_name}` : ''}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: jobTitle,
      description,
      images: ['/images/twitter-job-default.jpg'],
    },
    other: {
      // Add any custom meta tags here
    },
  }
}

/**
 * Generate JSON-LD structured data for JobPosting schema
 * This is crucial for Google Jobs integration
 */
export function generateJobPostingStructuredData(job: {
  id: string
  title: string
  company_name?: string
  company_website?: string
  description: string
  city?: string
  country?: string
  remote: boolean
  employment_type: string
  salary_min?: number
  salary_max?: number
  currency?: string
  posted_date: string
  valid_through?: string
}) {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://remotejobai.com'
  const jobUrl = `${baseUrl}/jobs/${job.id}-${job.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`

  // Clean HTML from description for structured data
  const cleanDescription = job.description.replace(/<[^>]*>/g, '').trim()

  // Determine job location
  let jobLocation: {
    '@type': 'Place'
    address: {
      '@type': 'PostalAddress'
      addressLocality?: string
      addressCountry?: string
    }
  } = {
    '@type': 'Place',
    address: {
      '@type': 'PostalAddress',
    },
  }

  if (job.remote) {
    jobLocation = {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'Remote',
      },
    }
  } else if (job.city && job.country) {
    jobLocation.address.addressLocality = job.city
    jobLocation.address.addressCountry = job.country
  }

  // Build hiring organization
  const hiringOrganization: {
    '@type': 'Organization'
    name: string
    sameAs?: string
  } = {
    '@type': 'Organization',
    name: job.company_name || 'RemoteJobAI',
  }

  if (job.company_website) {
    hiringOrganization.sameAs = job.company_website
  }

  // Build base salary if available
  let baseSalary: any = undefined
  if (job.salary_min || job.salary_max) {
    baseSalary = {
      '@type': 'MonetaryAmount',
      currency: job.currency || 'USD',
      value: {
        '@type': 'QuantitativeValue',
      },
    }

    if (job.salary_min === job.salary_max) {
      baseSalary.value.value = job.salary_min
    } else if (job.salary_min && job.salary_max) {
      baseSalary.value.minValue = job.salary_min
      baseSalary.value.maxValue = job.salary_max
    } else {
      baseSalary.value.value = job.salary_min || job.salary_max
    }
  }

  // Build employment type
  const employmentType = job.employment_type === 'full-time' ? 'FULL_TIME' :
                         job.employment_type === 'part-time' ? 'PART_TIME' :
                         job.employment_type === 'contract' ? 'CONTRACTOR' :
                         job.employment_type === 'internship' ? 'INTERN' : 'FULL_TIME'

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.title,
    description: cleanDescription,
    datePosted: new Date(job.posted_date).toISOString(),
    validThrough: job.valid_through ? new Date(job.valid_through).toISOString() : null,
    employmentType,
    hiringOrganization,
    jobLocation,
    applicantLocationRequirements: job.remote ? {
      '@type': 'Country',
      name: 'Remote'
    } : undefined,
    baseSalary,
    jobLocationType: job.remote ? 'TELECOMMUTE' : undefined,
    url: jobUrl,
  }

  // Remove undefined properties
  return JSON.parse(JSON.stringify(structuredData, (key, value) =>
    value === undefined ? undefined : value
  ))
}

/**
 * Generate breadcrumbs structured data
 */
export function generateBreadcrumbsStructuredData(breadcrumbs: Array<{
  name: string
  url: string
}>) {
  const items = breadcrumbs.map((crumb, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: crumb.name,
    item: crumb.url,
  }))

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items,
  }
}

/**
 * Generate organization structured data
 */
export function generateOrganizationStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'RemoteJobAI',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://remotejobai.com',
    logo: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://remotejobai.com'}/images/logo.png`,
    sameAs: [
      // Add social media URLs here when available
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      email: 'hello@remotejobai.com',
    },
  }
}

/**
 * Generate website structured data
 */
export function generateWebsiteStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'RemoteJobAI',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://remotejobai.com',
    potentialAction: {
      '@type': 'SearchAction',
      target: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://remotejobai.com'}/jobs/search?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  }
}
