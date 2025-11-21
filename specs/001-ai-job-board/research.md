# Research: AI Job Board Platform

**Feature**: 001-ai-job-board
**Date**: 2025-01-21
**Purpose**: Technology research and best practices for Next.js, Supabase, payments, SEO, and testing

## Technology Decisions

### 1. Next.js App Router with TypeScript

**Decision**: Use Next.js App Router (not Pages Router) with TypeScript strict mode

**Rationale**:
- **React Server Components**: Default server components reduce client bundle, improve performance
- **Streaming SSR**: Progressive rendering improves perceived performance on slow connections
- **Built-in SEO**: Metadata API, generateMetadata(), sitemap.ts, robots.ts simplify SEO implementation
- **Server Actions**: Form mutations without API routes reduce boilerplate
- **TypeScript**: Catches errors at compile time, provides IDE autocomplete, serves as living documentation

**Alternatives Considered**:
- **Next.js Pages Router**: Deprecated pattern, lacks RSC benefits, more client-side JavaScript
- **Remix**: Strong SSR but smaller ecosystem, less mature for SEO use cases
- **Astro + React**: Good for static sites but lacks dynamic capabilities needed for auth/dashboards

**Best Practices**:
- Server components by default; add 'use client' only for:
  - Interactive forms (JobPostingForm, RegistrationForm)
  - Client-side state (filters, modals)
  - Browser APIs (localStorage, window)
- Use Server Actions for mutations (job applications, profile updates)
- Implement loading.tsx and error.tsx for better UX
- Use generateStaticParams() for ISR job pages

**References**:
- [Next.js App Router Docs](https://nextjs.org/docs/app)
- [React Server Components](https://react.dev/blog/2023/03/22/react-labs-what-we-have-been-working-on-march-2023#react-server-components)

---

### 2. Rendering Strategies (SSG, ISR, SSR)

**Decision**: Use different rendering strategies based on page characteristics

**Strategy Mapping**:

| Page Type | Strategy | Rationale | Revalidation |
|-----------|----------|-----------|--------------|
| Homepage | SSG | Static content, high traffic, needs max performance | On-demand when featured jobs change |
| Job Listings | ISR | Semi-static, updates when jobs approved/expired | 60s or on-demand |
| Job Detail | ISR | Semi-static, needs SEO, updates when job edited | On-demand when job updated |
| About/Terms | SSG | Fully static | Manual rebuild on content change |
| Dashboard | SSR | User-specific, real-time data | N/A (always fresh) |
| Admin Panel | SSR | Role-restricted, real-time moderation | N/A (always fresh) |
| Employer Portal | SSR | User-specific job management | N/A (always fresh) |

**Implementation**:
```typescript
// ISR with 60s revalidation
export const revalidate = 60;

// ISR with on-demand revalidation
import { revalidatePath } from 'next/cache';
// After job approved: revalidatePath('/jobs')
// After job updated: revalidatePath(`/jobs/${jobId}`)

// SSG with generateStaticParams
export async function generateStaticParams() {
  const jobs = await getApprovedJobs();
  return jobs.map((job) => ({ id: job.id }));
}
```

**Rationale**:
- **SSG for static pages**: Homepage, About, Terms rarely change → build once, serve fast
- **ISR for job pages**: Jobs update frequently but not real-time → balance freshness and performance
- **SSR for auth pages**: User-specific data, sensitive info → always fresh, no caching
- **On-demand revalidation**: Trigger ISR updates immediately when jobs approved/edited for instant SEO indexing

**Best Practices**:
- Use `revalidateTag()` for granular cache invalidation
- Set Cache-Control headers for static assets: `public, max-age=31536000, immutable`
- Use `fetch()` with caching options: `cache: 'force-cache'` for SSG, `cache: 'no-store'` for SSR
- Implement stale-while-revalidate pattern for non-critical data

---

### 3. Supabase for Database and Storage

**Decision**: Use Supabase for PostgreSQL database, authentication, and file storage

**Rationale**:
- **Unified SDK**: One client handles database queries, auth, and file uploads → reduces complexity
- **Auto-generated Types**: `supabase gen types typescript` creates TypeScript types from schema → type safety
- **Row Level Security (RLS)**: Database-level access control → secure by default
- **Realtime**: Built-in WebSocket support for future features (live job updates, notifications)
- **Storage**: S3-compatible storage for resume PDFs with CDN, access controls, automatic thumbnails

**Database Schema Design**:
- Use UUIDs for primary keys (better for distributed systems, harder to enumerate)
- Enable RLS policies for every table (job_seekers can only see their own data, admins see all)
- Use `TIMESTAMPTZ` for all timestamps (proper timezone handling)
- Create indexes on frequently queried fields: `job.status`, `job.category`, `application.job_seeker_id`
- Use `JSONB` for flexible fields: `job_alert.filters`, `job.requirements`

**Alternatives Considered**:
- **Prisma + PostgreSQL**: More control but requires separate auth (next-auth), storage (S3), and more configuration
- **Firebase**: Simpler but NoSQL data model awkward for relational job/application data
- **PlanetScale**: Good MySQL but lacks file storage, would need S3 integration

**Best Practices**:
- Use Supabase client-side for public queries (job listings)
- Use Supabase server-side for mutations, sensitive queries (admin actions)
- Implement RLS policies for every table:
  ```sql
  -- Job seekers can only read their own profile
  CREATE POLICY "job_seekers_read_own" ON job_seekers
    FOR SELECT USING (auth.uid() = id);

  -- Only admins can approve jobs
  CREATE POLICY "admins_update_job_status" ON jobs
    FOR UPDATE USING (
      EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
    );
  ```
- Use Supabase Storage for resumes with access policies:
  - Public: company logos
  - Private: resume PDFs (only accessible by job seeker owner and admins)
- Enable Supabase Edge Functions for cron jobs (daily job alerts)

**References**:
- [Supabase Docs](https://supabase.com/docs)
- [Row Level Security Guide](https://supabase.com/docs/guides/auth/row-level-security)

---

### 4. Dodo Payments Integration

**Decision**: Integrate Dodo Payments for featured job monetization

**Integration Pattern**:
1. Employer submits job form, selects "Featured"
2. Backend creates pending job record (status: "Pending review")
3. Backend calls Dodo Payments API to create checkout session
4. Redirect employer to Dodo Payments hosted checkout
5. Dodo Payments webhook calls `/api/payments/webhook` on success
6. Webhook handler marks job as "Featured", sends confirmation email
7. Admin still must approve job before it goes live (status: "Approved")

**Webhook Security**:
```typescript
import { verifyDodoSignature } from '@/lib/payments/dodo';

export async function POST(req: Request) {
  const signature = req.headers.get('dodo-signature');
  const payload = await req.text();

  // Verify webhook authenticity
  if (!verifyDodoSignature(payload, signature)) {
    return new Response('Invalid signature', { status: 401 });
  }

  const event = JSON.parse(payload);

  if (event.type === 'checkout.completed') {
    await markJobAsFeatured(event.data.metadata.jobId);
  }

  return new Response('OK', { status: 200 });
}
```

**Alternatives Considered**:
- **Stripe**: More features but requires full Stripe integration, overkill for simple featured job payments
- **Polar**: Good for subscriptions, less ideal for one-time payments
- **PayPal**: Clunky API, poor developer experience

**Best Practices**:
- Always verify webhook signatures to prevent fake payment events
- Use idempotency keys to prevent duplicate payment processing
- Store payment transactions in database for audit trail
- Handle async webhooks: job may be approved before payment confirms → queue email after both complete
- Implement retry logic for failed webhooks
- Test with Dodo Payments sandbox environment

---

### 5. SEO Implementation

**Decision**: Comprehensive SEO with JSON-LD structured data, dynamic sitemaps, and Google Indexing API

**SEO Components**:

1. **Metadata API**:
```typescript
export async function generateMetadata({ params }): Promise<Metadata> {
  const job = await getJob(params.id);

  return {
    title: `${job.title} at ${job.company} | RemoteJobAI`,
    description: job.description.substring(0, 160),
    openGraph: {
      title: `${job.title} at ${job.company}`,
      description: job.description.substring(0, 160),
      images: [job.companyLogo || '/default-og.png'],
      url: `https://remotejobai.com/jobs/${job.id}`,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${job.title} at ${job.company}`,
      description: job.description.substring(0, 160),
    },
  };
}
```

2. **JSON-LD Structured Data for Google Jobs**:
```typescript
const jobPostingSchema = {
  '@context': 'https://schema.org',
  '@type': 'JobPosting',
  title: job.title,
  description: sanitizeHtml(job.description),
  datePosted: job.postedDate,
  validThrough: addDays(job.postedDate, 60),
  employmentType: job.employmentType, // FULL_TIME, PART_TIME, etc.
  hiringOrganization: {
    '@type': 'Organization',
    name: job.company,
    sameAs: job.companyWebsite,
  },
  jobLocation: job.remote ? {
    '@type': 'Place',
    address: { '@type': 'PostalAddress', addressCountry: 'US' },
  } : {
    '@type': 'Place',
    address: {
      '@type': 'PostalAddress',
      addressLocality: job.city,
      addressCountry: job.country,
    },
  },
  baseSalary: job.salaryMin && job.salaryMax ? {
    '@type': 'MonetaryAmount',
    currency: job.salaryCurrency,
    value: {
      '@type': 'QuantitativeValue',
      minValue: job.salaryMin,
      maxValue: job.salaryMax,
      unitText: 'YEAR',
    },
  } : undefined,
};
```

3. **Dynamic Sitemap**:
```typescript
// app/sitemap.ts
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const jobs = await getApprovedJobs();

  const jobUrls = jobs.map((job) => ({
    url: `https://remotejobai.com/jobs/${job.id}`,
    lastModified: job.updatedAt,
    changeFrequency: 'daily' as const,
    priority: 0.8,
  }));

  const staticUrls = [
    { url: 'https://remotejobai.com', lastModified: new Date(), changeFrequency: 'daily' as const, priority: 1.0 },
    { url: 'https://remotejobai.com/about', lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.5 },
  ];

  return [...staticUrls, ...jobUrls];
}
```

4. **Google Indexing API**:
```typescript
import { google } from 'googleapis';

async function notifyGoogle(url: string, type: 'URL_UPDATED' | 'URL_DELETED') {
  const auth = new google.auth.GoogleAuth({
    credentials: JSON.parse(process.env.GOOGLE_INDEXING_API_KEY),
    scopes: ['https://www.googleapis.com/auth/indexing'],
  });

  const indexing = google.indexing({ version: 'v3', auth });

  await indexing.urlNotifications.publish({
    requestBody: { url, type },
  });
}

// Call after job approved
await notifyGoogle(`https://remotejobai.com/jobs/${jobId}`, 'URL_UPDATED');
```

**Best Practices**:
- Generate robots.txt with `app/robots.ts` allowing all bots except scraping bots
- Use canonical URLs to avoid duplicate content issues
- Implement 301 redirects for changed job slugs
- Add `<link rel="alternate" hreflang="x-default">` for international SEO (future)
- Use proper HTML semantic tags: `<article>`, `<section>`, `<header>`, `<footer>`
- Optimize images: WebP format, lazy loading, `alt` tags for all images
- Set proper Cache-Control headers for static assets
- Monitor Google Search Console for indexing errors

**References**:
- [Google Jobs Structured Data](https://developers.google.com/search/docs/appearance/structured-data/job-posting)
- [Google Indexing API](https://developers.google.com/search/apis/indexing-api/v3/quickstart)

---

### 6. Testing Strategy

**Decision**: Vitest for unit tests, Playwright for integration/E2E tests, following TDD for critical paths

**Test Categories**:

| Test Type | Tool | Coverage | Examples |
|-----------|------|----------|----------|
| Unit | Vitest + React Testing Library | Utilities, validation, components | Zod schemas, date formatting, SEO utils |
| Integration | Playwright | API routes, server actions, auth flows | Job submission, registration, payments |
| E2E | Playwright | Critical user journeys | Job seeker flow (browse → register → apply), employer flow (post → pay) |

**TDD Workflow**:
1. Write failing test for acceptance criteria
2. Run test, verify failure
3. Implement minimal code to pass test
4. Refactor while keeping tests green
5. Commit with test + implementation together

**Example Test Structure**:
```typescript
// tests/unit/validation.test.ts
import { describe, it, expect } from 'vitest';
import { jobPostingSchema } from '@/lib/utils/validation';

describe('Job Posting Validation', () => {
  it('accepts valid job posting data', () => {
    const validJob = {
      title: 'AI Engineer',
      company: 'TechCorp',
      email: 'hr@techcorp.com',
      category: 'ai-role',
      location: { city: 'San Francisco', country: 'US', remote: true },
      employmentType: 'full-time',
      description: 'Build cool AI stuff',
      requirements: 'Python, ML experience',
    };

    expect(() => jobPostingSchema.parse(validJob)).not.toThrow();
  });

  it('rejects job posting with invalid email', () => {
    const invalidJob = { ...validJob, email: 'not-an-email' };
    expect(() => jobPostingSchema.parse(invalidJob)).toThrow();
  });
});

// tests/integration/auth.test.ts
import { test, expect } from '@playwright/test';

test.describe('Job Seeker Registration', () => {
  test('completes registration flow successfully', async ({ page }) => {
    await page.goto('/register');

    // Fill registration form
    await page.fill('input[name="firstName"]', 'John');
    await page.fill('input[name="lastName"]', 'Doe');
    await page.fill('input[name="email"]', 'john@example.com');
    await page.fill('input[name="password"]', 'SecurePass123!');
    await page.selectOption('select[name="country"]', 'US');
    await page.selectOption('select[name="yearsExperience"]', '3-5');
    await page.check('input[name="acceptTerms"]');

    // Submit and verify redirect to dashboard
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/dashboard');

    // Verify user is logged in
    await expect(page.locator('text=Welcome, John')).toBeVisible();
  });
});
```

**Best Practices**:
- Test user journeys, not implementation details
- Use fixtures for common test data (sample jobs, users)
- Mock external services (Dodo Payments, Resend) in integration tests
- Run E2E tests against production-like environment
- Implement visual regression testing for critical pages (future)
- Set up CI/CD to run tests on every PR
- Achieve 80%+ code coverage for business logic, 100% for auth/payments

**References**:
- [Vitest Docs](https://vitest.dev/)
- [Playwright Best Practices](https://playwright.dev/docs/best-practices)

---

### 7. Email Delivery

**Decision**: Use Resend for transactional emails (job alerts, application notifications, password resets)

**Rationale**:
- **Simple API**: Single endpoint for sending emails, no complex configuration
- **React Email**: Build email templates with React components
- **Deliverability**: High deliverability rates, automatic SPF/DKIM setup
- **Cost**: Free tier includes 3000 emails/month, affordable scaling
- **Developer Experience**: Better DX than SendGrid/AWS SES

**Email Templates**:
- Job alert summary (daily digest)
- Application confirmation (to job seeker)
- Application notification (to employer)
- Password reset
- Welcome email (on registration)
- Job approved notification (to employer)

**Implementation**:
```typescript
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendJobAlert(userId: string, jobs: Job[]) {
  await resend.emails.send({
    from: 'RemoteJobAI <alerts@remotejobai.com>',
    to: user.email,
    subject: `${jobs.length} new AI jobs matching your alert`,
    react: JobAlertEmail({ jobs, unsubscribeUrl }),
  });
}
```

**Alternatives Considered**:
- **SendGrid**: More features but complex setup, higher cost
- **AWS SES**: Cheapest but poor DX, requires managing bounces/complaints
- **Postmark**: Good but less modern than Resend

**Best Practices**:
- Use React Email for template consistency
- Include unsubscribe link in every job alert email
- Handle bounces and complaints to maintain sender reputation
- Rate limit emails to prevent spam (max 100 alerts/hour per user)
- Track email opens/clicks for analytics (future)

---

### 8. Middleware for Subdomain Routing

**Decision**: Use Next.js middleware to route requests based on subdomain

**Implementation**:
```typescript
// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone();
  const hostname = request.headers.get('host') || '';

  // Extract subdomain
  const subdomain = hostname.split('.')[0];

  // Route to appropriate app directory
  if (subdomain === 'employer') {
    url.pathname = `/_employer${url.pathname}`;
    return NextResponse.rewrite(url);
  }

  if (subdomain === 'admin') {
    url.pathname = `/_admin${url.pathname}`;
    return NextResponse.rewrite(url);
  }

  if (subdomain === 'dashboard' || subdomain === 'app') {
    url.pathname = `/_auth${url.pathname}`;
    return NextResponse.rewrite(url);
  }

  // Default to public site
  url.pathname = `/_public${url.pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
```

**Authentication Guards**:
```typescript
// Protect authenticated routes
if (url.pathname.startsWith('/_auth') || url.pathname.startsWith('/_admin')) {
  const token = request.cookies.get('supabase-auth-token');

  if (!token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // Check admin role for admin routes
  if (url.pathname.startsWith('/_admin')) {
    const user = await verifyToken(token);
    if (!user.isAdmin) {
      return NextResponse.redirect(new URL('/', request.url));
    }
  }
}
```

**Best Practices**:
- Cache middleware responses where possible
- Keep middleware logic minimal (heavy computation in routes)
- Use rewrite (not redirect) for subdomain routing to preserve URL
- Implement rate limiting in middleware for API routes
- Log suspicious activity (multiple failed auth attempts)

---

## Summary of Key Patterns

### Rendering Strategy Decision Tree
```
Is page public?
  ├─ Yes: Is content static?
  │   ├─ Yes: SSG (homepage, about, terms)
  │   └─ No: ISR with revalidation (job listings, job detail)
  └─ No: SSR (dashboard, admin, employer portal)
```

### Data Fetching Pattern
```typescript
// Server component (default)
async function JobList() {
  const jobs = await getJobs(); // Direct DB query
  return <div>{jobs.map(job => <JobCard key={job.id} job={job} />)}</div>;
}

// Client component (when needed)
'use client';
function JobFilters() {
  const [filters, setFilters] = useState({});
  // Use filters to update URL params, trigger ISR
}
```

### Form Submission Pattern
```typescript
// Use Server Actions for mutations
'use server';
export async function submitJobApplication(formData: FormData) {
  const jobId = formData.get('jobId');
  const userId = await getCurrentUser();

  await createApplication({ jobId, userId });
  await sendEmail({ to: employer.email, template: 'new-application' });

  revalidatePath('/dashboard/applications');
}
```

### Error Handling Pattern
```typescript
// error.tsx for route error boundaries
'use client';
export default function Error({ error, reset }) {
  return (
    <div>
      <h2>Something went wrong!</h2>
      <button onClick={reset}>Try again</button>
    </div>
  );
}
```

---

## Next Steps

Phase 1 will use this research to:
1. Design detailed database schema in data-model.md
2. Define API contracts for all endpoints in contracts/
3. Create quickstart.md with setup instructions for developers
4. Update agent context with technology choices
