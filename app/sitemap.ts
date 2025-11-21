import { MetadataRoute } from 'next'
import { createServerClient } from '@/lib/supabase/server'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const supabase = createServerClient()

  const { data: jobs } = await supabase
    .from('jobs')
    .select('id, slug, updated_at')
    .eq('status', 'approved')
    .order('posted_date', { ascending: false })

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://remotejobai.com'

  const jobUrls = jobs?.map((job) => ({
    url: `${baseUrl}/jobs/${job.id}-${job.slug}`,
    lastModified: job.updated_at,
    changeFrequency: 'daily' as const,
    priority: 0.8,
  })) || []

  const staticUrls = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    },
    {
      url: `${baseUrl}/jobs`,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 0.9,
    },
  ]

  return [...staticUrls, ...jobUrls]
}
