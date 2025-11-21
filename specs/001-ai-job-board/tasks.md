# Tasks: AI Job Board Platform

**Input**: Design documents from `/specs/001-ai-job-board/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/api-contracts.md

**Tests**: Tests ARE REQUIRED per constitution v2.0.0 - all P1/P2 user stories require integration tests following TDD approach

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story?] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US7)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [X] T001 Create Next.js project structure per plan.md with app/, components/, lib/, tests/, supabase/ directories
- [X] T002 Initialize Next.js with TypeScript, configure tsconfig.json with strict mode enabled
- [X] T003 [P] Install core dependencies: Next.js, React, TypeScript, Tailwind CSS, Supabase client, Zod
- [X] T004 [P] Install testing dependencies: Vitest, Playwright, React Testing Library
- [X] T005 [P] Install additional dependencies: Resend, date-fns, next-seo
- [X] T006 Configure Tailwind CSS in tailwind.config.js with mobile-first breakpoints
- [X] T007 [P] Setup Vitest configuration in vitest.config.ts
- [X] T008 [P] Setup Playwright configuration in playwright.config.ts
- [X] T009 Create .env.local.example with all required environment variables per quickstart.md
- [X] T010 [P] Configure ESLint and TypeScript compiler in package.json scripts
- [X] T011 Setup Next.js configuration in next.config.js with domain configuration

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T012 Create Supabase project and copy credentials to .env.local
- [X] T013 Create database schema: job_seekers table in supabase/migrations/001_create_job_seekers.sql
- [X] T014 [P] Create database schema: employers table in supabase/migrations/002_create_employers.sql
- [X] T015 [P] Create database schema: admin_users table in supabase/migrations/003_create_admin_users.sql
- [X] T016 Create database schema: jobs table with all fields and constraints in supabase/migrations/004_create_jobs.sql
- [X] T017 [P] Create database schema: resumes table in supabase/migrations/005_create_resumes.sql
- [X] T018 [P] Create database schema: applications table in supabase/migrations/006_create_applications.sql
- [X] T019 [P] Create database schema: saved_jobs table in supabase/migrations/007_create_saved_jobs.sql
- [X] T020 [P] Create database schema: job_alerts table in supabase/migrations/008_create_job_alerts.sql
- [X] T021 [P] Create database schema: payment_transactions table in supabase/migrations/009_create_payment_transactions.sql
- [X] T022 [P] Create database schema: api_logs table in supabase/migrations/010_create_api_logs.sql
- [X] T023 Create all database indexes per data-model.md in supabase/migrations/011_create_indexes.sql
- [X] T024 Create database triggers for slug generation and valid_through in supabase/migrations/012_create_triggers.sql
- [X] T025 Setup Row Level Security policies for all tables in supabase/migrations/013_enable_rls.sql
- [X] T026 Create Supabase Storage bucket 'resumes' with private access and storage policies
- [X] T027 Run database migrations with npx supabase db push
- [X] T028 Generate TypeScript types from Supabase schema in lib/supabase/types.ts
- [X] T029 Create seed data for testing: admin user, test jobs, test job seeker in supabase/seed.sql
- [X] T030 [P] Implement Supabase client initialization in lib/supabase/client.ts
- [X] T031 [P] Implement Supabase server-side client in lib/supabase/server.ts
- [X] T032 Setup middleware for subdomain routing in middleware.ts per research.md patterns
- [X] T033 Add authentication guards to middleware for /dashboard, /admin routes
- [X] T034 Create root layout with metadata API in app/layout.tsx
- [X] T035 [P] Create base UI components: Button in components/ui/Button.tsx
- [X] T036 [P] Create base UI components: Input in components/ui/Input.tsx
- [X] T037 [P] Create base UI components: Select in components/ui/Select.tsx
- [X] T038 [P] Create base UI components: Modal in components/ui/Modal.tsx
- [X] T039 Implement error boundary in app/error.tsx
- [X] T040 Implement global loading state in app/loading.tsx
- [X] T041 [P] Setup Resend client wrapper in lib/email/send.ts
- [X] T042 [P] Create Dodo Payments SDK wrapper in lib/payments/dodo.ts
- [X] T043 Create Zod validation schemas in lib/utils/validation.ts for job posting, registration
- [X] T044 [P] Create date formatting utilities in lib/utils/date.ts
- [X] T045 [P] Create SEO utilities for structured data generation in lib/utils/seo.ts

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 7 - SEO and Search Engine Discovery (Priority: P1) 🎯 MVP FOUNDATION

**Goal**: Ensure job listings are optimized for search engine discovery with proper meta tags, structured data, sitemaps, automatic indexing, and performance optimization

**Why First**: SEO must be built in from the start - retrofitting is much harder. This provides the foundation for User Story 1 (Browse Jobs).

**Independent Test**: Verify job detail pages have complete meta tags (title, description, canonical, Open Graph, Twitter cards), JSON-LD JobPosting schema with all required fields, sitemap.xml generates correctly, and Lighthouse performance scores are 90+

### Tests for User Story 7 ⚠️ TDD REQUIRED

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [X] T046 [P] [US7] Unit test for JSON-LD schema generation in tests/unit/seo.test.ts
- [X] T047 [P] [US7] Integration test for sitemap generation in tests/integration/seo.test.ts
- [X] T048 [P] [US7] Integration test for meta tags on job detail page in tests/integration/seo-meta.test.ts
- [X] T049 [P] [US7] Integration test for Google Indexing API call in tests/integration/google-indexing.test.ts

### Implementation for User Story 7

- [X] T050 [P] [US7] Implement generateJobPostingSchema function in lib/utils/seo.ts
- [X] T051 [P] [US7] Implement sanitizeHtmlForSchema function in lib/utils/seo.ts
- [X] T052 [P] [US7] Implement generateMetaTags function in lib/utils/seo.ts
- [X] T053 [US7] Create dynamic sitemap.ts in app/sitemap.ts with job URLs
- [X] T054 [US7] Create robots.ts in app/robots.ts allowing search engine crawlers
- [X] T055 [US7] Setup Google Indexing API client in lib/seo/google-indexing.ts
- [X] T056 [US7] Implement notifyGoogleIndexing function for URL updates in lib/seo/google-indexing.ts
- [X] T057 [US7] Create API route POST /api/seo/notify-google in app/api/seo/notify-google/route.ts
- [X] T058 [US7] Create API log helper function in lib/utils/api-logs.ts
- [X] T059 [P] [US7] Configure image optimization in next.config.js
- [X] T060 [P] [US7] Setup HTTP caching headers for static assets in next.config.js

**Checkpoint**: SEO foundation complete - job pages will have proper structured data when created

---

## Phase 4: User Story 1 - Browse and View AI Jobs (Priority: P1) 🎯 MVP CORE

**Goal**: Job seekers can discover and browse AI job opportunities without registration, seeing curated listings with clear job details and the ability to filter by basic criteria

**Independent Test**: Visit the homepage, view the job list sections (AI jobs and AI Training jobs), filter jobs by remote/type, click on a job to see full details, and verify all job information displays correctly with proper structured data

### Tests for User Story 1 ⚠️ TDD REQUIRED

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [ ] T061 [P] [US1] Integration test for homepage job listings display in tests/integration/jobs.test.ts
- [ ] T062 [P] [US1] Integration test for job filtering (remote, type) in tests/integration/job-filters.test.ts
- [ ] T063 [P] [US1] Integration test for job detail page rendering in tests/integration/job-detail.test.ts
- [ ] T064 [P] [US1] Integration test for featured jobs display in tests/integration/featured-jobs.test.ts

### Implementation for User Story 1

- [ ] T065 [P] [US1] Create getApprovedJobs server function in lib/actions/job-actions.ts
- [ ] T066 [P] [US1] Create getJobById server function in lib/actions/job-actions.ts
- [ ] T067 [P] [US1] Create getFeaturedJobs server function in lib/actions/job-actions.ts
- [ ] T068 [P] [US1] Create JobCard component in components/jobs/JobCard.tsx
- [ ] T069 [P] [US1] Create JobFilters client component in components/jobs/JobFilters.tsx
- [ ] T070 [P] [US1] Create JobDetailView component in components/jobs/JobDetailView.tsx
- [ ] T071 [US1] Create homepage in app/(public)/page.tsx with SSG, hero section, job lists
- [ ] T072 [US1] Create job listing page in app/(public)/jobs/page.tsx with ISR (60s revalidation)
- [ ] T073 [US1] Create job detail page in app/(public)/jobs/[id]/page.tsx with ISR and generateMetadata
- [ ] T074 [US1] Add JSON-LD structured data to job detail page
- [ ] T075 [US1] Implement generateStaticParams for job pages in app/(public)/jobs/[id]/page.tsx
- [ ] T076 [US1] Create GET /api/jobs endpoint in app/api/jobs/route.ts with filtering
- [ ] T077 [US1] Create GET /api/jobs/:id endpoint in app/api/jobs/[id]/route.ts
- [ ] T078 [P] [US1] Create About page in app/(public)/about/page.tsx with SSG
- [ ] T079 [P] [US1] Create Terms page in app/(public)/terms/page.tsx with SSG

**Checkpoint**: Users can browse and view jobs with proper SEO - MVP core functionality complete

---

## Phase 5: User Story 2 - Job Seeker Registration and Profile (Priority: P1) 🎯 MVP AUTH

**Goal**: Job seekers can create an account, build a profile with their skills and experience, upload a resume, and manage their job search activities

**Independent Test**: Complete the registration form with all required fields, log in, edit profile information including skills and links, upload a PDF resume, and verify profile completeness indicator updates correctly

### Tests for User Story 2 ⚠️ TDD REQUIRED

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [ ] T080 [P] [US2] Integration test for registration flow in tests/integration/auth.test.ts
- [ ] T081 [P] [US2] Integration test for login flow in tests/integration/auth-login.test.ts
- [ ] T082 [P] [US2] Integration test for profile editing in tests/integration/profile.test.ts
- [ ] T083 [P] [US2] Integration test for resume upload in tests/integration/resume.test.ts
- [ ] T084 [P] [US2] Unit test for registration validation schema in tests/unit/validation.test.ts

### Implementation for User Story 2

- [ ] T085 [P] [US2] Create registerUser server action in lib/actions/auth-actions.ts
- [ ] T086 [P] [US2] Create loginUser server action in lib/actions/auth-actions.ts
- [ ] T087 [P] [US2] Create updateProfile server action in lib/actions/auth-actions.ts
- [ ] T088 [P] [US2] Create uploadResume server action in lib/actions/auth-actions.ts
- [ ] T089 [P] [US2] Create RegistrationForm client component in components/forms/RegistrationForm.tsx
- [ ] T090 [P] [US2] Create ProfileForm client component in components/forms/ProfileForm.tsx
- [ ] T091 [P] [US2] Create ProfileCompleteness component in components/dashboard/ProfileCompleteness.tsx
- [ ] T092 [P] [US2] Create StatsCard component in components/dashboard/StatsCard.tsx
- [ ] T093 [US2] Create registration page in app/register/page.tsx with SSR
- [ ] T094 [US2] Create login page in app/login/page.tsx with SSR
- [ ] T095 [US2] Create job seeker dashboard in app/(auth)/dashboard/page.tsx with SSR
- [ ] T096 [US2] Create profile edit page in app/(auth)/profile/page.tsx with SSR
- [ ] T097 [US2] Create POST /api/auth/register endpoint in app/api/auth/register/route.ts
- [ ] T098 [US2] Create POST /api/auth/login endpoint in app/api/auth/login/route.ts
- [ ] T099 [US2] Create POST /api/auth/password-reset endpoint in app/api/auth/password-reset/route.ts
- [ ] T100 [US2] Create POST /api/resumes/upload endpoint in app/api/resumes/upload/route.ts
- [ ] T101 [US2] Create GET /api/resumes/download endpoint in app/api/resumes/download/route.ts
- [ ] T102 [P] [US2] Create email template for welcome email in lib/email/templates/welcome.tsx
- [ ] T103 [P] [US2] Create email template for password reset in lib/email/templates/password-reset.tsx

**Checkpoint**: Job seekers can register, login, and manage profiles - MVP auth complete

---

## Phase 6: User Story 3 - Apply to Jobs (Priority: P2)

**Goal**: Job seekers can apply to jobs either by redirecting to external application URLs or by submitting their uploaded resume directly through the platform, with all applications tracked

**Independent Test**: Log in with a complete profile and resume, apply to a job with external URL (verify redirect and click tracking), apply to a job with internal application (verify application record creation and employer email notification), and attempt to apply without a resume (verify upload prompt)

### Tests for User Story 3 ⚠️ TDD REQUIRED

- [ ] T104 [P] [US3] Integration test for external job application in tests/integration/applications.test.ts
- [ ] T105 [P] [US3] Integration test for internal job application in tests/integration/applications-internal.test.ts
- [ ] T106 [P] [US3] Integration test for application without resume in tests/integration/applications-no-resume.test.ts
- [ ] T107 [P] [US3] Integration test for duplicate application prevention in tests/integration/applications-duplicate.test.ts

### Implementation for User Story 3

- [ ] T108 [P] [US3] Create applyToJob server action in lib/actions/application-actions.ts
- [ ] T109 [P] [US3] Create getUserApplications server function in lib/actions/application-actions.ts
- [ ] T110 [P] [US3] Create trackExternalClick server function in lib/actions/application-actions.ts
- [ ] T111 [US3] Create POST /api/applications endpoint in app/api/applications/route.ts
- [ ] T112 [US3] Create GET /api/applications endpoint in app/api/applications/route.ts
- [ ] T113 [US3] Update JobDetailView to add Apply button logic in components/jobs/JobDetailView.tsx
- [ ] T114 [US3] Create applications page in app/(auth)/applications/page.tsx with SSR
- [ ] T115 [P] [US3] Create email template for application confirmation in lib/email/templates/application-confirmation.tsx
- [ ] T116 [P] [US3] Create email template for employer notification in lib/email/templates/application-notification.tsx
- [ ] T117 [US3] Add login/signup popup modal for non-authenticated users
- [ ] T118 [US3] Implement duplicate application check in applyToJob action

**Checkpoint**: Job seekers can apply to jobs and track applications

---

## Phase 7: User Story 5 - Employer Job Posting (Priority: P2)

**Goal**: Employers can post job openings by filling out a comprehensive form with company and job details, choosing between standard (free) or featured (paid) listings, with all jobs requiring admin approval before going live

**Independent Test**: Click "Post a job" button, complete the employer form with company info and job details, select standard posting, accept legal checkboxes, submit the form, and verify job status is "Pending review" and visible in admin dashboard

### Tests for User Story 5 ⚠️ TDD REQUIRED

- [ ] T119 [P] [US5] Integration test for job posting form submission in tests/integration/employer.test.ts
- [ ] T120 [P] [US5] Integration test for featured job payment flow in tests/integration/payments.test.ts
- [ ] T121 [P] [US5] Integration test for payment webhook handling in tests/integration/payment-webhook.test.ts
- [ ] T122 [P] [US5] Unit test for job posting validation in tests/unit/validation-jobs.test.ts

### Implementation for User Story 5

- [ ] T123 [P] [US5] Create submitJobPosting server action in lib/actions/job-actions.ts
- [ ] T124 [P] [US5] Create createCheckoutSession function in lib/payments/dodo.ts
- [ ] T125 [P] [US5] Create verifyDodoSignature function in lib/payments/dodo.ts
- [ ] T126 [P] [US5] Create JobPostingForm client component in components/forms/JobPostingForm.tsx
- [ ] T127 [US5] Create employer job posting page in app/(employer)/post-job/page.tsx with SSR
- [ ] T128 [US5] Create employer jobs list page in app/(employer)/jobs/page.tsx with SSR
- [ ] T129 [US5] Create POST /api/jobs endpoint in app/api/jobs/route.ts
- [ ] T130 [US5] Create POST /api/payments/webhook endpoint in app/api/payments/webhook/route.ts
- [ ] T131 [US5] Implement payment webhook handler with signature verification
- [ ] T132 [US5] Create markJobAsFeatured function in lib/actions/job-actions.ts
- [ ] T133 [P] [US5] Create email template for job submission confirmation in lib/email/templates/job-submitted.tsx
- [ ] T134 [P] [US5] Create email template for payment confirmation in lib/email/templates/payment-confirmed.tsx
- [ ] T135 [US5] Add T&C acceptance tracking with IP logging
- [ ] T136 [US5] Implement payment retry and downgrade logic

**Checkpoint**: Employers can post jobs with payment integration

---

## Phase 8: User Story 6 - Admin Job Review and Management (Priority: P2)

**Goal**: Internal admin team can review pending job submissions, approve or reject them, manage job status (archive/feature), view employer and job seeker data, monitor job alerts, and track system logs

**Independent Test**: Log into admin panel with internal credentials, view pending jobs list, approve a job (verify it goes live), reject a job (verify it never appears publicly), mark/unmark jobs as featured, view employer accounts and job seeker profiles with resumes, check job alert counts, and review API call and payment transaction logs

### Tests for User Story 6 ⚠️ TDD REQUIRED

- [ ] T137 [P] [US6] Integration test for admin login and auth in tests/integration/admin-auth.test.ts
- [ ] T138 [P] [US6] Integration test for job approval workflow in tests/integration/admin-jobs.test.ts
- [ ] T139 [P] [US6] Integration test for job seeker resume viewing in tests/integration/admin-resumes.test.ts
- [ ] T140 [P] [US6] Integration test for admin logs viewing in tests/integration/admin-logs.test.ts

### Implementation for User Story 6

- [ ] T141 [P] [US6] Create updateJobStatus server action in lib/actions/job-actions.ts
- [ ] T142 [P] [US6] Create getJobSeekers server function in lib/actions/admin-actions.ts
- [ ] T143 [P] [US6] Create getApiLogs server function in lib/actions/admin-actions.ts
- [ ] T144 [P] [US6] Create JobReviewCard component in components/admin/JobReviewCard.tsx
- [ ] T145 [P] [US6] Create ResumeViewer component in components/admin/ResumeViewer.tsx
- [ ] T146 [US6] Create admin dashboard in app/(admin)/dashboard/page.tsx with SSR
- [ ] T147 [US6] Create admin jobs page in app/(admin)/jobs/page.tsx with SSR
- [ ] T148 [US6] Create admin job seekers page in app/(admin)/job-seekers/page.tsx with SSR
- [ ] T149 [US6] Create admin logs page in app/(admin)/logs/page.tsx with SSR
- [ ] T150 [US6] Create PATCH /api/admin/jobs/:id/status endpoint in app/api/admin/jobs/[id]/status/route.ts
- [ ] T151 [US6] Create GET /api/admin/jobs endpoint in app/api/admin/jobs/route.ts
- [ ] T152 [US6] Create GET /api/admin/job-seekers endpoint in app/api/admin/job-seekers/route.ts
- [ ] T153 [US6] Create GET /api/admin/logs endpoint in app/api/admin/logs/route.ts
- [ ] T154 [US6] Implement on-demand revalidation after job approval in updateJobStatus
- [ ] T155 [US6] Trigger Google Indexing API call after job status changes
- [ ] T156 [P] [US6] Create email template for job approval notification in lib/email/templates/job-approved.tsx
- [ ] T157 [P] [US6] Create email template for job rejection notification in lib/email/templates/job-rejected.tsx

**Checkpoint**: Admin panel functional for job review and management

---

## Phase 9: User Story 4 - Save Jobs and Create Job Alerts (Priority: P3)

**Goal**: Job seekers can save interesting jobs for later review and create customized job alerts with filters to receive daily email summaries of matching new jobs

**Independent Test**: Log in, save multiple jobs and verify they appear in saved jobs list, create a job alert with filters (role keyword, remote toggle, location, job type), verify the alert appears in dashboard, and confirm unsubscribe functionality works

### Implementation for User Story 4 (Tests optional for P3)

- [ ] T158 [P] [US4] Create saveJob server action in lib/actions/saved-jobs-actions.ts
- [ ] T159 [P] [US4] Create unsaveJob server action in lib/actions/saved-jobs-actions.ts
- [ ] T160 [P] [US4] Create createJobAlert server action in lib/actions/alert-actions.ts
- [ ] T161 [P] [US4] Create deleteJobAlert server action in lib/actions/alert-actions.ts
- [ ] T162 [P] [US4] Create processJobAlerts cron function in lib/cron/job-alerts.ts
- [ ] T163 [US4] Create saved jobs page in app/(auth)/saved-jobs/page.tsx with SSR (if not in dashboard)
- [ ] T164 [US4] Create job alerts page in app/(auth)/alerts/page.tsx with SSR
- [ ] T165 [US4] Create POST /api/saved-jobs endpoint in app/api/saved-jobs/route.ts
- [ ] T166 [US4] Create GET /api/saved-jobs endpoint in app/api/saved-jobs/route.ts
- [ ] T167 [US4] Create DELETE /api/saved-jobs/:id endpoint in app/api/saved-jobs/[id]/route.ts
- [ ] T168 [US4] Create POST /api/alerts endpoint in app/api/alerts/route.ts
- [ ] T169 [US4] Create GET /api/alerts endpoint in app/api/alerts/route.ts
- [ ] T170 [US4] Create DELETE /api/alerts/:id endpoint in app/api/alerts/[id]/route.ts
- [ ] T171 [US4] Create GET /api/alerts/unsubscribe/:token endpoint in app/api/alerts/unsubscribe/[token]/route.ts
- [ ] T172 [US4] Create POST /api/cron/job-alerts endpoint in app/api/cron/job-alerts/route.ts
- [ ] T173 [US4] Implement daily batch processing logic for 10k+ alerts
- [ ] T174 [P] [US4] Create email template for job alert summary in lib/email/templates/job-alert.tsx
- [ ] T175 [US4] Add save job button to JobCard and JobDetailView components
- [ ] T176 [US4] Implement unsubscribe token generation and verification

**Checkpoint**: Job seekers can save jobs and receive personalized job alerts

---

## Phase 10: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T177 [P] Add loading.tsx for all route groups
- [ ] T178 [P] Add error.tsx for all route groups
- [ ] T179 [P] Implement rate limiting middleware for API routes
- [ ] T180 [P] Add API request logging for all endpoints
- [ ] T181 [P] Create 404 not-found.tsx pages
- [ ] T182 [P] Implement 301 redirects for changed job slugs
- [ ] T183 [P] Add security headers in next.config.js
- [ ] T184 [P] Implement HTML sanitization for user input
- [ ] T185 Setup Vercel deployment configuration
- [ ] T186 Configure custom domains for subdomains in Vercel
- [ ] T187 Setup environment variables in Vercel
- [ ] T188 [P] Create README.md with setup instructions
- [ ] T189 [P] Add inline code documentation for complex functions
- [ ] T190 Run full test suite and ensure 80%+ coverage
- [ ] T191 Run Lighthouse performance audit and achieve 90+ scores
- [ ] T192 Validate all user stories independently
- [ ] T193 Run quickstart.md validation end-to-end

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Story 7 - SEO (Phase 3)**: Depends on Foundational - Provides SEO foundation for US1
- **User Story 1 - Browse Jobs (Phase 4)**: Depends on Foundational + US7 - Core MVP functionality
- **User Story 2 - Registration (Phase 5)**: Depends on Foundational - Can run in parallel with US1
- **User Story 3 - Apply (Phase 6)**: Depends on US1 + US2 being complete
- **User Story 5 - Employer Posting (Phase 7)**: Depends on Foundational + US7 - Can run in parallel with US1/US2
- **User Story 6 - Admin (Phase 8)**: Depends on US5 - Needs jobs to review
- **User Story 4 - Saved Jobs/Alerts (Phase 9)**: Depends on US1 + US2 - Enhancement feature
- **Polish (Phase 10)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 7 (SEO - P1)**: Foundation for all public pages - No dependencies on other stories
- **User Story 1 (Browse - P1)**: Depends on US7 for SEO - Can proceed immediately after foundational
- **User Story 2 (Registration - P1)**: Independent - Can start after foundational
- **User Story 3 (Apply - P2)**: Requires US1 (jobs to apply to) + US2 (user accounts and resumes)
- **User Story 5 (Employer - P2)**: Independent after foundational + US7 for SEO
- **User Story 6 (Admin - P2)**: Requires US5 (jobs to review)
- **User Story 4 (Saved/Alerts - P3)**: Requires US1 (jobs to save) + US2 (user accounts)

### Within Each User Story

- Tests MUST be written and FAIL before implementation (TDD for P1/P2)
- Database migrations before server actions
- Server actions before API routes
- Server actions before client components
- Components before pages
- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

**Phase 1 - Setup**: All tasks can run in parallel

**Phase 2 - Foundational**: Groups that can run in parallel:
- Database tables (T013-T022) can be created in parallel
- Indexes, triggers, RLS (T023-T025) must run after tables
- UI components (T035-T038) can run in parallel
- Utilities (T041-T045) can run in parallel

**Phase 3 - US7 (SEO)**:
- Tests (T046-T049) can run in parallel
- SEO utilities (T050-T052) can run in parallel
- Config files (T059-T060) can run in parallel

**Phase 4 - US1 (Browse Jobs)**:
- Tests (T061-T064) can run in parallel
- Server functions (T065-T067) can run in parallel
- Components (T068-T070) can run in parallel
- Static pages (T078-T079) can run in parallel

**Phase 5 - US2 (Registration)**:
- Tests (T080-T084) can run in parallel
- Server actions (T085-T088) can run in parallel
- Forms (T089-T090) can run in parallel
- Dashboard components (T091-T092) can run in parallel
- Email templates (T102-T103) can run in parallel

**After Foundational Phase Complete**:
- User Story 7 and User Story 2 can start in parallel
- User Story 1 can start after User Story 7 (SEO foundation)
- User Story 5 can start in parallel with User Stories 1-2

---

## Parallel Example: User Story 1 (Browse Jobs)

```bash
# Launch all tests for User Story 1 together:
Task: "Integration test for homepage job listings display in tests/integration/jobs.test.ts"
Task: "Integration test for job filtering (remote, type) in tests/integration/job-filters.test.ts"
Task: "Integration test for job detail page rendering in tests/integration/job-detail.test.ts"
Task: "Integration test for featured jobs display in tests/integration/featured-jobs.test.ts"

# Launch all server functions together:
Task: "Create getApprovedJobs server function in lib/actions/job-actions.ts"
Task: "Create getJobById server function in lib/actions/job-actions.ts"
Task: "Create getFeaturedJobs server function in lib/actions/job-actions.ts"

# Launch all components together:
Task: "Create JobCard component in components/jobs/JobCard.tsx"
Task: "Create JobFilters client component in components/jobs/JobFilters.tsx"
Task: "Create JobDetailView component in components/jobs/JobDetailView.tsx"
```

---

## Implementation Strategy

### MVP First (User Stories 7, 1, 2 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 7 (SEO Foundation)
4. Complete Phase 4: User Story 1 (Browse Jobs)
5. Complete Phase 5: User Story 2 (Registration)
6. **STOP and VALIDATE**: Test all three stories independently
7. Deploy to staging and validate with real users

This MVP delivers:
- ✅ Public job browsing with SEO optimization
- ✅ User registration and profile management
- ✅ Resume upload capability
- ✅ Google Jobs integration
- ✅ Mobile-first responsive design
- ✅ 90+ Lighthouse performance scores

### Incremental Delivery After MVP

1. **Release 1 (MVP)**: Browse + Register + SEO → Validate organic traffic
2. **Release 2**: Add User Story 3 (Apply to Jobs) → Enable job applications
3. **Release 3**: Add User Story 5 (Employer Posting) → Enable employer submissions
4. **Release 4**: Add User Story 6 (Admin Panel) → Enable job moderation
5. **Release 5**: Add User Story 4 (Saved Jobs/Alerts) → Enhance engagement

### Parallel Team Strategy

With multiple developers after Foundational phase:

**Week 1-2**:
- Developer A: User Story 7 (SEO Foundation)
- Developer B: User Story 2 (Registration) - can start immediately
- Developer C: Database migrations and foundational work

**Week 3-4**:
- Developer A: User Story 1 (Browse Jobs) - starts after US7 complete
- Developer B: User Story 5 (Employer Posting)
- Developer C: User Story 3 (Apply) - starts after US1/US2 complete

**Week 5**:
- Developer A: User Story 6 (Admin)
- Developer B: User Story 4 (Saved Jobs/Alerts)
- Developer C: Polish and testing

---

## Notes

- **[P]** tasks = different files, no dependencies, can run in parallel
- **[Story]** label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- **TDD Required**: Write tests first for P1/P2 user stories, verify they fail, then implement
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Use on-demand revalidation after job status changes for instant SEO updates
- Implement proper error handling and loading states for all pages
- Follow mobile-first design principles throughout implementation
