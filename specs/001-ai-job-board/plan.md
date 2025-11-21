# Implementation Plan: AI Job Board Platform

**Branch**: `001-ai-job-board` | **Date**: 2025-01-21 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-ai-job-board/spec.md`

## Summary

Build a mobile-first AI job board platform with public job listings, employer job posting with payment integration, job seeker accounts with resume management, and comprehensive SEO optimization. The platform operates across three subdomains (public, employer, admin) with manual job review, job alerts for 10k+ users, and Google Jobs integration. Core value: Connect AI talent with curated job opportunities through a fast, searchable, user-friendly platform.

**Technical Approach**: Next.js App Router with TypeScript, Supabase for PostgreSQL database and file storage, Dodo Payments for featured job monetization, optimized rendering strategies (SSG for public listings, ISR for job details, SSR for authenticated pages), and comprehensive SEO with structured data and automated sitemap/indexing.

## Technical Context

**Language/Version**: TypeScript with Next.js App Router (React Server Components)
**Primary Dependencies**: Next.js, React, Supabase client, Dodo Payments SDK, Tailwind CSS, next-seo, Resend (transactional email)
**Storage**: Supabase PostgreSQL for relational data, Supabase Storage for resume PDFs
**Testing**: Vitest for unit tests, Playwright for integration/E2E tests, React Testing Library for component tests
**Target Platform**: Web (mobile-first responsive), deployed on Vercel
**Project Type**: Web application (single Next.js monorepo with multi-subdomain routing)
**Performance Goals**: Lighthouse 90+ on mobile/desktop, <2s homepage load on 4G, handle 1000 concurrent users, <100ms p95 for API routes
**Constraints**: SEO-first (SSG/ISR for public pages), mobile-first design, 10k+ job alert emails daily, 5MB max resume file size
**Scale/Scope**: 300+ AI jobs, 100+ AI training jobs, 10k+ job seeker accounts, admin panel for internal team

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### ✅ I. Version-Agnostic Dependencies
- **Status**: PASS
- **Compliance**: Will install Next.js, Supabase, Tailwind CSS, Dodo Payments SDK without specifying versions in documentation
- **Note**: package.json and lock files handle version pinning

### ✅ II. Next.js-First Architecture
- **Status**: PASS
- **Compliance**: Using Next.js App Router, server components by default, client components only for interactive forms/filters, API routes in app/api/, React Server Actions for mutations (job applications, profile updates)
- **Rendering Strategy**:
  - SSG: Homepage, About, Terms pages (static at build time)
  - ISR: Job listing pages, job detail pages (revalidate on-demand when jobs approved/updated)
  - SSR: Authenticated pages (dashboards, admin panel), employer portal

### ✅ III. TypeScript Type Safety
- **Status**: PASS
- **Compliance**: Full TypeScript coverage, strict mode enabled, no `any` types except Supabase edge cases (will document), type errors block commits
- **Type Strategy**: Supabase generates types from database schema, Zod for runtime validation, shared types in lib/types/

### ✅ IV. Minimal Dependencies
- **Status**: PASS with Justification
- **Core Dependencies** (justified):
  - **Supabase**: Provides auth, database, file storage in one SDK - avoids managing separate PostgreSQL client, auth library, S3 SDK
  - **Dodo Payments**: Required for featured job payments per spec
  - **Tailwind CSS**: Standard for rapid UI development, aligns with constitution preference
  - **Resend**: Simple transactional email API, lighter than SendGrid/AWS SES SDKs
  - **next-seo**: Simplifies meta tags, Open Graph, JSON-LD - avoids manual head management
  - **Zod**: Runtime validation for forms, ensures type safety at boundaries
  - **Playwright**: Required for integration testing per constitution v2.0.0

### ✅ V. User Story-Driven Development
- **Status**: PASS
- **Compliance**: Spec defines 7 user stories with priorities P1-P3, each independently testable
- **Implementation Order**: P1 stories (Browse Jobs, Job Seeker Registration, SEO) → P2 stories (Apply to Jobs, Employer Posting, Admin Management) → P3 stories (Save Jobs, Job Alerts)

### ✅ VI. Modular Code Organization
- **Status**: PASS
- **Compliance**: Files capped at 300 lines, feature-based organization (e.g., app/(public)/jobs/, app/(auth)/dashboard/), extract utilities to lib/, components to components/, server actions to separate files

### ✅ Testing Philosophy (Constitution v2.0.0)
- **Status**: PASS - Tests Required
- **Justification**: All user stories are P1/P2 major features requiring tests:
  - **US1 (P1)**: Browse Jobs - Integration tests for job listing, filtering, SEO structured data
  - **US2 (P1)**: Registration/Profile - Integration tests for auth flow, resume upload
  - **US3 (P2)**: Apply to Jobs - Integration tests for application submission, email notifications
  - **US4 (P3)**: Save Jobs/Alerts - Integration tests for saved jobs, alert creation (P3 = minor, tests optional but recommended)
  - **US5 (P2)**: Employer Posting - Integration tests for job submission, payment flow
  - **US6 (P2)**: Admin Management - Integration tests for approval workflow
  - **US7 (P1)**: SEO - Unit tests for structured data generation, integration tests for sitemap
- **Test Strategy**: TDD for critical paths (auth, payments, applications), write tests first, ensure failure, then implement
- **Coverage Goal**: 80%+ for business logic, 100% for payment/auth flows

## Project Structure

### Documentation (this feature)

```text
specs/001-ai-job-board/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output - Technology research and patterns
├── data-model.md        # Phase 1 output - Database schema and relationships
├── quickstart.md        # Phase 1 output - Developer setup guide
├── contracts/           # Phase 1 output - API contracts
│   ├── jobs-api.md      # Job listing, filtering, detail endpoints
│   ├── auth-api.md      # Registration, login, password reset
│   ├── applications-api.md  # Job application submission
│   ├── employer-api.md  # Job posting, payment webhooks
│   ├── admin-api.md     # Job approval, resume access
│   └── alerts-api.md    # Job alert CRUD, unsubscribe
└── tasks.md             # Phase 2 output (/speckit.tasks command)
```

### Source Code (repository root)

```text
app/
├── (public)/                 # Public site subdomain
│   ├── page.tsx             # Homepage (SSG)
│   ├── jobs/
│   │   ├── page.tsx         # Job list (ISR)
│   │   └── [id]/page.tsx    # Job detail (ISR)
│   ├── about/page.tsx       # About page (SSG)
│   └── terms/page.tsx       # Terms page (SSG)
├── (auth)/                   # Authenticated job seeker subdomain
│   ├── dashboard/page.tsx   # Job seeker dashboard (SSR)
│   ├── profile/page.tsx     # Profile edit (SSR)
│   ├── applications/page.tsx  # Applied jobs list (SSR)
│   └── alerts/page.tsx      # Job alerts management (SSR)
├── (employer)/               # Employer subdomain
│   ├── post-job/page.tsx    # Job posting form (SSR)
│   └── jobs/page.tsx        # Employer's posted jobs (SSR)
├── (admin)/                  # Admin subdomain
│   ├── dashboard/page.tsx   # Admin overview (SSR)
│   ├── jobs/page.tsx        # Job review queue (SSR)
│   ├── job-seekers/page.tsx  # Resume database (SSR)
│   └── logs/page.tsx        # API/payment logs (SSR)
├── api/
│   ├── auth/                 # Supabase auth handlers
│   ├── jobs/                 # Job CRUD endpoints
│   ├── applications/         # Application submission
│   ├── payments/             # Dodo Payments webhooks
│   ├── alerts/               # Job alert management
│   ├── seo/                  # Sitemap, robots.txt generation
│   └── cron/                 # Daily job alert cron
├── login/page.tsx            # Login page (SSR)
├── register/page.tsx         # Registration page (SSR)
├── sitemap.ts                # Dynamic sitemap generation
├── robots.ts                 # Robots.txt generation
└── layout.tsx                # Root layout with metadata

components/
├── jobs/
│   ├── JobCard.tsx           # Job listing card
│   ├── JobFilters.tsx        # Filter UI (client)
│   └── JobDetailView.tsx     # Job detail layout
├── forms/
│   ├── JobPostingForm.tsx    # Employer job form (client)
│   ├── RegistrationForm.tsx  # Job seeker registration (client)
│   └── ProfileForm.tsx       # Profile edit form (client)
├── dashboard/
│   ├── StatsCard.tsx         # Dashboard metric cards
│   └── ProfileCompleteness.tsx  # Progress bar
├── admin/
│   ├── JobReviewCard.tsx     # Admin job review UI
│   └── ResumeViewer.tsx      # Resume display/download
└── ui/                       # Reusable UI components
    ├── Button.tsx
    ├── Input.tsx
    ├── Select.tsx
    └── Modal.tsx

lib/
├── supabase/
│   ├── client.ts             # Supabase client init
│   ├── server.ts             # Server-side client
│   └── types.ts              # Generated types from DB
├── actions/
│   ├── auth-actions.ts       # Server actions for auth
│   ├── job-actions.ts        # Server actions for jobs
│   └── application-actions.ts  # Server actions for applications
├── utils/
│   ├── validation.ts         # Zod schemas
│   ├── date.ts               # Date formatting utilities
│   └── seo.ts                # SEO utilities (structured data, meta tags)
├── email/
│   ├── templates/            # Email HTML templates
│   └── send.ts               # Resend client wrapper
├── payments/
│   └── dodo.ts               # Dodo Payments SDK wrapper
└── types/
    ├── database.ts           # Supabase generated types
    ├── jobs.ts               # Job-related types
    └── users.ts              # User-related types

tests/
├── unit/
│   ├── utils.test.ts         # Utility function tests
│   └── validation.test.ts    # Zod schema tests
├── integration/
│   ├── jobs.test.ts          # Job listing/filtering
│   ├── auth.test.ts          # Registration/login flow
│   ├── applications.test.ts  # Job application flow
│   ├── payments.test.ts      # Payment integration
│   └── seo.test.ts           # Structured data validation
└── e2e/
    ├── job-seeker-flow.spec.ts  # End-to-end job seeker journey
    └── employer-flow.spec.ts     # End-to-end employer journey

public/
├── images/
│   └── placeholders/         # Default company logos
└── fonts/                    # Custom fonts if needed

supabase/
├── migrations/               # Database migration files
└── seed.sql                  # Initial seed data (test jobs)

.specify/
└── [existing speckit files]

middleware.ts                 # Subdomain routing, auth guards
next.config.js                # Next.js configuration
tailwind.config.js            # Tailwind configuration
tsconfig.json                 # TypeScript configuration
vitest.config.ts              # Vitest configuration
playwright.config.ts          # Playwright configuration
```

**Structure Decision**: Single Next.js monorepo with multi-subdomain routing via middleware. Route groups organize pages by subdomain: (public), (auth), (employer), (admin). Middleware handles subdomain detection and role-based access control. This approach aligns with Next.js App Router conventions, keeps codebase unified for shared components/lib, and simplifies deployment (single Vercel project with domain configuration).

## Complexity Tracking

> No constitution violations requiring justification.

All dependencies justified under Principle IV. Multi-subdomain architecture is standard Next.js pattern, not additional complexity. Testing requirements align with constitution v2.0.0 mandatory testing policy.
