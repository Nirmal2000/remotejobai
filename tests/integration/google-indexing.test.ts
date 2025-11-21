import { test, expect } from '@playwright/test'

test.describe('Google Indexing API Integration', () => {
  test('calls Google Indexing API on job URL update', async ({ page }) => {
    // Test API route /api/seo/notify-google
    const apiResponse = await page.request.post('/api/seo/notify-google', {
      data: {
        url: 'https://remotejobai.com/jobs/job-123-ai-engineer'
      }
    })

    expect(apiResponse.status()).toBe(200)

    const responseBody = await apiResponse.json()
    expect(responseBody).toHaveProperty('success', true)
    expect(responseBody).toHaveProperty('message', expect.stringContaining('Google Indexing API notified'))

    // Verify API log entry created
    // Mock DB check or API call to logs
    // expect(logs).toContain('google_indexing_api')
  })
})
