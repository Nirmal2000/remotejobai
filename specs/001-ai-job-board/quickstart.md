# Developer Quickstart: AI Job Board Platform

**Feature**: 001-ai-job-board
**Date**: 2025-01-21
**Setup Time**: ~30 minutes

## Prerequisites

- Node.js (Latest LTS version)
- npm or pnpm
- Git
- Supabase account
- Dodo Payments account (sandbox mode for development)
- Google Cloud account (for Indexing API)
- Resend account (free tier sufficient for development)

---

## 1. Clone and Install

```bash
# Clone repository
git clone <repository_url>
cd remotejobai

# Checkout feature branch
git checkout 001-ai-job-board

# Install dependencies (no version numbers per constitution)
npm install next react react-dom typescript tailwindcss
npm install @supabase/supabase-js @supabase/auth-helpers-nextjs
npm install zod react-hook-form @hookform/resolvers
npm install resend date-fns
npm install -D vitest playwright @testing-library/react @testing-library/jest-dom
npm install -D @types/node @types/react @types/react-dom
```

---

## 2. Environment Setup

Create `.env.local` file in project root:

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://<your-project>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-anon-key>
SUPABASE_SERVICE_ROLE_KEY=<your-service-role-key>

# Dodo Payments
DODO_PAYMENTS_API_KEY=<your-api-key>
DODO_PAYMENTS_WEBHOOK_SECRET=<your-webhook-secret>
NEXT_PUBLIC_DODO_PAYMENTS_PUBLIC_KEY=<your-public-key>

# Google Indexing API
GOOGLE_INDEXING_API_KEY=<service-account-json>

# Resend
RESEND_API_KEY=<your-resend-api-key>

# App URLs
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_EMPLOYER_SITE_URL=http://employer.localhost:3000
NEXT_PUBLIC_ADMIN_SITE_URL=http://admin.localhost:3000

# Cron Secret (for triggering scheduled jobs)
CRON_SECRET=<generate-random-string>
```

---

## 3. Supabase Setup

### 3.1 Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Create new project
3. Copy project URL and anon key to `.env.local`
4. Copy service role key (Settings → API) to `.env.local`

### 3.2 Run Database Migrations

```bash
# Install Supabase CLI
npm install -D supabase

# Login to Supabase
npx supabase login

# Link to your project
npx supabase link --project-ref <your-project-ref>

# Run migrations
npx supabase db push

# Generate TypeScript types
npx supabase gen types typescript --project-id <your-project-id> > lib/supabase/types.ts
```

### 3.3 Create Database Tables

Run the SQL from `specs/001-ai-job-board/data-model.md` in Supabase SQL editor:

1. Go to SQL Editor in Supabase dashboard
2. Create new query
3. Copy all CREATE TABLE statements from data-model.md
4. Execute query
5. Verify tables created in Table Editor

### 3.4 Set Up Row Level Security (RLS)

Run all RLS policy statements from data-model.md:

```sql
-- Enable RLS on all tables
ALTER TABLE job_seekers ENABLE ROW LEVEL SECURITY;
ALTER TABLE resumes ENABLE ROW LEVEL SECURITY;
ALTER TABLE employers ENABLE ROW LEVEL SECURITY;
ALTER TABLE jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE job_alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE payment_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE api_logs ENABLE ROW LEVEL SECURITY;

-- Then create all policies from data-model.md
```

### 3.5 Configure Supabase Storage

Create storage bucket for resumes:

1. Go to Storage in Supabase dashboard
2. Create new bucket: `resumes`
3. Set bucket to **private** (not public)
4. Add storage policy:

```sql
-- Allow authenticated users to upload their own resumes
CREATE POLICY "Users can upload own resume" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'resumes' AND
    auth.uid()::text = (storage.foldername(name))[1]
  );

-- Allow users to read their own resumes
CREATE POLICY "Users can read own resume" ON storage.objects
  FOR SELECT USING (
    bucket_id = 'resumes' AND
    auth.uid()::text = (storage.foldername(name))[1]
  );

-- Allow admins to read all resumes
CREATE POLICY "Admins can read all resumes" ON storage.objects
  FOR SELECT USING (
    bucket_id = 'resumes' AND
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );
```

### 3.6 Seed Test Data

Run seed SQL from data-model.md to create:
- Test admin user
- Test job seeker
- Test employer
- Sample jobs

---

## 4. Dodo Payments Setup

### 4.1 Create Dodo Payments Account

1. Sign up at [dodopayments.com](https://dodopayments.com)
2. Switch to **Sandbox mode** for development
3. Go to Settings → API Keys
4. Copy API key, webhook secret, and public key to `.env.local`

### 4.2 Configure Webhook Endpoint

1. In Dodo Payments dashboard, go to Webhooks
2. Add endpoint: `http://localhost:3000/api/payments/webhook`
3. Select event: `checkout.completed`
4. Copy webhook secret to `.env.local`

For local testing with webhooks:
```bash
# Install ngrok for webhook testing
npm install -D ngrok

# Start ngrok tunnel
npx ngrok http 3000

# Update Dodo Payments webhook URL to ngrok URL
```

---

## 5. Google Indexing API Setup

### 5.1 Create Service Account

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create new project
3. Enable Google Indexing API
4. Create service account with Indexing API permission
5. Download JSON key file
6. Copy JSON content (as single line) to `GOOGLE_INDEXING_API_KEY` in `.env.local`

### 5.2 Verify Domain Ownership

1. Go to [Google Search Console](https://search.google.com/search-console)
2. Add property for your domain
3. Verify ownership via DNS or HTML file
4. Add service account email as owner in Search Console

---

## 6. Resend Setup

1. Sign up at [resend.com](https://resend.com)
2. Create API key
3. Copy API key to `.env.local`
4. For development, use sandbox mode (emails won't actually send)

---

## 7. Run Development Server

```bash
# Start Next.js development server
npm run dev

# Server runs on http://localhost:3000
```

### Test Subdomains Locally

Add to `/etc/hosts` (macOS/Linux) or `C:\Windows\System32\drivers\etc\hosts` (Windows):

```
127.0.0.1 employer.localhost
127.0.0.1 admin.localhost
127.0.0.1 dashboard.localhost
```

Now you can access:
- Public site: `http://localhost:3000`
- Employer portal: `http://employer.localhost:3000`
- Admin panel: `http://admin.localhost:3000`
- Job seeker dashboard: `http://dashboard.localhost:3000`

---

## 8. Run Tests

```bash
# Run unit tests
npm run test

# Run unit tests in watch mode
npm run test:watch

# Run integration tests (requires dev server running)
npm run test:integration

# Run E2E tests (requires dev server running)
npm run test:e2e

# Run all tests with coverage
npm run test:coverage
```

---

## 9. Database Migrations Workflow

### Create New Migration

```bash
# Generate migration file
npx supabase migration new <migration_name>

# Edit migration file in supabase/migrations/

# Apply migration
npx supabase db push

# Regenerate TypeScript types
npx supabase gen types typescript --project-id <your-project-id> > lib/supabase/types.ts
```

### Reset Database (Development Only)

```bash
# Reset database to initial state
npx supabase db reset

# This will:
# - Drop all tables
# - Re-run all migrations
# - Re-seed data
```

---

## 10. Code Quality Checks

```bash
# Run ESLint
npm run lint

# Fix ESLint issues automatically
npm run lint:fix

# Run TypeScript compiler check
npm run typecheck

# Run build (must pass before committing)
npm run build
```

---

## 11. Development Workflow

### TDD Workflow (Constitution v2.0.0)

For major features (P1/P2 priorities):

1. **Write test first**:
```bash
# Create test file
touch tests/integration/job-application.test.ts

# Write test for acceptance criteria
# Example: "Given logged-in user with resume, when they click Apply, then application is created"
```

2. **Run test, verify failure**:
```bash
npm run test
# Test should fail (red)
```

3. **Implement minimal code**:
```typescript
// Implement just enough to pass test
```

4. **Run test, verify pass**:
```bash
npm run test
# Test should pass (green)
```

5. **Refactor**:
```typescript
// Improve code while keeping tests green
```

6. **Commit**:
```bash
git add .
git commit -m "feat: implement job application with tests"
```

### Before Committing

```bash
# Run full validation
npm run lint && npm run typecheck && npm run build && npm run test

# If all pass, commit
git add .
git commit -m "feat: <description>"
```

---

## 12. Useful Development Commands

```bash
# Generate types from Supabase schema
npm run generate:types

# Watch mode for rapid development
npm run dev:watch

# Clear Next.js cache (if issues)
rm -rf .next

# Check bundle size
npm run build && npm run analyze

# Format code (if Prettier configured)
npm run format
```

---

## 13. Debugging Tips

### Supabase Auth Issues

```typescript
// Check auth state in browser console
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
const supabase = createClientComponentClient();
const { data: { session } } = await supabase.auth.getSession();
console.log(session);
```

### Database Query Issues

```typescript
// Enable query logging
const { data, error } = await supabase
  .from('jobs')
  .select('*')
  .eq('status', 'approved');

console.log('Query result:', { data, error });
```

### Payment Webhook Issues

```bash
# Test webhook locally with ngrok
npx ngrok http 3000

# Test webhook with curl
curl -X POST http://localhost:3000/api/payments/webhook \
  -H "dodo-signature: <signature>" \
  -H "Content-Type: application/json" \
  -d '{"type":"checkout.completed","data":{...}}'
```

### SEO Structured Data Validation

Visit these tools:
- [Google Rich Results Test](https://search.google.com/test/rich-results)
- [Schema.org Validator](https://validator.schema.org/)

Paste job detail page URL to validate JSON-LD.

---

## 14. Production Deployment (Vercel)

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Link project
vercel link

# Add environment variables
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
vercel env add SUPABASE_SERVICE_ROLE_KEY
# ... add all env vars from .env.local

# Deploy
vercel --prod
```

### Configure Custom Domains

In Vercel dashboard:
1. Add domains: `remotejobai.com`, `employer.remotejobai.com`, `admin.remotejobai.com`
2. Configure DNS records as per Vercel instructions
3. Middleware will handle subdomain routing automatically

---

## 15. Troubleshooting

### Issue: "Supabase client not working"
**Solution**: Ensure environment variables are set correctly. Restart dev server after changing `.env.local`.

### Issue: "Middleware not routing subdomains"
**Solution**: Check `/etc/hosts` file has subdomain entries. Clear browser cache. Verify middleware.ts is not cached.

### Issue: "TypeScript errors in Supabase types"
**Solution**: Regenerate types with `npx supabase gen types`. Ensure database schema matches data-model.md.

### Issue: "Tests failing on CI but passing locally"
**Solution**: Ensure test database is seeded. Check environment variables in CI. Verify Playwright browser installation.

### Issue: "Payment webhook not triggering"
**Solution**: Use ngrok for local testing. Verify webhook secret matches. Check Dodo Payments dashboard for delivery logs.

---

## 16. Next Steps

After setup is complete:

1. **Run constitution check**: Verify all principles are followed
2. **Generate tasks**: Run `/speckit.tasks` to create task list
3. **Start implementation**: Begin with P1 user stories (Browse Jobs, Registration, SEO)
4. **Write tests first**: Follow TDD for major features
5. **Deploy early**: Deploy to staging after first P1 story is complete

---

## Resources

- [Next.js App Router Docs](https://nextjs.org/docs/app)
- [Supabase Docs](https://supabase.com/docs)
- [Dodo Payments Docs](https://docs.dodopayments.com)
- [Google Indexing API](https://developers.google.com/search/apis/indexing-api/v3/quickstart)
- [Resend Docs](https://resend.com/docs)
- [Vitest Docs](https://vitest.dev/)
- [Playwright Docs](https://playwright.dev/)

---

## Support

For questions or issues:
1. Check data-model.md for database schema
2. Check research.md for architecture patterns
3. Check api-contracts.md for API specifications
4. Review constitution.md for code standards
