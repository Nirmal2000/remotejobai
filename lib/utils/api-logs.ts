'use server'

import { createClient } from '@/lib/supabase/server'

interface LogApiCallParams {
  endpoint: string
  method: string
  status_code: number
  response_time_ms: number
  request_body?: any
  error_message?: string
}

/**
 * Log API call to database for monitoring and analytics
 */
export async function logApiCall(params: LogApiCallParams): Promise<void> {
  try {
    const supabase = await createClient()

    const { error } = await supabase.from('api_logs').insert({
      api_name: 'jobs-api',
      endpoint: params.endpoint,
      method: params.method,
      response_status: params.status_code,
      duration_ms: params.response_time_ms,
      request_payload: params.request_body || null,
      error_message: params.error_message || null,
    })

    if (error) {
      // Don't throw errors for logging failures, just log to console
      console.error('Failed to log API call:', error)
    }
  } catch (error) {
    // Silently fail logging to not disrupt API responses
    console.error('Unexpected error logging API call:', error)
  }
}
