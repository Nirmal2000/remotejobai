import { test, expect } from '@playwright/test'
import { Database } from '@/lib/supabase/types'

// Mock data
const mockApprovedJobs = [
  {
    id: 'job-1',
    title: 'AI Engineer',
    slug: 'ai-engineer',
    updated_at: new Date().toISOString(),
  },
  {
    id: 'job-2',
    title: 'ML Specialist',
    slug: 'ml-specialist',
    updated_at: new Date().toISOString(),
  },
] as any[]

test.describe('SEO Integration Tests', () => {
  test('sitemap generation includes approved jobs', async ({ page }) => {
    // Mock app/sitemap.ts generation
    // This test expects app/sitemap.ts to exist and generate sitemap with approved jobs
    await page.goto('/sitemap.xml')

    // Expect sitemap to contain job URLs
    await expect(page.locator('loc:has-text(/jobs/job-1-ai-engineer)')).toBeVisible()
    await expect(page.locator('loc:has-text(/jobs/job-2-ml-specialist)')).toBeVisible()
    await expect(page.locator('loc:has-text(https://remotejobai.com)')).toBeVisible()

    // Expect correct lastModified and changeFrequency
    await expect(page.locator('lastmod').first()).toContainText(mockApprovedJobs[0].updated_at.slice(0,10))
  })
})