import { test, expect } from '@playwright/test'

test.describe('SEO Meta Tags Integration', () => {
  test('job detail page has complete meta tags', async ({ page }) => {
    await page.goto('/jobs/job-123-senior-ai-engineer')

    // Expect title
    await expect(page).toHaveTitle(/Senior AI Engineer.*RemoteJobAI/)

    // Expect canonical
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', '/jobs/job-123-senior-ai-engineer')

    // Expect Open Graph
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', expect.stringContaining('Senior AI Engineer'))
    await expect(page.locator('meta[property="og:description"]')).toHaveAttribute('content', expect.stringContaining('Build'))
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('href', expect.stringContaining('/jobs/job-123'))

    // Expect Twitter cards
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image')

    // Expect JSON-LD JobPosting in page content
    await expect(page.locator('script[type="application/ld+json"]')).toContainText('"JobPosting"')
    await expect(page.locator('script[type="application/ld+json"]')).toContainText('Senior AI Engineer')
  })
})
