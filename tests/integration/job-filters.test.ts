import { test, expect } from '@playwright/test'
import { Database } from '@/lib/supabase/types'

// Mock data for jobs with varying filters
const mockJobs = [
  {
    id: 'job-1',
    title: 'Senior AI Engineer',
    slug: 'senior-ai-engineer-remote',
    country: 'Remote',
    employment_type: 'Full-time',
    category: 'AI/ML',
    featured: false,
    status: 'approved',
    created_at: new Date().toISOString(),
  },
  {
    id: 'job-2',
    title: 'Frontend Developer',
    slug: 'frontend-dev-office',
    country: 'San Francisco',
    employment_type: 'Contract',
    category: 'Frontend',
    featured: true,
    status: 'approved',
    created_at: new Date().toISOString(),
  },
  {
    id: 'job-3',
    title: 'Data Scientist Remote',
    slug: 'data-scientist-remote',
    country: 'Remote',
    employment_type: 'Full-time',
    category: 'AI/ML',
    featured: false,
    status: 'approved',
    created_at: new Date().toISOString(),
  },
] as Database['public']['Tables']['jobs']['Row'][]

test.describe('US1: Job Filtering (Remote, Type)', () => {
  test('filters jobs by remote and employment type on /jobs page', async ({ page }) => {
    await page.goto('/jobs')

    // Expect initial unfiltered job list
    await expect(page.locator('[data-testid="job-listings"]')).toBeVisible()
    await expect(page.locator('[data-testid="job-card-job-1"]')).toBeVisible()
    await expect(page.locator('[data-testid="job-card-job-2"]')).toBeVisible()
    await expect(page.locator('[data-testid="job-card-job-3"]')).toBeVisible()

    // Filter by Remote
    await page.locator('[data-testid="filter-remote"]').click()
    await expect(page.locator('[data-testid="job-card-job-1"]')).toBeVisible() // Remote
    await expect(page.locator('[data-testid="job-card-job-3"]')).toBeVisible() // Remote
    await expect(page.locator('[data-testid="job-card-job-2"]')).not.toBeVisible() // Not remote

    // Clear filters
    await page.locator('[data-testid="clear-filters"]').click()
    await expect(page.locator('[data-testid="job-card-job-1"]')).toBeVisible()
    await expect(page.locator('[data-testid="job-card-job-2"]')).toBeVisible()
    await expect(page.locator('[data-testid="job-card-job-3"]')).toBeVisible()

    // Filter by Employment Type: Full-time
    await page.locator('[data-testid="filter-employment-type"]').selectOption('Full-time')
    await expect(page.locator('[data-testid="job-card-job-1"]')).toBeVisible()
    await expect(page.locator('[data-testid="job-card-job-3"]')).toBeVisible()
    await expect(page.locator('[data-testid="job-card-job-2"]')).not.toBeVisible() // Contract

    // Combine filters: Remote + Full-time
    await page.locator('[data-testid="filter-remote"]').click()
    await expect(page.locator('[data-testid="job-card-job-1"]')).toBeVisible()
    await expect(page.locator('[data-testid="job-card-job-3"]')).toBeVisible()
    await expect(page.locator('[data-testid="job-card-job-2"]')).not.toBeVisible()

    // Expect filter summary/chip display
    await expect(page.locator('[data-testid="active-filters"]')).toContainText('Remote')
    await expect(page.locator('[data-testid="active-filters"]')).toContainText('Full-time')

    // Clear all filters again
    await page.locator('[data-testid="clear-filters"]').click()
    await expect(page.locator('[data-testid="active-filters"]')).toHaveCount(0)
  })
})