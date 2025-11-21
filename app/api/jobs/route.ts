import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { logApiCall } from '@/lib/utils/api-logs'

export async function GET(request: NextRequest) {
  const startTime = Date.now()
  const supabase = await createClient()

  try {
    // Parse query parameters
    const searchParams = request.nextUrl.searchParams
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')
    const search = searchParams.get('search') || ''
    const jobType = searchParams.get('jobType') || ''
    const remote = searchParams.get('remote')
    const experienceLevel = searchParams.get('experienceLevel') || ''
    const salaryMin = searchParams.get('salaryMin')
    const salaryMax = searchParams.get('salaryMax')
    const featured = searchParams.get('featured')
    const aiTraining = searchParams.get('ai_training')

    // Calculate offset for pagination
    const offset = (page - 1) * limit

    // Build query
    let query = supabase
      .from('jobs')
      .select('*', { count: 'exact' })
      .eq('status', 'approved')

    // Apply filters
    if (search) {
      query = query.or(
        `title.ilike.%${search}%,company_name.ilike.%${search}%,description.ilike.%${search}%,location.ilike.%${search}%`
      )
    }

    if (jobType) {
      query = query.eq('job_type', jobType)
    }

    if (remote !== null && remote !== undefined && remote !== '') {
      query = query.eq('remote', remote === 'true')
    }

    if (experienceLevel) {
      query = query.eq('experience_level', experienceLevel)
    }

    if (salaryMin) {
      query = query.gte('salary_max', parseInt(salaryMin))
    }

    if (salaryMax) {
      query = query.lte('salary_min', parseInt(salaryMax))
    }

    if (featured !== null && featured !== undefined && featured !== '') {
      query = query.eq('featured', featured === 'true')
    }

    if (aiTraining !== null && aiTraining !== undefined && aiTraining !== '') {
      query = query.eq('ai_training_data', aiTraining === 'true')
    }

    // Order by updated_at (featured jobs have priority via separate query)
    query = query.order('created_at', { ascending: false })

    // Apply pagination
    query = query.range(offset, offset + limit - 1)

    // Execute query
    const { data: jobs, error, count } = await query

    if (error) {
      console.error('Error fetching jobs:', error)

      // Log API call
      await logApiCall({
        endpoint: '/api/jobs',
        method: 'GET',
        status_code: 500,
        response_time_ms: Date.now() - startTime,
        error_message: error.message,
      })

      return NextResponse.json(
        { error: 'Failed to fetch jobs', details: error.message },
        { status: 500 }
      )
    }

    // Log successful API call
    await logApiCall({
      endpoint: '/api/jobs',
      method: 'GET',
      status_code: 200,
      response_time_ms: Date.now() - startTime,
      request_body: Object.fromEntries(searchParams.entries()),
    })

    return NextResponse.json(
      {
        jobs: jobs || [],
        pagination: {
          page,
          limit,
          total: count || 0,
          totalPages: Math.ceil((count || 0) / limit),
        },
      },
      {
        status: 200,
        headers: {
          'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=120',
        },
      }
    )
  } catch (error) {
    console.error('Unexpected error in GET /api/jobs:', error)

    // Log API call
    await logApiCall({
      endpoint: '/api/jobs',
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
