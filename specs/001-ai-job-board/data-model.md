# Data Model: AI Job Board Platform

**Feature**: 001-ai-job-board
**Date**: 2025-01-21
**Database**: Supabase PostgreSQL with Row Level Security (RLS)

## Database Schema

### Entity Relationship Diagram

```
┌─────────────────┐         ┌─────────────────┐
│  job_seekers    │────────<│  applications   │
│  (users)        │         │                 │
└─────────────────┘         └─────────────────┘
        │                            │
        │                            │
        ▼                            ▼
┌─────────────────┐         ┌─────────────────┐
│    resumes      │         │      jobs       │
│                 │         │                 │
└─────────────────┘         └─────────────────┘
        │                            │
        │                            ▲
        ▼                            │
┌─────────────────┐         ┌─────────────────┐
│   job_alerts    │         │    employers    │
│                 │         │                 │
└─────────────────┘         └─────────────────┘
        │                            │
        │                            │
        ▼                            ▼
┌─────────────────┐         ┌─────────────────┐
│   saved_jobs    │         │payment_transactions│
│                 │         │                 │
└─────────────────┘         └─────────────────┘
        │                            │
        │                            │
        ▼                            ▼
┌─────────────────┐         ┌─────────────────┐
│  admin_users    │         │   api_logs      │
│                 │         │                 │
└─────────────────┘         └─────────────────┘
```

---

## Tables

### 1. job_seekers

Represents registered job seekers with their profile information.

```sql
CREATE TABLE job_seekers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  -- Auth fields (synced with Supabase Auth)
  email VARCHAR(255) NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  -- Profile fields
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  country VARCHAR(2) NOT NULL, -- ISO 3166-1 alpha-2 code
  years_experience VARCHAR(20) NOT NULL, -- '0-1', '1-3', '3-5', '5-10', '10+'
  primary_skills TEXT[], -- Array of skill strings

  -- Extended profile
  role_title VARCHAR(200), -- e.g., "AI Engineer", "Prompt Engineer"
  experience_level VARCHAR(50), -- 'entry', 'mid', 'senior', 'lead'
  skills TEXT[], -- Extended skills list
  linkedin_url VARCHAR(500),
  github_url VARCHAR(500),
  portfolio_url VARCHAR(500),
  personal_website_url VARCHAR(500),

  -- Terms acceptance
  terms_accepted BOOLEAN NOT NULL DEFAULT FALSE,
  terms_accepted_at TIMESTAMPTZ,
  terms_acceptance_ip INET,

  -- Email preferences
  email_opt_in BOOLEAN NOT NULL DEFAULT FALSE,

  -- Computed fields
  profile_completeness_percent INT GENERATED ALWAYS AS (
    CASE
      WHEN resume_uploaded AND role_title IS NOT NULL AND skills IS NOT NULL
        AND (linkedin_url IS NOT NULL OR github_url IS NOT NULL)
      THEN 100
      WHEN resume_uploaded AND role_title IS NOT NULL
      THEN 75
      WHEN resume_uploaded OR role_title IS NOT NULL
      THEN 50
      ELSE 25
    END
  ) STORED,

  -- Resume tracking
  resume_uploaded BOOLEAN NOT NULL DEFAULT FALSE,

  CONSTRAINT valid_email CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}$')
);

CREATE INDEX idx_job_seekers_email ON job_seekers(email);
CREATE INDEX idx_job_seekers_country ON job_seekers(country);
CREATE INDEX idx_job_seekers_experience ON job_seekers(years_experience);
CREATE INDEX idx_job_seekers_created_at ON job_seekers(created_at DESC);
```

**Validation Rules**:
- Email must be valid format (regex check)
- Country must be ISO 3166-1 alpha-2 code
- Primary skills array max 10 items
- URLs must be valid HTTP/HTTPS format

**RLS Policies**:
```sql
-- Job seekers can read their own profile
CREATE POLICY "job_seekers_read_own" ON job_seekers
  FOR SELECT USING (auth.uid() = id);

-- Job seekers can update their own profile
CREATE POLICY "job_seekers_update_own" ON job_seekers
  FOR UPDATE USING (auth.uid() = id);

-- Admins can read all profiles
CREATE POLICY "admins_read_all_job_seekers" ON job_seekers
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );
```

---

### 2. resumes

Stores metadata for uploaded resume PDFs (files stored in Supabase Storage).

```sql
CREATE TABLE resumes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  job_seeker_id UUID NOT NULL REFERENCES job_seekers(id) ON DELETE CASCADE,

  -- File metadata
  file_name VARCHAR(255) NOT NULL,
  file_path VARCHAR(500) NOT NULL, -- Supabase Storage path
  file_size_bytes INT NOT NULL,
  mime_type VARCHAR(50) NOT NULL DEFAULT 'application/pdf',

  -- Timestamps
  uploaded_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT valid_file_size CHECK (file_size_bytes <= 5242880), -- 5MB max
  CONSTRAINT valid_mime_type CHECK (mime_type = 'application/pdf')
);

-- Only one resume per job seeker (latest replaces old)
CREATE UNIQUE INDEX idx_resumes_job_seeker_id ON resumes(job_seeker_id);
CREATE INDEX idx_resumes_uploaded_at ON resumes(uploaded_at DESC);
```

**Validation Rules**:
- Max file size: 5MB (5,242,880 bytes)
- Only PDF files allowed
- File path must be in format: `resumes/{job_seeker_id}/{file_name}`

**RLS Policies**:
```sql
-- Job seekers can read/update/delete their own resume
CREATE POLICY "job_seekers_manage_own_resume" ON resumes
  FOR ALL USING (auth.uid() = job_seeker_id);

-- Admins can read all resumes
CREATE POLICY "admins_read_all_resumes" ON resumes
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );
```

---

### 3. employers

Represents companies posting jobs.

```sql
CREATE TABLE employers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  -- Company info
  company_name VARCHAR(255) NOT NULL,
  company_website VARCHAR(500) NOT NULL,
  contact_email VARCHAR(255) NOT NULL,

  -- Terms acceptance
  terms_accepted BOOLEAN NOT NULL DEFAULT FALSE,
  terms_accepted_at TIMESTAMPTZ,
  terms_acceptance_ip INET,

  CONSTRAINT valid_email CHECK (contact_email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}$'),
  CONSTRAINT valid_website CHECK (company_website ~* '^https?://')
);

CREATE INDEX idx_employers_email ON employers(contact_email);
CREATE INDEX idx_employers_company ON employers(company_name);
```

**Validation Rules**:
- Company website must be valid HTTP/HTTPS URL
- Contact email must be valid format

**RLS Policies**:
```sql
-- Anyone can create employer record (public job posting form)
CREATE POLICY "public_create_employer" ON employers
  FOR INSERT WITH CHECK (true);

-- Admins can read all employers
CREATE POLICY "admins_read_all_employers" ON employers
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );
```

---

### 4. jobs

Represents job postings.

```sql
CREATE TABLE jobs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  employer_id UUID NOT NULL REFERENCES employers(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  -- Job details
  title VARCHAR(255) NOT NULL,
  category VARCHAR(50) NOT NULL, -- 'ai-role' or 'ai-training'
  slug VARCHAR(300) NOT NULL, -- URL-friendly slug

  -- Location
  city VARCHAR(100),
  country VARCHAR(2), -- ISO 3166-1 alpha-2
  remote BOOLEAN NOT NULL DEFAULT FALSE,

  -- Salary (optional)
  salary_min INT,
  salary_max INT,
  salary_currency VARCHAR(3), -- ISO 4217 currency code (USD, EUR, GBP, etc.)

  -- Employment
  employment_type VARCHAR(50) NOT NULL, -- 'full-time', 'part-time', 'contract', 'internship'

  -- Content (rich text HTML)
  description TEXT NOT NULL,
  requirements TEXT NOT NULL,
  benefits TEXT,

  -- Application method
  application_method VARCHAR(20) NOT NULL, -- 'external' or 'internal'
  external_url VARCHAR(500), -- Required if application_method = 'external'

  -- Status workflow
  status VARCHAR(20) NOT NULL DEFAULT 'pending_review',
  -- Values: 'draft', 'pending_review', 'approved', 'rejected', 'archived'

  -- Featured flag
  featured BOOLEAN NOT NULL DEFAULT FALSE,

  -- SEO fields
  posted_date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  valid_through TIMESTAMPTZ, -- Job expiry date

  -- Company branding
  company_logo_url VARCHAR(500),

  CONSTRAINT valid_category CHECK (category IN ('ai-role', 'ai-training')),
  CONSTRAINT valid_employment_type CHECK (employment_type IN ('full-time', 'part-time', 'contract', 'internship')),
  CONSTRAINT valid_application_method CHECK (application_method IN ('external', 'internal')),
  CONSTRAINT valid_status CHECK (status IN ('draft', 'pending_review', 'approved', 'rejected', 'archived')),
  CONSTRAINT external_url_required CHECK (
    application_method = 'internal' OR external_url IS NOT NULL
  ),
  CONSTRAINT valid_salary CHECK (
    (salary_min IS NULL AND salary_max IS NULL) OR
    (salary_min IS NOT NULL AND salary_max IS NOT NULL AND salary_min <= salary_max)
  )
);

CREATE INDEX idx_jobs_status ON jobs(status);
CREATE INDEX idx_jobs_category ON jobs(category);
CREATE INDEX idx_jobs_remote ON jobs(remote);
CREATE INDEX idx_jobs_employment_type ON jobs(employment_type);
CREATE INDEX idx_jobs_posted_date ON jobs(posted_date DESC);
CREATE INDEX idx_jobs_featured ON jobs(featured);
CREATE INDEX idx_jobs_slug ON jobs(slug);
CREATE INDEX idx_jobs_valid_through ON jobs(valid_through);

-- Full-text search index
CREATE INDEX idx_jobs_search ON jobs USING GIN (
  to_tsvector('english', title || ' ' || description || ' ' || requirements)
);
```

**Validation Rules**:
- If application_method is 'external', external_url must be provided
- If salary is provided, both min and max must be set, and min <= max
- Valid_through defaults to posted_date + 60 days

**RLS Policies**:
```sql
-- Public can read approved jobs
CREATE POLICY "public_read_approved_jobs" ON jobs
  FOR SELECT USING (status = 'approved');

-- Admins can read/update all jobs
CREATE POLICY "admins_manage_all_jobs" ON jobs
  FOR ALL USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );

-- Anyone can create jobs (for employer posting form)
CREATE POLICY "public_create_jobs" ON jobs
  FOR INSERT WITH CHECK (true);
```

**Triggers**:
```sql
-- Auto-generate slug from title
CREATE OR REPLACE FUNCTION generate_job_slug()
RETURNS TRIGGER AS $$
BEGIN
  NEW.slug := lower(regexp_replace(NEW.title, '[^a-zA-Z0-9]+', '-', 'g'));
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_generate_job_slug
  BEFORE INSERT OR UPDATE OF title ON jobs
  FOR EACH ROW
  EXECUTE FUNCTION generate_job_slug();

-- Set valid_through to 60 days from posted_date
CREATE OR REPLACE FUNCTION set_valid_through()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.valid_through IS NULL THEN
    NEW.valid_through := NEW.posted_date + INTERVAL '60 days';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_set_valid_through
  BEFORE INSERT ON jobs
  FOR EACH ROW
  EXECUTE FUNCTION set_valid_through();
```

---

### 5. applications

Tracks job applications submitted by job seekers.

```sql
CREATE TABLE applications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  job_seeker_id UUID NOT NULL REFERENCES job_seekers(id) ON DELETE CASCADE,
  job_id UUID NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  -- Resume snapshot (path at time of application)
  resume_file_path VARCHAR(500) NOT NULL,

  -- Application status (future: track employer review)
  status VARCHAR(20) NOT NULL DEFAULT 'submitted', -- 'submitted', 'viewed', 'rejected', 'shortlisted'

  CONSTRAINT unique_application UNIQUE (job_seeker_id, job_id)
);

CREATE INDEX idx_applications_job_seeker ON applications(job_seeker_id);
CREATE INDEX idx_applications_job ON applications(job_id);
CREATE INDEX idx_applications_created_at ON applications(created_at DESC);
```

**Validation Rules**:
- One application per job seeker per job
- Resume file path must exist at time of application

**RLS Policies**:
```sql
-- Job seekers can read their own applications
CREATE POLICY "job_seekers_read_own_applications" ON applications
  FOR SELECT USING (auth.uid() = job_seeker_id);

-- Job seekers can create applications
CREATE POLICY "job_seekers_create_applications" ON applications
  FOR INSERT WITH CHECK (auth.uid() = job_seeker_id);

-- Admins can read all applications
CREATE POLICY "admins_read_all_applications" ON applications
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );
```

---

### 6. saved_jobs

Tracks jobs bookmarked by job seekers.

```sql
CREATE TABLE saved_jobs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  job_seeker_id UUID NOT NULL REFERENCES job_seekers(id) ON DELETE CASCADE,
  job_id UUID NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
  saved_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT unique_saved_job UNIQUE (job_seeker_id, job_id)
);

CREATE INDEX idx_saved_jobs_job_seeker ON saved_jobs(job_seeker_id);
CREATE INDEX idx_saved_jobs_job ON saved_jobs(job_id);
CREATE INDEX idx_saved_jobs_saved_at ON saved_jobs(saved_at DESC);
```

**RLS Policies**:
```sql
-- Job seekers can manage their own saved jobs
CREATE POLICY "job_seekers_manage_own_saved_jobs" ON saved_jobs
  FOR ALL USING (auth.uid() = job_seeker_id);
```

---

### 7. job_alerts

Stores job alert subscriptions with filter criteria.

```sql
CREATE TABLE job_alerts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  job_seeker_id UUID NOT NULL REFERENCES job_seekers(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  -- Filter criteria (stored as JSONB)
  filters JSONB NOT NULL,
  -- Example: { "role_keyword": "AI Engineer", "remote": true, "location": "US", "job_type": "full-time" }

  -- Status
  status VARCHAR(20) NOT NULL DEFAULT 'active', -- 'active', 'unsubscribed'
  last_sent_at TIMESTAMPTZ,

  CONSTRAINT valid_status CHECK (status IN ('active', 'unsubscribed'))
);

CREATE INDEX idx_job_alerts_job_seeker ON job_alerts(job_seeker_id);
CREATE INDEX idx_job_alerts_status ON job_alerts(status);
CREATE INDEX idx_job_alerts_last_sent ON job_alerts(last_sent_at);

-- GIN index for JSONB filters
CREATE INDEX idx_job_alerts_filters ON job_alerts USING GIN (filters);
```

**Validation Rules**:
- Filters JSONB must contain at least one filter criterion
- Max 10 active alerts per job seeker

**RLS Policies**:
```sql
-- Job seekers can manage their own job alerts
CREATE POLICY "job_seekers_manage_own_alerts" ON job_alerts
  FOR ALL USING (auth.uid() = job_seeker_id);

-- Admins can read all alerts
CREATE POLICY "admins_read_all_alerts" ON job_alerts
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );
```

---

### 8. admin_users

Represents internal admin team members.

```sql
CREATE TABLE admin_users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  -- Admin metadata
  name VARCHAR(200) NOT NULL,
  role VARCHAR(50) NOT NULL DEFAULT 'admin', -- 'admin', 'super_admin'

  -- Permissions (future: granular permissions)
  can_approve_jobs BOOLEAN NOT NULL DEFAULT TRUE,
  can_manage_users BOOLEAN NOT NULL DEFAULT FALSE,
  can_view_resumes BOOLEAN NOT NULL DEFAULT TRUE,

  CONSTRAINT valid_role CHECK (role IN ('admin', 'super_admin'))
);

CREATE INDEX idx_admin_users_email ON admin_users(email);
```

**RLS Policies**:
```sql
-- Admins can read their own profile
CREATE POLICY "admins_read_own" ON admin_users
  FOR SELECT USING (auth.uid() = id);
```

---

### 9. payment_transactions

Tracks payment transactions for featured job postings.

```sql
CREATE TABLE payment_transactions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  job_id UUID NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  -- Payment provider
  provider VARCHAR(50) NOT NULL DEFAULT 'dodo_payments', -- 'dodo_payments', 'polar'
  provider_transaction_id VARCHAR(255) NOT NULL UNIQUE,

  -- Amount
  amount INT NOT NULL, -- Amount in cents
  currency VARCHAR(3) NOT NULL, -- ISO 4217 (USD, EUR, etc.)

  -- Status
  status VARCHAR(20) NOT NULL DEFAULT 'pending',
  -- Values: 'pending', 'completed', 'failed', 'refunded', 'cancelled'

  -- Metadata
  metadata JSONB,

  CONSTRAINT valid_status CHECK (status IN ('pending', 'completed', 'failed', 'refunded', 'cancelled')),
  CONSTRAINT valid_amount CHECK (amount > 0)
);

CREATE INDEX idx_payment_transactions_job ON payment_transactions(job_id);
CREATE INDEX idx_payment_transactions_provider_id ON payment_transactions(provider_transaction_id);
CREATE INDEX idx_payment_transactions_status ON payment_transactions(status);
CREATE INDEX idx_payment_transactions_created_at ON payment_transactions(created_at DESC);
```

**Validation Rules**:
- Amount must be positive (stored in cents)
- Provider transaction ID must be unique

**RLS Policies**:
```sql
-- Admins can read all payment transactions
CREATE POLICY "admins_read_all_payments" ON payment_transactions
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );
```

---

### 10. api_logs

Logs Google Indexing API calls for debugging.

```sql
CREATE TABLE api_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  -- API details
  api_name VARCHAR(100) NOT NULL, -- 'google_indexing_api', 'dodo_payments', etc.
  endpoint VARCHAR(500) NOT NULL,
  method VARCHAR(10) NOT NULL, -- 'GET', 'POST', 'PUT', 'DELETE'

  -- Related entity
  job_id UUID REFERENCES jobs(id) ON DELETE SET NULL,

  -- Request/Response
  request_payload JSONB,
  response_status INT, -- HTTP status code
  response_body JSONB,
  error_message TEXT,

  -- Performance
  duration_ms INT
);

CREATE INDEX idx_api_logs_job ON api_logs(job_id);
CREATE INDEX idx_api_logs_api_name ON api_logs(api_name);
CREATE INDEX idx_api_logs_created_at ON api_logs(created_at DESC);
CREATE INDEX idx_api_logs_response_status ON api_logs(response_status);
```

**RLS Policies**:
```sql
-- Admins can read all API logs
CREATE POLICY "admins_read_all_api_logs" ON api_logs
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );
```

---

## State Machines

### Job Status State Machine

```
[Draft] ──submit──> [Pending Review]
                         │
                         ├──approve──> [Approved] ──archive──> [Archived]
                         │
                         └──reject───> [Rejected]
```

**Transitions**:
- **Draft → Pending Review**: Employer submits job form
- **Pending Review → Approved**: Admin approves job, job goes live
- **Pending Review → Rejected**: Admin rejects job, job never appears publicly
- **Approved → Archived**: Admin or system archives job (expired or removed)

### Application Status State Machine (Future)

```
[Submitted] ──employer_views──> [Viewed]
                                   │
                                   ├──shortlist──> [Shortlisted]
                                   │
                                   └──reject─────> [Rejected]
```

---

## Indexes Summary

### Performance-Critical Indexes

1. **Job Listing Queries**:
   - `idx_jobs_status` - Filter by status (approved jobs)
   - `idx_jobs_category` - Filter by AI role vs AI training
   - `idx_jobs_posted_date` - Sort by newest first
   - `idx_jobs_remote` - Filter remote jobs
   - `idx_jobs_search` - Full-text search

2. **User Lookups**:
   - `idx_job_seekers_email` - Login lookups
   - `idx_employers_email` - Employer contact lookups

3. **Relationships**:
   - `idx_applications_job_seeker` - Job seeker's applications list
   - `idx_saved_jobs_job_seeker` - Job seeker's saved jobs
   - `idx_job_alerts_job_seeker` - Job seeker's alerts

4. **Admin Queries**:
   - `idx_jobs_status` - Filter pending review jobs
   - `idx_payment_transactions_status` - View recent payments

---

## Data Migration Strategy

### Initial Setup (Phase 1)

1. Create tables in dependency order:
   - job_seekers, employers, admin_users (independent)
   - resumes, jobs (depend on job_seekers/employers)
   - applications, saved_jobs, job_alerts (depend on jobs)
   - payment_transactions, api_logs (depend on jobs)

2. Create indexes after tables

3. Set up RLS policies for each table

4. Seed admin user for testing

### Sample Seed Data

```sql
-- Insert test admin user
INSERT INTO admin_users (id, email, name, role)
VALUES (
  uuid_generate_v4(),
  'admin@remotejobai.com',
  'Admin User',
  'super_admin'
);

-- Insert test job seeker
INSERT INTO job_seekers (
  id, email, first_name, last_name, country, years_experience,
  primary_skills, terms_accepted, terms_accepted_at
)
VALUES (
  uuid_generate_v4(),
  'test@example.com',
  'Test',
  'User',
  'US',
  '3-5',
  ARRAY['Python', 'Machine Learning'],
  true,
  NOW()
);

-- Insert test employer
INSERT INTO employers (
  id, company_name, company_website, contact_email,
  terms_accepted, terms_accepted_at
)
VALUES (
  uuid_generate_v4(),
  'AI Startup Inc',
  'https://aistartup.com',
  'hr@aistartup.com',
  true,
  NOW()
);

-- Insert test jobs (approved, so they appear on site)
INSERT INTO jobs (
  employer_id, title, category, city, country, remote,
  employment_type, description, requirements, application_method,
  external_url, status, posted_date
)
SELECT
  e.id,
  'AI Engineer',
  'ai-role',
  'San Francisco',
  'US',
  true,
  'full-time',
  'Build amazing AI products',
  'Experience with ML frameworks',
  'external',
  'https://aistartup.com/careers/ai-engineer',
  'approved',
  NOW()
FROM employers e LIMIT 1;
```

---

## Type Generation

Supabase will auto-generate TypeScript types:

```bash
npx supabase gen types typescript --project-id <project-id> > lib/supabase/types.ts
```

Generated types example:
```typescript
export type Database = {
  public: {
    Tables: {
      jobs: {
        Row: {
          id: string;
          title: string;
          category: 'ai-role' | 'ai-training';
          status: 'draft' | 'pending_review' | 'approved' | 'rejected' | 'archived';
          // ... all fields
        };
        Insert: {
          // Required fields for INSERT
        };
        Update: {
          // Optional fields for UPDATE
        };
      };
      // ... other tables
    };
  };
};
```

---

## Next Steps

Phase 1 continues with:
1. API contract definitions in contracts/
2. Developer setup guide in quickstart.md
3. Agent context update with technology stack
