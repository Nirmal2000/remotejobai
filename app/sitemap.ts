// app/sitemap.ts (or app/sitemap.tsx)
import type { MetadataRoute } from 'next'
import { createClient } from '@/lib/supabase/server'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // createClient is async in your current implementation
  const supabase = await createClient()

  const { data: jobs, error } = await supabase
    .from('jobs')
    .select('id, slug, updated_at, status')
    .eq('status', 'approved')
    .order('posted_date', { ascending: false })

  if (error) {
    console.error('Error loading jobs for sitemap:', error)
  }

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://remotejobai.com'

  const jobUrls =
    jobs?.map((job) => ({
      url: `${baseUrl}/jobs/${job.id}-${job.slug}`,
      lastModified: job.updated_at ? new Date(job.updated_at) : new Date(),
      changeFrequency: 'daily' as const,
      priority: 0.8,
    })) ?? []

  const now = new Date()

  const staticUrls: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/jobs`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.9,
    },
  ]

  return [...staticUrls, ...jobUrls]
}
