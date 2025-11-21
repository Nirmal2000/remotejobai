import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'
import { Database } from '@/lib/supabase/types'

export async function middleware(request: NextRequest) {
  const response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  })

  const supabase = createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return request.cookies.get(name)?.value
        },
        set(name: string, value: string, options: CookieOptions) {
          response.cookies.set({
            name,
            value,
            ...options,
          })
        },
        remove(name: string, options: CookieOptions) {
          response.cookies.set({
            name,
            value: '',
            ...options,
          })
        },
      },
    }
  )

  // Refresh session if expired - required for Server Components
  const { data: { user }, error } = await supabase.auth.getUser()

  const pathname = request.nextUrl.pathname

  // Public routes (accessible to all, including unauthenticated users)
  const isPublicRoute =
    ['/', '/jobs', '/about', '/terms', '/auth'].some(route =>
      pathname === route || pathname.startsWith(`${route}/`)
    )

  // If public route, continue
  if (isPublicRoute) {
    return response
  }

  // For protected routes, require authentication
  if (!user) {
    const loginUrl = new URL('/auth/login', request.url)
    return NextResponse.redirect(loginUrl)
  }

  // Determine user type for role-based routing
  let userType: 'job_seeker' | 'employer' | 'admin' | null = null

  // Only check user type for routes that need role-based protection
  const adminRoutes = ['/admin']
  const employerRoutes = ['/employer']
  const jobSeekerRoutes = ['/alerts', '/applications', '/dashboard', '/profile']

  const needsRoleCheck =
    adminRoutes.some(route => pathname.startsWith(route)) ||
    employerRoutes.some(route => pathname.startsWith(route)) ||
    jobSeekerRoutes.some(route => pathname.startsWith(route))

  if (needsRoleCheck) {
    // Check job seeker first
    const { data: jobSeekerProfile } = await supabase
      .from('job_seekers')
      .select('id')
      .eq('user_id', user.id)
      .single()

    if (jobSeekerProfile) {
      userType = 'job_seeker'
    } else {
      // Check employer
      const { data: employerProfile } = await supabase
        .from('employers')
        .select('id')
        .eq('user_id', user.id)
        .single()

      if (employerProfile) {
        userType = 'employer'
      } else {
        // Check admin
        const { data: adminProfile } = await supabase
          .from('admin_users')
          .select('id')
          .eq('user_id', user.id)
          .single()

        if (adminProfile) {
          userType = 'admin'
        }
      }
    }

    // Role-based restrictions
    if (adminRoutes.some(route => pathname.startsWith(route)) && userType !== 'admin') {
      return NextResponse.redirect(new URL('/404', request.url))
    }

    if (employerRoutes.some(route => pathname.startsWith(route)) && userType !== 'employer') {
      return NextResponse.redirect(new URL('/404', request.url))
    }

    if (jobSeekerRoutes.some(route => pathname.startsWith(route)) && userType !== 'job_seeker') {
      // Maybe redirect to appropriate dashboard instead of 404
      let redirectPath = '/dashboard'
      if (userType === 'employer') {
        redirectPath = '/employer/dashboard'
      } else if (userType === 'admin') {
        redirectPath = '/admin/dashboard'
      }
      return NextResponse.redirect(new URL(redirectPath, request.url))
    }
  }

  return response
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
