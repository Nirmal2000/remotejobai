import { test, expect } from '@playwright/test'
import { Database } from '@/lib/supabase/types'

// Mock data for approved jobs (will be fetched from DB in real impl)
const mockApprovedJobs = [
  {
    id: 'job-1',
    title: 'Senior AI Engineer',
    slug: 'senior-ai-engineer-remote',
    // company_name: 'TechCorp AI',
    country: 'Remote',
    employment_type: 'Full-time',
    salary_min: 150000,
    salary_max: 250000,
    featured: false,
    status: 'approved',
    description: 'Build advanced AI models...',
  },
  {
    id: 'job-2',
    title: 'Machine Learning Specialist',
    slug: 'ml-specialist-sf',
    // company_name: 'AI Innovations',
    country: 'San Francisco',
    employment_type: 'Contract',
    salary_min: 120000,
    salary_max: 180000,
    featured: true,
    status: 'approved',
    description: 'Develop ML pipelines...',
  },
] as Database['public']['Tables']['jobs']['Row'][]

test.describe('US1: Homepage Job Listings Display', () => {
  test('displays approved AI jobs on homepage with JobCard components', async ({ page }) => {
    await page.goto('/')

    // Expect hero section present
    await expect(page.locator('[data-testid="hero-section"] h1')).toBeVisible()
    await expect(page.locator('[data-testid="hero-section"] h1')).toContainText('AI Jobs')

    // Expect job listings section
    await expect(page.locator('[data-testid="job-listings"]')).toBeVisible()

    // Expect JobCard components for approved jobs
    for (const job of mockApprovedJobs) {
      await expect(page.locator(`[data-testid="job-card-${job.id}"]`)).toBeVisible()
      await expect(page.locator(`[data-testid="job-card-${job.id}"] [data-testid="job-title"]`)).toContainText(job.title)
    //   await expect(page.locator(`[data-testid="job-card-${job.id}"] [data-testid="company-name"]`)).toContainText(job.company_logo_url)
      if (job.country) {
        await expect(page.locator(`[data-testid="job-card-${job.id}"] [data-testid="job-location"]`)).toContainText(job.country)
      }
      await expect(page.locator(`[data-testid="job-card-${job.id}"] [data-testid="job-type"]`)).toContainText(job.employment_type)
      if (job.featured) {
        await expect(page.locator(`[data-testid="job-card-${job.id}"] [data-testid="featured-badge"]`)).toBeVisible()
      }
    }

    // Expect no pending/rejected jobs visible
    await expect(page.locator('[data-testid="job-card-pending"]')).not.toBeVisible()

    // Expect "View all jobs" link/button
    await expect(page.locator('[data-testid="view-all-jobs"]')).toBeVisible()
  })
})
