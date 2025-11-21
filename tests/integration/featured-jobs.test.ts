import { test, expect } from '@playwright/test'
import { Database } from '@/lib/supabase/types'

// Mock featured job data matching exact schema
const mockFeaturedJob = {
  id: 'featured-job-1',
  title: 'Featured Senior ML Engineer',
  slug: 'featured-senior-ml-engineer',
  category: 'AI/ML',
  country: 'Remote',
  employment_type: 'Full-time',
  featured: true,
  status: 'approved',
  description: 'Featured position with premium placement...',
  application_method: 'internal',
  employer_id: 'emp-123',
  posted_date: new Date().toISOString(),
  remote: true,
  requirements: '5+ years ML experience',
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
  // Optionals null
  benefits: null,
  city: null,
  company_logo_url: null,
  external_url: null,
  salary_currency: null,
  salary_max: null,
  salary_min: null,
  valid_through: null,
} as Database['public']['Tables']['jobs']['Row']

const mockRegularJob = {
  ...mockFeaturedJob,
  id: 'regular-job-1',
  title: 'Regular Data Scientist',
  slug: 'regular-data-scientist',
  featured: false,
} as Database['public']['Tables']['jobs']['Row']

test.describe('US1: Featured Jobs Display', () => {
  test('prioritizes featured jobs on homepage and /jobs with special styling', async ({ page }) => {
    await page.goto('/')

    // Featured section above regular listings
    await expect(page.locator('[data-testid="featured-jobs-section"]')).toBeVisible()
    await expect(page.locator('[data-testid="featured-jobs-section"] h2')).toContainText('Featured Jobs')

    // Featured job displays first/prominently with badge
    await expect(page.locator(`[data-testid="job-card-${mockFeaturedJob.id}"]`)).toBeVisible()
    await expect(page.locator(`[data-testid="job-card-${mockFeaturedJob.id}"] [data-testid="featured-badge"]`)).toBeVisible()
    await expect(page.locator(`[data-testid="job-card-${mockFeaturedJob.id}"] [data-testid="featured-border"]`)).toBeVisible()
    await expect(page.locator(`[data-testid="job-card-${mockFeaturedJob.id}"] [data-testid="job-title"]`)).toContainText(mockFeaturedJob.title)

    // Regular job in standard listings
    await expect(page.locator(`[data-testid="job-card-${mockRegularJob.id}"]`)).toBeVisible()
    await expect(page.locator(`[data-testid="job-card-${mockRegularJob.id}"] [data-testid="featured-badge"]`)).not.toBeVisible()

    // Featured jobs limited to e.g. 3-5 positions
    await expect(page.locator('[data-testid="featured-job"]').first()).toBeVisible()
    // await expect(page.locator('[data-testid="featured-job"]').toHaveCount(3)) // Adjust based on impl

    // On /jobs page, featured still prioritized at top
    await page.goto('/jobs')
    await expect(page.locator(`[data-testid="job-card-${mockFeaturedJob.id}"]`).first()).toBeVisible({ timeout: 5000 })

    // Check that featured job appears before regular job in the DOM
    const featuredJobLocator = page.locator(`[data-testid="job-card-${mockFeaturedJob.id}"]`).first()
    const regularJobLocator = page.locator(`[data-testid="job-card-${mockRegularJob.id}"]`).first()

    const featuredPosition = await featuredJobLocator.boundingBox()
    const regularPosition = await regularJobLocator.boundingBox()

    expect(featuredPosition?.y).toBeLessThan(regularPosition?.y ?? 0)
  })
})
