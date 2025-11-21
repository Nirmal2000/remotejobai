import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { logApiCall } from '@/lib/utils/api-logs'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const startTime = Date.now()
  const supabase = await createClient()

  try {
    const { id } = await params

    if (!id) {
      await logApiCall({
        endpoint: `/api/jobs/${id}`,
        method: 'GET',
        status_code: 400,
        response_time_ms: Date.now() - startTime,
        error_message: 'Job ID is required',
      })

      return NextResponse.json(
        { error: 'Job ID is required' },
        { status: 400 }
      )
    }

    // Fetch job by ID
    const { data: job, error } = await supabase
      .from('jobs')
      .select('*')
      .eq('id', id)
      .eq('status', 'approved')
      .single()

    if (error) {
      console.error('Error fetching job:', error)

      await logApiCall({
        endpoint: `/api/jobs/${id}`,
        method: 'GET',
        status_code: error.code === 'PGRST116' ? 404 : 500,
        response_time_ms: Date.now() - startTime,
        error_message: error.message,
      })

      if (error.code === 'PGRST116') {
        return NextResponse.json(
          { error: 'Job not found' },
          { status: 404 }
        )
      }

      return NextResponse.json(
        { error: 'Failed to fetch job', details: error.message },
        { status: 500 }
      )
    }

    if (!job) {
      await logApiCall({
        endpoint: `/api/jobs/${id}`,
        method: 'GET',
        status_code: 404,
        response_time_ms: Date.now() - startTime,
        error_message: 'Job not found',
      })

      return NextResponse.json(
        { error: 'Job not found' },
        { status: 404 }
      )
    }

    // Log successful API call
    await logApiCall({
      endpoint: `/api/jobs/${id}`,
      method: 'GET',
      status_code: 200,
      response_time_ms: Date.now() - startTime,
    })

    return NextResponse.json(
      { job },
      {
        status: 200,
        headers: {
          'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=120',
        },
      }
    )
  } catch (error) {
    console.error('Unexpected error in GET /api/jobs/[id]:', error)

    const { id } = await params

    await logApiCall({
      endpoint: `/api/jobs/${id}`,
      method: 'GET',
      status_code: 500,
      response_time_ms: Date.now() - startTime,
      error_message: error instanceof Error ? error.message : 'Unknown error',
    })

    return NextResponse.json(
      { error: 'An unexpected error occurred' },
      { status: 500 }
    )
  }
}
